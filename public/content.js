import { welcomeMissions } from './lessons/welcome.js';
export { firstMissionReviews, welcomeCheckpoints } from './lessons/welcome.js';

// The first answer is a model response. Other entries are equivalent replies
// in this situation and may also be used for offline checking.
const passportReplies = [
  'Here you are.', 'Here you go.', 'Here it is.', 'Here is my passport.',
  'Of course. Here you are.', 'Sure, here you go.', 'This is my passport.',
];
const oneBag = [
  'I have one suitcase.', 'I have a suitcase.', "I've got one suitcase.",
  'Yes, I do. I have one suitcase.', 'Yes, one suitcase.', 'One suitcase.',
  'I have one bag.', "I'm checking one suitcase.", 'Just one suitcase.',
];
const twoBags = [
  'I have two suitcases.', "I've got two suitcases.", 'Two suitcases.',
  'Yes, I have two suitcases.', "I'm checking two suitcases.", 'I have two bags.',
  'Two bags.', "I'd like to check in two suitcases.", 'There are two suitcases.',
];

function requestSeat(seat) {
  return [
    `I'd like ${seat} seat, please.`, `I would like ${seat} seat.`,
    `Can I have ${seat} seat?`, `Could I have ${seat} seat, please?`,
    `May I have ${seat} seat?`, `${seat} seat, please.`,
    `I prefer ${seat} seat.`, `I would prefer ${seat} seat.`,
    `Can I get ${seat} seat?`, `I'd like ${seat} seat.`,
  ];
}

const windowReplies = [
  ...requestSeat('a window'), 'By the window, please.', "I'd like to sit by the window.",
];
const aisleReplies = [
  ...requestSeat('an aisle'), 'On the aisle, please.', "I'd like to sit on the aisle.",
];

const directionRequests = [
  'How can I get there?', 'How do I get there?', 'How can I get to gate B12?',
  'How do I get to gate B12?', 'Could you show me the way?',
  'Can you tell me how to get there?', 'Which way is it?',
];
const gateRequests = gate => [
  `Where is gate ${gate}?`, `Where's gate ${gate}?`,
  `Excuse me, where is gate ${gate}?`, `Where can I find gate ${gate}?`,
  `Could you tell me where gate ${gate} is?`, `How can I get to gate ${gate}?`,
];
const flightBoard = (londonGate, londonTime) => [
  {flight: 'EM240', city: 'Dublin', time: '14:30', gate: 'A6'},
  {flight: 'NC218', city: 'Paris', time: '14:40', gate: 'B2'},
  {flight: 'EM204', city: 'London', time: londonTime, gate: londonGate},
  {flight: 'NC120', city: 'London', time: '15:20', gate: 'C18'},
];

const checkInWords = [
  {en: 'passport', ru: 'паспорт', example: 'Here is my passport.'},
  {en: 'suitcase', ru: 'чемодан', example: 'I have two suitcases.'},
  {en: 'boarding pass', ru: 'посадочный талон', example: 'Can I have my boarding pass?'},
  {en: 'window seat', ru: 'место у окна', example: "I'd like a window seat."},
  {en: 'aisle seat', ru: 'место у прохода', example: 'Can I have an aisle seat?'},
  {en: 'flight', ru: 'рейс', example: 'My flight is EM204.'},
  {en: 'luggage', ru: 'багаж', example: 'Do you have any luggage?'},
  {en: 'check-in', ru: 'регистрация', example: 'Where is the check-in desk?'},
];

const gateWords = [
  {en: 'gate', ru: 'выход на посадку', example: 'Where is gate B12?'},
  {en: 'departures board', ru: 'табло вылета', example: 'Check the departures board.'},
  {en: 'boarding time', ru: 'время начала посадки', example: 'The boarding time is 2:45 p.m.'},
  {en: 'go straight ahead', ru: 'идите прямо', example: 'Go straight ahead to the café.'},
  {en: 'turn left', ru: 'поверните налево', example: 'Turn left at the café.'},
  {en: 'turn right', ru: 'поверните направо', example: 'Turn right after the café.'},
  {en: 'on your right', ru: 'справа от вас', example: 'The gate is on your right.'},
  {en: 'on your left', ru: 'слева от вас', example: 'The gate is on your left.'},
];

export const missions = [
  {
    id: 'check-in', title: 'Check-in', ru: 'Регистрация на рейс',
    goal: 'Зарегистрируйтесь на рейс EM204 в Лондон, сдайте багаж и получите посадочный талон.',
    stages: [
      {
        title: 'У стойки регистрации',
        steps: [
          {
            id: 'ci-arrival', type: 'choice', title: 'Ваш рейс в Лондон',
            skill: 'Регистрация на рейс',
            prompt: 'У вас паспорт и чемодан. Билет уже куплен, впереди стойки с разными вывесками. Куда идти, чтобы сдать багаж и получить посадочный талон?',
            options: ['Baggage claim', 'Check-in', 'Arrivals'], answers: ['Check-in'],
            hint: 'На билетах регистрацию обозначают словом check-in.',
            explanation: 'Check-in — регистрация перед вылетом. После прилёта багаж забирают в зоне baggage claim.',
          },
        ],
      },
      {
        title: 'Разговор с Майей',
        steps: [
          {
            id: 'ci-listen', type: 'scene', title: 'Перед вами другой пассажир',
            skill: 'Понимание диалога',
            prompt: 'Послушайте разговор у стойки. Какой документ просит Майя? При втором прослушивании обратите внимание на количество вещей и просьбу о месте.',
            lines: ['mayaPassport', 'travelerPassport', 'mayaLuggage', 'travelerBag', 'mayaSeat', 'travelerWindow', 'mayaPass', 'travelerThanks'],
            hint: 'Сначала послушайте целиком, затем повторите по одной реплике за пассажиром.',
            explanation: 'В разговоре три действия: показать паспорт, назвать багаж, выбрать место.',
          },
          {
            id: 'ci-listen-seat', type: 'choice', title: 'Что выбрал пассажир?',
            skill: 'Понимание диалога', audio: 'travelerWindow',
            prompt: 'Прослушайте просьбу пассажира и выберите соответствующее место.',
            options: ['У прохода', 'У окна', 'Посередине'], answers: ['У окна'],
            hint: 'Window — окно. Слово seat означает место в салоне.',
            explanation: 'A window seat — место у окна. An aisle seat — место у прохода.',
          },
          {
            id: 'ci-passport-line', type: 'build', title: 'Передайте документ',
            skill: 'Передача документа', prompt: 'Паспорт у вас в руке. Соберите короткую реплику для момента передачи.',
            tokens: ['are', 'Here', 'you'], answers: ['Here you are.'],
            hint: 'Начните со слова Here. За ним идёт обращение к собеседнику.',
            explanation: 'Here you are говорят, когда передают человеку предмет. Эту фразу можно использовать и за пределами аэропорта.',
          },
        ],
      },
      {
        title: 'Слова и конструкции',
        steps: [
          {
            id: 'ci-vocab', type: 'vocab', title: 'В вашем дорожном словаре',
            skill: 'Лексика аэропорта', words: checkInWords,
            prompt: 'Прочитайте слова и примеры вслух. Попробуйте вспомнить выражения для места у окна и места у прохода, закрыв перевод рукой.',
            hint: 'В aisle буква s не произносится. Слово звучит примерно как «айл».',
            explanation: 'Check-in с дефисом — название регистрации. Глагол пишется раздельно: I want to check in.',
          },
          {
            id: 'ci-match', type: 'match', title: 'Что лежит на стойке?',
            skill: 'Лексика аэропорта', prompt: 'Сопоставьте изображение с английским названием.',
            pairs: [
              {icon: 'book-user', en: 'passport', ru: 'паспорт'},
              {icon: 'luggage', en: 'suitcase', ru: 'чемодан'},
              {icon: 'ticket', en: 'boarding pass', ru: 'посадочный талон'},
            ],
            hint: 'Boarding означает посадку в самолёт.',
            explanation: 'Паспорт подтверждает личность, а boarding pass содержит данные посадки на конкретный рейс.',
          },
          {
            id: 'ci-plural', type: 'gap', title: 'Один или несколько?',
            skill: 'Множественное число', prompt: 'One suitcase — один чемодан. Закончите фразу о двух чемоданах одним словом: I have two ___.',
            answers: ['suitcases'],
            hint: 'К слову suitcase добавьте окончание множественного числа -s.',
            explanation: 'One suitcase, two suitcases. Слово luggage обозначает весь багаж сразу и обычно не имеет формы множественного числа.',
          },
          {
            id: 'ci-question', type: 'build', title: 'Спросите про багаж',
            skill: 'Вопрос с do', prompt: 'Представьте себя на месте Майи. Спросите пассажира, есть ли у него багаж.',
            tokens: ['luggage', 'you', 'Do', 'any', 'have'], answers: ['Do you have any luggage?'],
            hint: 'В вопросе с have перед you появляется Do. Слово any ставят перед luggage.',
            explanation: 'Do you have…? — «У вас есть…?» Короткие ответы повторяют do: Yes, I do или No, I don’t.',
          },
        ],
      },
      {
        title: 'Репетиция у стойки',
        steps: [
          {
            id: 'ci-negative', type: 'write', title: 'Только ручная кладь',
            skill: 'Короткий ответ с do',
            prompt: 'Представьте, что сегодня вы летите без сдаваемого багажа. На вопрос “Do you have any luggage to check in?” дайте короткий отрицательный ответ с do.',
            answers: ["No, I don't.", 'No, I do not.'],
            hint: 'В утвердительном ответе говорят Yes, I do. Для отрицания используйте don’t.',
            explanation: 'No, I don’t — полный короткий ответ. После don’t здесь можно опустить слова, которые уже прозвучали в вопросе.',
          },
          {
            id: 'ci-dictation', type: 'dictation', title: 'Отметка о багаже',
            skill: 'Множественное число', audio: 'checkDictation',
            prompt: 'Пассажир диктует фразу для багажной формы. Запишите по-английски всё, что услышите.',
            answers: ['I have two suitcases.', 'I have 2 suitcases.'],
            hint: 'У числа two звучание совпадает с to. После числа будет форма множественного числа.',
            explanation: 'I have two suitcases. У suitcase в этой фразе слышно окончание множественного числа.',
          },
          {
            id: 'ci-seat-build', type: 'build', title: 'Вежливая просьба',
            skill: 'Просьба о месте', prompt: 'Соберите просьбу о месте у прохода. Начните со слов Can I.',
            tokens: ['seat', 'I', 'please', 'aisle', 'Can', 'an', 'have'],
            answers: ['Can I have an aisle seat, please?', 'Can I please have an aisle seat?'],
            hint: 'После have идут артикль, тип места и слово seat. Aisle начинается с гласного звука.',
            explanation: 'Can I have an aisle seat, please? — вежливая просьба. Вместо Can I have…? также подойдёт I’d like…',
          },
          {
            id: 'ci-voice', type: 'speak', title: 'Попросите место у окна',
            skill: 'Просьба о месте',
            prompt: 'Потренируйтесь произнести просьбу о месте у окна. Прослушайте свою запись и проверьте, слышно ли слово window. Можно ответить письменно.',
            answers: windowReplies, hint: 'Начните с I’d like… или Can I have…',
            explanation: 'I’d like — сокращение от I would like. Это нейтральная вежливая форма просьбы.',
          },
        ],
      },
      {
        title: 'Ваша очередь',
        steps: [
          {
            id: 'ci-hand-passport', type: 'dialogue', title: 'Покажите паспорт',
            skill: 'Передача документа', audio: 'mayaPassport',
            context: 'Maya is checking a passenger in for flight EM204 to London. She has asked to see the passport. The passenger should hand it over politely.',
            prompt: 'Майя приветствует вас и просит паспорт. Передайте его с короткой репликой.',
            answers: passportReplies, hint: 'Вспомните, что сказал другой пассажир, передавая документ.',
            explanation: 'Here you are. Такая реплика завершает действие — сотрудник получил документ.',
          },
          {
            id: 'ci-check-bag', type: 'dialogue', title: 'Сдайте свой чемодан',
            skill: 'Описание багажа', audio: 'mayaLuggage',
            context: 'Maya asks whether the passenger has luggage to check in. The passenger has one suitcase; the quantity should be clear.',
            prompt: 'У вас один чемодан для сдачи в багаж. Ответьте так, чтобы Майя поняла количество.',
            answers: oneBag, hint: 'Назовите число и вещь. После one нужен suitcase в единственном числе.',
            explanation: 'Yes, I do. I have one suitcase. В короткой беседе также естественно сказать Just one suitcase.',
          },
          {
            id: 'ci-choose-seat', type: 'dialogue', title: 'Выберите своё место',
            skill: 'Просьба о месте', audio: 'mayaSeat',
            context: 'Maya offers a window seat or an aisle seat. The traveller wants a window seat.',
            prompt: 'Вы хотите видеть город при посадке. Попросите Майю дать место у окна.',
            answers: windowReplies, hint: 'Майе достаточно услышать тип места.',
            explanation: 'A window seat, please. После вопроса о выборе такая короткая просьба естественна.',
          },
        ],
      },
      {
        title: 'Новые условия',
        steps: [
          {
            id: 'ci-final-bags', type: 'challenge', title: 'Сдайте второй чемодан',
            skill: 'Описание багажа',
            context: 'The passenger decides to check a second suitcase. Explain to Maya in English that there are two suitcases in total.',
            prompt: 'Перед печатью талона вы решили сдать ещё и маленький чемодан. Майя уточняет: “How many suitcases are you checking in?” Назовите новое общее количество.',
            answers: twoBags,
            hint: 'Сколько чемоданов теперь окажется на весах? Назовите число и предмет.',
            explanation: 'I have two suitcases. Майя укажет в бронировании два места багажа.',
          },
          {
            id: 'ci-final-seat', type: 'challenge', title: 'Измените выбор места',
            skill: 'Просьба о месте',
            context: 'The passenger changes their mind and now wants an aisle seat. Ask Maya for the new seat in English.',
            prompt: 'Вам удобнее вставать во время полёта. Майя ещё может изменить бронь. Самостоятельно попросите место у прохода.',
            answers: aisleReplies,
            hint: 'Назовите расположение места так, чтобы сотрудница смогла поменять бронь.',
            explanation: 'Can I have an aisle seat, please? Майя выдаёт место 12C у прохода.',
          },
        ],
      },
      {
        title: 'Ваш посадочный талон',
        steps: [
          {
            id: 'ci-document', type: 'document', kind: 'issue', title: 'Документы готовы',
            skill: 'Чтение посадочного талона',
            prompt: 'Проверьте посадочный талон: рейс EM204 в Лондон, место 12C. Найдите выход и время посадки. Возьмите документ с собой в следующую миссию.',
            hint: 'Gate — выход. Boarding time — время, когда начинается посадка.',
            explanation: 'На талоне указаны A6 и 14:30. В терминале данные могут обновиться.',
          },
        ],
      },
    ],
  },
  {
    id:'gate', title:'Find Your Gate', ru:'Найдите выход на посадку',
    goal:'Сверьте посадочный талон с табло, уточните дорогу и успейте на рейс EM204.',
    stages:[
      {title:'В зале вылета', steps:[
        {id:'g-pass', type:'document', kind:'read', title:'Достаньте посадочный талон', prompt:'Проверьте номер рейса и запомните время посадки. По громкой связи объявляют изменения.', skill:'Чтение посадочного талона'},
        {id:'g-flight', type:'choice', title:'Ваш рейс', prompt:'Какой номер указан на вашем посадочном талоне?', options:['EM240','NC120','EM204'], answers:['EM204'], hint:'Номер напечатан рядом с Flight.', explanation:'Номер рейса помогает отличить ваш самолёт от других рейсов в Лондон.', skill:'Чтение посадочного талона'},
      ]},
      {title:'Объявление', steps:[
        {id:'g-scene', type:'scene', title:'Послушайте объявление', prompt:'Сначала вслушайтесь в общий смысл, затем повторите и запишите новый выход и время. При необходимости откройте текст.', lines:['gateAnnouncement'], skill:'Понимание объявлений'},
        {id:'g-listen', type:'choice', title:'Куда перенесли посадку?', prompt:'Прослушайте объявление и выберите новый выход.', audio:'gateAnnouncement', options:['A6','B12','B2'], answers:['B12'], hint:'После from звучит старый выход, после to — новый.', explanation:'Changed from A6 to B12 означает «перенесён с A6 на B12».', skill:'Понимание объявлений'},
      ]},
      {title:'Время и направления', steps:[
        {id:'g-words', type:'vocab', title:'Слова в терминале', prompt:'Прочитайте примеры вслух. Представьте, что идёте по инструкции.', words:gateWords, skill:'Лексика аэропорта'},
        {id:'g-clock', type:'clock', title:'Когда начинается посадка?', prompt:'Посмотрите на аэропортовые часы. Запишите время словами по-английски.', time:'14:45', answers:['two forty-five pm','two forty-five','a quarter to three','quarter to three','two forty five in the afternoon'], hint:'На часах 14:45. Начните со слова two или скажите, сколько осталось до трёх.', explanation:'Two forty-five p.m. и a quarter to three означают 14:45 в этом контексте.', skill:'Время посадки'},
        {id:'g-build', type:'build', title:'Соберите вопрос', prompt:'Соберите короткий вопрос о местонахождении B12.', tokens:['gate','B12','Where','is'], answers:['Where is gate B12?'], explanation:'После Where в таком вопросе ставят is, затем предмет или место.', skill:'Как спросить дорогу'},
      ]},
      {title:'Репетиция', steps:[
        {id:'g-board', type:'board', title:'Найдите строку своего рейса', prompt:'Нажмите на строку EM204. Сверьте номер рейса, даже если на табло несколько рейсов в Лондон.', target:'B12', rows:flightBoard('B12','14:45'), explanation:'У рейса EM204 теперь выход B12 и время 14:45.', skill:'Чтение табло'},
        {id:'g-dictation', type:'dictation', title:'Запишите инструкцию', prompt:'Запишите английскую реплику сотрудника терминала.', audio:'gateDictation', answers:['Turn left at the café.','Turn left at the cafe.'], hint:'At указывает ориентир, у которого нужно повернуть.', explanation:'Turn left at the café — поверните налево у кафе.', skill:'Понимание направлений'},
        {id:'g-speak', type:'speak', title:'Уточните, как пройти', prompt:'Вы уже знаете номер выхода. Спросите вслух, как туда пройти.', audio:'travelerDirections', answers:directionRequests, hint:'Начните с How и используйте get there.', explanation:'How do I get there? и How can I get there? одинаково подходят к ситуации.', skill:'Как спросить дорогу'},
      ]},
      {title:'Разговор с Лео', steps:[
        {id:'g-ask', type:'dialogue', title:'Спросите сотрудника', prompt:'Вы подошли к сотруднику Лео. Спросите по-английски, где находится выход B12.', context:'Leo works at the airport. The passenger should ask where B12 is.', answers:gateRequests('B12'), hint:'Начните с Where и назовите gate B12.', explanation:'Where is gate B12? — короткий и естественный вопрос.', skill:'Как спросить дорогу'},
        {id:'g-followup', type:'dialogue', title:'Уточните маршрут', prompt:'Лео предложил посмотреть табло. Уточните, как добраться до нужного выхода.', audio:'leoBoard', context:'Leo suggested the departure board. The passenger should ask how to get to gate B12.', answers:directionRequests, explanation:'How can I get there? — «Как мне туда пройти?»', skill:'Как спросить дорогу'},
        {id:'g-route', type:'route', title:'Пройдите до B12', prompt:'Прослушайте Лео. На схеме выберите три действия в порядке, в котором их нужно выполнить.', audio:'leoDirections', directions:['К кафе','Поворот у кафе','Дверь выхода'], path:['straight','left','right'], hint:'Straight — прямо. Затем обращайте внимание на left и right.', explanation:'Идите прямо до кафе, поверните налево и выберите дверь справа.', skill:'Понимание направлений'},
      ]},
      {title:'Новые условия', steps:[
        {id:'g-final-listen', type:'dictation', title:'Ещё одно изменение', prompt:'Прослушайте новое объявление. Запишите только код нового выхода, например A6.', audio:'gateFinal', answers:['C8','C 8','C eight'], explanation:'В новой версии объявления указан C8.', skill:'Понимание объявлений'},
        {id:'g-final-board', type:'board', title:'Сверьтесь с табло', prompt:'Откройте свежую строку рейса EM204. Запомните новое время.', target:'C8', rows:flightBoard('C8','15:10'), explanation:'Рейс EM204 теперь садится через C8 с 15:10.', skill:'Чтение табло'},
        {id:'g-final-time', type:'challenge', title:'Сообщите время попутчику', prompt:'Попутчик спрашивает: “What time does boarding start?” Ответьте по-английски. Посадка начинается в 15:10.', context:'Say that boarding starts at 3:10 p.m.', answers:['Boarding starts at three ten p.m.','It starts at three ten.','At three ten.','It starts at 3:10 pm','3:10 pm','Three ten pm','Three ten in the afternoon','Boarding starts at 3:10 pm','At three ten pm','It is at three ten'], explanation:'Boarding starts at three ten p.m. — посадка начинается в 15:10.', skill:'Время посадки'},
        {id:'g-final-ask', type:'challenge', title:'Спросите про новый выход', prompt:'Самостоятельно напишите сотруднику, где находится C8.', context:'Ask for the location of gate C8.', answers:gateRequests('C8'), explanation:'Where is gate C8? Сменился номер выхода, конструкция вопроса осталась прежней.', skill:'Как спросить дорогу'},
        {id:'g-final-route', type:'route', title:'Найдите C8', prompt:'Прослушайте обновлённую инструкцию Лео и пройдите до нужной двери.', audio:'leoFinalDirections', directions:['К кафе','Поворот у кафе','Дверь выхода'], path:['straight','right','left'], explanation:'Пройдите прямо, поверните направо, выберите дверь слева.', skill:'Понимание направлений'},
      ]},
      {title:'Посадка открыта', steps:[
        {id:'g-result', type:'scene', title:'Вы у своего выхода', prompt:'Вы нашли C8 и успели на изменённую посадку. Вспомните, как уточнить дорогу, и произнесите вопрос без подсказки.', lines:[], skill:'Понимание направлений'},
      ]},
    ],
  },
  ...welcomeMissions,
];

export const chapters = [
  ['Welcome','Аэропорт, прибытие и гостиница',['Check-in','Find Your Gate','Boarding','On the Plane','Passport Control','Baggage Claim','Airport Transfer','Hotel Check-in']],
  ['A New Beginning','Жильё и знакомства',['Find a Flat','Arrange a Viewing','Meet the Landlord','Read the Lease','Move In','Meet the Neighbours','Report a Problem','Your New Home']],
  ['Everyday Life','Покупки и кафе',['At the Café','Grocery Shopping','At the Bakery','At the Pharmacy','Buy Clothes','Return an Item','Make an Appointment','A Busy Saturday']],
  ['Explore the City','Транспорт и город',['Take a Bus','On the Underground','Buy a Ticket','Find the Museum','Ask for Directions','Visit the Library','Plan a Day Out','The Way Home']],
  ['Making Friends','Дружба и общение',['Introduce Yourself','Make Small Talk','Accept an Invitation','Make Plans','At a Picnic','Share a Story','Handle a Mix-up','Keep in Touch']],
  ['Independent Life','Работа и самостоятельность',['Read a Job Ad','Write an Email','Job Interview','First Day','Ask for Help','Make a Phone Call','Solve a Problem','Your Next Step']],
];
