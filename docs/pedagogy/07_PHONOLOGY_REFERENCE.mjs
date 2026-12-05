// Stage 07 pronunciation reference contract: evaluate understood facts, not native-like accent.
// No production speech engine, no independent 06 lexical/grammar credit, no new story missions.
import {makeModel,DAY} from './06_ADAPTIVE_ENGINE.mjs';
const canon=x=>typeof x==='string'?x.trim().toLowerCase().replace(/\s+/g,' '):Array.isArray(x)?x.map(canon):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canon(x[k])])):x;
const eq=(a,b)=>JSON.stringify(canon(a))===JSON.stringify(canon(b));
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
export function makePhonologyBank(data,map,spec,route){
 const model=makeModel(spec),M=new Map(map.micro.map(x=>[x.id,x])),L=new Map(map.lexical.map(x=>[x.key,x])),P=new Map(map.phonology.map(x=>[x.id,x]));
 const checkpoints=new Map(route.chapters.flatMap(c=>c.episodes.map(e=>[e.id,c.id])));
 function gram(id,chapter,prefer='S',trail=[]){
  const g=M.get(id);assert(g&&g.chapter<=chapter&&g.scope!=='support_only'&&!trail.includes(id),'phonology grammar '+id);
  const modality=g.channels.includes(prefer)?prefer:(g.channels.includes('R')?'R':g.channels[0]),prerequisites={};
  for(const p of [...g.requiresAll,...(g.requiresAny[0]??[])])prerequisites[p]=gram(p,chapter,modality,[...trail,id]);
  return {id,modality,...(Object.keys(prerequisites).length?{prerequisites}:{})};
 }
 const tasks=data.phonology.map(t=>{
  const target=P.get(t.targetId),r=t.referenceReview,chapter=t.notBeforeChapter;
  assert(target&&r?.reviewed&&r.scope==='author_design_only'&&r.noAutomaticLanguageCredit&&chapter>=target.chapter,'unreviewed phonology '+t.id);
  assert(checkpoints.get(r.checkpoint)==='CH'+String(chapter).padStart(2,'0'),'checkpoint '+t.id);
  assert(t.approved===false&&t.independentCredit===false&&t.delivery.hideModel&&t.delivery.blindListener&&t.delivery.noImitation,'phonology approval boundary '+t.id);
  const deps=t.readiness.lexical.map(l=>{const x=L.get(l.key);assert(x&&x.forms.includes(l.form)&&x.channels.includes('S')&&x.chapter===l.chapter&&chapter>=x.chapter,'phonology lexical '+l.key);return {id:l.key,modality:'S',form:l.form};});
  for(const g of t.readiness.grammar){assert(M.get(g.id)?.chapter===g.chapter,'phonology grammar chapter');deps.push(gram(g.id,chapter));}
  for(const g of t.readiness.generators??[])assert(g.id==='GEN-PLACE-NAMES'&&g.source==='role_card'&&g.requireSpelling===false&&t.visible.prompt.includes(g.surface),'generator readiness');
  return {...t,phase:t.sample==='delayed_candidate'?'review':'independent',chapter,channels:['P'],dependencies:deps,authorValidated:true,exactDependenciesComplete:true,fresh:true,contextKey:t.contextId,factKey:t.factId};
 });
 const byId=new Map(tasks.map(t=>[t.id,t]));
 assert(tasks.length===45&&byId.size===45&&P.size===15,'phonology inventory');
 for(const id of P.keys()){
  const group=tasks.filter(t=>t.targetId===id);assert(group.length===3&&group.filter(t=>t.phase==='review').length===1&&new Set(group.map(t=>t.contextKey)).size===3&&new Set(group.map(t=>JSON.stringify(canon(t.referenceReview.expectedBlindDecoded)))).size===3,'fresh phonology facts '+id);
 }
 function view(id){const t=byId.get(id);return t?{id:t.id,visible:structuredClone(t.visible),checkpoint:t.referenceReview.checkpoint,mode:'recorded_speech'}:null;}
 function eligible(id,profile,at,cap,chapter,history=[]){
  const t=byId.get(id);if(!t||!Number.isInteger(chapter)||chapter<t.chapter||!model.taskReady(t,profile,at,cap))return false;
  const prior=history.filter(x=>x.targetId===t.targetId&&Number.isFinite(x.at)&&x.at<=at&&x.verified===true);
  if(prior.some(x=>x.itemId===t.id||x.factKey===t.factKey||x.contextKey===t.contextKey))return false;
  if(t.phase==='review'){
   const correct=prior.filter(x=>x.phase==='independent'&&x.status==='intelligible'&&x.feature==='demonstrated');
   if(new Set(correct.map(x=>x.contextKey)).size<2||new Set(correct.map(x=>x.factKey)).size<2)return false;
   if(at-Math.max(...correct.map(x=>x.at))<Math.max(1,t.minimumHoursAfterIndependent/24)*DAY)return false;
  }
  return true;
 }
 function evaluate(id,input,identity,profile,cap,chapter,history=[]){
  const t=byId.get(id),at=identity?.at;
  if(!t||!identity?.attemptId||!Number.isFinite(at)||!eligible(id,profile,at,cap,chapter,history))return {status:'not_eligible',evidence:null};
  const u=input,unverified=()=>({status:'unverified',evidence:null});
  if(!u||u.trustedAdapter!==true||u.support!=='H0'||u.presentedRoleId!==id||u.answerLeak||u.imitation||u.hint||u.technicalFailure||u.recorded!==true||u.calibratedVerifier!==true||u.blindRoleHidden!==true||u.blindModelHidden!==true||
   typeof u.recordingId!=='string'||!u.recordingId||u.verifierRecordingId!==u.recordingId||
   typeof u.listenerId!=='string'||!u.listenerId||typeof u.calibrationId!=='string'||!u.calibrationId||
   !['demonstrated','not_demonstrated','not_targeted'].includes(u.feature))return unverified();
  if(history.some(x=>x.attemptId===identity.attemptId||x.recordingId===u.recordingId))return unverified();
  const expected=t.referenceReview.expectedBlindDecoded,decoded=u.blindDecoded;
  if(!decoded||Object.keys(expected).some(k=>decoded[k]===undefined||decoded[k]===null))return unverified();
  const understood=Object.keys(expected).every(k=>eq(decoded[k],expected[k]));
  const status=understood?'intelligible':'meaning_incorrect',feature=understood?u.feature:'not_demonstrated';
  const evidence={itemId:t.id,targetId:t.targetId,contextKey:t.contextKey,factKey:t.factKey,phase:t.phase,attemptId:identity.attemptId,at,recordingId:u.recordingId,verified:true,status,feature,languageCredit:false};
  return {status,feature,evidence,languageCredit:false};
 }
 function targetStatus(id,history,at){
  const group=tasks.filter(t=>t.targetId===id);if(!group.length)return 'unknown';
  const rows=history.filter(e=>e.targetId===id&&e.at<=at&&e.verified&&e.status==='intelligible'&&e.feature==='demonstrated'&&group.some(t=>t.id===e.itemId&&t.factKey===e.factKey&&t.contextKey===e.contextKey&&t.phase===e.phase));
  const distinct=[...new Map(rows.map(e=>[e.itemId,e])).values()],initial=distinct.filter(e=>e.phase==='independent'),delayed=distinct.find(e=>e.phase==='review');
  if(initial.length===2&&delayed&&delayed.at-Math.max(...initial.map(e=>e.at))>=DAY&&new Set(distinct.map(e=>e.recordingId)).size===3&&new Set(distinct.map(e=>e.attemptId)).size===3)return 'retained_reference';
  return initial.length===2?'independent_reference':initial.length?'provisional_reference':'not_evidenced';
 }
 return {tasks,view,eligible,evaluate,targetStatus,model};
}
