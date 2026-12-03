const contractions = {
  "i'd": 'i would', "i'm": 'i am', "i've": 'i have', "don't": 'do not',
  "where's": 'where is', "it's": 'it is', "that's": 'that is', "isn't": 'is not'
};
export function normalize(value) {
  return String(value).normalize('NFKC').toLowerCase().replace(/[‘’]/g, "'")
    .replace(/[a-z]+('[a-z]+)?/g, word => contractions[word] ?? word)
    .replace(/\bexcuse me\b|\bplease\b/g, ' ')
    .replace(/\bp\.?\s*m\.?\b/g, 'pm').replace(/\ba\.?\s*m\.?\b/g, 'am')
    .replace(/[^\p{L}\p{N}:]+/gu, ' ').trim().replace(/\s+/g, ' ')
    .replace(/\b([a-z])\s+(\d+)\b/g, '$1$2')
    .replace(/\b(\d{1,2})\s*(am|pm)\b/g, '$1 $2');
}
export const accepts = (answers, value) => (answers ?? []).some(answer => normalize(answer) === normalize(value));
export const stepsOf = mission => mission.stages.flatMap((stage, index) => stage.steps.map(step => ({...step, stage: index})));
export const flightPass = Object.freeze({ flight:'EM204', city:'London', gate:'A6', time:'14:30', seat:'12C' });
export const intervals = [1, 3, 7, 14, 30];
export function schedule(previous, success, now = Date.now()) {
  const level = success ? Math.min((previous?.level ?? -1) + 1, intervals.length - 1) : 0;
  return {level, due: now + intervals[level] * 86400000};
}
export function emptyProgress() {
  return {version:1, missions:{}, results:{}, review:{}, evidence:{}, travelTicket:null, mistakes:[], pass:null, diagnostic:null, zero:null, settings:{ test:false, mode:'auto', rate:1, offline:false }};
}
export function readProgress(storage) {
  const defaults = emptyProgress();
  try {
    const saved = JSON.parse(storage.getItem('english-mission-v1'));
    if (saved?.version === 1) return {...defaults, ...saved, settings:{...defaults.settings, ...saved.settings}};
  } catch { /* Start with an empty profile if persistence is unavailable. */ }
  return defaults;
}

export function assessSteps(steps, results, threshold, required) {
  const checked = steps.filter(step => step.answers?.length && step.type !== 'speak');
  const correct = checked.filter(step => results[step.id]?.independent).length;
  const needed = threshold < 1 ? Math.ceil(checked.length * threshold) : threshold;
  const target = required.every(id => results[id]?.independent);
  return {correct, total:checked.length, needed, target, passed:correct >= needed && target};
}

const dayMs=86400000;
export function addEvidence(previous, now, transfer = false) {
  const day=Math.floor(now/dayMs);
  const first=previous?.first ?? day;
  return {first, settled:!!previous?.settled || day-first>=7, transferred:!!previous?.transferred || transfer};
}
