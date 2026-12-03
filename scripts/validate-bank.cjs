'use strict';
/* Integridad estructural del banco CHOICES UAI. No sustituye revisión clínica. */
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/<script type="application\/json" id="data">([\s\S]*?)<\/script>/);
assert(match, 'Falta el JSON de preguntas en index.html');
const sources = [...html.matchAll(/<script src="([^"]+\.js)"><\/script>/g)]
  .map(m => m[1]);
assert(sources.includes('core.js') && sources.includes('app.js'), 'Faltan scripts principales');
const data = match[1];
const code = sources.map(path => {
  const source = fs.readFileSync(path, 'utf8');
  new Function(source); // Verifica sintaxis independientemente
  if (path === 'app.js') {
    const marker = "const L='ABCDE';";
    assert(source.includes(marker), 'Cambió estructura de app.js: actualizar auditoría');
    return source.split(marker)[0];
  }
  return source;
}).join('\n');
const ctx = {document: {getElementById(id) {
  if (id === 'data') return {textContent: data};
  return null;
}}};
vm.runInNewContext(code + '\nglobalThis.bankAudit = {EX, KEY};', ctx, {timeout: 30000});
const {EX, KEY} = ctx.bankAudit;
assert(EX.length > 0, 'Banco vacío');
const seenExams = new Set();
let count = 0;
const problems = [];
for (const exam of EX) {
  if (seenExams.has(exam.id)) problems.push('ID duplicado: ' + exam.id);
  seenExams.add(exam.id);
  const seen = new Set();
  for (const q of exam.qs) {
    count++;
    const id = exam.id + ':' + q.n;
    if (seen.has(q.n)) problems.push('Número duplicado: ' + id);
    seen.add(q.n);
    const k = KEY[exam.id]?.[q.n];
    if (!Array.isArray(q.o) || q.o.length < 2 || q.o.length > 5)
      problems.push('Alternativas inválidas: ' + id);
    // Pending items are permitted only in this explicitly newly imported exam.
    // Once graded, they must satisfy the same strict evidence requirements as all other items.
    if (exam.id === 'osce-agosto-2025' && k?.calificable === false) {
      if (!['provisional','discutible'].includes(k.status) || !k.why?.trim() || !k.src?.trim() ||
          (k.a !== null && !(q.o || []).some((_,i)=>'ABCDE'[i]===k.a)))
        problems.push('Importación provisional inválida: ' + id);
      continue;
    }
    if (!k || !'ABCDE'.includes(k.a || '-') || !(q.o || []).some((_, i) => 'ABCDE'[i] === k.a))
      problems.push('Clave inválida: ' + id);
    if (!k?.why?.trim()) problems.push('Sin explicación correcta: ' + id);
    if (!k?.src_url?.startsWith('https://')) problems.push('Sin URL bibliográfica: ' + id);
    for (let i = 0; i < (q.o || []).length; i++) {
      const letter = 'ABCDE'[i];
      if (letter !== k?.a && !k?.o?.[letter]?.trim())
        problems.push('Sin explicación alternativa ' + letter + ': ' + id);
    }
  }
}
console.log('Banco: ' + EX.length + ' simulacros / ' + count + ' preguntas');
if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log('OK: claves, explicaciones, fuentes y sintaxis presentes');
}
