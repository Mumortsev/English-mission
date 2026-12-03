import { zeroLetters, zeroNumbers } from '../audio/zero.js';

const answersOf=answer=>Array.isArray(answer)?answer:[answer];
const task=(id,type,title,prompt,answers,explanation,extra={})=>
  ({id,type,title,prompt,answers:answersOf(answers),explanation,...extra});
const pick=(id,title,prompt,options,answer,explanation,extra)=>
  task(id,'choice',title,prompt,answer,explanation,{options,...extra});
const gap=(id,prompt,answer,explanation)=>task(id,'gap','Дополните фразу',prompt,answer,explanation,{hint:explanation});
const build=(id,tokens,answer,explanation)=>task(id,'build','Соберите фразу','Расположите слова в естественном порядке.',answer,explanation,{tokens:tokens.split(' '),hint:explanation});
const heard=(id,title,prompt,audio,answers,explanation)=>task(id,'dictation',title,prompt,answers,explanation,{audio});
const write=(id,title,prompt,answers,explanation,extra)=>task(id,'write',title,prompt,answers,explanation,extra);
const speak=(id,title,prompt,answers,explanation,extra)=>task(id,'speak',title,prompt,answers,explanation,extra);
const scene=(id,title,prompt,extra)=>({id,type:'scene',title,prompt,...extra});
const request=thing=>['Can I have '+thing+'?','Could I have '+thing+'?','May I have '+thing+'?',"I'd like "+thing+'.',thing+', please.'];
const where=thing=>['Where is '+thing+'?','Could you tell me where '+thing+' is?'];
const introduce=person=>["I'm "+person+'.','My name is '+person+'.','Hello, I am '+person+'.','Hi, my name is '+person+'.'];
const toilets=['Where are the toilets?',...where('the toilet'),...where('the restroom'),'Where are the restrooms?'];
const passIt=['Here you are.','Here you go.','Here it is.'];
const thankYou=['Thank you.','Thanks.','Thank you very much.'];
const alexLondon=["I'm Alex. I live in London.","My name is Alex. I'm from London.","I'm Alex, and I'm from London.","I'm Alex from London.","My name is Alex and I live in London."];
const sounds=(items)=>items.map(({id,label})=>({id,label}));

export const zeroDiagnostic=[
  pick('z-d01','Ответьте на приветствие','Emma говорит: “Hello, I’m Emma.”',["I'm from Emma.","Hi, I'm Alex.","Goodbye, Emma."],"Hi, I'm Alex.",'Hi, I’m Alex — естественный ответ.'),
  gap('z-d02','I ___ a student.','am','С I употребляется am.'),
  heard('z-d03','Код выхода','Запишите букву и число из объявления.','z-d03',['B15','B 15','B fifteen'],'Gate B fifteen — выход B15.'),
  task('z-d04','gap','Номер рейса','Booking: name Alex Green, flight EM204. Запишите номер рейса.',['EM204','EM 204'],'Flight EM204 — номер рейса.'),
  pick('z-d05','Артикль перед предметом','I have ___ ticket.',['a','an','two'],'a','A ticket — один билет.'),
  write('z-d06','Сообщите о багаже','«У меня два чемодана».',['I have two suitcases.',"I've got two suitcases.",'I have 2 suitcases.','I have two bags.'],'Two suitcases — множественное число.'),
  pick('z-d07','Просьба сотрудника','Что нужно сделать?',['Показать билет','Попросить билет','Назвать цену'],'Показать билет','May I see your ticket? — просьба показать билет.',{audio:'z-d07'}),
  write('z-d08','Просьба о воде','Попросите стакан воды.',request('a glass of water'),'Can I have a glass of water?'),
  pick('z-d09','Прочитайте вывески','Где выход из здания?',['Check-in','Arrivals','Exit'],'Exit','Exit — выход.'),
  write('z-d10','Спросите дорогу','Спросите, где туалеты.',toilets,'Where are the toilets?'),
  speak('z-d11','Представьтесь вслух','Назовите вымышленное имя Alex и скажите, что вы живёте в Лондоне или приехали оттуда.',alexLondon,'I’m Alex. I live in London.'),
].map((step,i)=>({...step,zeroDiagnostic:true,assessment:true,block:i===10?'z1':'z'+(Math.floor(i/2)+1)}));

export const zeroExtra=[
  gap('z-dx1','You ___ ready.','are','С you употребляется are.'),
  heard('z-dx2','Ещё одно объявление','Запишите код рейса.','z2-a2',['EM204','EM 204','E M two zero four','E M two oh four'],'Рейс EM204.'),
  gap('z-dx3','I have ___ umbrella.','an','Перед гласным звуком употребляется an.'),
  write('z-dx4','Просьба о билете','«Можно мне билет?»',request('a ticket'),'Can I have a ticket?'),
  pick('z-dx5','Уточните направление','Куда нужно повернуть?',['Направо','Прямо','Налево'],'Налево','Turn left — поверните налево.',{audio:'z5-left'}),
].map((step,i)=>({...step,zeroDiagnostic:true,assessment:true,block:'z'+(i+1)}));

function block({id,title,ru,time,dialogue,words,rule,practice,transfer,retry,review,reference}) {
  const skill='Mission Zero · '+ru;
  const tag=steps=>steps.map(step=>({skill,localOnly:true,...step}));
  const final=(title,steps)=>({title,steps:tag(steps.map(step=>({...step,transfer:true})))});
  return {id,title,ru,time,zero:true,threshold:2,key:[],
    review:tag(review),
    retry:final('Повторная проверка',retry),
    stages:[
      {title:'Образец',steps:tag([scene(id+'-intro','Послушайте пример',dialogue.prompt,{lines:dialogue.lines})])},
      {title:'Разбор',steps:tag([
        {id:id+'-words',type:'vocab',title:'Слова для практики',prompt:'Прочитайте примеры, затем попробуйте вспомнить выражения без перевода.',words:words.map(([en,ru,example])=>({en,ru,example}))},
        scene(id+'-rule','Как это работает',rule),
        ...(reference?[reference]:[]),
      ])},
      {title:'Практика',steps:tag(practice)},
      final('Самостоятельная проверка',transfer),
    ],
  };
}

const z1=block({
  id:'z1',title:'Z1 · Знакомство и to be',ru:'Знакомство',time:'6–9',
  dialogue:{prompt:'Послушайте, как Эмма и Алекс знакомятся. При необходимости откройте текст, а затем повторите реплики.',lines:['z1-a1','z1-a2','z1-a3']},
  words:[
    ['hello','привет','Hello, I’m Emma.'],['hi','привет','Hi, I’m Alex.'],['name','имя','What’s your name?'],
    ['nice to meet you','приятно познакомиться','Nice to meet you, too.'],['ready','готов','Are you ready?'],
    ['yes','да','Yes, I am.'],['no','нет','No, I’m not.'],['thanks','спасибо','Thanks, Emma.'],
  ],
  rule:'I am (I’m), you are (you’re), he is (he’s) и she is (she’s). Сравните: I am Alex. You are ready. She is Emma. Ошибки: I is Alex и You am ready.\n\nВ вопросе с be порядок меняется: Are you ready? Yes, I am. / No, I’m not. Перед обычным глаголом am не добавляется: I live in London.',
  practice:[
    pick('z1-t1','Представьтесь','Выберите правильную фразу.',['I am Alex','I are Alex','I is Alex'],'I am Alex','С I используется am.'),
    gap('z1-t2','You ___ ready.','are','You are ready.'),
    build('z1-t3','am ready I','I am ready.','I am + состояние.'),
    heard('z1-t4','Имя на слух','Как зовут собеседницу?','z1-listen',['Emma','I am Emma'],'I’m Emma.'),
    write('z1-t5','Назовите имя','«Меня зовут Алекс».',introduce('Alex'),'My name is Alex. / I’m Alex.'),
    speak('z1-t6','Первое знакомство','Поздоровайтесь, представьтесь как Alex и скажите, что вам приятно познакомиться.',
      ["Hi, I'm Alex. Nice to meet you.","Hello, I am Alex. Nice to meet you.","Hi, my name is Alex. Nice to meet you."],'Hi, I’m Alex. Nice to meet you.'),
  ],
  transfer:[
    heard('z1-x1','Собеседник Сэм','Сэм ждёт вас у стойки. Поприветствуйте его и ответьте утвердительно.','z1-sam',
      ['Hi, Sam. Yes, I am.','Hello, Sam. Yes, I am ready.','Hi, Sam. I am ready.','Hi. Yes, I am ready.','Yes, I am.','Yes, I am ready.'],
      'Hi, Sam. Yes, I am. После Yes можно повторить I am.'),
    write('z1-x2','Новое имя','Письменно представьтесь вымышленным именем Robin.',introduce('Robin'),'My name is Robin. / I’m Robin.'),
  ],
  retry:[
    heard('z1-y1','Вопрос от Мии','Вы студент по учебной карточке. Ответьте утвердительно.','z1-mia',['Yes, I am.','Yes, I am a student.','I am a student.'],'В кратком ответе повторяется am.'),
    write('z1-y2','Представьтесь Мии','Письменно назовите вымышленное имя Casey.',introduce('Casey'),'I’m Casey.'),
  ],
  review:[gap('z1-r1','Встреча перед экскурсией: We wait here. You ___ ready.','are','С you используется are.'),
    write('z1-r2','Первый день на курсе','Представьтесь соседу именем Jamie.',introduce('Jamie'),'Hello, I am Jamie.')],
});

const z2=block({
  id:'z2',title:'Z2 · Числа и буквы',ru:'Числа и коды',time:'10–14',
  dialogue:{prompt:'Сначала послушайте выход, номер рейса и примеры с похожими числами.',lines:['z2-a1','z2-a2','z2-a3','z2-a4']},
  words:[
    ['zero','ноль','Flight EM two zero four.'],['eight','восемь','Your gate is C eight.'],['twelve','двенадцать','Gate B twelve.'],
    ['twenty','двадцать','Twenty bags.'],['fifteen','пятнадцать','Gate B fifteen.'],['fifty','пятьдесят','Fifty seats.'],
  ],
  rule:'В 13–19 слышно окончание -teen, часто с ударением в отдельном числе. У десятков -ty и ударение обычно в начале. Сравните thirteen / thirty, fourteen / forty, fifteen / fifty. Twelve и twenty тоже различаются.\n\nКод рейса читают по буквам и отдельным цифрам. EM204 — E M two zero four. Вместо zero бывает oh. C8 — C eight, B15 — B fifteen. В британском английском Z обычно zed, в американском — zee.',
  reference:scene('z2-reference','Аудиосправочник','Нажимайте на число или букву. Особое внимание уделите A, B, C, D, E, G, I, J и M.',
    {audioGroups:[{title:'Числа 0–20 и десятки',items:sounds(zeroNumbers)},{title:'Буквы A–Z',items:sounds(zeroLetters)}]}),
  practice:[
    {id:'z2-t1',type:'match',title:'Числа словами',prompt:'Соотнесите цифры с английскими словами.',pairs:[
      {label:'1',en:'one'},{label:'3',en:'three'},{label:'8',en:'eight'},{label:'12',en:'twelve'}],explanation:'1 — one, 3 — three, 8 — eight, 12 — twelve.'},
    heard('z2-t2','Число на слух','Запишите число цифрами.','z-num-17',['17','seventeen'],'Seventeen — 17.'),
    heard('z2-t3','Десяток на слух','Запишите число цифрами.','z-num-30',['30','thirty'],'Thirty — 30, thirteen — 13.'),
    heard('z2-t4','Выход B','Запишите код выхода.','z2-b12',['B12','B 12','B twelve'],'B twelve — B12.'),
    heard('z2-t5','Код рейса','Запишите код рейса.','z2-em204',['EM204','EM 204','E M two zero four'],'EM204.'),
    pick('z2-t6','Указатели терминала','Найдите вывеску выхода C8.',['Gate A6','Gate C8','Gate B15'],'Gate C8','C eight — C8.'),
    write('z2-t7','Запишите словами','Напишите по-английски число 20.','twenty','Twenty. Сравните twelve — 12.'),
    speak('z2-t8','Произнесите код','Произнесите EM204 по буквам и цифрам.',
      ['E M two zero four','E M two oh four','EM204','EM 204'],'E M two zero four.'),
  ],
  transfer:[
    heard('z2-x1','Новый выход','Запишите код выхода.','z2-xa',['D19','D nineteen'],'D nineteen — D19.'),
    heard('z2-x2','Новый рейс','Запишите код рейса.','z2-xa',['NC310','NC 310','N C three one zero'],'NC310.'),
  ],
  retry:[
    heard('z2-y1','Другой выход','Запишите новый код выхода.','z2-xb',['A14','A fourteen'],'A fourteen — A14.'),
    heard('z2-y2','Другой рейс','Запишите новый код рейса.','z2-xb',['BE215','BE 215','B E two one five'],'BE215.'),
  ],
  review:[
    heard('z2-r1','Номер билета на экскурсию','Запишите число цифрами.','z-num-40',['40','forty'],'Forty — 40, fourteen — 14.'),
    write('z2-r2','Автобус 18','Напишите число 18 английским словом.','eighteen','Eighteen.'),
  ],
});

const z3=block({
  id:'z3',title:'Z3 · Предметы и have',ru:'Предметы и грамматика',time:'8–12',
  dialogue:{prompt:'Послушайте, как пассажир называет вещи и отвечает на вопрос о наличии.',lines:['z3-a1','z3-a2','z3-a3']},
  words:[
    ['passport','паспорт','I have a passport.'],['ticket','билет','I have a ticket.'],['bag','сумка','I have two bags.'],
    ['suitcase','чемодан','I have three suitcases.'],['phone','телефон','I have a phone.'],['umbrella','зонт','Do you have an umbrella?'],
    ['one','один','One ticket.'],['two','два','Two tickets.'],
  ],
  rule:'A/an ставятся перед одним исчисляемым предметом. Важен звук: a ticket, a passport, an umbrella. Если предметов больше, обычно добавьте -s: two tickets, two bags, three suitcases. Luggage означает багаж в целом: some luggage / two bags.\n\nI have a ticket. Do you have a ticket? Yes, I do. / No, I don’t. В предложении I have a ticket не нужно am.',
  practice:[
    pick('z3-t1','Паспорт','Выберите сочетание.',['a passport','an passport'],'a passport','Passport начинается с согласного звука.'),
    pick('z3-t2','Зонт','Выберите сочетание.',['a umbrella','an umbrella'],'an umbrella','Umbrella начинается с гласного звука.'),
    gap('z3-t3','two ___ (bag)','bags','Две сумки: bags.'),
    gap('z3-t4','three ___ (suitcase)','suitcases','Три чемодана: suitcases.'),
    build('z3-t5','ticket I a have','I have a ticket.','I have + предмет.'),
    heard('z3-t6','Количество сумок','Сколько сумок у пассажира?','z3-a2',['2','two','two bags','2 bags'],'Two bags — две сумки.'),
    write('z3-t7','Телефон','«У меня есть телефон».',['I have a phone.',"I've got a phone."],'I have a phone.'),
    speak('z3-t8','Паспорт на стойке','Прослушайте вопрос и ответьте утвердительно, у вас есть паспорт.',
      ['Yes, I do.','Yes, I have a passport.','I have a passport.'],'Yes, I do.',{audio:'z3-ask'}),
  ],
  transfer:[
    write('z3-x1','Предмет в сумке','Новый набор: один зонт и три сумки. Напишите, что у вас есть зонт.',
      ['I have an umbrella.',"I've got an umbrella.",'I have one umbrella.','I have an umbrella and three bags.'],
      'I have an umbrella. Перед umbrella нужен an или явное количество one.',{meaningAnswers:['I have umbrella.','I have a umbrella.']}),
    write('z3-x2','Количество сумок','Тот же набор: один зонт и три сумки. Напишите, что у вас три сумки.',
      ['I have three bags.','I have 3 bags.',"I've got three bags.",'I have an umbrella and three bags.','I have an umbrella and 3 bags.'],
      'Указано число three. Форма bags нужна после числа.',{meaningAnswers:['I have three bag.','I have 3 bag.']}),
  ],
  retry:[
    write('z3-y1','Новый набор','Новый набор: один билет, два телефона. Напишите, что у вас один билет.',
      ['I have a ticket.','I have one ticket.',"I've got a ticket.",'I have a ticket and two phones.'],'I have a ticket.',{meaningAnswers:['I have ticket.']}),
    write('z3-y2','Опишите телефоны','Напишите, что у вас два телефона.',
      ['I have two phones.',"I've got two phones.",'I have 2 phones.','I have a ticket and two phones.'],'Two phones.',{meaningAnswers:['I have two phone.']}),
  ],
  review:[
    write('z3-r1','В библиотеке','Скажите, что у вас три книги.',['I have three books.','I have 3 books.',"I've got three books."],'Three books: число + множественное число.'),
    gap('z3-r2','I have ___ apple.','an','Apple начинается с гласного звука.'),
  ],
});

const z4=block({
  id:'z4',title:'Z4 · Вежливые просьбы',ru:'Вежливые просьбы',time:'7–10',
  dialogue:{prompt:'Послушайте просьбу о билете и разговор при передаче паспорта.',lines:['z4-a1','z4-a2']},
  words:[
    ['please','пожалуйста','One ticket, please.'],['thank you','спасибо','Thank you very much.'],['here you are','вот, пожалуйста','Here you are.'],
    ['of course','конечно','Of course. Here you are.'],['can I have','можно мне','Can I have a ticket?'],["I'd like",'я хотел бы','I’d like a ticket.'],
    ['see','посмотреть','May I see your ticket?'],['excuse me','извините','Excuse me. Can I have a menu?'],
  ],
  rule:'Can I have + предмет? / I’d like + предмет. Please смягчает просьбу. Сравните: Can I have a ticket? I’d like a ticket, please. Could I have a coffee? После can форма have без to. I like coffee означает, что кофе вам нравится.\n\nHere you are говорят при передаче предмета. May I see your passport? означает, что собеседник хочет посмотреть документ.',
  practice:[
    heard('z4-t1','Что попросили?','Запишите предмет по-английски.','z4-a1',['a ticket','ticket'],'A ticket — билет.'),
    build('z4-t2','please ticket have Can a I','Can I have a ticket, please?','Can I have + предмет.'),
    pick('z4-t3','Передайте паспорт','Что сказать одновременно с передачей паспорта?',['Where are you?','Here you are.','I am here.'],'Here you are.','Here you are — вот, пожалуйста.'),
    gap('z4-t4','I’d ___ a ticket.','like','I’d like + предмет.'),
    write('z4-t5','Верните паспорт','Вам возвращают ваш паспорт. Вежливо попросите его.',request('my passport'),'Can I have my passport, please?'),
    task('z4-t6','dialogue','Покажите билет','Прослушайте просьбу и ответьте при передаче билета.',passIt,'Here you are.',{audio:'z-d07'}),
    speak('z4-t7','Закажите кофе','Попросите кофе вслух.',[...request('a coffee'),...request('some coffee')],'A coffee, please.'),
  ],
  transfer:[
    write('z4-x1','Киоск у остановки','Попросите билет на автобус.',[...request('a bus ticket'),...request('one bus ticket')],'A bus ticket, please.'),
    heard('z4-x2','Получите билет','Прослушайте продавца и поблагодарите.','z4-here',thankYou,'Thank you.'),
  ],
  retry:[
    write('z4-y1','Киоск с напитками','Попросите чай.',[...request('some tea'),...request('a tea'),'Tea, please.'],'Could I have some tea?'),
    heard('z4-y2','Получите чай','Прослушайте продавца и поблагодарите.','z4-here',thankYou,'Thanks. / Thank you.'),
  ],
  review:[write('z4-r1','В кафе','Попросите меню.',request('a menu'),'Can I have a menu, please?'),
    write('z4-r2','В отеле','Передайте ключ сотруднику и скажите подходящую фразу.',passIt,'Here you are.')],
});

const z5=block({
  id:'z5',title:'Z5 · Вывески и направления',ru:'Направления',time:'7–10',
  dialogue:{prompt:'Послушайте, как путешественник спрашивает дорогу и получает короткую инструкцию.',lines:['z5-a1','z5-a2']},
  words:[
    ['exit','выход','Where is the exit?'],['entrance','вход','Where is the entrance?'],['toilets','туалеты','Where are the toilets?'],
    ['check-in','регистрация','Where is the check-in desk?'],['arrivals','зона прилёта','Arrivals is downstairs.'],
    ['left','налево','Turn left.'],['right','направо','Turn right.'],['straight ahead','прямо','Go straight ahead.'],
  ],
  rule:'Gate — выход на посадку, exit — выход из здания. Сравните: Where is the exit? Where are the toilets? Where’s the entrance? С одним объектом употребляется is, с несколькими — are.\n\nИнструкции начинаются с глагола без you: Go straight ahead. Turn left. Turn right. Excuse me — вежливое начало вопроса.',
  practice:[
    pick('z5-t1','Прочитайте указатели','Выберите выход из здания.',['Exit','Entrance','Arrivals'],'Exit','Exit — выход.'),
    {id:'z5-t2',type:'match',title:'Сопоставьте направления',prompt:'Выберите английскую команду для каждого направления.',pairs:[
      {label:'Налево',en:'left'},{label:'Направо',en:'right'},{label:'Прямо',en:'straight ahead'}],explanation:'Left — налево, right — направо, straight ahead — прямо.'},
    gap('z5-t3','Where ___ the exit?','is','Exit — единственное число.'),
    gap('z5-t4','Where ___ the toilets?','are','Toilets — множественное число.'),
    pick('z5-t5','Направление на слух','Куда нужно повернуть?',['Налево','Направо','Прямо'],'Направо','Turn right — поверните направо.',{audio:'z5-right'}),
    build('z5-t6','exit Where the is','Where is the exit?','Where + is + объект.'),
    write('z5-t7','Найдите стойку','Спросите, где стойка регистрации.',[...where('the check-in desk'),'Where can I check in?'],'Where is the check-in desk?'),
    speak('z5-t8','Вопрос о выходе','Спросите вслух, где выход.',where('the exit'),'Where is the exit?'),
  ],
  transfer:[
    pick('z5-x1','Следуйте инструкции','Выберите путь по объявлению.',['Прямо, затем направо','Налево, затем прямо','Прямо, затем налево'],
      'Прямо, затем налево','Go straight ahead, then turn left.',{audio:'z5-xa'}),
    write('z5-x2','Найдите вход','Письменно спросите, где вход.',where('the entrance'),'Where is the entrance?'),
  ],
  retry:[
    pick('z5-y1','Другой маршрут','Выберите путь по объявлению.',['Прямо, затем направо','Налево, затем прямо','Прямо, затем налево'],
      'Прямо, затем направо','Go straight ahead, then turn right.',{audio:'z5-xb'}),
    write('z5-y2','Найдите туалеты','Письменно спросите, где туалеты.',toilets,'Where are the toilets?'),
  ],
  review:[write('z5-r1','Городской музей','Спросите, где вход в музей.',[...where('the museum entrance'),'Where is the entrance to the museum?'],'Where is the entrance to the museum?'),
    pick('z5-r2','Поворот в библиотеке','Какое действие соответствует Turn left?',['Направо','Налево','Прямо'],'Налево','Turn left. Сравните Turn right.')],
});

export const zeroLessons=[z1,z2,z3,z4,z5];
