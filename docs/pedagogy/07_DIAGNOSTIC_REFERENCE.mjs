// Reference diagnostic adapter, not production ASR or learner UI.
const norm=v=>typeof v==="string"?v.trim().toLowerCase().replace(/\s+/g," "):v;
const eq=(a,b)=>Array.isArray(b)?Array.isArray(a)&&a.length===b.length&&b.every((v,i)=>eq(a[i],v)):b&&typeof b==="object"?a&&typeof a==="object"&&Object.keys(a).length===Object.keys(b).length&&Object.entries(b).every(([k,v])=>eq(a[k],v)):norm(a)===norm(b);
export function learnerView(task){return {id:task.id,axis:task.axis,channels:task.channels,visible:structuredClone(task.visible),audioRequired:!!task.delivery.audioScript,followupPossible:!!task.delivery.followupAudio};}
export function scoreDiagnostic(task,submission){
 if(!task||task.credit!=="baseline_only")throw Error("not a diagnostic task");
 if(submission?.skipped)return "skipped";
 if(!submission||submission.technicalFailure||submission.answerLeak||submission.hintShown)return "unverified";
 if(task.delivery.audioScript&&submission.audioPlayed!==true)return "unverified";
 if(task.delivery.requiresRecordedSpeech&&!(submission.recordedSpeech===true&&submission.calibratedVerifier===true))return "unverified";
 if(task.delivery.followupAudio&&!(submission.followupPlayed===true&&submission.followupAfterAction===true))return "unverified";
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
