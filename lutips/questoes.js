/* Extraction index from the complete 1004-page LUTIPS text.
 * Entries are NOT automatically validated answers. Fragmented PDF items
 * retain their source text, even when some option parsing fails.
 */
(function(){
'use strict';
const pages=(window.LUTIPS_PAGES||[]).slice().sort((a,b)=>a[0]-b[0]);
const results=[];
let current=null;
const heading=/^\s*(\d{1,4})\s*[.)]\s*(.*)$/;
for(const [page,text] of pages){
 for(const [lineIndex,line] of text.split(/\r?\n/).entries()){
  const m=line.match(heading);
  // Some numbered lines are incidental references; requiring a plausible
  // question number avoids treating years and numbered paragraphs as exams.
  if(m&&Number(m[1])>0&&Number(m[1])<=500&&(m[2].trim().length>=9||!m[2].trim())){
   if(current)results.push(current);
   current={page,line:lineIndex,number:Number(m[1]),raw:(m[2]||'')+'\n'};
  }else if(current){
   current.raw+=line+'\n';
  }
 }
}
if(current)results.push(current);
const cleaned=results.map((r,i)=>{
 const raw=r.raw.replace(/\bLU CAMPOS\b/g,'').replace(/\bCAMPOS MARÍA LUCÍA – MEDICINA\.?\b/g,'').trim();
 const lines=raw.split('\n');
 const optionStart=/^\s*([A-Ea-e])\s*[.)]\s*(.*)$/;
 let stem=[],opts=[],active=null;
 for(const line of lines){
  const m=line.match(optionStart);
  if(m){
   if(active)opts.push(active);
   active={letter:m[1].toUpperCase(),text:m[2].trim()};
  }else if(active){
   active.text+=' '+line.trim();
  }else stem.push(line);
 }
 if(active)opts.push(active);
 // Ignore repeated option letters and malformed extractions.
 const unique=new Set(opts.map(o=>o.letter));
 const parsed=opts.length>=2&&opts.length<=5&&unique.size===opts.length;
 return {
  id:r.page+':'+r.number+':'+i,
  page:r.page,
  line:r.line,
  number:r.number,
  stem:(parsed?stem.join(' '):raw).replace(/\s+/g,' ').trim(),
  options:parsed?opts.map(o=>o.text.trim()):[],
  letters:parsed?opts.map(o=>o.letter):[],
  original:raw
 };
}).filter(r=>r.stem.length>12);
window.LUTIPS_QUESTIONS=cleaned;
})();