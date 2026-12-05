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
export function makeGrammarReference(early,later,map,route,model,foundation=null,upperBanks=[]){
 const M=new Map(map.micro.map(x=>[x.id,x])),L=new Map(map.lexical.map(x=>[x.key,x]));
 const tasks=[];
 const addLex=(deps,id,form,ch)=>{const l=L.get(id);if(!l||!l.forms.includes(form)||!l.channels.includes(ch))throw Error('invalid lexical dependency '+id+' '+form+' '+ch);if(!deps.some(d=>d.id===id&&d.form===form&&d.modality===ch))deps.push({id,form,modality:ch});};
 function dep(id,ch){const g=M.get(id);if(!g)throw Error(id);const modality=g.channels.includes(ch)?ch:g.channels.includes('R')?'R':g.channels.includes('L')?'L':g.channels.includes('S')?'S':g.channels.includes('W')?'W':null;if(!modality)throw Error('no dependency channel '+id+' '+ch);const required=[...g.requiresAll,...(g.requiresAny[0]??[])];return {id,modality,prerequisites:Object.fromEntries([...new Set(required)].map(z=>[z,dep(z,modality)]))};}
 function add(id,ch,i,source,sourceMinimum,info){
  const g=M.get(id);if(!g.channels.includes(ch))throw Error(id);
  const outputChannel=ch==='I-oral'?'S':ch==='I-text'?'W':ch;const deps=[],assessedLexicalMarkers=[];
  // The explicitly tested grammatical marker is an assessment target, not a prerequisite
  // requiring its own prior independent pass. Other lexical and grammar dependencies remain.
  const markers={'G02.my':'my','G02.your':'your','G06.this':'this','G06.that':'that','G07.a':'a','G07.an':'an','G17.these':'these','G17.those':'those','G18.the':'the','G19.his':'his','G19.her':'her','G19.our':'our','G19.their':'their','G13.which':'which','G13.when':'when','G52.was':'was','G52.were':'were','G26.question':'do','G45.tofrom':'to',"G15.in":"in","G15.on":"on","G15.at":"at","G15.under":"under","G03.origin":"from","G42.at":"at","G43.in":"in","G43.on":"on","G38.some":"some","G35.sing":"there is","G39.unit":"of","G41.is":"how much","G80.before":"before","G80.after":"after","G71.and":"and","G76.have":"I've","F01.intro":"I'm","F06.hundred":"hundred","F07.thousand":"thousand","G51.enough":"enough","G30.can":"can","G04.it":"it","G13.who":"who","G27.question":"does","G32.noun":"I'd like","G35.plural":"there are","G42.past":"half past","G42.to":"quarter to","G45.next":"next to","G45.opposite":"opposite","G63.must":"must","G28.where":"where","G24.dont":"don't","G13.what":"what","G19.its":"its","G30.cant":"can't","G33.me":"me","G33.him":"him","G33.her":"her","G33.it":"it","G33.us":"us","G33.them":"them","G33.you":"you","G38.anyplural":"any","G36.massq":"any","G38.anyq":"any","G40.much":"how much","G40.many":"how many","G42.quarterpast":"quarter","G45.between":"between","G45.straight":"straight","G28.when":"when","G45.by":"by","G71.or":"or","G50.best":"best","G51.too":"too","G53.neg":"wasn't","G53.negplural":"weren't","G65.need":"need to","G65.want":"want to","G56.neg":"didn't","G56.question":"did","G62.have":"have to","G61.you":"could","G68.mine":"mine","G68.yours":"yours","G68.his":"his","G68.hers":"hers","G68.ours":"ours","G68.theirs":"theirs","G69.one":"one","G70.lot":"a lot of","G70.few":"a few","G70.little":"a little","G71.but":"but","G72.because":"because","G72.so":"so","G74.was":"was","G74.were":"were","G76.has":"has","G80.until":"until","G82.since":"since","G45.across":"across","G45.along":"along","G13.whose":"whose","G38.something":"something","G31.confirm":"Did you say","G10.am":"not","G10.is":"not","G10.are":"not","G25.doesnt":"doesn't","G31.permission":"can","G31.request":"can","G28.how":"how","G60.will":"I'll","G66.to":"I'd like to","G28.why":"why","G62.has":"has to","G63.mustnt":"mustn't","G64.should":"should","G69.ones":"ones","G70.much":"too much","G70.many":"too many","G77.already":"already","G75.when":"when","G77.neg":"haven't","G77.just":"just","G77.hasneg":"hasn't","G77.ever":"ever","G77.never":"never","G84.although":"although","G84.while":"while","G86.present":"is","G88.may":"may","G89.used":"used to","G21.prep":"interested in","G28.howlong":"how long","G38.anything":"anything","G38.anypluralneg":"any","G38.anyneg":"any","G39.request":"some","G60.wont":"won't","G64.shouldnt":"shouldn't","G77.yet":"yet","G78.if":"if","G86.past":"was","G88.might":"might","G88.could":"could","G85.hyp":"I'd","G32.offer":"would you like"};
  const finite=['G03.am','G03.are','G04.he','G04.she','G05.we','G05.they'].includes(id);
  for(const [key,form] of info.lex){
   // The regular -ed / participle / -ing grammar probe tests the inflection itself.
   // Preserve the exact base lexical sense; the tested surface is evaluator-only
   // and does not award separate form credit. No general dependency relaxation.
   const testedInflection=(id==='G41.currency'&&['L-T01-006','L-T01-007','L-T01-008'].includes(key)&&form.endsWith('s')||['G46.ing','G46.sing','G46.plural'].includes(id)&&form.endsWith('ing')||['G54.ed','G76.regular'].includes(id)&&form.endsWith('ed')||id==='G77.contrast'&&key==='L-K02-029'&&form==='paid'||id==='G77.gone'&&key==='L-K02-002'&&form==='gone')&&L.get(key)?.forms[0]!==form&&norm(info.expected).split(/\s+/).includes(form);
   if(testedInflection){const base=L.get(key).forms[0];addLex(deps,key,base,outputChannel);assessedLexicalMarkers.push({id:key,form,sourceForm:form,modality:outputChannel});continue;}
   const surface=finite&&key==='L-A01-007'&&form==='be'?info.lexicalTarget?.form:(markers[id]===form||id==='G73.order'&&['first','then'].includes(form)||id==='G43.ordinal'&&/^L-C03-0(0[6-9]|1[0-9]|2[0-6])$/.test(key))?form:null;
   if(surface&&(' '+norm(info.expected)+' ').includes(' '+norm(surface)+' ')){
    if(!L.get(key)?.forms.includes(surface)||!L.get(key).channels.includes(outputChannel))throw Error('invalid assessed marker '+key+' '+surface);
    assessedLexicalMarkers.push({id:key,form:surface,sourceForm:form,modality:outputChannel});
   }else addLex(deps,key,form,outputChannel);
  }for(const [key,form] of info.readingLex??[])addLex(deps,key,form,'R');for(const [key,form] of info.listeningLex??[])addLex(deps,key,form,'L');
  if(id==='F01.intro')addLex(deps,'L-P06-001','I',outputChannel);
  for(const z of [...new Set([...g.requiresAll,...(g.requiresAny[0]??[])])])deps.push(dep(z,ch));for(const z of info.extraGrammar??[])if(!deps.some(d=>d.id===z))deps.push(dep(z,outputChannel));
  const chapter=Math.max(g.chapter,sourceMinimum,info.floor??0,...deps.map(d=>L.get(d.id)?.chapter??M.get(d.id)?.chapter??0),...assessedLexicalMarkers.map(d=>L.get(d.id).chapter));
  const sample=i%3,phase=sample===2?'review':'independent';
  const factKey='G07-fact:'+id+':'+info.fact,contextKey='G07-context:'+id+':'+ch+':'+info.context;
  if(!info.prompt||!info.expected||!info.fact)throw Error('missing semantic contract '+source);
  tasks.push({id:source,target:{id,modality:ch},band:map.chapters[chapter].band,chapter,phase,channels:[ch],dependencies:deps,sourceMinimum,contextKey,factKey,minimumHoursAfterIndependent:phase==='review'?24:0,fresh:true,authorValidated:true,exactDependenciesComplete:true,reviewScope:'author_reference_only',visible:{role:info.prompt,scene:info.sceneLabel??info.context,...(info.card?{card:info.card}:{}),...(info.stimulus?{stimulus:info.stimulus}: {}),...(info.choices?{choices:info.choices}: {}),...(info.fragments&&ch==='R'?{fragments:info.fragments}: {})},evaluator:{assessedLexicalMarkers,exactForm:info.expected,accepted:info.accepted??[info.expected],meaningAlternatives:info.alternatives??[],wrong:info.wrong,lexicalTarget:info.lexicalTarget??null,semanticFact:info.fact,...(info.fixedShortAnswer?{fixedShortAnswer:true,stimulusFact:info.stimulusFact}:{}),...(info.fixedFormula?{fixedFormula:true}:{}),...(info.generatedFact?{generatedFact:info.generatedFact}:{}),...(info.repairIntent?{repairIntent:true}:{}),...(info.sourceReview?{sourceReview:info.sourceReview}:{}),...(info.recognition?{recognition:true,choiceId:info.choiceId}:{}),...(info.exchange?{exchange:info.exchange}:{})},delivery:{mode:ch==='R'?'reading_observation':ch==='L'?'audio_observation':ch==='I-text'?'text_exchange':ch==='S'||ch==='I-oral'?'recorded_speech':'authored_text',...(info.stimulus?{stimulusId:source+':question',requireReading:true}:{}),...(info.audio?{audioScript:info.audio,stimulusId:source+':audio'}:{}),...(info.exchange?{responseTo:source+':question',consequenceId:source+':commit'}:{}),...(info.fragments?{fragmentIds:info.fragments.map((_,j)=>source+':fragment:'+j),...(ch==='L'?{fragmentScripts:info.fragments}:{})}:{})},checkpoint:info.checkpoint??null,storyStep:info.storyStep??null});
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


 // Existing G13-G21 source rows. Each family has a specific meaning/form contrast.
 const nouns2={
 key:['L-P04-004','ключ','keys','ключи'],book:['L-P04-005','книга','books','книги'],
 passport:['L-P04-003','паспорт','passports','паспорта'],wallet:['L-P05-002','кошелёк','wallets','кошельки'],
 suitcase:['L-P05-001','чемодан','suitcases','чемоданы'],shirt:['L-P05-004','рубашка','shirts','рубашки'],
 ticket:['L-P01-003','билет','tickets','билеты'],bag:['L-P04-002','сумка','bags','сумки'],
 phone:['L-P04-001','телефон','phones','телефоны'],charger:['L-P05-003','зарядное устройство','chargers','зарядные устройства'],
 umbrella:['L-K04-001','зонт','umbrellas','зонты'],map:['L-T01-004','карта улиц','maps','карты улиц'],
 notebook:['L-K04-003','блокнот','notebooks','блокноты'],door:['L-K04-006','дверь','doors','двери'],
 window:['L-K04-007','окно','windows','окна'],table:['L-K04-008','стол','tables','столы'],
 chair:['L-K04-009','стул','chairs','стулья'],bed:['L-K04-010','кровать','beds','кровати'],
 towel:['L-K04-013','полотенце','towels','полотенца'],car:['L-T01-001','машина','cars','машины'],
 box:['L-Z02-001','коробка','boxes','коробки'],bus:['L-K07-002','автобус','buses','автобусы'],
 glass:['L-K05-025','стакан','glasses','стаканы'],address:['L-K01-002','адрес','addresses','адреса'],
 class:['L-U03-024','занятие','classes','занятия'],dish:['L-R01-006','блюдо','dishes','блюда'],
 city:['L-P01-002','город','cities','города'],family:['L-K03-011','семья','families','семьи'],
 country:['L-K01-001','страна','countries','страны'],child:['L-Z02-002','ребёнок','children','дети'],
 man:['L-K03-015','мужчина','men','мужчины'],woman:['L-K03-014','женщина','women','женщины'],
 flight:['L-A04-002','рейс','flights','рейсы'],meeting:['L-U03-025','встреча','meetings','встречи'],
 appointment:['L-E07-007','запись на услугу','appointments','записи'],
 breakfast:['L-K05-019','завтрак','breakfasts','завтраки'],lunch:['L-K05-020','обед','lunches','обеды'],
 dinner:['L-K05-021','ужин','dinners','ужины'],room:['L-K04-005','комната','rooms','комнаты']
 };
 const words2={
 'G14.where':['passport','wallet','suitcase','shirt','ticket','key'],
 'G14.plural':['phone','book','ticket','wallet','shirt','passport'],
 'G17.these':['phone','book','ticket','wallet','shirt','passport'],
 'G17.those':['book','ticket','wallet','shirt','passport','suitcase'],
 'G18.the':['wallet','suitcase','shirt','charger','book','phone'],
 'G19.his':['key','book','passport','wallet','suitcase','shirt'],
 'G19.her':['book','passport','wallet','suitcase','shirt','ticket'],
 'G19.our':['map','charger','suitcase','umbrella','table','car'],
 'G19.their':['map','suitcase','charger','umbrella','table','car'],
 'G21.pred':['key','book','suitcase','wallet','box','shirt'],
 'G21.attr':['wallet','suitcase','shirt','box','towel','phone'],
 'G13.which':['charger','map','bag','phone','book','room'],
 'G13.when':['breakfast','lunch','class','appointment','dinner','class']
 };
 const lexDet={his:'L-A06-006',her:'L-A06-007',our:'L-A06-009',their:'L-A06-010'};
 const scenePack=[
 [2,'CH02-E1','S-PKG-06','поиск вещей перед вылетом'],
 [2,'CH02-E2','S-AIR-02','сверка вещей у стойки'],
 [2,'CH02-E4','S-AIR-07','получение вещей после перелёта'],
 [2,'CH02-E1','S-PKG-04','переписка во время сборов'],
 [2,'CH02-E2','S-AIR-02','письменная карточка пассажира'],
 [2,'CH02-E4','S-AIR-07','сообщение после прилёта']];
 const sceneHome=[
 [9,'CH09-E2','S-HOM-01','осмотр жилья: первый предмет'],
 [9,'CH09-E2','S-HOM-02','сверка совместного инвентаря'],
 [9,'CH09-E2','S-HOM-03','новая карточка имущества'],
 [9,'CH09-E2','S-HOM-01','письменный список имущества'],
 [9,'CH09-E2','S-HOM-02','сообщение об общей вещи'],
 [9,'CH09-E2','S-HOM-03','новое сообщение управляющему']];
 const sceneShop=[
 [7,'CH07-E1','S-SHP-01','выбор товара по размеру'],
 [7,'CH07-E1','S-SHP-02','сравнение двух вариантов'],
 [7,'CH07-E2','S-SHP-03','новый товар для примерки'],
 [7,'CH07-E1','S-SHP-01','письменная карточка размера'],
 [7,'CH07-E2','S-SHP-03','сообщение о новом товаре'],
 [7,'CH07-E2','S-SHP-04','письменная сверка покупки']];
 const sceneTime=[
 [11,'CH11-E3','S-TIM-03','утренний распорядок'],
 [11,'CH11-E3','S-TIM-04','план встречи на сегодня'],
 [11,'CH11-E3','S-TIM-06','новое событие в расписании'],
 [16,'CH16-E1','S-DIG-06','письменный запрос записи'],
 [16,'CH16-E2','S-TIM-07','письменный план дня'],
 [16,'CH16-E2','S-TIM-08','новый распорядок после изменения']];
 const sceneChoice=[
 [11,'CH11-E1','S-TKT-05','выбор из двух карточек'],
 [11,'CH11-E2','S-DIG-04','уточнение нужного предмета'],
 [11,'CH11-E4','S-IND-02','новый запрос помощи'],
 [11,'CH11-E2','S-DIG-04','письменное уточнение выбора'],
 [11,'CH11-E4','S-IND-03','сообщение о выборе предмета'],
 [11,'CH11-E4','S-IND-02','новый письменный запрос']];
 function sceneFor(id,i){
  if(id==='G13.when')return sceneTime[i];
  if(id==='G13.which')return sceneChoice[i];
  if(id.startsWith('G21.'))return sceneShop[i];
  if(id==='G14.plural'||id==='G17.those'||id.startsWith('G19.'))return sceneHome[i];
  return scenePack[i];
 }
 function bindReviewed(id,ch,i,source,scene,info){
  const [floor,checkpoint,storyStep,setting]=scene;
  add(id,ch,i,source.id,source.minimumChapter,{...info,floor,checkpoint,storyStep,
   prompt:setting+'. '+info.prompt,context:checkpoint+' / '+storyStep+' / '+(ch==='S'?'разговор':'сообщение')+' / '+info.fact});
 }
 for(const [id,words] of Object.entries(words2)){
  for(let i=0;i<6;i++){
   const ch=i<3?'S':'W',source=early.items.find(x=>x.id==='GA1-'+id+'-'+ch+'-'+(i%3+1));if(!source)throw Error(id);
   const word=words[i],[key,ru,plural,pluralRu]=nouns2[word],other=word==='key'?'book':'key';
   const out=ch==='S'?'Скажи по-английски.':'Напиши по-английски.';
   let expected,prompt,lex,alternatives,wrong,fact;
   if(id.startsWith('G14.')){
    const pl=id==='G14.plural',n=pl?plural:word,b=pl?'are':'is';
    expected='Where '+b+' my '+n;
    prompt='Из поля зрения пропали твои вещи: '+(pl?pluralRu:ru)+'. Спроси о местонахождении '+(pl?'этих вещей.':'этого предмета.')+' '+out;
    lex=[['L-A03-002','where'],['L-A01-007',b],['L-P06-003','my'],[key,n]];
    alternatives=[(pl?'Where are':'Where is')+' your '+n]; // wrong owner is not a meaning-equivalent
    alternatives=[];
    wrong=['Where '+b+' my '+(pl?other+'s':other),'Where '+b+' your '+n];
    fact='missing|my|'+n;
   }else if(id.startsWith('G17.')){
    const near=id==='G17.these',d=near?'these':'those',owner=near?'my':'your',otherOwner=near?'your':'my';
    expected=d+' are '+owner+' '+plural;
    prompt='На карточке два предмета ('+pluralRu+') '+(near?'рядом с тобой; они твои.':'вдали от тебя; они принадлежат собеседнику.')+' Назови их с указанием расстояния и владельца. '+out;
    lex=[[near?'L-A02-003':'L-A02-004',d],['L-A01-007','are'],[near?'L-P06-003':'L-P06-004',owner],[key,plural]];
    alternatives=[(near?'Here':'There')+' are '+owner+' '+plural];
    wrong=[d+' are '+otherOwner+' '+plural];
    fact=d+'|'+owner+'|'+plural;
   }else if(id==='G18.the'){
    expected='the '+word;
    prompt='Вы с собеседником уже обсудили конкретный предмет ('+ru+'); на экране он один из нескольких похожих вещей и отмечен как тот самый. Назови именно ранее обсуждавшийся предмет с определённым артиклем. '+out;
    lex=[['L-A02-007','the'],[key,word]];
    alternatives=['that '+word];wrong=['the '+other];fact='previously_identified|'+word;
   }else if(id.startsWith('G19.')){
    const det=id.split('.')[1],owner={his:'мужчине, о котором вы говорите',her:'женщине, о которой вы говорите',our:'тебе и твоему другу вместе',their:'двум другим людям вместе'}[det];
    expected=det+' '+word;
    prompt='Указанный предмет ('+ru+') принадлежит '+owner+'. Назови предмет вместе с принадлежностью короткой именной группой. '+out;
    lex=[[lexDet[det],det],[key,word]];
    const pronoun={his:'him',her:'her',our:'us',their:'them'}[det];
    alternatives=['the '+word+' belongs to '+pronoun];wrong=[(det==='his'?'her':'his')+' '+word];fact=det+'|'+word;
   }else if(id.startsWith('G21.')){
    const pred=id==='G21.pred',adj=i%2?'small':'big',opposite=adj==='big'?'small':'big';
    expected=pred?'the '+word+' is '+adj:'a '+adj+' '+word;
    prompt=pred?'Вы уже выбрали товар ('+ru+'). На карточке его размер '+(adj==='big'?'большой':'маленький')+'. Сообщи размер полным утверждением о выбранном товаре. ':'Среди товаров есть один '+(adj==='big'?'большой':'маленький')+' предмет ('+ru+'). Назови его с артиклем и прилагательным перед существительным. ';
    prompt+=out;
    lex=[['L-K08-'+(adj==='big'?'013':'012'),adj],[key,word],...(pred?[['L-A02-007','the'],['L-A01-007','is']]:[['L-A02-005','a']])];
    alternatives=pred?['the '+adj+' '+word]:[];
    wrong=[pred?'the '+word+' is '+opposite:'a '+opposite+' '+word];fact=adj+'|'+word;
   }else if(id==='G13.which'){
    expected='which '+word;prompt='Перед тобой два варианта одного предмета или места ('+ru+'). Уточни, какой именно из двух имеется в виду, коротким вопросом. '+out;
    lex=[['L-A03-007','which'],[key,word]];alternatives=[];wrong=['which '+other];fact='choose_between_two|'+word;
   }else {
    expected='when is the '+word;prompt='Собеседник знает, о каком событии идёт речь ('+ru+'), но время не указано. Спроси, когда оно состоится. '+out;
    lex=[['L-A03-004','when'],['L-A01-007','is'],['L-A02-007','the'],[key,word]];
    alternatives=['what time is the '+word];wrong=['when is the '+(word==='class'?'flight':'class')];fact='time_of|'+word;
   }
   bindReviewed(id,ch,i,source,sceneFor(id,i),{expected,prompt,lex,alternatives,wrong,fact});
  }
 }
 const identityNames=['Amir','Cora','Jules','Rosa','Emil','Mina'];
 for(let i=0;i<6;i++){
  const id='G13.name',ch=i<3?'S':'W',source=early.items.find(x=>x.id==='GA1-'+id+'-'+ch+'-'+(i%3+1)),name=identityNames[i];
  bindReviewed(id,ch,i,source,scenePack[i],{expected:'My name is '+name,prompt:'На карточке персонажа имя '+name+'. Представься полным утверждением с выражением «моё имя».',lex:[['L-P06-003','my'],['L-A03-009','name'],['L-A01-007','is']],alternatives:["I'm "+name,'I am '+name],wrong:['My name is Alex'],fact:'identity|'+name});
 }
 const numberRules={
 'G16.s':['phone','book','ticket','wallet','shirt','passport'],
 'G16.es':['bus','glass','box','address','class','dish'],
 'G16.y':['city','family','country'],
 'G16.irreg':Array(6).fill('child'),
 'G16.men':Array(6).fill('man'),
 'G16.women':Array(6).fill('woman')};
 const nums=['two','three','four','five','six','seven','eight','nine'];
 const pluralScenes=[
 [11,'CH11-E3','S-TIM-05','сверка количества в карточке'],
 [11,'CH11-E1','S-TKT-05','сравнение количества в двух вариантах'],
 [11,'CH11-E4','S-IND-03','новый факт: исправление количества'],
 [11,'CH11-E3','S-TIM-05','письменный список количества'],
 [11,'CH11-E3','S-TIM-06','сообщение о количестве'],
 [11,'CH11-E4','S-IND-03','новая карточка количества']];
 for(const [id,words] of Object.entries(numberRules)){
  for(let i=0;i<words.length;i++){
   const ch=id==='G16.y'?'W':i<3?'S':'W',source=early.items.find(x=>x.id==='GA1-'+id+'-'+ch+'-'+(i%3+1));if(!source)throw Error(id);
   const word=words[i],[key,ru,plural,pluralRu]=nouns2[word],count=i+4,num=nums[count-2],numKey='L-P10-'+String(count+1).padStart(3,'0');
   const expected=num+' '+plural;
   const scene=id==='G16.s'?[[2,'CH02-E1','S-PKG-05','сверка вещей'],[2,'CH02-E1','S-PKG-05','список вещей'],[2,'CH02-E4','S-AIR-07','новый список багажа'],[2,'CH02-E1','S-PKG-05','письменный список'],[2,'CH02-E1','S-PKG-05','сообщение о количестве'],[2,'CH02-E4','S-AIR-07','новый список']][i]:pluralScenes[i];
   bindReviewed(id,ch,i,source,scene,{expected,prompt:'На карточке '+count+' единиц: '+pluralRu+'. Назови точное количество и предмет во множественном числе. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[[numKey,num],[key,word]],alternatives:[num+' '+word],wrong:[nums[(count-2+1)%nums.length]+' '+plural],fact:count+'|'+word,lexicalTarget:{key,base:word,form:plural}});
  }
 }


 // B07-01: remaining productive early A1 source families, preserving their IDs.
 // Every row specifies a fresh semantic fact, source channel, exact lexical
 // sense, and an existing episode where that fact can be independently elicited.
 const scenes11=[
 [11,'CH11-E3','S-TIM-03','сверка текущего распорядка'],
 [11,'CH11-E1','S-TKT-05','уточнение перед новой поездкой'],
 [11,'CH11-E4','S-IND-03','исправление предположения собеседника'],
 [11,'CH11-E3','S-TIM-04','письменная договорённость'],
 [11,'CH11-E2','S-DIG-04','уточнение в сообщении'],
 [11,'CH11-E4','S-IND-03','новая сверка сведений']];
 const scenes9=[
 [9,'CH09-E1','S-SOC-01','знакомство с новым человеком'],
 [9,'CH09-E1','S-SOC-02','разговор с новым знакомым'],
 [9,'CH09-E1','S-SOC-04','новая встреча'],
 [9,'CH09-E1','S-SOC-01','письменная карточка знакомства'],
 [9,'CH09-E1','S-SOC-03','сообщение знакомому'],
 [9,'CH09-E1','S-SOC-05','новая переписка']];
 const scenes10=[
 [10,'CH10-E1','S-WRK-01','знакомство на новом месте'],
 [10,'CH10-E1','S-WRK-02','разговор во время перерыва'],
 [10,'CH10-E2','S-WRK-04','новый вопрос об интересах'],
 [10,'CH10-E1','S-WRK-01','письменная анкета'],
 [10,'CH10-E2','S-WRK-04','сообщение о предпочтениях'],
 [10,'CH10-E2','S-WRK-05','новый обмен сведениями']];
 function reviewed6(id,scenes,build){
  for(let i=0;i<6;i++){
   const ch=i<3?'S':'W',source=early.items.find(x=>x.id==='GA1-'+id+'-'+ch+'-'+(i%3+1));if(!source)throw Error(id);
   bindReviewed(id,ch,i,source,scenes[i],build(i,ch));
  }
 }
 const stateNeg=[
 ['tired','L-K08-021','не устал после дороги'],
 ['busy','L-K08-015','не занят сейчас, свободен для разговора'],
 ['hungry','L-K08-022','не голоден после еды'],
 ['ill','L-M01-012','не болен по вымышленной карточке состояния'],
 ['early','L-U06-019','не прибыл раньше назначенного времени'],
 ['late','L-U06-020','не опоздал на встречу']];
 const stateAsk=[
 ['early','L-U06-019','раньше назначенного времени'],
 ['late','L-U06-020','позже назначенного времени'],
 ['first','L-C03-006','первый по порядку в очереди'],
 ['last','L-Z01-004','последний по порядку в очереди'],
 ['right','L-E03-013','прав в ответе на вопрос'],
 ['next','L-Z01-005','следующий по очереди']];
 const actorRu={I:'ты сам',He:'мужчина, о котором вы говорите',You:'собеседник'};
 const negRu={
 I:['Я не устал после дороги','Я не занят сейчас','Я не голоден после еды','Я не болен (по вымышленной карточке)','Я не пришёл раньше назначенного времени','Я не опоздал'],
 He:['Он не устал после дороги','Он не занят сейчас','Он не голоден после еды','Он не болен (по вымышленной карточке)','Он не пришёл раньше назначенного времени','Он не опоздал'],
 You:['Ты не устал после дороги','Ты не занят сейчас','Ты не голоден после еды','Ты не болен (по вымышленной карточке)','Ты не пришёл раньше назначенного времени','Ты не опоздал']};
 for(const [suffix,sub] of [['am','I'],['is','He'],['are','You']]){
  reviewed6('G10.'+suffix,scenes11,(i,ch)=>{
   const [adj,key]=stateNeg[i],v=be[sub],full=sub+' '+v+' not '+adj,contracted=sub==='I'?"I'm not "+adj:sub+' '+(v==='is'?"isn't":"aren't")+' '+adj;
   return {expected:full,accepted:[full,contracted,...(sub==='I'?[]:[short[sub]+' not '+adj])],prompt:'По карточке верен факт: «'+negRu[sub][i]+'». Передай именно отрицание с глаголом be. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[[subjects[sub],sub==='I'?'I':sub.toLowerCase()],['L-A01-007',v],['L-A02-008','not'],[key,adj]],alternatives:[sub+' not '+adj],wrong:[sub+' '+v+' '+adj],fact:sub+'|negative|'+adj};
  });
  reviewed6('G11.'+suffix,scenes11,(i,ch)=>{
   const [adj,key,ru]=stateAsk[i],v=be[sub],s=sub==='I'?'I':sub.toLowerCase(),full=v[0].toUpperCase()+v.slice(1)+' '+s+' '+adj;
   return {expected:full,prompt:'Неизвестно, относится ли к участнику ('+actorRu[sub]+') признак: «'+ru+'». Задай прямой вопрос с глаголом be, чтобы узнать именно этот факт. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[[subjects[sub],s],['L-A01-007',v],[key,adj]],alternatives:[s+' '+adj+'?'],wrong:[v+' '+(sub==='I'?'he':'I')+' '+adj],fact:sub+'|ask|'+adj};
  });
 }
 reviewed6('G04.it',scenes11,(i,ch)=>{
  const data=[['cold','L-Z01-001','today','L-K06-001','сегодня холодно'],['warm','L-Z02-004','now','L-K10-009','сейчас тепло'],['hot','L-U04-003','very','L-K11-005','очень жарко'],['warm','L-Z02-004','today','L-K06-001','сегодня тепло'],['cold','L-Z01-001','very','L-K11-005','очень холодно'],['hot','L-U04-003','now','L-K10-009','сейчас жарко']];
  const [adj,key,adv,advKey,ru]=data[i],tail=adv==='very'?adv+' '+adj:adj+' '+adv,full='It is '+tail;
  return {expected:full,accepted:[full,"It's "+tail,...(adv==='very'?[]:[adv+' it is '+adj,adv+" it's "+adj])],prompt:'На погодной карточке не о человеке, а о погоде сказано: «'+ru+'». Передай это полным английским утверждением. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[['L-A01-004','it'],['L-A01-007','is'],[key,adj],[advKey,adv]],alternatives:[tail],wrong:['It is '+(adv==='very'?'very ':'')+(adj==='hot'?'cold':'hot')+(adv==='very'?'':' '+adv)],fact:'weather|'+adj+'|'+adv};
 });

 // Stage 02 explicitly permits repeated surface for fixed forms in changed facts.
 // The short-answer targets must therefore observe a new real question and a
 // separate truth card, rather than substituting an invented longer answer.
 const shortQuestionFacts=[
 ['early','L-U06-019','Встреча в 10:00; прибытие в 09:50.','Встреча в 10:00; прибытие в 10:10.'],
 ['late','L-U06-020','Поездка назначена на 14:00; прибытие в 14:20.','Поездка назначена на 14:00; прибытие в 13:55.'],
 ['first','L-C03-006','В списке очереди отмечено место 1.','В списке очереди отмечено место 4.'],
 ['last','L-Z01-004','Очередь из 5 человек; отмечено место 5.','Очередь из 5 человек; отмечено место 2.'],
 ['right','L-E03-013','Сверка: назван номер 23, в документе 23.','Сверка: назван номер 23, в документе 32.'],
 ['next','L-Z01-005','Сейчас обслуживают талон 16; талон участника 17.','Сейчас обслуживают талон 16; талон участника 19.']
 ];
 const shortGroups=[
 ['G11.yes',true,['I','I','I','I','I','I']],
 ['G12.noam',false,['I','I','I','I','I','I']],
 ['G11.yesis',true,['He','She','It','He','She','It']],
 ['G12.nois',false,['He','She','It','He','She','It']],
 ['G12.noare',false,['You','You','You','You','You','You']],
 ['G11.yesare',true,['We','They','We','They','We','They']],
 ['G12.nothey',false,['They','We','They','We','They','We']]
 ];
 const shortSubjectKey=sub=>sub==='It'?'L-A01-003':subjects[sub];
 const shortBe=sub=>sub==='It'?'is':be[sub];
 const questionSubject=sub=>sub==='I'||sub==='We'?'You':sub==='You'?'I':sub;
 const answerRole={
 I:'Карточка относится только к тебе.',
 You:'Карточка относится к собеседнику, который задаёт вопрос о себе.',
 He:'Карточка относится к конкретному мужчине, о котором вы говорите.',
 She:'Карточка относится к конкретной женщине, о которой вы говорите.',
 It:'Карточка относится к уже обсуждаемой комнате.',
 We:'Карточка относится к вам с другом вместе; собеседник обращается к вашей группе.',
 They:'Карточка относится к двум другим участникам вместе.'
 };
 for(const [id,positive,subs] of shortGroups){
  reviewed6(id,scenes11,(i,ch)=>{
   const sub=subs[i],qsub=questionSubject(sub),sv=shortBe(sub),qv=shortBe(qsub),qPron=qsub==='I'?'I':qsub.toLowerCase(),aPron=sub==='I'?'I':sub.toLowerCase();
   let [adj,adjKey,yesFact,noFact]=shortQuestionFacts[i];
   // Inanimate referents take an objectively observable property, not a human state.
   if(sub==='It') [adj,adjKey,yesFact,noFact]=i<3?['clean','L-H01-010','В комнате нет грязи, стол и пол вымыты.','На полу и столе видна грязь.']:['noisy','L-H01-012','В комнате слышен громкий шум улицы.','В комнате тихо, шум не слышен.'];
   // A group cannot be first in an individual queue: the card describes one
   // shared group ticket, so the truth applies to both participants.
   const question=qv[0].toUpperCase()+qv.slice(1)+' '+qPron+' '+adj+'?';
   const answer=positive?'Yes, '+aPron+' '+sv:'No, '+aPron+' '+sv+' not';
   const negative=sub==='I'?"No, I'm not":'No, '+aPron+' '+(sv==='is'?"isn't":"aren't");
   const contractedSub=sub==='It'?"It's":short[sub];
   const accepted=positive?[answer]:[answer,negative,'No, '+contractedSub+' not'];
   const alternatives=[positive?'Yes':'No',aPron+' '+sv+' '+(positive?'':'not ')+adj];
   // "yes/no" alone conveys polarity, but not the target short be construction.
   const factCard=positive?yesFact:noFact;
   return {expected:answer,accepted:[...new Set(accepted)],prompt:answerRole[sub]+' '+factCard+' Прочитай вопрос собеседника и дай короткий ответ по факту со связкой, а не одним словом. '+(ch==='S'?'Произнеси ответ.':'Напиши ответ.'),
    stimulus:question,readingLex:[[shortSubjectKey(qsub),qPron],['L-A01-007',qv],[adjKey,adj]],
    lex:[[positive?'L-P08-005':'L-P08-006',positive?'yes':'no'],[shortSubjectKey(sub),aPron],['L-A01-007',sv],...(!positive?[['L-A02-008','not']]:[])],
    alternatives,wrong:[positive?negative:'Yes, '+aPron+' '+sv],
    fact:sub+'|'+adj+'|'+(positive?'true':'false')+'|'+factCard, fixedShortAnswer:true,stimulusFact:{question,card:factCard,subject:sub,property:adj,truth:positive}};
  });
 }

 const whatRows=[
 ['your','L-P06-004','address','L-K01-002','адрес собеседника'],
 ['your','L-P06-004','phone number','L-K01-003','номер телефона собеседника'],
 ['your','L-P06-004','room number','L-H01-005','номер комнаты собеседника'],
 ['the','L-A02-007','price','L-K06-018','цена выбранного товара'],
 ['your','L-P06-004','job','L-K09-002','профессия собеседника'],
 ['the','L-A02-007','number','L-T01-005','номер уже обсуждаемой заявки']];
 reviewed6('G13.what',scenes11,(i,ch)=>{
  const [det,dk,n,key,ru]=whatRows[i],full='What is '+det+' '+n;
  return {expected:full,accepted:[full,"What's "+det+' '+n],prompt:'Тебе неизвестен '+ru+'. Спроси именно значение указанного поля, а не место или время. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[['L-A03-001','what'],['L-A01-007','is'],[dk,det],[key,n]],alternatives:[det+' '+n+'?'],wrong:['What is '+det+' '+(n==='address'?'name':'address')],fact:'ask_field|'+det+'|'+n};
 });
 const locNouns={
 ...nouns2,
 wallet:['L-P05-002','кошелька'],bag:['L-P04-002','сумки'],suitcase:['L-P05-001','чемодана'],
 box:['L-Z02-001','коробки'],drawer:['L-K13-015','выдвижного ящика'],room:['L-K04-005','комнаты'],
 table:['L-K04-008','стола'],chair:['L-K04-009','стула'],bed:['L-K04-010','кровати'],
 notebook:['L-K04-003','блокнота'],book:['L-P04-005','книги'],shirt:['L-P05-004','рубашки'],
 fridge:['L-K12-044','холодильника'],sofa:['L-K12-042','дивана'],shelf:['L-K13-014','полки']};
 const placeScenes=[
 [15,'CH15-E1','S-HOM-04','осмотр имущества в жилье'],
 [15,'CH15-E1','S-HOM-05','сверка вещей перед выбором жилья'],
 [15,'CH15-E1','S-HOM-06','новое уточнение расположения'],
 [15,'CH15-E1','S-HOM-04','письменная карточка предметов'],
 [15,'CH15-E1','S-HOM-06','сообщение об имуществе'],
 [15,'CH15-E1','S-HOM-07','новое уточнение при ремонте']];
 const locRows={
 'G15.in':['box','drawer','room','fridge','wallet','shelf'],
 'G15.on':['table','chair','bed','notebook','book','sofa'],
 'G15.under':['table','chair','bed','box','notebook','sofa']};
 // A shelf is a surface, not a container; use suitcase instead of shelf for in.
 locRows['G15.in'][5]='car';
 locNouns.car=['L-T01-001','машины'];
 const locKeys={in:'L-A06-001',on:'L-A06-002',under:'L-A06-004'};
 const locRu={in:'внутри',on:'на верхней поверхности',under:'под'};
 for(const [id,words] of Object.entries(locRows)){
  const pre=id.split('.')[1];
  reviewed6(id,placeScenes,(i,ch)=>{
   const word=words[i],[key,ru]=locNouns[word],full=pre+' my '+word;
   return {expected:full,prompt:'Небольшой предмет находится '+locRu[pre]+' '+ru+', который принадлежит тебе. Назови место короткой фразой с предлогом и указанием своего предмета. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[[locKeys[pre],pre],['L-P06-003','my'],[key,word]],alternatives:[],wrong:[(pre==='in'?'under':'in')+' my '+word],fact:'object_location|'+pre+'|my|'+word};
  });
 }
 const atRows=[['airport','L-A04-001','аэропорта'],['station','L-K07-001','вокзала'],['hotel','L-K07-014','гостиницы'],['office','L-K09-003','офиса'],['school','L-U03-004','школы'],['bank','L-K07-011','банка']];
 reviewed6('G15.at',scenes11,(i,ch)=>{
  const [word,key,ru]=atRows[i],full='at the '+word;
  return {expected:full,prompt:'На карте отмечена конкретная точка у '+ru+'. Укажи местонахождение в этой точке (не внутри конкретного предмета) короткой фразой. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[['L-A06-003','at'],['L-A02-007','the'],[key,word]],alternatives:[],wrong:['under the '+word],fact:'at_named_point|'+word};
 });
 const clauseRows=[['phone','in','drawer'],['passport','in','box'],['key','on','table'],['book','under','chair'],['wallet','in','suitcase'],['shirt','on','bed']];
 reviewed6('G15.clause',placeScenes,(i,ch)=>{
  const [obj,pre,container]=clauseRows[i],[ok,oru]=nouns2[obj],[ck,cru]=locNouns[container],full='My '+obj+' is '+pre+' my '+container;
  return {expected:full,prompt:'На карточке твой предмет: '+oru+'. Он находится '+locRu[pre]+' '+cru+', который тоже принадлежит тебе. Сообщи полный факт о расположении вещи. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[['L-P06-003','my'],[ok,obj],['L-A01-007','is'],[locKeys[pre],pre],[ck,container]],extraGrammar:pre==='in'?[]:['G15.'+pre],alternatives:['my '+obj+' '+pre+' my '+container],wrong:['my '+obj+' is '+(pre==='in'?'under':'in')+' my '+container],fact:obj+'|'+pre+'|'+container};
 });
 const partsOf=[
 ['kitchen','L-K04-014','кухня','квартира'],['bathroom','L-K04-011','ванная комната','дом'],
 ['wall','L-K12-039','стена','комната'],['floor','L-K04-015','этаж','гостиница'],
 ['seat','L-A04-005','сиденье','машина'],['table','L-K04-008','стол','комната']];
 reviewed6('G19.its',placeScenes,(i,ch)=>{
  const [word,key,ru,owner]=partsOf[i],full='its '+word;
  return {expected:full,prompt:'Речь о неодушевлённом объекте («'+owner+'»); на карточке выделена принадлежащая ему часть или предмет: '+ru+'. Назови эту часть с притяжательным определителем неодушевлённого владельца. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[['L-A06-008','its'],[key,word]],alternatives:[],wrong:['his '+word],fact:'nonhuman_owner|'+owner+'|'+word};
 });
 const ownedNames=['Iris','Hugo','Vera','Omar','Rita','Pavel'];
 reviewed6('G20.s',scenes9,(i,ch)=>{
  const word=['key','book','passport','wallet','suitcase','shirt'][i],[key,ru]=nouns2[word],name=ownedNames[i],full=name+"'s "+word;
  return {expected:full,prompt:'На карточке владелец '+name+', его предмет: '+ru+'. Назови предмет вместе с именем владельца в притяжательной конструкции. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[[key,word]],alternatives:['the '+word+' belongs to '+name],wrong:[(name==='Iris'?'Hugo':'Iris')+"'s "+word],fact:'named_owner|'+name+'|'+word};
 });
 const originCities=['Paris','London','Berlin','Rome','Dublin','Oslo'];
 reviewed6('G03.origin',scenes9,(i,ch)=>{
  const city=originCities[i],full="I'm from "+city;
  return {expected:full,accepted:[full,'I am from '+city],prompt:'На карточке героя указан родной город '+city+'. Представься и сообщи, откуда ты родом (не где живёшь сейчас). '+(ch==='S'?'Скажи.':'Напиши.'),lex:[['L-P06-001','I'],['L-A01-007','am'],['L-A03-008','from']],alternatives:[],wrong:["I'm from "+originCities[(i+1)%6]],fact:'origin|'+city};
 });
 reviewed6('G04.itref',scenes9,(i,ch)=>{
  const word=['book','passport','wallet','suitcase','shirt','ticket'][i],[key,ru]=nouns2[word],full='It is my '+word;
  return {expected:full,accepted:[full,"It's my "+word],prompt:'Собеседник показывает уже упомянутую вещь: '+ru+'. Она принадлежит тебе. Обозначь именно этот известный предмет через личное местоимение it и сообщи принадлежность. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[['L-A01-003','it'],['L-A01-007','is'],['L-P06-003','my'],[key,word]],alternatives:['this is my '+word,'that is my '+word],wrong:['it is your '+word],fact:'known_referent|my|'+word};
 });
 const shortRows=[
 ['tired','L-K08-021','устали после дороги'],['busy','L-K08-015','заняты делами'],
 ['hungry','L-K08-022','голодны после дороги'],['early','L-U06-019','пришли раньше назначенного времени'],
 ['late','L-U06-020','опоздали на встречу'],['ill','L-M01-012','болеют по условной карточке']];
 reviewed6('G05.short',scenes11,(i,ch)=>{
  const sub=i%2?'They':'We',[adj,key,ru]=shortRows[i],full=short[sub]+' '+adj;
  return {expected:full,prompt:'На карточке '+(sub==='We'?'ты и друг':'двое других людей')+': '+ru+'. Сообщи факт о всей группе, используя сокращение подлежащего со связкой. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[[subjects[sub],sub.toLowerCase()],['L-A01-007','are'],[key,adj]],alternatives:[sub+' are '+adj],wrong:[short[sub==='We'?'They':'We']+' '+adj],fact:sub+'|'+adj};
 });
 const oneShort=[['He','tired','L-K08-021','мужчина устал после дороги'],['She','busy','L-K08-015','женщина занята делами'],['It','clean','L-H01-010','уже обсуждаемая комната чистая'],['He','early','L-U06-019','мужчина пришёл раньше времени'],['She','hungry','L-K08-022','женщина голодна после дороги'],['It','noisy','L-H01-012','уже обсуждаемая комната шумная']];
 reviewed6('G04.short',scenes11,(i,ch)=>{
  const [sub,adj,key,ru]=oneShort[i],form=sub==='It'?"It's":short[sub],sk=sub==='It'?'L-A01-003':subjects[sub];
  return {expected:form+' '+adj,prompt:'На карточке верен факт: '+ru+'. Сообщи о человеке или уже известном объекте с сокращением подлежащего и связки is. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[[sk,sub.toLowerCase()],['L-A01-007','is'],[key,adj]],alternatives:[sub+' is '+adj],wrong:[form+' not '+adj],fact:sub+'|'+adj};
 });
 const whoRows=[['teacher','L-K01-007','преподаватель'],['driver','L-K09-004','водитель'],['friend','L-K01-004','друг'],['mother','L-K03-001','мать'],['brother','L-K03-005','брат'],['sister','L-K03-004','сестра']];
 reviewed6('G13.who',scenes9,(i,ch)=>{
  const [word,key,ru]=whoRows[i],full='Who is your '+word;
  return {expected:full,accepted:[full,"Who's your "+word],prompt:'На карточке несколько людей. Спроси, кто из них '+ru+' твоего собеседника. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[['L-A03-003','who'],['L-A01-007','is'],['L-P06-004','your'],[key,word]],alternatives:[],wrong:['Who is your '+whoRows[(i+1)%6][0]],fact:'ask_identity|your|'+word};
 });
 const preferenceRows={
 'G18.zero':[['water','L-K05-001','вода'],['milk','L-K05-004','молоко'],['bread','L-K05-006','хлеб'],['rice','L-K05-007','рис'],['fish','L-K05-011','рыба как пища'],['meat','L-K05-010','мясо']],
 'G18.zeroplural':[['oranges','L-R01-009','апельсины'],['eggs','L-K05-008','яйца'],['books','L-P04-005','книги'],['umbrellas','L-K04-001','зонты'],['keys','L-P04-004','ключи'],['maps','L-T01-004','карты города']]};
 for(const [id,rows] of Object.entries(preferenceRows)){
  reviewed6(id,scenes10,(i,ch)=>{
   const [word,key,ru]=rows[i],full='I like '+word;
   return {expected:full,prompt:'Ты рассказываешь об общем предпочтении, а не о конкретной порции или вещи: тебе нравится категория «'+ru+'». Сообщи это на английском. '+(ch==='S'?'Скажи.':'Напиши.'),lex:[['L-P06-001','I'],['L-K02-010','like'],[key,word]],extraGrammar:['G22.base'],alternatives:[],wrong:["I don't like "+word],fact:'general_preference|'+word};
  });
 }


 // The last 18 existing G03-G21 source rows: time/destination and receptive possession.
 const routePlans=[
 ['six','L-P10-007','18:00','после работы'],['seven','L-P10-008','19:00','после встречи'],['eight','L-P10-009','20:00','после занятия'],
 ['nine','L-P10-010','09:00','после утреннего дела'],['ten','L-P10-011','10:00','после встречи'],['five','L-P10-006','17:00','после работы'],
 ['four','L-P10-005','16:00','после смены'],['six','L-P10-007','06:00','после ночной смены'],['eight','L-P10-009','08:00','после утреннего занятия'],
 ['two','L-P10-003','14:00','после покупки'],['three','L-P10-004','15:00','после посещения офиса'],['five','L-P10-006','05:00','после ночной смены']];
 for(const [j,ch] of ['S','W','I-oral','I-text'].entries()){
  for(let i=0;i<3;i++){
   const id='G18.places',source=early.items.find(x=>x.id==='GA1-'+id+'-'+ch+'-'+(i+1)),[hour,hk,time,occasion]=routePlans[3*j+i];
   const exchange=ch.startsWith('I-'),q='Where do you go at '+hour+'?',full='I go home at '+hour;
   const qlex=[['L-A03-002','where'],['L-A08-001','do'],['L-P06-002','you'],['L-K02-002','go'],['L-C03-003','at'],[hk,hour]];
   const checkpoint=ch==='I-text'?'CH11-E2':'CH11-E3',storyStep=ch==='I-text'?'S-DIG-04':'S-TIM-03';
   add(id,ch,i,source.id,source.minimumChapter,{floor:11,checkpoint,storyStep,
    prompt:'В карточке твоего распорядка: '+time+', '+occasion+', возвращение домой. '+(exchange?'Собеседник сверяет твой маршрут. Ответь на его вопрос полным английским сообщением о месте и времени; сообщение обновит запись маршрута.':(ch==='S'?'Сообщи':'Запиши')+' полный факт о том, куда и во сколько обычно направляешься в указанный день.'),
    context:checkpoint+' / '+source.context+' / '+time+' / '+occasion,fact:'habitual_destination|home|'+time+'|'+occasion,expected:full,
    lex:[['L-P06-001','I'],['L-K02-002','go'],['L-C04-004','home'],['L-C03-003','at'],[hk,hour]],extraGrammar:['G22.base','G42.at'],
    ...(ch==='I-text'?{stimulus:q,readingLex:qlex}:ch==='I-oral'?{audio:q,listeningLex:qlex}:{}),
    ...(exchange?{exchange:{question:q,destination:'home',time:hour,committedFact:'home|'+hour}}:{}),
    alternatives:['I go to home at '+hour,'home at '+hour],wrong:['I go to work at '+hour,'I go home at '+(hour==='six'?'seven':'six')]});
  }
 }
 const haveRows=[
 ['I','bag','L-P04-002','сумка','говорящий','женщина','паспорт'],
 ['She','key','L-P04-004','ключ','женщина','мужчина','билет'],
 ['We','ticket','L-P01-003','билет','группа говорящего','другая группа','телефон'],
 ['He','book','L-P04-005','книга','мужчина','женщина','сумка'],
 ['They','phone','L-P04-001','телефон','другая группа','группа говорящего','ключ'],
 ['I','passport','L-P04-003','паспорт','говорящий','женщина','книга']];
 const got={I:"I've got",She:"She's got",We:"We've got",He:"He's got",They:"They've got"};
 for(let i=0;i<6;i++){
  const id='G08.havegot',ch=i<3?'R':'L',source=early.items.find(x=>x.id==='GA1-'+id+'-'+ch+'-'+(i%3+1)),[sub,word,key,ru,owner,other,wrongItem]=haveRows[i];
  const full=got[sub]+' a '+word+'.',correct=owner+' — есть '+ru,options=[correct,other+' — есть '+ru,owner+' — есть '+wrongItem,owner+' — просит '+ru];
  const shift=i%4,choices=options.map((_,j)=>({id:'c'+j,label:options[(j+shift)%4]})),choiceId=choices.find(o=>o.label===correct).id;
  add(id,ch,i,source.id,source.minimumChapter,{floor:11,checkpoint:'CH11-E2',storyStep:'S-DIG-03',
   prompt:'Новая сверка наличия вещей. '+(ch==='R'?'Прочитай сообщение.':'Прослушай сообщение без расшифровки.')+' Выбери запись, точно передающую владельца, предмет и значение наличия.',
   context:'CH11-E2 / '+source.context+' / '+sub+' / '+word,fact:'possesses|'+sub+'|'+word,expected:choiceId,
   lex:[['L-U05-024',got[sub].toLowerCase()=== "i've got"?"I've got":got[sub].toLowerCase()],['L-A02-005','a'],[key,word],[subjects[sub],sub==='I'?'I':sub.toLowerCase()]],
   ...(ch==='R'?{stimulus:full}:{audio:full}),recognition:true,choices,choiceId,alternatives:[],wrong:choices.filter(o=>o.id!==choiceId).map(o=>o.id)});
 }


 // Remaining original foundation rows. The three chapter-zero groups already
 // accepted in CH00 remain there. No new IDs, goal, or required story screens.
 if(foundation){
  const ruObject={phone:'телефон',bag:'сумка',passport:'паспорт',key:'ключ',book:'книга',suitcase:'чемодан',wallet:'кошелёк',charger:'зарядное устройство',shirt:'рубашка',toothbrush:'зубная щётка',ticket:'билет'};
  const recognition=new Set(['F05.digits','F05.teens','F06.tens','F07.letter-names','G01.subject']);
  const numberTargets=new Set(['F05.say','F06.compound','F06.hundred','F07.hundreds','F07.thousand','F07.phone']);
  const formulaTargets=new Set(['F01.hello','F01.bye','F01.thanks','F02.yesno','F02.repair','F06.hundred']);
  const namesForRoles=['Ирина','Лев','Марта','Олег','Вера','Роман'];
  const numWord=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
  const choose=(options,correct,source)=>{const a=options.map((label,j)=>({id:source+':option:'+j,label}));const o=a.find(x=>x.label===correct);if(!o)throw Error('wrong choice '+source);return {choices:a,choiceId:o.id};};
  const getLex=(binding,ch)=>binding.filter(x=>x.key).map(x=>{
   const l=L.get(x.key),form=l?.forms.find(f=>norm(f)===norm(x.form));if(!form||!l.channels.includes(ch))throw Error('foundation surface '+x.key+' '+x.form+' '+ch);return [x.key,form];
  });
  const wordKey=(w,ch)=>{const l=map.lexical.find(x=>x.forms.length===1&&x.forms[0]===w&&x.key.startsWith('L-P1')&&x.channels.includes(ch));if(!l)throw Error('number '+w);return [l.key,w];};
  for(const s of foundation.cases){
   if(s.referenceTask)continue;
   const id=s.targetId,ch=s.channel,i=Number(s.id.at(-1))-1,inter=ch.startsWith('I-'),out=ch==='I-oral'?'S':ch==='I-text'?'W':ch,rec=recognition.has(id),t=s.taskContract;
   const groupIndex=foundation.cases.filter(x=>x.targetId===id).findIndex(x=>x.id===s.id);
   let lex=[],readingLex=[],listeningLex=[],expected=s.hiddenAnswer,accepted=[expected],alternatives=[],wrong=[],prompt=s.role,stimulus,audio,card,choices,choiceId,exchange,generatedFact,repairIntent=false;
   let fixedFormula=formulaTargets.has(id),fact=s.context+'|'+s.role;
   if(rec){
    const optionLabels=s.options;
    if(id==='G01.subject'){
     const pair=[namesForRoles[groupIndex],namesForRoles[(groupIndex+1)%6]],label=s.hiddenAnswer==='speaker'?pair[0]:pair[1];
     card={speaker:pair[0],listener:pair[1]};prompt='На карточке '+pair[0]+' говорит с '+pair[1]+'. Выбери, кого обозначает '+(ch==='L'?'услышанное':'прочитанное')+' местоимение.';
     ({choices,choiceId}=choose(pair,label,s.id));fact='pronoun|'+s.stimulus+'|'+pair.join('|');
    }else{
     ({choices,choiceId}=choose(optionLabels,s.hiddenAnswer,s.id));
     fact='recognize|'+s.context+'|'+s.stimulus+'|'+s.hiddenAnswer;
    }
    const input=s.stimulus;expected=choiceId;accepted=[choiceId];wrong=choices.filter(x=>x.id!==choiceId).map(x=>x.id);
    if(ch==='R')stimulus=input;else audio=input;
    lex=getLex(s.lexicalBindings,ch);generatedFact={source:s.stimulus,correct:s.hiddenAnswer};
   }else if(numberTargets.has(id)){
    let value=s.stimulus;let words=s.hiddenAnswer.split(' / ');
    if(id==='F07.thousand'&&value==='3000'){value='7000';words=['seven thousand'];}
    if(id==='F06.hundred'){expected='one hundred';accepted=['one hundred','a hundred'];wrong=['two hundred','one thousand'];lex=[['L-P10-002','one'],['L-P13-001','hundred']];}
    else{
     // A compound's spelling is a written observation; standard hyphens are
     // required in writing, while spoken transcript segmentation is neutral.
     expected=words[0].replace(/(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety) (one|two|three|four|five|six|seven|eight|nine)\b/g,'$1-$2');
     accepted=[expected,...(out==='S'&&expected!==words[0]?[words[0]]:[])];
     lex=id==='F07.thousand'&&s.stimulus==='3000'?[['L-P10-008','seven'],['L-P13-002','thousand']]:getLex(s.lexicalBindings,out);
     if(id==='F07.hundreds')accepted.push(...accepted.map(x=>x.replace(' hundred ',' hundred and ')));
     const n=Number(value);
     if(id==='F07.phone'){
      const d=String(value).split('').map(Number);wrong=[numWord[(d[0]+1)%10]+' '+numWord[d[1]]+' '+numWord[d[2]]];
      if(out==='S'&&d.includes(0))accepted.push(expected.replace(/\bzero\b/g,'oh'));
     }else wrong=[n===100?'two hundred':'one hundred'];
    }
    if(id==='F07.hundred')throw Error('unknown foundation target');
    if(id==='F06.compound'&&out==='W')alternatives=[words[0]];
    if(id==='F07.hundreds'&&out==='W'&&expected.includes('-'))alternatives=[words[0],words[0].replace(' hundred ',' hundred and ')];
    card={digits:value,referent:s.context};prompt=s.role;fact='numeric|'+s.context+'|'+value;generatedFact={value,rule:id};
   }else if(id==='F07.letters'){
    card={name:s.stimulus,referent:s.context};expected=s.hiddenAnswer;accepted=[expected,expected.replaceAll('-',' ')];wrong=[expected.split('-').reverse().join('-')];fact='spelling|'+s.stimulus;generatedFact={name:s.stimulus,rule:'ordered_letter_names'};
   }else if(id==='G02.my'||id==='G02.your'){
    let word=s.stimulus.imageConcept;
    // Replace two source teaching models in their original IDs. Both roles
    // require a new owned object, not a familiar phrase repeated from teaching.
    if(id==='G02.my'&&word==='phone')word='charger';
    if(id==='G02.your'&&word==='bag')word='book';
    if(id==='G02.your'&&word==='passport')word='wallet';
    const own=id==='G02.my'?'my':'your',other=own==='my'?'your':'my',key=map.lexical.find(x=>x.forms[0]===word&&x.key.startsWith('L-P')).key;
    card={object:ruObject[word],owner:own==='my'?'герой':'собеседник'};prompt='В карточке предмет «'+ruObject[word]+'» принадлежит '+(own==='my'?'тебе':'собеседнику')+'. Назови принадлежность и предмет.';
    expected=own+' '+word;accepted=[expected];alternatives=[word];wrong=[other+' '+word];lex=[[own==='my'?'L-P06-003':'L-P06-004',own],[key,word]];fact='ownership|'+own+'|'+word;
   }else if(id==='F01.intro'){
    expected=s.hiddenAnswer;accepted=[expected];alternatives=[expected.replace("I'm","My name is"),expected.replace("I'm","I am")];wrong=["I'm Alex"];
    const name=expected.slice(4);card={name};prompt='В карточке твоего персонажа имя '+name+'. Представься '+(out==='S'?'голосом':'письменно')+'.';
    lex=getLex(s.lexicalBindings.slice(0,1),out);fact='introduce|'+name;
   }else if(id==='F02.please'){
    const word=s.hiddenAnswer.split(',')[0];expected=word+', please';accepted=[expected,'please, '+word,word+' please','please '+word];alternatives=[word];wrong=[(word==='key'?'book':'key')+', please'];lex=getLex(s.lexicalBindings.slice(0,2),out);
    card={desiredObject:ruObject[word]};prompt='Тебе нужен предмет: '+ruObject[word]+'. Попроси его короткой вежливой фразой.';fact='courtesy_request|'+word+'|'+s.context;
   }else if(id==='F02.yesno'){
    const yes=s.hiddenAnswer==='Yes',word=s.stimulus.replace(/[?]/g,'').toLowerCase();
    card={objects:yes?[ruObject[word]]:['другой предмет']};prompt=inter?'Посмотри на карточку, затем ответь на вопрос собеседника.':'В карточке '+(yes?'есть ':'нет ')+ruObject[word]+'. Дай краткое подтверждение или отрицание по этому факту.';
    expected=yes?'Yes':'No';accepted=[expected];wrong=[yes?'No':'Yes'];lex=getLex(s.lexicalBindings.filter(x=>x.form==='yes'||x.form==='no'),out);fact='presence|'+word+'|'+yes+'|'+s.context;
   }else if(id==='F01.hello'){
    expected='Hello';accepted=['Hello','Hi'];wrong=['Bye','No'];lex=getLex(s.lexicalBindings,out);
    card={person:s.context,contact:'начало новой встречи'};fact='new_contact|'+s.context;
   }else if(id==='F01.bye'){
    expected='Bye';accepted=['Bye'];alternatives=['Goodbye','See you'];wrong=['Hello','Hi'];lex=getLex(s.lexicalBindings,out);card={person:s.context,contact:'завершение встречи'};fact='end_contact|'+s.context;
   }else if(id==='F01.thanks'){
    expected='Thank you';accepted=['Thank you'];alternatives=['Thanks'];wrong=['Bye','No'];lex=getLex(s.lexicalBindings.slice(0,1),out);card={event:s.context,action:s.role};fact='gratitude|'+s.context+'|'+s.role;
   }else if(id==='F02.repair'){
    expected='Sorry?';accepted=['Sorry?'];alternatives=['Pardon?','Could you repeat?'];wrong=['Yes','No'];lex=getLex(s.lexicalBindings.slice(0,1),out);repairIntent=true;card={event:s.context,unresolvedField:i===0?'название предмета':i===1?'слово в сообщении':'короткий ответ'};fact='repair|'+s.context+'|'+i;
   }else throw Error('unreviewed foundation target '+id);
   if(inter){
    const inp=t?.input,script=id==='F01.intro'?'Hello!':inp?.script;if(!script)throw Error('missing actual turn '+s.id);
    if(t)for(const d of t.dependencyBindings??[]){
     if(d.channels.includes('R'))readingLex.push(...getLex([d],'R'));
     if(d.channels.includes('L'))listeningLex.push(...getLex([d],'L'));
    }else if(id==='F01.intro'){
     if(ch==='I-oral')listeningLex=[['L-P08-001','hello']];else readingLex=[['L-P08-001','hello']];
    }
    if(id==='F02.repair'){
     // The original masked stimulus stays opaque. The clear input is released
     // only after an observed, verified request, never used as initial audio.
     if(ch==='I-oral')audio='[masked_word]';else stimulus='[неразборчивое слово]';
     exchange={question:'masked',committedFact:'repair|'+script,repair:true,followup:script};
    }else{
     if(ch==='I-oral')audio=script;else stimulus=script;
     exchange={question:script,committedFact:fact};
    }
   }
   const floor=Math.max(s.minimumChapter,...[...lex,...readingLex,...listeningLex].map(([key])=>L.get(key).chapter));
   const context=s.context+' / '+(rec?'наблюдение':inter?'реальный обмен':'самостоятельный ответ')+' / '+(i+1);
   add(id,ch,i,s.id,s.minimumChapter,{floor,prompt,context,fact,expected,accepted,alternatives,wrong,lex,readingLex,listeningLex,stimulus,audio,card,recognition:rec,choices,choiceId,exchange,fixedFormula,generatedFact,repairIntent,sourceReview:'foundation_original_contract'});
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
 for(const [bi,sourceBank] of [later,...upperBanks].entries())for(const [id,rows] of Object.entries(sourceBank.targets))for(const [j,row] of rows.entries())if(row.referenceDecision){const d=row.referenceDecision,ch=M.get(id).channels[Math.floor(j/3)],sourceId='G07-B'+(bi+1)+'-'+id+'-'+ch+'-'+(j%3+1);if(d.sourceId!==sourceId||d.channel!==ch)throw Error('source identity '+sourceId);add(id,ch,j,sourceId,d.sourceMinimum,d.info);}
 const groups=new Map();
 for(const t of tasks){const k=t.target.id+'|'+t.target.modality;const a=groups.get(k)??[];a.push(t);groups.set(k,a);}
 for(const a of groups.values()){
  const first=a.filter(t=>t.phase==='independent'),last=a.find(t=>t.phase==='review');
  if(first.length!==2||!last)throw Error('invalid lifecycle');last.chapter=Math.max(last.chapter,...first.map(t=>t.chapter));last.band=map.chapters[last.chapter].band;
 }
 for(const t of tasks)t.checkpoint=t.checkpoint??route.chapters[t.chapter].episodes.at(-1).id;
 const entries=new Map(tasks.map(t=>[t.id,t]));if(entries.size!==tasks.length)throw Error('duplicate task');
 function view(id){const t=entries.get(id);return t?{id,visible:structuredClone(t.visible),channels:t.channels,...(t.delivery.stimulusId?{stimulusId:t.delivery.stimulusId}:{}),audioRequired:!!t.delivery.audioScript,...(t.delivery.fragmentIds?{fragmentIds:t.delivery.fragmentIds}:{})}:null;}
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
  const inputReady=(!t.delivery.requireReading||input.stimulusDisplayed===true&&input.stimulusId===t.delivery.stimulusId)&&(!t.delivery.audioScript||input.audioPlayed===true&&input.stimulusId===t.delivery.stimulusId&&input.transcriptDisplayed!==true&&input.responseAfterAudio===true);
  const fragmentReady=!t.delivery.fragmentIds||JSON.stringify(input.fragmentIds)===JSON.stringify(t.delivery.fragmentIds)&&input.fragmentsObserved===true;
  const exchangeReady=!k.exchange||input.actualExchange===true&&input.responseTo===t.delivery.responseTo&&input.firstCommitted===true&&input.consequenceId===t.delivery.consequenceId&&(!k.exchange.repair||input.maskedInput===true&&input.repairInitiated===true&&input.followupAfterRepair===true&&input.followupStimulusId===id+':followup');
  if(!input.technicalFailure&&inputReady&&fragmentReady&&exchangeReady){
   if(k.recognition&&input.firstCommitted===true&&input.actualAction===true&&t.visible.choices.some(o=>o.id===input.selected)){semantic=input.selected===k.choiceId?'correct':'incorrect';targetForm=semantic;}
   if((ch==='W'||ch==='I-text')&&input.actualTyping===true)answer=norm(input.text);
   if((ch==='S'||ch==='I-oral')&&input.recordedSpeech===true&&input.calibratedVerifier===true&&typeof input.recordingId==='string'&&input.recordingId&&input.verifierRecordingId===input.recordingId&&input.verifierTaskId===id&&input.verified===true)answer=norm(input.transcript);
   if(answer){
    if(k.accepted.some(x=>norm(x)===answer)){if(!k.repairIntent||((ch==='S'||ch==='I-oral')?input.repairIntentVerified===true:/\?\s*$/.test(input.text))){semantic='correct';targetForm='correct';}}
    else if(k.meaningAlternatives.some(x=>norm(x)===answer)){semantic='correct';targetForm='incorrect';}
    else if(k.wrong.some(x=>norm(x)===answer)){semantic='incorrect';targetForm='incorrect';}
    else if(input.semanticReviewVerified===true&&input.semanticReviewTaskId===id&&['correct','incorrect'].includes(input.semantic)){semantic=input.semantic;targetForm='incorrect';}
   }
  }
  return {type:'evidence',schemaVersion:1,id:identity.id,attemptId:identity.attemptId,at:identity.at,itemId:id,contextKey:t.contextKey,factKey:t.factKey,targetId:t.target.id,modality:ch,phase:t.phase,fresh:true,support:'H0',verification:semantic==='unverified'?'unverified':'verified',semantic,targetForm,answerHidden:true,trustedAdapter:true,actualMode:t.delivery.mode,calibratedVerifier:input.calibratedVerifier===true,audioPlayed:input.audioPlayed===true,...(k.exchange?{consequentialExchange:exchangeReady&&inputReady}: {})};
 }
 function audio(id,p,at,cap,chapter){const t=entries.get(id);return eligible(t,p,at,cap,chapter)?t.delivery.audioScript??null:null;}
 function repairFollowup(id,request,p,at,cap,chapter){const t=entries.get(id);if(!eligible(t,p,at,cap,chapter)||!t.evaluator.exchange?.repair||request?.trustedAdapter!==true||request.presentedTaskId!==id||request.repairInitiated!==true||request.verifiedRepair!==true||request.answerLeak||request.imitation)return null;return {stimulusId:id+':followup',script:t.evaluator.exchange.followup};}
 return {tasks,view,eligible,grade,audio,repairFollowup};
}
