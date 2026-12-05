import {makeComplexReference} from "./07_COMPLEX_REFERENCE_RUNS.mjs";
import {makeOrderedReference} from "./07_ORDERED_REFERENCE_EVENTS.mjs";
// Reference-only adapter. Runtime must supply trusted UI/speech observations, never learner assertions.
export function makeReferenceBank(data,model){
 const entries=new Map([...data.contracts,...(data.branchCases??[])].map(x=>[x.id,x]));
 const get=id=>entries.get(id);
 function view(id){const t=get(id);if(!t)return null;return {id:t.id,visible:structuredClone(t.visible),channels:t.channels};}
 // Reveal only the new role facts, never listening keys or spoken model phrases.
 function nextCard(id,input){
  const t=get(id);
  if(!t||t.outcomeId!=="A103"||input?.trustedAdapter!==true||input.support!=="H0"||input.answerLeak||input.transcriptShown||input.linguisticHint||input.technicalFailure||input.listeningLocked!==true)return null;
  if(!["number","time","price"].every(k=>input.played?.[k]===true&&input.audioMatches?.[k]===true&&typeof input.entries?.[k]==="string"&&input.entries[k].trim()))return null;
  const s=t.evaluatorOnly.spoken;
  return {id:"new-card",role:{number:s.number,time:s.time,price:s.price,currency:"USD"},instruction:"Назови номер, утреннее время и цену голосом, отдельно."};
 }
 // Reference delivery of a changed order; not the spoken answer.
 function changedOrder(id,input){
  const t=get(id);
  if(!t||t.outcomeId!=="A105"||input?.trustedAdapter!==true||input.support!=="H0"||input.answerLeak||input.linguisticHint||input.technicalFailure||input.firstRecorded!==true||input.firstImitated===true||typeof input.firstRecordingId!=="string"||!input.firstRecordingId)return null;
  return {id:"changed-order",role:structuredClone(t.evaluatorOnly.updatedRole),instruction:"Заказ изменился. Ответь сотруднику с новым количеством."};
 }
 function eventView(id,index,input){
  const t=get(id),e=t?.evaluatorOnly,seq=e?.sequence??e?.complexSequence;
  if(!t||!seq||!Number.isInteger(index)||index<0||index>=seq.length)return null;
  if(index>0){
   if(!input?.trustedAdapter||input.support!=="H0"||input.answerLeak||input.technicalFailure||input.events?.length!==index)return null;
   const prefix={...t,evaluatorOnly:{...e,...(e.sequence?{sequence:seq.slice(0,index)}:{complexSequence:seq.slice(0,index)})}};
   const p=e.sequence?makeOrderedReference(prefix,input,()=>({})):makeComplexReference(prefix,input,()=>({}));
   if(!p.complete)return null;
  }
  const s=seq[index];return {id:s.id,mode:s.mode??s.kind,stimulusId:t.id+":"+s.id,visible:structuredClone(s.visible??s.public),...(s.options?{options:structuredClone(s.options)}:{})};
 }
 function grade(id,input,identity,profile,cap){
  const t=get(id);if(!t||!t.authorValidated||!identity?.attemptId||!Number.isFinite(identity.at))return {status:"not_eligible",run:null};
  if(!model.taskReady(t,profile,identity.at,cap))return {status:"not_eligible",run:null};
  if(!input||input.trustedAdapter!==true||input.support!=="H0"||input.answerLeak||input.sameTrainingAnswer||input.linguisticHint||input.technicalFailure)return {status:"not_eligible",run:null};
  const e=t.evaluatorOnly,observations=[];
  const ev=(modality,slot,semantic,extra)=>({modality,slot,semantic,targetForm:"not_targeted",support:"H0",verification:semantic==="unverified"?"unverified":"verified",trustedAdapter:true,answerHidden:true,...extra});
  if(e.complexSequence){
   const result=makeComplexReference(t,input,ev);
   const run={schemaVersion:1,outcomeId:t.outcomeId,itemId:t.id,contextKey:t.contextKey,factKey:t.factKey,attemptId:identity.attemptId,at:identity.at,authorValidated:true,fresh:true,observations:result.observations,repairObserved:result.repairObserved,repairResolved:result.repairResolved,actions:result.actions,...(t.overlayCaseId?{overlayCaseId:t.overlayCaseId,overlayVersion:t.overlayVersion,branch:t.branch}:{})};
   if(!result.complete)return {status:result.fault?"failed":"incomplete",run:null};
   return {...model.gradeRun(run),run};
  }else if(e.sequence){
   const result=makeOrderedReference(t,input,ev);
   const run={schemaVersion:1,outcomeId:t.outcomeId,itemId:t.id,contextKey:t.contextKey,factKey:t.factKey,attemptId:identity.attemptId,at:identity.at,authorValidated:true,fresh:true,observations:result.observations};
   const graded=model.gradeRun(run);
   return {...graded,status:result.fault?"failed":!result.complete&&graded.status==="complete"?"incomplete":graded.status,run:result.complete||graded.status!=="complete"?run:null};
  }else if(t.outcomeId==="R04"){
   if(input.readingDisplayed===true&&t.visible.controls.choices.some(c=>c.id===input.selected))observations.push(ev("R","trip_type",input.selected===e.choice?"correct":"incorrect",{actualMode:"reading_observation"}));
   if(input.actualTyping===true&&input.paste!==true&&input.autofilled!==true&&typeof input.name==="string"&&input.name.trim())observations.push(ev("W","name",input.name.trim().toLowerCase()===e.name.toLowerCase()?"correct":"incorrect",{actualMode:"constrained_form_fill"}));
  }else if(t.outcomeId==="A104"){
   if(input.readingDisplayed===true&&input.documentMatchesTask===true&&input.actualSelection===true){
    for(const slot of ["place","time","item"]){const selected=input.selections?.[slot];if(t.visible.controls.options[slot].some(c=>c.id===selected))observations.push(ev("R",slot,selected===e.answers[slot]?"correct":"incorrect",{actualMode:"reading_observation"}));}
   }
  }else if(t.outcomeId==="A212"||t.outcomeId==="A213"){
   const ch=t.outcomeId==="A212"?"L":"R",keys=t.outcomeId==="A212"?["gist","detail"]:["purpose","detail"];
   const displayed=ch==="L"?input.audioPlayed===true&&input.audioMatchesTask===true&&input.transcriptShown!==true:input.readingDisplayed===true&&input.documentMatchesTask===true;
   if(displayed&&input.actualSelection===true&&input.firstCommittedSelection===true){
    for(const slot of keys){const selected=input.selections?.[slot];if(t.visible.controls.options[slot].some(c=>c.id===selected))observations.push(ev(ch,slot,selected===e.answers[slot]?"correct":"incorrect",ch==="L"?{actualMode:"audio_observation",audioPlayed:true}:{actualMode:"reading_observation"}));}
   }
  }else if(t.outcomeId==="A101"){
   const heard=input.audioPlayed===true&&input.audioMatchesTask===true&&input.transcriptShown!==true;
   if(heard&&input.actualSelection===true&&input.firstCommittedSelection===true&&t.visible.controls.choices.some(c=>c.id===input.selected))observations.push(ev("L","requested_fact",input.selected===e.field?"correct":"incorrect",{actualMode:"audio_observation",audioPlayed:true}));
   if(heard&&input.actualSelection===true&&input.firstCommittedSelection===true&&input.replyAfterAudio===true&&input.replyRecorded===true&&input.replyImitated!==true&&input.calibratedVerifier===true&&input.verifierRecordingId===input.replyRecordingId&&typeof input.replyRecordingId==="string"&&input.replyRecordingId&&["correct","incorrect"].includes(input.reply))observations.push(ev("I-oral","requested_fact",input.reply,{actualMode:"recorded_speech",calibratedVerifier:true,audioPlayed:true,consequentialExchange:true}));
  }else if(t.outcomeId==="A102"){
   if(input.recorded===true&&input.imitated!==true&&input.calibratedVerifier===true&&input.verifierRecordingId===input.recordingId&&typeof input.recordingId==="string"&&input.recordingId){
    for(const slot of ["identity","ownership"])if(["correct","incorrect"].includes(input.semantic?.[slot]))observations.push(ev("S",slot,input.semantic[slot],{actualMode:"recorded_speech",calibratedVerifier:true}));
   }
  }else if(t.outcomeId==="A103"){
   const slotKeys=["number","time","price"];
   for(const slot of slotKeys)if(input.played?.[slot]===true&&input.audioMatches?.[slot]===true&&input.transcriptShown!==true&&input.listeningLocked===true&&typeof input.entries?.[slot]==="string"&&input.entries[slot].trim())observations.push(ev("L",slot,input.entries[slot].trim()===e.heard[slot]?"correct":"incorrect",{actualMode:"audio_observation",audioPlayed:true}));
   if(nextCard(id,input)&&input.newCardAfterListening===true&&input.cardMatchesTask===true&&input.calibratedVerifier===true&&input.imitated!==true&&new Set(Object.values(input.recordings??{})).size===3){
    for(const slot of slotKeys)if(typeof input.recordings?.[slot]==="string"&&input.recordings[slot]&&input.verifierRecordingIds?.[slot]===input.recordings[slot]&&["correct","incorrect"].includes(input.spoken?.[slot]))observations.push(ev("S",slot,input.spoken[slot],{actualMode:"recorded_speech",calibratedVerifier:true}));
   }
  }else if(t.outcomeId==="A105"||t.outcomeId==="A208"){
   const first=input.firstRecorded===true&&input.firstImitated!==true&&input.calibratedVerifier===true&&typeof input.firstRecordingId==="string"&&input.firstRecordingId&&input.firstVerifierRecordingId===input.firstRecordingId;
   const firstSlots=t.outcomeId==="A105"?["item","quantity"]:["personal_fact","routine","interest"];
   if(first)for(const slot of firstSlots)if(["correct","incorrect"].includes(input.initial?.[slot]))observations.push(ev("S",slot,input.initial[slot],{actualMode:"recorded_speech",calibratedVerifier:true}));
   const heard=input.firstRecorded===true&&input.audioAfterFirst===true&&input.audioPlayed===true&&input.audioMatchesTask===true&&input.transcriptShown!==true;
   const selected=t.outcomeId==="A208"&&heard&&input.actualSelection===true&&input.firstCommittedSelection===true&&t.visible.controls.choices.some(c=>c.id===input.selected);
   if(selected)observations.push(ev("L","interest",input.selected===e.heard?"correct":"incorrect",{actualMode:"audio_observation",audioPlayed:true}));
   const ready=t.outcomeId==="A105"?changedOrder(id,input)&&input.changedOrderDisplayed===true&&input.changedOrderMatchesTask===true:selected;
   if(ready&&heard&&input.replyRecorded===true&&input.replyAfterAudio===true&&input.replyImitated!==true&&input.calibratedVerifier===true&&typeof input.replyRecordingId==="string"&&input.replyRecordingId&&input.replyRecordingId!==input.firstRecordingId&&input.replyVerifierRecordingId===input.replyRecordingId){
    for(const slot of t.outcomeId==="A105"?["item","quantity"]:["interest"])if(["correct","incorrect"].includes(input.reply?.[slot]))observations.push(ev("I-oral",slot,input.reply[slot],{actualMode:"recorded_speech",calibratedVerifier:true,audioPlayed:true,consequentialExchange:true}));
   }
  }else if(t.outcomeId==="A215"){
   if(input.recorded===true&&input.imitated!==true&&input.calibratedVerifier===true&&typeof input.recordingId==="string"&&input.recordingId&&input.verifierRecordingId===input.recordingId){
    for(const slot of ["topic","sequence","fact"])if(["correct","incorrect"].includes(input.semantic?.[slot]))observations.push(ev("S",slot,input.semantic[slot],{actualMode:"recorded_speech",calibratedVerifier:true}));
   }
  }else if(t.outcomeId==="A106"){
   const a=input.action,allowed=t.visible.controls.actions;
   if(input.audioPlayed===true&&input.audioMatchesTask===true&&input.transcriptShown!==true&&input.firstCommittedAction===true&&input.stateTransition===true&&a&&allowed.some(x=>x.verb===a.verb&&x.object===a.object&&x.destination===a.destination)){
    observations.push(ev("L","action",a.verb===e.expected.verb&&a.destination===e.expected.destination?"correct":"incorrect",{actualMode:"audio_observation",audioPlayed:true}));
    observations.push(ev("L","object",a.object===e.expected.object?"correct":"incorrect",{actualMode:"audio_observation",audioPlayed:true}));
   }
  }else if(t.outcomeId==="A108"){
   if(input.readingDisplayed===true&&input.actualTyping===true&&input.paste!==true&&input.autofilled!==true&&input.fieldsMatchTask===true){
    const norm=s=>typeof s==="string"?s.trim().toLowerCase().replace(/\s+/g," "):"";
    const name=norm(input.fields?.name),date=norm(input.fields?.date),address=norm(input.fields?.address);
    const day=String(e.day),month=e.month.toLowerCase(),suffix=e.day%100>=11&&e.day%100<=13?"th":({1:"st",2:"nd",3:"rd"}[e.day%10]??"th");
    const dates=[day+" "+month,day+suffix+" "+month,month+" "+day,month+" "+day+suffix];
    const addr=norm(e.number+" "+e.streetName+" "+e.streetType);
    for(const [slot,value,correct] of [["name",name,name===norm(e.name)],["date",date,dates.includes(date)],["address",address,address===addr]])if(value)observations.push(ev("W",slot,correct?"correct":"incorrect",{actualMode:"constrained_form_fill"}));
   }
  }else if(t.outcomeId==="A109"){
   if(input.actualTyping===true&&input.paste!==true&&input.autofilled!==true&&typeof input.text==="string"){
    const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/[.!]$/,"").replace(/\s+/g," ");
    const value=norm(input.text),match=value.match(/^(?:meet )?(?:at the )?(park|cafe|station)(?: at |, )(\d{1,2}:\d{2})$/);
    if(match){const time=match[2].padStart(5,"0");observations.push(ev("W","place",match[1]===norm(e.place)?"correct":"incorrect",{actualMode:"authored_text"}));observations.push(ev("W","time",time===e.time?"correct":"incorrect",{actualMode:"authored_text"}));}
    else if(input.semanticVerifier===true&&input.verifierText===input.text&&input.authoredMessage===true){for(const slot of ["place","time"])if(["correct","incorrect"].includes(input.semantic?.[slot]))observations.push(ev("W",slot,input.semantic[slot],{actualMode:"authored_text"}));}
   }
  }else if(t.outcomeId==="R03"){
   const verified=input.calibratedVerifier===true&&input.introRecorded===true&&input.introImitated!==true;
   for(const [key,slot] of [["name","name"],["greeting","greeting"]])if(verified&&["correct","incorrect"].includes(input.intro?.[key]))observations.push(ev("S",slot,input.intro[key],{actualMode:"recorded_speech",calibratedVerifier:true}));
   if(input.calibratedVerifier===true&&input.replyRecorded===true&&input.replyImitated!==true&&input.audioPlayed===true&&input.replyAfterAudio===true&&input.separateRecordings===true&&["correct","incorrect"].includes(input.reply))observations.push(ev("I-oral","greeting",input.reply,{actualMode:"recorded_speech",calibratedVerifier:true,audioPlayed:true,consequentialExchange:true}));
  }
  const run={schemaVersion:1,outcomeId:t.outcomeId,itemId:t.id,contextKey:t.contextKey,factKey:t.factKey,attemptId:identity.attemptId,at:identity.at,authorValidated:true,fresh:true,observations};
  return {...model.gradeRun(run),run};
 }
 return {get,view,nextCard,changedOrder,eventView,grade};
}
