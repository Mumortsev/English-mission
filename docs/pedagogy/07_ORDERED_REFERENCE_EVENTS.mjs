// Ordered reference event protocol. Inputs originate from trusted instrumentation and a verifier, not from learner self-report.
export function makeOrderedReference(t,input,ev){
 const seq=t.evaluatorOnly.sequence,log=input.events??[],observations=[],recordings=new Set(),texts=new Set(),done=new Map();
 let fault=false;
 for(let i=0;i<seq.length;i++){
  const s=seq[i],r=log[i];if(!r||r.id!==s.id||r.presented!==true||r.stimulusId!==t.id+":"+s.id||r.answerLeak||r.hint||r.technicalFailure){break;}
  if(s.responseTo&&!done.has(s.responseTo))break;
  if(s.ackFor&&done.get(s.ackFor)!=="correct")break;
  if(s.mode==="reveal"){done.set(s.id,"correct");continue;}
  let extra={},results={};const keys=Object.keys(s.expected);
  if(s.mode==="L"||s.mode==="R"){
   if(s.mode==="L"&&(r.audioPlayed!==true||r.transcriptShown===true)||s.mode==="R"&&r.readingDisplayed!==true)break;
   extra=s.mode==="L"?{actualMode:"audio_observation",audioPlayed:true}:{actualMode:"reading_observation"};
   if(keys.length&&r.actualSelection!==true)break;
   let values=r.values??{};
   if(s.rowSelection){const n=s.rowSelection.rows.findIndex((_,j)=>"row-"+j===r.selected);if(n<0)break;const row=s.rowSelection.rows[n];values={destination:row[0],date:row[1],time:row[2]===r.time?r.time:"wrong"};}
   for(const k of keys){const v=values[k];if(typeof v!=="string"||!v.trim()||s.options?.[k]&&!s.options[k].includes(v))continue;results[k]=v===s.expected[k]?"correct":"incorrect";}
  }else if(s.mode==="S"||s.mode==="I-oral"){
   if(r.recorded!==true||r.imitated===true||r.calibratedVerifier!==true||typeof r.recordingId!=="string"||!r.recordingId||recordings.has(r.recordingId)||r.verifierRecordingId!==r.recordingId)break;
   recordings.add(r.recordingId);extra={actualMode:"recorded_speech",calibratedVerifier:true,...(s.mode==="I-oral"?{audioPlayed:true,consequentialExchange:true}:{})};
   for(const k of keys)if(["correct","incorrect"].includes(r.semantic?.[k]))results[k]=r.semantic[k];
  }else if(s.mode==="W"||s.mode==="I-text"){
   if(r.actualTyping!==true||r.paste||r.autofilled||typeof r.text!=="string"||!r.text.trim()||r.verifierText!==r.text||r.semanticVerifier!==true||texts.has(r.text)||s.hideSource&&r.sourceHidden!==true||s.requireParaphrase&&r.paraphraseVerified!==true)break;
   texts.add(r.text);extra=s.mode==="W"?{actualMode:"authored_text"}:{actualMode:"text_exchange",consequentialExchange:true};
   for(const k of keys)if(["correct","incorrect"].includes(r.semantic?.[k]))results[k]=r.semantic[k];
  }else break;
  if(!s.uncredited)for(const [slot,semantic] of Object.entries(results))observations.push(ev(s.mode,slot,semantic,extra));
  const result=Object.values(results).includes("incorrect")?"incorrect":Object.keys(results).length===keys.length?"correct":"incomplete";
  done.set(s.id,result);
  if(result!=="correct"){if(result==="incorrect")fault=true;break;}
 }
 const complete=done.size===seq.length&&[...done.values()].every(x=>x==="correct");
 return {observations,complete,fault};
}
