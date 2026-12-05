// Reference diagnostic adapter, not production ASR or learner UI.
const norm=v=>typeof v==="string"?v.trim().toLowerCase().replace(/\s+/g," "):v;
const eq=(a,b)=>Array.isArray(b)?Array.isArray(a)&&a.length===b.length&&b.every((v,i)=>eq(a[i],v)):b&&typeof b==="object"?a&&typeof a==="object"&&Object.keys(a).length===Object.keys(b).length&&Object.entries(b).every(([k,v])=>eq(a[k],v)):norm(a)===norm(b);
export function learnerView(task){return {id:task.id,axis:task.axis,channels:task.channels,visible:structuredClone(task.visible),audioRequired:!!(task.delivery.audioScript||task.delivery.followupAudio),followupPossible:!!task.delivery.followupAudio};}
export function scoreDiagnostic(task,submission){
 if(!task||task.credit!=="baseline_only")throw Error("not a diagnostic task");
 if(submission?.skipped)return "skipped";
 if(!submission||submission.trustedAdapter!==true||submission.technicalFailure||submission.answerLeak||submission.hintShown)return "unverified";
 const delivery=task.delivery,channels=task.channels;
 const linked=(a,b)=>typeof a==="string"&&a.length>0&&a===b;
 if(channels.includes("R")&&submission.readingDisplayed!==true)return "unverified";
 if(channels.includes("W")&&(submission.actualTyping!==true||submission.pasted||submission.autofilled))return "unverified";
 if(!channels.includes("W")&&!delivery.requiresRecordedSpeech&&submission.actualSelection!==true)return "unverified";
 if(delivery.audioScript&&(submission.audioPlayed!==true||submission.audioStimulusId!==task.id+":initial"||submission.deviceHealthy!==true||submission.transcriptShown))return "unverified";
 if(delivery.requiresRecordedSpeech&&!(submission.recordedSpeech===true&&submission.calibratedVerifier===true&&!submission.imitated&&linked(submission.recordingId,submission.verifierRecordingId)))return "unverified";
 if(delivery.maskInitialFact&&!(submission.maskRendered===true&&submission.criticalFactAudible===false&&submission.userInitiatedRepair===true))return "unverified";
 if(delivery.followupAudio&&!(submission.followupPlayed===true&&submission.followupAfterAction===true&&submission.followupStimulusId===task.id+":followup"&&submission.deviceHealthy===true&&!submission.transcriptShown&&submission.followupResponseRecorded===true&&linked(submission.followupRecordingId,submission.followupVerifierRecordingId)&&submission.followupRecordingId!==submission.recordingId))return "unverified";
 const r=task.evaluatorOnly;
 if(r.kind==="rubric"){
  if(submission.trustedAdapter!==true||submission.verified!==true||!submission.slots||!r.slots.every(s=>["correct","incorrect"].includes(submission.slots[s])))return "unverified";
  return r.slots.every(s=>submission.slots[s]==="correct")?"correct":"incorrect";
 }
 if(submission.answer===undefined)return "unverified";
 if(r.kind==="copy")return submission.answer===r.correct?"correct":"incorrect";
 return eq(submission.answer,r.correct)?"correct":"incorrect";
}
export function diagnosticEvent(task,submission,{id,attemptId,at,sessionId}){
 if(!id||!attemptId||!Number.isFinite(at)||typeof sessionId!=="string"||!sessionId)throw Error("invalid diagnostic event identity");
 return {id,attemptId,at,sessionId,type:"diagnostic",axis:task.axis,itemId:task.id,result:scoreDiagnostic(task,submission),schemaVersion:1};
}
