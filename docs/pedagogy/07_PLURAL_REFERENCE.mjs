// Stage07: exact original plural-form contract IDs with contextual number observations.
// Author-design reference only. The learner is never credited by the fixture or scope decision.
import {DAY} from './06_ADAPTIVE_ENGINE.mjs';
const norm=s=>typeof s==='string'?s.normalize('NFKC').replace(/’/g,"'").trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!?]+$/,''):null;
const nums=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
const numKey=n=>'L-P10-'+String(n+1).padStart(3,'0');
const mods=[['our','L-A06-009'],['your','L-P06-004'],['their','L-A06-010']];
const groupScenes={
 P01:[2,'карточки поездки и личные данные'],P04:[2,'сверка личных вещей'],P05:[2,'список дорожных вещей'],
 A03:[2,'имена в карточках пассажиров'],A04:[2,'документы и места пассажиров'],
 T01:[3,'транспортные записи и денежные единицы'],H01:[4,'гостиничные записи гостей'],
 R01:[5,'заказы и посетители кафе'],D01:[6,'ориентиры на карте города'],S01:[7,'карточки товаров и покупок'],
 M01:[8,'вымышленные учебные аптечные карточки, не лечение'],C03:[11,'записи распорядка и длительности'],
 E01:[12,'записи изменённых сервисных заявок'],E03:[13,'карточки составов и вариантов еды'],
 E06:[14,'вымышленные карточки обращений за помощью, не лечение'],E07:[15,'записи жилья и договорённостей'],
 B01:[17,'опциональные записи переговоров и опыта'],K01:[9,'личные данные групп знакомых'],
 K03:[9,'семейные карточки группы людей'],K04:[9,'предметы и помещения в инвентаре жилья'],
 K05:[7,'списки продуктов и приёмов пищи'],K06:[11,'распорядок и длительность'],
 K07:[6,'ориентиры и транспорт на карте'],K08:[7,'карточки покупки и оплаты'],
 K09:[10,'карточки рабочих мест и сотрудников'],K11:[11,'еженедельные планы'],
 K12:[9,'личные вещи, жильё и тематические карточки знакомых'],K13:[15,'домашние вещи и приглашения'],
 Z01:[9,'вымышленные карточки людей и частей тела'],Z02:[9,'карточки жилья, семей и предметов'],
 U03:[11,'планы, сообщения и записи бытовых дел'],U06:[11,'места, услуги и предметы в городских записях']
};
const byChannel={
 R:{setting:['печатный список','бумажная карточка','новая ведомость'],people:['Алиса и я','Лев и Дина (собеседники)','Олег и Мира (третья группа)']},
 L:{setting:['сообщение сотрудника','голосовая сверка','новое голосовое сообщение'],people:['Нина и я','Роман и Ева (собеседники)','Артём и Лия (третья группа)']},
 S:{setting:['сообщить количество сотруднику','уточнить количество знакомому','сообщить новое количество'],people:['Кира и я','Денис и Лана','Миша и Тара']},
 W:{setting:['внести количество в список','написать уточнение','записать новое количество'],people:['Рая и я','Илья и Мая','Эмиль и Зоя']}
};
const countSeeds={R:[2,5,8],L:[3,6,9],S:[4,7,10],W:[5,8,2]};
const neutralCue=(e,p)=>p.rule==='money_value'||p.rule==='individual_coins'?'Британские пенсы: различай денежную сумму и отдельные монеты.':p.rule==='count_servings'?'Одна порция напитка в заказе (не вещество вообще).':p.plural==='feet'?'Ступня тела, не единица длины.':p.plural==='people'?'Отдельный человек, не народ.':p.plural==='lives'?'Жизнь человека, не глагол.':e.meaningRu;
export function makePluralBank(data,campaign,model,route,trainingSurfaces=[]){
 const micro=new Map(campaign.micro.map(x=>[x.id,x])),lex=new Map(campaign.lexical.map(x=>[x.key,x])),tasks=[];
 const trained=new Set(trainingSurfaces.map(norm).filter(Boolean));
 const dep=(id,ch)=>{
  const a=micro.get(id),m=a?.channels.includes(ch)?ch:a?.channels.includes('R')?'R':a?.channels.includes('L')?'L':null;
  if(!m)throw Error('wrong dependency '+id+' '+ch);
  return {id,modality:m,prerequisites:Object.fromEntries([...new Set([...a.requiresAll,...(a.requiresAny[0]??[])])].map(z=>[z,dep(z,m)]))};
 };
 const lx=(id,form,ch)=>{const a=lex.get(id);if(!a?.forms.includes(form)||!a.channels.includes(ch))throw Error('wrong lexical dependency '+id+' '+form+' '+ch);return {id,form,modality:ch};};
 for(const e of data.entries)for(const f of e.forms){
  const p=f.numberTask;if(!p)continue;
  const prefix='PL07-'+e.key+'-'+p.plural.replaceAll(' ','_'),g=groupScenes[e.key.split('-')[1]];
  if(!g)throw Error('missing source scene group '+e.key);
  const isMoney=p.rule==='money_value'||p.rule==='individual_coins',isQuarter=e.key==='L-C03-002',explicitQuantity=isMoney||isQuarter;
  // A quarter-hour is assessed only inside an explicit hourly schedule partition.
  // Never confuse it with lodging, a coin, or a fraction of another unit.
  for(const ch of p.channels){
   const rec=ch==='R'||ch==='L',channel=byChannel[ch],usedCounts=new Set();
   for(let i=0;i<3;i++){
    const [mod,modKey]=mods[i];
    let n=isQuarter?2+i:countSeeds[ch][i];
    for(let k=0;k<9&&!isQuarter&&(usedCounts.has(n)||trained.has(norm(nums[n]+' '+p.plural)));k++)n=2+(n-1)%9;
    if(usedCounts.has(n)||(!isQuarter&&trained.has(norm(nums[n]+' '+p.plural))))throw Error('no fresh quantity '+prefix);
    usedCounts.add(n);
    const deps=[lx(e.key,p.singular,ch),...(rec&&!explicitQuantity?[lx(modKey,mod,ch)]:[lx(numKey(n),nums[n],ch)]),...(isQuarter?[lx('L-R02-005','of',ch),lx('L-A02-006','an',ch),lx('L-A04-011','hour',ch),...(!rec?[dep('G07.an',ch)]:[])]:[]),...(!rec?p.grammar.map(id=>dep(id==='G16.y'&&ch==='S'?'G16.s':id,ch)):[])];
    const chapter=Math.max(p.chapter,g[0],...deps.map(d=>lex.get(d.id)?.chapter??micro.get(d.id)?.chapter??0));
    const checkpoint=route?.chapters[chapter]?.episodes.at(-1)?.id??null;
    const people=channel.people;
    // The groups name actual distinct referents in each source context. The Russian
    // category cue supplies sense, not the grammatical number or selected owner.
    const expected=isQuarter?nums[n]+' quarters of an hour':rec&&!isMoney?mod+' '+p.plural:nums[n]+' '+p.plural;
    if(trained.has(norm(expected)))throw Error('repeated teaching stimulus '+prefix+' '+ch);
    const amount=p.rule==='money_value',other=(i+1)%3,baseChoices=isQuarter?[
     {fact:'correct',label:n*15+' минут ('+n+' равных 15-минутных частей часа).'},
     {fact:'wrong_unit',label:n+' полных часа.'},
     {fact:'wrong_number',label:(n===4?3:4)*15+' минут (другое число частей часа).'}
    ]:isMoney?[
     {fact:'correct',label:amount?'Денежная сумма '+n+' пенсов (количество монет неизвестно).':'Ровно '+n+' отдельных монет по одному пенсу.'},
     {fact:'wrong_kind',label:amount?'Ровно '+n+' отдельных монет по одному пенсу.':'Денежная сумма '+n+' пенсов (количество монет неизвестно).'},
     {fact:'wrong_number',label:amount?'Денежная сумма '+(n===10?9:n+1)+' пенсов.':'Ровно '+(n===10?9:n+1)+' отдельных монет по одному пенсу.'}
    ]:[
     {fact:'correct',owner:people[i],number:'multiple',label:people[i]+' — несколько единиц'},
     {fact:'wrong_number',owner:people[i],number:'single',label:people[i]+' — одна единица'},
     {fact:'wrong_owner',owner:people[other],number:'multiple',label:people[other]+' — несколько единиц'}
    ];
    const shift=(i+[...e.key].reduce((n,c)=>n+c.charCodeAt(0),0)+(ch==='L'?1:0))%3;
    const choices=baseChoices.map((_,j)=>({...baseChoices[(j+shift)%3],id:'opt'+j}));
    const choiceId=choices.find(c=>c.fact==='correct').id;
    const visibleChoices=choices.map(({fact,...c})=>c);
    const cue=isQuarter?'Один час разделён на четыре равные части по 15 минут.':neutralCue(e,p);
    const prompt=isQuarter?(rec?'Определи длительность выделенных частей часа по английской фразе.':'Назови число выделенных четвертей именно одного часа, используя числительное и существительное во множественном числе в выражении длительности.') :rec?(isMoney?'Определи, какая именно запись соответствует услышанной или прочитанной фразе.':'Сотрудник обозначил запись одной из групп. Выбери группу и различи одну и несколько единиц. Не требуется определять точное число.'):isMoney?(amount?'Назови сумму в британских пенсах, не число монет.':'Назови точное количество отдельных монет по одному пенсу.'):'Назови точное количество и категорию по карточке на английском, числительным и существительным во множественном числе.';
    const id=prefix+'-'+ch+'-'+(i+1),countText=nums[n],phase=i===2?'review':'independent';
    const accepted=isQuarter?[expected,...(rec?[]:[String(n)+' quarters of an hour'])]:[expected,...(rec?[]:[String(n)+' '+p.plural,...p.typedVariants.flatMap(v=>[countText+' '+v,String(n)+' '+v])])];
    const alternatives=rec?[]:isQuarter?[n===2?'half an hour':n===3?'forty-five minutes':'an hour',String(n*15)+' minutes',countText+' quarter of an hour']:[...(isMoney?[]:[countText+' '+p.singular,String(n)+' '+p.singular]),...p.alternatives.flatMap(v=>[countText+' '+v,String(n)+' '+v]),...(p.rule==='count_servings'?[countText+' cups of '+p.singular]:[])];
    const wrong=rec?[]:isQuarter?[countText+' hours',nums[n===4?3:4]+' quarters of an hour','one quarter of an hour']:[...nums.slice(2).filter(v=>v!==countText).map(v=>v+' '+p.plural),...nums.slice(2).map((_,j)=>j+2).filter(v=>v!==n).map(v=>String(v)+' '+p.plural),...(isMoney?[countText+' '+(amount?'pennies':'pence'),String(n)+' '+(amount?'pennies':'pence')]:[]),p.singular];
    const visible={setting:g[1]+' / '+channel.setting[i],meaningScope:!rec&&isMoney?p.cue:cue,prompt,
     ...(rec?{groups:explicitQuantity?null:people,choices:visibleChoices,reading:ch==='R'?expected:null}:{quantity:n,record:people[i],...(isQuarter?{allocatedMinutes:n*15}: {})})};
    tasks.push({id,target:{id:e.key,modality:ch,form:p.plural},band:campaign.chapters[chapter].band,scope:p.scope,chapter,checkpoint,phase,channels:[ch],dependencies:deps,
     sourceContextKey:prefix+'-CTX-'+(i+1),sourceFactKey:prefix+'-FACT-'+(i+1),contextKey:prefix+'-CTX-'+ch+'-'+(i+1),factKey:prefix+'-FACT-'+ch+'-'+(i+1),
     minimumHoursAfterIndependent:i===2?24:0,visible,evaluator:{exactForm:p.plural,expected,meaning:p.meaning,acceptedTypedForms:accepted,alternatives,rejected:wrong,choiceId:rec?choiceId:null,fact:{group:people[i],quantity:rec&&!explicitQuantity?'multiple':n,meaning:p.meaning,rule:p.rule}},
     delivery:{mode:ch==='R'?'reading_observation':ch==='L'?'audio_observation':ch==='S'?'recorded_speech':'authored_text',audioScript:ch==='L'?expected:null,stimulusId:id+':stimulus',requireActualObservation:true,requireCalibratedSpeech:ch==='S',hideEvaluator:true},
     authorValidated:true,fresh:true,exactDependenciesComplete:true,reviewScope:'author_reference_only',hold:null});
   }
  }
 }
 const groups=new Map();for(const t of tasks){const k=model.key(t.target.id,t.target.modality,t.target.form);(groups.get(k)??groups.set(k,[]).get(k)).push(t);}
 for(const rows of groups.values()){
  const last=rows[2];last.chapter=Math.max(...rows.map(t=>t.chapter));last.band=campaign.chapters[last.chapter].band;last.checkpoint=route?.chapters[last.chapter]?.episodes.at(-1)?.id??null;
 }
 const entries=new Map(tasks.map(t=>[t.id,t]));if(entries.size!==tasks.length)throw Error('duplicate task');
 const get=id=>entries.get(id),unknown={semantic:'unverified',targetForm:'not_targeted'},result=v=>({semantic:v,targetForm:v});
 function evaluate(id,input){
  const t=get(id);if(!t||!input||!t.authorValidated||input.trustedAdapter!==true||input.presentedTaskId!==id||input.support!=='H0'||input.answerLeak||input.linguisticHint||input.copy||input.imitation||input.sameTrainingAnswer||input.technicalFailure)return unknown;
  const ch=t.target.modality,k=t.evaluator;
  if(ch==='R'||ch==='L'){
   const observed=input.stimulusId===t.delivery.stimulusId&&input.firstCommitted===true&&input.actualAction===true&&t.visible.choices.some(c=>c.id===input.selected);
   const delivered=ch==='R'?input.readingDisplayed===true:input.audioPlayed===true&&input.transcriptDisplayed!==true&&input.responseAfterAudio===true;
   return observed&&delivered?result(input.selected===k.choiceId?'correct':'incorrect'):unknown;
  }
  let answer=null;
  if(ch==='W'&&input.actualTyping===true)answer=norm(input.text);
  if(ch==='S'&&input.recordedSpeech===true&&input.calibratedVerifier===true&&input.verified===true&&typeof input.recordingId==='string'&&input.recordingId&&input.recordingId===input.verifierRecordingId&&input.verifierTaskId===id)answer=norm(input.transcript);
  if(!answer)return unknown;
  if(k.acceptedTypedForms.some(s=>norm(s)===answer))return result('correct');
  if(k.alternatives.some(s=>norm(s)===answer))return {semantic:'correct',targetForm:'incorrect'};
  if(k.rejected.some(s=>norm(s)===answer))return result('incorrect');
  return input.semanticReviewVerified===true&&input.semanticReviewTaskId===id&&['correct','incorrect'].includes(input.semantic)?{semantic:input.semantic,targetForm:'incorrect'}:unknown;
 }
 function view(id){const t=get(id);return t?{id:t.id,visible:structuredClone(t.visible),stimulusId:t.delivery.stimulusId,audioRequired:!!t.delivery.audioScript}:null;}
 function eligible(id,profile,at,cap,chapter){
  const t=get(id);if(!t||chapter<t.chapter||!model.taskReady(t,profile,at,cap))return false;
  const s=profile.skills[model.key(t.target.id,t.target.modality,t.target.form)];
  return t.phase!=='review'||s?.independentAt!=null&&at-s.independentAt>=DAY&&at>=s.dueAt;
 }
 function audio(id,p,at,cap,chapter){return eligible(id,p,at,cap,chapter)?get(id).delivery.audioScript:null;}
 function grade(id,input,identity,p,cap,chapter){
  const t=get(id);if(!identity?.id||!identity?.attemptId||!Number.isFinite(identity.at)||!eligible(id,p,identity.at,cap,chapter))return null;
  if(input?.trustedAdapter!==true||input.presentedTaskId!==id||input.support!=='H0'||input.answerLeak||input.linguisticHint||input.copy||input.imitation||input.sameTrainingAnswer)return null;
  const v=evaluate(id,input);
  return {type:'evidence',schemaVersion:1,id:identity.id,attemptId:identity.attemptId,at:identity.at,itemId:id,contextKey:t.contextKey,factKey:t.factKey,targetId:t.target.id,form:t.target.form,modality:t.target.modality,phase:t.phase,fresh:true,support:'H0',verification:v.semantic==='unverified'?'unverified':'verified',...v,answerHidden:true,trustedAdapter:true,actualMode:t.delivery.mode,audioPlayed:input.audioPlayed===true,calibratedVerifier:input.calibratedVerifier===true};
 }
 return {tasks,get,view,evaluate,eligible,audio,grade};
}
