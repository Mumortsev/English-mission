// Stage07: author-reference observations for selected existing C components.
// These contracts do not create new missions, alter 01–06, or grant full outcome credit.
import {makeModel,DAY} from './06_ADAPTIVE_ENGINE.mjs';
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/’/g,"'").replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim();
const canon=x=>typeof x==='string'?x.normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' '):Array.isArray(x)?x.map(canon):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canon(x[k])])):x;
const eq=(a,b)=>JSON.stringify(canon(a))===JSON.stringify(canon(b));
const must=(v,m)=>{if(!v)throw Error(m)};
const uniq=a=>[...new Map(a.map(x=>[x.id+'|'+x.modality+'|'+(x.form??''),x])).values()];
export function makeComponentReference(data,decisions,map,spec,route){
 const model=makeModel(spec),M=new Map(map.micro.map(x=>[x.id,x])),L=new Map(map.lexical.map(x=>[x.key,x])),C=new Map(spec.skills.map(x=>[x.id,x]));
 const routePath=new Map(route.chapters.flatMap((c,i)=>c.episodes.flatMap(e=>e.situations.map(s=>[s.id,{chapter:i,episode:e.id}]))));
 const chapterRoute=route.chapters.map(c=>c.episodes.at(-1)?.id);
 function gram(id,prefer,trail=[]){
  const g=M.get(id);must(g&&g.scope!=='support_only'&&!trail.includes(id),'bad grammar '+id);
  // Grammar channel explicitly recorded. An available productive prerequisite never implies receptive credit.
  const modality=g.channels.includes(prefer)?prefer:(g.channels.includes('R')?'R':g.channels.includes('S')?'S':g.channels[0]);
  const prerequisites={};
  for(const p of [...g.requiresAll,...(g.requiresAny[0]??[])])prerequisites[p]=gram(p,modality,[...trail,id]);
  return {id,modality,...(Object.keys(prerequisites).length?{prerequisites}:{})};
 }
 function flattenDep(d){return [d,...Object.values(d.prerequisites??{}).flatMap(flattenDep)];}
 function bind(b,ch,t,role,stimulus){
  if(b.generator){const name=['GEN-NAMES','GEN-PLACE-NAMES'].includes(b.generator)&&role.toLowerCase().includes(b.surface.toLowerCase());const code=ch==='R'&&b.generator==='GEN-FLIGHT-CODE_REVIEW'&&/^[A-Z]{2}$/.test(b.surface)&&(stimulus??'').split(' / ').some(part=>part.startsWith(b.surface)&&/^[0-9]{2,4}$/.test(part.slice(b.surface.length)));const number=ch==='R'&&b.generator==='GEN-NUMBERS_OR_TIME_REVIEW'&&/^([0-9]{1,4}|[0-9]{2}:[0-9]{2})$/.test(b.surface)&&(stimulus??'').includes(b.surface);must(name||code||number,'generator not supplied '+t.id+' '+b.surface);return null;}
  const l=L.get(b.key),form=l?.forms.find(f=>norm(f)===norm(b.surface));
  must(l&&form&&l.channels.includes(ch),'form/channel '+t.id+' '+b.key+' '+b.surface+' '+ch);
  return {id:l.key,modality:ch,form};
 }
 const tasks=[],contracts=new Map();
 for(const group of decisions.groups){
  const {skillId,slot,modality}=group,original=data.groups.find(g=>g.skillId===skillId&&g.slot===slot);
  const component=C.get(skillId)?.components.find(c=>c.slot===slot);
  must(original&&original.modality===modality&&component,'bad component '+skillId+'/'+slot);
  must(group.cases.length===3&&new Set(group.cases.map(x=>x.id)).size===3,'invalid cases');
  const key=skillId+'|'+slot;must(!contracts.has(key),'duplicate group');contracts.set(key,{skillId,slot,requiredModalities:[modality],authorValidated:true,reviewScope:'author_reference_only'});
  for(const [i,d] of group.cases.entries()){
   const t=original.cases.find(x=>x.id===d.id);must(t&&t.modality===modality,'unreviewed case '+d.id);
   const {pathId,sourceSlot}=d.source??group,source=original.referenceEvidence.find(p=>p.pathId===pathId&&p.slot===sourceSlot);
   must(component.evidencePaths.some(p=>p.pathId===pathId&&p.slot===sourceSlot)&&source?.sourceObservations.some(x=>(modality==='S'?x.responseModes:x.inputModes).includes(modality))&&!spec.mandatoryOverlayPaths.includes(pathId),'bad component path '+d.id);
   const reading=d.reading??t.visible.reading,audio=d.audio??t.visible.audioScript,role=d.role,repair=d.repair??null;
   must(!!repair===!!t.execution.repairRequired,'repair definition '+d.id);
   if(repair)must(modality==='S'&&!audio&&repair.maskedAudio.includes('[masked]')&&repair.clearAudio===t.evaluatorOnly.correctiveAudio&&repair.followupFact!==undefined&&!repair.maskedAudio.includes(String(repair.followupFact)),'bad repair '+d.id);
   must(modality==='R'?!!reading&&!audio:modality==='L'?!!audio&&!reading:!reading,'stimulus mode '+t.id);
   const stimulus=(d.stimulusBindings??t.readiness.stimulusBindings).map(b=>bind(b,modality==='R'?'R':'L',t,role,reading??audio??repair?.clearAudio)).filter(Boolean);
   const answer=(d.answerBindings??t.readiness.answerBindings).map(b=>bind(b,'S',t,role,reading??audio)).filter(Boolean);
   const grammar=d.grammar.map(id=>gram(id,modality==='S'?'S':modality));
   const dependencies=uniq([...stimulus,...answer,...grammar]);
   const notBefore=Math.max(original.chapter,routePath.get(pathId)?.chapter??0,t.readiness.notBeforeChapter,...dependencies.flatMap(flattenDep).map(x=>M.get(x.id)?.chapter??L.get(x.id)?.chapter??99));
   must(notBefore<=17&&chapterRoute[notBefore],'unscheduled '+t.id);
   // Delayed practice is attached to an existing checkpoint, not a new mission or a story gate.
   const episode=routePath.get(pathId)?.chapter===notBefore?routePath.get(pathId).episode:chapterRoute[notBefore];
   const expected=d.expected,options=d.choices?.map((x,j)=>({id:'c'+j,label:x.label,value:x.value}))??null;
   must(Object.keys(expected).length>0&&(modality==='S'?!options:options?.length>=2&&Object.keys(expected).length===1&&options.filter(x=>eq(x.value,Object.values(expected)[0])).length===1),'bad rubric '+t.id);
   const factKey=JSON.stringify(canon({role,reading:reading??null,audio:audio??repair?.clearAudio??null,expected})),contextKey=skillId+'|'+slot+'|'+role;
   const visible={role,reading:reading??null,choices:options?.map(({id,label})=>({id,label}))??null};
   tasks.push({id:t.id,skillId,componentSlot:slot,pathId,sourceSlot,chapter:notBefore,sourceChapter:original.chapter,checkpoint:episode,band:original.band,channels:(audio||repair)&&modality==='S'?['L','S']:[modality],modality,dependencies,contextKey,factKey,phase:i===2?'review':'independent',authorValidated:true,exactDependenciesComplete:true,fresh:true,visible,evaluatorOnly:{expected,options,model:d.model??t.evaluatorOnly.model,audio,repair}});
  }
  const ts=tasks.filter(t=>t.skillId===skillId&&t.componentSlot===slot);
  must(new Set(ts.map(t=>t.contextKey)).size===3&&new Set(ts.map(t=>t.factKey)).size===3,'repeated context '+key);
 }
 const entries=new Map(tasks.map(t=>[t.id,t]));
 must(entries.size===tasks.length,'duplicate ID');
 function view(id){const t=entries.get(id);return t?{id:t.id,checkpoint:t.checkpoint,visible:structuredClone(t.visible),channels:t.channels}:null;}
 function eligible(id,p,now,cap,chapter,history=[]){
  const t=entries.get(id);if(!t||!Number.isInteger(chapter)||chapter<t.chapter||!model.taskReady(t,p,now,cap))return false;
  const prior=history.filter(e=>e.skillId===t.skillId&&e.componentSlot===t.componentSlot&&e.modality===t.modality&&e.at<=now&&entries.has(e.itemId));
  if(prior.some(e=>e.itemId===id||e.factKey===t.factKey||e.contextKey===t.contextKey))return false;
  if(t.phase==='review'){
   const correct=prior.filter(e=>model.classify(e)==='correct'&&entries.get(e.itemId)?.phase==='independent');
   if(new Set(correct.map(e=>e.itemId)).size<2||new Set(correct.map(e=>e.contextKey)).size<2||new Set(correct.map(e=>e.factKey)).size<2)return false;
   if(now-Math.max(...correct.map(e=>e.at))<DAY)return false;
  }
  return true;
 }
 function grade(id,input,identity,p,cap,chapter,history=[]){
  const t=entries.get(id),at=identity?.at,u=input;
  if(!t||!identity?.attemptId||!Number.isFinite(at)||!eligible(id,p,at,cap,chapter,history))return null;
  if(!u||u.trustedAdapter!==true||u.presentedTaskId!==id||u.support!==(t.evaluatorOnly.repair?'H1':'H0')||u.answerLeak||u.linguisticHint||u.imitation||u.copy||u.technicalFailure||u.firstCommitted!==true)return null;
  if(history.some(e=>e.attemptId===identity.attemptId))return null;
  const ch=t.modality,k=t.evaluatorOnly;let correct,extra={};
  if(k.repair){
   const r=k.repair,ev=u.repairEvents;
   if(!Array.isArray(ev)||ev.length!==4||ev.some((e,i)=>e.id!==id+':repair:'+i)||ev[0].kind!=='masked_audio'||ev[0].played!==true||ev[0].masked!==true||ev[0].transcriptShown||ev[1].kind!=='learner_speech'||ev[1].userInitiated!==true||ev[1].recordingId!==u.recordingId||ev[2].kind!=='clear_audio'||ev[2].played!==true||ev[2].transcriptShown||ev[3].kind!=='learner_action'||ev[3].firstCommitted!==true||ev[3].actualAction!==true||ev[3].fact===undefined)return null;
   // A natural repeat does not replace the independently observed spoken request and decoded fact.
   if(!eq(ev[3].fact,r.followupFact))return null;
   extra={h1Allowed:true,naturalRepair:true,userInitiatedRepair:true,audibleFollowup:true};
  }
  if(k.audio&&(u.audioPlayed!==true||u.audioStimulusId!==id+':audio'||u.transcriptShown===true))return null;
  if(ch==='R'||ch==='L'){
   if(u.actualAction!==true||ch==='R'&&(u.readingDisplayed!==true||u.readingStimulusId!==id+':reading'))return null;
   const chosen=k.options.find(o=>o.id===u.selected);if(!chosen)return null;
   correct=eq(chosen.value,Object.values(k.expected)[0]);
   extra={actualMode:ch==='R'?'reading_observation':'audio_observation',...(ch==='L'?{audioPlayed:true}:{})};
  }else if(ch==='S'){
   if(u.recorded!==true||u.calibratedVerifier!==true||typeof u.recordingId!=='string'||!u.recordingId||u.verifierRecordingId!==u.recordingId||!u.decoded||Object.keys(k.expected).some(key=>u.decoded[key]===undefined||u.decoded[key]===null)||history.some(e=>e.recordingId===u.recordingId))return null;
   if(k.audio&&u.responseAfterAudio!==true)return null;
   correct=Object.keys(k.expected).every(key=>eq(u.decoded[key],k.expected[key]));
   extra={...extra,actualMode:'recorded_speech',calibratedVerifier:true,recordingId:u.recordingId};
  }else return null;
  return {schemaVersion:1,id:id+'|'+identity.attemptId,skillId:t.skillId,componentSlot:t.componentSlot,sourceSlot:t.sourceSlot,pathId:t.pathId,modality:ch,itemId:id,contextKey:t.contextKey,factKey:t.factKey,attemptId:identity.attemptId,at,phase:t.phase,semantic:correct?'correct':'incorrect',targetForm:'not_targeted',support:k.repair?'H1':'H0',verification:'verified',trustedAdapter:true,answerHidden:true,fresh:true,...extra};
 }
 function skillStatus(id,events,at){
  // Only accept observations produced for a matching reviewed task and exact scope.
  const valid=events.filter(e=>{const t=entries.get(e.itemId);return t&&t.skillId===id&&e.skillId===id&&t.componentSlot===e.componentSlot&&t.modality===e.modality&&t.pathId===e.pathId&&t.sourceSlot===e.sourceSlot&&t.contextKey===e.contextKey&&t.factKey===e.factKey;});
  // Stage06's component status requires two independent contexts at least 24h apart.
  return model.skillStatus(id,[...contracts.values()].filter(c=>c.skillId===id),valid,at);
 }
 // The audio renderer is trusted; UI never receives evaluator text in view().
 function trustedAudio(id,phase,p,at,cap,chapter,history=[],repairRequest=null){
  const t=entries.get(id);if(!t||!eligible(id,p,at,cap,chapter,history))return null;
  const k=t.evaluatorOnly;if(!k.repair)return phase==='initial'?k.audio??null:null;
  if(phase==='initial')return k.repair.maskedAudio;
  if(phase==='followup'&&repairRequest?.trustedAdapter===true&&repairRequest?.presentedTaskId===id&&repairRequest?.userInitiated===true&&repairRequest?.recorded===true&&repairRequest?.calibratedVerifier===true&&repairRequest.recordingId&&repairRequest.recordingId===repairRequest.verifierRecordingId&&eq(repairRequest.decoded,k.expected))return k.repair.clearAudio;
  return null;
 }
 return {tasks,contracts:[...contracts.values()],model,view,eligible,grade,skillStatus,trustedAudio};
}
