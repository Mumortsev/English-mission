// Stage07: contextual reference decisions for existing concrete priority lexical cues.
// Facts are shared between channels; these do not add story missions or count as learner evidence.
import {DAY} from './06_ADAPTIVE_ENGINE.mjs';
const norm=s=>typeof s==='string'?s.normalize('NFKC').replace(/’/g,"'").trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!?]+$/,''):null;
const reviewed={
 "L-T01-002":{"scenes":["стоянка: запись отдельной поездки пассажира","транспортная служба: запись заказанной поездки","отчёт: завершённая поездка конкретного пассажира"],"item":"поездка на такси как событие","other":"автомобиль","wrong":"car","alternatives":["trip","journey"]},
 "L-T01-003":{"scenes":["такси: отдельная сумма за проезд","транспортная касса: сумма за автобусную поездку","квитанция: стоимость поездки к пристани"],"item":"плата за проезд","other":"номер маршрута","wrong":"number","alternatives":[]},
 "L-T01-005":{"scenes":["стоянка: выданный номер заказа пассажира","билет: цифровой идентификатор маршрута пассажира","диспетчерская: номер заявки конкретного человека"],"item":"цифровой идентификатор","other":"имя","wrong":"name","alternatives":[]},
 "L-T01-011":{"scenes":["касса: деньги пассажира на оплату","перед поездкой: личные деньги в кошельке","оплата: средства конкретного пассажира"],"item":"денежные средства для оплаты","other":"билет","wrong":"ticket","alternatives":["funds","cash"]},
 "L-H01-001":{"scenes":["гостиница: подтверждение брони гостя","ресторан: заранее закреплённый за гостем стол","стойка: подтверждение зарезервированного места"],"item":"предварительное бронирование места","other":"ключ-карта","wrong":"key card","alternatives":["booking"]},
 "L-H01-004":{"scenes":["стойка: гость, которого встречает персонаж","дом: приглашённый в гости знакомый","фойе: прибывший гость конкретного встречающего"],"item":"человек, приглашённый или принимаемый как гость","other":"администратор","wrong":"receptionist","alternatives":["visitor"]},
 "L-H01-005":{"scenes":["стойка: карточка с номером комнаты гостя","гостиница: запись номера комнаты","звонок на стойку: обозначение комнаты определённого гостя"],"item":"числовой идентификатор гостиничного номера","other":"номер телефона","wrong":"phone number","alternatives":[]},
 "L-R01-006":{"scenes":["стол: поданное гостю приготовленное кушанье","меню: выбранное гостем блюдо","кафе: отдельное готовое кушанье в заказе"],"item":"отдельное приготовленное кушанье","other":"напиток","wrong":"drink","alternatives":[]},
 "L-R01-007":{"scenes":["столовая: индивидуальная подача на тарелке","кафе: отдельная порция картофеля","кухня: индивидуальная подача готовой еды"],"item":"индивидуальная порция еды","other":"целое меню","wrong":"menu","alternatives":["serving"]},
 "L-M01-010":{"scenes":["учебная аптека: специалист, обслуживающий персонажа","учебный диалог: фармацевт, отвечающий посетителю","учебная стойка: аптечный специалист для посетителя"],"item":"специалист аптеки, к которому обращается персонаж","other":"врач","wrong":"doctor","alternatives":[]},
 "L-E01-009":{"scenes":["гостиница: проблема с замком в номере гостя","поездка: препятствие для пассажира","заказ: затруднение у клиента"],"item":"возникшая трудность или проблема","other":"решение","wrong":"solution","alternatives":["difficulty","issue"]},
 "L-E01-010":{"scenes":["такси: неверная цифра, сообщённая персонажем","билет: опечатка персонажа в имени","счёт: неверная сумма, введённая персонажем"],"item":"ошибка, допущенная человеком","other":"правильное подтверждение","wrong":"confirmation","alternatives":["error"]},
 "L-E01-012":{"scenes":["гостиница: просьба гостя о полотенце","стойка: просьба клиента перенести бронь","диспетчерская: просьба пассажира исправить адрес"],"item":"просьба клиента","other":"жалоба без просьбы","wrong":"complaint","alternatives":[]},
 "L-E01-014":{"scenes":["магазин: возврат оплаты за отменённый заказ","гостиница: возврат оплаты за неоказанную услугу","магазин: возвращённая стоимость товара"],"item":"денежный возврат покупателю","other":"новая оплата","wrong":"payment","alternatives":[]},
 "L-E01-015":{"scenes":["магазин: новый товар взамен неисправного","гостиница: новая карточка взамен испорченной","доставка: новый предмет взамен повреждённого"],"item":"предмет, выданный взамен неисправного","other":"исходный повреждённый предмет","wrong":"original","alternatives":["substitute"]},
 "L-E01-016":{"scenes":["гостиница: запись о предварительном заказе комнаты","стойка: подтверждённая бронь на экскурсию","поездка: запись предварительного заказа"],"item":"запись об оформленной брони","other":"счёт","wrong":"bill","alternatives":["reservation"]},
 "L-E03-001":{"scenes":["кухня: компонент, выделенный персонажу для блюда","карточка рецепта: компонент, добавляемый персонажем","кулинарная игра: отдельный компонент для соуса"],"item":"отдельный компонент состава блюда","other":"готовое блюдо","wrong":"dish","alternatives":[]},
 "L-E03-004":{"scenes":["кафе: полноценный обед конкретного гостя","столовая: приём пищи персонажа","ежедневник: запланированный приём пищи человека"],"item":"полноценный приём пищи","other":"отдельный напиток","wrong":"drink","alternatives":[]},
 "L-E03-007":{"scenes":["кафе: вариант блюда, выбранный гостем","перенос брони: вариант времени клиента","меню: вариант, предложенный персонажем"],"item":"выбранный или предложенный вариант","other":"окончательный отказ","wrong":"refusal","alternatives":["choice","alternative"]},
 "L-E06-006":{"scenes":["учебная аптека: признак недомогания вымышленного героя","учебная анкета: один признак состояния персонажа","учебный диалог: обозначенный признак состояния"],"item":"один вымышленный признак недомогания","other":"название профессии","wrong":"profession","alternatives":[]},
 "L-E06-007":{"scenes":["учебная клиника: специалист персонажа","учебный город: врач для условного приёма","ролевой диалог: врач, не фармацевт"],"item":"врач, к которому обращается персонаж","other":"фармацевт","wrong":"pharmacist","alternatives":["physician"]},
 'L-T01-001':{scenes:['стоянка: машина, выделенная водителю','гараж: машина собеседника','прокат: автомобиль знакомого'],item:'легковой автомобиль',other:'велосипед',wrong:'bicycle',alternatives:['automobile']},
 'L-T01-004':{scenes:['туристический центр: выданная бумажная схема улиц','машина: бумажная схема для навигации','музей: схема окружающих улиц'],item:'схема улиц',other:'расписание движения',wrong:'timetable',expanded:['street map'],alternatives:[]},
 'L-H01-006':{scenes:['стойка гостиницы: выданная карточка от двери','карман: пластиковый пропуск в номер','дверь гостиницы: электронная карточка для замка'],item:'электронная ключ-карта от номера',other:'банковская карта',wrong:'bank card',expanded:['room key card','keycard'],alternatives:[]},
 'L-H01-009':{scenes:['раковина: средство для мытья рук','дорожный набор: брусок для намыливания','ванная: запас средства для мытья рук'],item:'мыло для рук',other:'шампунь',wrong:'shampoo',expanded:['hand soap'],alternatives:[]},
 'L-R01-008':{scenes:['прилавок: покупка фрукта','перекус: фрукт из личной сумки','корзина: распределение фруктов'],item:'один банан',other:'яблоко',wrong:'apple',alternatives:[]},
 'L-R01-009':{scenes:['корзина: выбранный фрукт','кухня: фрукт для сока','завтрак: фрукт к тарелке'],item:'один апельсин',other:'лимон',wrong:'lemon',alternatives:[]},
 'L-R01-010':{scenes:['кухня: клубень для пюре','магазин: покупка клубня для запекания','суп: отдельный клубень для приготовления'],item:'одна картофелина',other:'морковь',wrong:'carrot',alternatives:[]},
 'L-R01-011':{scenes:['кухня: овощ для салата','магазин: выбор плода для соуса','бутерброд: отдельный плод для начинки'],item:'один помидор',other:'огурец',wrong:'cucumber',alternatives:[]},
 'L-R01-012':{scenes:['суп: индивидуальная порция приправы','стол: личная солонка','кухня: отмеренная приправа'],item:'соль',other:'сахар',wrong:'sugar',alternatives:[]},
 'L-R01-013':{scenes:['чай: пакетик сладкой приправы','выпечка: отмеренный сладкий продукт','кафе: индивидуальные сладкие кубики'],item:'сахар',other:'соль',wrong:'salt',alternatives:[]},
 'L-M01-009':{scenes:['учебная аптека: карточка твёрдой формы','вымышленная упаковка: изображение спрессованного диска','учебная витрина: форма выпуска на рисунке'],item:'одна таблетка, изображение учебной формы',other:'учебная карточка сиропа',wrong:'syrup',alternatives:['pill']},
 'L-E03-003':{scenes:['учебный рецепт: отдельный орех','карточка блюда: орех в скорлупе','состав: один орех среди ингредиентов'],item:'один орех как продукт',other:'семечко',wrong:'seed',alternatives:[]},
 'L-E03-005':{scenes:['обед: сладкое завершение','меню ужина: выбранное заключительное блюдо','после еды: сладкое блюдо на отдельной тарелке'],item:'десерт после основного блюда',other:'основное блюдо',wrong:'main course',alternatives:['sweet course']},
 'L-E06-008':{scenes:['упаковка: информационная наклейка','бутылка: прикреплённый ярлычок','коробка: наклейка с печатным текстом'],item:'этикетка упаковки',other:'чек',wrong:'receipt',expanded:['sticker label'],alternatives:[]}
};
const sceneFloor={"L-T01-002":3,"L-T01-003":3,"L-T01-005":3,"L-T01-011":3,"L-H01-001":4,"L-H01-004":4,"L-H01-005":4,"L-R01-006":5,"L-R01-007":5,"L-M01-010":8,"L-E01-009":12,"L-E01-010":12,"L-E01-012":12,"L-E01-014":13,"L-E01-015":13,"L-E01-016":12,"L-E03-001":13,"L-E03-004":13,"L-E03-007":13,"L-E06-006":14,"L-E06-007":14,'L-T01-001':3,'L-T01-004':6,'L-H01-006':4,'L-H01-009':4,'L-R01-008':5,'L-R01-009':5,'L-R01-010':5,'L-R01-011':5,'L-R01-012':5,'L-R01-013':5,'L-M01-009':8,'L-E03-003':13,'L-E03-005':13,'L-E06-008':14};
const modifiers=[
 {word:'my',key:'L-P06-003',grammar:'G02.my',owner:'Алиса',ownerInstruction:'Алиса говорит о выделенном ей предмете.'},
 {word:'your',key:'L-P06-004',grammar:'G02.your',owner:'собеседник',ownerInstruction:'Алиса говорит с собеседником о предмете, выделенном ему.'},
 {word:'his',key:'L-A06-006',grammar:'G19.his',owner:'Макс',ownerInstruction:'Алиса и собеседник обсуждают предмет, выделенный Максу.'}
];
export function makePriorityLexicalReference(source,map,route,model){
 const L=new Map(map.lexical.map(x=>[x.key,x])),M=new Map(map.micro.map(x=>[x.id,x]));
 const tasks=[];
 function grammarDep(id,ch){const g=M.get(id),m=g.channels.includes(ch)?ch:g.channels.includes('R')?'R':'L';if(!g.channels.includes(m))throw Error(id);
  const required=[...g.requiresAll,...(g.requiresAny[0]??[])];return {id,modality:m,prerequisites:Object.fromEntries([...new Set(required)].map(z=>[z,grammarDep(z,m)]))};}
 for(const [key,r] of Object.entries(reviewed)){
  const s=source.entries.find(x=>x.key===key),l=L.get(key);if(!s||!l||s.homographKeys.length||l.forms[0]!==s.headword||s.contexts.length!==3||!['count','mass'].includes(s.kind))throw Error('source '+key);
  for(const ch of s.channels)for(let i=0;i<3;i++){
   const mod=modifiers[i],otherMod=modifiers[(i+1)%3],c=s.contexts[i],productive=ch==='S'||ch==='W',expected=mod.word+' '+s.headword;
   const lexical=L.get(mod.key);if(!lexical.channels.includes(ch)||!lexical.forms.includes(mod.word))throw Error('modifier '+key);
   const dependencies=[{id:mod.key,modality:ch,form:mod.word},...(productive?[grammarDep(mod.grammar,ch)]:[])];
   // The existing source context is retained as provenance. The authored fact card
   // disambiguates the headword by object/owner, rather than a repeated isolated word.
   const chapter=Math.max(l.chapter,s.chapter,sceneFloor[key],lexical.chapter,M.get(mod.grammar).chapter);
   const choiceRows=[
    {id:'item-a',owner:mod.owner,item:r.item},
    {id:'item-b',owner:otherMod.owner,item:r.item},
    {id:'item-c',owner:mod.owner,item:r.other}
   ];
   const shift=(i+key.charCodeAt(key.length-1)+(ch==='L'?1:0))%3;
   const choices=[...choiceRows.slice(shift),...choiceRows.slice(0,shift)].map((c,j)=>({...c,id:'option-'+(j+1)}));
   const choiceId=choices.find(c=>c.owner===mod.owner&&c.item===r.item).id;
   const visible={scene:productive?r.scenes[i]:r.scenes[i].split(':')[0]+' — распределение трёх карточек',role:'Алиса разговаривает с собеседником; третье лицо — Макс.',prompt:productive?'Ответь от лица Алисы: назови выделенный предмет вместе с принадлежностью одним коротким английским словосочетанием.':'Определи указанный предмет и кому он выделен. Выбери одну карточку.',
    ...(productive?{card:{owner:mod.owner,item:r.item},situation:mod.ownerInstruction}:{choices,...(ch==='R'?{reading:expected}:{})})};
   const id='LX07-INDEX-'+key+'-'+ch+'-'+(i+1),factKey=c.factGroup;
   tasks.push({id,target:{id:key,modality:ch,form:s.headword},band:map.chapters[chapter].band,scope:l.scope,chapter,phase:i===2?'review':'independent',channels:[ch],dependencies,contextKey:c.id,factKey,sourceCue:c.cueRu,minimumHoursAfterIndependent:i===2?24:0,fresh:true,authorValidated:true,exactDependenciesComplete:true,reviewScope:'author_reference_only',visible,evaluator:{expected,accepted:[expected,...(r.expanded??[]).map(x=>mod.word+' '+x)],meaningAlternatives:r.alternatives.map(x=>mod.word+' '+x),wrong:[otherMod.word+' '+s.headword,mod.word+' '+r.wrong],choiceId,form:s.headword,meaning:s.meaningRu},delivery:{mode:ch==='R'?'reading_observation':ch==='L'?'audio_observation':ch==='S'?'recorded_speech':'authored_text',audio:ch==='L'?expected:null,stimulusId:id+':stimulus'},checkpoint:null});
  }
 }
 const groups=new Map();for(const t of tasks){const k=model.key(t.target.id,t.target.modality,t.target.form),a=groups.get(k)??[];a.push(t);groups.set(k,a);}
 for(const a of groups.values()){if(a.length!==3)throw Error('incomplete group');a[2].chapter=Math.max(...a.map(t=>t.chapter));a[2].band=map.chapters[a[2].chapter].band;}
 for(const t of tasks)t.checkpoint=route.chapters[t.chapter].episodes.at(-1).id;
 const entries=new Map(tasks.map(t=>[t.id,t]));if(entries.size!==tasks.length)throw Error('duplicate reference ID');
 function view(id){const t=entries.get(id);return t?{id,visible:structuredClone(t.visible),channels:t.channels,stimulusId:t.delivery.stimulusId,audioRequired:!!t.delivery.audio}:null;}
 function eligible(t,p,at,cap,chapter){
  if(!t||chapter<t.chapter||!model.taskReady(t,p,at,cap))return false;
  const s=p.skills[model.key(t.target.id,t.target.modality,t.target.form)];
  return t.phase!=='review'||s?.independentAt!=null&&at-s.independentAt>=DAY&&at>=s.dueAt;
 }
 function audio(id,p,at,cap,chapter){const t=entries.get(id);return eligible(t,p,at,cap,chapter)?t.delivery.audio:null;}
 function grade(id,input,identity,p,cap,chapter){
  const t=entries.get(id);if(!identity?.id||!identity?.attemptId||!Number.isFinite(identity.at)||!eligible(t,p,identity.at,cap,chapter))return null;
  if(input?.trustedAdapter!==true||input.presentedTaskId!==id||input.support!=='H0'||input.answerLeak||input.linguisticHint||input.copy||input.imitation||input.sameTrainingAnswer)return null;
  const ch=t.target.modality,k=t.evaluator;let semantic='unverified',targetForm='not_targeted',answer=null;
  if(!input.technicalFailure){
   if(ch==='R'||ch==='L'){
    const observed=input.stimulusId===t.delivery.stimulusId&&input.firstCommitted===true&&input.actualAction===true&&t.visible.choices.some(c=>c.id===input.selected);
    const delivered=ch==='R'?input.readingDisplayed===true:input.audioPlayed===true&&input.transcriptDisplayed!==true&&input.responseAfterAudio===true;
    if(observed&&delivered){semantic=input.selected===k.choiceId?'correct':'incorrect';targetForm=semantic;}
   }else{
    if(ch==='W'&&input.actualTyping===true)answer=norm(input.text);
    if(ch==='S'&&input.recordedSpeech===true&&input.calibratedVerifier===true&&typeof input.recordingId==='string'&&input.recordingId&&input.verifierRecordingId===input.recordingId&&input.verifierTaskId===id&&input.verified===true)answer=norm(input.transcript);
    if(answer){
     if(k.accepted.some(x=>norm(x)===answer)){semantic='correct';targetForm='correct';}
     else if(k.meaningAlternatives.some(x=>norm(x)===answer)){semantic='correct';targetForm='incorrect';}
     else if(k.wrong.some(x=>norm(x)===answer)){semantic='incorrect';targetForm='incorrect';}
     else if(input.semanticReviewVerified===true&&input.semanticReviewTaskId===id&&['correct','incorrect'].includes(input.semantic)){semantic=input.semantic;targetForm='incorrect';}
    }
   }
  }
  return {type:'evidence',schemaVersion:1,id:identity.id,attemptId:identity.attemptId,at:identity.at,itemId:id,contextKey:t.contextKey,factKey:t.factKey,targetId:t.target.id,form:t.target.form,modality:ch,phase:t.phase,fresh:true,support:'H0',verification:semantic==='unverified'?'unverified':'verified',semantic,targetForm,answerHidden:true,trustedAdapter:true,actualMode:t.delivery.mode,audioPlayed:input.audioPlayed===true,calibratedVerifier:input.calibratedVerifier===true};
 }
 return {tasks,view,eligible,audio,grade};
}
