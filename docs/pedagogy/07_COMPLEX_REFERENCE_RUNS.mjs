// Reference design only: trusted instrumentation/verifier are injected. No production ASR or registry activation.
export function referenceSpec(spec,data,source){
 const copy=structuredClone(spec),seen=new Set();
 if(!Array.isArray(source?.tasks))throw Error('Missing stage 07 source overlay registry');
 const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
 const sourceById=new Map(source.tasks.map(x=>[x.id,x]));
 if(sourceById.size!==source.tasks.length)throw Error('Duplicate source overlay ID');
 for(const t of [...data.contracts,...(data.branchCases??[])])if(t.overlayCaseId){
  // The reference registry must never admit a draft, foreign path, or unsupported branch.
  const key=t.pathId+"|"+t.overlayCaseId;
  const allowed={A201:["match","mismatch"],A203:["clear","replacement_clear","replacement_unavailable"]};
  if(t.authorValidated!==true||t.registryStatus!=="reference_only"||t.pathId!==t.outcomeId||
     !spec.mandatoryOverlayPaths.includes(t.pathId)||t.overlayVersion!=="2.1-audit"||
     !allowed[t.pathId]?.includes(t.branch)||typeof t.contextKey!=="string"||
     !t.contextKey.startsWith(t.pathId+"|")||!t.overlayCaseId.startsWith("07-A09-"+t.pathId+"-")||seen.has(key))
   throw Error("Invalid stage 07 reference overlay: "+t.overlayCaseId);
  const candidate=sourceById.get(t.overlayCaseId);
  let fact;try{fact=JSON.parse(t.factKey.slice(t.pathId.length+1));}catch{throw Error('Invalid stage 07 reference overlay: '+t.overlayCaseId);}
  if(!candidate||candidate.pathId!==t.pathId||candidate.branch!==t.branch||candidate.overlayVersion!==t.overlayVersion||
     t.contextKey!==t.pathId+'|'+candidate.visibleKey||!t.factKey.startsWith(t.pathId+'|')||
     JSON.stringify(canonical(fact))!==JSON.stringify(canonical(candidate.truth)))
   throw Error('Invalid stage 07 reference overlay: '+t.overlayCaseId);
  seen.add(key);
  const a=copy.overlayCases[t.pathId]??=[];
  const visibleKey=t.contextKey.slice(t.pathId.length+1),existing=a.find(x=>x.id===t.overlayCaseId);
  if(existing&&(existing.visibleKey!==visibleKey||existing.branch!==t.branch))throw Error("Conflicting overlay: "+t.overlayCaseId);
  if(!existing)a.push({id:t.overlayCaseId,visibleKey,branch:t.branch});
 }
 return copy;
}
const canon=v=>typeof v==="string"?v.trim().toLowerCase().replace(/\s+/g," ").replace(/^0(\d:)/,"$1"):Array.isArray(v)?v.map(canon):v;
const equal=(a,b)=>typeof b==="number"&&typeof a==="string"&&a.trim()!==""&&Number.isFinite(Number(a))?Number(a)===b:JSON.stringify(canon(a))===JSON.stringify(canon(b));
export function makeComplexReference(t,input,ev){
 const seq=t.evaluatorOnly.complexSequence,logs=input.events??[],done=new Map(),recordings=new Set(),observations=[];
 let fault=false,navigation=null;
 for(let i=0;i<seq.length;i++){
  const s=seq[i],r=logs[i];
  if(!r||r.id!==s.id||r.stimulusId!==t.id+":"+s.id||r.presented!==true||r.support!==s.support||r.answerLeak||r.hint||r.technicalFailure)break;
  const keys=Object.keys(s.expected);let results={};
  if(s.kind==="audio"){
   if(r.audioPlayed!==true||r.deviceHealthy!==true||r.transcriptShown===true)break;
   if(s.masked&&(r.maskedRendered!==true||r.criticalFactAudible!==false))break;
   if(!s.masked&&r.maskedRendered===true)break;
  }else if(s.kind==="speech"||s.kind==="pronunciation"){
   if(r.recorded!==true||r.imitated===true||r.calibratedVerifier!==true||typeof r.recordingId!=="string"||!r.recordingId||recordings.has(r.recordingId)||r.verifierRecordingId!==r.recordingId)break;
   if(s.userInitiatedRepair&&r.userInitiated!==true)break;
   recordings.add(r.recordingId);
   if(s.kind==="pronunciation"){
    if(r.blindRoleHidden!==true||r.blindModelHidden!==true||typeof r.blindListenerId!=="string"||!r.blindListenerId||typeof r.calibrationId!=="string"||!r.calibrationId)break;
    for(const k of keys)if(r.blindDecoded?.[k]!==undefined&&r.blindDecoded[k]!==null)results[k]=equal(r.blindDecoded[k],s.expected[k])?"correct":"incorrect";
   }else for(const k of keys)if(["correct","incorrect"].includes(r.semantic?.[k]))results[k]=r.semantic[k];
  }else if(s.kind==="action"){
   if(r.actualSelection!==true||r.firstCommittedSelection!==true||!s.audioSource||done.get(s.audioSource)!=="correct"||r.observedAudioId!==t.id+":"+s.audioSource)break;
   for(const k of keys)if(r.values?.[k]!==undefined&&r.values[k]!==null)results[k]=equal(r.values[k],s.expected[k])?"correct":"incorrect";
  }else if(s.kind==="navigation"){
   if(r.actualNavigation!==true||!Array.isArray(r.moves)||!r.moves.length||!s.graph||!s.world)break;
   let node=s.graph.start,valid=true;const route=[];
   for(const d of r.moves){const edge=s.graph.edges.find(x=>x.from===node&&x.direction===d);if(!edge){valid=false;break;}route.push(d);node=edge.to;}
   const observed=s.world.worldByNode[node];
   navigation=valid&&!!observed&&node===s.world.destinationNode&&equal(route,s.world.route)&&equal(r.observedLandmark,observed.landmark)&&equal(observed.landmark,s.world.landmark)&&observed.destination===s.expected.arrival;
   for(const k of keys)results[k]=navigation?"correct":"incorrect";
  }else if(s.kind!=="reveal")break;
  const status=Object.values(results).includes("incorrect")?"incorrect":Object.keys(results).length===keys.length?"correct":"incomplete";
  done.set(s.id,status);
  if(status!=="correct"){if(status==="incorrect")fault=true;break;}
 }
 const complete=done.size===seq.length&&[...done.values()].every(x=>x==="correct");
 const repaired=Array.isArray(t.evaluatorOnly.repairSequence)&&t.evaluatorOnly.repairSequence.every(id=>done.get(id)==="correct");
 for(const rule of t.evaluatorOnly.rules){
  if(!rule.steps.every(id=>done.get(id)==="correct"))continue;
  const steps=rule.steps.map(id=>seq.find(x=>x.id===id));
  const ch=rule.modality;
  const hasAudio=steps.some(x=>x?.kind==="audio"&&!x.masked);
  if(ch==="L"&&(!hasAudio||!steps.some(x=>x?.kind==="action")))continue;
  if(ch==="I-oral"&&(!hasAudio||!steps.some(x=>x?.kind==="speech")))continue;
  if(ch==="S"&&!steps.some(x=>x?.kind==="speech"))continue;
  if(ch==="P"&&!steps.some(x=>x?.kind==="pronunciation"))continue;
  const support=rule.support??"H0";
  if(support==="H1"&&!repaired)continue;
  const extra=ch==="L"?{actualMode:"audio_observation",audioPlayed:true}:ch==="P"?{actualMode:"recorded_speech",calibratedVerifier:true,blindIntelligibility:true}:{actualMode:"recorded_speech",calibratedVerifier:true,...(ch==="I-oral"?{audioPlayed:true,consequentialExchange:true}:{})};
  observations.push(ev(ch,rule.slot,"correct",{...extra,support,...(support==="H1"?{h1Allowed:true,naturalRepair:true,userInitiatedRepair:true,audibleFollowup:true,firstPass:false}:{}),...(rule.firstPass!==undefined&&rule.firstPass!==null?{firstPass:rule.firstPass}:{})}));
 }
 return {observations,complete,fault,repairObserved:repaired,repairResolved:repaired,actions:navigation===null?{}:{arrival:navigation?"correct":"incorrect"}};
}
