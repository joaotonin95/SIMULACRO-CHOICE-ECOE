// Smoke tests for the complete CHOICES/IAR bank. Run: node tests/iar-2026.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const match = html.match(/<script[^>]*id=["']data["'][^>]*>([\s\S]*?)<\/script>/i);
assert.ok(match, 'Embedded exam JSON missing');

const appElement = {
  innerHTML: '',
  querySelectorAll: () => [],
  querySelector: () => null
};
const context = vm.createContext({
  document: {
    getElementById(id) {
      return id === 'data' ? {textContent: match[1]} : appElement;
    },
    addEventListener() {},
    activeElement: null
  },
  window: {addEventListener() {}, scrollTo() {}},
  localStorage: {getItem() { return null; }, setItem() {}},
  setInterval() { return 0; },
  console
});

const scriptPaths = Array.from(
  html.matchAll(/<script\s+src=["']([^"']+)["'][^>]*><\/script>/gi),
  match => match[1]
);
assert.ok(scriptPaths.includes('app.js'), 'app.js missing from index.html');
// Freeze individually reviewed content before the legacy app.js overrides run.
const snapshotReviewed = () => JSON.parse(vm.runInContext(`JSON.stringify(EX.flatMap(exam =>
  exam.qs.filter(q => KEY[exam.id]?.[q.n]?.originalId).map(q =>
    [exam.id, q.n, q.q, q.o, KEY[exam.id][q.n]])))`, context));
let beforeOverrides;
for (const scriptPath of scriptPaths) {
  if (scriptPath === 'app.js') beforeOverrides = snapshotReviewed();
  const source = fs.readFileSync(path.join(root, scriptPath), 'utf8');
  new vm.Script(source, {filename: scriptPath}).runInContext(context, {timeout: 15000});
}

// Imported PDF questions move into specialty exams after the snapshot.
const finalKeys = vm.runInContext('KEY', context);
const publishedBySource = new Map();
for (const exam of vm.runInContext('EX', context)) {
  const sources = vm.runInContext('specialtySources', context).get(exam.id);
  for (const item of exam.qs) {
    const source = sources?.get(item.n);
    const id = source ? source.exam + ':' + source.number : exam.id + ':' + item.n;
    assert.ok(!publishedBySource.has(id), 'Duplicate original question ' + id);
    publishedBySource.set(id, {item, key: finalKeys[exam.id][item.n]});
  }
}
// Check all recovered imports, including those that were previously altered outside app.js.
const preAdaptationImports = vm.runInContext('importedOriginals',context);
for(const [id,{item,key}] of publishedBySource){
  if(id.startsWith('area-')||id.startsWith('pdf-')||id.startsWith('iar-agosto-2026:')){
    const base=preAdaptationImports.get(id);assert.ok(base,id);
    if(id.startsWith('iar-agosto-2026:')){assert.equal(item.o.length,0,id);assert.equal(key.calificable,false,id);}
    else{assert.equal(item.q,base.q,id);assert.deepEqual(Array.from(item.o),Array.from(base.o),id);}
  }
}
const originalsById = new Map(JSON.parse(match[1]).flatMap(e => e.qs.map(q => [e.id+':'+q.n,q])));
function restoredPending(id,item,key) {
  if(key?.independentOriginalReview){
    const original=item.originalQuestion||preAdaptationImports.get(key.originalId)||originalsById.get(id);
    assert.ok(original,id+' missing source');
    assert.equal(item.q,original.q,id);assert.deepEqual(Array.from(item.o),Array.from(original.o),id);
    assert.equal(key.calificable,true,id);assert.equal(key.status,'fundamentada',id);
    assert.match(key.src_url,/^https:\/\//);assert.ok(key.why.trim(),id);
    const letters=Array.from(item.o,(_,i)=>'ABCDE'[i]);
    assert.ok(letters.includes(key.a),id);
    assert.deepEqual(Object.keys(key.o).sort(),letters.filter(l=>l!==key.a),id);
    assert.ok(Object.values(key.o).every(v=>v.trim()),id);
    if(key.acceptedAnswers){assert.ok(key.acceptedAnswers.includes(key.a));assert.ok(key.acceptedAnswers.every(l=>letters.includes(l)));}
    return true;
  }
  if(item.restoredFromBank){
    const base=vm.runInContext('importedOriginals',context).get(key.originalId||id);
    assert.ok(base,id+' original import missing');
    assert.equal(item.q,item.originalQuestion.q,id);
    assert.deepEqual(Array.from(item.o),Array.from(item.originalQuestion.o),id);
    if(id.startsWith('iar-agosto-2026:')){
      assert.equal(item.q,base.q.replace(/\s*\[Alternativas reconstruidas para práctica; no originales del PDF\.\]\s*$/,''),id);
      assert.equal(item.o.length,0,id);
      assert.equal(key.a,null,id);assert.equal(key.calificable,false,id);
    }else{
      assert.equal(item.q,base.q,id);assert.deepEqual(Array.from(item.o),Array.from(base.o),id);
      if(key.calificable){assert.equal(key.a,base.key.a,id);assert.equal(key.why,base.key.why,id);assert.equal(JSON.stringify(key.o),JSON.stringify(base.key.o),id);assert.match(key.src_url,/^https:\/\//);}
      else{assert.equal(key.a,null,id);assert.equal(key.status,'provisional',id);}
    }
    return true;
  }
  if (item.reviewVersion !== 'original-restored-2026-12-03' || key?.status !== 'provisional') return false;
  const original = item.sourceFidelity ? item.originalQuestion : originalsById.get(id);
  assert.ok(original,id+' missing original');
  assert.equal(item.q,original.q,id);
  assert.deepEqual(Array.from(item.o),Array.from(original.o),id);
  assert.equal(key.a,null,id);assert.equal(key.calificable,false,id);
  assert.ok(Object.hasOwn(key,'previousAdaptedReview') && key.why,id);
  return true;
}
// Explicit expected keys for independent reviews of restored original questions.
const originalRevalidated={"diciembre-2024:1":"A","diciembre-2024:4":"C","diciembre-2024:10":"A","diciembre-2024:9":"A","diciembre-2024:11":"A","diciembre-2024:14":"B","diciembre-2024:16":"A","diciembre-2024:19":"C","febrero-2024:1":"C","diciembre-2024:7":"D","diciembre-2024:8":"D","diciembre-2024:12":"A","diciembre-2024:13":"B","febrero-2024:5":"A","febrero-2024:6":"C","diciembre-2024:31":"B","diciembre-2024:39":"A","febrero-2024:20":"C","febrero-2024:21":"C","febrero-2024:23":"D","diciembre-2024:33":"A","diciembre-2024:36":"A","febrero-2024:15":"B","febrero-2024:16":"A","febrero-2024:18":"B","febrero-2024:2":"B","febrero-2024:3":"A","febrero-2024:4":"D","febrero-2024:17":"C","febrero-2024:19":"C","febrero-2024:22":"D","febrero-2024:24":"C","diciembre-2024:32":"C","diciembre-2024:40":"B","diciembre-2024:42":"A","diciembre-2024:3":"B","diciembre-2024:6":"A","diciembre-2024:17":"C","diciembre-2024:18":"D","diciembre-2024:20":"D","diciembre-2024:22":"D","diciembre-2024:26":"C","diciembre-2024:28":"A","diciembre-2024:29":"B","diciembre-2024:34":"A","diciembre-2024:35":"C","diciembre-2024:38":"C","diciembre-2024:43":"B","diciembre-2024:44":"D","diciembre-2024:45":"D","diciembre-2024:46":"C","diciembre-2024:47":"A","diciembre-2024:49":"C","diciembre-2024:53":"D","diciembre-2024:55":"D","diciembre-2024:56":"D","diciembre-2024:66":"B","diciembre-2024:68":"A","diciembre-2024:69":"D","diciembre-2024:71":"D","diciembre-2024:70":"D","diciembre-2024:72":"A","diciembre-2024:73":"A","diciembre-2024:74":"C","diciembre-2024:75":"A","diciembre-2024:76":"C","diciembre-2024:77":"B","diciembre-2024:78":"D","diciembre-2024:80":"D","diciembre-2024:81":"A","diciembre-2024:82":"C","diciembre-2024:83":"A","diciembre-2024:84":"D","diciembre-2024:85":"B","diciembre-2024:86":"D","diciembre-2024:87":"D","diciembre-2024:88":"D","diciembre-2024:89":"B","diciembre-2024:90":"D","diciembre-2024:91":"A","diciembre-2024:92":"A","diciembre-2024:93":"B","diciembre-2024:96":"B","diciembre-2024:97":"C","diciembre-2024:98":"A","diciembre-2024:99":"C","diciembre-2024:100":"B","febrero-2024:28":"C","febrero-2024:30":"A","febrero-2024:31":"A","febrero-2024:32":"D","febrero-2024:34":"C","febrero-2024:37":"C","febrero-2024:38":"D","febrero-2024:39":"A","febrero-2024:41":"A","febrero-2024:42":"D","febrero-2024:46":"C","febrero-2024:47":"C","febrero-2024:52":"D","febrero-2024:57":"A","febrero-2024:58":"C","febrero-2024:59":"D","febrero-2024:60":"D","febrero-2024:64":"B","febrero-2024:65":"C","febrero-2024:67":"C","febrero-2024:68":"A","febrero-2024:69":"A","febrero-2024:70":"B","febrero-2024:72":"A","febrero-2024:75":"A","febrero-2024:76":"A","febrero-2024:77":"A","febrero-2024:78":"A","febrero-2024:79":"A","febrero-2024:80":"B","febrero-2024:82":"D","febrero-2024:85":"D","febrero-2024:87":"A","febrero-2024:91":"D","febrero-2024:93":"A","febrero-2024:95":"A","febrero-2024:100":"B","febrero-2024:25":"C","febrero-2024:33":"D","febrero-2024:35":"C","febrero-2024:44":"B","febrero-2024:51":"D","febrero-2024:61":"B","febrero-2024:62":"B","febrero-2024:66":"A","febrero-2024:81":"C","febrero-2024:83":"B","febrero-2024:90":"A","febrero-2024:92":"C","febrero-2024:94":"D","febrero-2024:96":"A","diciembre-2024:2":"A","diciembre-2024:41":"D","diciembre-2024:67":"C","abril-2022:3":"B","abril-2022:4":"D","abril-2022:7":"D","abril-2022:8":"B","abril-2022:10":"D","abril-2022:12":"B","abril-2022:13":"B","abril-2022:15":"A","abril-2022:16":"B","abril-2022:17":"B","abril-2022:18":"C","abril-2022:20":"B","abril-2022:21":"D","abril-2022:22":"B","abril-2022:23":"D","abril-2022:25":"C","abril-2022:26":"D","abril-2022:28":"B","abril-2022:30":"B","abril-2022:31":"B","abril-2022:34":"C","abril-2022:35":"D","abril-2022:36":"C","abril-2022:38":"B","abril-2022:39":"C","abril-2022:40":"C","abril-2022:41":"A","abril-2022:42":"C","abril-2022:44":"B","abril-2022:46":"D","abril-2022:47":"A","abril-2022:48":"C","abril-2022:51":"A","abril-2022:52":"D","abril-2022:53":"B","abril-2022:57":"A","abril-2022:60":"D","abril-2022:62":"B","abril-2022:65":"A","abril-2022:68":"A","abril-2022:70":"D","abril-2022:71":"D","abril-2022:73":"C","abril-2022:75":"A","abril-2022:76":"D","abril-2022:80":"B","abril-2022:81":"B","abril-2022:84":"D","abril-2022:85":"D","abril-2022:90":"A","abril-2022:92":"A","abril-2022:97":"C","diciembre-2022:2":"C","diciembre-2022:5":"A","diciembre-2022:9":"B","diciembre-2022:11":"C","diciembre-2022:12":"B","diciembre-2022:17":"C","diciembre-2022:19":"D","diciembre-2022:20":"B","diciembre-2022:22":"C","diciembre-2022:23":"C","diciembre-2022:24":"A","diciembre-2022:25":"B","diciembre-2022:31":"A","diciembre-2022:35":"A","diciembre-2022:36":"B","diciembre-2022:37":"A","diciembre-2022:38":"D","diciembre-2022:39":"C","diciembre-2022:40":"C","diciembre-2022:41":"D","diciembre-2022:43":"B","diciembre-2022:45":"B","diciembre-2022:47":"B","diciembre-2022:48":"D","diciembre-2022:50":"A","diciembre-2022:53":"D","diciembre-2022:54":"B","diciembre-2022:55":"B","diciembre-2022:57":"B","diciembre-2022:59":"A","diciembre-2022:61":"A","diciembre-2022:62":"B","diciembre-2022:63":"A","diciembre-2022:66":"C","diciembre-2022:67":"B","diciembre-2022:71":"B","diciembre-2022:72":"A","diciembre-2022:73":"A","diciembre-2022:75":"A","diciembre-2022:80":"D","diciembre-2022:84":"D","diciembre-2022:86":"A","diciembre-2022:89":"A","diciembre-2022:90":"A","diciembre-2022:91":"C","diciembre-2022:93":"A","diciembre-2022:100":"A","abril-2022:5":"A","abril-2022:14":"D","abril-2022:45":"C","abril-2022:59":"A","abril-2022:63":"D","abril-2022:72":"A","abril-2022:78":"D","abril-2022:82":"D","abril-2022:88":"A","abril-2022:94":"C"};
Object.assign(originalRevalidated,{"iar-2026-completo:20":"A","iar-2026-completo:54":"B","iar-2026-completo:67":"C","iar-2026-completo:71":"A","iar-2026-completo:83":"D","iar-2026-completo:87":"D","diciembre-2025:7":"A","diciembre-2025:9":"B","diciembre-2025:10":"C","diciembre-2025:12":"A","diciembre-2025:17":"B","diciembre-2025:18":"C","diciembre-2025:26":"B"});
for(const [id,answer] of Object.entries(originalRevalidated)){
 const {item,key}=publishedBySource.get(id);
 const original=item.originalQuestion||originalsById.get(id);assert.ok(original,id+' original missing');
 assert.equal(item.q,original.q,id);
 assert.deepEqual(Array.from(item.o),Array.from(original.o),id);
 assert.equal(key.a,answer,id);
 assert.equal(key.originalId,id);assert.equal(key.verifiedOn,'2026-12-03',id);
 assert.equal(key.calificable,true,id);assert.equal(key.status,'fundamentada',id);
 assert.match(key.src_url,/^https:\/\//);assert.ok(key.why.trim()&&key.src.trim(),id);
 assert.deepEqual(Object.keys(key.o).sort(),Array.from(item.o,(_,i)=>'ABCDE'[i]).filter(l=>l!==answer),id);
 assert.ok(Object.values(key.o).every(v=>v.trim()),id);
}
for (const [examId, n, stem, options, key] of beforeOverrides) {
  const {item: actual, key: finalKey} = publishedBySource.get(examId + ':' + n);
  if(restoredPending(examId+':'+n,actual,finalKey)) continue;
  if(Object.hasOwn(originalRevalidated,examId+':'+n))continue;
  if(actual.reviewVersion==='original-restored-2026-12-03'){const original=actual.sourceFidelity?actual.originalQuestion:originalsById.get(examId+':'+n);assert.equal(actual.q,original.q);assert.deepEqual(Array.from(actual.o),Array.from(original.o));}
  else assert.equal(actual.q, stem, key.originalId);
  if(actual.reviewVersion!=='original-restored-2026-12-03') assert.deepEqual(Array.from(actual.o), options, key.originalId);
  for (const field of ['originalId', 'verifiedOn', 'a', 'why', 'o', 'src', 'src_url']) {
    assert.equal(JSON.stringify(finalKey[field]), JSON.stringify(key[field]), key.originalId + ' ' + field);
  }
}

const summary = vm.runInContext(`(() => {
  const failures = [];
  let questions = 0;
  for (const exam of EX) {
    const keys = KEY[exam.id] || {};
    const seen = new Set();
    for (const question of exam.qs) {
      questions++;
      if (seen.has(question.n)) failures.push(exam.id + ': duplicate number ' + question.n);
      seen.add(question.n);
      const key = keys[question.n];
      if (!key) {
        failures.push(exam.id + ':' + question.n + ' missing key');
        continue;
      }
      if (exam.id === 'iar-2026-completo' && question.n===6) {
        if (key.calificable!==false || key.status!=='discutible' || !key.sourceFidelity || !key.why || !key.src_url) failures.push(exam.id+':'+question.n+' invalid source exception');
        if (question.n===6 && (question.o.length!==0 || key.a!==null)) failures.push('IAR 6 must preserve missing alternatives');
        continue;
      }
      if(question.reviewVersion==='original-restored-2026-12-03'&&key.status==='provisional'&&key.a===null&&key.calificable===false)continue;
      if (!Array.isArray(question.o) || question.o.length < 2 || question.o.length > 5) {
        failures.push(exam.id + ':' + question.n + ' invalid options');
        continue;
      }
      if(question.reviewVersion==='original-restored-2026-12-03'&&key.status==='provisional'&&key.a===null&&key.calificable===false&&key.previousAdaptedReview)continue;
      const answerIndex = 'ABCDE'.indexOf(key.a);
      if (answerIndex < 0 || answerIndex >= question.o.length) {
        failures.push(exam.id + ':' + question.n + ' key outside options');
      }
      if (!key.why || !key.src) failures.push(exam.id + ':' + question.n + ' missing rationale/source');
      if (needsReview(key)) failures.push(exam.id + ':' + question.n + ' remains unscored');
    }
  }
  return {
    questions,
    exams: EX.length,
    specialties: EX.filter(exam => exam.year === 'Por especialidad').length,
    failures
  };
})()`, context);

assert.equal(summary.questions, 1633, 'Question count changed unexpectedly');
assert.equal(summary.specialties, 22, 'The 22 specialties must remain unified');
assert.deepEqual(Array.from(summary.failures), [], summary.failures.join('\n'));

const exam = vm.runInContext('EX.find(e => e.id === "iar-2026-completo")', context);
const key = vm.runInContext('KEY["iar-2026-completo"]', context);
assert.ok(exam, 'Integrated IAR 2026 exam missing');
assert.equal(exam.qs.length, 88);
assert.deepEqual(Array.from(exam.qs, q => q.n), Array.from({length: 88}, (_, i) => i + 1));

for (const question of exam.qs) {
  const correction = key[question.n];
  assert.ok(correction.src_url && /^https:\/\//.test(correction.src_url),
    'IAR 2026 item without source URL: ' + question.n);
}

assert.equal(vm.runInContext('needsReview(KEY["iar-2026-completo"][3])', context), false);
assert.equal(vm.runInContext('needsReview(KEY["iar-2026-completo"][6])', context), true);
assert.equal(vm.runInContext('needsReview(KEY["iar-2026-completo"][80])', context), false);

// Saved legacy flags must never override the current answer key.
vm.runInContext('S.ex=EX.find(e=>e.id==="iar-2026-completo"); S.year=S.ex.year; S.i=0; S.st={1:{a:"A",c:1,ok:true}}; quiz()', context);
assert.ok(appElement.innerHTML.includes('0 correctas'));
assert.ok(appElement.innerHTML.includes('Revisar errores (1)'));
vm.runInContext('S.st={1:{a:"B",c:1,ok:false}}; quiz()', context);
assert.ok(appElement.innerHTML.includes('1 correctas'));
assert.ok(appElement.innerHTML.includes('Revisar errores (0)'));
vm.runInContext('S.st={80:{a:"B",c:1,ok:true}}; S.i=79; quiz()', context);
assert.ok(appElement.innerHTML.includes('assets/ecg-iar-2026-80.png'));
vm.runInContext('S.st={3:{a:"C",c:1,ok:true}}; S.i=2; quiz()', context);
assert.ok(appElement.innerHTML.includes('assets/ecg-iar-2026-03.webp'));

console.log('PASS: 1633 questions; 22 specialties; original IAR missing-options exception preserved; IAR 2026 source URLs; UI scoring.');

// Check the active April questions after app.js has applied its later overrides.
const april = vm.runInContext('EX.find(e => e.id === "abril-2022")', context);
const aprilKeys = vm.runInContext('KEY["abril-2022"]', context);
const verifiedAnswers = {
  61:'A', 62:'B', 63:'D', 64:'D', 65:'A', 66:'B', 68:'A', 69:'D',
  70:'D', 71:'D', 72:'C', 73:'C', 74:'D', 75:'A', 76:'D', 77:'B',
  78:'D', 79:'A', 80:'B', 81:'B'
};
for (const [n, answer] of Object.entries(verifiedAnswers)) {
  const item = april.qs.find(q => q.n === Number(n));
  const key = aprilKeys[n];
  if(restoredPending('abril-2022:'+n,item,key)||Object.hasOwn(originalRevalidated,'abril-2022:'+n))continue;
  assert.equal(key.originalId, 'abril-2022:' + n);
  assert.equal(key.a, answer, key.originalId);
  assert.match(key.src_url, /^https:\/\//);
  assert.equal(key.verifiedOn, '2026-11-27');
  for (const [i] of item.o.entries()) {
    const letter = 'ABCDE'[i];
    assert.ok(letter === answer ? key.why : key.o[letter], key.originalId + ' ' + letter);
  }
}
assert.equal(aprilKeys[67].verifiedOn, '2026-11-26');
if(!Object.hasOwn(originalRevalidated,'abril-2022:63')&&!restoredPending('abril-2022:63',april.qs.find(q=>q.n===63),aprilKeys[63])) assert.match(april.qs.find(q => q.n === 63).o[3], /500 mg IM.*100 mg VO.*7 días/);

const answerBlock = [
  ...Array.from('DBDDDBADADABCCBCBCB', (answer, i) =>
    ['abril-2022', 82 + i, answer]),
  ['diciembre-2022', 1, 'B'],
  ...Array.from('CDAACBABBCBABBCCDDBA', (answer, i) => ['diciembre-2022', 2 + i, answer]),
  ...Array.from('CCABCDAABADBCABADCCD', (answer, i) => ['diciembre-2022', 22 + i, answer]),
  ...Array.from('BBCBDBDBAABDBBDBBABA', (answer, i) => ['diciembre-2022', 42 + i, answer]),
  ...Array.from('BAACCACDDBAAAAACBDDA', (answer, i) => ['diciembre-2022', 62 + i, answer]),
  ...Array.from('ACDBABDAACDADAAC', (answer, i) => ['diciembre-2022', 82 + i, answer]),
  ['diciembre-2022', 99, 'A'], ['diciembre-2022', 100, 'A'],
  ['febrero-2023', 1, 'B'], ['febrero-2023', 2, 'B'],
  ...Array.from('CAAADDACBCBDBBDACADB', (answer, i) => ['febrero-2023', 3 + i, answer]),
  ...Array.from('DDCDCADADDCBCCBCBCAB', (answer, i) => ['febrero-2023', 23 + i, answer]),
  ...Array.from('BCDDBBDBACDCBBDADCCD', (answer, i) => ['febrero-2023', 43 + i, answer]),
  ...Array.from('DBDBDAACCAABCADBCBBB', (answer, i) => ['febrero-2023', 63 + i, answer]),
  ...Array.from('BBD', (answer, i) => ['febrero-2023', 83 + i, answer]),
  ...Array.from('CBADAC', (answer, i) => ['febrero-2024', 1 + i, answer]),
  ...Array.from('DACBCCCDDCC', (answer, i) => ['febrero-2024', 15 + i, answer]),
  ...Array.from('ADCDAAADCCBCDADADCBA', (answer, i) => ['febrero-2024', 26 + i, answer]),
  ['febrero-2024', 46, 'C'],
  ...Array.from('ACDDDABCCACDDBBCBCA', (answer, i) => ['febrero-2024', 48 + i, answer]),
  ...Array.from('CAABCACCAAAAABCDBBDC', (answer, i) => ['febrero-2024', 67 + i, answer]),
  ...Array.from('ADDAAAADAAAADB', (answer, i) => ['febrero-2024', 87 + i, answer]),
  ...Array.from('CDBBAA', (answer, i) => ['julio-2024', 1 + i, answer]),
  ...Array.from('AACCABABAABBAAACCBBA', (answer, i) => ['julio-2024', 7 + i, answer]),
  ...Array.from('AAAAAAAADBAAAAACAAAA', (answer, i) => ['julio-2024', 27 + i, answer]),
  ...Array.from('CAAACAABBABBDABBCBAA', (answer, i) => ['julio-2024', 47 + i, answer]),
  ...Array.from('ABAAACC', (answer, i) => ['julio-2024', 67 + i, answer]),
  ...Array.from('BCADCBACCBADA', (answer, i) => ['julio-2024', 82 + i, answer]),
  ...Array.from('ACBAAC', (answer, i) => ['julio-2024', 95 + i, answer]),
  ...Array.from('AABCCADDAAAABB', (answer, i) => ['diciembre-2024', 1 + i, answer]),
  ...Array.from('BACDCDDDACACAAADBCAA', (answer, i) => ['diciembre-2024', 15 + i, answer]),
  ...Array.from('CABCABDABDDCAACABBDB', (answer, i) => ['diciembre-2024', 35 + i, answer]),
  ...Array.from('DDBBADBDAAABCADDDAAC', (answer, i) => ['diciembre-2024', 55 + i, answer]),
  ...Array.from('ACBDBDACADBDDDBDAABC', (answer, i) => ['diciembre-2024', 75 + i, answer]),
  ...Array.from('CBCACB', (answer, i) => ['diciembre-2024', 95 + i, answer]),
  ...Array.from('BBBBCBBB', (answer, i) => ['febrero-2025', 1 + i, answer]),
  ...Array.from('CBBBDD', (answer, i) => ['febrero-2025', 10 + i, answer]),
  ...Array.from('BBBBBDBABBBBCBCBBBBB', (answer, i) => ['febrero-2025', 16 + i, answer]),
  ...Array.from('DCCCCDCCDCBCABABBACA', (answer, i) => ['febrero-2025', 36 + i, answer, '2026-11-29']),
  ...Array.from('ABACCAACBCADBACDDBDD', (answer, i) => ['febrero-2025', 56 + i, answer, '2026-11-29']),
  ...Array.from('CCCBCB', (answer, i) => ['febrero-2025', 76 + i, answer, '2026-11-29']),
  ...Array.from('CCACCA', (answer, i) => ['febrero-2025', 83 + i, answer, '2026-11-29']),
  ...Array.from('ACBCBBBA', (answer, i) => ['febrero-2025', 90 + i, answer, '2026-11-29']),
  ...Array.from('BBCACCCAACABCDCCCBCC', (answer, i) => ['febrero-2025', 98 + i, answer, '2026-11-29']),
  ...Array.from('CCBBCACCACCCCBCBBBBC', (answer, i) => ['febrero-2025', 118 + i, answer, '2026-11-29']),
  ...Array.from('CCCCBCCCCCACCADABCBB', (answer, i) => ['febrero-2025', 138 + i, answer, '2026-11-29']),
  ...Array.from('BBACCA', (answer, i) => ['febrero-2025', 158 + i, answer, '2026-11-29']),
  ...Array.from('CBBDCBADBCCADB', (answer, i) => ['diciembre-2025', 1 + i, answer, '2026-11-29']),
  ...Array.from('CABCDDBCBCDBBABACABC', (answer, i) => ['diciembre-2025', 15 + i, answer, '2026-11-30']),
  ...Array.from('BBBCCCACBCCDCCCDAAAB', (answer, i) => ['diciembre-2025', 35 + i, answer, '2026-11-30']),
  ...Array.from('CACBBCABBBDDBBBCCCBC', (answer, i) => ['diciembre-2025', 55 + i, answer, '2026-11-30']),
  ...Array.from('BCDDCCCBDBCCCBBBADBA', (answer, i) => ['diciembre-2025', 75 + i, answer, '2026-11-30']),
  ...Array.from('DACBDA', (answer, i) => ['diciembre-2025', 95 + i, answer, '2026-11-30']),
  ...Array.from('DAABAAAAADABBA', (answer, i) => ['area-1', 1 + i, answer, '2026-11-30']),
  ...Array.from('ABBDDAAABBAABBAAA', (answer, i) => ['area-1', 15 + i, answer, '2026-11-30']),
  ...Array.from('AAC', (answer, i) => ['area-1', 32 + i, answer, '2026-11-30', 'pdf-novas-1:' + (1 + i)]),
  ...Array.from('DCCDBC', (answer, i) => ['area-1', 35 + i, answer, '2026-11-30', 'pdf-novas-1:' + (4 + i)]),
  ...Array.from('DCB', (answer, i) => ['area-1', 41 + i, answer, '2026-11-30', 'pdf-lote2-1:' + (1 + i)]),
  ...Array.from('ABAABAAABCA', (answer, i) => ['area-2', 1 + i, answer, '2026-11-30']),
  ...Array.from('BDBBBACCBBBAAABA', (answer, i) => ['area-2', 12 + i, answer, '2026-11-30']),
  ...Array.from('AAAA', (answer, i) => ['area-3', 1 + i, answer, '2026-11-30']),
  ...Array.from('AAAABABBBAAAB', (answer, i) => ['area-3', 5 + i, answer, '2026-11-30']),
  ...Array.from('CACAACA', (answer, i) => ['area-3', 18 + i, answer, '2026-11-30', 'pdf-novas-11:' + [1, 3, 4, 5, 6, 7, 8][i]]),
  ...Array.from('CDCBCBBA', (answer, i) => ['area-3', 25 + i, answer, '2026-11-30', 'pdf-novas-11:' + [9, 10, 11, 13, 14, 15, 16, 18][i]]),
  ...Array.from('CBBADB', (answer, i) => ['area-3', 33 + i, answer, '2026-11-30', 'pdf-lote2-11:' + (i + 1)]),
  ...Array.from('EEC', (answer, i) => ['area-3', 39 + i, answer, '2026-11-30', 'pdf-lote4-11:' + [1, 4, 7][i]]),
  ['area-3', 42, 'C', '2026-11-30', 'pdf-validado-11:1'],
  ...Array.from('BB', (answer, i) => ['area-4', 1 + i, answer, '2026-11-30']),
  ...Array.from('AABCDACAABBBAAABB', (answer, i) => ['area-4', 3 + i, answer, '2026-11-30']),
  ...Array.from('DCA', (answer, i) => ['area-4', 20 + i, answer, '2026-11-30', 'pdf-novas-2:' + (i + 1)]),
  ...Array.from('ABBADCADCD', (answer, i) => ['area-4', 23 + i, answer, '2026-11-30', 'pdf-novas-2:' + (4 + i)]),
  ...Array.from('BABB', (answer, i) => ['area-4', 33 + i, answer, '2026-11-30', 'pdf-lote2-2:' + (1 + i)]),
  ['area-4', 37, 'D', '2026-11-30', 'pdf-lote3b-2:1'],
  ['area-4', 38, 'B', '2026-11-30', 'pdf-lote4-2:1'],
  ['area-4', 39, 'C', '2026-11-30', 'pdf-validado-2:1'],
  ...Array.from('BBA', (answer, i) => ['area-5', 1 + i, answer, '2026-11-30']),
  ...Array.from('BBABABBACDBABAABBD', (answer, i) => ['area-5', 4 + i, answer, '2026-11-30']),
  ...Array.from('AD', (answer, i) => ['area-6', 1 + i, answer, '2026-11-30']),
  ...Array.from('ABABBC', (answer, i) => ['area-6', 3 + i, answer, '2026-11-30']),
  ...Array.from('ADCDD', (answer, i) => ['area-6', 9 + i, answer, '2026-11-30', 'pdf-novas-10:' + (1 + i)]),
  ['area-6', 14, 'A', '2026-11-30', 'pdf-lote2-10:1'],
  ['area-6', 15, 'B', '2026-11-30', 'pdf-lote3b-10:1'],
  ['area-6', 16, 'C', '2026-11-30', 'pdf-validado-10:1'],
  ...Array.from('AADABA', (answer, i) => ['area-7', 1 + i, answer, '2026-11-30']),
  ...Array.from('AAAABDCABBDCDDCCABCA', (answer, i) => ['area-7', 7 + i, answer, '2026-11-30']),
  ...Array.from('BBDAAB', (answer, i) => ['area-7', 27 + i, answer, '2026-11-30']),
  ...Array.from('ABAAACBDBDBBDB', (answer, i) => ['area-7', 33 + i, answer, '2026-11-30', 'pdf-novas-4:' + (1 + i)]),
  ...Array.from('BCBBBABDCABBCBCABD', (answer, i) => ['area-7', 47 + i, answer, '2026-11-30', 'pdf-novas-4:' + (15 + i)]),
  ...Array.from('AD', (answer, i) => ['area-7', 65 + i, answer, '2026-11-30', 'pdf-lote2-4:' + (1 + i)]),
  ...Array.from('DCDABC', (answer, i) => ['area-7', 67 + i, answer, '2026-11-30', 'pdf-lote2-4:' + (3 + i)]),
  ...Array.from('BCE', (answer, i) => ['area-7', 73 + i, answer, '2026-11-30', 'pdf-lote3b-4:' + (1 + i)]),
  ['area-7', 76, 'E', '2026-11-30', 'pdf-lote4-4:1'],
  ['area-7', 77, 'D', '2026-11-30', 'pdf-lote4-4:3'],
  ['area-7', 78, 'B', '2026-11-30', 'pdf-lote4-4:4'],
  ...Array.from('ABAAAAAA', (answer, i) => ['area-8', 1 + i, answer, '2026-11-30']),
  ...Array.from('ACDDADDDAADDDBACACCD', (answer, i) => ['area-8', 9 + i, answer, '2026-11-30']),
  ...Array.from('ACDBCCCCCABCAAAABBAB', (answer, i) => ['area-8', 29 + i, answer, '2026-11-30']),
  ...Array.from('BADABBADCDBAAADCBBBB', (answer, i) => ['area-8', 49 + i, answer, '2026-11-30', 'pdf-novas-9:' + (1 + i)]),
  ...Array.from('ABABAC', (answer, i) => ['area-8', 69 + i, answer, '2026-11-30', 'pdf-lote2-9:' + (1 + i)]),
  ...Array.from('BC', (answer, i) => ['area-8', 75 + i, answer, '2026-11-30', 'pdf-lote4-9:' + (1 + i)]),
  ['area-8', 77, 'C', '2026-11-30', 'pdf-validado-9:1'],
  ...Array.from('BCABAACAABB', (answer, i) => ['area-9', 1 + i, answer, '2026-11-30']),
  ...Array.from('BACCAAADABDAC', (answer, i) => ['area-9', 12 + i, answer, '2026-11-30']),
  ...Array.from('BCBDBDB', (answer, i) => ['area-9', 25 + i, answer, '2026-11-30', 'pdf-novas-6:' + (1 + i)]),
  ['area-9', 32, 'C', '2026-11-30', 'pdf-novas-6:8'],
  ['area-9', 33, 'D', '2026-11-30', 'pdf-novas-6:9'],
  ['area-9', 34, 'B', '2026-11-30', 'pdf-novas-6:10'],
  ['area-9', 35, 'D', '2026-11-30', 'pdf-novas-6:11'],
  ['area-9', 36, 'C', '2026-11-30', 'pdf-novas-6:12'],
  ['area-9', 37, 'D', '2026-11-30', 'pdf-novas-6:13'],
  ['area-9', 38, 'C', '2026-11-30', 'pdf-novas-6:14'],
  ['area-9', 39, 'A', '2026-11-30', 'pdf-novas-6:15'],
  ['area-9', 40, 'B', '2026-11-30', 'pdf-novas-11:2'],
  ['area-9', 41, 'C', '2026-11-30', 'pdf-novas-11:12'],
  ['area-9', 42, 'A', '2026-11-30', 'pdf-novas-11:17'],
  ['area-9', 43, 'B', '2026-11-30', 'pdf-lote2-6:1'],
  ['area-9', 44, 'A', '2026-11-30', 'pdf-lote2-6:2'],
  ['area-9', 45, 'D', '2026-11-30', 'pdf-lote2-6:3'],
  ['area-9', 46, 'A', '2026-11-30', 'pdf-lote3b-6:1'],
  ['area-9', 47, 'E', '2026-11-30', 'pdf-lote4-6:1'],
  ['area-10', 1, 'A', '2026-11-30', 'area-10:1'],
  ['area-10', 2, 'A', '2026-11-30', 'area-10:2'],
  ['area-10', 3, 'B', '2026-11-30', 'area-10:3'],
  ['area-10', 4, 'A', '2026-11-30', 'area-10:4'],
  ['area-10', 5, 'C', '2026-11-30', 'area-10:5'],
  ['area-10', 6, 'C', '2026-11-30', 'area-10:6'],
  ['area-10', 7, 'A', '2026-11-30', 'area-10:7'],
  ['area-10', 8, 'A', '2026-11-30', 'area-10:8'],
  ['area-10', 9, 'B', '2026-11-30', 'area-10:9'],
  ['area-10', 10, 'B', '2026-11-30', 'area-10:10'],
  ['area-10', 11, 'B', '2026-11-30', 'area-10:11'],
  ['area-10', 12, 'D', '2026-11-30', 'area-10:12'],
  ['area-10', 13, 'C', '2026-11-30', 'pdf-novas-7:1'],
  ['area-10', 14, 'D', '2026-11-30', 'pdf-novas-7:2'],
  ['area-10', 15, 'A', '2026-11-30', 'pdf-novas-7:4'],
  ['area-10', 16, 'B', '2026-11-30', 'pdf-novas-7:5'],
  ['area-10', 17, 'D', '2026-11-30', 'pdf-novas-7:6'],
  ['area-10', 18, 'D', '2026-11-30', 'pdf-novas-7:7'],
  ['area-10', 19, 'B', '2026-11-30', 'pdf-novas-7:8'],
  ['area-10', 20, 'D', '2026-11-30', 'pdf-novas-7:9'],
  ['area-10', 21, 'B', '2026-11-30', 'pdf-lote2-7:1'],
  ['area-10', 22, 'C', '2026-11-30', 'pdf-lote3b-7:1'],
  ['area-10', 23, 'D', '2026-11-30', 'pdf-lote3b-7:2'],
  ['area-10', 24, 'D', '2026-11-30', 'pdf-lote3b-7:3'],
  ['area-10', 25, 'A', '2026-11-30', 'pdf-validado-7:1'],
  ['area-10', 26, 'D', '2026-11-30', 'pdf-validado-7:2'],
  ['area-10', 27, 'B', '2026-11-30', 'pdf-validado-7:3'],
  ['area-11', 1, 'A', '2026-11-30', 'area-11:1'],
  ['area-11', 2, 'A', '2026-11-30', 'area-11:2'],
  ['area-11', 3, 'A', '2026-11-30', 'area-11:3'],
  ['area-11', 4, 'A', '2026-11-30', 'area-11:4'],
  ['area-11', 5, 'B', '2026-11-30', 'area-11:5'],
  ['area-11', 6, 'B', '2026-11-30', 'area-11:6'],
  ['area-11', 7, 'A', '2026-11-30', 'area-11:7'],
  ['area-11', 8, 'C', '2026-11-30', 'area-11:8'],
  ['area-11', 9, 'B', '2026-11-30', 'area-11:9'],
  ['area-11', 10, 'A', '2026-11-30', 'area-11:10'],
  ['area-11', 11, 'B', '2026-11-30', 'area-11:11'],
  ['area-11', 12, 'B', '2026-11-30', 'area-11:12'],
  ['area-11', 13, 'A', '2026-11-30', 'area-11:13'],
  ['area-11', 14, 'A', '2026-11-30', 'area-11:14'],
  ['area-11', 15, 'A', '2026-11-30', 'pdf-novas-3:1'],
  ['area-11', 16, 'D', '2026-11-30', 'pdf-novas-3:2'],
  ['area-11', 17, 'D', '2026-11-30', 'pdf-novas-3:3'],
  ['area-11', 18, 'A', '2026-11-30', 'pdf-novas-3:4'],
  ['area-11', 19, 'B', '2026-11-30', 'pdf-novas-3:5'],
  ['area-11', 20, 'B', '2026-11-30', 'pdf-novas-3:6'],
  ['area-11', 21, 'C', '2026-11-30', 'pdf-novas-3:7'],
  ['area-11', 22, 'D', '2026-11-30', 'pdf-novas-13:1'],
  ['area-11', 23, 'B', '2026-11-30', 'pdf-novas-13:2'],
  ['area-11', 24, 'A', '2026-11-30', 'pdf-novas-13:3'],
  ['area-11', 25, 'D', '2026-11-30', 'pdf-lote2-13:1'],
  ['area-11', 26, 'C', '2026-11-30', 'pdf-lote4-3:1'],
  ['area-11', 27, 'C', '2026-11-30', 'pdf-lote4-3:2'],
  ['area-11', 28, 'C', '2026-11-30', 'pdf-validado-3:1'],
  ['area-11', 29, 'E', '2026-11-30', 'pdf-validado-13:1'],
  ['area-12', 1, 'B', '2026-11-30', 'area-12:1'],
  ['area-12', 2, 'B', '2026-11-30', 'area-12:2'],
  ['area-12', 3, 'A', '2026-11-30', 'area-12:3'],
  ['area-12', 4, 'B', '2026-11-30', 'area-12:4'],
  ['area-12', 5, 'C', '2026-11-30', 'area-12:5'],
  ['area-12', 6, 'B', '2026-11-30', 'area-12:6'],
  ['area-12', 7, 'A', '2026-11-30', 'area-12:7'],
  ['area-12', 8, 'D', '2026-11-30', 'area-12:8'],
  ['area-12', 9, 'A', '2026-11-30', 'area-12:9'],
  ['area-12', 10, 'A', '2026-11-30', 'pdf-novas-12:1'],
  ['area-12', 11, 'A', '2026-11-30', 'pdf-novas-12:2'],
  ['area-13', 1, 'C', '2026-11-30', 'area-13:1'],
  ['area-13', 2, 'D', '2026-11-30', 'area-13:2'],
  ['area-13', 3, 'D', '2026-11-30', 'area-13:3'],
  ['area-13', 4, 'B', '2026-11-30', 'area-13:4'],
  ['area-13', 5, 'A', '2026-11-30', 'area-13:5'],
  ['area-13', 6, 'C', '2026-11-30', 'area-13:6'],
  ['area-14', 1, 'B', '2026-11-30', 'area-14:1'],
  ['area-14', 2, 'C', '2026-11-30', 'area-14:2'],
  ['area-14', 3, 'A', '2026-11-30', 'area-14:3'],
  ['area-14', 4, 'A', '2026-11-30', 'area-14:4'],
  ['area-14', 5, 'C', '2026-11-30', 'area-14:5'],
  ['area-14', 6, 'B', '2026-11-30', 'area-14:6'],
  ['area-14', 7, 'A', '2026-11-30', 'area-14:7'],
  ['area-14', 8, 'C', '2026-11-30', 'area-14:8'],
  ['area-14', 9, 'B', '2026-11-30', 'area-14:9'],
  ['area-14', 10, 'B', '2026-11-30', 'area-14:10'],
  ['area-14', 11, 'A', '2026-11-30', 'area-14:11'],
  ['area-14', 12, 'C', '2026-11-30', 'pdf-novas-5:1'],
  ['area-14', 13, 'B', '2026-11-30', 'pdf-novas-5:2'],
  ['area-14', 14, 'B', '2026-11-30', 'pdf-novas-5:3'],
  ['area-14', 15, 'C', '2026-11-30', 'pdf-novas-5:4'],
  ['area-14', 16, 'D', '2026-11-30', 'pdf-novas-5:5'],
  ['area-14', 17, 'B', '2026-11-30', 'pdf-novas-5:6'],
  ['area-14', 18, 'D', '2026-11-30', 'pdf-novas-5:7'],
  ['area-14', 19, 'B', '2026-11-30', 'pdf-lote2-5:1'],
  ['area-14', 20, 'B', '2026-11-30', 'pdf-lote4-5:1'],
  ['area-14', 21, 'B', '2026-11-30', 'pdf-validado-5:1'],
  ['area-15', 1, 'A', '2026-11-30', 'area-15:1'],
  ['area-15', 2, 'C', '2026-11-30', 'area-15:2'],
  ['area-15', 3, 'B', '2026-11-30', 'area-15:3'],
  ['area-15', 4, 'A', '2026-11-30', 'area-15:4'],
  ['area-15', 5, 'E', '2026-11-30', 'pdf-lote3b-12:1'],
  ['area-15', 6, 'B', '2026-11-30', 'pdf-validado-12:1'],
  ['area-16', 1, 'A', '2026-11-30', 'area-16:1'],
  ['area-16', 2, 'C', '2026-11-30', 'area-16:2'],
  ['area-16', 3, 'B', '2026-11-30', 'area-16:3'],
  ['area-17', 1, 'C', '2026-11-30', 'area-17:1'],
  ['area-17', 2, 'B', '2026-11-30', 'area-17:2'],
  ['area-17', 3, 'C', '2026-11-30', 'area-17:3'],
  ['area-17', 4, 'A', '2026-11-30', 'area-17:4'],
  ['area-17', 5, 'B', '2026-11-30', 'pdf-novas-8:1'],
  ['area-17', 6, 'C', '2026-11-30', 'pdf-novas-8:2'],
  ['area-18', 1, 'A', '2026-11-30', 'area-18:1'],
  ['area-18', 2, 'A', '2026-11-30', 'area-18:2'],
  ['area-18', 3, 'B', '2026-11-30', 'area-18:3'],
  ['area-18', 4, 'B', '2026-11-30', 'area-18:4'],
  ['area-18', 5, 'D', '2026-11-30', 'pdf-novas-7:3'],
  ['area-19', 1, 'A', '2026-11-30', 'area-19:1'],
  ['area-19', 2, 'A', '2026-11-30', 'area-19:2'],
  ['area-19', 3, 'A', '2026-11-30', 'area-19:3'],
  ['area-19', 4, 'B', '2026-11-30', 'area-19:4'],
  ['area-19', 5, 'A', '2026-11-30', 'area-19:5'],
  ['area-19', 6, 'B', '2026-11-30', 'area-19:6'],
  ['area-19', 7, 'D', '2026-11-30', 'area-19:7'],
  ['area-19', 8, 'B', '2026-11-30', 'area-19:8'],
  ['area-19', 9, 'B', '2026-11-30', 'area-19:9'],
  ['area-19', 10, 'A', '2026-11-30', 'area-19:10'],
  ['area-19', 11, 'B', '2026-11-30', 'area-19:11'],
  ['area-19', 12, 'A', '2026-11-30', 'area-19:12'],
  ['area-19', 13, 'B', '2026-11-30', 'area-19:13'],
  ['area-19', 14, 'B', '2026-11-30', 'area-19:14'],
  ['area-20', 1, 'A', '2026-11-30', 'area-20:1'],
  ['area-20', 2, 'A', '2026-11-30', 'area-20:2'],
  ['area-20', 3, 'C', '2026-11-30', 'area-20:3'],
  ['area-20', 4, 'C', '2026-11-30', 'area-20:4'],
  ['area-20', 5, 'A', '2026-11-30', 'area-20:5'],
  ['area-20', 6, 'A', '2026-11-30', 'area-20:6'],
  ['area-20', 7, 'B', '2026-11-30', 'area-20:7'],
  ['area-20', 8, 'B', '2026-11-30', 'area-20:8'],
  ['area-21', 1, 'C', '2026-11-30', 'area-21:1'],
  ['area-21', 2, 'B', '2026-11-30', 'area-21:2'],
  ['area-21', 3, 'C', '2026-11-30', 'area-21:3'],
  ['area-21', 4, 'B', '2026-11-30', 'area-21:4'],
  ['area-21', 5, 'B', '2026-11-30', 'area-21:5'],
  ['area-21', 6, 'B', '2026-11-30', 'area-21:6'],
  ['area-21', 7, 'C', '2026-11-30', 'area-21:7'],
  ['area-22', 1, 'C', '2026-11-30', 'area-22:1'],
  ['area-22', 2, 'B', '2026-11-30', 'area-22:2'],
  ['area-22', 3, 'B', '2026-11-30', 'area-22:3'],
  ['area-22', 4, 'B', '2026-11-30', 'pdf-novas-12:3'],
  ['area-22', 5, 'B', '2026-11-30', 'pdf-lote2-5:2'],
  ['iar-2026-completo', 1, 'B', '2026-11-30', 'iar-2026-completo:1'],
  ['iar-2026-completo', 2, 'B', '2026-11-30', 'iar-2026-completo:2'],
  ['iar-2026-completo', 3, 'C', '2026-11-30', 'iar-2026-completo:3'],
  ['iar-2026-completo', 4, 'A', '2026-11-30', 'iar-2026-completo:4'],
  ['iar-2026-completo', 5, 'C', '2026-11-30', 'iar-2026-completo:5'],
  ['iar-2026-completo', 6, 'A', '2026-11-30', 'iar-2026-completo:6'],
  ['iar-2026-completo', 7, 'A', '2026-11-30', 'iar-2026-completo:7'],
  ['iar-2026-completo', 8, 'B', '2026-11-30', 'iar-2026-completo:8'],
  ['iar-2026-completo', 9, 'D', '2026-11-30', 'iar-2026-completo:9'],
  ['iar-2026-completo', 10, 'D', '2026-11-30', 'iar-2026-completo:10'],
  ['iar-2026-completo', 11, 'D', '2026-11-30', 'iar-2026-completo:11'],
  ['iar-2026-completo', 12, 'D', '2026-11-30', 'iar-2026-completo:12'],
  ['iar-2026-completo', 13, 'C', '2026-11-30', 'iar-2026-completo:13'],
  ['iar-2026-completo', 14, 'C', '2026-11-30', 'iar-2026-completo:14'],
  ['iar-2026-completo', 15, 'D', '2026-11-30', 'iar-2026-completo:15'],
  ['iar-2026-completo', 16, 'C', '2026-11-30', 'iar-2026-completo:16'],
  ['iar-2026-completo', 17, 'D', '2026-11-30', 'iar-2026-completo:17'],
  ['iar-2026-completo', 18, 'A', '2026-11-30', 'iar-2026-completo:18'],
  ['iar-2026-completo', 19, 'B', '2026-11-30', 'iar-2026-completo:19'],
  ['iar-2026-completo', 20, 'A', '2026-11-30', 'iar-2026-completo:20'],
  ['iar-2026-completo', 21, 'C', '2026-11-30', 'iar-2026-completo:21'],
  ['iar-2026-completo', 22, 'A', '2026-11-30', 'iar-2026-completo:22'],
  ['iar-2026-completo', 23, 'A', '2026-11-30', 'iar-2026-completo:23'],
  ['iar-2026-completo', 24, 'C', '2026-11-30', 'iar-2026-completo:24'],
  ['iar-2026-completo', 25, 'C', '2026-11-30', 'iar-2026-completo:25'],
  ['iar-2026-completo', 26, 'B', '2026-11-30', 'iar-2026-completo:26'],
  ['iar-2026-completo', 27, 'C', '2026-11-30', 'iar-2026-completo:27'],
  ['iar-2026-completo', 28, 'B', '2026-11-30', 'iar-2026-completo:28'],
  ['iar-2026-completo', 29, 'B', '2026-11-30', 'iar-2026-completo:29'],
  ['iar-2026-completo', 30, 'A', '2026-11-30', 'iar-2026-completo:30'],
  ['iar-2026-completo', 31, 'C', '2026-11-30', 'iar-2026-completo:31'],
  ['iar-2026-completo', 32, 'C', '2026-11-30', 'iar-2026-completo:32'],
  ['iar-2026-completo', 33, 'C', '2026-11-30', 'iar-2026-completo:33'],
  ['iar-2026-completo', 34, 'A', '2026-11-30', 'iar-2026-completo:34'],
  ['iar-2026-completo', 35, 'C', '2026-11-30', 'iar-2026-completo:35'],
  ['iar-2026-completo', 36, 'D', '2026-11-30', 'iar-2026-completo:36'],
  ['iar-2026-completo', 37, 'B', '2026-12-01', 'iar-2026-completo:37'],
  ['iar-2026-completo', 38, 'C', '2026-12-01', 'iar-2026-completo:38'],
  ['iar-2026-completo', 39, 'B', '2026-12-01', 'iar-2026-completo:39'],
  ['iar-2026-completo', 40, 'B', '2026-12-01', 'iar-2026-completo:40'],
  ['iar-2026-completo', 41, 'C', '2026-12-01', 'iar-2026-completo:41'],
  ['iar-2026-completo', 42, 'C', '2026-12-01', 'iar-2026-completo:42'],
  ['iar-2026-completo', 43, 'C', '2026-12-01', 'iar-2026-completo:43'],
  ['iar-2026-completo', 44, 'B', '2026-12-01', 'iar-2026-completo:44'],
  ['iar-2026-completo', 45, 'B', '2026-12-01', 'iar-2026-completo:45'],
  ['iar-2026-completo', 46, 'B', '2026-12-01', 'iar-2026-completo:46'],
  ['iar-2026-completo', 47, 'D', '2026-12-01', 'iar-2026-completo:47'],
  ['iar-2026-completo', 48, 'A', '2026-12-01', 'iar-2026-completo:48'],
  ['iar-2026-completo', 49, 'B', '2026-12-01', 'iar-2026-completo:49'],
  ['iar-2026-completo', 50, 'D', '2026-12-01', 'iar-2026-completo:50'],
  ['iar-2026-completo', 51, 'D', '2026-12-01', 'iar-2026-completo:51'],
  ['iar-2026-completo', 52, 'A', '2026-12-01', 'iar-2026-completo:52'],
  ['iar-2026-completo', 53, 'A', '2026-12-01', 'iar-2026-completo:53'],
  ['iar-2026-completo', 54, 'C', '2026-12-01', 'iar-2026-completo:54'],
  ['iar-2026-completo', 55, 'A', '2026-12-01', 'iar-2026-completo:55'],
  ['iar-2026-completo', 56, 'C', '2026-12-01', 'iar-2026-completo:56'],
  ['iar-2026-completo', 57, 'B', '2026-12-01', 'iar-2026-completo:57'],
  ['iar-2026-completo', 58, 'A', '2026-12-01', 'iar-2026-completo:58'],
  ['iar-2026-completo', 59, 'D', '2026-12-01', 'iar-2026-completo:59'],
  ['iar-2026-completo', 60, 'C', '2026-12-01', 'iar-2026-completo:60'],
  ['iar-2026-completo', 61, 'B', '2026-12-01', 'iar-2026-completo:61'],
  ['iar-2026-completo', 62, 'B', '2026-12-01', 'iar-2026-completo:62'],
  ['iar-2026-completo', 63, 'C', '2026-12-01', 'iar-2026-completo:63'],
  ['iar-2026-completo', 64, 'B', '2026-12-01', 'iar-2026-completo:64'],
  ['iar-2026-completo', 65, 'A', '2026-12-01', 'iar-2026-completo:65'],
  ['iar-2026-completo', 66, 'C', '2026-12-01', 'iar-2026-completo:66'],
  ['iar-2026-completo', 67, 'C', '2026-12-01', 'iar-2026-completo:67'],
  ['iar-2026-completo', 68, 'C', '2026-12-01', 'iar-2026-completo:68'],
  ['iar-2026-completo', 69, 'A', '2026-12-01', 'iar-2026-completo:69'],
  ['iar-2026-completo', 70, 'C', '2026-12-01', 'iar-2026-completo:70'],
  ['iar-2026-completo', 71, 'A', '2026-12-01', 'iar-2026-completo:71'],
  ['iar-2026-completo', 72, 'C', '2026-12-01', 'iar-2026-completo:72'],
  ['iar-2026-completo', 73, 'D', '2026-12-01', 'iar-2026-completo:73'],
  ['iar-2026-completo', 74, 'C', '2026-12-01', 'iar-2026-completo:74'],
  ['iar-2026-completo', 75, 'D', '2026-12-01', 'iar-2026-completo:75'],
  ['iar-2026-completo', 76, 'A', '2026-12-01', 'iar-2026-completo:76'],
  ['iar-2026-completo', 77, 'B', '2026-12-01', 'iar-2026-completo:77'],
  ['iar-2026-completo', 78, 'D', '2026-12-01', 'iar-2026-completo:78'],
  ['iar-2026-completo', 79, 'B', '2026-12-01', 'iar-2026-completo:79'],
  ['iar-2026-completo', 80, 'B', '2026-12-01', 'iar-2026-completo:80'],
  ['iar-2026-completo', 81, 'A', '2026-12-01', 'iar-2026-completo:81'],
  ['iar-2026-completo', 82, 'C', '2026-12-01', 'iar-2026-completo:82'],
  ['iar-2026-completo', 83, 'D', '2026-12-01', 'iar-2026-completo:83'],
  ['iar-2026-completo', 84, 'C', '2026-12-01', 'iar-2026-completo:84'],
  ['iar-2026-completo', 85, 'D', '2026-12-01', 'iar-2026-completo:85'],
  ['iar-2026-completo', 86, 'C', '2026-12-01', 'iar-2026-completo:86'],
  ['iar-2026-completo', 87, 'C', '2026-12-01', 'iar-2026-completo:87'],
  ['iar-2026-completo', 88, 'B', '2026-12-01', 'iar-2026-completo:88'],
  ['iar-agosto-2026', 1, 'D', '2026-12-01', 'iar-agosto-2026:1'],
  ['iar-agosto-2026', 2, 'C', '2026-12-01', 'iar-agosto-2026:2'],
  ['iar-agosto-2026', 3, 'B', '2026-12-01', 'iar-agosto-2026:3'],
  ['iar-agosto-2026', 9, 'D', '2026-12-01', 'iar-agosto-2026:9'],
  ['iar-agosto-2026', 10, 'C', '2026-12-01', 'iar-agosto-2026:10'],
  ['iar-agosto-2026', 11, 'B', '2026-12-01', 'iar-agosto-2026:11'],
  ['iar-agosto-2026', 12, 'A', '2026-12-01', 'iar-agosto-2026:12'],
  ['iar-agosto-2026', 13, 'D', '2026-12-01', 'iar-agosto-2026:13'],
  ['iar-agosto-2026', 14, 'C', '2026-12-02', 'iar-agosto-2026:14'],
  ['iar-agosto-2026', 15, 'B', '2026-12-02', 'iar-agosto-2026:15'],
  ['iar-agosto-2026', 16, 'A', '2026-12-02', 'iar-agosto-2026:16'],
  ['iar-agosto-2026', 17, 'D', '2026-12-02', 'iar-agosto-2026:17'],
  ['iar-agosto-2026', 18, 'C', '2026-12-02', 'iar-agosto-2026:18'],
  ['iar-agosto-2026', 19, 'B', '2026-12-02', 'iar-agosto-2026:19'],
  ['iar-agosto-2026', 20, 'A', '2026-12-02', 'iar-agosto-2026:20'],
  ['iar-agosto-2026', 21, 'D', '2026-12-02', 'iar-agosto-2026:21'],
  ['iar-agosto-2026', 22, 'C', '2026-12-02', 'iar-agosto-2026:22'],
  ['iar-agosto-2026', 23, 'B', '2026-12-02', 'iar-agosto-2026:23'],
  ['iar-agosto-2026', 24, 'A', '2026-12-02', 'iar-agosto-2026:24'],
  ['iar-agosto-2026', 25, 'D', '2026-12-02', 'iar-agosto-2026:25'],
  ['iar-agosto-2026', 26, 'C', '2026-12-02', 'iar-agosto-2026:26'],
  ['iar-agosto-2026', 27, 'B', '2026-12-02', 'iar-agosto-2026:27'],
  ['iar-agosto-2026', 28, 'A', '2026-12-02', 'iar-agosto-2026:28'],
  ['iar-agosto-2026', 29, 'D', '2026-12-02', 'iar-agosto-2026:29'],
  ['iar-agosto-2026', 30, 'C', '2026-12-02', 'iar-agosto-2026:30'],
  ['iar-agosto-2026', 31, 'B', '2026-12-02', 'iar-agosto-2026:31'],
  ['iar-agosto-2026', 33, 'D', '2026-12-02', 'iar-agosto-2026:33'],
  ['iar-agosto-2026', 34, 'C', '2026-12-02', 'iar-agosto-2026:34'],
  ['iar-agosto-2026', 35, 'B', '2026-12-02', 'iar-agosto-2026:35'],
  ['iar-agosto-2026', 36, 'A', '2026-12-02', 'iar-agosto-2026:36'],
  ['iar-agosto-2026', 37, 'D', '2026-12-02', 'iar-agosto-2026:37'],
  ['iar-agosto-2026', 38, 'C', '2026-12-02', 'iar-agosto-2026:38'],
  ['iar-agosto-2026', 39, 'B', '2026-12-02', 'iar-agosto-2026:39'],
  ['iar-agosto-2026', 40, 'A', '2026-12-02', 'iar-agosto-2026:40'],
  ['iar-agosto-2026', 41, 'D', '2026-12-02', 'iar-agosto-2026:41'],
  ['iar-agosto-2026', 42, 'C', '2026-12-02', 'iar-agosto-2026:42'],
  ['iar-agosto-2026', 43, 'B', '2026-12-02', 'iar-agosto-2026:43'],
  ['iar-agosto-2026', 44, 'A', '2026-12-02', 'iar-agosto-2026:44'],
  ['iar-agosto-2026', 46, 'C', '2026-12-02', 'iar-agosto-2026:46'],
  ['iar-agosto-2026', 47, 'B', '2026-12-02', 'iar-agosto-2026:47'],
  ['iar-agosto-2026', 48, 'A', '2026-12-02', 'iar-agosto-2026:48'],
  ['iar-agosto-2026', 49, 'D', '2026-12-02', 'iar-agosto-2026:49'],
  ['iar-agosto-2026', 50, 'C', '2026-12-02', 'iar-agosto-2026:50'],
  ['iar-agosto-2026', 51, 'B', '2026-12-02', 'iar-agosto-2026:51'],
  ['iar-agosto-2026', 52, 'A', '2026-12-02', 'iar-agosto-2026:52'],
  ['iar-agosto-2026', 53, 'D', '2026-12-02', 'iar-agosto-2026:53'],
  ['iar-agosto-2026', 54, 'C', '2026-12-02', 'iar-agosto-2026:54'],
  ['iar-agosto-2026', 56, 'A', '2026-12-02', 'iar-agosto-2026:56'],
  ['iar-agosto-2026', 57, 'D', '2026-12-02', 'iar-agosto-2026:57'],
  ['iar-agosto-2026', 58, 'C', '2026-12-02', 'iar-agosto-2026:58'],
  ['iar-agosto-2026', 59, 'B', '2026-12-02', 'iar-agosto-2026:59'],
  ['iar-agosto-2026', 60, 'A', '2026-12-02', 'iar-agosto-2026:60'],
  ['iar-agosto-2026', 61, 'D', '2026-12-02', 'iar-agosto-2026:61'],
  ['iar-agosto-2026', 62, 'C', '2026-12-02', 'iar-agosto-2026:62'],
  ['iar-agosto-2026', 63, 'B', '2026-12-02', 'iar-agosto-2026:63'],
  ['iar-agosto-2026', 64, 'A', '2026-12-02', 'iar-agosto-2026:64'],
  ['iar-agosto-2026', 65, 'D', '2026-12-02', 'iar-agosto-2026:65'],
  ['iar-agosto-2026', 66, 'C', '2026-12-02', 'iar-agosto-2026:66'],
  ['iar-agosto-2026', 67, 'B', '2026-12-02', 'iar-agosto-2026:67'],
  ['iar-agosto-2026', 68, 'A', '2026-12-02', 'iar-agosto-2026:68'],
  ['iar-agosto-2026', 69, 'D', '2026-12-02', 'iar-agosto-2026:69'],
  ['iar-agosto-2026', 70, 'C', '2026-12-02', 'iar-agosto-2026:70'],
  ['iar-agosto-2026', 71, 'B', '2026-12-02', 'iar-agosto-2026:71'],
  ['iar-agosto-2026', 72, 'A', '2026-12-02', 'iar-agosto-2026:72'],
  ['iar-agosto-2026', 73, 'D', '2026-12-02', 'iar-agosto-2026:73'],
  ['iar-agosto-2026', 74, 'C', '2026-12-02', 'iar-agosto-2026:74'],
  ['iar-agosto-2026', 75, 'B', '2026-12-02', 'iar-agosto-2026:75'],
  ['iar-agosto-2026', 76, 'A', '2026-12-02', 'iar-agosto-2026:76'],
  ['iar-agosto-2026', 77, 'D', '2026-12-02', 'iar-agosto-2026:77'],
  ['iar-agosto-2026', 78, 'C', '2026-12-02', 'iar-agosto-2026:78'],
  ['iar-agosto-2026', 86, 'C', '2026-12-02', 'iar-agosto-2026:86'],
  ['iar-agosto-2026', 87, 'B', '2026-12-02', 'iar-agosto-2026:87'],
  ['iar-agosto-2026', 88, 'A', '2026-12-02', 'iar-agosto-2026:88'],
  ['iar-agosto-2026', 89, 'D', '2026-12-02', 'iar-agosto-2026:89'],
  ['iar-agosto-2026', 90, 'C', '2026-12-02', 'iar-agosto-2026:90'],
  ['iar-agosto-2026', 91, 'B', '2026-12-02', 'iar-agosto-2026:91'],
  ['iar-agosto-2026', 92, 'A', '2026-12-02', 'iar-agosto-2026:92'],
  ['iar-agosto-2026', 99, 'B', '2026-12-02', 'iar-agosto-2026:99'],
  ['iar-agosto-2026', 100, 'A', '2026-12-02', 'iar-agosto-2026:100']
];
assert.equal(answerBlock.length, 1451);
for (const [examId, n, originalAnswer, verifiedOn = '2026-11-27', originalId = examId + ':' + n] of answerBlock) {
  const answer=originalRevalidated[examId+':'+n]||originalAnswer;
  const selected = vm.runInContext('EX.find(e => e.id === "' + examId + '")', context);
  const index = selected.qs.findIndex(item => item.n === n);
  const item = selected.qs[index];
  const correction = vm.runInContext('KEY["' + examId + '"][' + n + ']', context);
  if(restoredPending(examId+':'+n,item,correction))continue;
  assert.equal(correction.originalId, originalId);
  if(examId==='iar-2026-completo'){
    assert.ok(item.sourceFidelity&&correction.sourceFidelity);
    assert.equal(item.q,item.originalQuestion.q);
    assert.deepEqual(Array.from(item.o),Array.from(item.originalQuestion.o));
    assert.match(correction.src_url,/^https:\/\//);
    const expected={8:'C',64:'D'};
    if([6,20,54,67,71,83,87].includes(n)){
      assert.equal(correction.calificable,false);assert.equal(correction.status,'discutible');
      if(n===6){assert.equal(item.o.length,0);assert.equal(correction.a,null);}
      else {assert.ok(item.o['ABCD'.indexOf(correction.a)]);assert.equal(Object.keys(correction.o).length,3);}
      vm.runInContext('S.ex=EX.find(e=>e.id==="iar-2026-completo");S.i='+index+';S.st={'+n+':{a:"A",c:1}};quiz()',context);
      assert.ok(appElement.innerHTML.includes('sin puntuación definitiva'));
      assert.equal((appElement.innerHTML.match(/class="opt(?: sel)? ok"/g)||[]).length,0);
      continue;
    }
    assert.equal(correction.a,expected[n]||answer,originalId);
    assert.equal(correction.calificable,true);
    assert.equal(Object.keys(correction.o).length,item.o.length-1);
    for(const [i] of item.o.entries()){
      const letter='ABCD'[i];assert.ok(letter===correction.a?correction.why:correction.o[letter]);
      vm.runInContext('S.ex=EX.find(e=>e.id==="iar-2026-completo");S.i='+index+';S.st={'+n+':{a:"'+letter+'",c:1}};quiz()',context);
      assert.ok(appElement.innerHTML.includes(letter===correction.a?'>Correcto.':'>Incorrecto.'),originalId);
    }
    continue;
  }
  assert.equal(correction.verifiedOn, Object.hasOwn(originalRevalidated,examId+':'+n)?'2026-12-03':verifiedOn);
  assert.equal(correction.a, answer, correction.originalId);
  assert.match(correction.src_url, /^https:\/\//);
  assert.equal(Object.keys(correction.o).length, item.o.length - 1);
  for (const [i] of item.o.entries()) {
    const letter = 'ABCDE'[i];
    assert.ok(letter === answer ? correction.why : correction.o[letter]);
    vm.runInContext('S.ex=EX.find(e=>e.id==="' + examId + '");S.year=S.ex.year;S.i=' + index +
      ';S.st={' + n + ':{a:"' + letter + '",c:1}};quiz()', context);
    assert.ok(appElement.innerHTML.includes(letter === answer ? '>Correcto.' : '>Incorrecto.'), correction.originalId);
    assert.equal((appElement.innerHTML.match(/class="opt(?: sel)? ok"/g) || []).length, 1);
  }
}

// The sorted ID set is taken from the active exams at the start of the review series.
const legacyPublished = [...publishedBySource].filter(([id]) => !id.startsWith('osce-agosto-2025:'));
assert.equal(legacyPublished.length,1533);
const sortedIds = legacyPublished.map(([id])=>id).sort().join('\n');
const idDigest = require('node:crypto').createHash('sha256').update(sortedIds).digest('hex');
assert.ok(legacyPublished.some(([id])=>id==='febrero-2024:47'));
for (const [id, {item, key}] of legacyPublished) {
  if(restoredPending(id,item,key))continue;
  assert.equal(key.originalId, id);
  assert.match(key.verifiedOn, /^2026-(11|12)-\d{2}$/, id);
  assert.equal(new URL(key.src_url).protocol, 'https:', id);
  assert.ok(key.src.trim() && key.why.trim(), id);
  const letters = Array.from(item.o, (_, i) => 'ABCDE'[i]);
  if(id==='iar-2026-completo:6'){assert.equal(letters.length,0);assert.equal(key.a,null);assert.equal(key.calificable,false);continue;}
  assert.ok(letters.includes(key.a), id);
  assert.deepEqual(Object.keys(key.o).sort(), letters.filter(letter => letter !== key.a), id);
  assert.ok(Object.values(key.o).every(reason => reason.trim()), id);
}
// These 35 stems/options were modified by app.js in a052031, the parent of 84c98db.
const legacyAdaptations = [
  'febrero-2024:53', 'febrero-2024:92', 'julio-2024:17', 'diciembre-2024:60',
  'area-1:4', 'area-1:9', 'area-1:14', 'area-1:22',
  'area-2:4', 'area-2:5', 'area-2:9', 'area-3:12',
  'area-3:13', 'area-4:12', 'area-5:17', 'area-5:20',
  'area-7:9', 'area-7:17', 'area-7:24', 'area-8:17',
  'area-8:18', 'area-8:22', 'area-8:38', 'area-8:44',
  'pdf-novas-2:1', 'pdf-novas-4:26', 'pdf-novas-4:29', 'pdf-novas-7:7',
  'pdf-novas-9:4', 'pdf-novas-11:8', 'pdf-novas-11:15', 'pdf-novas-12:2',
  'iar-2026-completo:3', 'iar-2026-completo:6', 'iar-2026-completo:87',
];
assert.equal(new Set(legacyAdaptations).size, 35);
for (const id of legacyAdaptations) {
  if(id.startsWith('iar-2026-completo:'))assert.ok(publishedBySource.get(id).item.sourceFidelity,id);
  else if(Object.hasOwn(originalRevalidated,id)){const {item,key}=publishedBySource.get(id);const original=item.originalQuestion||originalsById.get(id);assert.ok(original,id);assert.equal(item.q,original.q,id);assert.deepEqual(Array.from(item.o),Array.from(original.o),id);assert.equal(key.a,originalRevalidated[id],id);}
  else if(!restoredPending(id,publishedBySource.get(id).item,publishedBySource.get(id).key)) assert.match(publishedBySource.get(id).item.q, /adaptad[ao]|reformulad[ao]|reconstruid[ao]/i, id);
}
console.log('PASS: cobertura exacta de 1532 IDs originales, incluidas 35 adaptaciones legadas.');

// OSCE 2025: verify every alternative, full scoring, and original-question preservation.
const osce = vm.runInContext('EX.find(e=>e.id==="osce-agosto-2025")',context);
assert.equal(osce.year,2025);assert.equal(osce.qs.length,100);
assert.deepEqual(Array.from(osce.qs,q=>q.n),Array.from({length:100},(_,i)=>i+1));
assert.equal(osce.qs.reduce((n,q)=>n+q.o.length,0),401);
const osceKeys=finalKeys[osce.id];
const osce19=osce.qs.find(q=>q.n===19);assert.equal(osce19.q,osce19.originalQuestion.q);assert.deepEqual(Array.from(osce19.o),Array.from(osce19.originalQuestion.o));assert.equal(osceKeys[19].a,'C');assert.match(osceKeys[19].why,/cirrosis/);
assert.equal(Object.keys(osceKeys).length,100);
assert.deepEqual(Array.from(osceKeys[2].acceptedAnswers),['B','C']);
assert.equal(osceKeys[61].a,'C');assert.equal(osceKeys[67].a,'B');assert.equal(osceKeys[83].a,'A');
for(const [i,q] of osce.qs.entries()){
 const k=osceKeys[q.n];assert.ok(q.q.trim()&&q.o.every(o=>o.trim()));
 assert.ok(q.originalQuestion.q&&q.originalQuestion.o.length>=4);
 assert.equal(q.q,q.originalQuestion.q,'Original stem '+q.n);assert.deepEqual(Array.from(q.o),Array.from(q.originalQuestion.o),'Original alternatives '+q.n);
 assert.equal(k.originalId,osce.id+':'+q.n);assert.equal(k.status,'fundamentada');assert.equal(k.calificable,true);
 assert.ok(k.why.trim()&&k.src.trim());assert.equal(new URL(k.src_url).protocol,'https:');
 const letters=Array.from(q.o,(_,j)=>'ABCDE'[j]);assert.ok(letters.includes(k.a));
 assert.deepEqual(Object.keys(k.o).sort(),letters.filter(l=>l!==k.a));assert.ok(Object.values(k.o).every(v=>v.trim()));
 for(const l of letters){
  vm.runInContext('S.ex=EX.find(e=>e.id==="osce-agosto-2025");S.year=2025;S.i='+i+';S.st={'+q.n+':{a:"'+l+'",c:1}};quiz()',context);
  assert.ok(appElement.innerHTML.includes((k.acceptedAnswers||[k.a]).includes(l)?'>Correcto.':'>Incorrecto.'),k.originalId+' '+l);
  assert.equal((appElement.innerHTML.match(/class="opt(?: sel)? ok"/g)||[]).length,(k.acceptedAnswers||[k.a]).length);
 }
}
vm.runInContext('S.year=2025;home()',context);
assert.match(appElement.innerHTML,/data-e="osce-agosto-2025"/);
assert.match(appElement.innerHTML,/100 preguntas · 0 respondidas/);
console.log('PASS: OSCE Agosto 2025, 100 preguntas calificables, 401 alternativas explicadas, originales conservados.');

const iarOriginal=vm.runInContext('EX.find(e=>e.id==="iar-2026-completo")',context);
assert.equal(iarOriginal.qs.filter(q=>q.sourceFidelity).length,88);
assert.equal(iarOriginal.qs.filter(q=>finalKeys[iarOriginal.id][q.n].calificable).length,81);
assert.equal(iarOriginal.qs.find(q=>q.n===8).o[1],'Pirimetamina + sulfadiazina + ácido fólico');
assert.equal(iarOriginal.qs.find(q=>q.n===64).o[3],'Dehiscencia laparotómica incompleta');
console.log('PASS IAR: 88 originales, 81 calificables y 7 excepciones explícitas; no se inventan alternativas de la pregunta 6.');

// Exercise every independently reviewed original choice through the actual quiz UI.
let independentCount=0;
for(const exam of vm.runInContext('EX',context))for(const [i,item] of exam.qs.entries()){
 const key=finalKeys[exam.id][item.n];if(!key.independentOriginalReview)continue;independentCount++;
 for(const [j] of item.o.entries()){
  const letter='ABCDE'[j];vm.runInContext('S.ex=EX.find(e=>e.id==='+JSON.stringify(exam.id)+');S.year=S.ex.year;S.i='+i+';S.st={'+item.n+':{a:'+JSON.stringify(letter)+',c:1}};quiz()',context);
  assert.ok(appElement.innerHTML.includes((key.acceptedAnswers||[key.a]).includes(letter)?'>Correcto.':'>Incorrecto.'),key.originalId+':'+letter);
 }
}
assert.ok(independentCount>=74);console.log('PASS: '+independentCount+' independent original-question reviews and UI scoring.');
