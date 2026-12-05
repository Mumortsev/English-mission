// B07-07: exact surface prerequisites for existing equivalent variants. No new curriculum goals.
import {makeContextualFormReference} from './07_AUXILIARY_REFERENCE.mjs';
import fs from 'node:fs';
export function makeEquivalentDependencyBank(source,priority,map,route,model){
 const L=new Map(map.lexical.map(x=>[x.key,x])),M=new Map(map.micro.map(x=>[x.id,x]));
 const pairs=[['L-U05-002','you are',['R','L','S','W']],['L-U05-003','he is',['S','W']],['L-U05-004','she is',['S','W']],['L-U05-005','it is',['R','L','S','W']],['L-U05-006','we are',['R','L','S','W']],['L-U05-007','they are',['S','W']],['L-U05-008','is not',['S']],['L-U05-016','I have',['R','L','S','W']],['L-U05-017','have not',['R','L','S','W']],['L-U05-019','I will',['R','L','S','W']]];
 const scope=JSON.parse(fs.readFileSync(new URL('07_VARIANT_SCOPE_REVIEW.json',import.meta.url),'utf8')).variantReviews;
 const groups=[];
 for(const [key,form,channels] of pairs){const l=L.get(key),v=scope.find(x=>x.key===key&&x.form===form&&x.classification==='full_contraction_equivalent');if(!v)throw Error('variant scope '+key);const ts=priority.tasks.filter(t=>t.target.id===key&&t.target.modality==='W');if(ts.length!==3)throw Error('source variant '+key);
  const old=l.forms[0],replace=s=>s.replace(new RegExp(old.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'ig'),m=>m[0]===m[0].toUpperCase()?form[0].toUpperCase()+form.slice(1):form);
  const rows=ts.map(t=>{const e=t.evaluator,expected=replace(e.expected);if(expected===e.expected)throw Error('exact variant '+t.id);const r=priority.tasks.find(x=>x.target.id===key&&x.target.modality==='R'&&x.factKey===t.factKey);const selected=r.visible.choices.find(x=>x.id===r.evaluator.choiceId).item,wrongChoices=r.visible.choices.filter(x=>x.id!==r.evaluator.choiceId).map(x=>x.item);
   return {expected,meaning:selected,wrong:replace(e.wrong[0]),wrongMeaning:wrongChoices[0],distractors:wrongChoices.slice(1),alternatives:[e.expected],lexical:t.dependencies.filter(d=>L.has(d.id)).map(({id,form})=>({id,form})),grammar:[...new Set([...v.minimumMicroIds,...t.dependencies.filter(d=>M.has(d.id)).map(d=>d.id)])],recognitionScene:'Прочитай или прослушай новую реплику.',prompt:'Передай факт полной, несокращённой формой.'};});
  groups.push({key,form,channels,role:'full_contraction_equivalent',grammar:v.minimumMicroIds[0],minChapter:v.notBeforeChapter,rows});
 }
 const f=JSON.parse(fs.readFileSync(new URL('07_FOUNDATION_LEXICAL_CANDIDATES.json',import.meta.url),'utf8')).items;
 const sourceEntries=[...source.entries];
 for(const [key,form,role,channels,grammar,rows] of [
  ['L-U05-001','I am','full_contraction_equivalent',['R','L','S','W'],'G03.am',['Alex','Mia','Ben'].map((name,i)=>({expected:'I am '+name,meaning:'Меня зовут '+name,wrong:'I am '+['Mia','Ben','Alex'][i],wrongMeaning:'Меня зовут '+['Mia','Ben','Alex'][i],distractors:['Его зовут '+name,'Её зовут '+name],alternatives:["I'm "+name],lexical:[],grammar:['G03.am'],recognitionScene:'Новое знакомство.',prompt:'Представься, используя полную форму.'}))],
  ['L-P02-002','round-trip ticket','regional_equivalent',['R'],'F04.type',[0,1,2].map(i=>({expected:'round-trip ticket',meaning:'билет туда и обратно',wrong:'one-way ticket',wrongMeaning:'билет в один конец',distractors:['номер места','номер платформы'],alternatives:[],lexical:[],grammar:['F04.type'],recognitionScene:['Тариф авиаперевозчика','Выбор билета на поезд','Продажа билета на автобус'][i]}))]
 ]){const v=scope.find(x=>x.key===key&&x.form===form);if(!v)throw Error('foundation variant scope');const samples=f.filter(x=>x.lexicalKey===key&&x.channel==='R').map(x=>({id:x.contextId,factGroup:x.factGroup,cueRu:x.variantContext}));if(samples.length!==3)throw Error('foundation variant samples '+key);sourceEntries.push({key,meaningRu:key==='L-P02-002'?'билет туда и обратно':'полная связка первого лица',contexts:samples});groups.push({key,form,role,channels,grammar,minChapter:v.notBeforeChapter,rows});}
 // The reference builder is unchanged; equivalent surfaces are assessed explicitly rather than automatically aliased.
 return makeContextualFormReference({entries:sourceEntries},map,route,model,groups,'equivalent_dependency');
}
