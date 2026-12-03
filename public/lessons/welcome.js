const words = rows => rows.map(([en,ru,example])=>({en,ru,example}));
const list = value => Array.isArray(value)?value:[value];
const task = (id,type,title,prompt,answers,explanation,extra={}) =>
  ({id,type,title,prompt,answers:list(answers),explanation,...extra});
const choice = (id,title,prompt,options,answer,explanation,extra={}) =>
  task(id,'choice',title,prompt,answer,explanation,{options,...extra});
const heard = (id,title,prompt,audio,answers,explanation,extra={}) =>
  task(id,'dictation',title,prompt,answers,explanation,{audio,...extra});
const gap = (id,prompt,answers,explanation) => task(id,'gap','Дополните фразу',prompt,answers,explanation,{hint:explanation});
const build = (id,tokens,answer,explanation) =>
  task(id,'build','Соберите фразу','Расположите слова в естественном порядке.',answer,explanation,{tokens:tokens.split(' '),hint:explanation});
const write = (id,title,prompt,answers,explanation,extra) => task(id,'write',title,prompt,answers,explanation,extra);
const speak = (id,title,prompt,answers,explanation,extra) => task(id,'speak',title,prompt,answers,explanation,extra);
const reply = (id,title,prompt,audio,answers,explanation,extra) =>
  task(id,'dialogue',title,prompt,answers,explanation,{audio,context:prompt,...extra});
const study = (id,title,prompt,extra={}) => ({id,type:'scene',title,prompt,...extra});
const stage = (title,steps) => ({title,steps});
const permission = verb => ['Can I','Could I','May I'].map(start=>start+' '+verb+'?');
const request = thing => [...permission('have '+thing),thing+', please.','I would like '+thing+'.'];
const where = item => ['Where is '+item+'?','Could you tell me where '+item+' is?','Where can I find '+item+'?'];
const price = item => ['How much is '+item+'?','How much does '+item+' cost?','What is the price of '+item+'?'];
const living = city => ['I live in '+city+'.','My home is in '+city+'.','In '+city+'.',city];
const name = person => ['My name is '+person+'.','I am '+person+'.',person];
const stay = hotel => ['At the '+hotel+' Hotel.','I am staying at the '+hotel+' Hotel.','At '+hotel+' Hotel.'];
const duration = (word,digit,unit) => ['For '+word+' '+unit,word+' '+unit,digit+' '+unit,'For '+digit+' '+unit,'I am staying for '+word+' '+unit,'I am staying for '+digit+' '+unit];
const booking = person => ['I have a reservation under the name '+person+'.','I have a booking under '+person+'.','I have a reservation in the name of '+person+'.','I have a reservation under '+person+'.','A reservation for '+person+'.'];
const breakfast = ['Is breakfast included?','Does that include breakfast?','Is breakfast included in the price?'];
const lift = [...where('the lift'),...where('the elevator')];
const thanks = ['No, thank you.','No, thanks.','No, I am fine, thank you.'];
const holiday = ["I'm here on holiday.","I'm here for a holiday.",'On holiday.','For a holiday.','Holiday.'];
const business = ["I'm here on business.","I'm here for a business trip.",'On business.','For business.','Business.'];
const groups = {
  boarding:'Место и разрешение', 'on-the-plane':'Вежливый заказ', 'passport-control':'Сведения о поездке',
  'baggage-claim':'Описание и принадлежность', 'airport-transfer':'Билеты и расписание', 'hotel-check-in':'Бронь и удобства',
};

function lesson(config) {
  const { id, title, ru, goal, time, prerequisites, intro, audio, lexicon, grammar, training, mission, transfer, review, key, threshold }=config;
  const skill=groups[id];
  const applySkill = steps => steps.map(step=>({skill,...step}));
  return {id,title,ru,goal,time,prerequisites,threshold,key,
    stages:[
      stage('Повторение',applySkill([intro])),
      stage('Диалог',applySkill([study(id+'-input','Сначала послушайте',goal+' Прослушайте разговор целиком, затем откройте нужные реплики по запросу.',{lines:audio})])),
      stage('Слова и конструкции',applySkill([
        {id:id+'-words',type:'vocab',title:'Слова для практики',prompt:'Прочитайте примеры. Затем закройте перевод и вспомните значение слов.',words:words(lexicon)},
        study(id+'-grammar','Как построить фразу',grammar),
      ])),
      stage('Тренировка',applySkill(training)),
      stage('Миссия',applySkill(mission)),
      stage('Самостоятельный перенос',applySkill(transfer.map(step=>({...step,transfer:true})))),
      stage('Итог',applySkill([study(id+'-result','Подведите итог','Вспомните одну полезную фразу без текста. Затем проверьте результат переноса и разберите, что стоит повторить.')]))
    ],
    review:applySkill(review),
  };
}

const cabin='Ряды: 11 A B C / 12 A B C / 13 A B C. A — окно, C — проход.';
const boarding=lesson({
  id:'boarding',title:'Boarding',ru:'Посадка',time:'22–26',prerequisites:['числа','Here you are','Where is','Can I have'],
  goal:'Предъявите талон EM204, найдите место и уточните, куда положить сумку.',
  intro:study('b03-recap','Перед посадкой','Ваш рейс EM204. После изменения посадка у C8 в 15:10. Вспомните, что сказать, передавая документ: Here you are. Where is…? помогает найти выход или ряд.',{pass:true}),
  audio:['b03-01','b03-02'],
  lexicon:[
    ['boarding pass','посадочный талон','Here is my boarding pass.'],['row','ряд','Where is row twelve?'],['seat','место','This is my seat.'],
    ['aisle','проход','Keep the aisle clear.'],['bag','сумка','Is this your bag?'],['overhead locker','верхняя багажная полка','Put your bag in the overhead locker.'],
    ['ready','готовый','Have your pass ready.'],['on your left','слева от вас','The row is on your left.']
  ],
  grammar:'Для понимания: boarding — посадка, just ahead — чуть дальше, fasten — застегнуть.\n\nMy и your ставятся перед предметом: my seat, your bag. This указывает на то, что рядом, that — дальше. Сравните: This is my seat. That is your bag. Is this your pass?\n\nCan I + глагол без to выражает разрешение. Can I sit here? Can I put my bag here? Can I see your ticket? Ошибка: Can I to sit here? В Can I have a seat? вы просите предоставить место.',
  training:[
    choice('b03-t01','Выход на посадку','Какой выход прозвучал?',['A6','C8','B12'],'C8','At gate C8 указывает выход.',{audio:'b03-01'}),
    choice('b03-t02','Место по талону','Какое место назвал сотрудник?',['12A','12C','20C'],'12C','Seat — конкретное место.',{audio:'b03-02'}),
    choice('b03-t03','Ряд или место','Что означает row?',['ряд','билет','проход'],'ряд','Row twelve — ряд 12.'),
    gap('b03-t04','This is ___ seat. (Моё место.)','my','My стоит перед seat.'),
    gap('b03-t05','Is this ___ bag? (Ваша сумка?)','your','Your — ваш/твой.'),
    build('b03-t06','here sit I Can','Can I sit here?','После can — sit без to.'),
    write('b03-t07','Разрешение экипажа','Спросите, можно ли положить вашу сумку сюда.',permission('put my bag here'),'Can I + put, my bag.'),
    heard('b03-t08','Запишите место','Запишите полную реплику.','b03-dict',['Your seat is 12C.','Your seat is twelve C.'],'Номер можно записать цифрами.'),
    speak('b03-t09','Вопрос о ряде','Спросите, где ряд 12.',[...where('row twelve'),...where('row 12')],'Where is + объект.'),
    choice('b03-t10','Схема салона',cabin+' Найдите место из своего талона.',['11C','12A','12C'],'12C','Сначала ряд, затем буква.'),
  ],
  mission:[
    reply('b03-m01','Покажите талон','Передайте документ и ответьте сотруднику.','b03-pass',['Here you are.','Here it is.','Here you go.'],'Here you are говорят при передаче предмета.'),
    reply('b03-m02','Назовите место','Ответьте по талону EM204.','b03-seat',['12C','Twelve C','I am looking for seat 12C.','My seat is 12C.'],'Место — 12C.'),
    choice('b03-m03','Куда поставить сумку?','Выполните инструкцию экипажа.',['В проход','На верхнюю полку','На подлокотник'],'На верхнюю полку','Overhead locker — верхняя полка.',{audio:'b03-locker'}),
    write('b03-m04','Разрешение сесть','Спросите, можно ли вам сесть здесь.',permission('sit here'),'Can I sit here? — просьба о разрешении.'),
  ],
  transfer:[
    heard('b03-x01','Новый рейс EM310','Вход D4, новый салон. Укажите номер ряда из инструкции.','b03-transfer',['18','eighteen','row 18','row eighteen'],'Row eighteen — ряд 18.'),
    heard('b03-x02','Найдите место','Запишите полный код места.','b03-transfer',['18A','18 A','eighteen A','seat 18A'],'Ваше место 18A.'),
    heard('b03-x03','Найдите направление','Запишите направление по-английски.','b03-transfer',['right','on the right','on your right'],'On your right — справа.'),
    write('b03-x04','Сумка в новом салоне','Спросите, можно ли положить вашу сумку сюда.',permission('put my bag here'),'Could I put my bag here?'),
    speak('b03-x05','Вопрос экипажу','Спросите вслух, где ряд 18.',[...where('row 18'),...where('row eighteen')],'Where is row eighteen?'),
  ],
  threshold:3,key:['b03-x02'],
  review:[
    write('b03-r01','Ряд в кинотеатре','Спросите, где пятый ряд.',[...where('row five'),...where('row 5')],'Where is row five?'),
    gap('b03-r02','Покажите на свой билет: This is ___ ticket.','my','My ticket — мой билет.'),
    write('b03-r03','Свободное место в автобусе','Попросите разрешения встать здесь.',permission('stand here'),'Can I stand here? После can форма глагола без to.'),
  ],
});

const onPlane=lesson({
  id:'on-the-plane',title:'On the Plane',ru:'На борту',time:'22–26',prerequisites:['просьбы','a/an','Can I + verb'],
  goal:'Закажите напиток и попросите плед. Поймите, что может предложить экипаж.',
  intro:study('p04-recap','С разрешения к просьбе','В Boarding вы спрашивали: Can I sit here? Чтобы попросить предмет, используйте Can I have…? Вспомните, как попросить талон или место.'),
  audio:['p04-01'],
  lexicon:[
    ['water','вода','Can I have some water?'],['juice','сок','A glass of juice, please.'],['tea','чай','Would you like some tea?'],
    ['coffee','кофе','Can I have some coffee?'],['blanket','плед','Could I have a blanket?'],['still','без газа','Still water, please.'],
    ['sparkling','с газом','I would like sparkling water.'],['a glass of','стакан чего-либо','A glass of water.']
  ],
  grammar:'Для понимания: anything else — что-нибудь ещё, something to drink — что-нибудь выпить.\n\nSome естественно в просьбе или предложении: Can I have some water? Would you like some tea? Any нейтрально в обычном вопросе и отрицании: Do you have any blankets? We don’t have any blankets.\n\nWater обычно неисчисляемое: some water или a glass of water. Для предмета нужен артикль: a blanket. Could I have…? — мягкая просьба. Сравните: Could I have a blanket? Could I have some coffee? Could I have a glass of juice?',
  training:[
    heard('p04-t01','Вода из диалога','Какую воду заказали? Ответьте по-английски.','p04-01',['still','still water'],'Still water — вода без газа.'),
    heard('p04-t02','Добавьте к заказу','Что дополнительно попросил пассажир?','p04-01',['a blanket','blanket'],'Blanket — плед.'),
    {id:'p04-t03',type:'match',title:'Найдите соответствия',prompt:'Соотнесите предмет со словом. Символы обозначают чай, сок, плед и воду.',pairs:[
      {icon:'tea',en:'tea',ru:'чай'},{icon:'juice',en:'juice',ru:'сок'},{icon:'blanket',en:'blanket',ru:'плед'},{icon:'water',en:'water',ru:'вода'}],explanation:'Tea — чай, juice — сок, blanket — плед, water — вода.'},
    gap('p04-t04','Can I have ___ water? Вставьте some, a или an.','some','Water обычно неисчисляемое, поэтому some water.'),
    gap('p04-t05','Do you have ___ blankets?',['any','some'],'Any нейтрально, some возможно при ожидании положительного ответа.'),
    build('p04-t06','water glass please of A','A glass of water, please.','Of соединяет меру и напиток.'),
    write('p04-t07','Попросите плед','«Можно мне плед, пожалуйста?»',request('a blanket'),'Blanket — исчисляемое: a blanket.'),
    heard('p04-t08','Ответ экипажа','Запишите предложение.','p04-dict',["We don't have any blankets.","We do not have any blankets."],'Don’t have any означает «нет».'),
    speak('p04-t09','Стакан сока','Попросите стакан сока.',request('a glass of juice'),'A glass of juice.'),
    choice('p04-t10','Прочитайте меню','Tea, coffee, still water, sparkling water. Выберите воду с газом.',['coffee','still water','sparkling water'],'sparkling water','Sparkling — с газом.'),
  ],
  mission:[
    reply('p04-m01','Выберите чай','Закажите чай.','p04-drink',[...request('some tea'),'Tea, please.','I would like tea.'],'Some tea или коротко Tea, please.'),
    reply('p04-m02','Откажитесь от молока','Вежливо откажитесь.','p04-milk',thanks,'No, thank you — вежливый отказ.'),
    reply('p04-m03','Попросите плед','Ответьте просьбой о пледе.','p04-else',request('a blanket'),'Could I have a blanket, please?'),
    choice('p04-m04','Поймите отказ','Выберите уместное действие.',['Поблагодарить','Требовать оплату','Назвать ряд'],'Поблагодарить',"That's fine, thank you.",{audio:'p04-sorry'}),
  ],
  transfer:[
    reply('p04-x01','Вода для другого пассажира','Другой пассажир предпочитает воду с газом. Ответьте экипажу.','p04-water',['Sparkling, please.','Sparkling water, please.',...request('sparkling water')],'Sparkling, please.'),
    write('p04-x02','Новый заказ','Напишите короткую просьбу о соке.',[...request('some juice'),...request('a glass of juice'),'Juice, please.'],'Could I have some juice?'),
    write('p04-x03','Есть ли пледы?','Спросите, есть ли пледы на борту.',['Do you have any blankets?','Do you have some blankets?','Are there any blankets?','Do you have a blanket?'],'В обычном вопросе подходит any.'),
    choice('p04-x04','Выберите замену','Сок закончился. Что можно заказать?',['juice','tea','water'],['tea','water'],'В наличии только чай или вода.',{audio:'p04-only'}),
    speak('p04-x05','Уточните вслух','Произнесите вопрос о наличии пледов.',['Do you have any blankets?','Are there any blankets?'],'Do you have any blankets?'),
  ],
  threshold:3,key:['p04-x02','p04-x04'],
  review:[
    write('p04-r01','Заказ в кафе','Попросите стакан воды.',request('a glass of water'),'A glass of water.'),
    gap('p04-r02','В кофейне нет стаканов: We don’t have ___ glasses.','any','После отрицания обычно используется any.'),
    write('p04-r03','Заказ кофе','Попросите кофе с помощью Could I have…?',['Could I have some coffee?','Could I have a coffee?','Could I have coffee?'],'Could I have some coffee?'),
  ],
});

const alex='Учебная карточка: Alex Green · Warsaw · holiday · 7 days · Park Hotel.';
const sam='Учебная карточка: Sam Lee · Prague · business · 3 days · River Hotel.';
const passportControl=lesson({
  id:'passport-control',title:'Passport Control',ru:'Паспортный контроль',time:'23–27',prerequisites:['числа','I have','Where','to be'],
  goal:'Ответьте на вопросы сотрудника по вымышленной карточке путешественника.',
  intro:study('pc05-recap','После прилёта','Вспомните: My boarding pass, your seat, I have a passport. Здесь используйте только вымышленные сведения из карточки.'),
  audio:['pc05-01'],
  lexicon:[
    ['name','имя','My name is Alex.'],['live','жить','I live in Warsaw.'],['visit','визит','This is a short visit.'],
    ['holiday','отпуск','I am here on holiday.'],['business','деловая поездка','I am here on business.'],['day','день','For seven days.'],
    ['week','неделя','For two weeks.'],['hotel','гостиница','At the Park Hotel.'],['for','в течение','For three days.']
  ],
  grammar:'Для понимания: purpose — цель, staying — временно находиться где-либо. How long are you staying? — На сколько вы приехали?\n\nI am / I’m + имя или состояние: I’m Alex. I’m here on holiday. С глаголом live форму am опускают: I live in Warsaw. Сравните: I am Alex. I live in Warsaw. Do you live in London? Ошибка: I am live in Warsaw.\n\nFor + срок: for seven days, for two weeks, for one night. In ставится перед городом, at — перед конкретным местом: in Warsaw, at the Park Hotel.',
  training:[
    heard('pc05-t01','Имя путешественника','Запишите полное имя.','pc05-01','Alex Green','What’s your name? — вопрос об имени.'),
    heard('pc05-t02','Срок поездки','Запишите срок.','pc05-01',duration('seven','7','days'),'For seven days.'),
    choice('pc05-t03','Цель визита',alex+' Какова цель?',['Работа','Отпуск','Учёба'],'Отпуск','Holiday — отпуск.'),
    gap('pc05-t04','I ___ Alex.','am','Для имени используйте I am.'),
    gap('pc05-t05','I ___ in Warsaw.','live','Live — смысловой глагол, am не нужен.'),
    build('pc05-t06','weeks For two','For two weeks.','For ставится перед сроком.'),
    write('pc05-t07','Объясните цель','Скажите, что вы здесь в отпуске.',holiday,'On holiday — устойчивый оборот.'),
    heard('pc05-t08','Город проживания','Запишите полное предложение.','pc05-dict','I live in Warsaw.','In + город.'),
    speak('pc05-t09','Представьтесь',alex,name('Alex Green'),'В диалоге допустим короткий ответ.'),
    write('pc05-t10','Гостиница Park','Ответьте, где вы остановились.',stay('Park'),'At + конкретная гостиница.'),
  ],
  mission:[
    reply('pc05-m01','Первый вопрос',alex,'pc05-name',name('Alex Green'),'My name is Alex Green.'),
    reply('pc05-m02','Город',alex,'pc05-live',living('Warsaw'),'I live in Warsaw.'),
    reply('pc05-m03','Цель',alex,'pc05-purpose',holiday,'I am here on holiday.'),
    reply('pc05-m04','Продолжительность',alex,'pc05-long',duration('seven','7','days'),'For seven days.'),
    reply('pc05-m05','Место проживания',alex,'pc05-hotel',stay('Park'),'At the Park Hotel.'),
  ],
  transfer:[
    reply('pc05-x01','Цель новой поездки',sam,'pc05-purpose',business,'On business — с деловой целью.'),
    reply('pc05-x02','Новый срок',sam,'pc05-long',duration('three','3','days'),'For three days.'),
    reply('pc05-x03','Новая гостиница',sam,'pc05-hotel',stay('River'),'At the River Hotel.'),
    reply('pc05-x04','Другой город',sam,'pc05-live',living('Prague'),'I live in Prague.'),
    speak('pc05-x05','Срок вслух',sam,duration('three','3','days'),'For three days.',{audio:'pc05-long'}),
    speak('pc05-x06','Гостиница вслух',sam,stay('River'),'At the River Hotel.',{audio:'pc05-hotel'}),
  ],
  threshold:3,key:['pc05-x01','pc05-x02'],
  review:[
    write('pc05-r01','Знакомство в гостинице','Вы Миа и живёте в Берлине. Сообщите, где живёте.',living('Berlin'),'I live in Berlin.'),
    gap('pc05-r02','Вы представляете себя: I ___ Mia.','am','I am + имя. Сравните: I live in Berlin.'),
    write('pc05-r03','Продлите проживание','Сообщите, что останетесь на две недели.',duration('two','2','weeks'),'For two weeks.'),
  ],
});

const bags='A: small blue, red tag. B: large blue, red tag. C: large black, red tag.';
const lost='Ваша сумка: small black bag, yellow tag. A: small black, red tag. B: large black, yellow tag. C: small black, yellow tag.';
const blue=["It's large and blue.",'My suitcase is large and blue.','A large blue suitcase.','Large and blue.'];
const redTag=['It has a red tag.','Yes, it has a red tag.','My suitcase has a red tag.','A red tag.','Yes, a red tag.'];
const mine=["Yes, that's mine.","That's mine.","It's mine.",'Yes, it is.'];
const baggage=lesson({
  id:'baggage-claim',title:'Baggage Claim',ru:'Получение багажа',time:'22–26',prerequisites:['my/your','this/that','множественное число','have'],
  goal:'Опишите чемодан и опознайте его по нескольким признакам.',
  intro:study('bc06-recap','Бирка после полёта','Вспомните отличие my suitcase от your suitcase и формы one suitcase / two suitcases. Сохраните бирку, чтобы сверить багаж.'),
  audio:['bc06-01'],
  lexicon:[
    ['large','большой','A large bag.'],['small','маленький','A small suitcase.'],['blue','синий','It is blue.'],
    ['black','чёрный','It is black.'],['red','красный','A red tag.'],['tag','бирка','It has a red tag.'],
    ['handle','ручка','It has a long handle.'],['suitcase','чемодан','This is my suitcase.'],['mine','мой, моё','That is mine.'],
  ],
  grammar:'Для понимания: baggage claim — выдача багажа, carousel — багажная лента.\n\nПрилагательное ставится перед предметом или после be: a blue suitcase, my suitcase is blue, two blue suitcases. Ошибка: two blues suitcases. Цвет не меняется во множественном числе.\n\nMy требует предмета после себя, mine заменяет его: This is my suitcase. That one is mine. Is that bag yours? Does it have…? — шаблон вопроса о детали. Ответ: It has a red tag.',
  training:[
    heard('bc06-t01','Цвет чемодана','Напишите цвет из диалога.','bc06-01','blue','Blue — синий.'),
    heard('bc06-t02','Цвет бирки','Напишите цвет бирки.','bc06-01','red','Red tag — красная бирка.'),
    build('bc06-t03','blue suitcase large a','a large blue suitcase','Размер обычно ставят перед цветом.'),
    gap('bc06-t04','My suitcase ___ black.','is','Для описания здесь нужно is.'),
    gap('bc06-t05','That one is ___. Выберите по смыслу my или mine.','mine','После mine предмет не называют.'),
    choice('bc06-t06','Два красных чемодана','Выберите грамматически правильное сочетание.',['two reds suitcases','two red suitcases','two red suitcase'],'two red suitcases','Меняется существительное, не цвет.'),
    write('bc06-t07','У чемодана красная бирка','Сообщите о бирке сотруднику.',redTag,'С it / my suitcase употребляется has.'),
    heard('bc06-t08','Запишите описание','Запишите всё предложение.','bc06-dict',["It's small and black.",'It is small and black.'],'And соединяет два признака.'),
    speak('bc06-t09','Чужая вещь','Вежливо скажите, что это не ваш чемодан.',["No, it isn't mine.","No, that's not mine.","No, it's not mine."],'Mine употребляется самостоятельно.'),
    choice('bc06-t10','Три похожих чемодана',bags+' Найдите large blue with a red tag.',['A','B','C'],'B','В варианте B совпадают все три признака.'),
  ],
  mission:[
    reply('bc06-m01','Опишите чемодан','Ваш чемодан большой и синий.','bc06-describe',blue,'Large and blue — большой и синий.'),
    reply('bc06-m02','Опишите бирку','Бирка красная.','bc06-tag',redTag,'It has a red tag.'),
    choice('bc06-m03','Укажите чемодан',bags+' Выберите свой.',['A','B','C'],'B','Большой синий чемодан с красной биркой — B.'),
    reply('bc06-m04','Подтвердите принадлежность','Подтвердите, что это ваша вещь.','bc06-yours',mine,'That’s mine. Mine заменяет my suitcase.'),
  ],
  transfer:[
    reply('bc06-x01','Потерянная сумка',lost+' Опишите размер и цвет.','bc06-look',["It's small and black.",'My bag is small and black.','A small black bag.','Small and black.'],'Small and black — маленькая и чёрная.'),
    write('bc06-x02','Цвет новой бирки',lost+' Уточните, какая у вашей сумки бирка.',['It has a yellow tag.','My bag has a yellow tag.','A yellow tag.','The tag is yellow.'],'A yellow tag — жёлтая бирка.'),
    choice('bc06-x03','Выберите потерянную вещь',lost,['A','B','C'],'C','Совпадают размер, цвет сумки и цвет бирки.'),
    write('bc06-x04','Заберите вещь','Напишите, что это ваше.',mine.slice(0,3),'That’s mine.'),
  ],
  threshold:3,key:['bc06-x03'],
  review:[
    write('bc06-r01','Зонт у стойки отеля','Опишите небольшой красный зонт.',['A small red umbrella.','It is small and red.','My umbrella is small and red.'],'Размер перед цветом: a small red umbrella.'),
    gap('bc06-r02','Скажите о своей вещи: That one is ___.','mine','Mine без предмета, my umbrella — с предметом.'),
    gap('bc06-r03','Две чёрные сумки: two ___ bags.','black','Black не меняется во множественном числе.'),
  ],
});

const scheduleA='Bus £6, 16:10 → 17:00. Train £12, 16:15 → 16:40. Taxi £35, 16:05 → 16:30. Бюджет £15, прибыть до 16:50.';
const scheduleB='Bus £7, 17:00 → 17:35. Train £18, 17:05 → 17:20. Taxi £30, 17:00 → 17:15. Бюджет £10, прибыть до 17:45.';
const cityTicket=[...request('one ticket to the city centre'),...request('a ticket to the city centre'),'One ticket to the centre, please.'];
const transfer=lesson({
  id:'airport-transfer',title:'Airport Transfer',ru:'Транспорт из аэропорта',time:'23–27',prerequisites:['время','направления','числа','Can I have'],
  goal:'Прочитайте расписание, спросите цену и купите подходящий билет.',
  intro:study('tr07-recap','От табло к расписанию','В Find Your Gate вы слышали время и номер выхода. Теперь вспомните, как сказать 14:45, и примените тот же навык к отправлению поезда.'),
  audio:['tr07-01'],
  lexicon:[
    ['train','поезд','Take the train.'],['bus','автобус','Go by bus.'],['ticket','билет','One ticket, please.'],
    ['city centre','центр города','A ticket to the city centre.'],['pound','фунт','It is twelve pounds.'],['next','следующий','The next bus.'],
    ['leave','отправляться','The bus leaves at five.'],['by','на (о виде транспорта)','By train.'],['to / from','в / из','From the airport to London.'],
  ],
  grammar:'Для понимания: single ticket — в одну сторону, return ticket — туда и обратно, platform — платформа.\n\nHow much is a ticket? У одного билета is, у нескольких are: How much are two tickets? Можно также How much does a ticket cost?\n\nTo — куда, from — откуда: a ticket to London, a train from the airport. Сравните: I go by train. I take the train. The train leaves at four fifteen. После by артикль не нужен, at ставится перед временем.',
  training:[
    heard('tr07-t01','Цена билета','Укажите цену билета на поезд.','tr07-01',['£12','12','12 pounds','twelve pounds'],'Twelve pounds — £12.'),
    heard('tr07-t02','Отправление после полудня','Во сколько отправляется поезд?','tr07-01',['16:15','4:15 pm','four fifteen pm','four fifteen'],'Four fifteen p.m. — 16:15.'),
    gap('tr07-t03','How much ___ a ticket?','is','Ticket в единственном числе.'),
    gap('tr07-t04','a ticket ___ the city centre','to','To показывает направление.'),
    build('tr07-t05','train can by go I','I can go by train.','By train без артикля.'),
    write('tr07-t06','Цена автобуса','Спросите, сколько стоит билет на автобус.',price('a bus ticket'),'How much is a bus ticket?'),
    choice('tr07-t07','Сравните транспорт',scheduleA,['Bus','Train','Taxi'],'Train','Поезд укладывается в бюджет и прибывает до 16:50.'),
    heard('tr07-t08','Отправление поезда','Запишите предложение.','tr07-dict',['The next train leaves at four fifteen.','The next train leaves at 4:15.','The next train leaves at 16:15.'],'Leaves — отправляется.'),
    speak('tr07-t09','Билет до центра','Попросите один билет до центра.',cityTicket,'One ticket + to the city centre.'),
    write('tr07-t10','На автобусе','Сообщите, что вы можете поехать на автобусе.',['I can go by bus.','I can take the bus.'],'By bus / take the bus.'),
  ],
  mission:[
    choice('tr07-m01','У кассы',scheduleA,['Bus','Train','Taxi'],'Train','Поезд подходит по цене и времени.'),
    reply('tr07-m02','Уточните цену','Спросите цену билета на поезд.','tr07-help',price('a train ticket'),'How much is a train ticket?'),
    reply('tr07-m03','Купите один билет','Цена подходит. Попросите билет до центра.','tr07-price',cityTicket,'One ticket to the city centre, please.'),
    heard('tr07-m04','Найдите платформу','Запишите номер платформы.','tr07-platform',['3','three','platform 3','platform three'],'Platform three — третья платформа.'),
    study('tr07-m05','Учебный билет','Сохраните билет, чтобы свериться перед отправлением.',{travelTicket:{vehicle:'Train',destination:'City centre',price:12,time:'16:15',platform:3}}),
  ],
  transfer:[
    choice('tr07-x01','Новое расписание',scheduleB,['Bus','Train','Taxi'],'Bus','Автобус стоит £7 и прибывает вовремя.'),
    write('tr07-x02','Цена нового билета',scheduleB+' Вы выбрали автобус. Спросите цену билета.',price('a bus ticket'),'How much is a bus ticket? В расписании — £7.'),
    write('tr07-x03','Билет на автобус','Попросите один билет до центра.',[...cityTicket,...request('a bus ticket to the city centre')],'A ticket to the city centre.'),
    heard('tr07-x04','Отправление автобуса','Запишите время отправления в вечернем контексте.','tr07-bus',['17:00','5:00 pm','five pm',"five o'clock","five o'clock pm",'5 pm'],'Five o’clock p.m. — 17:00.'),
  ],
  threshold:3,key:['tr07-x01','tr07-x02'],
  review:[
    write('tr07-r01','Касса экскурсии','Спросите, сколько стоит билет на экскурсию.',[...price('a ticket'),...price('a tour ticket'),'How much is a ticket for the tour?'],'How much is a tour ticket?'),
    gap('tr07-r02','The tour leaves ___ six thirty.','at','At ставится перед временем.'),
    gap('tr07-r03','Составьте маршрут от вокзала: a bus ___ the station to the museum.','from','From указывает исходную точку.'),
  ],
});

const alexStay='Учебная бронь: Alex Green, 12–14 May, 2 nights, breakfast included.';
const samStay='Учебная бронь: Sam Lee, 3 nights, River Hotel.';
const hourRange=['07:00–10:00','7:00 to 10:00','07:00 to 10:00','from seven to ten','seven to ten','from 7 to 10','7 to 10'];
const hotel=lesson({
  id:'hotel-check-in',title:'Hotel Check-in',ru:'Заселение',time:'24–28',prerequisites:['I have','имя','время','Where is','Can I have'],
  goal:'Заселитесь по вымышленной брони, уточните завтрак и найдите номер.',
  intro:study('h08-recap','От вокзала к гостинице','Вспомните: I have a passport. I am staying at the Park Hotel. Сегодня вы используете I have для брони, а Where is для поиска лифта.'),
  audio:['h08-01'],
  lexicon:[
    ['reservation','бронь','I have a reservation.'],['room','номер','Your room is 204.'],['key','ключ','Here is your room key.'],
    ['night','ночь','For two nights.'],['breakfast','завтрак','Is breakfast included?'],['included','включено','Breakfast is included.'],
    ['floor','этаж','On the second floor.'],['lift','лифт','Where is the lift?'],['reception','стойка регистрации','Ask at reception.'],
  ],
  grammar:'Для понимания: under the name — на имя, check-out — выезд.\n\nI have a reservation — у меня бронь. For two nights — на две ночи. Is breakfast included? — готовый вопрос о завтраке. From seven to ten — с семи до десяти.\n\nThere is + один объект, there are + несколько. There is a lift. There are two lifts. There is a problem. Ошибка: There are a lift. В Британии ground floor — уровень входа, first floor — этаж над ним. Следуйте указателям отеля.',
  training:[
    heard('h08-t01','Срок брони','На сколько ночей забронирован номер?','h08-01',['two','2',...duration('two','2','nights')],'For two nights — на две ночи.'),
    heard('h08-t02','Часы завтрака','Запишите оба времени.','h08-01',hourRange,'From seven to ten — с 07:00 до 10:00.'),
    choice('h08-t03','Дата выезда',alexStay+' Когда выезжает гость?',['12 May','13 May','14 May'],'14 May','Дата окончания брони — 14 мая.'),
    gap('h08-t04','I have ___ reservation.','a','Reservation — исчисляемое слово.'),
    gap('h08-t05','There ___ a lift.','is','Один объект: there is.'),
    gap('h08-t06','There ___ two lifts.','are','Несколько объектов: there are.'),
    build('h08-t07','included breakfast Is','Is breakfast included?','В вопросе is ставится перед breakfast.'),
    write('h08-t08','Назовите бронь',alexStay+' Сообщите, что бронь на имя Alex Green.',booking('Alex Green'),'Подходят reservation или booking.'),
    heard('h08-t09','Этаж вашего номера','Запишите полную реплику.','h08-dict',['Your room is on the second floor.','Your room is on the 2nd floor.'],'On + этаж.'),
    speak('h08-t10','Найдите лифт','Спросите, где находится лифт.',lift,'Lift и elevator — допустимые варианты.'),
  ],
  mission:[
    reply('h08-m01','Предъявите бронь',alexStay,'h08-booking',booking('Alex Green'),'I have a reservation under the name Alex Green.'),
    reply('h08-m02','Назовите срок',alexStay,'h08-nights',duration('two','2','nights'),'For two nights.'),
    write('h08-m03','Уточните про завтрак','Спросите, включён ли завтрак.',breakfast,'Is breakfast included?'),
    heard('h08-m04','Номер на карточке','Укажите номер комнаты.','h08-key',['204','room 204','two oh four'],'Номер 204.'),
    heard('h08-m05','Этаж на карточке','Укажите этаж.','h08-key',['second','second floor','on the second floor','2nd floor','2'],'Second floor — этаж с обозначением 2.'),
    heard('h08-m06','Время на карточке','Укажите время завтрака.','h08-key',hourRange,'From seven to ten.'),
    write('h08-m07','Уточните про лифт','Спросите, где находится лифт.',lift,'Where is the lift?'),
  ],
  transfer:[
    write('h08-x01','Бронь на другое имя',samStay+' Укажите имя и срок брони в ответе сотруднику.',
      booking('Sam Lee').flatMap(x=>[x+' For three nights.',x+' Three nights.',x.slice(0,-1)+' for three nights.',x.slice(0,-1)+' for 3 nights.']),
      'I have a reservation under the name Sam Lee. For three nights.'),
    heard('h08-x02','Новая комната','Запишите номер комнаты.','h08-other',['315','room 315','three fifteen','three one five'],'Номер 315.'),
    heard('h08-x03','Новый этаж','Укажите этаж по-английски.','h08-other',['third','third floor','the third floor','on the third floor','3rd floor'],'Third floor.'),
    choice('h08-x04','Статус завтрака','Включён ли завтрак?',['Включён','Не включён','Не упомянут'],'Не включён','Breakfast is not included.',{audio:'h08-other'}),
    write('h08-x05','Спросите дорогу','Самостоятельно спросите, где находится лифт.',lift,'Where is the lift?'),
  ],
  threshold:4,key:['h08-x01','h08-x02','h08-x04'],
  review:[
    gap('h08-r01','Вы смотрите жильё: There ___ two bedrooms.','are','Для двух спален: there are.'),
    gap('h08-r02','Часы работы стойки: from seven ___ ten.','to','From… to… означает «с… до…».'),
    write('h08-r03','Завтрак в другом отеле','Уточните, включён ли завтрак в цену.',breakfast,'Is breakfast included in the price?'),
  ],
});

export const welcomeMissions=[boarding,onPlane,passportControl,baggage,transfer,hotel];

export const firstMissionReviews = {
  'check-in':[
    write('ci-r01','Стойка хранения','Скажите, что у вас два рюкзака.',['I have two backpacks.','I have 2 backpacks.'],'После two нужна форма backpacks.',{skill:'Множественное число'}),
    write('ci-r02','Свободное место в поезде','Попросите место у прохода.',request('an aisle seat'),'An aisle seat — место у прохода.',{skill:'Просьба о месте'}),
  ],
  gate:[
    write('g-r01','Дорога к платформе','Спросите, где платформа четыре.',[...where('platform four'),...where('platform 4')],'Where is platform four?',{skill:'Как спросить дорогу'}),
    gap('g-r02','В музее: Turn ___ at the stairs. (Поверните налево у лестницы.)','left','Turn left — поверните налево.'),
  ]
};

const exam = (id,title,after,threshold,variants) => ({id,title,ru:'Контрольная работа',after,threshold,
  variants:variants.map(({tasks,key})=>({key,stages:[stage('Контрольная работа',
    tasks.map(step=>({...step,assessment:true,skill:step.skill??title}))) ]})),
});
const partOne = (variant,flight,oldGate,newGate,seat,row,water,drink,gateAudio,waterAudio) => {
  const id='cp04-'+variant;
  const card='Посадочный талон: '+flight+' · gate '+oldGate+' · boarding '+(variant==='a'?'09:20':'11:35')+' · seat '+seat+'.';
  const gates=['E2','D9','B7','F6'];
  return {
    key:[id+'-target'],
    tasks:[
      choice(id+'-read-gate','Прочитайте выход',card+' Какой выход напечатан на талоне?',gates,oldGate,'На талоне указан '+oldGate+'.'),
      choice(id+'-read-seat','Прочитайте место',card+' Какое место указано?',['11C',seat,'4B'],seat,'На талоне указано '+seat+'.'),
      heard(id+'-listen-gate','Изменение выхода','Запишите новый выход из объявления.',gateAudio,newGate,'Выход изменился на '+newGate+'.'),
      heard(id+'-listen-water','Уточните тип воды','Пассажиру нужна вода '+(water==='still'?'без газа':'с газом')+'. Ответьте экипажу по-английски.',waterAudio,[water,water+' water',water+', please.'],'Нужный тип воды: '+water+'.'),
      write(id+'-write-seat','Попросите место','Письменно попросите место '+(variant==='a'?'у прохода':'у окна')+'.',request(variant==='a'?'an aisle seat':'a window seat'),'Пример: '+request(variant==='a'?'an aisle seat':'a window seat')[0]),
      write(id+'-write-drink','Попросите напиток','Письменно попросите стакан '+(drink==='water'?'воды':'сока')+'.',request('a glass of '+drink),'Используйте a glass of '+drink+'.'),
      speak(id+'-speak','Вопрос о ряде','Устно спросите, где ряд '+row+'.',[...where('row '+row),...where('row '+(row===8?'eight':'six'))],'Where is row '+row+'?'),
      choice(id+'-target','Найдите рейс и место','По талону и услышанному объявлению выберите пару «новый выход + ваше место».',
        [oldGate+' / '+seat,newGate+' / 11C',newGate+' / '+seat],newGate+' / '+seat,'Новый выход '+newGate+', ваше место '+seat+'.'),
    ],
  };
};
const partTwo = (variant,person,city,nights,room,excluded,bag,transport,time,timeWords,cost,bagAudio,busAudio) => {
  const id='cp08-'+variant;
  const numWord=nights===3?'three':'four';
  const card='Бронь: '+person+' · '+nights+' nights · room '+room+' · breakfast '+(excluded?'excluded':'included')+'.';
  const otherPrice=cost+8;
  const status=excluded?'Не включён':'Включён';
  const purpose=transport+' / '+nights+' / '+status.toLowerCase();
  return {
    key:[id+'-target'],
    tasks:[
      choice(id+'-read-nights','Прочитайте срок',card+' Сколько ночей в брони?',['2','3','4'],String(nights),'Забронировано '+nights+' ночи.'),
      choice(id+'-read-breakfast','Прочитайте условия',card+' Входит ли завтрак?',['Включён','Не включён','Не указано'],status,'В брони указано '+(excluded?'breakfast excluded.':'breakfast included.')),
      choice(id+'-listen-bag','Опознайте багаж','Выберите описание, совпадающее с объявлением.',['small black, red tag',bag,'large green, white tag'],bag,'Совпадают три признака: '+bag+'.',{audio:bagAudio}),
      heard(id+'-listen-time','Узнайте время','Запишите время отправления. Речь идёт о вечере.',busAudio,[time,timeWords,timeWords+' pm',variant==='a'?'6:15 pm':'7:20 pm'],'Отправление в '+time+'.'),
      heard(id+'-listen-cost','Узнайте цену','Запишите цену билета в фунтах.',busAudio,[String(cost),'£'+cost,cost+' pounds',(cost===8?'eight':'nine')+' pounds'],'Цена £'+cost+'.'),
      write(id+'-write-city','Сообщите город','У путешественника '+person+' домашний город '+city+'. Напишите от его имени, где он живёт.',living(city).slice(0,2), 'I live in '+city+'.'),
      write(id+'-write-fare','Уточните цену','Напишите вопрос о цене билета.',price('a ticket'),'How much is a ticket?'),
      write(id+'-write-breakfast','Уточните питание','Письменно спросите, включён ли завтрак.',breakfast,'Is breakfast included?'),
      speak(id+'-speak-name','Представьтесь вслух',card,name(person),'My name is '+person+'.'),
      speak(id+'-speak-stay','Назовите срок вслух',card,duration(numWord,String(nights),'nights'),'For '+numWord+' nights.'),
      choice(id+'-target','Примите решение','Бюджет £10. '+transport+' £'+cost+', Train £'+otherPrice+'. Выберите транспорт, срок проживания и статус завтрака по своей брони.',
        ['Train / '+nights+' / '+status.toLowerCase(),purpose,transport+' / 2 / '+(excluded?'включён':'не включён')],purpose,'Подходит '+transport+'. Срок '+nights+' ночи. Завтрак: '+status.toLowerCase()+'.'),
    ],
  };
};
export const welcomeCheckpoints=[
  exam('welcome-check-04','Контрольная 1 · Новый рейс','on-the-plane',.75,[
    partOne('a','EM512','D9','E2','8A',8,'still','water','cp04-gate-a','p04-water'),
    partOne('b','EM637','F6','B7','6C',6,'sparkling','juice','cp04-gate-b','cp04-water-b'),
  ]),
  exam('welcome-check-08','Контрольная 2 · Прибытие','hotel-check-in',.75,[
    partTwo('a','Casey Morgan','Madrid',3,102,true,'small green, white tag','Bus','18:15','six fifteen',8,'cp08-bag-a','cp08-bus-a'),
    partTwo('b','Robin Taylor','Lisbon',4,306,false,'large black, yellow tag','Coach','19:20','seven twenty',9,'cp08-bag-b','cp08-bus-b'),
  ]),
];
