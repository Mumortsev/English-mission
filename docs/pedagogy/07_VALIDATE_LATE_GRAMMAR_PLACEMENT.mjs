// Stage07: place original late grammar candidates on existing checkpoints.
// Scheduling is a necessary condition, not author acceptance or independent credit.
import fs from 'node:fs';import assert from 'node:assert/strict';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
export function compileLateGrammar(bindings,review,map,route){
 const M=new Map(map.micro.map(x=>[x.id,x])),L=new Map(map.lexical.map(x=>[x.key,x]));
 const B=new Map(bindings.rows.map(x=>[x.id,x])),holds=review.lateGrammarHolds;
 assert.equal(B.size,bindings.rows.length);
 const late=bindings.rows.filter(r=>r.candidateMinimumChapter>M.get(r.target).chapter);
 assert.equal(late.length,151);assert.equal(new Set(holds.map(x=>x.id)).size,late.length);
 assert.deepEqual(holds.map(x=>x.id).sort(),late.map(x=>x.id).sort());
 const chapterOf=new Map();
 function grammarFloor(id,stack=[]){
  assert(!stack.includes(id),id);if(chapterOf.has(id))return chapterOf.get(id);
  const g=M.get(id);assert(g,id);const next=[...stack,id];
  const required=g.requiresAll.map(z=>grammarFloor(z,next));
  const alternatives=g.requiresAny.length?Math.min(...g.requiresAny.map(alt=>Math.max(0,...alt.map(z=>grammarFloor(z,next))))):0;
  const n=Math.max(g.chapter,...required,alternatives);chapterOf.set(id,n);return n;
 }
 const groups=new Map();
 for(const r of bindings.rows){
  const k=r.target+'|'+r.channel,a=groups.get(k)??[];
  assert(M.get(r.target)?.channels.includes(r.channel),r.id);assert.equal(r.unresolvedSense.length,0);
  a.push(r);groups.set(k,a);
 }
 const rows=[];
 for(const h of holds){
  const r=B.get(h.id),g=M.get(h.target);assert(r&&g&&r.target===h.target&&r.channel===h.channel);
  assert.equal(h.originalChapter,g.chapter);assert.equal(h.notBeforeChapter,r.candidateMinimumChapter);
  const surfaces=r.parts.filter(x=>typeof x[1]==='string'&&!x[1].startsWith('GEN-')).map(([surface,key])=>{const l=L.get(key);assert(l&&l.forms.some(f=>f.normalize('NFKC').toLowerCase().replace(/’/g,"'")===surface.normalize('NFKC').toLowerCase().replace(/’/g,"'")),r.id+' '+surface);return {surface,key,minimumChapter:l.chapter};});
  const blocking=[...new Set(surfaces.filter(x=>x.minimumChapter>g.chapter).map(x=>x.key))].sort();
  assert.deepEqual([...h.blockingLexicalKeys].sort(),blocking,r.id);
  const group=groups.get(r.target+'|'+r.channel).sort((a,b)=>a.id.localeCompare(b.id));
  assert.equal(group.length,3,r.id);
  const order=group.findIndex(x=>x.id===r.id),phase=order===2?'review':'independent';
  // If the original review row has earlier vocabulary than an initial sample,
  // keep it behind both independent sample floors as well as the time requirement.
  const floor=Math.max(h.notBeforeChapter,grammarFloor(r.target),...(phase==='review'?group.slice(0,2).map(x=>x.candidateMinimumChapter):[]));
  const chapter=route.chapters[floor],checkpoint=chapter?.episodes.at(-1)?.id;assert(checkpoint,r.id);
  rows.push({id:r.id,target:r.target,channel:r.channel,originalChapter:g.chapter,notBeforeChapter:floor,sourceMinimumChapter:h.notBeforeChapter,checkpoint,phase,minimumHoursAfterIndependent:phase==='review'?24:0,blockingLexicalKeys:blocking,surfaces,exactChannelAndConstructionReviewRequired:true,authorValidated:false,independentCredit:false});
 }
 return rows;
}
const b=read('07_GRAMMAR_CONTEXT_BINDINGS.json'),v=read('07_VARIANT_SCOPE_REVIEW.json'),m=read('07_CAMPAIGN_MAP.json'),r=read('07_EDUCATIONAL_ROUTE.json'),rows=compileLateGrammar(b,v,m,r);
assert.equal(rows.length,151);assert.equal(new Set(rows.map(x=>x.id)).size,151);
assert(rows.every(x=>x.notBeforeChapter>=x.sourceMinimumChapter&&x.notBeforeChapter>x.originalChapter&&r.chapters[x.notBeforeChapter].episodes.some(e=>e.id===x.checkpoint)&&!x.authorValidated&&!x.independentCredit));
assert(rows.filter(x=>x.phase==='review').every(x=>x.minimumHoursAfterIndependent===24));
const broken=structuredClone(v);broken.lateGrammarHolds[0].notBeforeChapter=0;assert.throws(()=>compileLateGrammar(b,broken,m,r));
const missing=structuredClone(v);missing.lateGrammarHolds.pop();assert.throws(()=>compileLateGrammar(b,missing,m,r));
const report={version:'0.40',originalLateRows:151,checkpointDispositions:rows.length,remainingUnscheduledLateRows:0,reviewRows:rows.filter(x=>x.phase==='review').length,semanticAcceptancePending:rows.length,stageAccepted:false};
console.log(JSON.stringify(process.argv.includes('--rows')?{report,rows}:report,null,2));
