export const reviewKey='english-mission:textbook:review-items:v1';
export const intervals=[1,3,7,14];
export const norm=s=>String(s??'').normalize('NFC').trim().toLowerCase().replace(/[‘’]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ');
export function matches(answers,value){return typeof value==='string'&&value.trim()!==''&&answers.some(a=>norm(a)===norm(value));}
const nextDate=(now,days)=>{const d=new Date(now);d.setDate(d.getDate()+days);return d.getTime();};
export function readQueue(storage){try{const q=JSON.parse(storage.getItem(reviewKey)||'{}');return q&&typeof q==='object'&&!Array.isArray(q)?q:{};}catch{return {};}}
export function saveQueue(storage,q){try{storage.setItem(reviewKey,JSON.stringify(q));return true;}catch{return false;}}
export function addDifficult(q,lessonId,items,now=Date.now()){
 const out={...q};
 for(const item of items){
  if(!item.answers?.length)continue;
  const key=lessonId+':'+item.index;
  const old=out[key];
  if(old&&old.prompt===item.prompt&&JSON.stringify(old.answers)===JSON.stringify(item.answers))continue;
  out[key]={lessonId,index:item.index,prompt:item.prompt,answers:item.answers,why:item.why||'',stage:0,due:nextDate(now,intervals[0])};
 }
 return out;
}
export function dueItems(q,now=Date.now()){
 return Object.entries(q).filter(([,v])=>v&&Number.isFinite(v.due)&&v.due<=now&&Array.isArray(v.answers)&&v.answers.length).sort((a,b)=>a[1].due-b[1].due);
}
export function reviewResult(q,key,independent,now=Date.now()){
 const out={...q},old=out[key];if(!old)return out;
 if(!independent){out[key]={...old,stage:0,due:nextDate(now,1)};return out;}
 const stage=(Number.isInteger(old.stage)?old.stage:0)+1;
 if(stage>=intervals.length){delete out[key];return out;}
 const delta=intervals[stage]-intervals[stage-1];
 out[key]={...old,stage,due:nextDate(now,delta)};
 return out;
}
