// Stage07 reference decisions for existing G03/G04/G05/G06/G22/G23 source rows.
// This is author-design replay, not a production verifier or a new mission bank.
import {DAY} from './06_ADAPTIVE_ENGINE.mjs';
const norm=s=>typeof s==='string'?s.normalize('NFKC').replace(/’/g,"'").trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!?]+$/,''):null;
const names={
 'G03.am':['Ivy','Noah','Luca','Maya','Owen','Nina'],
 'G03.are':['Milo','Liam','Eva','Zoe','Theo','Ella'],
 'G04.he':['Rob','Felix','Tom','Liam','Noah','Max'],
 'G04.she':['Zoe','Nina','Eva','Maya','Ella','Ava'],
 'G03.short':['Dana','Erin','Lina','Max','Ava','Lea']
};
const locations=['проверка карточки перед вылетом','сверка пассажиров на стойке','встреча после получения багажа','письменная карточка пассажира','уточнение в сообщении','новая карточка для сверки личности'];
const subjects={I:'L-P06-001',You:'L-P06-002',He:'L-A01-001',She:'L-A01-002',We:'L-A01-005',They:'L-A01-006'};
const be={I:'am',You:'are',He:'is',She:'is',We:'are',They:'are'};
const short={I:"I'm",You:"You're",He:"He's",She:"She's",We:"We're",They:"They're"};
const descriptor={
 'G05.we':[
 ['there','L-A06-005','Вы с другом уже у выхода на посадку, а собеседник остался у стойки.','Вы оба там, у выхода на посадку.'],
 ['warm','L-Z02-004','Вы с другом согрелись после холодной дороги.','Вам обоим теперь тепло.'],
 ['tired','L-K08-021','После дороги вы с другом устали.','Вы оба устали.'],
 ['busy','L-K08-015','Вы с другом заняты своими делами и отвечаете на приглашение.','Вы оба заняты.'],
 ['hungry','L-K08-022','Вы с другом пропустили обед и теперь голодны.','Вы оба голодны.'],
 ['late','L-U06-020','Вы с другом прибыли после согласованного времени встречи.','Вы оба опоздали.']
 ],
 'G05.they':[
 ['there','L-A06-005','Двое других пассажиров уже у выхода на посадку, а ты у стойки.','Они там, у выхода на посадку.'],
 ['warm','L-Z02-004','Двое пассажиров согрелись после холодной дороги.','Им обоим теперь тепло.'],
 ['tired','L-K08-021','Двое знакомых после дороги выглядят уставшими.','Они устали.'],
 ['busy','L-K08-015','Двое знакомых заняты и не могут прийти.','Они заняты.'],
 ['hungry','L-K08-022','Двое знакомых не обедали и хотят поесть.','Они голодны.'],
 ['late','L-U06-020','Двое знакомых прибыли после назначенного времени встречи.','Они опоздали.']
 ]
};
const present={
 'G22.base':[
 ['I','live','live','L-Z02-006','there','L-A06-005','Ты живёшь в указанном на карте другом городе; объясни это собеседнику.'],
 ['I','work','work','L-K09-001','there','L-A06-005','Ты работаешь в указанном на карте другом месте; сообщи это.'],
 ['I','read','read','L-K09-008',null,null,'Ты регулярно читаешь; назови свою привычку.'],
 ['I','walk','walk','L-K09-011',null,null,'Ты обычно ходишь пешком; сообщи это.'],
 ['I','study','study','L-K09-006',null,null,'Ты учишься; сообщи о своём обычном занятии.'],
 ['I','cook','cook','L-K09-014',null,null,'Ты регулярно готовишь еду; сообщи о привычке.']
 ],
 'G22.plural':[
 ['We','live','live','L-Z02-006','there','L-A06-005','Ты и друг живёте в другом городе, указанном на карте. Говори от лица вас обоих.'],
 ['They','work','work','L-K09-001','here','L-A01-008','Двое знакомых работают здесь. Сообщи о них.'],
 ['We','read','read','L-K09-008',null,null,'Ты и друг регулярно читаете. Говори о вас обоих.'],
 ['They','walk','walk','L-K09-011',null,null,'Двое знакомых обычно ходят пешком. Сообщи о них.'],
 ['We','study','study','L-K09-006',null,null,'Ты и друг учитесь. Говори от лица вас обоих.'],
 ['They','cook','cook','L-K09-014',null,null,'Двое знакомых регулярно готовят еду. Сообщи о них.']
 ],
 'G23.s':[
 ['He','work','works','L-K09-001','there','L-A06-005','Мужчина работает в другом указанном месте. Сообщи о нём.'],
 ['She','live','lives','L-Z02-006','there','L-A06-005','Женщина живёт в другом указанном городе. Сообщи о ней.'],
 ['He','read','reads','L-K09-008',null,null,'Мужчина регулярно читает. Сообщи о нём.'],
 ['She','walk','walks','L-K09-011',null,null,'Женщина обычно ходит пешком. Сообщи о ней.'],
 ['He','cook','cooks','L-K09-014',null,null,'Мужчина регулярно готовит еду. Сообщи о нём.'],
 ['She','play','plays','L-K09-016',null,null,'Женщина регулярно играет. Сообщи о ней, не уточняя игру.']
 ]
};
export function makeGrammarReference(early,later,map,route,model){
 const M=new Map(map.micro.map(x=>[x.id,x])),L=new Map(map.lexical.map(x=>[x.key,x]));
 const tasks=[];
 const addLex=(deps,id,form,ch)=>{const l=L.get(id);if(!l||!l.forms.includes(form)||!l.channels.includes(ch))throw Error('invalid lexical dependency '+id+' '+form+' '+ch);if(!deps.some(d=>d.id===id&&d.form===form&&d.modality===ch))deps.push({id,form,modality:ch});};
 function dep(id,ch){const g=M.get(id);if(!g)throw Error(id);const modality=g.channels.includes(ch)?ch:g.channels.includes('R')?'R':g.channels.includes('L')?'L':null;if(!modality)throw Error('no dependency channel '+id+' '+ch);const required=[...g.requiresAll,...(g.requiresAny[0]??[])];return {id,modality,prerequisites:Object.fromEntries([...new Set(required)].map(z=>[z,dep(z,modality)]))};}
 function add(id,ch,i,source,sourceMinimum,info){
  const g=M.get(id);if(!g.channels.includes(ch))throw Error(id);
  const deps=[];for(const [key,form] of info.lex)addLex(deps,key,form,ch);
  for(const z of [...new Set([...g.requiresAll,...(g.requiresAny[0]??[]),...(info.extraGrammar??[])])])deps.push(dep(z,ch));
  const chapter=Math.max(g.chapter,sourceMinimum,info.floor??0,...deps.map(d=>L.get(d.id)?.chapter??M.get(d.id)?.chapter??0));
  const sample=i%3,phase=sample===2?'review':'independent';
  const factKey='G07-fact:'+id+':'+info.fact,contextKey='G07-context:'+id+':'+ch+':'+info.context;
  if(!info.prompt||!info.expected||!info.fact)throw Error('missing semantic contract '+source);
  tasks.push({id:source,target:{id,modality:ch},band:map.chapters[chapter].band,chapter,phase,channels:[ch],dependencies:deps,sourceMinimum,contextKey,factKey,minimumHoursAfterIndependent:phase==='review'?24:0,fresh:true,authorValidated:true,exactDependenciesComplete:true,reviewScope:'author_reference_only',visible:{role:info.prompt,scene:info.context,...(info.card?{card:info.card}:{})},evaluator:{exactForm:info.expected,accepted:info.accepted??[info.expected],meaningAlternatives:info.alternatives??[],wrong:info.wrong,lexicalTarget:info.lexicalTarget??null,semanticFact:info.fact},delivery:{mode:ch==='S'?'recorded_speech':'authored_text'},checkpoint:info.checkpoint??null,storyStep:info.storyStep??null});
 }
 for(const [id,ns] of Object.entries(names)){
  for(let i=0;i<6;i++){
   const ch=i<3?'S':'W',j=i%3+1,source=early.items.find(x=>x.id==='GA1-'+id+'-'+ch+'-'+j);if(!source)throw Error(id);
   const name=ns[i],subject=id==='G03.am'?'I':id==='G03.are'?'You':id==='G04.he'?'He':id==='G04.she'?'She':[0,2,4].includes(i)?'I':'You';
   const full=subject+' '+be[subject]+' '+name,contracted=short[subject]+' '+name,isShort=id==='G03.short';
   const prompt=subject==='I'?'Представь себя от первого лица.':subject==='You'?'Подтверди имя собеседника, обращаясь к нему.':subject==='He'?'Назови имя мужчины, говоря о нём.':'Назови имя женщины, говоря о ней.';
   add(id,ch,i,source.id,source.minimumChapter,{prompt:prompt+(isShort?' Используй сокращённую форму связки.':' Используй полную форму связки.'),card:{name,person:subject==='I'?'ты':subject==='You'?'собеседник':subject==='He'?'мужчина':'женщина'},context:locations[i],fact:subject+'|identity|'+name,expected:isShort?contracted:full,alternatives:[isShort?full:contracted,subject+' '+name],wrong:[subject+' '+be[subject]+' '+(name==='Ivy'?'Luca':'Ivy')],lex:[[subjects[subject],subject==='I'?'I':subject.toLowerCase()],['L-A01-007','be']],lexicalTarget:{key:'L-A01-007',base:'be',form:be[subject],construction:isShort?'contracted_subject_be':'full_subject_be'}});
  }
 }
 for(const [id,rows] of Object.entries(descriptor)){
  for(let i=0;i<6;i++){
   const ch=i<3?'S':'W',j=i%3+1,source=early.items.find(x=>x.id==='GA1-'+id+'-'+ch+'-'+j);if(!source)throw Error(id);
   const [word,key,prompt,fact]=rows[i],subject=id==='G05.we'?'We':'They',expected=subject+' are '+word;
   add(id,ch,i,source.id,source.minimumChapter,{prompt:prompt+' Сообщи состояние или местоположение указанной группы одним утверждением, с полной формой связки.',context:i<2?locations[i]:['после дороги','ответ на приглашение','после пропущенного обеда','сверка местоположения'][i-2],fact:subject+'|'+fact,expected,alternatives:[short[subject]+' '+word,subject+' '+word],wrong:[subject+' are '+(word==='tired'?'hungry':'tired')],lex:[[subjects[subject],subject.toLowerCase()],['L-A01-007','be'],[key,word]],lexicalTarget:{key:'L-A01-007',base:'be',form:'are'}});
  }
 }

 // Existing G06 source obligations, placed in the already designed packing/airport scenes.
 // Two G06.that W examples duplicated stage02 teaching/transfer; substitute fresh facts within the same IDs.
 const demonstratives={
  'G06.this':[
   ['key','L-P04-004','ключ','CH02-E1','S-PKG-06','Вещи перед вылетом: ключ найден рядом с тобой.'],
   ['book','L-P04-005','книга','CH02-E2','S-AIR-02','На стойке среди предъявленных вещей лежит твоя книга рядом с тобой.'],
   ['passport','L-P04-003','паспорт','CH02-E4','S-AIR-07','При сверке вещей после прилёта твой паспорт лежит рядом с тобой.'],
   ['wallet','L-P05-002','кошелёк','CH02-E1','S-PKG-06','На снимке сборов твой кошелёк находится рядом с тобой.'],
   ['suitcase','L-P05-001','чемодан','CH02-E2','S-AIR-02','На снимке у стойки твой чемодан находится рядом с тобой.'],
   ['shirt','L-P05-004','рубашка','CH02-E4','S-AIR-07','На снимке полученных вещей твоя рубашка лежит рядом с тобой.']
  ],
  'G06.that':[
   ['suitcase','L-P05-001','чемодан','CH02-E1','S-PKG-03','Чемодан собеседника стоит в дальнем углу комнаты.'],
   ['shirt','L-P05-004','рубашка','CH02-E2','S-AIR-02','На стойке вдали видна рубашка собеседника среди его вещей.'],
   ['ticket','L-P01-003','билет','CH02-E4','S-AIR-07','При сверке вещей после прилёта билет собеседника находится на дальнем столе.'],
   ['wallet','L-P05-002','кошелёк','CH02-E1','S-PKG-03','На снимке сборов кошелёк собеседника лежит вдали от тебя.'],
   ['book','L-P04-005','книга','CH02-E2','S-AIR-02','На снимке у стойки книга собеседника находится вдали от тебя.'],
   ['umbrella','L-K04-001','зонт','CH02-E4','S-AIR-07','На снимке после получения багажа зонт собеседника находится вдали от тебя.']
  ]
 };
 for(const [id,rows] of Object.entries(demonstratives)){
  for(let i=0;i<rows.length;i++){
   const ch=i<3?'S':'W',source=early.items.find(x=>x.id==='GA1-'+id+'-'+ch+'-'+(i%3+1));if(!source)throw Error(id);
   const [word,key,ru,checkpoint,storyStep,scene]=rows[i],near=id==='G06.this',subject=near?'This':'That',owner=near?'my':'your',other=near?'your':'my',expected=subject+' is '+owner+' '+word;
   const sourceAnswer=norm(source.evaluatorOnly.targetForm);
   if(sourceAnswer!==norm(expected)&&!(id==='G06.that'&&ch==='W'&&i<5))throw Error('unreviewed G06 source change '+source.id);
   add(id,ch,i,source.id,source.minimumChapter,{
    prompt:scene+' '+(ch==='S'?'Скажи собеседнику':'Напиши собеседнику')+' одним утверждением, указывая на предмет и называя владельца. Используй полную форму связки.',
    context:checkpoint+' / '+storyStep+' / '+(ch==='S'?'разговор':'сообщение')+' / '+ru,
    fact:(near?'near':'far')+'|'+owner+'|'+word,expected,
    alternatives:['It is '+owner+' '+word,...(near?[]:["That's "+owner+' '+word])],
    wrong:[subject+' is '+other+' '+word],
    lex:[[near?'L-A02-001':'L-A02-002',subject.toLowerCase()],['L-A01-007','is'],[near?'L-P06-003':'L-P06-004',owner],[key,word]],
    checkpoint,storyStep
   });
  }
 }


 // Existing G07-G09 rows: review article/ownership/need contrasts in the actual packing,
 // check-in, city and shopping route. No additional source IDs or mandatory story screens.
 const nouns={
 key:['L-P04-004','ключ'],book:['L-P04-005','книга'],passport:['L-P04-003','паспорт'],
 wallet:['L-P05-002','кошелёк'],suitcase:['L-P05-001','чемодан'],shirt:['L-P05-004','рубашка'],
 ticket:['L-P01-003','билет'],bag:['L-P04-002','сумка'],phone:['L-P04-001','телефон'],
 charger:['L-P05-003','зарядное устройство'],address:['L-K01-002','адрес'],
 exit:['L-A04-009','выход'],orange:['L-R01-009','апельсин'],egg:['L-K05-008','яйцо'],
 hour:['L-A04-011','час'],airport:['L-A04-001','аэропорт'],answer:['L-K02-018','ответ']
 };
 const reviewedArticlePossession={
  'G07.a':['key','book','passport','wallet','suitcase','shirt'],
  'G07.an':['exit','address','answer','egg','hour','airport'],
  'G08.need':['key','book','charger','wallet','suitcase','shirt'],
  'G08.have':['book','charger','wallet','suitcase','shirt','ticket'],
  'G08.want':['passport','wallet','suitcase','shirt','ticket','charger'],
  'G09.need':['book','passport','wallet','suitcase','shirt','charger'],
  'G09.have':['passport','wallet','suitcase','shirt','charger','bag'],
  'G09.want':['wallet','suitcase','shirt','charger','book','phone']
 };
 const slots=[
  [2,'CH02-E1','S-PKG-03','Сверка вещей перед вылетом'],
  [2,'CH02-E1','S-PKG-04','Отдельная карточка содержимого чемодана'],
  [2,'CH02-E4','S-AIR-07','Новая сверка личных вещей после прилёта'],
  [2,'CH02-E1','S-PKG-03','Сообщение помощнику перед сбором вещей'],
  [2,'CH02-E2','S-AIR-02','Письменное уточнение на стойке'],
  [2,'CH02-E4','S-AIR-07','Новое сообщение о вещах после перелёта']
 ];
 const anSlots=[
  [2,'CH02-E3','S-AIR-04','На табло ищешь один выход, ещё не конкретный'],
  [6,'CH06-E1','S-CTY-01','На карте ищешь один адрес, ещё не конкретный'],
  [6,'CH06-E2','S-CTY-04','При уточнении маршрута нужен один ответ, ещё не конкретный'],
  [7,'CH07-E1','S-SHP-01','В карточке покупки указана одна единица продукта'],
  [11,'CH11-E3','S-TIM-03','В ежедневнике отмечена длительность в один час'],
  [11,'CH11-E4','S-IND-02','В новой поездке нужно обозначить один аэропорт, ещё не конкретный']
 ];
 for(const [id,words] of Object.entries(reviewedArticlePossession)){
  for(let i=0;i<6;i++){
   const ch=i<3?'S':'W',source=early.items.find(x=>x.id==='GA1-'+id+'-'+ch+'-'+(i%3+1));if(!source)throw Error(id);
   const word=words[i],[key,ru]=nouns[word],isArticle=id.startsWith('G07.'),poss=id.startsWith('G08.'),verb=isArticle?null:id.split('.')[1],det=id==='G07.an'?'an':poss?'my':'a';
   const [floor,checkpoint,storyStep,scene]=id==='G07.an'?anSlots[i]:slots[i];
   const expected=[...(isArticle?[]:['I',verb]),det,word].join(' ');
   const [detKey,verbKey]=[det==='an'?'L-A02-006':det==='a'?'L-A02-005':'L-P06-003',verb==='need'?'L-P07-001':verb==='have'?'L-P07-002':'L-P07-003'];
   const action=isArticle?'Назови один неопределённый предмет или единицу с неопределённым артиклем.':verb==='need'?'Сообщи о необходимости':verb==='have'?'Сообщи о наличии':'Сообщи о желании получить';
   const prompt=scene+'. '+action+(isArticle?'':poss?' именно своей вещи.':' одного неопределённого предмета, не уже известной вещи.')+' '+(ch==='S'?'Скажи':'Напиши')+' по-английски. Предмет или единица: '+ru+'.';
   const wrongWord=det==='an'?(word==='exit'?'answer':'exit'):(word==='key'?'book':'key');
   add(id,ch,i,source.id,source.minimumChapter,{
    floor,checkpoint,storyStep,prompt,context:checkpoint+' / '+storyStep+' / '+(ch==='S'?'разговор':'сообщение')+' / '+word,
    fact:(verb??'one')+'|'+det+'|'+word,expected,
    alternatives:isArticle?[word,'one '+word]:poss?[verb==='need'?'My '+word+' is what I need':verb==='have'?'My '+word+' is with me':"I'd like my "+word]:['I '+verb+' one '+word],
    wrong:[[...(isArticle?[]:['I',verb]),det,wrongWord].join(' ')],
    lex:[...(isArticle?[]:[['L-P06-001','I'],[verbKey,verb]]),[detKey,det],[key,word]]
   });
  }
 }

 for(const [id,rows] of Object.entries(present)){
  for(let i=0;i<6;i++){
   const ch=i<3?'S':'W',j=i%3+1,source=later.targets[id]?.[i];if(!source)throw Error(id);
   const [sub,base,form,key,tail,tailKey,prompt]=rows[i],expected=[sub,form,tail].filter(Boolean).join(' ');
   if(norm(source.answer)!==norm(expected)&&norm(source.answer).replace(/ here$/,' there')!==norm(expected))throw Error('unreviewed source answer change '+id+' '+i);
   const lex=[[subjects[sub],sub==='I'?'I':sub.toLowerCase()],[key,base]];if(tail)lex.push([tailKey,tail]);
   const extraGrammar=sub==='They'?['G05.they']:id==='G23.s'&&sub==='He'?['G04.he']:[];
   add(id,ch,i,'G07-B1-'+id+'-'+ch+'-'+j,0,{prompt:prompt+' Используй обычное настоящее время, не действие прямо сейчас.',context:['первое знакомство','сведения о работе и месте','рассказ о привычках','письменная карточка распорядка','сообщение об учёбе или занятии','новая анкета о привычках'][i],fact:sub+'|habit|'+base+'|'+(tail??''),expected,alternatives:id==='G23.s'?[[sub,base,tail].filter(Boolean).join(' ')]:[],wrong:[[sub,id==='G23.s'?"doesn't":"don't",base,tail].filter(Boolean).join(' ')],lex,extraGrammar,lexicalTarget:{key,base,form}});
  }
 }
 const groups=new Map();
 for(const t of tasks){const k=t.target.id+'|'+t.target.modality;const a=groups.get(k)??[];a.push(t);groups.set(k,a);}
 for(const a of groups.values()){
  const first=a.filter(t=>t.phase==='independent'),last=a.find(t=>t.phase==='review');
  if(first.length!==2||!last)throw Error('invalid lifecycle');last.chapter=Math.max(last.chapter,...first.map(t=>t.chapter));last.band=map.chapters[last.chapter].band;
 }
 for(const t of tasks)t.checkpoint=t.checkpoint??route.chapters[t.chapter].episodes.at(-1).id;
 const entries=new Map(tasks.map(t=>[t.id,t]));if(entries.size!==tasks.length)throw Error('duplicate task');
 function view(id){const t=entries.get(id);return t?{id,visible:structuredClone(t.visible),channels:t.channels}:null;}
 function eligible(t,profile,at,cap,chapter){
  if(!t||chapter<t.chapter||!model.taskReady(t,profile,at,cap))return false;
  const s=profile.skills[model.key(t.target.id,t.target.modality)];
  return t.phase!=='review'||s?.independentAt!=null&&at-s.independentAt>=DAY&&at>=s.dueAt;
 }
 function grade(id,input,identity,profile,cap,chapter){
  const t=entries.get(id);if(!identity?.id||!identity?.attemptId||!Number.isFinite(identity.at)||!eligible(t,profile,identity.at,cap,chapter))return null;
  if(input?.trustedAdapter!==true||input.presentedTaskId!==id||input.support!=='H0'||input.answerLeak||input.linguisticHint||input.copy||input.imitation||input.sameTrainingAnswer)return null;
  const ch=t.target.modality,k=t.evaluator;
  let answer=null,semantic='unverified',targetForm='not_targeted';
  if(!input.technicalFailure){
   if(ch==='W'&&input.actualTyping===true)answer=norm(input.text);
   if(ch==='S'&&input.recordedSpeech===true&&input.calibratedVerifier===true&&typeof input.recordingId==='string'&&input.recordingId&&input.verifierRecordingId===input.recordingId&&input.verifierTaskId===id&&input.verified===true)answer=norm(input.transcript);
   if(answer){
    if(k.accepted.some(x=>norm(x)===answer)){semantic='correct';targetForm='correct';}
    else if(k.meaningAlternatives.some(x=>norm(x)===answer)){semantic='correct';targetForm='incorrect';}
    else if(k.wrong.some(x=>norm(x)===answer)){semantic='incorrect';targetForm='incorrect';}
    else if(input.semanticReviewVerified===true&&input.semanticReviewTaskId===id&&['correct','incorrect'].includes(input.semantic)){semantic=input.semantic;targetForm='incorrect';}
   }
  }
  return {type:'evidence',schemaVersion:1,id:identity.id,attemptId:identity.attemptId,at:identity.at,itemId:id,contextKey:t.contextKey,factKey:t.factKey,targetId:t.target.id,modality:ch,phase:t.phase,fresh:true,support:'H0',verification:semantic==='unverified'?'unverified':'verified',semantic,targetForm,answerHidden:true,trustedAdapter:true,actualMode:t.delivery.mode,calibratedVerifier:input.calibratedVerifier===true};
 }
 return {tasks,view,eligible,grade};
}
