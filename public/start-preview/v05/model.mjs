import {intro} from './story.mjs';
export const KEY='english-mission.start-preview.v1';
export const DEFAULT_SOUND=Object.freeze({music:true,effects:true,voice:true,captions:true});
export const newState=()=>({version:1,profile:null,progress:'home',frame:0,sound:{...DEFAULT_SOUND}});
export const validProfile=p=>!!p&&['male','female'].includes(p.gender)&&typeof p.displayName==='string'&&p.displayName.trim().length>0&&p.displayName.trim().length<=60;
export function normalize(raw){
 const s=newState();if(!raw||raw.version!==1)return s;
 for(const k of Object.keys(DEFAULT_SOUND))if(typeof raw.sound?.[k]==='boolean')s.sound[k]=raw.sound[k];
 if(validProfile(raw.profile)){s.profile={gender:raw.profile.gender,displayName:raw.profile.displayName.trim(),reason:intro.reasons[0].id};s.progress=['cinematic','chapter'].includes(raw.progress)?raw.progress:'cinematic';s.frame=Number.isInteger(raw.frame)?Math.max(0,Math.min(3,raw.frame)):0;if(raw.profile.reason!==intro.reasons[0].id&&s.progress==='cinematic')s.frame=0;}
 return s;
}
export function begin(s,p){if(!validProfile(p))throw Error('invalid profile');return {...s,profile:{gender:p.gender,displayName:p.displayName.trim(),reason:intro.reasons[0].id},progress:'cinematic',frame:0};}
export function advance(s){if(s.progress!=='cinematic')return s;return s.frame>=3?finish(s):{...s,frame:s.frame+1};}
export function finish(s){return s.profile?{...s,progress:'chapter',frame:3}:s;}
export function mute(s){return {...s,sound:{music:false,effects:false,voice:false,captions:true}};}
export function setSound(s,key,value){if(!Object.hasOwn(DEFAULT_SOUND,key)||typeof value!=='boolean')return s;return {...s,sound:{...s.sound,[key]:value}};}
export function frameFor(s){if(!validProfile(s.profile))return null;const r=intro.reasons.find(x=>x.id===s.profile.reason);return s.frame===3?{visual:intro.ending.visual,textRu:intro.ending.textRu,sound:intro.ending.sound}:r.frames[s.frame];}
export const canPlay=(sound,channel,screen)=>['music','effects','voice'].includes(channel)&&sound[channel]===true&&screen==='cinematic';
export function load(storage){try{return normalize(JSON.parse(storage.getItem(KEY)))}catch{return newState()}}
export function save(storage,s){try{storage.setItem(KEY,JSON.stringify(s));return true}catch{return false}}
