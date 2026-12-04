// Pure reference implementation for pedagogy 06, not PWA/runtime or trusted ASR implementation.
export const DAY=86400000;
export function makeModel(spec){
 const T=spec.thresholds, M=new Map(spec.microProfiles.map(x=>[x.id,x])), L=new Map(spec.lexicalProfiles.map(x=>[x.id,x])), O=new Map(spec.outcomes.map(x=>[x.id,x])), E=new Map(spec.exits.map(x=>[x.id,x]));
 const canonical=id=>L.get(id)?.key??id;
 const overlayCase=(path,id)=>spec.overlayCases[path]?.find(x=>x.id===id);
 const knownOverlay=(path,id,version)=>version==="2.1-audit"&&!!overlayCase(path,id);
 const key=(id,modality,form="")=>[canonical(id),modality,form].join("|");
 const knownState=(s,now)=>s&&["independent","retained"].includes(s.status)&&s.dueAt>now;
 const state=(p,id,ch,form="")=>p[key(id,ch,form)];
 const validModality=(id,ch)=>spec.modalities.includes(ch)&&((M.get(id)?.channels??L.get(id)?.channels??[]).includes(ch));
 const makeProfile=()=>({version:spec.version,events:[],story:[],skills:{},outcomeRuns:{},diagnostic:{},issues:[]});
 function profileAt(events,now){
  // deterministic replay: duplicate delivery ignored; conflicting same event ID quarantined.
  const sorted=[...events].filter(e=>Number.isFinite(e.at)&&e.at<=now&&typeof e.id==="string"&&e.id.length).sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id));
  const p=makeProfile(), byId=new Map(), conflict=new Set(), seenAttempts=new Set();
  for(const e of sorted){if(byId.has(e.id)&&JSON.stringify(byId.get(e.id))!==JSON.stringify(e))conflict.add(e.id);else byId.set(e.id,e);}
  for(const id of conflict)p.issues.push({id,reason:"event_id_conflict"});
  for(const e of byId.values()){
   if(conflict.has(e.id))continue;
   if(e.type==="story"){if(typeof e.sceneId==="string"&&!p.story.includes(e.sceneId))p.story.push(e.sceneId);continue;}
   if(e.type==="diagnostic"){if(!spec.diagnostics.some(x=>x.id===e.axis)||!["correct","incorrect","unverified","skipped"].includes(e.result)||typeof e.attemptId!=="string")continue;const a=p.diagnostic[e.axis]??=[];if(a.length<T.maxDiagnosticPerAxis&&Object.values(p.diagnostic).flat().length<T.maxDiagnosticTasks&&!Object.values(p.diagnostic).flat().some(x=>x.attemptId===e.attemptId))a.push(e);continue;}
   if(e.type!=="evidence"||!validModality(e.targetId,e.modality))continue;
   if(typeof e.attemptId!=="string"||!e.attemptId)continue;
   const isLex=L.has(e.targetId),form=isLex?e.form??"":"";if(isLex&&(!form||!L.get(e.targetId).forms.includes(form)))continue;
   const k=key(e.targetId,e.modality,form),ak=e.attemptId+"|"+k;if(seenAttempts.has(ak))continue;seenAttempts.add(ak);
   let s=p.skills[k]??={status:"unseen",samples:[],lastAt:null,dueAt:null,interval:0,independentAt:null,unverified:0,practice:0,failures:0};
   const result=classify(e);
   if(result==="technical"){s.unverified++;if(s.status==="unseen")s.status="unverified";continue;}
   if(result==="invalid")continue;
   if(result==="introduced"){if(["unseen","unverified"].includes(s.status))s.status="introduced";continue;}
   if(result==="supported"){s.practice++;if(["unseen","introduced","unverified"].includes(s.status))s.status="supported";continue;}
   if(M.get(e.targetId)?.supportOnly)continue;
   if(result==="incorrect"){s.failures++;s.status="needs_repair";s.samples=[];s.independentAt=null;s.interval=0;s.dueAt=e.at;s.lastAt=e.at;continue;}
   if(s.samples.some(x=>x.itemId===e.itemId||x.factKey===e.factKey))continue;
   const alreadyIndependent=s.independentAt!==null;
   s.samples.push({itemId:e.itemId,contextKey:e.contextKey,factKey:e.factKey,at:e.at,firstPass:e.support==="H0",diagnostic:!!e.diagnostic});
   s.lastAt=e.at;
   const distinctContexts=new Set(s.samples.map(x=>x.contextKey)).size,distinctFacts=new Set(s.samples.map(x=>x.factKey)).size;
   if(!alreadyIndependent){
    if(s.samples.length>=T.initialIndependentSamples&&distinctContexts>=T.minDistinctContexts&&distinctFacts>=T.minDistinctFacts&&s.samples.some(x=>!x.diagnostic)){s.status="independent";s.independentAt=e.at;s.interval=0;s.dueAt=e.at+T.reviewIntervalsDays[0]*DAY;}
    else s.status="provisional";
   }else if(e.at>=s.dueAt&&e.at-s.independentAt>=T.retentionMinDays*DAY&&!e.diagnostic){
    s.status="retained";s.interval=Math.min(s.interval+1,T.reviewIntervalsDays.length-1);s.dueAt=e.at+T.reviewIntervalsDays[s.interval]*DAY;
   }
  }
  for(const s of Object.values(p.skills))if(["independent","retained"].includes(s.status)&&s.dueAt<=now)s.status="review_due";
  p.events=[...byId.values()].filter(e=>!conflict.has(e.id));
  return p;
 }
 function classify(e){
  if(e.support===undefined||!["H0","H1","H2","H3","H4"].includes(e.support))return "invalid";
  if(e.technicalFailure||e.channelUnavailable||e.verification==="unverified"||e.verification==="ambiguous")return "technical";
  if(e.phase==="introduce")return "introduced";
  if(e.verification!=="verified"||e.trustedAdapter!==true)return "invalid";
  if(!["correct","incorrect"].includes(e.semantic)||!["correct","incorrect","not_targeted"].includes(e.targetForm))return "invalid";
  if(e.answerLeak||e.sameTrainingAnswer||e.imitation&&e.modality!=="P"||["H2","H3","H4"].includes(e.support))return "supported";
  if(e.support==="H1"&&!(e.h1Allowed&&e.naturalRepair&&e.audibleFollowup&&e.userInitiatedRepair&&!e.linguisticHint))return "supported";
  if(["S","I-oral","I-text"].includes(e.modality)&&e.answerHidden!==true)return "supported";
  if(["S","I-oral","P"].includes(e.modality)&&!(e.actualMode==="recorded_speech"&&e.calibratedVerifier===true))return "technical";
  if(e.modality==="L"&&!(e.actualMode==="audio_observation"&&e.audioPlayed===true&&e.answerHidden===true))return "invalid";
  if(e.modality==="R"&&!(e.actualMode==="reading_observation"&&e.answerHidden===true))return "invalid";
  if(e.modality==="W"&&!(["authored_text","constrained_form_fill"].includes(e.actualMode)&&e.answerHidden===true))return "supported";
  if(e.modality==="I-text"&&e.actualMode!=="text_exchange")return "invalid";
  if(["I-oral","I-text"].includes(e.modality)&&!e.consequentialExchange)return "invalid";
  if(e.modality==="P"&&!e.blindIntelligibility)return "technical";
  if(!e.fresh||!e.itemId||!e.contextKey||!e.factKey)return "supported";
  if(e.semantic==="incorrect"||M.has(e.targetId)&&e.targetForm==="incorrect"||L.has(e.targetId)&&["S","W"].includes(e.modality)&&e.targetForm==="incorrect")return "incorrect";
  if((M.has(e.targetId)||L.has(e.targetId)&&["S","W"].includes(e.modality))&&e.targetForm!=="correct")return "invalid";
  return "correct";
 }
 function dependencyReady(req,profile,now,trail=new Set()){
  if(!req||typeof req.id!=="string"||!validModality(req.id,req.modality))return false;
  const id=req.id, ch=req.modality, node=M.get(id), lx=L.get(id);
  if(lx){if(!lx.forms.includes(req.form)||!knownState(state(profile.skills,id,ch,req.form),now))return false;return true;}
  if(node.supportOnly||trail.has(id)||!knownState(state(profile.skills,id,ch),now))return false;
  const next=new Set([...trail,id]);
  // Explicit channel route per prerequisite is required, never infer speech from text.
  const map=req.prerequisites??{};
  const ready=x=>map[x]?.id===x&&dependencyReady(map[x],profile,now,next);
  return node.requiresAll.every(ready)&&(!node.requiresAny.length||node.requiresAny.some(route=>route.every(ready)));
 }
 function taskReady(task,profile,now,capabilities){
  if(!task||!task.id||!Array.isArray(task.dependencies)||!Array.isArray(task.channels)||!task.channels.every(x=>spec.modalities.includes(x)))return false;
  if(task.channels.some(x=>!channelAvailable(x,capabilities)))return false;
  if(task.band==="B1"&&!capabilities.optionalB1)return false;
  if(task.phase==="independent"||task.phase==="review"){
   if(!task.authorValidated||!task.fresh||!task.exactDependenciesComplete||!task.factKey||!task.contextKey)return false;
   if(task.target&&(!validModality(task.target.id,task.target.modality)||M.get(task.target.id)?.supportOnly))return false;
   if(task.target){const s=state(profile.skills,task.target.id,task.target.modality,task.target.form);if(s?.samples.some(x=>x.itemId===task.id||x.factKey===task.factKey))return false;}
   if(spec.mandatoryOverlayPaths.includes(task.pathId)&&!knownOverlay(task.pathId,task.overlayCaseId,task.overlayVersion))return false;
   if(task.pathId==="S-TKT-01"&&task.copyPhase)return false;
   return task.dependencies.every(x=>dependencyReady(x,profile,now));
  }
  return ["introduce","practice","diagnostic","supported_story"].includes(task.phase);
 }
 function channelAvailable(ch,c={}){if(ch==="L")return c.audio===true;if(["S","I-oral","P"].includes(ch))return c.microphone===true&&c.speechVerifier===true&&(c.network===true||c.offlineVerifier===true)&&(ch!=="I-oral"||c.audio===true);return true;}
 function nextTask(tasks,p,now,cap,session={}){
  const available=tasks.filter(t=>taskReady(t,p,now,cap)&&!session.usedIds?.includes(t.id));
  const score=t=>{const s=t.target?state(p.skills,t.target.id,t.target.modality,t.target.form):null;let n=0;if(t.phase==="diagnostic")n=100;else if(t.phase==="practice"&&s?.status==="needs_repair")n=90;else if(t.phase==="review"&&s?.status==="review_due")n=session.consecutiveReview>=T.maxConsecutiveReview?20:80;else if(t.phase==="independent"&&s?.status==="provisional")n=70;else if(t.phase==="introduce")n=60;else if(t.phase==="practice")n=50;else if(t.phase==="independent")n=40;else if(t.phase==="supported_story")n=30;return n+(t.storyRelevant?5:0);};
  return available.sort((a,b)=>score(b)-score(a)||a.id.localeCompare(b.id))[0]??null;
 }
 function diagnosticNext(p,cap){
  const result=id=>p.diagnostic[id]??[];
  const closed=id=>{const r=result(id);return r.some(x=>["skipped","unverified"].includes(x.result))||r.filter(x=>x.result==="correct").length>=T.diagnosticAdvanceCorrect||r.filter(x=>x.result==="incorrect").length>=T.diagnosticStopIncorrect||r.length>=T.maxDiagnosticPerAxis;};
  if(Object.values(p.diagnostic).flat().length>=T.maxDiagnosticTasks)return null;
  for(const d of spec.diagnostics){if(closed(d.id))continue;if(d.id==="D03"&&!channelAvailable("L",cap)||["D05","D06"].includes(d.id)&&!channelAvailable(d.id==="D05"?"S":"I-oral",cap))continue;if(d.id==="D08"&&!["D02","D03","D04","D06"].every(id=>result(id).filter(x=>x.result==="correct").length>=T.diagnosticAdvanceCorrect))continue;return d.id;}return null;
 }
 function gradeRun(run){
  const o=O.get(run.outcomeId);if(!o||o.credit!=="independent")return {status:"baseline_only",missing:[]};
  const missing=[],bad=[];
  if(!run.authorValidated||!run.fresh||!run.itemId||!run.contextKey||!run.factKey||!Number.isFinite(run.at)||run.diagnostic||run.answerLeak)return {status:"not_eligible",missing:[]};
  if(spec.mandatoryOverlayPaths.includes(o.id)&&(!knownOverlay(o.id,run.overlayCaseId,run.overlayVersion)||overlayCase(o.id,run.overlayCaseId)?.branch!==run.branch))return {status:"not_eligible",missing:[]};
  if(run.outcomeId==="A201"&&run.branch!=="mismatch")return {status:"incomplete",missing:["I-oral:repair"],bad:[]};
  if(run.outcomeId==="A203"&&run.branch==="replacement_unavailable")return {status:"incomplete",missing:["L:bill"],bad:[]};
  if(run.outcomeId==="A203"&&!["clear","replacement_clear"].includes(run.branch))bad.push("unknown_branch");
  if(o.requiresRepair&&!(run.repairObserved&&run.repairResolved)){if(run.repairTechnicalFailure)return {status:"incomplete",missing:["repair_unverified"],bad:[]};bad.push("repair_not_resolved");}
  for(const [ch,slots] of Object.entries(o.requirements))for(const slot of slots){
   const evidence=(run.observations??[]).filter(x=>x.modality===ch&&x.slot===slot);
   if(evidence.some(x=>x.semantic==="incorrect"&&classify({...x,targetId:"",fresh:true,itemId:run.itemId,contextKey:run.contextKey,factKey:run.factKey})==="incorrect")){bad.push(ch+":"+slot);continue;}
   if(!evidence.some(x=>{
     if(o.writingScope&&ch==="W"&&x.actualMode!== (o.writingScope==="authored_message"?"authored_text":"constrained_form_fill"))return false;
     return classify({...x,targetId:"",fresh:true,itemId:run.itemId,contextKey:run.contextKey,factKey:run.factKey})==="correct";
   }))missing.push(ch+":"+slot);
  }
  return {status:bad.length?"failed":missing.length?"incomplete":"complete",missing,bad};
 }
 function outcomeStatus(id,runs,now){
  const o=O.get(id);if(!o)return "unseen";if(o.credit!=="independent")return "baseline_only";
  const sorted=runs.filter(r=>r.outcomeId===id&&r.at<=now).sort((a,b)=>a.at-b.at||String(a.itemId).localeCompare(String(b.itemId)));
  let accepted=[],failed=false;for(const r of sorted){const g=gradeRun(r);if(g.status==="failed"){accepted=[];failed=true;continue;}if(g.status==="complete"&&!accepted.some(x=>x.itemId===r.itemId||x.factKey===r.factKey)){accepted.push(r);failed=false;}}
  if(!accepted.length)return failed?"needs_repair":"unverified";
  const delayed=accepted.some((r,i)=>accepted.slice(0,i).some(first=>r.at-first.at>=T.exitRetentionMinDays*DAY&&r.contextKey!==first.contextKey&&r.factKey!==first.factKey));
  if(accepted.length<T.exitFreshCompleteRuns||!delayed)return "provisional";
  return now-accepted.at(-1).at>=T.reviewIntervalsDays[4]*DAY?"review_due":"retained";
 }
 function exitStatus(runs,now){const exits=Object.fromEntries([...E].map(([id,e])=>[id,outcomeStatus(e.outcomeId,runs,now)]));return {exits,allPassed:Object.values(exits).every(x=>x==="retained")};}
 function technicalRoute(failures,cap,ch){if(!channelAvailable(ch,cap))return "offer_supported_story_or_other_channel";return failures>=T.maxTechnicalRetries?"offer_supported_story_or_voluntary_retry":"retry_with_neutral_feedback";}
 function channelSummary(profile,id,ch,form=""){const s=state(profile.skills,id,ch,form);return {status:s?.status??"unseen",firstPass:s?.samples.filter(x=>x.firstPass).length??0,afterNaturalRepeat:s?.samples.filter(x=>!x.firstPass).length??0,unverified:s?.unverified??0};}
 function skillStatus(id,componentContracts,observations,now){
  const skill=spec.skills.find(x=>x.id===id);if(!skill)return {status:"unknown",components:{}};
  const components={};
  for(const c of skill.components){
   const contract=componentContracts.find(x=>x.slot===c.slot&&x.authorValidated);
   if(!contract||!contract.requiredModalities?.length||!contract.requiredModalities.every(x=>spec.modalities.includes(x))){components[c.slot]="unverified";continue;}
   const channels=contract.requiredModalities.map(ch=>{
    const candidates=observations.filter(x=>x.componentSlot===c.slot&&x.modality===ch&&x.at<=now&&c.evidencePaths.some(r=>r.pathId===x.pathId&&r.slot===x.sourceSlot)&&(!spec.mandatoryOverlayPaths.includes(x.pathId)||knownOverlay(x.pathId,x.overlayCaseId,x.overlayVersion))).sort((a,b)=>a.at-b.at);
    let valid=[],failed=false;for(const x of candidates){const r=classify({...x,targetId:""});if(r==="incorrect"){valid=[];failed=true;}if(r==="correct"&&!valid.some(z=>z.itemId===x.itemId||z.factKey===x.factKey)){valid.push(x);failed=false;}}
    if(!valid.length)return failed?"needs_repair":"unverified";
    const delayed=valid.some((r,i)=>valid.slice(0,i).some(z=>r.at-z.at>=DAY*T.retentionMinDays&&r.contextKey!==z.contextKey));
    return delayed?(now-valid.at(-1).at>=T.reviewIntervalsDays[4]*DAY?"review_due":"retained"):"provisional";
   });
   components[c.slot]=channels.every(x=>x==="retained")?"retained":channels.includes("needs_repair")?"needs_repair":channels.includes("review_due")?"review_due":channels.includes("unverified")?"unverified":"provisional";
  }
  const values=Object.values(components);return {components,status:values.every(x=>x==="retained")?"retained":values.includes("needs_repair")?"needs_repair":values.includes("review_due")?"review_due":values.includes("unverified")?"unverified":"provisional"};
 }
 function gateStatus(id,tasks,p,now,cap){
  const gate=spec.gates.find(x=>x.id===id);if(!gate)return {story:false,independentTasks:[],reason:"unknown_gate"};
  const independentTasks=tasks.filter(t=>gate.scopedPaths.includes(t.pathId)&&["independent","review"].includes(t.phase)&&["R","A1","A2","B1"].indexOf(t.band)<=["R","A1","A2","B1"].indexOf(gate.maxBand)&&taskReady(t,p,now,cap)).map(t=>t.id);
  return {story:true,independentTasks,reason:independentTasks.length?"exact_ready_tasks":"supported_story_only"};
 }
 return {canonical,key,profileAt,classify,dependencyReady,taskReady,nextTask,channelAvailable,diagnosticNext,gradeRun,outcomeStatus,exitStatus,technicalRoute,channelSummary,skillStatus,gateStatus};
}
