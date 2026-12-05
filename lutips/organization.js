/* Organización de los simulacros; datos, claves e identificadores originales conservados. */
(function(){
'use strict';
const names={
 'lutips-p0786':'Simulacro Choice 2008','lutips-p0625':'Simulacro Choice 2013','lutips-p0660':'Simulacro Choice 2015',
 'lutips-p0594':'Simulacro Choice 2019','lutips-p0866':'Simulacro Choice 2021',
 'abril-2022':'Simulacro Choice 2022/1','diciembre-2022':'Simulacro Choice 2022/2','lutips-p0512':'Simulacro Choice 2022/3',
 'febrero-2023':'Simulacro Choice 2023/1','lutips-p0488':'Simulacro Choice 2023/2',
 'febrero-2024':'Simulacro Choice 2024/1','julio-2024':'Simulacro Choice 2024/2','diciembre-2024':'Simulacro Choice 2024/3',
 'febrero-2025':'Simulacro Choice 2025/1','osce-agosto-2025':'Simulacro Choice 2025/2','diciembre-2025':'Simulacro Choice 2025/3',
 'iar-2026-completo':'Simulacro Choice 2026/1','iar-agosto-2026':'Simulacro Choice 2026/2',
 'lutips-p0539':'Cirugía 2019','lutips-p0561':'Pediatría 2019'
};
const merged=['lutips-p0866','lutips-p0874','lutips-p0877'],specialty={'lutips-p0539':'Cirugía','lutips-p0561':'Pediatría'};
function organizeCatalog(raw){
 const parts=merged.map(id=>raw.find(e=>e.id===id));
 if(parts[0]&&parts.some(e=>!e))throw Error('Simulacro 2021 incompleto');
 return raw.filter(e=>!merged.slice(1).includes(e.id)).map(e=>{
  let card={...e,name:names[e.id]||e.name};
  if(specialty[e.id])card={...card,year:'Por especialidad',group:specialty[e.id]};
  if(e.id===merged[0]){const buckets=new Map();for(const p of parts)for(const [v,ids,keys] of p.buckets){const b=buckets.get(v)||['',''];b[0]+=(b[0]?',':'')+ids;b[1]+=keys;buckets.set(v,b)}card={...card,total:parts.reduce((n,p)=>n+p.total,0),valid:parts.reduce((n,p)=>n+p.valid,0),closed:parts.reduce((n,p)=>n+p.closed,0),buckets:[...buckets].map(([v,b])=>[v,...b]),sourceSections:merged.slice()};}
  // Los registros sin clave por original incompleto se conservan en el archivo, no en el simulacro.
  if(card.closed){const buckets=card.buckets.map(([variant,ids,keys])=>{const keep=ids.split(',').map((id,i)=>[id,keys[i]]).filter(([,key])=>key!=='!');return [variant,keep.map(x=>x[0]).join(','),keep.map(x=>x[1]).join('')]}).filter(b=>b[1]);card={...card,total:card.total-card.closed,closed:0,buckets};}
  return card;
 });
}
function organizeSections(sections,byQuestion){
 const parts=merged.map(id=>sections.find(s=>s.id===id));
 if(parts[0]&&parts.some(s=>!s))throw Error('Secciones 2021 incompletas');
 const out=sections.filter(s=>!merged.slice(1).includes(s.id)).map(s=>{
  let entry={...s,title:names[s.id]||s.title};
  if(specialty[s.id])entry={...entry,year:null,group:specialty[s.id]};
  if(s.id===merged[0])entry={...entry,startPage:Math.min(...parts.map(p=>p.startPage)),endPage:Math.max(...parts.map(p=>p.endPage)),sourceSections:merged.slice()};
  return entry;
 });
 return {sections:out,assignment:Object.fromEntries(Object.entries(byQuestion).map(([id,section])=>[id,merged.includes(section)?merged[0]:section]))};
}
window.MED_EXAM_ORGANIZATION={names,organizeCatalog,organizeSections};
})();
