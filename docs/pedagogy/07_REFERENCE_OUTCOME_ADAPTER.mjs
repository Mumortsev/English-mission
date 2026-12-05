// Reference-only adapter. Runtime must supply trusted UI/speech observations, never learner assertions.
export function makeReferenceBank(data,model){
 const entries=new Map(data.contracts.map(x=>[x.id,x]));
 const get=id=>entries.get(id);
 function view(id){const t=get(id);if(!t)return null;return {id:t.id,visible:structuredClone(t.visible),channels:t.channels};}
 function grade(id,input,identity,profile,cap){
  const t=get(id);if(!t||!t.authorValidated||!identity?.attemptId||!Number.isFinite(identity.at))return {status:"not_eligible",run:null};
  if(!model.taskReady(t,profile,identity.at,cap))return {status:"not_eligible",run:null};
  if(!input||input.trustedAdapter!==true||input.support!=="H0"||input.answerLeak||input.sameTrainingAnswer||input.linguisticHint||input.technicalFailure)return {status:"not_eligible",run:null};
  const e=t.evaluatorOnly,observations=[];
  const ev=(modality,slot,semantic,extra)=>({modality,slot,semantic,targetForm:"not_targeted",support:"H0",verification:semantic==="unverified"?"unverified":"verified",trustedAdapter:true,answerHidden:true,...extra});
  if(t.outcomeId==="R04"){
   if(input.readingDisplayed===true&&t.visible.controls.choices.some(c=>c.id===input.selected))observations.push(ev("R","trip_type",input.selected===e.choice?"correct":"incorrect",{actualMode:"reading_observation"}));
   if(input.actualTyping===true&&input.paste!==true&&input.autofilled!==true&&typeof input.name==="string"&&input.name.trim())observations.push(ev("W","name",input.name.trim().toLowerCase()===e.name.toLowerCase()?"correct":"incorrect",{actualMode:"constrained_form_fill"}));
  }else if(t.outcomeId==="A104"){
   if(input.readingDisplayed===true&&input.documentMatchesTask===true&&input.actualSelection===true){
    for(const slot of ["place","time","item"]){const selected=input.selections?.[slot];if(t.visible.controls.options[slot].some(c=>c.id===selected))observations.push(ev("R",slot,selected===e.answers[slot]?"correct":"incorrect",{actualMode:"reading_observation"}));}
   }
  }else if(t.outcomeId==="R03"){
   const verified=input.calibratedVerifier===true&&input.introRecorded===true&&input.introImitated!==true;
   for(const [key,slot] of [["name","name"],["greeting","greeting"]])if(verified&&["correct","incorrect"].includes(input.intro?.[key]))observations.push(ev("S",slot,input.intro[key],{actualMode:"recorded_speech",calibratedVerifier:true}));
   if(input.calibratedVerifier===true&&input.replyRecorded===true&&input.replyImitated!==true&&input.audioPlayed===true&&input.replyAfterAudio===true&&input.separateRecordings===true&&["correct","incorrect"].includes(input.reply))observations.push(ev("I-oral","greeting",input.reply,{actualMode:"recorded_speech",calibratedVerifier:true,audioPlayed:true,consequentialExchange:true}));
  }
  const run={schemaVersion:1,outcomeId:t.outcomeId,itemId:t.id,contextKey:t.contextKey,factKey:t.factKey,attemptId:identity.attemptId,at:identity.at,authorValidated:true,fresh:true,observations};
  return {...model.gradeRun(run),run};
 }
 return {get,view,grade};
}
