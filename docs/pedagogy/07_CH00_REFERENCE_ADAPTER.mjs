// CH00 author-reviewed reference tasks in existing banks. Not a production adapter.
import {DAY} from './06_ADAPTIVE_ENGINE.mjs';
const norm=v=>typeof v==='string'?v.normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!?]+$/,''):null;
export function makeChapter00Bank(grammar,lexical,model){
 const tasks=[...grammar.cases,...lexical.items].map(x=>x.referenceTask).filter(Boolean);
 const entries=new Map(tasks.map(t=>[t.id,t]));
 if(entries.size!==tasks.length)throw Error('duplicate reference ID');
 const get=id=>entries.get(id);
 function view(id){const t=get(id);return t?{id,channels:t.channels,visible:JSON.parse(JSON.stringify(t.visible)),audioRequired:!!t.delivery.audioScript}:null;}
 function eligible(t,profile,at,cap,chapter){
  if(!t||chapter<t.chapter||!model.taskReady(t,profile,at,cap))return false;
  const s=profile.skills[model.key(t.target.id,t.target.modality,t.target.form)];
  if(t.phase==='review'&&(!(s?.independentAt!=null)||at-s.independentAt<t.minimumHoursAfterIndependent*DAY/24||at<s.dueAt))return false;
  return true;
 }
 function grade(id,input,identity,profile,cap,chapter=0){
  const t=get(id);if(!identity?.id||!identity?.attemptId||!Number.isFinite(identity.at)||!eligible(t,profile,identity.at,cap,chapter))return null;
  if(!input||input.trustedAdapter!==true||input.support!=='H0'||input.answerLeak||input.linguisticHint||input.sameTrainingAnswer||input.copy||input.imitation)return null;
  let semantic='unverified',targetForm='not_targeted';const ch=t.target.modality,k=t.evaluator;
  const choice=t.visible.choices?.some(c=>c.id===input.selected);
  if(!input.technicalFailure){
   if(ch==='R'&&input.readingDisplayed===true){
    if(k.orderedMatch&&Array.isArray(input.matches)&&input.matches.length===k.orderedMatch.length){semantic=k.orderedMatch.every((v,i)=>v===input.matches[i])?'correct':'incorrect';targetForm=semantic;}
    else if(choice){semantic=input.selected===k.choiceId?'correct':'incorrect';targetForm=semantic;}
   }else if(ch==='L'&&input.audioPlayed===true&&input.transcriptDisplayed!==true&&choice){semantic=input.selected===k.choiceId?'correct':'incorrect';targetForm=semantic;}
   else if(ch==='W'&&input.actualTyping===true&&typeof input.text==='string'&&input.text.trim()){
    const n=norm(input.text);
    if(k.acceptedTypedForms.some(x=>norm(x)===n)){semantic='correct';targetForm='correct';}
    else if(k.alternatives.some(x=>norm(x)===n)){semantic='correct';targetForm='incorrect';}
    else if(input.semanticReviewVerified===true&&['correct','incorrect'].includes(input.semantic)){semantic=input.semantic;targetForm='incorrect';}
   }else if(ch==='S'&&input.recordedSpeech===true&&input.calibratedVerifier===true&&input.verified===true&&['correct','incorrect'].includes(input.semantic)&&['correct','incorrect'].includes(input.targetForm)){semantic=input.semantic;targetForm=input.targetForm;}
  }
  return {type:'evidence',schemaVersion:1,id:identity.id,attemptId:identity.attemptId,at:identity.at,itemId:t.id,contextKey:t.contextKey,factKey:t.factKey,targetId:t.target.id,form:t.target.form,modality:ch,phase:t.phase,fresh:true,support:'H0',verification:semantic==='unverified'?'unverified':'verified',semantic,targetForm,answerHidden:true,trustedAdapter:true,actualMode:t.delivery.mode,audioPlayed:input.audioPlayed===true,calibratedVerifier:input.calibratedVerifier===true};
 }
 return {tasks,get,view,eligible,grade};
}
