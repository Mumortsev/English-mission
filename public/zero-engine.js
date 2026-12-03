import { zeroDiagnostic, zeroExtra, zeroLessons } from './lessons/zero.js';

const required = zeroDiagnostic.filter(step=>step.type!=='speak');
const oral = zeroDiagnostic.find(step=>step.type==='speak');

function independent(attempt) {
  return attempt?.independent===true && !attempt.hints && !attempt.skipped && !attempt.audioUnavailable;
}
function sample(block, attempts) {
  return required.filter(step=>step.block===block).map(step=>attempts[step.id]);
}
function uncertain(block, attempts) {
  const values=sample(block,attempts);
  return values.every(Boolean)&&values.filter(independent).length===1;
}
export function nextZeroQuestion(attempts) {
  const missing=required.find(step=>!attempts[step.id]);
  if(missing)return missing;
  const followup=zeroExtra.find(step=>uncertain(step.block,attempts)&&!attempts[step.id]);
  if(followup)return followup;
  return attempts[oral.id]?undefined:oral;
}
export function zeroRecommendations(attempts) {
  return zeroLessons.map(({id,ru})=>{
    const checked=sample(id,attempts).filter(independent).length;
    return {id,label:ru,checked,recommended:checked<2,
      followup:zeroExtra.find(step=>step.block===id&&attempts[step.id])?.id};
  });
}
export function zeroAudioStatus(attempts) {
  const relevant=[...required,...zeroExtra].filter(step=>step.audio&&attempts[step.id]);
  const checked=relevant.filter(step=>!attempts[step.id].skipped&&!attempts[step.id].audioUnavailable);
  return {checked:checked.length,correct:checked.filter(step=>independent(attempts[step.id])).length,
    unverified:relevant.length-checked.length};
}
export function firstRoute(state) {
  const welcomeProgress=Object.keys(state.missions).some(id=>!/^z[1-5]$/.test(id)) ||
    Boolean(state.pass||state.travelTicket||state.diagnostic!==null||
      Object.keys(state.results).some(id=>!/^z[1-5]-/.test(id))||
      Object.keys(state.review).some(id=>!/^z[1-5]-|^word:/.test(id))||
      state.mistakes.some(item=>!/^z[1-5]-/.test(item.id)));
  return welcomeProgress||state.zero?.enteredWelcome||state.zero?.status==='skipped'?'home':'diagnostic';
}
