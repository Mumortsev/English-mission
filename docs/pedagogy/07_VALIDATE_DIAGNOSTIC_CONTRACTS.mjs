import fs from 'node:fs';
import assert from 'node:assert/strict';
import {makeModel,DAY} from './06_ADAPTIVE_ENGINE.mjs';
import {learnerView,scoreDiagnostic,diagnosticEvent} from './07_DIAGNOSTIC_REFERENCE.mjs';
const read=n=>JSON.parse(fs.readFileSync(new URL(n,import.meta.url),'utf8'));
const b=read('07_DIAGNOSTIC_PHONOLOGY_CONTRACTS.json'),spec=read('06_ADAPTIVE_CONTRACT.json'),m=read('07_CAMPAIGN_MAP.json'),model=makeModel(spec);
const tests=[];function check(n,f){f();tests.push(n)}
const d=b.diagnostics,p=b.phonology,ids=[...d,...p].map(x=>x.id),same=(a,b)=>assert.deepEqual(a,b);
check('24 diagnostic tasks in exact 8 axes',()=>{same(d.length,24);for(const a of spec.diagnostics)same(d.filter(x=>x.axis===a.id).length,3);});
check('unique IDs',()=>same(new Set(ids).size,ids.length));
check('no independent credit',()=>{assert(d.every(x=>x.credit==='baseline_only'&&!x.authorValidated));assert(p.every(x=>!x.approved&&!x.independentCredit))});
check('45 phonology candidates, 3 per target',()=>{same(p.length,45);for(const x of m.phonology){const r=p.filter(y=>y.targetId===x.id);same(r.length,3);same(r.filter(y=>y.sample==='delayed_candidate'&&y.minimumHoursAfterIndependent>=24).length,1);same(new Set(r.map(y=>y.contextId)).size,3);same(new Set(r.map(y=>y.factId)).size,3);}});
check('exact lexical forms, grammar IDs and chapter lower bounds',()=>{for(const x of p){const t=m.phonology.find(y=>y.id===x.targetId);assert(x.notBeforeChapter>=t.chapter);for(const l of x.readiness.lexical){const a=m.lexical.find(y=>y.key===l.key);assert(a.forms.includes(l.form));same(l.chapter,a.chapter);assert(x.notBeforeChapter>=a.chapter)}for(const g of x.readiness.grammar){const a=m.micro.find(y=>y.id===g.id);same(g.chapter,a.chapter);assert(x.notBeforeChapter>=a.chapter)}}});
check('learner diagnostic view does not export evaluator or scripts',()=>{for(const t of d){const v=learnerView(t);assert(!('evaluatorOnly'in v)&&!('delivery'in v));assert(!('correct'in v.visible));}});
check('phonology hides model and requires blind calibrated review',()=>assert(p.every(x=>x.delivery.hideModel&&x.delivery.blindListener&&x.delivery.noImitation&&x.readiness.requiresCalibratedSpeech&&!x.visible.model)));
const good=t=>({answer:t.evaluatorOnly.correct,slots:Object.fromEntries(t.evaluatorOnly.slots.map(x=>[x,'correct'])),audioPlayed:true,audioStimulusId:t.id+':initial',deviceHealthy:true,readingDisplayed:true,actualSelection:true,actualTyping:true,recordedSpeech:true,recordingId:t.id+':r1',verifierRecordingId:t.id+':r1',calibratedVerifier:true,followupPlayed:true,followupStimulusId:t.id+':followup',followupAfterAction:true,followupRecordingId:t.id+':r2',followupVerifierRecordingId:t.id+':r2',followupResponseRecorded:true,maskRendered:true,criticalFactAudible:false,userInitiatedRepair:true,trustedAdapter:true,verified:true});
check('positive and wrong response fixtures for every diagnostic',()=>{for(const t of d){same(scoreDiagnostic(t,good(t)),'correct');const x=good(t);if(t.evaluatorOnly.kind==='rubric')x.slots[t.evaluatorOnly.slots[0]]='incorrect';else x.answer='wrong';same(scoreDiagnostic(t,x),'incorrect');same(scoreDiagnostic(t,{...good(t),answerLeak:true}),'unverified');same(scoreDiagnostic(t,{skipped:true}),'skipped')}});
check('no sound or unverifiable speech does not count as a mistake',()=>{for(const t of d){if(t.delivery.audioScript)same(scoreDiagnostic(t,{...good(t),audioPlayed:false}),'unverified');if(t.delivery.requiresRecordedSpeech)same(scoreDiagnostic(t,{...good(t),calibratedVerifier:false}),'unverified');if(t.evaluatorOnly.kind==='rubric')same(scoreDiagnostic(t,{...good(t),trustedAdapter:false}),'unverified');if(t.delivery.followupAudio)same(scoreDiagnostic(t,{...good(t),followupAfterAction:false}),'unverified')}});
check('diagnostic probes require the actual channel, correct stimulus and linked recordings',()=>{
 for(const t of d){const a=good(t);same(scoreDiagnostic(t,{...a,trustedAdapter:false}),'unverified');
  if(t.channels.includes('R'))same(scoreDiagnostic(t,{...a,readingDisplayed:false}),'unverified');
  if(t.channels.includes('W')){same(scoreDiagnostic(t,{...a,actualTyping:false}),'unverified');same(scoreDiagnostic(t,{...a,pasted:true}),'unverified');}
  if(t.delivery.audioScript){same(scoreDiagnostic(t,{...a,audioStimulusId:'wrong'}),'unverified');same(scoreDiagnostic(t,{...a,transcriptShown:true}),'unverified');}
  if(t.delivery.requiresRecordedSpeech){same(scoreDiagnostic(t,{...a,verifierRecordingId:'wrong'}),'unverified');same(scoreDiagnostic(t,{...a,imitated:true}),'unverified');}
  if(t.delivery.followupAudio){assert(learnerView(t).audioRequired);for(const patch of [{followupStimulusId:'wrong'},{followupResponseRecorded:false},{followupRecordingId:a.recordingId,followupVerifierRecordingId:a.recordingId}])same(scoreDiagnostic(t,{...a,...patch}),'unverified');}
  if(t.delivery.maskInitialFact)for(const patch of [{maskRendered:false},{criticalFactAudible:true},{userInitiatedRepair:false}])same(scoreDiagnostic(t,{...a,...patch}),'unverified');
 }
});
const cap={audio:true,microphone:true,speechVerifier:true,offlineVerifier:true,optionalB1:false},now=1000000,sessionId='diag07-test';
const simulate=(caps,answer)=>{const events=[{id:'start',type:'diagnostic_start',sessionId,at:now}];const used=[];for(let i=1;i<=25;i++){const profile=model.profileAt(events,now+i),axis=model.diagnosticNext(profile,caps);if(axis===null)return {profile,used};const t=model.nextTask(d,profile,now+i,caps,{diagnosticActive:true,usedIds:used});assert(t&&t.axis===axis,'diagnostic route dead end '+axis);used.push(t.id);events.push(diagnosticEvent(t,answer(t),{id:'event'+i,attemptId:'attempt'+i,at:now+i,sessionId}));}throw Error('diagnostic did not terminate')};
check('actual 06 replay: successful full route including D08',()=>{const r=simulate(cap,good);same(r.used.length,16);same(Object.keys(r.profile.diagnostic).length,8);same(Object.keys(r.profile.skills).length,0)});
check('actual 06 replay: wrong baseline suppresses D08',()=>{const r=simulate(cap,t=>({...good(t),answer:'wrong',slots:Object.fromEntries(t.evaluatorOnly.slots.map(s=>[s,'incorrect']))}));same(r.used.length,14);assert(!r.profile.diagnostic.D08)});
check('actual 06 replay: no audio/mic gives usable route',()=>{const r=simulate({audio:false,microphone:false},good);same(r.used.length,8);assert(!r.profile.diagnostic.D03&&!r.profile.diagnostic.D05&&!r.profile.diagnostic.D06&&!r.profile.diagnostic.D08)});
check('actual 06 replay: learner skip exits axis, no credit',()=>{const r=simulate(cap,()=>({skipped:true}));same(r.used.length,7);assert(!r.profile.diagnostic.D08);same(Object.keys(r.profile.skills).length,0)});
console.log(JSON.stringify({version:b.version,passed:tests.length,tests,diagnostics:d.length,phonologyCandidates:p.length,stageAccepted:false,productionVerifierTested:false},null,2));
