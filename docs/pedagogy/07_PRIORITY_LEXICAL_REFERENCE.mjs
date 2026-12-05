// Stage07: contextual reference decisions for existing concrete priority lexical cues.
// Facts are shared between channels; these do not add story missions or count as learner evidence.
import {DAY} from './06_ADAPTIVE_ENGINE.mjs';
const norm=s=>typeof s==='string'?s.normalize('NFKC').replace(/’/g,"'").trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!?]+$/,''):null;
const explicitPhraseReviews={
// search for: governed preposition belongs to the target construction, not the separate purpose/duration senses of for.

 "L-U01-029": {
  "word": "search",
  "cases": [
   {
    "expected": "Search for the address",
    "meaning": "Поищи адрес",
    "wrong": "Check the address",
    "wrongMeaning": "Проверь адрес",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-002",
      "form": "address"
     }
    ],
    "grammar": [
     "G34.positive",
     "G18.the"
    ],
    "scene": "Поиск нужных сведений: передай факт карточки",
    "recognitionScene": "Поиск нужных сведений",
    "accepted": [],
    "alternatives": [
     "Look for the address"
    ],
    "extraDistractors": [
     "Поищи слово",
     "Поищи сообщение"
    ]
   },
   {
    "expected": "Search for a word",
    "meaning": "Поищи слово",
    "wrong": "Read a word",
    "wrongMeaning": "Прочитай слово",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U03-020",
      "form": "word"
     }
    ],
    "grammar": [
     "G34.positive",
     "G07.a"
    ],
    "scene": "Поиск нужных сведений: передай факт карточки",
    "recognitionScene": "Поиск нужных сведений",
    "accepted": [],
    "alternatives": [
     "Look for a word"
    ],
    "extraDistractors": [
     "Поищи адрес",
     "Поищи сообщение"
    ]
   },
   {
    "expected": "Search for the message",
    "meaning": "Поищи сообщение",
    "wrong": "Read the message",
    "wrongMeaning": "Прочитай сообщение",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-006",
      "form": "message"
     }
    ],
    "grammar": [
     "G34.positive",
     "G18.the"
    ],
    "scene": "Поиск нужных сведений: передай факт карточки",
    "recognitionScene": "Поиск нужных сведений",
    "accepted": [],
    "alternatives": [
     "Look for the message"
    ],
    "extraDistractors": [
     "Поищи адрес",
     "Поищи слово"
    ]
   }
  ]
 },
 "L-E06-001": {
  "word": "hurt",
  "cases": [
   {
    "expected": "Does your arm hurt?",
    "meaning": "У вас болит рука?",
    "wrong": "Does your arm feel better?",
    "wrongMeaning": "Вашей руке стало лучше?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "does"
     },
     {
      "id": "L-P06-004",
      "form": "your"
     },
     {
      "id": "L-K12-008",
      "form": "arm"
     }
    ],
    "grammar": [
     "G27.question",
     "G02.your"
    ],
    "scene": "Вымышленный диалог о самочувствии: передай факт карточки",
    "recognitionScene": "Вымышленный диалог о самочувствии",
    "accepted": [],
    "alternatives": [
     "Do you have pain in your arm?"
    ],
    "extraDistractors": [
     "У вас болит нога?",
     "У вас болит спина?"
    ]
   },
   {
    "expected": "Does your leg hurt?",
    "meaning": "У вас болит нога?",
    "wrong": "Does your leg feel better?",
    "wrongMeaning": "Вашей ноге стало лучше?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "does"
     },
     {
      "id": "L-P06-004",
      "form": "your"
     },
     {
      "id": "L-K12-009",
      "form": "leg"
     }
    ],
    "grammar": [
     "G27.question",
     "G02.your"
    ],
    "scene": "Вымышленный диалог о самочувствии: передай факт карточки",
    "recognitionScene": "Вымышленный диалог о самочувствии",
    "accepted": [],
    "alternatives": [
     "Do you have pain in your leg?"
    ],
    "extraDistractors": [
     "У вас болит рука?",
     "У вас болит спина?"
    ]
   },
   {
    "expected": "Does your back hurt?",
    "meaning": "У вас болит спина?",
    "wrong": "Does your back feel better?",
    "wrongMeaning": "Вашей спине стало лучше?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "does"
     },
     {
      "id": "L-P06-004",
      "form": "your"
     },
     {
      "id": "L-Z01-003",
      "form": "back"
     }
    ],
    "grammar": [
     "G27.question",
     "G02.your"
    ],
    "scene": "Вымышленный диалог о самочувствии: передай факт карточки",
    "recognitionScene": "Вымышленный диалог о самочувствии",
    "accepted": [],
    "alternatives": [
     "Do you have pain in your back?"
    ],
    "extraDistractors": [
     "У вас болит рука?",
     "У вас болит нога?"
    ]
   }
  ]
 }
,

 "L-A03-008": {
  "word": "from",
  "cases": [
   {
    "expected": "I am from Spain",
    "meaning": "Я родом из Испании",
    "wrong": "I am in Spain",
    "wrongMeaning": "Я нахожусь в Испании",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A01-007",
      "form": "am"
     }
    ],
    "grammar": [
     "G03.origin"
    ],
    "scene": "Знакомство и страна происхождения: передай факт карточки",
    "recognitionScene": "Знакомство и страна происхождения",
    "accepted": [
     "I'm from Spain"
    ],
    "alternatives": [],
    "extraDistractors": [
     "Я родом из Польши",
     "Я родом из Канады"
    ]
   },
   {
    "expected": "I am from Poland",
    "meaning": "Я родом из Польши",
    "wrong": "I am in Poland",
    "wrongMeaning": "Я нахожусь в Польше",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A01-007",
      "form": "am"
     }
    ],
    "grammar": [
     "G03.origin"
    ],
    "scene": "Знакомство и страна происхождения: передай факт карточки",
    "recognitionScene": "Знакомство и страна происхождения",
    "accepted": [
     "I'm from Poland"
    ],
    "alternatives": [],
    "extraDistractors": [
     "Я родом из Испании",
     "Я родом из Канады"
    ]
   },
   {
    "expected": "I am from Canada",
    "meaning": "Я родом из Канады",
    "wrong": "I am in Canada",
    "wrongMeaning": "Я нахожусь в Канаде",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A01-007",
      "form": "am"
     }
    ],
    "grammar": [
     "G03.origin"
    ],
    "scene": "Знакомство и страна происхождения: передай факт карточки",
    "recognitionScene": "Знакомство и страна происхождения",
    "accepted": [
     "I'm from Canada"
    ],
    "alternatives": [],
    "extraDistractors": [
     "Я родом из Испании",
     "Я родом из Польши"
    ]
   }
  ]
 },
 "L-H01-007": {
  "word": "Wi-Fi",
  "cases": [
   {
    "expected": "I need Wi-Fi",
    "meaning": "Мне нужен вайфай",
    "wrong": "I need a phone",
    "wrongMeaning": "Мне нужен телефон",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     }
    ],
    "grammar": [
     "G08.need"
    ],
    "scene": "Доступ к беспроводной сети: передай факт карточки",
    "recognitionScene": "Доступ к беспроводной сети",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "У нас есть вайфай",
     "Можно мне воспользоваться вайфаем?"
    ]
   },
   {
    "expected": "We have Wi-Fi",
    "meaning": "У нас есть вайфай",
    "wrong": "We have a phone",
    "wrongMeaning": "У нас есть телефон",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-P07-002",
      "form": "have"
     }
    ],
    "grammar": [
     "G22.plural"
    ],
    "scene": "Доступ к беспроводной сети: передай факт карточки",
    "recognitionScene": "Доступ к беспроводной сети",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне нужен вайфай",
     "Можно мне воспользоваться вайфаем?"
    ]
   },
   {
    "expected": "Can I use Wi-Fi?",
    "meaning": "Можно мне воспользоваться вайфаем?",
    "wrong": "Can I use the phone?",
    "wrongMeaning": "Можно мне воспользоваться телефоном?",
    "lexical": [
     {
      "id": "L-A08-003",
      "form": "can"
     },
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-030",
      "form": "use"
     }
    ],
    "grammar": [
     "G31.permission"
    ],
    "scene": "Доступ к беспроводной сети: передай факт карточки",
    "recognitionScene": "Доступ к беспроводной сети",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне нужен вайфай",
     "У нас есть вайфай"
    ]
   }
  ]
 },
 "L-C04-001": {
  "word": "than",
  "cases": [
   {
    "expected": "The price is higher than before",
    "meaning": "Цена выше, чем раньше",
    "wrong": "The price is lower than before",
    "wrongMeaning": "Цена ниже, чем раньше",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-018",
      "form": "price"
     },
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-U04-004",
      "form": "higher"
     },
     {
      "id": "L-E09-010",
      "form": "before"
     }
    ],
    "grammar": [
     "G49.er",
     "G18.the"
    ],
    "scene": "Сравнение двух объектов: передай факт карточки",
    "recognitionScene": "Сравнение двух объектов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Комната больше кухни",
     "Поезд дороже автобуса"
    ]
   },
   {
    "expected": "The room is bigger than the kitchen",
    "meaning": "Комната больше кухни",
    "wrong": "The room is smaller than the kitchen",
    "wrongMeaning": "Комната меньше кухни",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-005",
      "form": "room"
     },
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-K08-013",
      "form": "bigger"
     },
     {
      "id": "L-K04-014",
      "form": "kitchen"
     }
    ],
    "grammar": [
     "G49.er",
     "G18.the"
    ],
    "scene": "Сравнение двух объектов: передай факт карточки",
    "recognitionScene": "Сравнение двух объектов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Цена выше, чем раньше",
     "Поезд дороже автобуса"
    ]
   },
   {
    "expected": "The train is more expensive than the bus",
    "meaning": "Поезд дороже автобуса",
    "wrong": "The train is cheaper than the bus",
    "wrongMeaning": "Поезд дешевле автобуса",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-003",
      "form": "train"
     },
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-K08-011",
      "form": "more expensive"
     },
     {
      "id": "L-K07-002",
      "form": "bus"
     }
    ],
    "grammar": [
     "G49.more",
     "G18.the"
    ],
    "scene": "Сравнение двух объектов: передай факт карточки",
    "recognitionScene": "Сравнение двух объектов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Цена выше, чем раньше",
     "Комната больше кухни"
    ]
   }
  ]
 },
 "L-K02-009": {
  "word": "think",
  "cases": [
   {
    "expected": "I think about the option",
    "meaning": "Я обдумываю вариант",
    "wrong": "I ask about the option",
    "wrongMeaning": "Я спрашиваю о варианте",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U02-002",
      "form": "about"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-E03-007",
      "form": "option"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Мнение и размышление: передай факт карточки",
    "recognitionScene": "Мнение и размышление",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я считаю, что это хорошо",
     "Мы обдумываем маршрут"
    ]
   },
   {
    "expected": "I think it is good",
    "meaning": "Я считаю, что это хорошо",
    "wrong": "I think it is bad",
    "wrongMeaning": "Я считаю, что это плохо",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A01-003",
      "form": "it"
     },
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-K08-018",
      "form": "good"
     }
    ],
    "grammar": [
     "G22.base",
     "G21.pred"
    ],
    "scene": "Мнение и размышление: передай факт карточки",
    "recognitionScene": "Мнение и размышление",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я обдумываю вариант",
     "Мы обдумываем маршрут"
    ]
   },
   {
    "expected": "We think about the route",
    "meaning": "Мы обдумываем маршрут",
    "wrong": "We talk about the route",
    "wrongMeaning": "Мы разговариваем о маршруте",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U02-002",
      "form": "about"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-041",
      "form": "route"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Мнение и размышление: передай факт карточки",
    "recognitionScene": "Мнение и размышление",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я обдумываю вариант",
     "Я считаю, что это хорошо"
    ]
   }
  ]
 },
 "L-U02-002": {
  "word": "about",
  "cases": [
   {
    "expected": "Talk about the route",
    "meaning": "Расскажи о маршруте",
    "wrong": "Talk about the price",
    "wrongMeaning": "Расскажи о цене",
    "lexical": [
     {
      "id": "L-U01-011",
      "form": "talk"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-041",
      "form": "route"
     }
    ],
    "grammar": [
     "G34.positive",
     "G18.the"
    ],
    "scene": "Тема сообщения или разговора: передай факт карточки",
    "recognitionScene": "Тема сообщения или разговора",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Спроси о работе",
     "Прочитай о городе"
    ]
   },
   {
    "expected": "Ask about the job",
    "meaning": "Спроси о работе",
    "wrong": "Ask about the room",
    "wrongMeaning": "Спроси о комнате",
    "lexical": [
     {
      "id": "L-K02-017",
      "form": "ask"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K09-002",
      "form": "job"
     }
    ],
    "grammar": [
     "G34.positive",
     "G18.the"
    ],
    "scene": "Тема сообщения или разговора: передай факт карточки",
    "recognitionScene": "Тема сообщения или разговора",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Расскажи о маршруте",
     "Прочитай о городе"
    ]
   },
   {
    "expected": "Read about the city",
    "meaning": "Прочитай о городе",
    "wrong": "Read about the country",
    "wrongMeaning": "Прочитай о стране",
    "lexical": [
     {
      "id": "L-K09-008",
      "form": "read"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P01-002",
      "form": "city"
     }
    ],
    "grammar": [
     "G34.positive",
     "G18.the"
    ],
    "scene": "Тема сообщения или разговора: передай факт карточки",
    "recognitionScene": "Тема сообщения или разговора",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Расскажи о маршруте",
     "Спроси о работе"
    ]
   }
  ]
 },
 "L-U02-003": {
  "word": "up",
  "cases": [
   {
    "expected": "Go up the stairs",
    "meaning": "Поднимись по лестнице",
    "wrong": "Go down the stairs",
    "wrongMeaning": "Спустись по лестнице",
    "lexical": [
     {
      "id": "L-K02-002",
      "form": "go"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-019",
      "form": "stairs"
     }
    ],
    "grammar": [
     "G34.positive",
     "G18.the"
    ],
    "scene": "Направление движения и взгляда: передай факт карточки",
    "recognitionScene": "Направление движения и взгляда",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Посмотри вверх",
     "Иди вверх по дороге"
    ]
   },
   {
    "expected": "Look up",
    "meaning": "Посмотри вверх",
    "wrong": "Look down",
    "wrongMeaning": "Посмотри вниз",
    "lexical": [
     {
      "id": "L-K02-012",
      "form": "look"
     }
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Направление движения и взгляда: передай факт карточки",
    "recognitionScene": "Направление движения и взгляда",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Поднимись по лестнице",
     "Иди вверх по дороге"
    ]
   },
   {
    "expected": "Walk up the road",
    "meaning": "Иди вверх по дороге",
    "wrong": "Walk down the road",
    "wrongMeaning": "Иди вниз по дороге",
    "lexical": [
     {
      "id": "L-K09-011",
      "form": "walk"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-008",
      "form": "road"
     }
    ],
    "grammar": [
     "G34.positive",
     "G18.the"
    ],
    "scene": "Направление движения и взгляда: передай факт карточки",
    "recognitionScene": "Направление движения и взгляда",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Поднимись по лестнице",
     "Посмотри вверх"
    ]
   }
  ]
 },
 "L-E09-008": {
  "word": "who",
  "cases": [
   {
    "expected": "The person who helps",
    "meaning": "Человек, который помогает",
    "wrong": "The person who waits",
    "wrongMeaning": "Человек, который ждёт",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K03-012",
      "form": "person"
     },
     {
      "id": "L-K02-020",
      "form": "helps"
     }
    ],
    "grammar": [
     "G79.receptive"
    ],
    "scene": "Описание человека по действию: передай факт карточки",
    "recognitionScene": "Описание человека по действию",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Учитель, который звонит",
     "Друг, который приехал"
    ]
   },
   {
    "expected": "The teacher who calls",
    "meaning": "Учитель, который звонит",
    "wrong": "The teacher who reads",
    "wrongMeaning": "Учитель, который читает",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-007",
      "form": "teacher"
     },
     {
      "id": "L-K02-031",
      "form": "calls"
     }
    ],
    "grammar": [
     "G79.receptive"
    ],
    "scene": "Описание человека по действию: передай факт карточки",
    "recognitionScene": "Описание человека по действию",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Человек, который помогает",
     "Друг, который приехал"
    ]
   },
   {
    "expected": "The friend who arrived",
    "meaning": "Друг, который приехал",
    "wrong": "The friend who left",
    "wrongMeaning": "Друг, который уехал",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-004",
      "form": "friend"
     },
     {
      "id": "L-K09-020",
      "form": "arrived"
     }
    ],
    "grammar": [
     "G79.receptive"
    ],
    "scene": "Описание человека по действию: передай факт карточки",
    "recognitionScene": "Описание человека по действию",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Человек, который помогает",
     "Учитель, который звонит"
    ]
   }
  ]
 },
 "L-E09-018": {
  "word": "happen",
  "cases": [
   {
    "expected": "Did it happen at the hotel?",
    "meaning": "Это произошло в гостинице?",
    "wrong": "Did it happen at the station?",
    "wrongMeaning": "Это произошло на вокзале?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "did"
     },
     {
      "id": "L-A01-003",
      "form": "it"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G56.question",
     "G15.at",
     "G18.the"
    ],
    "scene": "Уточнение места прошедшего события: передай факт карточки",
    "recognitionScene": "Уточнение места прошедшего события",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Это произошло в дороге?",
     "Это произошло на встрече?"
    ]
   },
   {
    "expected": "Did it happen on the road?",
    "meaning": "Это произошло в дороге?",
    "wrong": "Did it happen at home?",
    "wrongMeaning": "Это произошло дома?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "did"
     },
     {
      "id": "L-A01-003",
      "form": "it"
     },
     {
      "id": "L-A06-002",
      "form": "on"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-008",
      "form": "road"
     }
    ],
    "grammar": [
     "G56.question",
     "G15.on",
     "G18.the"
    ],
    "scene": "Уточнение места прошедшего события: передай факт карточки",
    "recognitionScene": "Уточнение места прошедшего события",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Это произошло в гостинице?",
     "Это произошло на встрече?"
    ]
   },
   {
    "expected": "Did it happen at the meeting?",
    "meaning": "Это произошло на встрече?",
    "wrong": "Did it happen at school?",
    "wrongMeaning": "Это произошло в школе?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "did"
     },
     {
      "id": "L-A01-003",
      "form": "it"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-025",
      "form": "meeting"
     }
    ],
    "grammar": [
     "G56.question",
     "G15.at",
     "G18.the"
    ],
    "scene": "Уточнение места прошедшего события: передай факт карточки",
    "recognitionScene": "Уточнение места прошедшего события",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Это произошло в гостинице?",
     "Это произошло в дороге?"
    ]
   }
  ]
 },
 "L-U03-040": {
  "word": "plan",
  "cases": [
   {
    "expected": "A new plan",
    "meaning": "Новый план",
    "wrong": "A new idea",
    "wrongMeaning": "Новая идея",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K08-016",
      "form": "new"
     }
    ],
    "grammar": [
     "G07.a",
     "G21.attr"
    ],
    "scene": "Намеченные действия: существительное: передай факт карточки",
    "recognitionScene": "Намеченные действия: существительное",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Наш план на выходные",
     "План на день"
    ]
   },
   {
    "expected": "Our plan for the weekend",
    "meaning": "Наш план на выходные",
    "wrong": "Our idea for the weekend",
    "wrongMeaning": "Наша идея на выходные",
    "lexical": [
     {
      "id": "L-A06-009",
      "form": "our"
     },
     {
      "id": "L-U06-003",
      "form": "for"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K11-008",
      "form": "weekend"
     }
    ],
    "grammar": [
     "G19.our",
     "G18.the"
    ],
    "scene": "Намеченные действия: существительное: передай факт карточки",
    "recognitionScene": "Намеченные действия: существительное",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Новый план",
     "План на день"
    ]
   },
   {
    "expected": "The plan for the day",
    "meaning": "План на день",
    "wrong": "The plan for the week",
    "wrongMeaning": "План на неделю",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U06-003",
      "form": "for"
     },
     {
      "id": "L-C03-027",
      "form": "day"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Намеченные действия: существительное: передай факт карточки",
    "recognitionScene": "Намеченные действия: существительное",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Новый план",
     "Наш план на выходные"
    ]
   }
  ]
 },
 "L-U03-051": {
  "word": "kind",
  "cases": [
   {
    "expected": "What kind of bread?",
    "meaning": "Какой вид хлеба?",
    "wrong": "What kind of milk?",
    "wrongMeaning": "Какой вид молока?",
    "lexical": [
     {
      "id": "L-A03-001",
      "form": "what"
     },
     {
      "id": "L-R02-005",
      "form": "of"
     },
     {
      "id": "L-K05-006",
      "form": "bread"
     }
    ],
    "grammar": [
     "G13.what"
    ],
    "scene": "Разновидность предмета или услуги: передай факт карточки",
    "recognitionScene": "Разновидность предмета или услуги",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Какой тип автобуса?",
     "Какой тип комнаты?"
    ]
   },
   {
    "expected": "What kind of bus?",
    "meaning": "Какой тип автобуса?",
    "wrong": "What kind of train?",
    "wrongMeaning": "Какой тип поезда?",
    "lexical": [
     {
      "id": "L-A03-001",
      "form": "what"
     },
     {
      "id": "L-R02-005",
      "form": "of"
     },
     {
      "id": "L-K07-002",
      "form": "bus"
     }
    ],
    "grammar": [
     "G13.what"
    ],
    "scene": "Разновидность предмета или услуги: передай факт карточки",
    "recognitionScene": "Разновидность предмета или услуги",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Какой вид хлеба?",
     "Какой тип комнаты?"
    ]
   },
   {
    "expected": "What kind of room?",
    "meaning": "Какой тип комнаты?",
    "wrong": "What kind of house?",
    "wrongMeaning": "Какой тип дома?",
    "lexical": [
     {
      "id": "L-A03-001",
      "form": "what"
     },
     {
      "id": "L-R02-005",
      "form": "of"
     },
     {
      "id": "L-K04-005",
      "form": "room"
     }
    ],
    "grammar": [
     "G13.what"
    ],
    "scene": "Разновидность предмета или услуги: передай факт карточки",
    "recognitionScene": "Разновидность предмета или услуги",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Какой вид хлеба?",
     "Какой тип автобуса?"
    ]
   }
  ]
 },
 "L-B01-002": {
  "word": "since",
  "cases": [
   {
    "expected": "I have lived here since January",
    "meaning": "Я живу здесь с января",
    "wrong": "I have lived here since March",
    "wrongMeaning": "Я живу здесь с марта",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-Z02-006",
      "form": "lived"
     },
     {
      "id": "L-A01-008",
      "form": "here"
     },
     {
      "id": "L-C02-001",
      "form": "January"
     }
    ],
    "grammar": [
     "G82.since",
     "G76.have"
    ],
    "scene": "Начальный момент продолжающегося периода: передай факт карточки",
    "recognitionScene": "Начальный момент продолжающегося периода",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мы работаем здесь с понедельника",
     "Вы находитесь здесь с декабря"
    ]
   },
   {
    "expected": "We have worked here since Monday",
    "meaning": "Мы работаем здесь с понедельника",
    "wrong": "We have worked here since Friday",
    "wrongMeaning": "Мы работаем здесь с пятницы",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-K09-001",
      "form": "worked"
     },
     {
      "id": "L-A01-008",
      "form": "here"
     },
     {
      "id": "L-C01-001",
      "form": "Monday"
     }
    ],
    "grammar": [
     "G82.since",
     "G76.have"
    ],
    "scene": "Начальный момент продолжающегося периода: передай факт карточки",
    "recognitionScene": "Начальный момент продолжающегося периода",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я живу здесь с января",
     "Вы находитесь здесь с декабря"
    ]
   },
   {
    "expected": "You have stayed here since December",
    "meaning": "Вы находитесь здесь с декабря",
    "wrong": "You have stayed here since February",
    "wrongMeaning": "Вы находитесь здесь с февраля",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-K09-018",
      "form": "stayed"
     },
     {
      "id": "L-A01-008",
      "form": "here"
     },
     {
      "id": "L-C02-012",
      "form": "December"
     }
    ],
    "grammar": [
     "G82.since",
     "G76.have"
    ],
    "scene": "Начальный момент продолжающегося периода: передай факт карточки",
    "recognitionScene": "Начальный момент продолжающегося периода",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я живу здесь с января",
     "Мы работаем здесь с понедельника"
    ]
   }
  ]
 },
 "L-B01-015": {
  "word": "avoid",
  "cases": [
   {
    "expected": "Avoid the busy road",
    "meaning": "Избегай оживлённой дороги",
    "wrong": "Avoid the quiet road",
    "wrongMeaning": "Избегай тихой дороги",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K08-015",
      "form": "busy"
     },
     {
      "id": "L-K07-008",
      "form": "road"
     }
    ],
    "grammar": [
     "G34.positive",
     "G18.the",
     "G21.attr"
    ],
    "scene": "Отказ от нежелательного варианта: передай факт карточки",
    "recognitionScene": "Отказ от нежелательного варианта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Избегай дорогих вариантов",
     "Избегай той же ошибки"
    ]
   },
   {
    "expected": "Avoid expensive options",
    "meaning": "Избегай дорогих вариантов",
    "wrong": "Avoid cheap options",
    "wrongMeaning": "Избегай дешёвых вариантов",
    "lexical": [
     {
      "id": "L-K08-011",
      "form": "expensive"
     },
     {
      "id": "L-E03-007",
      "form": "options"
     }
    ],
    "grammar": [
     "G34.positive",
     "G21.attr",
     "G16.s"
    ],
    "scene": "Отказ от нежелательного варианта: передай факт карточки",
    "recognitionScene": "Отказ от нежелательного варианта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Избегай оживлённой дороги",
     "Избегай той же ошибки"
    ]
   },
   {
    "expected": "Avoid the same mistake",
    "meaning": "Избегай той же ошибки",
    "wrong": "Avoid the same problem",
    "wrongMeaning": "Избегай той же проблемы",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U02-012",
      "form": "same"
     },
     {
      "id": "L-E01-010",
      "form": "mistake"
     }
    ],
    "grammar": [
     "G34.positive",
     "G18.the",
     "G21.attr"
    ],
    "scene": "Отказ от нежелательного варианта: передай факт карточки",
    "recognitionScene": "Отказ от нежелательного варианта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Избегай оживлённой дороги",
     "Избегай дорогих вариантов"
    ]
   }
  ]
 }
,

 "L-A01-001": {
  "word": "he",
  "cases": [
   {
    "expected": "He is ready",
    "meaning": "Он готов",
    "wrong": "She is ready",
    "wrongMeaning": "Она готова",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-K08-020",
      "form": "ready"
     }
    ],
    "grammar": [
     "G04.he",
     "G21.pred"
    ],
    "scene": "Описание человека: передай указанный факт",
    "recognitionScene": "Описание человека",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Он устал",
     "Он голоден"
    ]
   },
   {
    "expected": "He is tired",
    "meaning": "Он устал",
    "wrong": "She is tired",
    "wrongMeaning": "Она устала",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     }
    ],
    "grammar": [
     "G04.he",
     "G21.pred"
    ],
    "scene": "Описание человека: передай указанный факт",
    "recognitionScene": "Описание человека",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Он готов",
     "Он голоден"
    ]
   },
   {
    "expected": "He is hungry",
    "meaning": "Он голоден",
    "wrong": "She is hungry",
    "wrongMeaning": "Она голодна",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-K08-022",
      "form": "hungry"
     }
    ],
    "grammar": [
     "G04.he",
     "G21.pred"
    ],
    "scene": "Описание человека: передай указанный факт",
    "recognitionScene": "Описание человека",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Он готов",
     "Он устал"
    ]
   }
  ]
 },
 "L-A01-004": {
  "word": "it",
  "cases": [
   {
    "expected": "It is cold",
    "meaning": "На улице холодно",
    "wrong": "It is windy",
    "wrongMeaning": "На улице ветрено",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-Z01-001",
      "form": "cold"
     }
    ],
    "grammar": [
     "G04.it"
    ],
    "scene": "Погода: передай указанный факт",
    "recognitionScene": "Погода",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "На улице жарко",
     "На улице тепло"
    ]
   },
   {
    "expected": "It is hot",
    "meaning": "На улице жарко",
    "wrong": "It is cool",
    "wrongMeaning": "На улице прохладно",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-U04-003",
      "form": "hot"
     }
    ],
    "grammar": [
     "G04.it"
    ],
    "scene": "Погода: передай указанный факт",
    "recognitionScene": "Погода",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "На улице холодно",
     "На улице тепло"
    ]
   },
   {
    "expected": "It is warm",
    "meaning": "На улице тепло",
    "wrong": "It is snowing",
    "wrongMeaning": "Идёт снег",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-Z02-004",
      "form": "warm"
     }
    ],
    "grammar": [
     "G04.it"
    ],
    "scene": "Погода: передай указанный факт",
    "recognitionScene": "Погода",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "На улице холодно",
     "На улице жарко"
    ]
   }
  ]
 },
 "L-R02-005": {
  "word": "of",
  "cases": [
   {
    "expected": "A cup of tea",
    "meaning": "Чашка чая",
    "wrong": "A cup of coffee",
    "wrongMeaning": "Чашка кофе",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K05-024",
      "form": "cup"
     },
     {
      "id": "L-R01-014",
      "form": "tea"
     }
    ],
    "grammar": [
     "G39.unit",
     "G07.a"
    ],
    "scene": "Единица и содержимое: передай указанный факт",
    "recognitionScene": "Единица и содержимое",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Стакан молока",
     "Бутылка воды"
    ]
   },
   {
    "expected": "A glass of milk",
    "meaning": "Стакан молока",
    "wrong": "A glass of juice",
    "wrongMeaning": "Стакан сока",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K05-025",
      "form": "glass"
     },
     {
      "id": "L-K05-004",
      "form": "milk"
     }
    ],
    "grammar": [
     "G39.unit",
     "G07.a"
    ],
    "scene": "Единица и содержимое: передай указанный факт",
    "recognitionScene": "Единица и содержимое",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Чашка чая",
     "Бутылка воды"
    ]
   },
   {
    "expected": "A bottle of water",
    "meaning": "Бутылка воды",
    "wrong": "A bottle of juice",
    "wrongMeaning": "Бутылка сока",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K05-026",
      "form": "bottle"
     },
     {
      "id": "L-K05-001",
      "form": "water"
     }
    ],
    "grammar": [
     "G39.unit",
     "G07.a"
    ],
    "scene": "Единица и содержимое: передай указанный факт",
    "recognitionScene": "Единица и содержимое",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Чашка чая",
     "Стакан молока"
    ]
   }
  ]
 },
 "L-S01-017": {
  "word": "fit",
  "cases": [
   {
    "expected": "The shoes fit",
    "meaning": "Туфли подходят по размеру",
    "wrong": "The shoes are new",
    "wrongMeaning": "Туфли новые",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K08-003",
      "form": "shoes"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Размер одежды: передай указанный факт",
    "recognitionScene": "Размер одежды",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Брюки подходят по размеру",
     "Сапоги подходят по размеру"
    ]
   },
   {
    "expected": "The trousers fit",
    "meaning": "Брюки подходят по размеру",
    "wrong": "The trousers are long",
    "wrongMeaning": "Брюки длинные",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K08-004",
      "form": "trousers"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Размер одежды: передай указанный факт",
    "recognitionScene": "Размер одежды",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Туфли подходят по размеру",
     "Сапоги подходят по размеру"
    ]
   },
   {
    "expected": "The boots fit",
    "meaning": "Сапоги подходят по размеру",
    "wrong": "The boots are old",
    "wrongMeaning": "Сапоги старые",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K12-017",
      "form": "boots"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Размер одежды: передай указанный факт",
    "recognitionScene": "Размер одежды",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Туфли подходят по размеру",
     "Брюки подходят по размеру"
    ]
   }
  ]
 },
 "L-C03-002": {
  "word": "quarter",
  "cases": [
   {
    "expected": "A quarter past two",
    "meaning": "Два часа пятнадцать минут",
    "wrong": "Half past two",
    "wrongMeaning": "Два часа тридцать минут",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U05-025",
      "form": "past"
     },
     {
      "id": "L-P10-003",
      "form": "two"
     }
    ],
    "grammar": [
     "G42.quarterpast",
     "G07.a"
    ],
    "scene": "Время на часах: передай указанный факт",
    "recognitionScene": "Время на часах",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Семь часов пятнадцать минут",
     "Девять часов пятнадцать минут"
    ]
   },
   {
    "expected": "A quarter past seven",
    "meaning": "Семь часов пятнадцать минут",
    "wrong": "Half past seven",
    "wrongMeaning": "Семь часов тридцать минут",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U05-025",
      "form": "past"
     },
     {
      "id": "L-P10-008",
      "form": "seven"
     }
    ],
    "grammar": [
     "G42.quarterpast",
     "G07.a"
    ],
    "scene": "Время на часах: передай указанный факт",
    "recognitionScene": "Время на часах",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Два часа пятнадцать минут",
     "Девять часов пятнадцать минут"
    ]
   },
   {
    "expected": "A quarter past nine",
    "meaning": "Девять часов пятнадцать минут",
    "wrong": "Half past nine",
    "wrongMeaning": "Девять часов тридцать минут",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U05-025",
      "form": "past"
     },
     {
      "id": "L-P10-010",
      "form": "nine"
     }
    ],
    "grammar": [
     "G42.quarterpast",
     "G07.a"
    ],
    "scene": "Время на часах: передай указанный факт",
    "recognitionScene": "Время на часах",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Два часа пятнадцать минут",
     "Семь часов пятнадцать минут"
    ]
   }
  ]
 },
 "L-C04-003": {
  "word": "there",
  "cases": [
   {
    "expected": "There is a key",
    "meaning": "Есть ключ",
    "wrong": "There is a ticket",
    "wrongMeaning": "Есть билет",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P04-004",
      "form": "key"
     }
    ],
    "grammar": [
     "G35.sing",
     "G35.plural",
     "G07.a"
    ],
    "scene": "Наличие предметов: передай указанный факт",
    "recognitionScene": "Наличие предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Есть две сумки",
     "Есть яблоко"
    ]
   },
   {
    "expected": "There are two bags",
    "meaning": "Есть две сумки",
    "wrong": "There are two books",
    "wrongMeaning": "Есть две книги",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "are"
     },
     {
      "id": "L-P10-003",
      "form": "two"
     },
     {
      "id": "L-P04-002",
      "form": "bags"
     }
    ],
    "grammar": [
     "G35.sing",
     "G35.plural",
     "G16.s"
    ],
    "scene": "Наличие предметов: передай указанный факт",
    "recognitionScene": "Наличие предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Есть ключ",
     "Есть яблоко"
    ]
   },
   {
    "expected": "There is an apple",
    "meaning": "Есть яблоко",
    "wrong": "There is an orange",
    "wrongMeaning": "Есть апельсин",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-A02-006",
      "form": "an"
     },
     {
      "id": "L-K05-015",
      "form": "apple"
     }
    ],
    "grammar": [
     "G35.sing",
     "G35.plural",
     "G07.an"
    ],
    "scene": "Наличие предметов: передай указанный факт",
    "recognitionScene": "Наличие предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Есть ключ",
     "Есть две сумки"
    ]
   }
  ]
 },
 "L-C04-004": {
  "word": "home",
  "cases": [
   {
    "expected": "Go home",
    "meaning": "Иди домой",
    "wrong": "Go to the shop",
    "wrongMeaning": "Иди в магазин",
    "lexical": [
     {
      "id": "L-K02-002",
      "form": "go"
     }
    ],
    "grammar": [
     "G18.places"
    ],
    "scene": "Дом и направление: передай указанный факт",
    "recognitionScene": "Дом и направление",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Останься дома",
     "Возвращайся домой"
    ]
   },
   {
    "expected": "Stay at home",
    "meaning": "Останься дома",
    "wrong": "Stay at the hotel",
    "wrongMeaning": "Останься в гостинице",
    "lexical": [
     {
      "id": "L-K09-018",
      "form": "stay"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     }
    ],
    "grammar": [
     "G18.places",
     "G15.at"
    ],
    "scene": "Дом и направление: передай указанный факт",
    "recognitionScene": "Дом и направление",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Иди домой",
     "Возвращайся домой"
    ]
   },
   {
    "expected": "Come home",
    "meaning": "Возвращайся домой",
    "wrong": "Come to the office",
    "wrongMeaning": "Приходи в офис",
    "lexical": [
     {
      "id": "L-K02-003",
      "form": "come"
     }
    ],
    "grammar": [
     "G18.places"
    ],
    "scene": "Дом и направление: передай указанный факт",
    "recognitionScene": "Дом и направление",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Иди домой",
     "Останься дома"
    ]
   }
  ]
 },
 "L-E02-010": {
  "word": "enough",
  "cases": [
   {
    "expected": "Enough water",
    "meaning": "Достаточно воды",
    "wrong": "Too much water",
    "wrongMeaning": "Слишком много воды",
    "lexical": [
     {
      "id": "L-K05-001",
      "form": "water"
     }
    ],
    "grammar": [
     "G51.enough"
    ],
    "scene": "Достаточность количества: передай указанный факт",
    "recognitionScene": "Достаточность количества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Достаточно денег",
     "Достаточно времени"
    ]
   },
   {
    "expected": "Enough money",
    "meaning": "Достаточно денег",
    "wrong": "Too much money",
    "wrongMeaning": "Слишком много денег",
    "lexical": [
     {
      "id": "L-T01-011",
      "form": "money"
     }
    ],
    "grammar": [
     "G51.enough"
    ],
    "scene": "Достаточность количества: передай указанный факт",
    "recognitionScene": "Достаточность количества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Достаточно воды",
     "Достаточно времени"
    ]
   },
   {
    "expected": "Enough time",
    "meaning": "Достаточно времени",
    "wrong": "Too little time",
    "wrongMeaning": "Слишком мало времени",
    "lexical": [
     {
      "id": "L-K06-017",
      "form": "time"
     }
    ],
    "grammar": [
     "G51.enough"
    ],
    "scene": "Достаточность количества: передай указанный факт",
    "recognitionScene": "Достаточность количества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Достаточно воды",
     "Достаточно денег"
    ]
   }
  ]
 },
 "L-E02-012": {
  "word": "best",
  "cases": [
   {
    "expected": "The best route",
    "meaning": "Лучший маршрут",
    "wrong": "The worst route",
    "wrongMeaning": "Худший маршрут",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-041",
      "form": "route"
     }
    ],
    "grammar": [
     "G50.best",
     "G18.the"
    ],
    "scene": "Выбор лучшего: передай указанный факт",
    "recognitionScene": "Выбор лучшего",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Лучшая гостиница",
     "Лучший вариант"
    ]
   },
   {
    "expected": "The best hotel",
    "meaning": "Лучшая гостиница",
    "wrong": "The worst hotel",
    "wrongMeaning": "Худшая гостиница",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G50.best",
     "G18.the"
    ],
    "scene": "Выбор лучшего: передай указанный факт",
    "recognitionScene": "Выбор лучшего",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Лучший маршрут",
     "Лучший вариант"
    ]
   },
   {
    "expected": "The best option",
    "meaning": "Лучший вариант",
    "wrong": "The worst option",
    "wrongMeaning": "Худший вариант",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-E03-007",
      "form": "option"
     }
    ],
    "grammar": [
     "G50.best",
     "G18.the"
    ],
    "scene": "Выбор лучшего: передай указанный факт",
    "recognitionScene": "Выбор лучшего",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Лучший маршрут",
     "Лучшая гостиница"
    ]
   }
  ]
 },
 "L-E09-001": {
  "word": "first",
  "cases": [
   {
    "expected": "First open the door",
    "meaning": "Сначала открой дверь",
    "wrong": "Finally open the door",
    "wrongMeaning": "В конце открой дверь",
    "lexical": [
     {
      "id": "L-K02-024",
      "form": "open"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-006",
      "form": "door"
     }
    ],
    "grammar": [
     "G73.order",
     "G18.the"
    ],
    "scene": "Порядок действий: передай указанный факт",
    "recognitionScene": "Порядок действий",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сначала проверь адрес",
     "Сначала прочитай сообщение"
    ]
   },
   {
    "expected": "First check the address",
    "meaning": "Сначала проверь адрес",
    "wrong": "Finally check the address",
    "wrongMeaning": "В конце проверь адрес",
    "lexical": [
     {
      "id": "L-E01-005",
      "form": "check"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-002",
      "form": "address"
     }
    ],
    "grammar": [
     "G73.order",
     "G18.the"
    ],
    "scene": "Порядок действий: передай указанный факт",
    "recognitionScene": "Порядок действий",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сначала открой дверь",
     "Сначала прочитай сообщение"
    ]
   },
   {
    "expected": "First read the message",
    "meaning": "Сначала прочитай сообщение",
    "wrong": "Finally read the message",
    "wrongMeaning": "В конце прочитай сообщение",
    "lexical": [
     {
      "id": "L-K09-008",
      "form": "read"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-006",
      "form": "message"
     }
    ],
    "grammar": [
     "G73.order",
     "G18.the"
    ],
    "scene": "Порядок действий: передай указанный факт",
    "recognitionScene": "Порядок действий",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сначала открой дверь",
     "Сначала проверь адрес"
    ]
   }
  ]
 },
 "L-E09-002": {
  "word": "after that",
  "cases": [
   {
    "expected": "After that call the driver",
    "meaning": "После этого позвони водителю",
    "wrong": "Before that call the driver",
    "wrongMeaning": "До этого позвони водителю",
    "lexical": [
     {
      "id": "L-K02-031",
      "form": "call"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K09-004",
      "form": "driver"
     }
    ],
    "grammar": [
     "G73.order",
     "G18.the"
    ],
    "scene": "Следующий шаг: передай указанный факт",
    "recognitionScene": "Следующий шаг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "После этого оплати счёт",
     "После этого открой окно"
    ]
   },
   {
    "expected": "After that pay the bill",
    "meaning": "После этого оплати счёт",
    "wrong": "Before that pay the bill",
    "wrongMeaning": "До этого оплати счёт",
    "lexical": [
     {
      "id": "L-K02-029",
      "form": "pay"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-023",
      "form": "bill"
     }
    ],
    "grammar": [
     "G73.order",
     "G18.the"
    ],
    "scene": "Следующий шаг: передай указанный факт",
    "recognitionScene": "Следующий шаг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "После этого позвони водителю",
     "После этого открой окно"
    ]
   },
   {
    "expected": "After that open the window",
    "meaning": "После этого открой окно",
    "wrong": "Before that open the window",
    "wrongMeaning": "До этого открой окно",
    "lexical": [
     {
      "id": "L-K02-024",
      "form": "open"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-007",
      "form": "window"
     }
    ],
    "grammar": [
     "G73.order",
     "G18.the"
    ],
    "scene": "Следующий шаг: передай указанный факт",
    "recognitionScene": "Следующий шаг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "После этого позвони водителю",
     "После этого оплати счёт"
    ]
   }
  ]
 },
 "L-E09-003": {
  "word": "finally",
  "cases": [
   {
    "expected": "Finally close the bag",
    "meaning": "В конце закрой сумку",
    "wrong": "First close the bag",
    "wrongMeaning": "Сначала закрой сумку",
    "lexical": [
     {
      "id": "L-K02-025",
      "form": "close"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-002",
      "form": "bag"
     }
    ],
    "grammar": [
     "G73.order",
     "G18.the"
    ],
    "scene": "Последний шаг: передай указанный факт",
    "recognitionScene": "Последний шаг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В конце проверь билет",
     "В конце запиши адрес"
    ]
   },
   {
    "expected": "Finally check the ticket",
    "meaning": "В конце проверь билет",
    "wrong": "First check the ticket",
    "wrongMeaning": "Сначала проверь билет",
    "lexical": [
     {
      "id": "L-E01-005",
      "form": "check"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G73.order",
     "G18.the"
    ],
    "scene": "Последний шаг: передай указанный факт",
    "recognitionScene": "Последний шаг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В конце закрой сумку",
     "В конце запиши адрес"
    ]
   },
   {
    "expected": "Finally write the address",
    "meaning": "В конце запиши адрес",
    "wrong": "First write the address",
    "wrongMeaning": "Сначала запиши адрес",
    "lexical": [
     {
      "id": "L-K09-009",
      "form": "write"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-002",
      "form": "address"
     }
    ],
    "grammar": [
     "G73.order",
     "G18.the"
    ],
    "scene": "Последний шаг: передай указанный факт",
    "recognitionScene": "Последний шаг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В конце закрой сумку",
     "В конце проверь билет"
    ]
   }
  ]
 },
 "L-E09-004": {
  "word": "when",
  "cases": [
   {
    "expected": "When I arrive I call you",
    "meaning": "Когда я приезжаю я звоню вам",
    "wrong": "Before I arrive I call you",
    "wrongMeaning": "До приезда я звоню вам",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-020",
      "form": "arrive"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     }
    ],
    "grammar": [
     "G75.when"
    ],
    "scene": "Связь событий: передай указанный факт",
    "recognitionScene": "Связь событий",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Когда я ухожу я закрываю дверь",
     "Когда мы встречаемся мы разговариваем"
    ]
   },
   {
    "expected": "When I leave I close the door",
    "meaning": "Когда я ухожу я закрываю дверь",
    "wrong": "Before I leave I open the door",
    "wrongMeaning": "До ухода я открываю дверь",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-021",
      "form": "leave"
     },
     {
      "id": "L-K02-025",
      "form": "close"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-006",
      "form": "door"
     }
    ],
    "grammar": [
     "G75.when",
     "G18.the"
    ],
    "scene": "Связь событий: передай указанный факт",
    "recognitionScene": "Связь событий",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Когда я приезжаю я звоню вам",
     "Когда мы встречаемся мы разговариваем"
    ]
   },
   {
    "expected": "When we meet we talk",
    "meaning": "Когда мы встречаемся мы разговариваем",
    "wrong": "When we meet we read",
    "wrongMeaning": "Когда мы встречаемся мы читаем",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K01-008",
      "form": "meet"
     },
     {
      "id": "L-U01-011",
      "form": "talk"
     }
    ],
    "grammar": [
     "G75.when"
    ],
    "scene": "Связь событий: передай указанный факт",
    "recognitionScene": "Связь событий",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Когда я приезжаю я звоню вам",
     "Когда я ухожу я закрываю дверь"
    ]
   }
  ]
 },
 "L-E09-005": {
  "word": "if",
  "cases": [
   {
    "expected": "If you need help call me",
    "meaning": "Если вам нужна помощь позвоните мне",
    "wrong": "If you need help wait here",
    "wrongMeaning": "Если вам нужна помощь ждите здесь",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     },
     {
      "id": "L-K02-020",
      "form": "help"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     },
     {
      "id": "L-A07-001",
      "form": "me"
     }
    ],
    "grammar": [
     "G78.if",
     "G33.me"
    ],
    "scene": "Условие действия: передай указанный факт",
    "recognitionScene": "Условие действия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Если у вас есть время прочитайте сообщение",
     "Если вы устали отдохните"
    ]
   },
   {
    "expected": "If you have time read the message",
    "meaning": "Если у вас есть время прочитайте сообщение",
    "wrong": "If you have time write a message",
    "wrongMeaning": "Если у вас есть время напишите сообщение",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-002",
      "form": "have"
     },
     {
      "id": "L-K06-017",
      "form": "time"
     },
     {
      "id": "L-K09-008",
      "form": "read"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-006",
      "form": "message"
     }
    ],
    "grammar": [
     "G78.if",
     "G18.the"
    ],
    "scene": "Условие действия: передай указанный факт",
    "recognitionScene": "Условие действия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Если вам нужна помощь позвоните мне",
     "Если вы устали отдохните"
    ]
   },
   {
    "expected": "If you are tired rest",
    "meaning": "Если вы устали отдохните",
    "wrong": "If you are hungry eat",
    "wrongMeaning": "Если вы голодны поешьте",
    "lexical": [
     {
      "id": "L-U05-002",
      "form": "you are"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     },
     {
      "id": "L-E06-003",
      "form": "rest"
     }
    ],
    "grammar": [
     "G78.if",
     "G03.are"
    ],
    "scene": "Условие действия: передай указанный факт",
    "recognitionScene": "Условие действия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Если вам нужна помощь позвоните мне",
     "Если у вас есть время прочитайте сообщение"
    ]
   }
  ]
 },
 "L-E09-006": {
  "word": "that",
  "cases": [
   {
    "expected": "The bag that I need",
    "meaning": "Сумка которая мне нужна",
    "wrong": "The bag that I have",
    "wrongMeaning": "Сумка которая у меня есть",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-002",
      "form": "bag"
     },
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Относительное предложение: передай указанный факт",
    "recognitionScene": "Относительное предложение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Книга которую вы хотите",
     "Номер который мы бронируем"
    ]
   },
   {
    "expected": "The book that you want",
    "meaning": "Книга которую вы хотите",
    "wrong": "The book that you read",
    "wrongMeaning": "Книга которую вы читаете",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-005",
      "form": "book"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-003",
      "form": "want"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Относительное предложение: передай указанный факт",
    "recognitionScene": "Относительное предложение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сумка которая мне нужна",
     "Номер который мы бронируем"
    ]
   },
   {
    "expected": "The room that we book",
    "meaning": "Номер который мы бронируем",
    "wrong": "The room that we clean",
    "wrongMeaning": "Номер который мы убираем",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     },
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-P04-005",
      "form": "book"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Относительное предложение: передай указанный факт",
    "recognitionScene": "Относительное предложение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сумка которая мне нужна",
     "Книга которую вы хотите"
    ]
   }
  ]
 },
 "L-E09-007": {
  "word": "which",
  "cases": [
   {
    "expected": "The key which I need",
    "meaning": "Ключ который мне нужен",
    "wrong": "The key which I have",
    "wrongMeaning": "Ключ который у меня есть",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-004",
      "form": "key"
     },
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Относительное предложение о предмете: передай указанный факт",
    "recognitionScene": "Относительное предложение о предмете",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Билет который вы покупаете",
     "Карта которой мы пользуемся"
    ]
   },
   {
    "expected": "The ticket which you buy",
    "meaning": "Билет который вы покупаете",
    "wrong": "The ticket which you lose",
    "wrongMeaning": "Билет который вы теряете",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-028",
      "form": "buy"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Относительное предложение о предмете: передай указанный факт",
    "recognitionScene": "Относительное предложение о предмете",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Ключ который мне нужен",
     "Карта которой мы пользуемся"
    ]
   },
   {
    "expected": "The map which we use",
    "meaning": "Карта которой мы пользуемся",
    "wrong": "The map which we find",
    "wrongMeaning": "Карта которую мы находим",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-T01-004",
      "form": "map"
     },
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K02-030",
      "form": "use"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Относительное предложение о предмете: передай указанный факт",
    "recognitionScene": "Относительное предложение о предмете",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Ключ который мне нужен",
     "Билет который вы покупаете"
    ]
   }
  ]
 },
 "L-E09-012": {
  "word": "ever",
  "cases": [
   {
    "expected": "Have you ever booked a room?",
    "meaning": "Вы когда-нибудь бронировали номер?",
    "wrong": "Have you ever booked a ticket?",
    "wrongMeaning": "Вы когда-нибудь бронировали билет?",
    "lexical": [
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-E01-001",
      "form": "booked"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G77.ever",
     "G77.q",
     "G07.a"
    ],
    "scene": "Опыт до настоящего: передай указанный факт",
    "recognitionScene": "Опыт до настоящего",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы когда-нибудь посещали музей?",
     "Вы когда-нибудь теряли ключ?"
    ]
   },
   {
    "expected": "Have you ever visited the museum?",
    "meaning": "Вы когда-нибудь посещали музей?",
    "wrong": "Have you ever visited the park?",
    "wrongMeaning": "Вы когда-нибудь посещали парк?",
    "lexical": [
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-017",
      "form": "visited"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-017",
      "form": "museum"
     }
    ],
    "grammar": [
     "G77.ever",
     "G77.q",
     "G18.the"
    ],
    "scene": "Опыт до настоящего: передай указанный факт",
    "recognitionScene": "Опыт до настоящего",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы когда-нибудь бронировали номер?",
     "Вы когда-нибудь теряли ключ?"
    ]
   },
   {
    "expected": "Have you ever lost a key?",
    "meaning": "Вы когда-нибудь теряли ключ?",
    "wrong": "Have you ever lost a phone?",
    "wrongMeaning": "Вы когда-нибудь теряли телефон?",
    "lexical": [
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-027",
      "form": "lost"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P04-004",
      "form": "key"
     }
    ],
    "grammar": [
     "G77.ever",
     "G77.q",
     "G07.a"
    ],
    "scene": "Опыт до настоящего: передай указанный факт",
    "recognitionScene": "Опыт до настоящего",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы когда-нибудь бронировали номер?",
     "Вы когда-нибудь посещали музей?"
    ]
   }
  ]
 },
 "L-E09-013": {
  "word": "never",
  "cases": [
   {
    "expected": "I have never booked a room",
    "meaning": "Я никогда не бронировал номер",
    "wrong": "I have already booked a room",
    "wrongMeaning": "Я уже забронировал номер",
    "lexical": [
     {
      "id": "L-U05-016",
      "form": "I have"
     },
     {
      "id": "L-E01-001",
      "form": "booked"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G77.never",
     "G07.a",
     "G76.have"
    ],
    "scene": "Отсутствие опыта: передай указанный факт",
    "recognitionScene": "Отсутствие опыта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мы никогда не посещали музей",
     "Я никогда не терял паспорт"
    ]
   },
   {
    "expected": "We have never visited the museum",
    "meaning": "Мы никогда не посещали музей",
    "wrong": "We have already visited the museum",
    "wrongMeaning": "Мы уже посетили музей",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-K09-017",
      "form": "visited"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-017",
      "form": "museum"
     }
    ],
    "grammar": [
     "G77.never",
     "G18.the",
     "G76.have"
    ],
    "scene": "Отсутствие опыта: передай указанный факт",
    "recognitionScene": "Отсутствие опыта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я никогда не бронировал номер",
     "Я никогда не терял паспорт"
    ]
   },
   {
    "expected": "I have never lost a passport",
    "meaning": "Я никогда не терял паспорт",
    "wrong": "I have just lost a passport",
    "wrongMeaning": "Я только что потерял паспорт",
    "lexical": [
     {
      "id": "L-U05-016",
      "form": "I have"
     },
     {
      "id": "L-K02-027",
      "form": "lost"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P04-003",
      "form": "passport"
     }
    ],
    "grammar": [
     "G77.never",
     "G07.a",
     "G76.have"
    ],
    "scene": "Отсутствие опыта: передай указанный факт",
    "recognitionScene": "Отсутствие опыта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я никогда не бронировал номер",
     "Мы никогда не посещали музей"
    ]
   }
  ]
 },
 "L-E09-014": {
  "word": "just",
  "cases": [
   {
    "expected": "I have just bought a ticket",
    "meaning": "Я только что купил билет",
    "wrong": "I have already bought a ticket",
    "wrongMeaning": "Я уже купил билет",
    "lexical": [
     {
      "id": "L-U05-016",
      "form": "I have"
     },
     {
      "id": "L-K02-028",
      "form": "bought"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G77.just",
     "G07.a",
     "G76.have"
    ],
    "scene": "Только что совершённое действие: передай указанный факт",
    "recognitionScene": "Только что совершённое действие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мы только что забронировали номер",
     "Вы только что получили сообщение"
    ]
   },
   {
    "expected": "We have just booked a room",
    "meaning": "Мы только что забронировали номер",
    "wrong": "We have never booked a room",
    "wrongMeaning": "Мы никогда не бронировали номер",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-E01-001",
      "form": "booked"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G77.just",
     "G07.a",
     "G76.have"
    ],
    "scene": "Только что совершённое действие: передай указанный факт",
    "recognitionScene": "Только что совершённое действие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я только что купил билет",
     "Вы только что получили сообщение"
    ]
   },
   {
    "expected": "You have just received a message",
    "meaning": "Вы только что получили сообщение",
    "wrong": "You have already received a message",
    "wrongMeaning": "Вы уже получили сообщение",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-E09-020",
      "form": "received"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U03-006",
      "form": "message"
     }
    ],
    "grammar": [
     "G77.just",
     "G07.a",
     "G76.have"
    ],
    "scene": "Только что совершённое действие: передай указанный факт",
    "recognitionScene": "Только что совершённое действие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я только что купил билет",
     "Мы только что забронировали номер"
    ]
   }
  ]
 },
 "L-E09-015": {
  "word": "already",
  "cases": [
   {
    "expected": "I have already paid the bill",
    "meaning": "Я уже оплатил счёт",
    "wrong": "I have not paid the bill yet",
    "wrongMeaning": "Я ещё не оплатил счёт",
    "lexical": [
     {
      "id": "L-U05-016",
      "form": "I have"
     },
     {
      "id": "L-K02-029",
      "form": "paid"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-023",
      "form": "bill"
     }
    ],
    "grammar": [
     "G77.already",
     "G18.the",
     "G76.have"
    ],
    "scene": "Действие уже завершилось: передай указанный факт",
    "recognitionScene": "Действие уже завершилось",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мы уже проверили адрес",
     "Вы уже купили билет"
    ]
   },
   {
    "expected": "We have already checked the address",
    "meaning": "Мы уже проверили адрес",
    "wrong": "We have not checked the address yet",
    "wrongMeaning": "Мы ещё не проверили адрес",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-E01-005",
      "form": "checked"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-002",
      "form": "address"
     }
    ],
    "grammar": [
     "G77.already",
     "G18.the",
     "G76.have"
    ],
    "scene": "Действие уже завершилось: передай указанный факт",
    "recognitionScene": "Действие уже завершилось",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я уже оплатил счёт",
     "Вы уже купили билет"
    ]
   },
   {
    "expected": "You have already bought a ticket",
    "meaning": "Вы уже купили билет",
    "wrong": "You have not bought a ticket yet",
    "wrongMeaning": "Вы ещё не купили билет",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-K02-028",
      "form": "bought"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G77.already",
     "G07.a",
     "G76.have"
    ],
    "scene": "Действие уже завершилось: передай указанный факт",
    "recognitionScene": "Действие уже завершилось",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я уже оплатил счёт",
     "Мы уже проверили адрес"
    ]
   }
  ]
 },
 "L-E09-016": {
  "word": "yet",
  "cases": [
   {
    "expected": "I have not booked a room yet",
    "meaning": "Я ещё не забронировал номер",
    "wrong": "I have already booked a room",
    "wrongMeaning": "Я уже забронировал номер",
    "lexical": [
     {
      "id": "L-U05-016",
      "form": "I have"
     },
     {
      "id": "L-A02-008",
      "form": "not"
     },
     {
      "id": "L-E01-001",
      "form": "booked"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G77.yet",
     "G77.neg",
     "G07.a",
     "G76.have"
    ],
    "scene": "Действие пока не выполнено: передай указанный факт",
    "recognitionScene": "Действие пока не выполнено",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мы ещё не оплатили счёт",
     "Вы ещё не проверили номер"
    ]
   },
   {
    "expected": "We have not paid the bill yet",
    "meaning": "Мы ещё не оплатили счёт",
    "wrong": "We have already paid the bill",
    "wrongMeaning": "Мы уже оплатили счёт",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U05-017",
      "form": "have not"
     },
     {
      "id": "L-K02-029",
      "form": "paid"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-023",
      "form": "bill"
     }
    ],
    "grammar": [
     "G77.yet",
     "G77.neg",
     "G18.the",
     "G76.have"
    ],
    "scene": "Действие пока не выполнено: передай указанный факт",
    "recognitionScene": "Действие пока не выполнено",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я ещё не забронировал номер",
     "Вы ещё не проверили номер"
    ]
   },
   {
    "expected": "You have not checked the number yet",
    "meaning": "Вы ещё не проверили номер",
    "wrong": "You have already checked the number",
    "wrongMeaning": "Вы уже проверили номер",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U05-017",
      "form": "have not"
     },
     {
      "id": "L-E01-005",
      "form": "checked"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-T01-005",
      "form": "number"
     }
    ],
    "grammar": [
     "G77.yet",
     "G77.neg",
     "G18.the",
     "G76.have"
    ],
    "scene": "Действие пока не выполнено: передай указанный факт",
    "recognitionScene": "Действие пока не выполнено",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я ещё не забронировал номер",
     "Мы ещё не оплатили счёт"
    ]
   }
  ]
 },
 "L-E09-017": {
  "word": "rain",
  "cases": [
   {
    "expected": "It will rain today",
    "meaning": "Сегодня будет дождь",
    "wrong": "It will rain tomorrow",
    "wrongMeaning": "Завтра будет дождь",
    "lexical": [
     {
      "id": "L-A01-004",
      "form": "it"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-K06-001",
      "form": "today"
     }
    ],
    "grammar": [
     "G60.will",
     "G04.it"
    ],
    "scene": "Прогноз погоды: передай указанный факт",
    "recognitionScene": "Прогноз погоды",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сегодня вечером будет дождь",
     "Скоро пойдёт дождь"
    ]
   },
   {
    "expected": "It will rain tonight",
    "meaning": "Сегодня вечером будет дождь",
    "wrong": "It will rain tomorrow",
    "wrongMeaning": "Завтра будет дождь",
    "lexical": [
     {
      "id": "L-A01-004",
      "form": "it"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-U02-019",
      "form": "tonight"
     }
    ],
    "grammar": [
     "G60.will",
     "G04.it"
    ],
    "scene": "Прогноз погоды: передай указанный факт",
    "recognitionScene": "Прогноз погоды",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сегодня будет дождь",
     "Скоро пойдёт дождь"
    ]
   },
   {
    "expected": "It will rain soon",
    "meaning": "Скоро пойдёт дождь",
    "wrong": "It will rain later",
    "wrongMeaning": "Дождь пойдёт позже",
    "lexical": [
     {
      "id": "L-A01-004",
      "form": "it"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-K13-042",
      "form": "soon"
     }
    ],
    "grammar": [
     "G60.will",
     "G04.it"
    ],
    "scene": "Прогноз погоды: передай указанный факт",
    "recognitionScene": "Прогноз погоды",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сегодня будет дождь",
     "Сегодня вечером будет дождь"
    ]
   }
  ]
 },
 "L-B01-001": {"word":"for","cases":[{"expected":"for a week","meaning":"в течение недели","wrong":"for a month","wrongMeaning":"в течение месяца","lexical":[{"id":"L-A02-005","form":"a"},{"id":"L-K06-008","form":"week"}],"grammar":["G07.a"],"scene":"Бронирование: длительность проживания","recognitionScene":"Определи указанный интервал длительности.","accepted":[],"alternatives":[],"extraDistractors":["до начала недели","после окончания недели"]},{"expected":"for a month","meaning":"в течение месяца","wrong":"for a year","wrongMeaning":"в течение года","lexical":[{"id":"L-A02-005","form":"a"},{"id":"L-K06-009","form":"month"}],"grammar":["G07.a"],"scene":"План поездки: длительность пребывания","recognitionScene":"Определи указанный интервал длительности.","accepted":[],"alternatives":[],"extraDistractors":["до начала месяца","после окончания месяца"]},{"expected":"for a year","meaning":"в течение года","wrong":"for a week","wrongMeaning":"в течение недели","lexical":[{"id":"L-A02-005","form":"a"},{"id":"L-K06-010","form":"year"}],"grammar":["G07.a"],"scene":"Рабочая запись: длительность периода","recognitionScene":"Определи указанный интервал длительности.","accepted":[],"alternatives":[],"extraDistractors":["до начала года","после окончания года"]}]},
 "L-B01-003": {
  "word": "although",
  "cases": [
   {
    "expected": "Although I am tired I work",
    "meaning": "Хотя я устал я работаю",
    "wrong": "Because I am tired I rest",
    "wrongMeaning": "Потому что я устал я отдыхаю",
    "lexical": [
     {
      "id": "L-U05-001",
      "form": "I am"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     },
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-001",
      "form": "work"
     }
    ],
    "grammar": [
     "G84.although",
     "G03.am"
    ],
    "scene": "Уступка: передай указанный факт",
    "recognitionScene": "Уступка",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Хотя холодно мы гуляем",
     "Хотя вы заняты вы помогаете мне"
    ]
   },
   {
    "expected": "Although it is cold we walk",
    "meaning": "Хотя холодно мы гуляем",
    "wrong": "Because it is cold we stay home",
    "wrongMeaning": "Потому что холодно мы остаёмся дома",
    "lexical": [
     {
      "id": "L-U05-005",
      "form": "it is"
     },
     {
      "id": "L-Z01-001",
      "form": "cold"
     },
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K09-011",
      "form": "walk"
     }
    ],
    "grammar": [
     "G84.although",
     "G04.it",
     "G16.s"
    ],
    "scene": "Уступка: передай указанный факт",
    "recognitionScene": "Уступка",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Хотя я устал я работаю",
     "Хотя вы заняты вы помогаете мне"
    ]
   },
   {
    "expected": "Although you are busy you help me",
    "meaning": "Хотя вы заняты вы помогаете мне",
    "wrong": "Because you are busy you leave",
    "wrongMeaning": "Потому что вы заняты вы уходите",
    "lexical": [
     {
      "id": "L-U05-002",
      "form": "you are"
     },
     {
      "id": "L-K08-015",
      "form": "busy"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-020",
      "form": "help"
     },
     {
      "id": "L-A07-001",
      "form": "me"
     }
    ],
    "grammar": [
     "G84.although",
     "G03.are",
     "G33.me"
    ],
    "scene": "Уступка: передай указанный факт",
    "recognitionScene": "Уступка",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Хотя я устал я работаю",
     "Хотя холодно мы гуляем"
    ]
   }
  ]
 },
 "L-B01-004": {
  "word": "while",
  "cases": [
   {
    "expected": "I read while you cook",
    "meaning": "Я читаю пока вы готовите",
    "wrong": "I cook while you read",
    "wrongMeaning": "Я готовлю пока вы читаете",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-008",
      "form": "read"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-014",
      "form": "cook"
     }
    ],
    "grammar": [
     "G84.while",
     "G22.base"
    ],
    "scene": "Одновременность действий: передай указанный факт",
    "recognitionScene": "Одновременность действий",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мы ждём пока вы платите",
     "Я пишу пока вы говорите"
    ]
   },
   {
    "expected": "We wait while you pay",
    "meaning": "Мы ждём пока вы платите",
    "wrong": "We pay while you wait",
    "wrongMeaning": "Мы платим пока вы ждёте",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K02-021",
      "form": "wait"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-029",
      "form": "pay"
     }
    ],
    "grammar": [
     "G84.while",
     "G22.plural"
    ],
    "scene": "Одновременность действий: передай указанный факт",
    "recognitionScene": "Одновременность действий",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я читаю пока вы готовите",
     "Я пишу пока вы говорите"
    ]
   },
   {
    "expected": "I write while you talk",
    "meaning": "Я пишу пока вы говорите",
    "wrong": "I talk while you write",
    "wrongMeaning": "Я говорю пока вы пишете",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-009",
      "form": "write"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U01-011",
      "form": "talk"
     }
    ],
    "grammar": [
     "G84.while",
     "G22.base"
    ],
    "scene": "Одновременность действий: передай указанный факт",
    "recognitionScene": "Одновременность действий",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я читаю пока вы готовите",
     "Мы ждём пока вы платите"
    ]
   }
  ]
 },
 "L-B01-005": {
  "word": "would",
  "cases": [
   {
    "expected": "I would buy the ticket if I had money",
    "meaning": "Я купил бы билет если бы у меня были деньги",
    "wrong": "I would sell the ticket if I had money",
    "wrongMeaning": "Я продал бы билет если бы у меня были деньги",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-028",
      "form": "buy"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     },
     {
      "id": "L-E09-005",
      "form": "if"
     },
     {
      "id": "L-P07-002",
      "form": "had"
     },
     {
      "id": "L-T01-011",
      "form": "money"
     }
    ],
    "grammar": [
     "G85.hyp",
     "G18.the"
    ],
    "scene": "Гипотетический результат: передай указанный факт",
    "recognitionScene": "Гипотетический результат",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мы остались бы если бы у нас было время",
     "Я позвонил бы если бы у меня был телефон"
    ]
   },
   {
    "expected": "We would stay if we had time",
    "meaning": "Мы остались бы если бы у нас было время",
    "wrong": "We would leave if we had time",
    "wrongMeaning": "Мы ушли бы если бы у нас было время",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K09-018",
      "form": "stay"
     },
     {
      "id": "L-E09-005",
      "form": "if"
     },
     {
      "id": "L-P07-002",
      "form": "had"
     },
     {
      "id": "L-K06-017",
      "form": "time"
     }
    ],
    "grammar": [
     "G85.hyp"
    ],
    "scene": "Гипотетический результат: передай указанный факт",
    "recognitionScene": "Гипотетический результат",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я купил бы билет если бы у меня были деньги",
     "Я позвонил бы если бы у меня был телефон"
    ]
   },
   {
    "expected": "I would call if I had a phone",
    "meaning": "Я позвонил бы если бы у меня был телефон",
    "wrong": "I would write if I had a phone",
    "wrongMeaning": "Я написал бы если бы у меня был телефон",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     },
     {
      "id": "L-E09-005",
      "form": "if"
     },
     {
      "id": "L-P07-002",
      "form": "had"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P04-001",
      "form": "phone"
     }
    ],
    "grammar": [
     "G85.hyp",
     "G07.a"
    ],
    "scene": "Гипотетический результат: передай указанный факт",
    "recognitionScene": "Гипотетический результат",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я купил бы билет если бы у меня были деньги",
     "Мы остались бы если бы у нас было время"
    ]
   }
  ]
 },
 "L-B01-006": {
  "word": "may",
  "cases": [
   {
    "expected": "I may arrive late",
    "meaning": "Возможно я приеду поздно",
    "wrong": "I may arrive early",
    "wrongMeaning": "Возможно я приеду рано",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-020",
      "form": "arrive"
     },
     {
      "id": "L-K06-013",
      "form": "late"
     }
    ],
    "grammar": [
     "G88.may"
    ],
    "scene": "Возможное событие: передай указанный факт",
    "recognitionScene": "Возможное событие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Возможно мы останемся здесь",
     "Возможно вам понадобится помощь"
    ]
   },
   {
    "expected": "We may stay here",
    "meaning": "Возможно мы останемся здесь",
    "wrong": "We may leave",
    "wrongMeaning": "Возможно мы уйдём",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K09-018",
      "form": "stay"
     },
     {
      "id": "L-A01-008",
      "form": "here"
     }
    ],
    "grammar": [
     "G88.may"
    ],
    "scene": "Возможное событие: передай указанный факт",
    "recognitionScene": "Возможное событие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Возможно я приеду поздно",
     "Возможно вам понадобится помощь"
    ]
   },
   {
    "expected": "You may need help",
    "meaning": "Возможно вам понадобится помощь",
    "wrong": "You may need money",
    "wrongMeaning": "Возможно вам понадобятся деньги",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     },
     {
      "id": "L-K02-020",
      "form": "help"
     }
    ],
    "grammar": [
     "G88.may"
    ],
    "scene": "Возможное событие: передай указанный факт",
    "recognitionScene": "Возможное событие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Возможно я приеду поздно",
     "Возможно мы останемся здесь"
    ]
   }
  ]
 },
 "L-B01-007": {
  "word": "might",
  "cases": [
   {
    "expected": "I might call tonight",
    "meaning": "Возможно я позвоню сегодня вечером",
    "wrong": "I might call tomorrow",
    "wrongMeaning": "Возможно я позвоню завтра",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     },
     {
      "id": "L-U02-019",
      "form": "tonight"
     }
    ],
    "grammar": [
     "G88.might"
    ],
    "scene": "Неуверенное предположение: передай указанный факт",
    "recognitionScene": "Неуверенное предположение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Возможно мы поедем завтра",
     "Возможно вам понадобится карта"
    ]
   },
   {
    "expected": "We might travel tomorrow",
    "meaning": "Возможно мы поедем завтра",
    "wrong": "We might travel today",
    "wrongMeaning": "Возможно мы поедем сегодня",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K09-019",
      "form": "travel"
     },
     {
      "id": "L-K06-002",
      "form": "tomorrow"
     }
    ],
    "grammar": [
     "G88.might"
    ],
    "scene": "Неуверенное предположение: передай указанный факт",
    "recognitionScene": "Неуверенное предположение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Возможно я позвоню сегодня вечером",
     "Возможно вам понадобится карта"
    ]
   },
   {
    "expected": "You might need a map",
    "meaning": "Возможно вам понадобится карта",
    "wrong": "You might need a ticket",
    "wrongMeaning": "Возможно вам понадобится билет",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-T01-004",
      "form": "map"
     }
    ],
    "grammar": [
     "G88.might",
     "G07.a"
    ],
    "scene": "Неуверенное предположение: передай указанный факт",
    "recognitionScene": "Неуверенное предположение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Возможно я позвоню сегодня вечером",
     "Возможно мы поедем завтра"
    ]
   }
  ]
 },
 "L-B01-008": {
  "word": "could",
  "cases": [
   {
    "expected": "It could rain today",
    "meaning": "Возможно сегодня будет дождь",
    "wrong": "It could rain tomorrow",
    "wrongMeaning": "Возможно завтра будет дождь",
    "lexical": [
     {
      "id": "L-A01-004",
      "form": "it"
     },
     {
      "id": "L-E09-017",
      "form": "rain"
     },
     {
      "id": "L-K06-001",
      "form": "today"
     }
    ],
    "grammar": [
     "G88.could"
    ],
    "scene": "Возможность события: передай указанный факт",
    "recognitionScene": "Возможность события",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Возможно автобус приедет поздно",
     "Возможно магазин закроется рано"
    ]
   },
   {
    "expected": "The bus could arrive late",
    "meaning": "Возможно автобус приедет поздно",
    "wrong": "The bus could arrive early",
    "wrongMeaning": "Возможно автобус приедет рано",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-002",
      "form": "bus"
     },
     {
      "id": "L-K09-020",
      "form": "arrive"
     },
     {
      "id": "L-K06-013",
      "form": "late"
     }
    ],
    "grammar": [
     "G88.could",
     "G18.the"
    ],
    "scene": "Возможность события: передай указанный факт",
    "recognitionScene": "Возможность события",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Возможно сегодня будет дождь",
     "Возможно магазин закроется рано"
    ]
   },
   {
    "expected": "The shop could close early",
    "meaning": "Возможно магазин закроется рано",
    "wrong": "The shop could close late",
    "wrongMeaning": "Возможно магазин закроется поздно",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-015",
      "form": "shop"
     },
     {
      "id": "L-K02-025",
      "form": "close"
     },
     {
      "id": "L-K06-012",
      "form": "early"
     }
    ],
    "grammar": [
     "G88.could",
     "G18.the"
    ],
    "scene": "Возможность события: передай указанный факт",
    "recognitionScene": "Возможность события",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Возможно сегодня будет дождь",
     "Возможно автобус приедет поздно"
    ]
   }
  ]
 },
 "L-B01-009": {
  "word": "used to",
  "cases": [
   {
    "expected": "I used to work here",
    "meaning": "Раньше я обычно работал здесь",
    "wrong": "I work here now",
    "wrongMeaning": "Сейчас я работаю здесь",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-001",
      "form": "work"
     },
     {
      "id": "L-A01-008",
      "form": "here"
     }
    ],
    "grammar": [
     "G89.used"
    ],
    "scene": "Прежняя привычка: передай указанный факт",
    "recognitionScene": "Прежняя привычка",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Раньше мы жили в городе",
     "Раньше вы ходили в школу пешком"
    ]
   },
   {
    "expected": "We used to live in the city",
    "meaning": "Раньше мы жили в городе",
    "wrong": "We live in the city now",
    "wrongMeaning": "Сейчас мы живём в городе",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-Z02-006",
      "form": "live"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P01-002",
      "form": "city"
     }
    ],
    "grammar": [
     "G89.used",
     "G18.the",
     "G15.in"
    ],
    "scene": "Прежняя привычка: передай указанный факт",
    "recognitionScene": "Прежняя привычка",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Раньше я обычно работал здесь",
     "Раньше вы ходили в школу пешком"
    ]
   },
   {
    "expected": "You used to walk to school",
    "meaning": "Раньше вы ходили в школу пешком",
    "wrong": "You walk to school now",
    "wrongMeaning": "Сейчас вы ходите в школу пешком",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-011",
      "form": "walk"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-U03-004",
      "form": "school"
     }
    ],
    "grammar": [
     "G89.used",
     "G45.tofrom"
    ],
    "scene": "Прежняя привычка: передай указанный факт",
    "recognitionScene": "Прежняя привычка",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Раньше я обычно работал здесь",
     "Раньше мы жили в городе"
    ]
   }
  ]
 },
 "L-B01-011": {
  "word": "manage",
  "cases": [
   {
    "expected": "I manage to find the key",
    "meaning": "Мне удаётся найти ключ",
    "wrong": "I try to find the key",
    "wrongMeaning": "Я пытаюсь найти ключ",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K02-026",
      "form": "find"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-004",
      "form": "key"
     }
    ],
    "grammar": [
     "G65.want",
     "G22.base",
     "G18.the"
    ],
    "scene": "Успешное преодоление трудности: передай указанный факт",
    "recognitionScene": "Успешное преодоление трудности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Нам удаётся закончить работу",
     "Вам удаётся открыть дверь"
    ]
   },
   {
    "expected": "We manage to finish the work",
    "meaning": "Нам удаётся закончить работу",
    "wrong": "We try to finish the work",
    "wrongMeaning": "Мы пытаемся закончить работу",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K02-023",
      "form": "finish"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U06-006",
      "form": "work"
     }
    ],
    "grammar": [
     "G65.want",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Успешное преодоление трудности: передай указанный факт",
    "recognitionScene": "Успешное преодоление трудности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне удаётся найти ключ",
     "Вам удаётся открыть дверь"
    ]
   },
   {
    "expected": "You manage to open the door",
    "meaning": "Вам удаётся открыть дверь",
    "wrong": "You try to open the door",
    "wrongMeaning": "Вы пытаетесь открыть дверь",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K02-024",
      "form": "open"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-006",
      "form": "door"
     }
    ],
    "grammar": [
     "G65.want",
     "G22.base",
     "G18.the"
    ],
    "scene": "Успешное преодоление трудности: передай указанный факт",
    "recognitionScene": "Успешное преодоление трудности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне удаётся найти ключ",
     "Нам удаётся закончить работу"
    ]
   }
  ]
 },
 "L-K02-013": {
  "word": "listen",
  "cases": [
   {
    "expected": "I listen to music",
    "meaning": "Я слушаю музыку",
    "wrong": "I hear music",
    "wrongMeaning": "Я слышу музыку",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-U03-001",
      "form": "music"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Внимательное слушание: передай указанный факт",
    "recognitionScene": "Внимательное слушание",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы слушаете учителя",
     "Я слушаю водителя"
    ]
   },
   {
    "expected": "You listen to the teacher",
    "meaning": "Вы слушаете учителя",
    "wrong": "You look at the teacher",
    "wrongMeaning": "Вы смотрите на учителя",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-007",
      "form": "teacher"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G45.tofrom"
    ],
    "scene": "Внимательное слушание: передай указанный факт",
    "recognitionScene": "Внимательное слушание",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я слушаю музыку",
     "Я слушаю водителя"
    ]
   },
   {
    "expected": "I listen to the driver",
    "meaning": "Я слушаю водителя",
    "wrong": "I look at the driver",
    "wrongMeaning": "Я смотрю на водителя",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K09-004",
      "form": "driver"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G45.tofrom"
    ],
    "scene": "Внимательное слушание: передай указанный факт",
    "recognitionScene": "Внимательное слушание",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я слушаю музыку",
     "Вы слушаете учителя"
    ]
   }
  ]
 },
 "L-K02-021": {
  "word": "wait",
  "cases": [
   {
    "expected": "Wait here",
    "meaning": "Жди здесь",
    "wrong": "Come here",
    "wrongMeaning": "Иди сюда",
    "lexical": [
     {
      "id": "L-A01-008",
      "form": "here"
     }
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Ожидание: передай указанный факт",
    "recognitionScene": "Ожидание",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Подожди снаружи",
     "Подожди внутри"
    ]
   },
   {
    "expected": "Wait outside",
    "meaning": "Подожди снаружи",
    "wrong": "Come outside",
    "wrongMeaning": "Выйди наружу",
    "lexical": [
     {
      "id": "L-U02-016",
      "form": "outside"
     }
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Ожидание: передай указанный факт",
    "recognitionScene": "Ожидание",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Жди здесь",
     "Подожди внутри"
    ]
   },
   {
    "expected": "Wait inside",
    "meaning": "Подожди внутри",
    "wrong": "Come inside",
    "wrongMeaning": "Войди внутрь",
    "lexical": [
     {
      "id": "L-U02-017",
      "form": "inside"
     }
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Ожидание: передай указанный факт",
    "recognitionScene": "Ожидание",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Жди здесь",
     "Подожди снаружи"
    ]
   }
  ]
 },
 "L-K03-012": {
  "word": "person",
  "cases": [
   {
    "expected": "A person at the station",
    "meaning": "Человек на вокзале",
    "wrong": "A bag at the station",
    "wrongMeaning": "Сумка на вокзале",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-001",
      "form": "station"
     }
    ],
    "grammar": [
     "G07.a",
     "G18.the",
     "G15.at"
    ],
    "scene": "Человек: передай указанный факт",
    "recognitionScene": "Человек",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Человек в парке",
     "Человек в магазине"
    ]
   },
   {
    "expected": "A person in the park",
    "meaning": "Человек в парке",
    "wrong": "A dog in the park",
    "wrongMeaning": "Собака в парке",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-018",
      "form": "park"
     }
    ],
    "grammar": [
     "G07.a",
     "G18.the",
     "G15.in"
    ],
    "scene": "Человек: передай указанный факт",
    "recognitionScene": "Человек",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Человек на вокзале",
     "Человек в магазине"
    ]
   },
   {
    "expected": "A person in the shop",
    "meaning": "Человек в магазине",
    "wrong": "A box in the shop",
    "wrongMeaning": "Коробка в магазине",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-015",
      "form": "shop"
     }
    ],
    "grammar": [
     "G07.a",
     "G18.the",
     "G15.in"
    ],
    "scene": "Человек: передай указанный факт",
    "recognitionScene": "Человек",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Человек на вокзале",
     "Человек в парке"
    ]
   }
  ]
 },
 "L-K06-007": {
  "word": "night",
  "cases": [
   {
    "expected": "At night",
    "meaning": "Ночью",
    "wrong": "In the morning",
    "wrongMeaning": "Утром",
    "lexical": [
     {
      "id": "L-A06-003",
      "form": "at"
     }
    ],
    "grammar": [
     "G43.in",
     "G42.at"
    ],
    "scene": "Ночное время: передай указанный факт",
    "recognitionScene": "Ночное время",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Прошлой ночью",
     "Тихая ночь"
    ]
   },
   {
    "expected": "Last night",
    "meaning": "Прошлой ночью",
    "wrong": "Last week",
    "wrongMeaning": "На прошлой неделе",
    "lexical": [
     {
      "id": "L-Z01-004",
      "form": "last"
     }
    ],
    "grammar": [
     "G43.in"
    ],
    "scene": "Ночное время: передай указанный факт",
    "recognitionScene": "Ночное время",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Ночью",
     "Тихая ночь"
    ]
   },
   {
    "expected": "A quiet night",
    "meaning": "Тихая ночь",
    "wrong": "A quiet morning",
    "wrongMeaning": "Тихое утро",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K08-014",
      "form": "quiet"
     }
    ],
    "grammar": [
     "G43.in",
     "G07.a"
    ],
    "scene": "Ночное время: передай указанный факт",
    "recognitionScene": "Ночное время",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Ночью",
     "Прошлой ночью"
    ]
   }
  ]
 },
 "L-K06-017": {
  "word": "time",
  "cases": [
   {
    "expected": "Some time",
    "meaning": "Немного времени",
    "wrong": "Some money",
    "wrongMeaning": "Немного денег",
    "lexical": [
     {
      "id": "L-R02-001",
      "form": "some"
     }
    ],
    "grammar": [
     "G38.some"
    ],
    "scene": "Время как ресурс: передай указанный факт",
    "recognitionScene": "Время как ресурс",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Больше времени",
     "Достаточно времени"
    ]
   },
   {
    "expected": "More time",
    "meaning": "Больше времени",
    "wrong": "More money",
    "wrongMeaning": "Больше денег",
    "lexical": [
     {
      "id": "L-K11-006",
      "form": "more"
     }
    ],
    "grammar": [
     "G38.some"
    ],
    "scene": "Время как ресурс: передай указанный факт",
    "recognitionScene": "Время как ресурс",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Немного времени",
     "Достаточно времени"
    ]
   },
   {
    "expected": "Enough time",
    "meaning": "Достаточно времени",
    "wrong": "Enough money",
    "wrongMeaning": "Достаточно денег",
    "lexical": [
     {
      "id": "L-E02-010",
      "form": "enough"
     }
    ],
    "grammar": [
     "G38.some"
    ],
    "scene": "Время как ресурс: передай указанный факт",
    "recognitionScene": "Время как ресурс",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Немного времени",
     "Больше времени"
    ]
   }
  ]
 },
 "L-K07-019": {
  "word": "left",
  "cases": [
   {
    "expected": "Turn left at the bank",
    "meaning": "Поверни налево у банка",
    "wrong": "Turn right at the bank",
    "wrongMeaning": "Поверни направо у банка",
    "lexical": [
     {
      "id": "L-D01-005",
      "form": "turn"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-011",
      "form": "bank"
     }
    ],
    "grammar": [
     "G45.directions",
     "G18.the",
     "G15.at"
    ],
    "scene": "Направление налево: передай указанный факт",
    "recognitionScene": "Направление налево",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Поверни налево у гостиницы",
     "Поверни налево у вокзала"
    ]
   },
   {
    "expected": "Turn left at the hotel",
    "meaning": "Поверни налево у гостиницы",
    "wrong": "Turn right at the hotel",
    "wrongMeaning": "Поверни направо у гостиницы",
    "lexical": [
     {
      "id": "L-D01-005",
      "form": "turn"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G45.directions",
     "G18.the",
     "G15.at"
    ],
    "scene": "Направление налево: передай указанный факт",
    "recognitionScene": "Направление налево",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Поверни налево у банка",
     "Поверни налево у вокзала"
    ]
   },
   {
    "expected": "Turn left at the station",
    "meaning": "Поверни налево у вокзала",
    "wrong": "Turn right at the station",
    "wrongMeaning": "Поверни направо у вокзала",
    "lexical": [
     {
      "id": "L-D01-005",
      "form": "turn"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-001",
      "form": "station"
     }
    ],
    "grammar": [
     "G45.directions",
     "G18.the",
     "G15.at"
    ],
    "scene": "Направление налево: передай указанный факт",
    "recognitionScene": "Направление налево",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Поверни налево у банка",
     "Поверни налево у гостиницы"
    ]
   }
  ]
 },
 "L-K10-001": {
  "word": "and",
  "cases": [
   {
    "expected": "Tea and bread",
    "meaning": "Чай и хлеб",
    "wrong": "Tea or bread",
    "wrongMeaning": "Чай или хлеб",
    "lexical": [
     {
      "id": "L-R01-014",
      "form": "tea"
     },
     {
      "id": "L-K05-006",
      "form": "bread"
     }
    ],
    "grammar": [
     "G71.and"
    ],
    "scene": "Объединение двух предметов: передай указанный факт",
    "recognitionScene": "Объединение двух предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сумка и билет",
     "Молоко и сахар"
    ]
   },
   {
    "expected": "A bag and a ticket",
    "meaning": "Сумка и билет",
    "wrong": "A bag or a ticket",
    "wrongMeaning": "Сумка или билет",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P04-002",
      "form": "bag"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G71.and",
     "G07.a"
    ],
    "scene": "Объединение двух предметов: передай указанный факт",
    "recognitionScene": "Объединение двух предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Чай и хлеб",
     "Молоко и сахар"
    ]
   },
   {
    "expected": "Milk and sugar",
    "meaning": "Молоко и сахар",
    "wrong": "Milk or sugar",
    "wrongMeaning": "Молоко или сахар",
    "lexical": [
     {
      "id": "L-K05-004",
      "form": "milk"
     },
     {
      "id": "L-R01-013",
      "form": "sugar"
     }
    ],
    "grammar": [
     "G71.and"
    ],
    "scene": "Объединение двух предметов: передай указанный факт",
    "recognitionScene": "Объединение двух предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Чай и хлеб",
     "Сумка и билет"
    ]
   }
  ]
 },
 "L-K10-002": {
  "word": "but",
  "cases": [
   {
    "expected": "It is cheap but old",
    "meaning": "Это дешёвое но старое",
    "wrong": "It is cheap and new",
    "wrongMeaning": "Это дешёвое и новое",
    "lexical": [
     {
      "id": "L-U05-005",
      "form": "it is"
     },
     {
      "id": "L-K08-010",
      "form": "cheap"
     },
     {
      "id": "L-K08-017",
      "form": "old"
     }
    ],
    "grammar": [
     "G71.but",
     "G04.itref",
     "G16.s"
    ],
    "scene": "Противопоставление: передай указанный факт",
    "recognitionScene": "Противопоставление",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Это маленькое но удобное",
     "Я устал но готов"
    ]
   },
   {
    "expected": "It is small but comfortable",
    "meaning": "Это маленькое но удобное",
    "wrong": "It is small and uncomfortable",
    "wrongMeaning": "Это маленькое и неудобное",
    "lexical": [
     {
      "id": "L-U05-005",
      "form": "it is"
     },
     {
      "id": "L-K08-012",
      "form": "small"
     },
     {
      "id": "L-K13-020",
      "form": "comfortable"
     }
    ],
    "grammar": [
     "G71.but",
     "G04.itref",
     "G16.s"
    ],
    "scene": "Противопоставление: передай указанный факт",
    "recognitionScene": "Противопоставление",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Это дешёвое но старое",
     "Я устал но готов"
    ]
   },
   {
    "expected": "I am tired but ready",
    "meaning": "Я устал но готов",
    "wrong": "I am tired and hungry",
    "wrongMeaning": "Я устал и голоден",
    "lexical": [
     {
      "id": "L-U05-001",
      "form": "I am"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     },
     {
      "id": "L-K08-020",
      "form": "ready"
     }
    ],
    "grammar": [
     "G71.but",
     "G03.am"
    ],
    "scene": "Противопоставление: передай указанный факт",
    "recognitionScene": "Противопоставление",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Это дешёвое но старое",
     "Это маленькое но удобное"
    ]
   }
  ]
 },
 "L-K10-003": {
  "word": "because",
  "cases": [
   {
    "expected": "I rest because I am tired",
    "meaning": "Я отдыхаю потому что устал",
    "wrong": "I work because I am tired",
    "wrongMeaning": "Я работаю потому что устал",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-E06-003",
      "form": "rest"
     },
     {
      "id": "L-U05-001",
      "form": "I am"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     }
    ],
    "grammar": [
     "G72.because",
     "G22.base",
     "G03.am"
    ],
    "scene": "Причина: передай указанный факт",
    "recognitionScene": "Причина",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мы остаёмся потому что холодно",
     "Я ем потому что голоден"
    ]
   },
   {
    "expected": "We stay because it is cold",
    "meaning": "Мы остаёмся потому что холодно",
    "wrong": "We leave because it is cold",
    "wrongMeaning": "Мы уходим потому что холодно",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K09-018",
      "form": "stay"
     },
     {
      "id": "L-U05-005",
      "form": "it is"
     },
     {
      "id": "L-Z01-001",
      "form": "cold"
     }
    ],
    "grammar": [
     "G72.because",
     "G22.plural",
     "G04.it",
     "G16.s"
    ],
    "scene": "Причина: передай указанный факт",
    "recognitionScene": "Причина",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я отдыхаю потому что устал",
     "Я ем потому что голоден"
    ]
   },
   {
    "expected": "I eat because I am hungry",
    "meaning": "Я ем потому что голоден",
    "wrong": "I eat because I am bored",
    "wrongMeaning": "Я ем потому что мне скучно",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-R01-016",
      "form": "eat"
     },
     {
      "id": "L-U05-001",
      "form": "I am"
     },
     {
      "id": "L-K08-022",
      "form": "hungry"
     }
    ],
    "grammar": [
     "G72.because",
     "G22.base",
     "G03.am"
    ],
    "scene": "Причина: передай указанный факт",
    "recognitionScene": "Причина",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я отдыхаю потому что устал",
     "Мы остаёмся потому что холодно"
    ]
   }
  ]
 },
 "L-K10-004": {
  "word": "so",
  "cases": [
   {
    "expected": "I am tired so I rest",
    "meaning": "Я устал поэтому отдыхаю",
    "wrong": "I am tired but I work",
    "wrongMeaning": "Я устал но работаю",
    "lexical": [
     {
      "id": "L-U05-001",
      "form": "I am"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     },
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-E06-003",
      "form": "rest"
     }
    ],
    "grammar": [
     "G72.so",
     "G03.am"
    ],
    "scene": "Следствие: передай указанный факт",
    "recognitionScene": "Следствие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Холодно поэтому мы остаёмся",
     "Я голоден поэтому ем"
    ]
   },
   {
    "expected": "It is cold so we stay",
    "meaning": "Холодно поэтому мы остаёмся",
    "wrong": "It is cold but we leave",
    "wrongMeaning": "Холодно но мы уходим",
    "lexical": [
     {
      "id": "L-U05-005",
      "form": "it is"
     },
     {
      "id": "L-Z01-001",
      "form": "cold"
     },
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K09-018",
      "form": "stay"
     }
    ],
    "grammar": [
     "G72.so",
     "G04.it",
     "G16.s"
    ],
    "scene": "Следствие: передай указанный факт",
    "recognitionScene": "Следствие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я устал поэтому отдыхаю",
     "Я голоден поэтому ем"
    ]
   },
   {
    "expected": "I am hungry so I eat",
    "meaning": "Я голоден поэтому ем",
    "wrong": "I am hungry but I wait",
    "wrongMeaning": "Я голоден но жду",
    "lexical": [
     {
      "id": "L-U05-001",
      "form": "I am"
     },
     {
      "id": "L-K08-022",
      "form": "hungry"
     },
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-R01-016",
      "form": "eat"
     }
    ],
    "grammar": [
     "G72.so",
     "G03.am"
    ],
    "scene": "Следствие: передай указанный факт",
    "recognitionScene": "Следствие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я устал поэтому отдыхаю",
     "Холодно поэтому мы остаёмся"
    ]
   }
  ]
 },
 "L-K10-005": {
  "word": "or",
  "cases": [
   {
    "expected": "Tea or coffee",
    "meaning": "Чай или кофе",
    "wrong": "Tea and coffee",
    "wrongMeaning": "Чай и кофе",
    "lexical": [
     {
      "id": "L-R01-014",
      "form": "tea"
     },
     {
      "id": "L-R01-015",
      "form": "coffee"
     }
    ],
    "grammar": [
     "G71.or"
    ],
    "scene": "Выбор одного варианта: передай указанный факт",
    "recognitionScene": "Выбор одного варианта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Автобус или поезд",
     "Пальто или куртка"
    ]
   },
   {
    "expected": "Bus or train",
    "meaning": "Автобус или поезд",
    "wrong": "Bus and train",
    "wrongMeaning": "Автобус и поезд",
    "lexical": [
     {
      "id": "L-K07-002",
      "form": "bus"
     },
     {
      "id": "L-K07-003",
      "form": "train"
     }
    ],
    "grammar": [
     "G71.or"
    ],
    "scene": "Выбор одного варианта: передай указанный факт",
    "recognitionScene": "Выбор одного варианта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Чай или кофе",
     "Пальто или куртка"
    ]
   },
   {
    "expected": "A coat or a jacket",
    "meaning": "Пальто или куртка",
    "wrong": "A coat and a jacket",
    "wrongMeaning": "Пальто и куртка",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K08-001",
      "form": "coat"
     },
     {
      "id": "L-K08-002",
      "form": "jacket"
     }
    ],
    "grammar": [
     "G71.or",
     "G07.a"
    ],
    "scene": "Выбор одного варианта: передай указанный факт",
    "recognitionScene": "Выбор одного варианта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Чай или кофе",
     "Автобус или поезд"
    ]
   }
  ]
 },
 "L-K10-010": {
  "word": "then",
  "cases": [
   {
    "expected": "Then open the bag",
    "meaning": "Затем открой сумку",
    "wrong": "First open the bag",
    "wrongMeaning": "Сначала открой сумку",
    "lexical": [
     {
      "id": "L-K02-024",
      "form": "open"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-002",
      "form": "bag"
     }
    ],
    "grammar": [
     "G73.order",
     "G18.the"
    ],
    "scene": "Порядок действий: передай указанный факт",
    "recognitionScene": "Порядок действий",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Затем прочитай сообщение",
     "Затем позвони в гостиницу"
    ]
   },
   {
    "expected": "Then read the message",
    "meaning": "Затем прочитай сообщение",
    "wrong": "First read the message",
    "wrongMeaning": "Сначала прочитай сообщение",
    "lexical": [
     {
      "id": "L-K09-008",
      "form": "read"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-006",
      "form": "message"
     }
    ],
    "grammar": [
     "G73.order",
     "G18.the"
    ],
    "scene": "Порядок действий: передай указанный факт",
    "recognitionScene": "Порядок действий",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Затем открой сумку",
     "Затем позвони в гостиницу"
    ]
   },
   {
    "expected": "Then call the hotel",
    "meaning": "Затем позвони в гостиницу",
    "wrong": "First call the hotel",
    "wrongMeaning": "Сначала позвони в гостиницу",
    "lexical": [
     {
      "id": "L-K02-031",
      "form": "call"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G73.order",
     "G18.the"
    ],
    "scene": "Порядок действий: передай указанный факт",
    "recognitionScene": "Порядок действий",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Затем открой сумку",
     "Затем прочитай сообщение"
    ]
   }
  ]
 },
 "L-K11-007": {
  "word": "half",
  "cases": [
   {
    "expected": "Half an apple",
    "meaning": "Половина яблока",
    "wrong": "A whole apple",
    "wrongMeaning": "Целое яблоко",
    "lexical": [
     {
      "id": "L-A02-006",
      "form": "an"
     },
     {
      "id": "L-K05-015",
      "form": "apple"
     }
    ],
    "grammar": [
     "G39.unit",
     "G07.an"
    ],
    "scene": "Половина целого: передай указанный факт",
    "recognitionScene": "Половина целого",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Половина часа",
     "Половина сэндвича"
    ]
   },
   {
    "expected": "Half an hour",
    "meaning": "Половина часа",
    "wrong": "An hour",
    "wrongMeaning": "Час",
    "lexical": [
     {
      "id": "L-A02-006",
      "form": "an"
     },
     {
      "id": "L-A04-011",
      "form": "hour"
     }
    ],
    "grammar": [
     "G39.unit",
     "G07.an"
    ],
    "scene": "Половина целого: передай указанный факт",
    "recognitionScene": "Половина целого",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Половина яблока",
     "Половина сэндвича"
    ]
   },
   {
    "expected": "Half a sandwich",
    "meaning": "Половина сэндвича",
    "wrong": "A whole sandwich",
    "wrongMeaning": "Целый сэндвич",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K05-018",
      "form": "sandwich"
     }
    ],
    "grammar": [
     "G39.unit",
     "G07.a"
    ],
    "scene": "Половина целого: передай указанный факт",
    "recognitionScene": "Половина целого",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Половина яблока",
     "Половина часа"
    ]
   }
  ]
 },
 "L-K13-003": {
  "word": "celebrate",
  "cases": [
   {
    "expected": "I celebrate my birthday",
    "meaning": "Я праздную свой день рождения",
    "wrong": "I remember my birthday",
    "wrongMeaning": "Я помню свой день рождения",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-P06-003",
      "form": "my"
     },
     {
      "id": "L-U03-010",
      "form": "birthday"
     }
    ],
    "grammar": [
     "G22.base",
     "G02.my"
    ],
    "scene": "Празднование: передай указанный факт",
    "recognitionScene": "Празднование",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы празднуете свой день рождения",
     "Мы празднуем дома"
    ]
   },
   {
    "expected": "You celebrate your birthday",
    "meaning": "Вы празднуете свой день рождения",
    "wrong": "You forget your birthday",
    "wrongMeaning": "Вы забываете свой день рождения",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P06-004",
      "form": "your"
     },
     {
      "id": "L-U03-010",
      "form": "birthday"
     }
    ],
    "grammar": [
     "G22.base",
     "G02.your"
    ],
    "scene": "Празднование: передай указанный факт",
    "recognitionScene": "Празднование",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я праздную свой день рождения",
     "Мы празднуем дома"
    ]
   },
   {
    "expected": "We celebrate at home",
    "meaning": "Мы празднуем дома",
    "wrong": "We work at home",
    "wrongMeaning": "Мы работаем дома",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-C04-004",
      "form": "home"
     }
    ],
    "grammar": [
     "G22.base",
     "G22.plural",
     "G15.at"
    ],
    "scene": "Празднование: передай указанный факт",
    "recognitionScene": "Празднование",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я праздную свой день рождения",
     "Вы празднуете свой день рождения"
    ]
   }
  ]
 },
 "L-K13-038": {
  "word": "interested in",
  "cases": [
   {
    "expected": "I am interested in music",
    "meaning": "Я интересуюсь музыкой",
    "wrong": "I am interested in football",
    "wrongMeaning": "Я интересуюсь футболом",
    "lexical": [
     {
      "id": "L-U05-001",
      "form": "I am"
     },
     {
      "id": "L-U03-001",
      "form": "music"
     }
    ],
    "grammar": [
     "G21.prep",
     "G03.am"
    ],
    "scene": "Интерес к занятию: передай указанный факт",
    "recognitionScene": "Интерес к занятию",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы интересуетесь спортом",
     "Мы интересуемся английским"
    ]
   },
   {
    "expected": "You are interested in sport",
    "meaning": "Вы интересуетесь спортом",
    "wrong": "You are interested in music",
    "wrongMeaning": "Вы интересуетесь музыкой",
    "lexical": [
     {
      "id": "L-U05-002",
      "form": "you are"
     },
     {
      "id": "L-U03-033",
      "form": "sport"
     }
    ],
    "grammar": [
     "G21.prep",
     "G03.are"
    ],
    "scene": "Интерес к занятию: передай указанный факт",
    "recognitionScene": "Интерес к занятию",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я интересуюсь музыкой",
     "Мы интересуемся английским"
    ]
   },
   {
    "expected": "We are interested in English",
    "meaning": "Мы интересуемся английским",
    "wrong": "We are interested in Russian",
    "wrongMeaning": "Мы интересуемся русским",
    "lexical": [
     {
      "id": "L-U05-006",
      "form": "we are"
     },
     {
      "id": "L-U03-002",
      "form": "English"
     }
    ],
    "grammar": [
     "G21.prep",
     "G05.we"
    ],
    "scene": "Интерес к занятию: передай указанный факт",
    "recognitionScene": "Интерес к занятию",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я интересуюсь музыкой",
     "Вы интересуетесь спортом"
    ]
   }
  ]
 },
 "L-K13-040": {
  "word": "still",
  "cases": [
   {
    "expected": "I am still tired",
    "meaning": "Я всё ещё устал",
    "wrong": "I am not tired",
    "wrongMeaning": "Я не устал",
    "lexical": [
     {
      "id": "L-U05-001",
      "form": "I am"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     }
    ],
    "grammar": [
     "G21.pred",
     "G03.am"
    ],
    "scene": "Продолжающееся состояние: передай указанный факт",
    "recognitionScene": "Продолжающееся состояние",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы всё ещё голодны",
     "Мы всё ещё готовы"
    ]
   },
   {
    "expected": "You are still hungry",
    "meaning": "Вы всё ещё голодны",
    "wrong": "You are not hungry",
    "wrongMeaning": "Вы не голодны",
    "lexical": [
     {
      "id": "L-U05-002",
      "form": "you are"
     },
     {
      "id": "L-K08-022",
      "form": "hungry"
     }
    ],
    "grammar": [
     "G21.pred",
     "G03.are"
    ],
    "scene": "Продолжающееся состояние: передай указанный факт",
    "recognitionScene": "Продолжающееся состояние",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я всё ещё устал",
     "Мы всё ещё готовы"
    ]
   },
   {
    "expected": "We are still ready",
    "meaning": "Мы всё ещё готовы",
    "wrong": "We are not ready",
    "wrongMeaning": "Мы не готовы",
    "lexical": [
     {
      "id": "L-U05-006",
      "form": "we are"
     },
     {
      "id": "L-K08-020",
      "form": "ready"
     }
    ],
    "grammar": [
     "G21.pred",
     "G05.we"
    ],
    "scene": "Продолжающееся состояние: передай указанный факт",
    "recognitionScene": "Продолжающееся состояние",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я всё ещё устал",
     "Вы всё ещё голодны"
    ]
   }
  ]
 },
 "L-K13-041": {
  "word": "recently",
  "cases": [
   {
    "expected": "I recently visited the museum",
    "meaning": "Я недавно посетил музей",
    "wrong": "I recently visited the park",
    "wrongMeaning": "Я недавно посетил парк",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-017",
      "form": "visited"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-017",
      "form": "museum"
     }
    ],
    "grammar": [
     "G54.ed",
     "G22.base",
     "G18.the"
    ],
    "scene": "Недавнее действие: передай указанный факт",
    "recognitionScene": "Недавнее действие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мы недавно забронировали номер",
     "Вы недавно звонили в гостиницу"
    ]
   },
   {
    "expected": "We recently booked a room",
    "meaning": "Мы недавно забронировали номер",
    "wrong": "We recently booked a ticket",
    "wrongMeaning": "Мы недавно забронировали билет",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-E01-001",
      "form": "booked"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G54.ed",
     "G22.plural",
     "G07.a"
    ],
    "scene": "Недавнее действие: передай указанный факт",
    "recognitionScene": "Недавнее действие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я недавно посетил музей",
     "Вы недавно звонили в гостиницу"
    ]
   },
   {
    "expected": "You recently called the hotel",
    "meaning": "Вы недавно звонили в гостиницу",
    "wrong": "You recently called the bank",
    "wrongMeaning": "Вы недавно звонили в банк",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-031",
      "form": "called"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G54.ed",
     "G22.base",
     "G18.the"
    ],
    "scene": "Недавнее действие: передай указанный факт",
    "recognitionScene": "Недавнее действие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я недавно посетил музей",
     "Мы недавно забронировали номер"
    ]
   }
  ]
 },
 "L-K13-043": {
  "word": "especially",
  "cases": [
   {
    "expected": "I especially like tea",
    "meaning": "Мне особенно нравится чай",
    "wrong": "I especially like coffee",
    "wrongMeaning": "Мне особенно нравится кофе",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-010",
      "form": "like"
     },
     {
      "id": "L-R01-014",
      "form": "tea"
     }
    ],
    "grammar": [
     "G67.noun",
     "G22.base"
    ],
    "scene": "Особое предпочтение: передай указанный факт",
    "recognitionScene": "Особое предпочтение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Нам особенно нравится музыка",
     "Вам особенно нравится футбол"
    ]
   },
   {
    "expected": "We especially like music",
    "meaning": "Нам особенно нравится музыка",
    "wrong": "We especially like sport",
    "wrongMeaning": "Нам особенно нравится спорт",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K02-010",
      "form": "like"
     },
     {
      "id": "L-U03-001",
      "form": "music"
     }
    ],
    "grammar": [
     "G67.noun",
     "G22.plural"
    ],
    "scene": "Особое предпочтение: передай указанный факт",
    "recognitionScene": "Особое предпочтение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне особенно нравится чай",
     "Вам особенно нравится футбол"
    ]
   },
   {
    "expected": "You especially like football",
    "meaning": "Вам особенно нравится футбол",
    "wrong": "You especially like swimming",
    "wrongMeaning": "Вам особенно нравится плавание",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-010",
      "form": "like"
     },
     {
      "id": "L-U03-013",
      "form": "football"
     }
    ],
    "grammar": [
     "G67.noun",
     "G22.base"
    ],
    "scene": "Особое предпочтение: передай указанный факт",
    "recognitionScene": "Особое предпочтение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне особенно нравится чай",
     "Нам особенно нравится музыка"
    ]
   }
  ]
 },
 "L-K13-046": {
  "word": "instead of",
  "cases": [
   {
    "expected": "Tea instead of coffee",
    "meaning": "Чай вместо кофе",
    "wrong": "Coffee instead of tea",
    "wrongMeaning": "Кофе вместо чая",
    "lexical": [
     {
      "id": "L-R01-014",
      "form": "tea"
     },
     {
      "id": "L-R01-015",
      "form": "coffee"
     }
    ],
    "grammar": [],
    "scene": "Замена одного другим: передай указанный факт",
    "recognitionScene": "Замена одного другим",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Автобус вместо такси",
     "Рис вместо хлеба"
    ]
   },
   {
    "expected": "A bus instead of a taxi",
    "meaning": "Автобус вместо такси",
    "wrong": "A taxi instead of a bus",
    "wrongMeaning": "Такси вместо автобуса",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K07-002",
      "form": "bus"
     },
     {
      "id": "L-K07-004",
      "form": "taxi"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Замена одного другим: передай указанный факт",
    "recognitionScene": "Замена одного другим",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Чай вместо кофе",
     "Рис вместо хлеба"
    ]
   },
   {
    "expected": "Rice instead of bread",
    "meaning": "Рис вместо хлеба",
    "wrong": "Bread instead of rice",
    "wrongMeaning": "Хлеб вместо риса",
    "lexical": [
     {
      "id": "L-K05-007",
      "form": "rice"
     },
     {
      "id": "L-K05-006",
      "form": "bread"
     }
    ],
    "grammar": [],
    "scene": "Замена одного другим: передай указанный факт",
    "recognitionScene": "Замена одного другим",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Чай вместо кофе",
     "Автобус вместо такси"
    ]
   }
  ]
 },
 "L-Z01-005": {
  "word": "next",
  "cases": [
   {
    "expected": "The next week",
    "meaning": "Следующая неделя",
    "wrong": "The last week",
    "wrongMeaning": "Последняя неделя",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-008",
      "form": "week"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Следующий по порядку: передай указанный факт",
    "recognitionScene": "Следующий по порядку",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Следующий месяц",
     "Следующий поезд"
    ]
   },
   {
    "expected": "The next month",
    "meaning": "Следующий месяц",
    "wrong": "The last month",
    "wrongMeaning": "Последний месяц",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-009",
      "form": "month"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Следующий по порядку: передай указанный факт",
    "recognitionScene": "Следующий по порядку",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Следующая неделя",
     "Следующий поезд"
    ]
   },
   {
    "expected": "The next train",
    "meaning": "Следующий поезд",
    "wrong": "The last train",
    "wrongMeaning": "Последний поезд",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-003",
      "form": "train"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Следующий по порядку: передай указанный факт",
    "recognitionScene": "Следующий по порядку",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Следующая неделя",
     "Следующий месяц"
    ]
   }
  ]
 },
 "L-Z02-009": {
  "word": "right",
  "cases": [
   {
    "expected": "Turn right at the bank",
    "meaning": "Поверни направо у банка",
    "wrong": "Turn left at the bank",
    "wrongMeaning": "Поверни налево у банка",
    "lexical": [
     {
      "id": "L-D01-005",
      "form": "turn"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-011",
      "form": "bank"
     }
    ],
    "grammar": [
     "G45.directions",
     "G18.the",
     "G15.at"
    ],
    "scene": "Направление направо: передай указанный факт",
    "recognitionScene": "Направление направо",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Поверни направо у магазина",
     "Поверни направо у музея"
    ]
   },
   {
    "expected": "Turn right at the shop",
    "meaning": "Поверни направо у магазина",
    "wrong": "Turn left at the shop",
    "wrongMeaning": "Поверни налево у магазина",
    "lexical": [
     {
      "id": "L-D01-005",
      "form": "turn"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-015",
      "form": "shop"
     }
    ],
    "grammar": [
     "G45.directions",
     "G18.the",
     "G15.at"
    ],
    "scene": "Направление направо: передай указанный факт",
    "recognitionScene": "Направление направо",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Поверни направо у банка",
     "Поверни направо у музея"
    ]
   },
   {
    "expected": "Turn right at the museum",
    "meaning": "Поверни направо у музея",
    "wrong": "Turn left at the museum",
    "wrongMeaning": "Поверни налево у музея",
    "lexical": [
     {
      "id": "L-D01-005",
      "form": "turn"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-017",
      "form": "museum"
     }
    ],
    "grammar": [
     "G45.directions",
     "G18.the",
     "G15.at"
    ],
    "scene": "Направление направо: передай указанный факт",
    "recognitionScene": "Направление направо",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Поверни направо у банка",
     "Поверни направо у магазина"
    ]
   }
  ]
 },
 "L-Z02-010": {
  "word": "better",
  "cases": [
   {
    "expected": "A better route",
    "meaning": "Более удачный маршрут",
    "wrong": "A worse route",
    "wrongMeaning": "Худший маршрут",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U03-041",
      "form": "route"
     }
    ],
    "grammar": [
     "G49.better",
     "G07.a"
    ],
    "scene": "Сравнение вариантов: передай указанный факт",
    "recognitionScene": "Сравнение вариантов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Более удачный план",
     "Более удачный вариант"
    ]
   },
   {
    "expected": "A better plan",
    "meaning": "Более удачный план",
    "wrong": "A worse plan",
    "wrongMeaning": "Худший план",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U03-040",
      "form": "plan"
     }
    ],
    "grammar": [
     "G49.better",
     "G07.a"
    ],
    "scene": "Сравнение вариантов: передай указанный факт",
    "recognitionScene": "Сравнение вариантов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Более удачный маршрут",
     "Более удачный вариант"
    ]
   },
   {
    "expected": "A better option",
    "meaning": "Более удачный вариант",
    "wrong": "A worse option",
    "wrongMeaning": "Худший вариант",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-E03-007",
      "form": "option"
     }
    ],
    "grammar": [
     "G49.better",
     "G07.a"
    ],
    "scene": "Сравнение вариантов: передай указанный факт",
    "recognitionScene": "Сравнение вариантов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Более удачный маршрут",
     "Более удачный план"
    ]
   }
  ]
 },
 "L-U01-009": {
  "word": "mean",
  "cases": [
   {
    "expected": "What does this word mean?",
    "meaning": "Что означает это слово?",
    "wrong": "What does this sign mean?",
    "wrongMeaning": "Что означает этот знак?",
    "lexical": [
     {
      "id": "L-A03-001",
      "form": "what"
     },
     {
      "id": "L-A08-001",
      "form": "does"
     },
     {
      "id": "L-A02-001",
      "form": "this"
     },
     {
      "id": "L-U03-020",
      "form": "word"
     }
    ],
    "grammar": [
     "G26.question",
     "G27.question"
    ],
    "scene": "Значение слов и знаков: передай указанный факт",
    "recognitionScene": "Значение слов и знаков",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Что означает это сообщение?",
     "Что означает это имя?"
    ]
   },
   {
    "expected": "What does this message mean?",
    "meaning": "Что означает это сообщение?",
    "wrong": "What does this question mean?",
    "wrongMeaning": "Что означает этот вопрос?",
    "lexical": [
     {
      "id": "L-A03-001",
      "form": "what"
     },
     {
      "id": "L-A08-001",
      "form": "does"
     },
     {
      "id": "L-A02-001",
      "form": "this"
     },
     {
      "id": "L-U03-006",
      "form": "message"
     }
    ],
    "grammar": [
     "G26.question",
     "G27.question"
    ],
    "scene": "Значение слов и знаков: передай указанный факт",
    "recognitionScene": "Значение слов и знаков",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Что означает это слово?",
     "Что означает это имя?"
    ]
   },
   {
    "expected": "What does this name mean?",
    "meaning": "Что означает это имя?",
    "wrong": "What does this number mean?",
    "wrongMeaning": "Что означает это число?",
    "lexical": [
     {
      "id": "L-A03-001",
      "form": "what"
     },
     {
      "id": "L-A08-001",
      "form": "does"
     },
     {
      "id": "L-A02-001",
      "form": "this"
     },
     {
      "id": "L-A03-009",
      "form": "name"
     }
    ],
    "grammar": [
     "G26.question",
     "G27.question"
    ],
    "scene": "Значение слов и знаков: передай указанный факт",
    "recognitionScene": "Значение слов и знаков",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Что означает это слово?",
     "Что означает это сообщение?"
    ]
   }
  ]
 },
 "L-U01-012": {
  "word": "cost",
  "cases": [
   {
    "expected": "How much does the ticket cost?",
    "meaning": "Сколько стоит билет?",
    "wrong": "How much does the bag cost?",
    "wrongMeaning": "Сколько стоит сумка?",
    "lexical": [
     {
      "id": "L-R02-008",
      "form": "how much"
     },
     {
      "id": "L-A08-001",
      "form": "does"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G26.question",
     "G18.the",
     "G27.question"
    ],
    "scene": "Стоимость: передай указанный факт",
    "recognitionScene": "Стоимость",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сколько стоит пальто?",
     "Сколько стоит номер?"
    ]
   },
   {
    "expected": "How much does the coat cost?",
    "meaning": "Сколько стоит пальто?",
    "wrong": "How much does the jacket cost?",
    "wrongMeaning": "Сколько стоит куртка?",
    "lexical": [
     {
      "id": "L-R02-008",
      "form": "how much"
     },
     {
      "id": "L-A08-001",
      "form": "does"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K08-001",
      "form": "coat"
     }
    ],
    "grammar": [
     "G26.question",
     "G18.the",
     "G27.question"
    ],
    "scene": "Стоимость: передай указанный факт",
    "recognitionScene": "Стоимость",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сколько стоит билет?",
     "Сколько стоит номер?"
    ]
   },
   {
    "expected": "How much does the room cost?",
    "meaning": "Сколько стоит номер?",
    "wrong": "How much does the meal cost?",
    "wrongMeaning": "Сколько стоит обед?",
    "lexical": [
     {
      "id": "L-R02-008",
      "form": "how much"
     },
     {
      "id": "L-A08-001",
      "form": "does"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G26.question",
     "G18.the",
     "G27.question"
    ],
    "scene": "Стоимость: передай указанный факт",
    "recognitionScene": "Стоимость",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сколько стоит билет?",
     "Сколько стоит пальто?"
    ]
   }
  ]
 },
 "L-U01-013": {
  "word": "let",
  "cases": [
   {
    "expected": "Let me help",
    "meaning": "Позвольте мне помочь",
    "wrong": "Let me leave",
    "wrongMeaning": "Позвольте мне уйти",
    "lexical": [
     {
      "id": "L-A07-001",
      "form": "me"
     },
     {
      "id": "L-K02-020",
      "form": "help"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her"
    ],
    "scene": "Разрешение: передай указанный факт",
    "recognitionScene": "Разрешение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Позвольте ему читать",
     "Позвольте ей говорить"
    ]
   },
   {
    "expected": "Let him read",
    "meaning": "Позвольте ему читать",
    "wrong": "Let him write",
    "wrongMeaning": "Позвольте ему писать",
    "lexical": [
     {
      "id": "L-A07-003",
      "form": "him"
     },
     {
      "id": "L-K09-008",
      "form": "read"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her"
    ],
    "scene": "Разрешение: передай указанный факт",
    "recognitionScene": "Разрешение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Позвольте мне помочь",
     "Позвольте ей говорить"
    ]
   },
   {
    "expected": "Let her talk",
    "meaning": "Позвольте ей говорить",
    "wrong": "Let her wait",
    "wrongMeaning": "Позвольте ей ждать",
    "lexical": [
     {
      "id": "L-A07-004",
      "form": "her"
     },
     {
      "id": "L-U01-011",
      "form": "talk"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her"
    ],
    "scene": "Разрешение: передай указанный факт",
    "recognitionScene": "Разрешение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Позвольте мне помочь",
     "Позвольте ему читать"
    ]
   }
  ]
 },
 "L-U01-015": {
  "word": "begin",
  "cases": [
   {
    "expected": "I begin the work",
    "meaning": "Я начинаю работу",
    "wrong": "I finish the work",
    "wrongMeaning": "Я заканчиваю работу",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U06-006",
      "form": "work"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Начало деятельности: передай указанный факт",
    "recognitionScene": "Начало деятельности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы начинаете занятие",
     "Мы начинаем встречу"
    ]
   },
   {
    "expected": "You begin the class",
    "meaning": "Вы начинаете занятие",
    "wrong": "You finish the class",
    "wrongMeaning": "Вы заканчиваете занятие",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-024",
      "form": "class"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Начало деятельности: передай указанный факт",
    "recognitionScene": "Начало деятельности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я начинаю работу",
     "Мы начинаем встречу"
    ]
   },
   {
    "expected": "We begin the meeting",
    "meaning": "Мы начинаем встречу",
    "wrong": "We finish the meeting",
    "wrongMeaning": "Мы заканчиваем встречу",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-025",
      "form": "meeting"
     }
    ],
    "grammar": [
     "G22.base",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Начало деятельности: передай указанный факт",
    "recognitionScene": "Начало деятельности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я начинаю работу",
     "Вы начинаете занятие"
    ]
   }
  ]
 },
 "L-U01-016": {
  "word": "contain",
  "cases": [
   {
    "expected": "The boxes contain books",
    "meaning": "В коробках находятся книги",
    "wrong": "The boxes contain shoes",
    "wrongMeaning": "В коробках находится обувь",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-Z02-001",
      "form": "boxes"
     },
     {
      "id": "L-P04-005",
      "form": "books"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G16.s"
    ],
    "scene": "Содержимое: передай указанный факт",
    "recognitionScene": "Содержимое",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В бутылках находится вода",
     "В сумках лежат билеты"
    ]
   },
   {
    "expected": "The bottles contain water",
    "meaning": "В бутылках находится вода",
    "wrong": "The bottles contain milk",
    "wrongMeaning": "В бутылках находится молоко",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-026",
      "form": "bottles"
     },
     {
      "id": "L-K05-001",
      "form": "water"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G16.s"
    ],
    "scene": "Содержимое: передай указанный факт",
    "recognitionScene": "Содержимое",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В коробках находятся книги",
     "В сумках лежат билеты"
    ]
   },
   {
    "expected": "The bags contain tickets",
    "meaning": "В сумках лежат билеты",
    "wrong": "The bags contain keys",
    "wrongMeaning": "В сумках лежат ключи",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-002",
      "form": "bags"
     },
     {
      "id": "L-P01-003",
      "form": "tickets"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G16.s"
    ],
    "scene": "Содержимое: передай указанный факт",
    "recognitionScene": "Содержимое",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В коробках находятся книги",
     "В бутылках находится вода"
    ]
   }
  ]
 },
 "L-U01-020": {
  "word": "include",
  "cases": [
   {
    "expected": "The prices include breakfast",
    "meaning": "В цены включён завтрак",
    "wrong": "The prices include lunch",
    "wrongMeaning": "В цены включён обед",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-018",
      "form": "prices"
     },
     {
      "id": "L-K05-019",
      "form": "breakfast"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G16.s"
    ],
    "scene": "Что входит в стоимость: передай указанный факт",
    "recognitionScene": "Что входит в стоимость",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В блюда входит десерт",
     "В варианты входит Wi-Fi"
    ]
   },
   {
    "expected": "The meals include dessert",
    "meaning": "В блюда входит десерт",
    "wrong": "The meals include salad",
    "wrongMeaning": "В блюда входит салат",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-E03-004",
      "form": "meals"
     },
     {
      "id": "L-E03-005",
      "form": "dessert"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G16.s"
    ],
    "scene": "Что входит в стоимость: передай указанный факт",
    "recognitionScene": "Что входит в стоимость",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В цены включён завтрак",
     "В варианты входит Wi-Fi"
    ]
   },
   {
    "expected": "The options include Wi-Fi",
    "meaning": "В варианты входит Wi-Fi",
    "wrong": "The options include parking",
    "wrongMeaning": "В варианты входит парковка",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-E03-007",
      "form": "options"
     },
     {
      "id": "L-H01-007",
      "form": "Wi-Fi"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G16.s"
    ],
    "scene": "Что входит в стоимость: передай указанный факт",
    "recognitionScene": "Что входит в стоимость",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В цены включён завтрак",
     "В блюда входит десерт"
    ]
   }
  ]
 },
 "L-U01-021": {
  "word": "spend",
  "cases": [
   {
    "expected": "I spend money on food",
    "meaning": "Я трачу деньги на еду",
    "wrong": "I spend money on transport",
    "wrongMeaning": "Я трачу деньги на транспорт",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-T01-011",
      "form": "money"
     },
     {
      "id": "L-A06-002",
      "form": "on"
     },
     {
      "id": "L-Z02-007",
      "form": "food"
     }
    ],
    "grammar": [
     "G22.base",
     "G15.on"
    ],
    "scene": "Траты денег: передай указанный факт",
    "recognitionScene": "Траты денег",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы тратите деньги на книги",
     "Мы тратим деньги на путешествия"
    ]
   },
   {
    "expected": "You spend money on books",
    "meaning": "Вы тратите деньги на книги",
    "wrong": "You spend money on tickets",
    "wrongMeaning": "Вы тратите деньги на билеты",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-T01-011",
      "form": "money"
     },
     {
      "id": "L-A06-002",
      "form": "on"
     },
     {
      "id": "L-P04-005",
      "form": "books"
     }
    ],
    "grammar": [
     "G22.base",
     "G15.on",
     "G16.s"
    ],
    "scene": "Траты денег: передай указанный факт",
    "recognitionScene": "Траты денег",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я трачу деньги на еду",
     "Мы тратим деньги на путешествия"
    ]
   },
   {
    "expected": "We spend money on travel",
    "meaning": "Мы тратим деньги на путешествия",
    "wrong": "We spend money on food",
    "wrongMeaning": "Мы тратим деньги на еду",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-T01-011",
      "form": "money"
     },
     {
      "id": "L-A06-002",
      "form": "on"
     },
     {
      "id": "L-K09-019",
      "form": "travel"
     }
    ],
    "grammar": [
     "G22.base",
     "G22.plural",
     "G15.on"
    ],
    "scene": "Траты денег: передай указанный факт",
    "recognitionScene": "Траты денег",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я трачу деньги на еду",
     "Вы тратите деньги на книги"
    ]
   }
  ]
 },
 "L-U01-022": {
  "word": "hope",
  "cases": [
   {
    "expected": "I hope to find the key",
    "meaning": "Я надеюсь найти ключ",
    "wrong": "I hope to find the ticket",
    "wrongMeaning": "Я надеюсь найти билет",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K02-026",
      "form": "find"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-004",
      "form": "key"
     }
    ],
    "grammar": [
     "G65.want",
     "G22.base",
     "G18.the"
    ],
    "scene": "Надежда: передай указанный факт",
    "recognitionScene": "Надежда",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы надеетесь приехать рано",
     "Мы надеемся встретить учителя"
    ]
   },
   {
    "expected": "You hope to arrive early",
    "meaning": "Вы надеетесь приехать рано",
    "wrong": "You hope to arrive late",
    "wrongMeaning": "Вы надеетесь приехать поздно",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K09-020",
      "form": "arrive"
     },
     {
      "id": "L-K06-012",
      "form": "early"
     }
    ],
    "grammar": [
     "G65.want",
     "G22.base"
    ],
    "scene": "Надежда: передай указанный факт",
    "recognitionScene": "Надежда",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я надеюсь найти ключ",
     "Мы надеемся встретить учителя"
    ]
   },
   {
    "expected": "We hope to meet the teacher",
    "meaning": "Мы надеемся встретить учителя",
    "wrong": "We hope to meet the driver",
    "wrongMeaning": "Мы надеемся встретить водителя",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K01-008",
      "form": "meet"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-007",
      "form": "teacher"
     }
    ],
    "grammar": [
     "G65.want",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Надежда: передай указанный факт",
    "recognitionScene": "Надежда",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я надеюсь найти ключ",
     "Вы надеетесь приехать рано"
    ]
   }
  ]
 },
 "L-U01-023": {
  "word": "become",
  "cases": [
   {
    "expected": "I will become a driver",
    "meaning": "Я стану водителем",
    "wrong": "I will become a teacher",
    "wrongMeaning": "Я стану учителем",
    "lexical": [
     {
      "id": "L-U05-019",
      "form": "I will"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K09-004",
      "form": "driver"
     }
    ],
    "grammar": [
     "G60.will",
     "G07.a"
    ],
    "scene": "Изменение состояния: передай указанный факт",
    "recognitionScene": "Изменение состояния",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы станете учителем",
     "Мы станем друзьями"
    ]
   },
   {
    "expected": "You will become a teacher",
    "meaning": "Вы станете учителем",
    "wrong": "You will become a doctor",
    "wrongMeaning": "Вы станете врачом",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K01-007",
      "form": "teacher"
     }
    ],
    "grammar": [
     "G60.will",
     "G07.a"
    ],
    "scene": "Изменение состояния: передай указанный факт",
    "recognitionScene": "Изменение состояния",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я стану водителем",
     "Мы станем друзьями"
    ]
   },
   {
    "expected": "We will become friends",
    "meaning": "Мы станем друзьями",
    "wrong": "We will become neighbours",
    "wrongMeaning": "Мы станем соседями",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-K01-004",
      "form": "friends"
     }
    ],
    "grammar": [
     "G60.will",
     "G16.s"
    ],
    "scene": "Изменение состояния: передай указанный факт",
    "recognitionScene": "Изменение состояния",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я стану водителем",
     "Вы станете учителем"
    ]
   }
  ]
 },
 "L-U02-004": {
  "word": "down",
  "cases": [
   {
    "expected": "Go down the stairs",
    "meaning": "Спустись по лестнице",
    "wrong": "Go up the stairs",
    "wrongMeaning": "Поднимись по лестнице",
    "lexical": [
     {
      "id": "L-K02-002",
      "form": "go"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-019",
      "form": "stairs"
     }
    ],
    "grammar": [
     "G34.positive",
     "G18.the"
    ],
    "scene": "Движение вниз: передай указанный факт",
    "recognitionScene": "Движение вниз",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Посмотри вниз",
     "Сядь"
    ]
   },
   {
    "expected": "Look down",
    "meaning": "Посмотри вниз",
    "wrong": "Look up",
    "wrongMeaning": "Посмотри вверх",
    "lexical": [
     {
      "id": "L-K02-012",
      "form": "look"
     }
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Движение вниз: передай указанный факт",
    "recognitionScene": "Движение вниз",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Спустись по лестнице",
     "Сядь"
    ]
   },
   {
    "expected": "Sit down",
    "meaning": "Сядь",
    "wrong": "Stand up",
    "wrongMeaning": "Встань",
    "lexical": [
     {
      "id": "L-U01-001",
      "form": "sit"
     }
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Движение вниз: передай указанный факт",
    "recognitionScene": "Движение вниз",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Спустись по лестнице",
     "Посмотри вниз"
    ]
   }
  ]
 },
 "L-U02-005": {
  "word": "out",
  "cases": [
   {
    "expected": "Go out",
    "meaning": "Выйди наружу",
    "wrong": "Come in",
    "wrongMeaning": "Войди внутрь",
    "lexical": [
     {
      "id": "L-K02-002",
      "form": "go"
     }
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Движение наружу: передай указанный факт",
    "recognitionScene": "Движение наружу",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Выходи наружу",
     "Посмотри наружу"
    ]
   },
   {
    "expected": "Get out",
    "meaning": "Выходи наружу",
    "wrong": "Get in",
    "wrongMeaning": "Садись внутрь",
    "lexical": [
     {
      "id": "L-Z01-006",
      "form": "get"
     }
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Движение наружу: передай указанный факт",
    "recognitionScene": "Движение наружу",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Выйди наружу",
     "Посмотри наружу"
    ]
   },
   {
    "expected": "Look out",
    "meaning": "Посмотри наружу",
    "wrong": "Look inside",
    "wrongMeaning": "Посмотри внутрь",
    "lexical": [
     {
      "id": "L-K02-012",
      "form": "look"
     }
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Движение наружу: передай указанный факт",
    "recognitionScene": "Движение наружу",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Выйди наружу",
     "Выходи наружу"
    ]
   }
  ]
 },
 "L-U02-008": {
  "word": "only",
  "cases": [
   {
    "expected": "I only drink water",
    "meaning": "Я пью только воду",
    "wrong": "I also drink water",
    "wrongMeaning": "Я также пью воду",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-R01-017",
      "form": "drink"
     },
     {
      "id": "L-K05-001",
      "form": "water"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Ограничение: передай указанный факт",
    "recognitionScene": "Ограничение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы говорите только по-русски",
     "Мы покупаем только хлеб"
    ]
   },
   {
    "expected": "You only speak Russian",
    "meaning": "Вы говорите только по-русски",
    "wrong": "You also speak Russian",
    "wrongMeaning": "Вы также говорите по-русски",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-010",
      "form": "speak"
     },
     {
      "id": "L-U03-003",
      "form": "Russian"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Ограничение: передай указанный факт",
    "recognitionScene": "Ограничение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я пью только воду",
     "Мы покупаем только хлеб"
    ]
   },
   {
    "expected": "We only buy bread",
    "meaning": "Мы покупаем только хлеб",
    "wrong": "We also buy bread",
    "wrongMeaning": "Мы также покупаем хлеб",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K02-028",
      "form": "buy"
     },
     {
      "id": "L-K05-006",
      "form": "bread"
     }
    ],
    "grammar": [
     "G22.base",
     "G22.plural"
    ],
    "scene": "Ограничение: передай указанный факт",
    "recognitionScene": "Ограничение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я пью только воду",
     "Вы говорите только по-русски"
    ]
   }
  ]
 },
 "L-U02-013": {
  "word": "really",
  "cases": [
   {
    "expected": "I am really tired",
    "meaning": "Я действительно устал",
    "wrong": "I am not tired",
    "wrongMeaning": "Я не устал",
    "lexical": [
     {
      "id": "L-U05-001",
      "form": "I am"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     }
    ],
    "grammar": [
     "G21.pred",
     "G03.am"
    ],
    "scene": "Подчёркнутое состояние: передай указанный факт",
    "recognitionScene": "Подчёркнутое состояние",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы действительно голодны",
     "Мы действительно заняты"
    ]
   },
   {
    "expected": "You are really hungry",
    "meaning": "Вы действительно голодны",
    "wrong": "You are not hungry",
    "wrongMeaning": "Вы не голодны",
    "lexical": [
     {
      "id": "L-U05-002",
      "form": "you are"
     },
     {
      "id": "L-K08-022",
      "form": "hungry"
     }
    ],
    "grammar": [
     "G21.pred",
     "G03.are"
    ],
    "scene": "Подчёркнутое состояние: передай указанный факт",
    "recognitionScene": "Подчёркнутое состояние",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я действительно устал",
     "Мы действительно заняты"
    ]
   },
   {
    "expected": "We are really busy",
    "meaning": "Мы действительно заняты",
    "wrong": "We are not busy",
    "wrongMeaning": "Мы не заняты",
    "lexical": [
     {
      "id": "L-U05-006",
      "form": "we are"
     },
     {
      "id": "L-K08-015",
      "form": "busy"
     }
    ],
    "grammar": [
     "G21.pred",
     "G05.we"
    ],
    "scene": "Подчёркнутое состояние: передай указанный факт",
    "recognitionScene": "Подчёркнутое состояние",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я действительно устал",
     "Вы действительно голодны"
    ]
   }
  ]
 },
 "L-U02-015": {
  "word": "far",
  "cases": [
   {
    "expected": "The hotel is far",
    "meaning": "Гостиница далеко",
    "wrong": "The hotel is near",
    "wrongMeaning": "Гостиница близко",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     },
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G21.pred",
     "G18.the"
    ],
    "scene": "Большое расстояние: передай указанный факт",
    "recognitionScene": "Большое расстояние",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Банк далеко",
     "Аэропорт далеко"
    ]
   },
   {
    "expected": "The bank is far",
    "meaning": "Банк далеко",
    "wrong": "The bank is near",
    "wrongMeaning": "Банк близко",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-011",
      "form": "bank"
     },
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G21.pred",
     "G18.the"
    ],
    "scene": "Большое расстояние: передай указанный факт",
    "recognitionScene": "Большое расстояние",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Гостиница далеко",
     "Аэропорт далеко"
    ]
   },
   {
    "expected": "The airport is far",
    "meaning": "Аэропорт далеко",
    "wrong": "The airport is near",
    "wrongMeaning": "Аэропорт близко",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-A04-001",
      "form": "airport"
     },
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G21.pred",
     "G18.the"
    ],
    "scene": "Большое расстояние: передай указанный факт",
    "recognitionScene": "Большое расстояние",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Гостиница далеко",
     "Банк далеко"
    ]
   }
  ]
 },
 "L-U02-020": {
  "word": "whose",
  "cases": [
   {
    "expected": "Whose bag is this?",
    "meaning": "Чья это сумка?",
    "wrong": "Whose key is this?",
    "wrongMeaning": "Чей это ключ?",
    "lexical": [
     {
      "id": "L-P04-002",
      "form": "bag"
     },
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-A02-001",
      "form": "this"
     }
    ],
    "grammar": [
     "G13.whose"
    ],
    "scene": "Принадлежность предмета: передай указанный факт",
    "recognitionScene": "Принадлежность предмета",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Чей тот билет?",
     "Чей это телефон?"
    ]
   },
   {
    "expected": "Whose ticket is that?",
    "meaning": "Чей тот билет?",
    "wrong": "Whose passport is that?",
    "wrongMeaning": "Чей тот паспорт?",
    "lexical": [
     {
      "id": "L-P01-003",
      "form": "ticket"
     },
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-A02-002",
      "form": "that"
     }
    ],
    "grammar": [
     "G13.whose"
    ],
    "scene": "Принадлежность предмета: передай указанный факт",
    "recognitionScene": "Принадлежность предмета",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Чья это сумка?",
     "Чей это телефон?"
    ]
   },
   {
    "expected": "Whose phone is this?",
    "meaning": "Чей это телефон?",
    "wrong": "Whose book is this?",
    "wrongMeaning": "Чья это книга?",
    "lexical": [
     {
      "id": "L-P04-001",
      "form": "phone"
     },
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-A02-001",
      "form": "this"
     }
    ],
    "grammar": [
     "G13.whose"
    ],
    "scene": "Принадлежность предмета: передай указанный факт",
    "recognitionScene": "Принадлежность предмета",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Чья это сумка?",
     "Чей тот билет?"
    ]
   }
  ]
 },
 "L-U02-021": {
  "word": "something",
  "cases": [
   {
    "expected": "I need something",
    "meaning": "Мне нужно что-то",
    "wrong": "I need nothing",
    "wrongMeaning": "Мне ничего не нужно",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     }
    ],
    "grammar": [
     "G38.something",
     "G22.base"
    ],
    "scene": "Неопределённый предмет: передай указанный факт",
    "recognitionScene": "Неопределённый предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы хотите что-то",
     "У нас есть что-то"
    ]
   },
   {
    "expected": "You want something",
    "meaning": "Вы хотите что-то",
    "wrong": "You want nothing",
    "wrongMeaning": "Вы ничего не хотите",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-003",
      "form": "want"
     }
    ],
    "grammar": [
     "G38.something",
     "G22.base"
    ],
    "scene": "Неопределённый предмет: передай указанный факт",
    "recognitionScene": "Неопределённый предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне нужно что-то",
     "У нас есть что-то"
    ]
   },
   {
    "expected": "We have something",
    "meaning": "У нас есть что-то",
    "wrong": "We have nothing",
    "wrongMeaning": "У нас ничего нет",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-P07-002",
      "form": "have"
     }
    ],
    "grammar": [
     "G38.something"
    ],
    "scene": "Неопределённый предмет: передай указанный факт",
    "recognitionScene": "Неопределённый предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне нужно что-то",
     "Вы хотите что-то"
    ]
   }
  ]
 },
 "L-U02-022": {
  "word": "anything",
  "cases": [
   {
    "expected": "Do you need anything?",
    "meaning": "Вам что-нибудь нужно?",
    "wrong": "Do you need a ticket?",
    "wrongMeaning": "Вам нужен билет?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     }
    ],
    "grammar": [
     "G38.anything",
     "G26.question"
    ],
    "scene": "Неопределённый предмет в вопросе: передай указанный факт",
    "recognitionScene": "Неопределённый предмет в вопросе",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы чего-нибудь хотите?",
     "У вас что-нибудь есть?"
    ]
   },
   {
    "expected": "Do you want anything?",
    "meaning": "Вы чего-нибудь хотите?",
    "wrong": "Do you want tea?",
    "wrongMeaning": "Вы хотите чай?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-003",
      "form": "want"
     }
    ],
    "grammar": [
     "G38.anything",
     "G26.question"
    ],
    "scene": "Неопределённый предмет в вопросе: передай указанный факт",
    "recognitionScene": "Неопределённый предмет в вопросе",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вам что-нибудь нужно?",
     "У вас что-нибудь есть?"
    ]
   },
   {
    "expected": "Do you have anything?",
    "meaning": "У вас что-нибудь есть?",
    "wrong": "Do you have a passport?",
    "wrongMeaning": "У вас есть паспорт?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-002",
      "form": "have"
     }
    ],
    "grammar": [
     "G38.anything",
     "G26.question"
    ],
    "scene": "Неопределённый предмет в вопросе: передай указанный факт",
    "recognitionScene": "Неопределённый предмет в вопросе",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вам что-нибудь нужно?",
     "Вы чего-нибудь хотите?"
    ]
   }
  ]
 },
 "L-U02-023": {
  "word": "nothing",
  "cases": [
   {
    "expected": "I need nothing",
    "meaning": "Мне ничего не нужно",
    "wrong": "I need something",
    "wrongMeaning": "Мне что-то нужно",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Отсутствие чего-либо: передай указанный факт",
    "recognitionScene": "Отсутствие чего-либо",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы ничего не хотите",
     "У нас ничего нет"
    ]
   },
   {
    "expected": "You want nothing",
    "meaning": "Вы ничего не хотите",
    "wrong": "You want something",
    "wrongMeaning": "Вы хотите что-то",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-003",
      "form": "want"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Отсутствие чего-либо: передай указанный факт",
    "recognitionScene": "Отсутствие чего-либо",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне ничего не нужно",
     "У нас ничего нет"
    ]
   },
   {
    "expected": "We have nothing",
    "meaning": "У нас ничего нет",
    "wrong": "We have something",
    "wrongMeaning": "У нас что-то есть",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-P07-002",
      "form": "have"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Отсутствие чего-либо: передай указанный факт",
    "recognitionScene": "Отсутствие чего-либо",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне ничего не нужно",
     "Вы ничего не хотите"
    ]
   }
  ]
 },
 "L-U02-024": {
  "word": "everything",
  "cases": [
   {
    "expected": "I know everything",
    "meaning": "Я знаю всё",
    "wrong": "I know nothing",
    "wrongMeaning": "Я ничего не знаю",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-008",
      "form": "know"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Полный объём: передай указанный факт",
    "recognitionScene": "Полный объём",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вам нужно всё",
     "У нас есть всё"
    ]
   },
   {
    "expected": "You need everything",
    "meaning": "Вам нужно всё",
    "wrong": "You need nothing",
    "wrongMeaning": "Вам ничего не нужно",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Полный объём: передай указанный факт",
    "recognitionScene": "Полный объём",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я знаю всё",
     "У нас есть всё"
    ]
   },
   {
    "expected": "We have everything",
    "meaning": "У нас есть всё",
    "wrong": "We have nothing",
    "wrongMeaning": "У нас ничего нет",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-P07-002",
      "form": "have"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Полный объём: передай указанный факт",
    "recognitionScene": "Полный объём",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я знаю всё",
     "Вам нужно всё"
    ]
   }
  ]
 },
 "L-U02-027": {
  "word": "even",
  "cases": [
   {
    "expected": "I even like rice",
    "meaning": "Мне нравится даже рис",
    "wrong": "I only like rice",
    "wrongMeaning": "Мне нравится только рис",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-010",
      "form": "like"
     },
     {
      "id": "L-K05-007",
      "form": "rice"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Даже неожиданный объект: передай указанный факт",
    "recognitionScene": "Даже неожиданный объект",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы знаете даже адрес",
     "У нас есть даже карта"
    ]
   },
   {
    "expected": "You even know the address",
    "meaning": "Вы знаете даже адрес",
    "wrong": "You only know the address",
    "wrongMeaning": "Вы знаете только адрес",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-008",
      "form": "know"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-002",
      "form": "address"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Даже неожиданный объект: передай указанный факт",
    "recognitionScene": "Даже неожиданный объект",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне нравится даже рис",
     "У нас есть даже карта"
    ]
   },
   {
    "expected": "We even have a map",
    "meaning": "У нас есть даже карта",
    "wrong": "We only have a map",
    "wrongMeaning": "У нас есть только карта",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-P07-002",
      "form": "have"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-T01-004",
      "form": "map"
     }
    ],
    "grammar": [
     "G22.base",
     "G22.plural",
     "G07.a"
    ],
    "scene": "Даже неожиданный объект: передай указанный факт",
    "recognitionScene": "Даже неожиданный объект",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне нравится даже рис",
     "Вы знаете даже адрес"
    ]
   }
  ]
 },
 "L-U02-031": {
  "word": "during",
  "cases": [
   {
    "expected": "During the flight",
    "meaning": "Во время рейса",
    "wrong": "Before the flight",
    "wrongMeaning": "До рейса",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-A04-002",
      "form": "flight"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Действие в период события: передай указанный факт",
    "recognitionScene": "Действие в период события",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Во время встречи",
     "Во время занятия"
    ]
   },
   {
    "expected": "During the meeting",
    "meaning": "Во время встречи",
    "wrong": "After the meeting",
    "wrongMeaning": "После встречи",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-025",
      "form": "meeting"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Действие в период события: передай указанный факт",
    "recognitionScene": "Действие в период события",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Во время рейса",
     "Во время занятия"
    ]
   },
   {
    "expected": "During the class",
    "meaning": "Во время занятия",
    "wrong": "Before the class",
    "wrongMeaning": "До занятия",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-024",
      "form": "class"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Действие в период события: передай указанный факт",
    "recognitionScene": "Действие в период события",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Во время рейса",
     "Во время встречи"
    ]
   }
  ]
 },
 "L-U02-035": {
  "word": "actually",
  "cases": [
   {
    "expected": "Actually I am ready",
    "meaning": "На самом деле я готов",
    "wrong": "Maybe I am ready",
    "wrongMeaning": "Может быть я готов",
    "lexical": [
     {
      "id": "L-U05-001",
      "form": "I am"
     },
     {
      "id": "L-K08-020",
      "form": "ready"
     }
    ],
    "grammar": [
     "G21.pred",
     "G03.am"
    ],
    "scene": "Уточнение реальности: передай указанный факт",
    "recognitionScene": "Уточнение реальности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "На самом деле мы устали",
     "На самом деле вы пришли рано"
    ]
   },
   {
    "expected": "Actually we are tired",
    "meaning": "На самом деле мы устали",
    "wrong": "Maybe we are tired",
    "wrongMeaning": "Может быть мы устали",
    "lexical": [
     {
      "id": "L-U05-006",
      "form": "we are"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     }
    ],
    "grammar": [
     "G21.pred",
     "G05.we"
    ],
    "scene": "Уточнение реальности: передай указанный факт",
    "recognitionScene": "Уточнение реальности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "На самом деле я готов",
     "На самом деле вы пришли рано"
    ]
   },
   {
    "expected": "Actually you are early",
    "meaning": "На самом деле вы пришли рано",
    "wrong": "Maybe you are early",
    "wrongMeaning": "Может быть вы пришли рано",
    "lexical": [
     {
      "id": "L-U05-002",
      "form": "you are"
     },
     {
      "id": "L-K06-012",
      "form": "early"
     }
    ],
    "grammar": [
     "G21.pred",
     "G03.are"
    ],
    "scene": "Уточнение реальности: передай указанный факт",
    "recognitionScene": "Уточнение реальности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "На самом деле я готов",
     "На самом деле мы устали"
    ]
   }
  ]
 },
 "L-U02-036": {
  "word": "away",
  "cases": [
   {
    "expected": "Go away",
    "meaning": "Уйди прочь",
    "wrong": "Come here",
    "wrongMeaning": "Иди сюда",
    "lexical": [
     {
      "id": "L-K02-002",
      "form": "go"
     }
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Удаление: передай указанный факт",
    "recognitionScene": "Удаление",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Отойди прочь",
     "Отойди подальше"
    ]
   },
   {
    "expected": "Walk away",
    "meaning": "Отойди прочь",
    "wrong": "Walk here",
    "wrongMeaning": "Иди сюда",
    "lexical": [
     {
      "id": "L-K09-011",
      "form": "walk"
     }
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Удаление: передай указанный факт",
    "recognitionScene": "Удаление",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Уйди прочь",
     "Отойди подальше"
    ]
   },
   {
    "expected": "Move away",
    "meaning": "Отойди подальше",
    "wrong": "Move closer",
    "wrongMeaning": "Подойди ближе",
    "lexical": [
     {
      "id": "L-E01-008",
      "form": "move"
     }
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Удаление: передай указанный факт",
    "recognitionScene": "Удаление",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Уйди прочь",
     "Отойди прочь"
    ]
   }
  ]
 },
 "L-U02-037": {
  "word": "most",
  "cases": [
   {
    "expected": "The most expensive room",
    "meaning": "Самый дорогой номер",
    "wrong": "The least expensive room",
    "wrongMeaning": "Самый недорогой номер",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K08-011",
      "form": "expensive"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G50.most",
     "G18.the"
    ],
    "scene": "Превосходная степень: передай указанный факт",
    "recognitionScene": "Превосходная степень",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Самый удобный стул",
     "Самый интересный фильм"
    ]
   },
   {
    "expected": "The most comfortable chair",
    "meaning": "Самый удобный стул",
    "wrong": "The least comfortable chair",
    "wrongMeaning": "Самый неудобный стул",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K13-020",
      "form": "comfortable"
     },
     {
      "id": "L-K04-009",
      "form": "chair"
     }
    ],
    "grammar": [
     "G50.most",
     "G18.the"
    ],
    "scene": "Превосходная степень: передай указанный факт",
    "recognitionScene": "Превосходная степень",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Самый дорогой номер",
     "Самый интересный фильм"
    ]
   },
   {
    "expected": "The most interesting film",
    "meaning": "Самый интересный фильм",
    "wrong": "The least interesting film",
    "wrongMeaning": "Наименее интересный фильм",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U04-014",
      "form": "interesting"
     },
     {
      "id": "L-U03-015",
      "form": "film"
     }
    ],
    "grammar": [
     "G50.most",
     "G18.the"
    ],
    "scene": "Превосходная степень: передай указанный факт",
    "recognitionScene": "Превосходная степень",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Самый дорогой номер",
     "Самый удобный стул"
    ]
   }
  ]
 },
 "L-U03-014": {
  "word": "TV",
  "cases": [
   {
    "expected": "I watch TV",
    "meaning": "Я смотрю телевизор",
    "wrong": "I listen to music",
    "wrongMeaning": "Я слушаю музыку",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-015",
      "form": "watch"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Телевидение: передай указанный факт",
    "recognitionScene": "Телевидение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вам нравится телевидение",
     "Мы вместе смотрим телевизор"
    ]
   },
   {
    "expected": "You like TV",
    "meaning": "Вам нравится телевидение",
    "wrong": "You like music",
    "wrongMeaning": "Вам нравится музыка",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-010",
      "form": "like"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Телевидение: передай указанный факт",
    "recognitionScene": "Телевидение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я смотрю телевизор",
     "Мы вместе смотрим телевизор"
    ]
   },
   {
    "expected": "We watch TV together",
    "meaning": "Мы вместе смотрим телевизор",
    "wrong": "We watch football together",
    "wrongMeaning": "Мы вместе смотрим футбол",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K09-015",
      "form": "watch"
     },
     {
      "id": "L-K10-008",
      "form": "together"
     }
    ],
    "grammar": [
     "G22.base",
     "G22.plural"
    ],
    "scene": "Телевидение: передай указанный факт",
    "recognitionScene": "Телевидение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я смотрю телевизор",
     "Вам нравится телевидение"
    ]
   }
  ]
 },
 "L-U03-031": {
  "word": "mile",
  "cases": [
   {
    "expected": "A mile",
    "meaning": "Одна миля",
    "wrong": "A kilometre",
    "wrongMeaning": "Один километр",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Единица расстояния: передай указанный факт",
    "recognitionScene": "Единица расстояния",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Половина мили",
     "Одна миля ровно"
    ]
   },
   {
    "expected": "Half a mile",
    "meaning": "Половина мили",
    "wrong": "Half a kilometre",
    "wrongMeaning": "Половина километра",
    "lexical": [
     {
      "id": "L-K11-007",
      "form": "half"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Единица расстояния: передай указанный факт",
    "recognitionScene": "Единица расстояния",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Одна миля",
     "Одна миля ровно"
    ]
   },
   {
    "expected": "One mile",
    "meaning": "Одна миля ровно",
    "wrong": "One kilometre",
    "wrongMeaning": "Один километр ровно",
    "lexical": [
     {
      "id": "L-P10-002",
      "form": "one"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Единица расстояния: передай указанный факт",
    "recognitionScene": "Единица расстояния",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Одна миля",
     "Половина мили"
    ]
   }
  ]
 },
 "L-U03-032": {
  "word": "kilometre",
  "cases": [
   {
    "expected": "A kilometre",
    "meaning": "Один километр",
    "wrong": "A mile",
    "wrongMeaning": "Одна миля",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Единица расстояния: передай указанный факт",
    "recognitionScene": "Единица расстояния",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Половина километра",
     "Один километр ровно"
    ]
   },
   {
    "expected": "Half a kilometre",
    "meaning": "Половина километра",
    "wrong": "Half a mile",
    "wrongMeaning": "Половина мили",
    "lexical": [
     {
      "id": "L-K11-007",
      "form": "half"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Единица расстояния: передай указанный факт",
    "recognitionScene": "Единица расстояния",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один километр",
     "Один километр ровно"
    ]
   },
   {
    "expected": "One kilometre",
    "meaning": "Один километр ровно",
    "wrong": "One mile",
    "wrongMeaning": "Одна миля ровно",
    "lexical": [
     {
      "id": "L-P10-002",
      "form": "one"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Единица расстояния: передай указанный факт",
    "recognitionScene": "Единица расстояния",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один километр",
     "Половина километра"
    ]
   }
  ]
 },
 "L-U03-033": {
  "word": "sport",
  "cases": [
   {
    "expected": "I like sport",
    "meaning": "Мне нравится спорт",
    "wrong": "I like music",
    "wrongMeaning": "Мне нравится музыка",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-010",
      "form": "like"
     }
    ],
    "grammar": [
     "G67.noun",
     "G22.base"
    ],
    "scene": "Спорт как занятие: передай указанный факт",
    "recognitionScene": "Спорт как занятие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вам нравится заниматься спортом",
     "Мы говорим о спорте"
    ]
   },
   {
    "expected": "You enjoy sport",
    "meaning": "Вам нравится заниматься спортом",
    "wrong": "You enjoy music",
    "wrongMeaning": "Вам нравится музыка",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-E08-002",
      "form": "enjoy"
     }
    ],
    "grammar": [
     "G67.noun",
     "G22.base"
    ],
    "scene": "Спорт как занятие: передай указанный факт",
    "recognitionScene": "Спорт как занятие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне нравится спорт",
     "Мы говорим о спорте"
    ]
   },
   {
    "expected": "We talk about sport",
    "meaning": "Мы говорим о спорте",
    "wrong": "We talk about music",
    "wrongMeaning": "Мы говорим о музыке",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U01-011",
      "form": "talk"
     },
     {
      "id": "L-U02-002",
      "form": "about"
     }
    ],
    "grammar": [
     "G67.noun",
     "G22.plural"
    ],
    "scene": "Спорт как занятие: передай указанный факт",
    "recognitionScene": "Спорт как занятие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне нравится спорт",
     "Вам нравится заниматься спортом"
    ]
   }
  ]
 },
 "L-U05-002": {
  "word": "you're",
  "cases": [
   {
    "expected": "You're tired",
    "meaning": "Вы устали",
    "wrong": "You're ready",
    "wrongMeaning": "Вы готовы",
    "lexical": [
     {
      "id": "L-K08-021",
      "form": "tired"
     }
    ],
    "grammar": [
     "G03.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка: передай указанный факт",
    "recognitionScene": "Сокращённая связка",
    "accepted": [],
    "alternatives": [
     "you are tired"
    ],
    "extraDistractors": [
     "Вы голодны",
     "Вы пришли рано"
    ]
   },
   {
    "expected": "You're hungry",
    "meaning": "Вы голодны",
    "wrong": "You're thirsty",
    "wrongMeaning": "Вы хотите пить",
    "lexical": [
     {
      "id": "L-K08-022",
      "form": "hungry"
     }
    ],
    "grammar": [
     "G03.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка: передай указанный факт",
    "recognitionScene": "Сокращённая связка",
    "accepted": [],
    "alternatives": [
     "you are hungry"
    ],
    "extraDistractors": [
     "Вы устали",
     "Вы пришли рано"
    ]
   },
   {
    "expected": "You're early",
    "meaning": "Вы пришли рано",
    "wrong": "You're late",
    "wrongMeaning": "Вы опоздали",
    "lexical": [
     {
      "id": "L-K06-012",
      "form": "early"
     }
    ],
    "grammar": [
     "G03.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка: передай указанный факт",
    "recognitionScene": "Сокращённая связка",
    "accepted": [],
    "alternatives": [
     "you are early"
    ],
    "extraDistractors": [
     "Вы устали",
     "Вы голодны"
    ]
   }
  ]
 },
 "L-U05-003": {
  "word": "he's",
  "cases": [
   {
    "expected": "He's ready",
    "meaning": "Он готов",
    "wrong": "He's tired",
    "wrongMeaning": "Он устал",
    "lexical": [
     {
      "id": "L-K08-020",
      "form": "ready"
     }
    ],
    "grammar": [
     "G04.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о мужчине: передай указанный факт",
    "recognitionScene": "Сокращённая связка о мужчине",
    "accepted": [],
    "alternatives": [
     "he is ready"
    ],
    "extraDistractors": [
     "Он голоден",
     "Он занят"
    ]
   },
   {
    "expected": "He's hungry",
    "meaning": "Он голоден",
    "wrong": "He's thirsty",
    "wrongMeaning": "Он хочет пить",
    "lexical": [
     {
      "id": "L-K08-022",
      "form": "hungry"
     }
    ],
    "grammar": [
     "G04.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о мужчине: передай указанный факт",
    "recognitionScene": "Сокращённая связка о мужчине",
    "accepted": [],
    "alternatives": [
     "he is hungry"
    ],
    "extraDistractors": [
     "Он готов",
     "Он занят"
    ]
   },
   {
    "expected": "He's busy",
    "meaning": "Он занят",
    "wrong": "He's free",
    "wrongMeaning": "Он свободен",
    "lexical": [
     {
      "id": "L-K08-015",
      "form": "busy"
     }
    ],
    "grammar": [
     "G04.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о мужчине: передай указанный факт",
    "recognitionScene": "Сокращённая связка о мужчине",
    "accepted": [],
    "alternatives": [
     "he is busy"
    ],
    "extraDistractors": [
     "Он готов",
     "Он голоден"
    ]
   }
  ]
 },
 "L-U05-004": {
  "word": "she's",
  "cases": [
   {
    "expected": "She's tired",
    "meaning": "Она устала",
    "wrong": "She's ready",
    "wrongMeaning": "Она готова",
    "lexical": [
     {
      "id": "L-K08-021",
      "form": "tired"
     }
    ],
    "grammar": [
     "G04.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о женщине: передай указанный факт",
    "recognitionScene": "Сокращённая связка о женщине",
    "accepted": [],
    "alternatives": [
     "she is tired"
    ],
    "extraDistractors": [
     "Она голодна",
     "Она пришла рано"
    ]
   },
   {
    "expected": "She's hungry",
    "meaning": "Она голодна",
    "wrong": "She's thirsty",
    "wrongMeaning": "Она хочет пить",
    "lexical": [
     {
      "id": "L-K08-022",
      "form": "hungry"
     }
    ],
    "grammar": [
     "G04.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о женщине: передай указанный факт",
    "recognitionScene": "Сокращённая связка о женщине",
    "accepted": [],
    "alternatives": [
     "she is hungry"
    ],
    "extraDistractors": [
     "Она устала",
     "Она пришла рано"
    ]
   },
   {
    "expected": "She's early",
    "meaning": "Она пришла рано",
    "wrong": "She's late",
    "wrongMeaning": "Она опоздала",
    "lexical": [
     {
      "id": "L-K06-012",
      "form": "early"
     }
    ],
    "grammar": [
     "G04.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о женщине: передай указанный факт",
    "recognitionScene": "Сокращённая связка о женщине",
    "accepted": [],
    "alternatives": [
     "she is early"
    ],
    "extraDistractors": [
     "Она устала",
     "Она голодна"
    ]
   }
  ]
 },
 "L-U05-005": {
  "word": "it's",
  "cases": [
   {
    "expected": "It's heavy",
    "meaning": "Это тяжёлое",
    "wrong": "It's light",
    "wrongMeaning": "Это лёгкое",
    "lexical": [
     {
      "id": "L-U04-002",
      "form": "heavy"
     }
    ],
    "grammar": [
     "G04.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о предмете: передай указанный факт",
    "recognitionScene": "Сокращённая связка о предмете",
    "accepted": [],
    "alternatives": [
     "it is heavy"
    ],
    "extraDistractors": [
     "Это маленькое",
     "Это чистое"
    ]
   },
   {
    "expected": "It's small",
    "meaning": "Это маленькое",
    "wrong": "It's big",
    "wrongMeaning": "Это большое",
    "lexical": [
     {
      "id": "L-K08-012",
      "form": "small"
     }
    ],
    "grammar": [
     "G04.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о предмете: передай указанный факт",
    "recognitionScene": "Сокращённая связка о предмете",
    "accepted": [],
    "alternatives": [
     "it is small"
    ],
    "extraDistractors": [
     "Это тяжёлое",
     "Это чистое"
    ]
   },
   {
    "expected": "It's clean",
    "meaning": "Это чистое",
    "wrong": "It's dirty",
    "wrongMeaning": "Это грязное",
    "lexical": [
     {
      "id": "L-H01-010",
      "form": "clean"
     }
    ],
    "grammar": [
     "G04.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о предмете: передай указанный факт",
    "recognitionScene": "Сокращённая связка о предмете",
    "accepted": [],
    "alternatives": [
     "it is clean"
    ],
    "extraDistractors": [
     "Это тяжёлое",
     "Это маленькое"
    ]
   }
  ]
 },
 "L-U05-006": {
  "word": "we're",
  "cases": [
   {
    "expected": "We're ready",
    "meaning": "Мы готовы",
    "wrong": "We're tired",
    "wrongMeaning": "Мы устали",
    "lexical": [
     {
      "id": "L-K08-020",
      "form": "ready"
     }
    ],
    "grammar": [
     "G05.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о группе: передай указанный факт",
    "recognitionScene": "Сокращённая связка о группе",
    "accepted": [],
    "alternatives": [
     "we are ready"
    ],
    "extraDistractors": [
     "Мы голодны",
     "Мы пришли рано"
    ]
   },
   {
    "expected": "We're hungry",
    "meaning": "Мы голодны",
    "wrong": "We're thirsty",
    "wrongMeaning": "Мы хотим пить",
    "lexical": [
     {
      "id": "L-K08-022",
      "form": "hungry"
     }
    ],
    "grammar": [
     "G05.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о группе: передай указанный факт",
    "recognitionScene": "Сокращённая связка о группе",
    "accepted": [],
    "alternatives": [
     "we are hungry"
    ],
    "extraDistractors": [
     "Мы готовы",
     "Мы пришли рано"
    ]
   },
   {
    "expected": "We're early",
    "meaning": "Мы пришли рано",
    "wrong": "We're late",
    "wrongMeaning": "Мы опоздали",
    "lexical": [
     {
      "id": "L-K06-012",
      "form": "early"
     }
    ],
    "grammar": [
     "G05.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о группе: передай указанный факт",
    "recognitionScene": "Сокращённая связка о группе",
    "accepted": [],
    "alternatives": [
     "we are early"
    ],
    "extraDistractors": [
     "Мы готовы",
     "Мы голодны"
    ]
   }
  ]
 },
 "L-U05-007": {
  "word": "they're",
  "cases": [
   {
    "expected": "They're tired",
    "meaning": "Они устали",
    "wrong": "They're ready",
    "wrongMeaning": "Они готовы",
    "lexical": [
     {
      "id": "L-K08-021",
      "form": "tired"
     }
    ],
    "grammar": [
     "G05.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о других: передай указанный факт",
    "recognitionScene": "Сокращённая связка о других",
    "accepted": [],
    "alternatives": [
     "they are tired"
    ],
    "extraDistractors": [
     "Они голодны",
     "Они опоздали"
    ]
   },
   {
    "expected": "They're hungry",
    "meaning": "Они голодны",
    "wrong": "They're thirsty",
    "wrongMeaning": "Они хотят пить",
    "lexical": [
     {
      "id": "L-K08-022",
      "form": "hungry"
     }
    ],
    "grammar": [
     "G05.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о других: передай указанный факт",
    "recognitionScene": "Сокращённая связка о других",
    "accepted": [],
    "alternatives": [
     "they are hungry"
    ],
    "extraDistractors": [
     "Они устали",
     "Они опоздали"
    ]
   },
   {
    "expected": "They're late",
    "meaning": "Они опоздали",
    "wrong": "They're early",
    "wrongMeaning": "Они пришли рано",
    "lexical": [
     {
      "id": "L-K06-013",
      "form": "late"
     }
    ],
    "grammar": [
     "G05.short",
     "G21.pred"
    ],
    "scene": "Сокращённая связка о других: передай указанный факт",
    "recognitionScene": "Сокращённая связка о других",
    "accepted": [],
    "alternatives": [
     "they are late"
    ],
    "extraDistractors": [
     "Они устали",
     "Они голодны"
    ]
   }
  ]
 },
 "L-U05-008": {
  "word": "isn't",
  "cases": [
   {
    "expected": "He isn't ready",
    "meaning": "Он не готов",
    "wrong": "He is ready",
    "wrongMeaning": "Он готов",
    "lexical": [
     {
      "id": "L-A01-001",
      "form": "he"
     },
     {
      "id": "L-K08-020",
      "form": "ready"
     }
    ],
    "grammar": [
     "G12.nois"
    ],
    "scene": "Отрицание связки: передай указанный факт",
    "recognitionScene": "Отрицание связки",
    "accepted": [],
    "alternatives": [
     "He is not ready"
    ],
    "extraDistractors": [
     "Она не устала",
     "Это не тяжёлое"
    ]
   },
   {
    "expected": "She isn't tired",
    "meaning": "Она не устала",
    "wrong": "She is tired",
    "wrongMeaning": "Она устала",
    "lexical": [
     {
      "id": "L-A01-002",
      "form": "she"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     }
    ],
    "grammar": [
     "G12.nois"
    ],
    "scene": "Отрицание связки: передай указанный факт",
    "recognitionScene": "Отрицание связки",
    "accepted": [],
    "alternatives": [
     "She is not tired"
    ],
    "extraDistractors": [
     "Он не готов",
     "Это не тяжёлое"
    ]
   },
   {
    "expected": "It isn't heavy",
    "meaning": "Это не тяжёлое",
    "wrong": "It is heavy",
    "wrongMeaning": "Это тяжёлое",
    "lexical": [
     {
      "id": "L-A01-003",
      "form": "it"
     },
     {
      "id": "L-U04-002",
      "form": "heavy"
     }
    ],
    "grammar": [
     "G12.nois"
    ],
    "scene": "Отрицание связки: передай указанный факт",
    "recognitionScene": "Отрицание связки",
    "accepted": [],
    "alternatives": [
     "It is not heavy"
    ],
    "extraDistractors": [
     "Он не готов",
     "Она не устала"
    ]
   }
  ]
 },
 "L-U05-009": {
  "word": "aren't",
  "cases": [
   {
    "expected": "We aren't tired",
    "meaning": "Мы не устали",
    "wrong": "We are tired",
    "wrongMeaning": "Мы устали",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     }
    ],
    "grammar": [
     "G12.noare",
     "G22.plural"
    ],
    "scene": "Отрицание связки во множественном числе: передай указанный факт",
    "recognitionScene": "Отрицание связки во множественном числе",
    "accepted": [],
    "alternatives": [
     "We are not tired"
    ],
    "extraDistractors": [
     "Они не голодны",
     "Вы не опоздали"
    ]
   },
   {
    "expected": "They aren't hungry",
    "meaning": "Они не голодны",
    "wrong": "They are hungry",
    "wrongMeaning": "Они голодны",
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-K08-022",
      "form": "hungry"
     }
    ],
    "grammar": [
     "G12.noare"
    ],
    "scene": "Отрицание связки во множественном числе: передай указанный факт",
    "recognitionScene": "Отрицание связки во множественном числе",
    "accepted": [],
    "alternatives": [
     "They are not hungry"
    ],
    "extraDistractors": [
     "Мы не устали",
     "Вы не опоздали"
    ]
   },
   {
    "expected": "You aren't late",
    "meaning": "Вы не опоздали",
    "wrong": "You are late",
    "wrongMeaning": "Вы опоздали",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K06-013",
      "form": "late"
     }
    ],
    "grammar": [
     "G12.noare",
     "G22.base"
    ],
    "scene": "Отрицание связки во множественном числе: передай указанный факт",
    "recognitionScene": "Отрицание связки во множественном числе",
    "accepted": [],
    "alternatives": [
     "You are not late"
    ],
    "extraDistractors": [
     "Мы не устали",
     "Они не голодны"
    ]
   }
  ]
 },
 "L-U05-010": {
  "word": "don't",
  "cases": [
   {
    "expected": "I don't drive",
    "meaning": "Я не вожу машину",
    "wrong": "I drive",
    "wrongMeaning": "Я вожу машину",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-012",
      "form": "drive"
     }
    ],
    "grammar": [
     "G24.dont"
    ],
    "scene": "Отрицание действия: передай указанный факт",
    "recognitionScene": "Отрицание действия",
    "accepted": [],
    "alternatives": [
     "I do not drive"
    ],
    "extraDistractors": [
     "Мы не курим",
     "Вы здесь не работаете"
    ]
   },
   {
    "expected": "We don't smoke",
    "meaning": "Мы не курим",
    "wrong": "We smoke",
    "wrongMeaning": "Мы курим",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-E06-004",
      "form": "smoke"
     }
    ],
    "grammar": [
     "G24.dont"
    ],
    "scene": "Отрицание действия: передай указанный факт",
    "recognitionScene": "Отрицание действия",
    "accepted": [],
    "alternatives": [
     "We do not smoke"
    ],
    "extraDistractors": [
     "Я не вожу машину",
     "Вы здесь не работаете"
    ]
   },
   {
    "expected": "You don't work here",
    "meaning": "Вы здесь не работаете",
    "wrong": "You work here",
    "wrongMeaning": "Вы здесь работаете",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-001",
      "form": "work"
     },
     {
      "id": "L-A01-008",
      "form": "here"
     }
    ],
    "grammar": [
     "G24.dont"
    ],
    "scene": "Отрицание действия: передай указанный факт",
    "recognitionScene": "Отрицание действия",
    "accepted": [],
    "alternatives": [
     "You do not work here"
    ],
    "extraDistractors": [
     "Я не вожу машину",
     "Мы не курим"
    ]
   }
  ]
 },
 "L-U05-011": {
  "word": "doesn't",
  "cases": [
   {
    "expected": "He doesn't drive",
    "meaning": "Он не водит машину",
    "wrong": "He drives",
    "wrongMeaning": "Он водит машину",
    "lexical": [
     {
      "id": "L-A01-001",
      "form": "he"
     },
     {
      "id": "L-K09-012",
      "form": "drive"
     }
    ],
    "grammar": [
     "G25.doesnt"
    ],
    "scene": "Отрицание действия другого человека: передай указанный факт",
    "recognitionScene": "Отрицание действия другого человека",
    "accepted": [],
    "alternatives": [
     "He does not drive"
    ],
    "extraDistractors": [
     "Она не плавает",
     "Он здесь не работает"
    ]
   },
   {
    "expected": "She doesn't swim",
    "meaning": "Она не плавает",
    "wrong": "She swims",
    "wrongMeaning": "Она плавает",
    "lexical": [
     {
      "id": "L-A01-002",
      "form": "she"
     },
     {
      "id": "L-K09-013",
      "form": "swim"
     }
    ],
    "grammar": [
     "G25.doesnt"
    ],
    "scene": "Отрицание действия другого человека: передай указанный факт",
    "recognitionScene": "Отрицание действия другого человека",
    "accepted": [],
    "alternatives": [
     "She does not swim"
    ],
    "extraDistractors": [
     "Он не водит машину",
     "Он здесь не работает"
    ]
   },
   {
    "expected": "He doesn't work here",
    "meaning": "Он здесь не работает",
    "wrong": "He works here",
    "wrongMeaning": "Он здесь работает",
    "lexical": [
     {
      "id": "L-A01-001",
      "form": "he"
     },
     {
      "id": "L-K09-001",
      "form": "work"
     },
     {
      "id": "L-A01-008",
      "form": "here"
     }
    ],
    "grammar": [
     "G25.doesnt"
    ],
    "scene": "Отрицание действия другого человека: передай указанный факт",
    "recognitionScene": "Отрицание действия другого человека",
    "accepted": [],
    "alternatives": [
     "He does not work here"
    ],
    "extraDistractors": [
     "Он не водит машину",
     "Она не плавает"
    ]
   }
  ]
 },
 "L-U05-012": {
  "word": "what's",
  "cases": [
   {
    "expected": "What's this?",
    "meaning": "Что это?",
    "wrong": "What's that?",
    "wrongMeaning": "Что то?",
    "lexical": [
     {
      "id": "L-A02-001",
      "form": "this"
     }
    ],
    "grammar": [
     "G13.what"
    ],
    "scene": "Сокращённый вопрос: передай указанный факт",
    "recognitionScene": "Сокращённый вопрос",
    "accepted": [],
    "alternatives": [
     "what is this?"
    ],
    "extraDistractors": [
     "Как вас зовут?",
     "Какова цена?"
    ]
   },
   {
    "expected": "What's your name?",
    "meaning": "Как вас зовут?",
    "wrong": "What's his name?",
    "wrongMeaning": "Как его зовут?",
    "lexical": [
     {
      "id": "L-P06-004",
      "form": "your"
     },
     {
      "id": "L-A03-009",
      "form": "name"
     }
    ],
    "grammar": [
     "G13.what",
     "G02.your"
    ],
    "scene": "Сокращённый вопрос: передай указанный факт",
    "recognitionScene": "Сокращённый вопрос",
    "accepted": [],
    "alternatives": [
     "what is your name?"
    ],
    "extraDistractors": [
     "Что это?",
     "Какова цена?"
    ]
   },
   {
    "expected": "What's the price?",
    "meaning": "Какова цена?",
    "wrong": "What's the number?",
    "wrongMeaning": "Какой номер?",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-018",
      "form": "price"
     }
    ],
    "grammar": [
     "G13.what",
     "G18.the"
    ],
    "scene": "Сокращённый вопрос: передай указанный факт",
    "recognitionScene": "Сокращённый вопрос",
    "accepted": [],
    "alternatives": [
     "what is the price?"
    ],
    "extraDistractors": [
     "Что это?",
     "Как вас зовут?"
    ]
   }
  ]
 },
 "L-U05-013": {
  "word": "wasn't",
  "cases": [
   {
    "expected": "I wasn't ready",
    "meaning": "Я не был готов",
    "wrong": "I was ready",
    "wrongMeaning": "Я был готов",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K08-020",
      "form": "ready"
     }
    ],
    "grammar": [
     "G53.neg",
     "G22.base"
    ],
    "scene": "Отрицание прошедшего состояния: передай указанный факт",
    "recognitionScene": "Отрицание прошедшего состояния",
    "accepted": [],
    "alternatives": [
     "I was not ready"
    ],
    "extraDistractors": [
     "Он не был уставшим",
     "Она не опоздала"
    ]
   },
   {
    "expected": "He wasn't tired",
    "meaning": "Он не был уставшим",
    "wrong": "He was tired",
    "wrongMeaning": "Он был уставшим",
    "lexical": [
     {
      "id": "L-A01-001",
      "form": "he"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     }
    ],
    "grammar": [
     "G53.neg"
    ],
    "scene": "Отрицание прошедшего состояния: передай указанный факт",
    "recognitionScene": "Отрицание прошедшего состояния",
    "accepted": [],
    "alternatives": [
     "He was not tired"
    ],
    "extraDistractors": [
     "Я не был готов",
     "Она не опоздала"
    ]
   },
   {
    "expected": "She wasn't late",
    "meaning": "Она не опоздала",
    "wrong": "She was late",
    "wrongMeaning": "Она опоздала",
    "lexical": [
     {
      "id": "L-A01-002",
      "form": "she"
     },
     {
      "id": "L-K06-013",
      "form": "late"
     }
    ],
    "grammar": [
     "G53.neg"
    ],
    "scene": "Отрицание прошедшего состояния: передай указанный факт",
    "recognitionScene": "Отрицание прошедшего состояния",
    "accepted": [],
    "alternatives": [
     "She was not late"
    ],
    "extraDistractors": [
     "Я не был готов",
     "Он не был уставшим"
    ]
   }
  ]
 },
 "L-U05-014": {
  "word": "weren't",
  "cases": [
   {
    "expected": "We weren't ready",
    "meaning": "Мы не были готовы",
    "wrong": "We were ready",
    "wrongMeaning": "Мы были готовы",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K08-020",
      "form": "ready"
     }
    ],
    "grammar": [
     "G53.negplural",
     "G22.plural"
    ],
    "scene": "Отрицание прошедшего состояния группы: передай указанный факт",
    "recognitionScene": "Отрицание прошедшего состояния группы",
    "accepted": [],
    "alternatives": [
     "We were not ready"
    ],
    "extraDistractors": [
     "Они не были уставшими",
     "Вы не опоздали"
    ]
   },
   {
    "expected": "They weren't tired",
    "meaning": "Они не были уставшими",
    "wrong": "They were tired",
    "wrongMeaning": "Они были уставшими",
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     }
    ],
    "grammar": [
     "G53.negplural"
    ],
    "scene": "Отрицание прошедшего состояния группы: передай указанный факт",
    "recognitionScene": "Отрицание прошедшего состояния группы",
    "accepted": [],
    "alternatives": [
     "They were not tired"
    ],
    "extraDistractors": [
     "Мы не были готовы",
     "Вы не опоздали"
    ]
   },
   {
    "expected": "You weren't late",
    "meaning": "Вы не опоздали",
    "wrong": "You were late",
    "wrongMeaning": "Вы опоздали",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K06-013",
      "form": "late"
     }
    ],
    "grammar": [
     "G53.negplural",
     "G22.base"
    ],
    "scene": "Отрицание прошедшего состояния группы: передай указанный факт",
    "recognitionScene": "Отрицание прошедшего состояния группы",
    "accepted": [],
    "alternatives": [
     "You were not late"
    ],
    "extraDistractors": [
     "Мы не были готовы",
     "Они не были уставшими"
    ]
   }
  ]
 },
 "L-U05-015": {
  "word": "didn't",
  "cases": [
   {
    "expected": "I didn't call",
    "meaning": "Я не позвонил",
    "wrong": "I called",
    "wrongMeaning": "Я позвонил",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     }
    ],
    "grammar": [
     "G56.neg"
    ],
    "scene": "Отрицание прошедшего действия: передай указанный факт",
    "recognitionScene": "Отрицание прошедшего действия",
    "accepted": [],
    "alternatives": [
     "I did not call"
    ],
    "extraDistractors": [
     "Мы не заплатили",
     "Вы не ждали"
    ]
   },
   {
    "expected": "We didn't pay",
    "meaning": "Мы не заплатили",
    "wrong": "We paid",
    "wrongMeaning": "Мы заплатили",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K02-029",
      "form": "pay"
     }
    ],
    "grammar": [
     "G56.neg"
    ],
    "scene": "Отрицание прошедшего действия: передай указанный факт",
    "recognitionScene": "Отрицание прошедшего действия",
    "accepted": [],
    "alternatives": [
     "We did not pay"
    ],
    "extraDistractors": [
     "Я не позвонил",
     "Вы не ждали"
    ]
   },
   {
    "expected": "You didn't wait",
    "meaning": "Вы не ждали",
    "wrong": "You waited",
    "wrongMeaning": "Вы ждали",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-021",
      "form": "wait"
     }
    ],
    "grammar": [
     "G56.neg"
    ],
    "scene": "Отрицание прошедшего действия: передай указанный факт",
    "recognitionScene": "Отрицание прошедшего действия",
    "accepted": [],
    "alternatives": [
     "You did not wait"
    ],
    "extraDistractors": [
     "Я не позвонил",
     "Мы не заплатили"
    ]
   }
  ]
 },
 "L-U05-016": {
  "word": "I've",
  "cases": [
   {
    "expected": "I've bought a ticket",
    "meaning": "Я купил билет",
    "wrong": "I've bought a bag",
    "wrongMeaning": "Я купил сумку",
    "lexical": [
     {
      "id": "L-K02-028",
      "form": "bought"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G76.have",
     "G07.a"
    ],
    "scene": "Сокращённое вспомогательное have: передай указанный факт",
    "recognitionScene": "Сокращённое вспомогательное have",
    "accepted": [],
    "alternatives": [
     "i have bought a ticket"
    ],
    "extraDistractors": [
     "Я забронировал номер",
     "Я потерял ключ"
    ]
   },
   {
    "expected": "I've booked a room",
    "meaning": "Я забронировал номер",
    "wrong": "I've booked a ticket",
    "wrongMeaning": "Я забронировал билет",
    "lexical": [
     {
      "id": "L-E01-001",
      "form": "booked"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G76.have",
     "G07.a"
    ],
    "scene": "Сокращённое вспомогательное have: передай указанный факт",
    "recognitionScene": "Сокращённое вспомогательное have",
    "accepted": [],
    "alternatives": [
     "i have booked a room"
    ],
    "extraDistractors": [
     "Я купил билет",
     "Я потерял ключ"
    ]
   },
   {
    "expected": "I've lost a key",
    "meaning": "Я потерял ключ",
    "wrong": "I've lost a phone",
    "wrongMeaning": "Я потерял телефон",
    "lexical": [
     {
      "id": "L-K02-027",
      "form": "lost"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P04-004",
      "form": "key"
     }
    ],
    "grammar": [
     "G76.have",
     "G07.a"
    ],
    "scene": "Сокращённое вспомогательное have: передай указанный факт",
    "recognitionScene": "Сокращённое вспомогательное have",
    "accepted": [],
    "alternatives": [
     "i have lost a key"
    ],
    "extraDistractors": [
     "Я купил билет",
     "Я забронировал номер"
    ]
   }
  ]
 },
 "L-U05-017": {
  "word": "haven't",
  "cases": [
   {
    "expected": "I haven't paid",
    "meaning": "Я не заплатил",
    "wrong": "I have paid",
    "wrongMeaning": "Я заплатил",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-029",
      "form": "paid"
     }
    ],
    "grammar": [
     "G77.neg"
    ],
    "scene": "Отрицание результата: передай указанный факт",
    "recognitionScene": "Отрицание результата",
    "accepted": [],
    "alternatives": [
     "I have not paid"
    ],
    "extraDistractors": [
     "Мы не забронировали номер",
     "Вы не проверили адрес"
    ]
   },
   {
    "expected": "We haven't booked a room",
    "meaning": "Мы не забронировали номер",
    "wrong": "We have booked a room",
    "wrongMeaning": "Мы забронировали номер",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-E01-001",
      "form": "booked"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G77.neg",
     "G07.a"
    ],
    "scene": "Отрицание результата: передай указанный факт",
    "recognitionScene": "Отрицание результата",
    "accepted": [],
    "alternatives": [
     "We have not booked a room"
    ],
    "extraDistractors": [
     "Я не заплатил",
     "Вы не проверили адрес"
    ]
   },
   {
    "expected": "You haven't checked the address",
    "meaning": "Вы не проверили адрес",
    "wrong": "You have checked the address",
    "wrongMeaning": "Вы проверили адрес",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-E01-005",
      "form": "checked"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-002",
      "form": "address"
     }
    ],
    "grammar": [
     "G77.neg",
     "G18.the"
    ],
    "scene": "Отрицание результата: передай указанный факт",
    "recognitionScene": "Отрицание результата",
    "accepted": [],
    "alternatives": [
     "You have not checked the address"
    ],
    "extraDistractors": [
     "Я не заплатил",
     "Мы не забронировали номер"
    ]
   }
  ]
 },
 "L-U05-018": {
  "word": "hasn't",
  "cases": [
   {
    "expected": "He hasn't paid",
    "meaning": "Он не заплатил",
    "wrong": "He has paid",
    "wrongMeaning": "Он заплатил",
    "lexical": [
     {
      "id": "L-A01-001",
      "form": "he"
     },
     {
      "id": "L-K02-029",
      "form": "paid"
     }
    ],
    "grammar": [
     "G77.hasneg"
    ],
    "scene": "Отрицание результата другого человека: передай указанный факт",
    "recognitionScene": "Отрицание результата другого человека",
    "accepted": [],
    "alternatives": [
     "He has not paid"
    ],
    "extraDistractors": [
     "Она не купила билет",
     "Он не позвонил"
    ]
   },
   {
    "expected": "She hasn't bought a ticket",
    "meaning": "Она не купила билет",
    "wrong": "She has bought a ticket",
    "wrongMeaning": "Она купила билет",
    "lexical": [
     {
      "id": "L-A01-002",
      "form": "she"
     },
     {
      "id": "L-K02-028",
      "form": "bought"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G77.hasneg",
     "G07.a"
    ],
    "scene": "Отрицание результата другого человека: передай указанный факт",
    "recognitionScene": "Отрицание результата другого человека",
    "accepted": [],
    "alternatives": [
     "She has not bought a ticket"
    ],
    "extraDistractors": [
     "Он не заплатил",
     "Он не позвонил"
    ]
   },
   {
    "expected": "He hasn't called",
    "meaning": "Он не позвонил",
    "wrong": "He has called",
    "wrongMeaning": "Он позвонил",
    "lexical": [
     {
      "id": "L-A01-001",
      "form": "he"
     },
     {
      "id": "L-K02-031",
      "form": "called"
     }
    ],
    "grammar": [
     "G77.hasneg"
    ],
    "scene": "Отрицание результата другого человека: передай указанный факт",
    "recognitionScene": "Отрицание результата другого человека",
    "accepted": [],
    "alternatives": [
     "He has not called"
    ],
    "extraDistractors": [
     "Он не заплатил",
     "Она не купила билет"
    ]
   }
  ]
 },
 "L-U05-019": {
  "word": "I'll",
  "cases": [
   {
    "expected": "I'll call",
    "meaning": "Я позвоню",
    "wrong": "I'll wait",
    "wrongMeaning": "Я подожду",
    "lexical": [
     {
      "id": "L-K02-031",
      "form": "call"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Обещание и решение: передай указанный факт",
    "recognitionScene": "Обещание и решение",
    "accepted": [],
    "alternatives": [
     "i will call"
    ],
    "extraDistractors": [
     "Я заплачу",
     "Я помогу"
    ]
   },
   {
    "expected": "I'll pay",
    "meaning": "Я заплачу",
    "wrong": "I'll leave",
    "wrongMeaning": "Я уйду",
    "lexical": [
     {
      "id": "L-K02-029",
      "form": "pay"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Обещание и решение: передай указанный факт",
    "recognitionScene": "Обещание и решение",
    "accepted": [],
    "alternatives": [
     "i will pay"
    ],
    "extraDistractors": [
     "Я позвоню",
     "Я помогу"
    ]
   },
   {
    "expected": "I'll help",
    "meaning": "Я помогу",
    "wrong": "I'll stay",
    "wrongMeaning": "Я останусь",
    "lexical": [
     {
      "id": "L-K02-020",
      "form": "help"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Обещание и решение: передай указанный факт",
    "recognitionScene": "Обещание и решение",
    "accepted": [],
    "alternatives": [
     "i will help"
    ],
    "extraDistractors": [
     "Я позвоню",
     "Я заплачу"
    ]
   }
  ]
 },
 "L-U05-020": {
  "word": "won't",
  "cases": [
   {
    "expected": "I won't call",
    "meaning": "Я не позвоню",
    "wrong": "I will call",
    "wrongMeaning": "Я позвоню",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     }
    ],
    "grammar": [
     "G60.wont"
    ],
    "scene": "Отказ от будущего действия: передай указанный факт",
    "recognitionScene": "Отказ от будущего действия",
    "accepted": [],
    "alternatives": [
     "I will not call"
    ],
    "extraDistractors": [
     "Мы не уйдём",
     "Вы не будете ждать"
    ]
   },
   {
    "expected": "We won't leave",
    "meaning": "Мы не уйдём",
    "wrong": "We will leave",
    "wrongMeaning": "Мы уйдём",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K09-021",
      "form": "leave"
     }
    ],
    "grammar": [
     "G60.wont"
    ],
    "scene": "Отказ от будущего действия: передай указанный факт",
    "recognitionScene": "Отказ от будущего действия",
    "accepted": [],
    "alternatives": [
     "We will not leave"
    ],
    "extraDistractors": [
     "Я не позвоню",
     "Вы не будете ждать"
    ]
   },
   {
    "expected": "You won't wait",
    "meaning": "Вы не будете ждать",
    "wrong": "You will wait",
    "wrongMeaning": "Вы будете ждать",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-021",
      "form": "wait"
     }
    ],
    "grammar": [
     "G60.wont"
    ],
    "scene": "Отказ от будущего действия: передай указанный факт",
    "recognitionScene": "Отказ от будущего действия",
    "accepted": [],
    "alternatives": [
     "You will not wait"
    ],
    "extraDistractors": [
     "Я не позвоню",
     "Мы не уйдём"
    ]
   }
  ]
 },
 "L-U05-021": {
  "word": "mustn't",
  "cases": [
   {
    "expected": "You mustn't smoke",
    "meaning": "Вам нельзя курить",
    "wrong": "You must smoke",
    "wrongMeaning": "Вы обязаны курить",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-E06-004",
      "form": "smoke"
     }
    ],
    "grammar": [
     "G63.mustnt",
     "G22.base"
    ],
    "scene": "Запрет: передай указанный факт",
    "recognitionScene": "Запрет",
    "accepted": [],
    "alternatives": [
     "You must not smoke"
    ],
    "extraDistractors": [
     "Вам нельзя входить",
     "Вам нельзя открывать дверь"
    ]
   },
   {
    "expected": "You mustn't enter",
    "meaning": "Вам нельзя входить",
    "wrong": "You must enter",
    "wrongMeaning": "Вы обязаны войти",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U01-007",
      "form": "enter"
     }
    ],
    "grammar": [
     "G63.mustnt",
     "G22.base"
    ],
    "scene": "Запрет: передай указанный факт",
    "recognitionScene": "Запрет",
    "accepted": [],
    "alternatives": [
     "You must not enter"
    ],
    "extraDistractors": [
     "Вам нельзя курить",
     "Вам нельзя открывать дверь"
    ]
   },
   {
    "expected": "You mustn't open the door",
    "meaning": "Вам нельзя открывать дверь",
    "wrong": "You must open the door",
    "wrongMeaning": "Вы обязаны открыть дверь",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-024",
      "form": "open"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-006",
      "form": "door"
     }
    ],
    "grammar": [
     "G63.mustnt",
     "G22.base",
     "G18.the"
    ],
    "scene": "Запрет: передай указанный факт",
    "recognitionScene": "Запрет",
    "accepted": [],
    "alternatives": [
     "You must not open the door"
    ],
    "extraDistractors": [
     "Вам нельзя курить",
     "Вам нельзя входить"
    ]
   }
  ]
 },
 "L-U05-022": {
  "word": "shouldn't",
  "cases": [
   {
    "expected": "You shouldn't drive",
    "meaning": "Вам не следует водить машину",
    "wrong": "You should drive",
    "wrongMeaning": "Вам следует водить машину",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-012",
      "form": "drive"
     }
    ],
    "grammar": [
     "G64.shouldnt",
     "G22.base"
    ],
    "scene": "Отрицательный совет: передай указанный факт",
    "recognitionScene": "Отрицательный совет",
    "accepted": [],
    "alternatives": [
     "You should not drive"
    ],
    "extraDistractors": [
     "Вам не следует курить",
     "Вам не следует ждать"
    ]
   },
   {
    "expected": "You shouldn't smoke",
    "meaning": "Вам не следует курить",
    "wrong": "You should smoke",
    "wrongMeaning": "Вам следует курить",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-E06-004",
      "form": "smoke"
     }
    ],
    "grammar": [
     "G64.shouldnt",
     "G22.base"
    ],
    "scene": "Отрицательный совет: передай указанный факт",
    "recognitionScene": "Отрицательный совет",
    "accepted": [],
    "alternatives": [
     "You should not smoke"
    ],
    "extraDistractors": [
     "Вам не следует водить машину",
     "Вам не следует ждать"
    ]
   },
   {
    "expected": "You shouldn't wait",
    "meaning": "Вам не следует ждать",
    "wrong": "You should wait",
    "wrongMeaning": "Вам следует ждать",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-021",
      "form": "wait"
     }
    ],
    "grammar": [
     "G64.shouldnt",
     "G22.base"
    ],
    "scene": "Отрицательный совет: передай указанный факт",
    "recognitionScene": "Отрицательный совет",
    "accepted": [],
    "alternatives": [
     "You should not wait"
    ],
    "extraDistractors": [
     "Вам не следует водить машину",
     "Вам не следует курить"
    ]
   }
  ]
 },
 "L-U05-023": {
  "word": "I'd",
  "cases": [
   {
    "expected": "I'd buy the ticket if I had money",
    "meaning": "Я купил бы билет если бы у меня были деньги",
    "wrong": "I'd buy the bag if I had money",
    "wrongMeaning": "Я купил бы сумку если бы у меня были деньги",
    "lexical": [
     {
      "id": "L-K02-028",
      "form": "buy"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     },
     {
      "id": "L-E09-005",
      "form": "if"
     },
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-P07-002",
      "form": "had"
     },
     {
      "id": "L-T01-011",
      "form": "money"
     }
    ],
    "grammar": [
     "G85.hyp",
     "G18.the"
    ],
    "scene": "Гипотетический результат: передай указанный факт",
    "recognitionScene": "Гипотетический результат",
    "accepted": [],
    "alternatives": [
     "i would buy the ticket if I had money"
    ],
    "extraDistractors": [
     "Я остался бы если бы у меня было время",
     "Я позвонил бы если бы у меня был телефон"
    ]
   },
   {
    "expected": "I'd stay if I had time",
    "meaning": "Я остался бы если бы у меня было время",
    "wrong": "I'd leave if I had time",
    "wrongMeaning": "Я ушёл бы если бы у меня было время",
    "lexical": [
     {
      "id": "L-K09-018",
      "form": "stay"
     },
     {
      "id": "L-E09-005",
      "form": "if"
     },
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-P07-002",
      "form": "had"
     },
     {
      "id": "L-K06-017",
      "form": "time"
     }
    ],
    "grammar": [
     "G85.hyp"
    ],
    "scene": "Гипотетический результат: передай указанный факт",
    "recognitionScene": "Гипотетический результат",
    "accepted": [],
    "alternatives": [
     "i would stay if I had time"
    ],
    "extraDistractors": [
     "Я купил бы билет если бы у меня были деньги",
     "Я позвонил бы если бы у меня был телефон"
    ]
   },
   {
    "expected": "I'd call if I had a phone",
    "meaning": "Я позвонил бы если бы у меня был телефон",
    "wrong": "I'd write if I had a phone",
    "wrongMeaning": "Я написал бы если бы у меня был телефон",
    "lexical": [
     {
      "id": "L-K02-031",
      "form": "call"
     },
     {
      "id": "L-E09-005",
      "form": "if"
     },
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-P07-002",
      "form": "had"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P04-001",
      "form": "phone"
     }
    ],
    "grammar": [
     "G85.hyp",
     "G07.a"
    ],
    "scene": "Гипотетический результат: передай указанный факт",
    "recognitionScene": "Гипотетический результат",
    "accepted": [],
    "alternatives": [
     "i would call if I had a phone"
    ],
    "extraDistractors": [
     "Я купил бы билет если бы у меня были деньги",
     "Я остался бы если бы у меня было время"
    ]
   }
  ]
 },
 "L-U05-024": {
  "word": "have got",
  "cases": [
   {
    "expected": "I have got a ticket",
    "meaning": "У меня есть билет",
    "wrong": "I have got a bag",
    "wrongMeaning": "У меня есть сумка",
    "lexical": [
     {
      "id": "L-U05-016",
      "form": "I have"
     },
     {
      "id": "L-Z01-006",
      "form": "got"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Обладание: передай указанный факт",
    "recognitionScene": "Обладание",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "У вас есть паспорт",
     "У нас есть карта"
    ]
   },
   {
    "expected": "You have got a passport",
    "meaning": "У вас есть паспорт",
    "wrong": "You have got a key",
    "wrongMeaning": "У вас есть ключ",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P04-003",
      "form": "passport"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Обладание: передай указанный факт",
    "recognitionScene": "Обладание",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "У меня есть билет",
     "У нас есть карта"
    ]
   },
   {
    "expected": "We have got a map",
    "meaning": "У нас есть карта",
    "wrong": "We have got a phone",
    "wrongMeaning": "У нас есть телефон",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-T01-004",
      "form": "map"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Обладание: передай указанный факт",
    "recognitionScene": "Обладание",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "У меня есть билет",
     "У вас есть паспорт"
    ]
   }
  ]
 },
 "L-U05-025": {
  "word": "past",
  "cases": [
   {
    "expected": "Five past two",
    "meaning": "Два часа пять минут",
    "wrong": "Five to two",
    "wrongMeaning": "Без пяти два",
    "lexical": [
     {
      "id": "L-P10-006",
      "form": "five"
     },
     {
      "id": "L-P10-003",
      "form": "two"
     }
    ],
    "grammar": [
     "G42.past"
    ],
    "scene": "Минуты после часа: передай указанный факт",
    "recognitionScene": "Минуты после часа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Семь часов десять минут",
     "Девять часов двадцать минут"
    ]
   },
   {
    "expected": "Ten past seven",
    "meaning": "Семь часов десять минут",
    "wrong": "Ten to seven",
    "wrongMeaning": "Без десяти семь",
    "lexical": [
     {
      "id": "L-P10-011",
      "form": "ten"
     },
     {
      "id": "L-P10-008",
      "form": "seven"
     }
    ],
    "grammar": [
     "G42.past"
    ],
    "scene": "Минуты после часа: передай указанный факт",
    "recognitionScene": "Минуты после часа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Два часа пять минут",
     "Девять часов двадцать минут"
    ]
   },
   {
    "expected": "Twenty past nine",
    "meaning": "Девять часов двадцать минут",
    "wrong": "Twenty to nine",
    "wrongMeaning": "Без двадцати девять",
    "lexical": [
     {
      "id": "L-P11-010",
      "form": "twenty"
     },
     {
      "id": "L-P10-010",
      "form": "nine"
     }
    ],
    "grammar": [
     "G42.past"
    ],
    "scene": "Минуты после часа: передай указанный факт",
    "recognitionScene": "Минуты после часа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Два часа пять минут",
     "Семь часов десять минут"
    ]
   }
  ]
 },
 "L-U05-030": {
  "word": "Did you say",
  "cases": [
   {
    "expected": "Did you say seven?",
    "meaning": "Вы сказали семь?",
    "wrong": "Did you say eight?",
    "wrongMeaning": "Вы сказали восемь?",
    "lexical": [
     {
      "id": "L-P10-008",
      "form": "seven"
     }
    ],
    "grammar": [
     "G31.confirm"
    ],
    "scene": "Уточнение услышанного: передай указанный факт",
    "recognitionScene": "Уточнение услышанного",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы сказали вторник?",
     "Вы сказали апрель?"
    ]
   },
   {
    "expected": "Did you say Tuesday?",
    "meaning": "Вы сказали вторник?",
    "wrong": "Did you say Thursday?",
    "wrongMeaning": "Вы сказали четверг?",
    "lexical": [
     {
      "id": "L-C01-002",
      "form": "Tuesday"
     }
    ],
    "grammar": [
     "G31.confirm"
    ],
    "scene": "Уточнение услышанного: передай указанный факт",
    "recognitionScene": "Уточнение услышанного",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы сказали семь?",
     "Вы сказали апрель?"
    ]
   },
   {
    "expected": "Did you say April?",
    "meaning": "Вы сказали апрель?",
    "wrong": "Did you say August?",
    "wrongMeaning": "Вы сказали август?",
    "lexical": [
     {
      "id": "L-C02-004",
      "form": "April"
     }
    ],
    "grammar": [
     "G31.confirm"
    ],
    "scene": "Уточнение услышанного: передай указанный факт",
    "recognitionScene": "Уточнение услышанного",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы сказали семь?",
     "Вы сказали вторник?"
    ]
   }
  ]
 },
 "L-U06-004": {
  "word": "to",
  "cases": [
   {
    "expected": "I need to wait",
    "meaning": "Мне нужно подождать",
    "wrong": "I need to leave",
    "wrongMeaning": "Мне нужно уйти",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     },
     {
      "id": "L-K02-021",
      "form": "wait"
     }
    ],
    "grammar": [
     "G65.need",
     "G65.want"
    ],
    "scene": "Инфинитив после глагола: передай указанный факт",
    "recognitionScene": "Инфинитив после глагола",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы хотите позвонить",
     "Нам нужно заплатить"
    ]
   },
   {
    "expected": "You want to call",
    "meaning": "Вы хотите позвонить",
    "wrong": "You want to write",
    "wrongMeaning": "Вы хотите написать",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-003",
      "form": "want"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     }
    ],
    "grammar": [
     "G65.need",
     "G65.want"
    ],
    "scene": "Инфинитив после глагола: передай указанный факт",
    "recognitionScene": "Инфинитив после глагола",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне нужно подождать",
     "Нам нужно заплатить"
    ]
   },
   {
    "expected": "We need to pay",
    "meaning": "Нам нужно заплатить",
    "wrong": "We need to wait",
    "wrongMeaning": "Нам нужно подождать",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     },
     {
      "id": "L-K02-029",
      "form": "pay"
     }
    ],
    "grammar": [
     "G65.need",
     "G65.want"
    ],
    "scene": "Инфинитив после глагола: передай указанный факт",
    "recognitionScene": "Инфинитив после глагола",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне нужно подождать",
     "Вы хотите позвонить"
    ]
   }
  ]
 },
 "L-U06-021": {
  "word": "how long",
  "cases": [
   {
    "expected": "How long do you work?",
    "meaning": "Как долго вы работаете?",
    "wrong": "How long do you study?",
    "wrongMeaning": "Как долго вы учитесь?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-001",
      "form": "work"
     }
    ],
    "grammar": [
     "G28.howlong",
     "G26.question"
    ],
    "scene": "Длительность: передай указанный факт",
    "recognitionScene": "Длительность",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Как долго вы ждёте?",
     "Как долго вы остаётесь?"
    ]
   },
   {
    "expected": "How long do you wait?",
    "meaning": "Как долго вы ждёте?",
    "wrong": "How long do you sleep?",
    "wrongMeaning": "Как долго вы спите?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-021",
      "form": "wait"
     }
    ],
    "grammar": [
     "G28.howlong",
     "G26.question"
    ],
    "scene": "Длительность: передай указанный факт",
    "recognitionScene": "Длительность",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Как долго вы работаете?",
     "Как долго вы остаётесь?"
    ]
   },
   {
    "expected": "How long do you stay?",
    "meaning": "Как долго вы остаётесь?",
    "wrong": "How long do you travel?",
    "wrongMeaning": "Как долго вы путешествуете?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-018",
      "form": "stay"
     }
    ],
    "grammar": [
     "G28.howlong",
     "G26.question"
    ],
    "scene": "Длительность: передай указанный факт",
    "recognitionScene": "Длительность",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Как долго вы работаете?",
     "Как долго вы ждёте?"
    ]
   }
  ]
 },
 "L-U06-028": {
  "word": "would you like",
  "cases": [
   {
    "expected": "Would you like tea?",
    "meaning": "Хотите чай?",
    "wrong": "Would you like coffee?",
    "wrongMeaning": "Хотите кофе?",
    "lexical": [
     {
      "id": "L-R01-014",
      "form": "tea"
     }
    ],
    "grammar": [
     "G32.offer"
    ],
    "scene": "Предложение: передай указанный факт",
    "recognitionScene": "Предложение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Хотите сэндвич?",
     "Хотите немного воды?"
    ]
   },
   {
    "expected": "Would you like a sandwich?",
    "meaning": "Хотите сэндвич?",
    "wrong": "Would you like a salad?",
    "wrongMeaning": "Хотите салат?",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K05-018",
      "form": "sandwich"
     }
    ],
    "grammar": [
     "G32.offer",
     "G07.a"
    ],
    "scene": "Предложение: передай указанный факт",
    "recognitionScene": "Предложение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Хотите чай?",
     "Хотите немного воды?"
    ]
   },
   {
    "expected": "Would you like some water?",
    "meaning": "Хотите немного воды?",
    "wrong": "Would you like some milk?",
    "wrongMeaning": "Хотите немного молока?",
    "lexical": [
     {
      "id": "L-R02-001",
      "form": "some"
     },
     {
      "id": "L-K05-001",
      "form": "water"
     }
    ],
    "grammar": [
     "G32.offer"
    ],
    "scene": "Предложение: передай указанный факт",
    "recognitionScene": "Предложение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Хотите чай?",
     "Хотите сэндвич?"
    ]
   }
  ]
 },
 "L-U06-030": {
  "word": "it",
  "cases": [
   {
    "expected": "It is seven",
    "meaning": "Сейчас семь часов",
    "wrong": "It is eight",
    "wrongMeaning": "Сейчас восемь часов",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-P10-008",
      "form": "seven"
     }
    ],
    "grammar": [
     "G42.digital"
    ],
    "scene": "Время: передай указанный факт",
    "recognitionScene": "Время",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сейчас полдень",
     "Сейчас девять часов"
    ]
   },
   {
    "expected": "It is noon",
    "meaning": "Сейчас полдень",
    "wrong": "It is midnight",
    "wrongMeaning": "Сейчас полночь",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-U03-028",
      "form": "noon"
     }
    ],
    "grammar": [
     "G42.digital"
    ],
    "scene": "Время: передай указанный факт",
    "recognitionScene": "Время",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сейчас семь часов",
     "Сейчас девять часов"
    ]
   },
   {
    "expected": "It is nine",
    "meaning": "Сейчас девять часов",
    "wrong": "It is ten",
    "wrongMeaning": "Сейчас десять часов",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-P10-010",
      "form": "nine"
     }
    ],
    "grammar": [
     "G42.digital"
    ],
    "scene": "Время: передай указанный факт",
    "recognitionScene": "Время",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сейчас семь часов",
     "Сейчас полдень"
    ]
   }
  ]
 },
 "L-U06-031": {
  "word": "have",
  "cases": [
   {
    "expected": "I have bought a ticket",
    "meaning": "Я купил билет",
    "wrong": "I have bought a bag",
    "wrongMeaning": "Я купил сумку",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-028",
      "form": "bought"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G76.have",
     "G07.a"
    ],
    "scene": "Вспомогательный have: передай указанный факт",
    "recognitionScene": "Вспомогательный have",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы забронировали номер",
     "Мы потеряли ключ"
    ]
   },
   {
    "expected": "You have booked a room",
    "meaning": "Вы забронировали номер",
    "wrong": "You have booked a ticket",
    "wrongMeaning": "Вы забронировали билет",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-E01-001",
      "form": "booked"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G76.have",
     "G07.a"
    ],
    "scene": "Вспомогательный have: передай указанный факт",
    "recognitionScene": "Вспомогательный have",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я купил билет",
     "Мы потеряли ключ"
    ]
   },
   {
    "expected": "We have lost a key",
    "meaning": "Мы потеряли ключ",
    "wrong": "We have lost a phone",
    "wrongMeaning": "Мы потеряли телефон",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K02-027",
      "form": "lost"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-P04-004",
      "form": "key"
     }
    ],
    "grammar": [
     "G76.have",
     "G07.a"
    ],
    "scene": "Вспомогательный have: передай указанный факт",
    "recognitionScene": "Вспомогательный have",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я купил билет",
     "Вы забронировали номер"
    ]
   }
  ]
 },
 "L-T01-006": {
  "word": "pound",
  "cases": [
   {
    "expected": "One pound",
    "meaning": "Один фунт",
    "wrong": "One dollar",
    "wrongMeaning": "Один доллар",
    "lexical": [
     {
      "id": "L-P10-002",
      "form": "one"
     }
    ],
    "grammar": [
     "G41.currency"
    ],
    "scene": "Одна денежная единица: передай указанный факт",
    "recognitionScene": "Одна денежная единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Половина фунта",
     "Фунт"
    ]
   },
   {
    "expected": "Half a pound",
    "meaning": "Половина фунта",
    "wrong": "Half a dollar",
    "wrongMeaning": "Половина доллара",
    "lexical": [
     {
      "id": "L-K11-007",
      "form": "half"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G41.currency",
     "G07.a"
    ],
    "scene": "Одна денежная единица: передай указанный факт",
    "recognitionScene": "Одна денежная единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один фунт",
     "Фунт"
    ]
   },
   {
    "expected": "A pound",
    "meaning": "Фунт",
    "wrong": "A euro",
    "wrongMeaning": "Евро",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G41.currency",
     "G07.a"
    ],
    "scene": "Одна денежная единица: передай указанный факт",
    "recognitionScene": "Одна денежная единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один фунт",
     "Половина фунта"
    ]
   }
  ]
 },
 "L-T01-007": {
  "word": "dollar",
  "cases": [
   {
    "expected": "One dollar",
    "meaning": "Один доллар",
    "wrong": "One pound",
    "wrongMeaning": "Один фунт",
    "lexical": [
     {
      "id": "L-P10-002",
      "form": "one"
     }
    ],
    "grammar": [
     "G41.currency"
    ],
    "scene": "Одна денежная единица: передай указанный факт",
    "recognitionScene": "Одна денежная единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Половина доллара",
     "Доллар"
    ]
   },
   {
    "expected": "Half a dollar",
    "meaning": "Половина доллара",
    "wrong": "Half a pound",
    "wrongMeaning": "Половина фунта",
    "lexical": [
     {
      "id": "L-K11-007",
      "form": "half"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G41.currency",
     "G07.a"
    ],
    "scene": "Одна денежная единица: передай указанный факт",
    "recognitionScene": "Одна денежная единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один доллар",
     "Доллар"
    ]
   },
   {
    "expected": "A dollar",
    "meaning": "Доллар",
    "wrong": "A euro",
    "wrongMeaning": "Евро",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G41.currency",
     "G07.a"
    ],
    "scene": "Одна денежная единица: передай указанный факт",
    "recognitionScene": "Одна денежная единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один доллар",
     "Половина доллара"
    ]
   }
  ]
 },
 "L-T01-008": {
  "word": "euro",
  "cases": [
   {
    "expected": "One euro",
    "meaning": "Один евро",
    "wrong": "One dollar",
    "wrongMeaning": "Один доллар",
    "lexical": [
     {
      "id": "L-P10-002",
      "form": "one"
     }
    ],
    "grammar": [
     "G41.currency"
    ],
    "scene": "Одна денежная единица: передай указанный факт",
    "recognitionScene": "Одна денежная единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Половина евро",
     "Евро"
    ]
   },
   {
    "expected": "Half a euro",
    "meaning": "Половина евро",
    "wrong": "Half a dollar",
    "wrongMeaning": "Половина доллара",
    "lexical": [
     {
      "id": "L-K11-007",
      "form": "half"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G41.currency",
     "G07.a"
    ],
    "scene": "Одна денежная единица: передай указанный факт",
    "recognitionScene": "Одна денежная единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один евро",
     "Евро"
    ]
   },
   {
    "expected": "A euro",
    "meaning": "Евро",
    "wrong": "A pound",
    "wrongMeaning": "Фунт",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G41.currency",
     "G07.a"
    ],
    "scene": "Одна денежная единица: передай указанный факт",
    "recognitionScene": "Одна денежная единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один евро",
     "Половина евро"
    ]
   }
  ]
 },
 "L-T01-009": {
  "word": "cent",
  "cases": [
   {
    "expected": "One cent",
    "meaning": "Один цент",
    "wrong": "One penny",
    "wrongMeaning": "Один пенни",
    "lexical": [
     {
      "id": "L-P10-002",
      "form": "one"
     }
    ],
    "grammar": [
     "G41.currency"
    ],
    "scene": "Мелкая денежная единица: передай указанный факт",
    "recognitionScene": "Мелкая денежная единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Половина цента",
     "Цент"
    ]
   },
   {
    "expected": "Half a cent",
    "meaning": "Половина цента",
    "wrong": "Half a penny",
    "wrongMeaning": "Половина пенни",
    "lexical": [
     {
      "id": "L-K11-007",
      "form": "half"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G41.currency",
     "G07.a"
    ],
    "scene": "Мелкая денежная единица: передай указанный факт",
    "recognitionScene": "Мелкая денежная единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один цент",
     "Цент"
    ]
   },
   {
    "expected": "A cent",
    "meaning": "Цент",
    "wrong": "A dollar",
    "wrongMeaning": "Доллар",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G41.currency",
     "G07.a"
    ],
    "scene": "Мелкая денежная единица: передай указанный факт",
    "recognitionScene": "Мелкая денежная единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один цент",
     "Половина цента"
    ]
   }
  ]
 },
 "L-T01-010": {
  "word": "penny",
  "cases": [
   {
    "expected": "One penny",
    "meaning": "Один пенни",
    "wrong": "One cent",
    "wrongMeaning": "Один цент",
    "lexical": [
     {
      "id": "L-P10-002",
      "form": "one"
     }
    ],
    "grammar": [
     "G41.currency"
    ],
    "scene": "Мелкая британская единица: передай указанный факт",
    "recognitionScene": "Мелкая британская единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Половина пенни",
     "Пенни"
    ]
   },
   {
    "expected": "Half a penny",
    "meaning": "Половина пенни",
    "wrong": "Half a cent",
    "wrongMeaning": "Половина цента",
    "lexical": [
     {
      "id": "L-K11-007",
      "form": "half"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G41.currency",
     "G07.a"
    ],
    "scene": "Мелкая британская единица: передай указанный факт",
    "recognitionScene": "Мелкая британская единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один пенни",
     "Пенни"
    ]
   },
   {
    "expected": "A penny",
    "meaning": "Пенни",
    "wrong": "A pound",
    "wrongMeaning": "Фунт",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G41.currency",
     "G07.a"
    ],
    "scene": "Мелкая британская единица: передай указанный факт",
    "recognitionScene": "Мелкая британская единица",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один пенни",
     "Половина пенни"
    ]
   }
  ]
 },
 "L-T01-013": {
  "word": "stop",
  "cases": [
   {
    "expected": "Stop at the crossing",
    "meaning": "Остановись у перехода",
    "wrong": "Wait at the crossing",
    "wrongMeaning": "Подожди у перехода",
    "lexical": [
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-D01-001",
      "form": "crossing"
     }
    ],
    "grammar": [
     "G34.positive",
     "G18.the",
     "G15.at"
    ],
    "scene": "Остановка: передай указанный факт",
    "recognitionScene": "Остановка",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Остановись у светофора",
     "Остановись у вокзала"
    ]
   },
   {
    "expected": "Stop at the traffic light",
    "meaning": "Остановись у светофора",
    "wrong": "Wait at the traffic light",
    "wrongMeaning": "Подожди у светофора",
    "lexical": [
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-D01-002",
      "form": "traffic light"
     }
    ],
    "grammar": [
     "G34.positive",
     "G18.the",
     "G15.at"
    ],
    "scene": "Остановка: передай указанный факт",
    "recognitionScene": "Остановка",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Остановись у перехода",
     "Остановись у вокзала"
    ]
   },
   {
    "expected": "Stop at the station",
    "meaning": "Остановись у вокзала",
    "wrong": "Wait at the station",
    "wrongMeaning": "Подожди у вокзала",
    "lexical": [
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-001",
      "form": "station"
     }
    ],
    "grammar": [
     "G34.positive",
     "G18.the",
     "G15.at"
    ],
    "scene": "Остановка: передай указанный факт",
    "recognitionScene": "Остановка",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Остановись у перехода",
     "Остановись у светофора"
    ]
   }
  ]
 },
 "L-M01-002": {
  "word": "toothache",
  "cases": [
   {
    "expected": "I have toothache",
    "meaning": "У меня зубная боль",
    "wrong": "I have a headache",
    "wrongMeaning": "У меня головная боль",
    "lexical": [
     {
      "id": "L-U05-016",
      "form": "I have"
     }
    ],
    "grammar": [
     "G08.have"
    ],
    "scene": "Жалоба вымышленного героя: передай указанный факт",
    "recognitionScene": "Жалоба вымышленного героя",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "У вас зубная боль",
     "У нас зубная боль"
    ]
   },
   {
    "expected": "You have toothache",
    "meaning": "У вас зубная боль",
    "wrong": "You have back pain",
    "wrongMeaning": "У вас боль в спине",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-002",
      "form": "have"
     }
    ],
    "grammar": [
     "G08.have"
    ],
    "scene": "Жалоба вымышленного героя: передай указанный факт",
    "recognitionScene": "Жалоба вымышленного героя",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "У меня зубная боль",
     "У нас зубная боль"
    ]
   },
   {
    "expected": "We have toothache",
    "meaning": "У нас зубная боль",
    "wrong": "We have a sore throat",
    "wrongMeaning": "У нас болит горло",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-P07-002",
      "form": "have"
     }
    ],
    "grammar": [
     "G08.have"
    ],
    "scene": "Жалоба вымышленного героя: передай указанный факт",
    "recognitionScene": "Жалоба вымышленного героя",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "У меня зубная боль",
     "У вас зубная боль"
    ]
   }
  ]
 },
 "L-M01-008": {
  "word": "sore throat",
  "cases": [
   {
    "expected": "I have a sore throat",
    "meaning": "У меня болит горло",
    "wrong": "I have a headache",
    "wrongMeaning": "У меня болит голова",
    "lexical": [
     {
      "id": "L-U05-016",
      "form": "I have"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G08.have",
     "G07.a"
    ],
    "scene": "Жалоба вымышленного героя: передай указанный факт",
    "recognitionScene": "Жалоба вымышленного героя",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "У вас болит горло",
     "У нас болит горло"
    ]
   },
   {
    "expected": "You have a sore throat",
    "meaning": "У вас болит горло",
    "wrong": "You have a cough",
    "wrongMeaning": "У вас кашель",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-002",
      "form": "have"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G08.have",
     "G07.a"
    ],
    "scene": "Жалоба вымышленного героя: передай указанный факт",
    "recognitionScene": "Жалоба вымышленного героя",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "У меня болит горло",
     "У нас болит горло"
    ]
   },
   {
    "expected": "We have a sore throat",
    "meaning": "У нас болит горло",
    "wrong": "We have a cold",
    "wrongMeaning": "У нас простуда",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-P07-002",
      "form": "have"
     },
     {
      "id": "L-A02-005",
      "form": "a"
     }
    ],
    "grammar": [
     "G08.have",
     "G07.a"
    ],
    "scene": "Жалоба вымышленного героя: передай указанный факт",
    "recognitionScene": "Жалоба вымышленного героя",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "У меня болит горло",
     "У вас болит горло"
    ]
   }
  ]
 },

 "L-K02-002": {
  "word": "go",
  "cases": [
   {
    "expected": "I go to the bank",
    "meaning": "Я иду в банк",
    "wrong": "I go to the park",
    "wrongMeaning": "Я иду в парк",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-011",
      "form": "bank"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Поездка: передай факт карточки",
    "recognitionScene": "Поездка",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы идёте в библиотеку",
     "Мы идём в аптеку"
    ]
   },
   {
    "expected": "You go to the library",
    "meaning": "Вы идёте в библиотеку",
    "wrong": "You go to the museum",
    "wrongMeaning": "Вы идёте в музей",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-016",
      "form": "library"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Поездка: передай факт карточки",
    "recognitionScene": "Поездка",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я иду в банк",
     "Мы идём в аптеку"
    ]
   },
   {
    "expected": "We go to the pharmacy",
    "meaning": "Мы идём в аптеку",
    "wrong": "We go to the hotel",
    "wrongMeaning": "Мы идём в гостиницу",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-012",
      "form": "pharmacy"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Поездка: передай факт карточки",
    "recognitionScene": "Поездка",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я иду в банк",
     "Вы идёте в библиотеку"
    ]
   }
  ]
 },
 "L-K02-003": {
  "word": "come",
  "cases": [
   {
    "expected": "I come to the office",
    "meaning": "Я прихожу в офис к собеседнику",
    "wrong": "I leave the office",
    "wrongMeaning": "Я ухожу из офиса",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K09-003",
      "form": "office"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Встреча в городе: передай факт карточки",
    "recognitionScene": "Встреча в городе",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы приходите ко мне в квартиру",
     "Мы приезжаем в гостиницу к собеседнику"
    ]
   },
   {
    "expected": "You come to my flat",
    "meaning": "Вы приходите ко мне в квартиру",
    "wrong": "You leave my flat",
    "wrongMeaning": "Вы уходите из моей квартиры",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-P06-003",
      "form": "my"
     },
     {
      "id": "L-K12-037",
      "form": "flat"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G02.my"
    ],
    "scene": "Встреча в городе: передай факт карточки",
    "recognitionScene": "Встреча в городе",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я прихожу в офис к собеседнику",
     "Мы приезжаем в гостиницу к собеседнику"
    ]
   },
   {
    "expected": "We come to the hotel",
    "meaning": "Мы приезжаем в гостиницу к собеседнику",
    "wrong": "We leave the hotel",
    "wrongMeaning": "Мы уезжаем из гостиницы",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Встреча в городе: передай факт карточки",
    "recognitionScene": "Встреча в городе",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я прихожу в офис к собеседнику",
     "Вы приходите ко мне в квартиру"
    ]
   }
  ]
 },
 "L-K02-006": {
  "word": "give",
  "cases": [
   {
    "expected": "I give him the map",
    "meaning": "Я даю ему карту",
    "wrong": "I show him the map",
    "wrongMeaning": "Я показываю ему карту",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A07-003",
      "form": "him"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-T01-004",
      "form": "map"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.base",
     "G18.the"
    ],
    "scene": "Передача вещей: передай факт карточки",
    "recognitionScene": "Передача вещей",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы даёте мне ключ",
     "Мы даём ей билет"
    ]
   },
   {
    "expected": "You give me the key",
    "meaning": "Вы даёте мне ключ",
    "wrong": "You show me the key",
    "wrongMeaning": "Вы показываете мне ключ",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A07-001",
      "form": "me"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-004",
      "form": "key"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.base",
     "G18.the"
    ],
    "scene": "Передача вещей: передай факт карточки",
    "recognitionScene": "Передача вещей",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я даю ему карту",
     "Мы даём ей билет"
    ]
   },
   {
    "expected": "We give her the ticket",
    "meaning": "Мы даём ей билет",
    "wrong": "We show her the ticket",
    "wrongMeaning": "Мы показываем ей билет",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A07-004",
      "form": "her"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Передача вещей: передай факт карточки",
    "recognitionScene": "Передача вещей",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я даю ему карту",
     "Вы даёте мне ключ"
    ]
   }
  ]
 },
 "L-K02-012": {
  "word": "look",
  "cases": [
   {
    "expected": "I look at the sign",
    "meaning": "Я смотрю на указатель",
    "wrong": "I read the sign",
    "wrongMeaning": "Я читаю указатель",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-007",
      "form": "sign"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.at"
    ],
    "scene": "Осмотр предметов: передай факт карточки",
    "recognitionScene": "Осмотр предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы смотрите на картину",
     "Мы смотрим на меню"
    ]
   },
   {
    "expected": "You look at the picture",
    "meaning": "Вы смотрите на картину",
    "wrong": "You buy the picture",
    "wrongMeaning": "Вы покупаете картину",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K12-040",
      "form": "picture"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.at"
    ],
    "scene": "Осмотр предметов: передай факт карточки",
    "recognitionScene": "Осмотр предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я смотрю на указатель",
     "Мы смотрим на меню"
    ]
   },
   {
    "expected": "We look at the menu",
    "meaning": "Мы смотрим на меню",
    "wrong": "We change the menu",
    "wrongMeaning": "Мы меняем меню",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-022",
      "form": "menu"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G15.at"
    ],
    "scene": "Осмотр предметов: передай факт карточки",
    "recognitionScene": "Осмотр предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я смотрю на указатель",
     "Вы смотрите на картину"
    ]
   }
  ]
 },
 "L-K02-014": {
  "word": "hear",
  "cases": [
   {
    "expected": "I hear the train",
    "meaning": "Я слышу поезд",
    "wrong": "I see the train",
    "wrongMeaning": "Я вижу поезд",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-003",
      "form": "train"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Звуки в городе: передай факт карточки",
    "recognitionScene": "Звуки в городе",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы слышите телефон",
     "Мы слышим музыку"
    ]
   },
   {
    "expected": "You hear the phone",
    "meaning": "Вы слышите телефон",
    "wrong": "You see the phone",
    "wrongMeaning": "Вы видите телефон",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-001",
      "form": "phone"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Звуки в городе: передай факт карточки",
    "recognitionScene": "Звуки в городе",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я слышу поезд",
     "Мы слышим музыку"
    ]
   },
   {
    "expected": "We hear the music",
    "meaning": "Мы слышим музыку",
    "wrong": "We hear the noise",
    "wrongMeaning": "Мы слышим шум",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-001",
      "form": "music"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Звуки в городе: передай факт карточки",
    "recognitionScene": "Звуки в городе",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я слышу поезд",
     "Вы слышите телефон"
    ]
   }
  ]
 },
 "L-K02-015": {
  "word": "say",
  "cases": [
   {
    "expected": "I say hello",
    "meaning": "Я произношу приветствие",
    "wrong": "I say goodbye",
    "wrongMeaning": "Я прощаюсь",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-P08-001",
      "form": "hello"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Реплики собеседников: передай факт карточки",
    "recognitionScene": "Реплики собеседников",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы говорите да",
     "Мы говорим спасибо"
    ]
   },
   {
    "expected": "You say yes",
    "meaning": "Вы говорите да",
    "wrong": "You say no",
    "wrongMeaning": "Вы говорите нет",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P08-005",
      "form": "yes"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Реплики собеседников: передай факт карточки",
    "recognitionScene": "Реплики собеседников",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я произношу приветствие",
     "Мы говорим спасибо"
    ]
   },
   {
    "expected": "We say thank you",
    "meaning": "Мы говорим спасибо",
    "wrong": "We say sorry",
    "wrongMeaning": "Мы извиняемся",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-P08-004",
      "form": "thank you"
     }
    ],
    "grammar": [
     "G22.plural"
    ],
    "scene": "Реплики собеседников: передай факт карточки",
    "recognitionScene": "Реплики собеседников",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я произношу приветствие",
     "Вы говорите да"
    ]
   }
  ]
 },
 "L-K02-016": {
  "word": "tell",
  "cases": [
   {
    "expected": "I tell him the address",
    "meaning": "Я сообщаю ему адрес",
    "wrong": "I show him the address",
    "wrongMeaning": "Я показываю ему адрес",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A07-003",
      "form": "him"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-002",
      "form": "address"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.base",
     "G18.the"
    ],
    "scene": "Передача информации: передай факт карточки",
    "recognitionScene": "Передача информации",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы сообщаете мне цену",
     "Мы сообщаем ей время"
    ]
   },
   {
    "expected": "You tell me the price",
    "meaning": "Вы сообщаете мне цену",
    "wrong": "You ask me the price",
    "wrongMeaning": "Вы спрашиваете у меня цену",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A07-001",
      "form": "me"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-018",
      "form": "price"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.base",
     "G18.the"
    ],
    "scene": "Передача информации: передай факт карточки",
    "recognitionScene": "Передача информации",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я сообщаю ему адрес",
     "Мы сообщаем ей время"
    ]
   },
   {
    "expected": "We tell her the time",
    "meaning": "Мы сообщаем ей время",
    "wrong": "We ask her the time",
    "wrongMeaning": "Мы спрашиваем у неё время",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A07-004",
      "form": "her"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-017",
      "form": "time"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Передача информации: передай факт карточки",
    "recognitionScene": "Передача информации",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я сообщаю ему адрес",
     "Вы сообщаете мне цену"
    ]
   }
  ]
 },
 "L-K02-020": {
  "word": "help",
  "cases": [
   {
    "expected": "I help him",
    "meaning": "Я помогаю ему",
    "wrong": "I call him",
    "wrongMeaning": "Я звоню ему",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A07-003",
      "form": "him"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.base"
    ],
    "scene": "Помощь людям: передай факт карточки",
    "recognitionScene": "Помощь людям",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы помогаете мне",
     "Мы помогаем ей"
    ]
   },
   {
    "expected": "You help me",
    "meaning": "Вы помогаете мне",
    "wrong": "You call me",
    "wrongMeaning": "Вы звоните мне",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A07-001",
      "form": "me"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.base"
    ],
    "scene": "Помощь людям: передай факт карточки",
    "recognitionScene": "Помощь людям",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я помогаю ему",
     "Мы помогаем ей"
    ]
   },
   {
    "expected": "We help her",
    "meaning": "Мы помогаем ей",
    "wrong": "We call her",
    "wrongMeaning": "Мы звоним ей",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A07-004",
      "form": "her"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.plural"
    ],
    "scene": "Помощь людям: передай факт карточки",
    "recognitionScene": "Помощь людям",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я помогаю ему",
     "Вы помогаете мне"
    ]
   }
  ]
 },
 "L-K02-026": {
  "word": "find",
  "cases": [
   {
    "expected": "I find the wallet",
    "meaning": "Я нахожу кошелёк",
    "wrong": "I lose the wallet",
    "wrongMeaning": "Я теряю кошелёк",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P05-002",
      "form": "wallet"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Поиск вещей: передай факт карточки",
    "recognitionScene": "Поиск вещей",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы находите зарядное устройство",
     "Мы находим чек"
    ]
   },
   {
    "expected": "You find the charger",
    "meaning": "Вы находите зарядное устройство",
    "wrong": "You lose the charger",
    "wrongMeaning": "Вы теряете зарядное устройство",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P05-003",
      "form": "charger"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Поиск вещей: передай факт карточки",
    "recognitionScene": "Поиск вещей",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я нахожу кошелёк",
     "Мы находим чек"
    ]
   },
   {
    "expected": "We find the receipt",
    "meaning": "Мы находим чек",
    "wrong": "We lose the receipt",
    "wrongMeaning": "Мы теряем чек",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K08-009",
      "form": "receipt"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Поиск вещей: передай факт карточки",
    "recognitionScene": "Поиск вещей",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я нахожу кошелёк",
     "Вы находите зарядное устройство"
    ]
   }
  ]
 },
 "L-K02-029": {
  "word": "pay",
  "cases": [
   {
    "expected": "I pay for the meal",
    "meaning": "Я плачу за еду",
    "wrong": "I order the meal",
    "wrongMeaning": "Я заказываю еду",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-003",
      "form": "for"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-E03-004",
      "form": "meal"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Оплата услуг: передай факт карточки",
    "recognitionScene": "Оплата услуг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы платите за поездку",
     "Мы платим за номер"
    ]
   },
   {
    "expected": "You pay for the ride",
    "meaning": "Вы платите за поездку",
    "wrong": "You book the ride",
    "wrongMeaning": "Вы бронируете поездку",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-003",
      "form": "for"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-T01-002",
      "form": "ride"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Оплата услуг: передай факт карточки",
    "recognitionScene": "Оплата услуг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я плачу за еду",
     "Мы платим за номер"
    ]
   },
   {
    "expected": "We pay for the room",
    "meaning": "Мы платим за номер",
    "wrong": "We book the room",
    "wrongMeaning": "Мы бронируем номер",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-003",
      "form": "for"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Оплата услуг: передай факт карточки",
    "recognitionScene": "Оплата услуг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я плачу за еду",
     "Вы платите за поездку"
    ]
   }
  ]
 },
 "L-K02-031": {
  "word": "call",
  "cases": [
   {
    "expected": "I call the receptionist",
    "meaning": "Я звоню администратору",
    "wrong": "I help the receptionist",
    "wrongMeaning": "Я помогаю администратору",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-H01-003",
      "form": "receptionist"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Телефонная связь: передай факт карточки",
    "recognitionScene": "Телефонная связь",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы звоните учителю",
     "Мы звоним водителю"
    ]
   },
   {
    "expected": "You call the teacher",
    "meaning": "Вы звоните учителю",
    "wrong": "You meet the teacher",
    "wrongMeaning": "Вы встречаетесь с учителем",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-007",
      "form": "teacher"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Телефонная связь: передай факт карточки",
    "recognitionScene": "Телефонная связь",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я звоню администратору",
     "Мы звоним водителю"
    ]
   },
   {
    "expected": "We call the driver",
    "meaning": "Мы звоним водителю",
    "wrong": "We see the driver",
    "wrongMeaning": "Мы видим водителя",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K09-004",
      "form": "driver"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Телефонная связь: передай факт карточки",
    "recognitionScene": "Телефонная связь",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я звоню администратору",
     "Вы звоните учителю"
    ]
   }
  ]
 },
 "L-K09-001": {
  "word": "work",
  "cases": [
   {
    "expected": "I work in the office",
    "meaning": "Я работаю в офисе",
    "wrong": "I study in the office",
    "wrongMeaning": "Я учусь в офисе",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K09-003",
      "form": "office"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.in"
    ],
    "scene": "Рабочий график: передай факт карточки",
    "recognitionScene": "Рабочий график",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы работаете в магазине",
     "Мы работаем в гостинице"
    ]
   },
   {
    "expected": "You work in the shop",
    "meaning": "Вы работаете в магазине",
    "wrong": "You shop in the shop",
    "wrongMeaning": "Вы делаете покупки в магазине",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-015",
      "form": "shop"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.in"
    ],
    "scene": "Рабочий график: передай факт карточки",
    "recognitionScene": "Рабочий график",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я работаю в офисе",
     "Мы работаем в гостинице"
    ]
   },
   {
    "expected": "We work in the hotel",
    "meaning": "Мы работаем в гостинице",
    "wrong": "We stay in the hotel",
    "wrongMeaning": "Мы останавливаемся в гостинице",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G15.in"
    ],
    "scene": "Рабочий график: передай факт карточки",
    "recognitionScene": "Рабочий график",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я работаю в офисе",
     "Вы работаете в магазине"
    ]
   }
  ]
 },
 "L-K09-006": {
  "word": "study",
  "cases": [
   {
    "expected": "I study English",
    "meaning": "Я изучаю английский",
    "wrong": "I speak English",
    "wrongMeaning": "Я говорю по-английски",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U03-002",
      "form": "English"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Учебный график: передай факт карточки",
    "recognitionScene": "Учебный график",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы изучаете русский",
     "Мы учимся в школе"
    ]
   },
   {
    "expected": "You study Russian",
    "meaning": "Вы изучаете русский",
    "wrong": "You speak Russian",
    "wrongMeaning": "Вы говорите по-русски",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U03-003",
      "form": "Russian"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Учебный график: передай факт карточки",
    "recognitionScene": "Учебный график",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я изучаю английский",
     "Мы учимся в школе"
    ]
   },
   {
    "expected": "We study at the school",
    "meaning": "Мы учимся в школе",
    "wrong": "We work at the school",
    "wrongMeaning": "Мы работаем в школе",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-004",
      "form": "school"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G15.at"
    ],
    "scene": "Учебный график: передай факт карточки",
    "recognitionScene": "Учебный график",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я изучаю английский",
     "Вы изучаете русский"
    ]
   }
  ]
 },
 "L-K09-010": {
  "word": "speak",
  "cases": [
   {
    "expected": "I speak Russian",
    "meaning": "Я говорю по-русски",
    "wrong": "I study Russian",
    "wrongMeaning": "Я изучаю русский",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U03-003",
      "form": "Russian"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Языки и общение: передай факт карточки",
    "recognitionScene": "Языки и общение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы говорите по-английски",
     "Мы говорим с водителем"
    ]
   },
   {
    "expected": "You speak English",
    "meaning": "Вы говорите по-английски",
    "wrong": "You study English",
    "wrongMeaning": "Вы изучаете английский",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U03-002",
      "form": "English"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Языки и общение: передай факт карточки",
    "recognitionScene": "Языки и общение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я говорю по-русски",
     "Мы говорим с водителем"
    ]
   },
   {
    "expected": "We speak to the driver",
    "meaning": "Мы говорим с водителем",
    "wrong": "We listen to the driver",
    "wrongMeaning": "Мы слушаем водителя",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K09-004",
      "form": "driver"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Языки и общение: передай факт карточки",
    "recognitionScene": "Языки и общение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я говорю по-русски",
     "Вы говорите по-английски"
    ]
   }
  ]
 },
 "L-K09-011": {
  "word": "walk",
  "cases": [
   {
    "expected": "I walk to the museum",
    "meaning": "Я иду пешком в музей",
    "wrong": "I drive to the museum",
    "wrongMeaning": "Я еду на машине в музей",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-017",
      "form": "museum"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Маршрут пешком: передай факт карточки",
    "recognitionScene": "Маршрут пешком",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы идёте пешком в банк",
     "Мы идём пешком в библиотеку"
    ]
   },
   {
    "expected": "You walk to the bank",
    "meaning": "Вы идёте пешком в банк",
    "wrong": "You drive to the bank",
    "wrongMeaning": "Вы едете на машине в банк",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-011",
      "form": "bank"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Маршрут пешком: передай факт карточки",
    "recognitionScene": "Маршрут пешком",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я иду пешком в музей",
     "Мы идём пешком в библиотеку"
    ]
   },
   {
    "expected": "We walk to the library",
    "meaning": "Мы идём пешком в библиотеку",
    "wrong": "We drive to the library",
    "wrongMeaning": "Мы едем на машине в библиотеку",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-016",
      "form": "library"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Маршрут пешком: передай факт карточки",
    "recognitionScene": "Маршрут пешком",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я иду пешком в музей",
     "Вы идёте пешком в банк"
    ]
   }
  ]
 },
 "L-K09-012": {
  "word": "drive",
  "cases": [
   {
    "expected": "I drive to the airport",
    "meaning": "Я еду за рулём в аэропорт",
    "wrong": "I walk to the airport",
    "wrongMeaning": "Я иду пешком в аэропорт",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-A04-001",
      "form": "airport"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Поездка за рулём: передай факт карточки",
    "recognitionScene": "Поездка за рулём",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы едете за рулём в парк",
     "Мы едем на машине в гостиницу"
    ]
   },
   {
    "expected": "You drive to the park",
    "meaning": "Вы едете за рулём в парк",
    "wrong": "You walk to the park",
    "wrongMeaning": "Вы идёте пешком в парк",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-018",
      "form": "park"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Поездка за рулём: передай факт карточки",
    "recognitionScene": "Поездка за рулём",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я еду за рулём в аэропорт",
     "Мы едем на машине в гостиницу"
    ]
   },
   {
    "expected": "We drive to the hotel",
    "meaning": "Мы едем на машине в гостиницу",
    "wrong": "We walk to the hotel",
    "wrongMeaning": "Мы идём пешком в гостиницу",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Поездка за рулём: передай факт карточки",
    "recognitionScene": "Поездка за рулём",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я еду за рулём в аэропорт",
     "Вы едете за рулём в парк"
    ]
   }
  ]
 },
 "L-K09-013": {
  "word": "swim",
  "cases": [
   {
    "expected": "I swim in the sea",
    "meaning": "Я плаваю в море",
    "wrong": "I walk by the sea",
    "wrongMeaning": "Я гуляю у моря",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K12-034",
      "form": "sea"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.in"
    ],
    "scene": "Отдых у воды: передай факт карточки",
    "recognitionScene": "Отдых у воды",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы плаваете в реке",
     "Мы плаваем утром"
    ]
   },
   {
    "expected": "You swim in the river",
    "meaning": "Вы плаваете в реке",
    "wrong": "You walk by the river",
    "wrongMeaning": "Вы гуляете у реки",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K12-035",
      "form": "river"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.in"
    ],
    "scene": "Отдых у воды: передай факт карточки",
    "recognitionScene": "Отдых у воды",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я плаваю в море",
     "Мы плаваем утром"
    ]
   },
   {
    "expected": "We swim in the morning",
    "meaning": "Мы плаваем утром",
    "wrong": "We swim in the evening",
    "wrongMeaning": "Мы плаваем вечером",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-C03-005",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-004",
      "form": "morning"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G43.in"
    ],
    "scene": "Отдых у воды: передай факт карточки",
    "recognitionScene": "Отдых у воды",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я плаваю в море",
     "Вы плаваете в реке"
    ]
   }
  ]
 },
 "L-K09-015": {
  "word": "watch",
  "cases": [
   {
    "expected": "I watch TV",
    "meaning": "Я смотрю телевизор",
    "wrong": "I listen to music",
    "wrongMeaning": "Я слушаю музыку",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U03-014",
      "form": "TV"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Досуг: передай факт карточки",
    "recognitionScene": "Досуг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы смотрите фильм",
     "Мы смотрим футбол"
    ]
   },
   {
    "expected": "You watch the film",
    "meaning": "Вы смотрите фильм",
    "wrong": "You make the film",
    "wrongMeaning": "Вы снимаете фильм",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-015",
      "form": "film"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Досуг: передай факт карточки",
    "recognitionScene": "Досуг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я смотрю телевизор",
     "Мы смотрим футбол"
    ]
   },
   {
    "expected": "We watch football",
    "meaning": "Мы смотрим футбол",
    "wrong": "We play football",
    "wrongMeaning": "Мы играем в футбол",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U03-013",
      "form": "football"
     }
    ],
    "grammar": [
     "G22.plural"
    ],
    "scene": "Досуг: передай факт карточки",
    "recognitionScene": "Досуг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я смотрю телевизор",
     "Вы смотрите фильм"
    ]
   }
  ]
 },
 "L-K09-016": {
  "word": "play",
  "cases": [
   {
    "expected": "I play football",
    "meaning": "Я играю в футбол",
    "wrong": "I watch football",
    "wrongMeaning": "Я смотрю футбол",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U03-013",
      "form": "football"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Досуг и спорт: передай факт карточки",
    "recognitionScene": "Досуг и спорт",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы исполняете музыку",
     "Мы играем в парке"
    ]
   },
   {
    "expected": "You play music",
    "meaning": "Вы исполняете музыку",
    "wrong": "You listen to music",
    "wrongMeaning": "Вы слушаете музыку",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U03-001",
      "form": "music"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Досуг и спорт: передай факт карточки",
    "recognitionScene": "Досуг и спорт",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я играю в футбол",
     "Мы играем в парке"
    ]
   },
   {
    "expected": "We play in the park",
    "meaning": "Мы играем в парке",
    "wrong": "We work in the park",
    "wrongMeaning": "Мы работаем в парке",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-018",
      "form": "park"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G15.in"
    ],
    "scene": "Досуг и спорт: передай факт карточки",
    "recognitionScene": "Досуг и спорт",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я играю в футбол",
     "Вы исполняете музыку"
    ]
   }
  ]
 },
 "L-K09-018": {
  "word": "stay",
  "cases": [
   {
    "expected": "I stay in the flat",
    "meaning": "Я останавливаюсь в квартире",
    "wrong": "I leave the flat",
    "wrongMeaning": "Я ухожу из квартиры",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K12-037",
      "form": "flat"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.in"
    ],
    "scene": "Место проживания: передай факт карточки",
    "recognitionScene": "Место проживания",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы останавливаетесь в гостинице",
     "Мы остаёмся дома"
    ]
   },
   {
    "expected": "You stay at the hotel",
    "meaning": "Вы останавливаетесь в гостинице",
    "wrong": "You leave the hotel",
    "wrongMeaning": "Вы покидаете гостиницу",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.at"
    ],
    "scene": "Место проживания: передай факт карточки",
    "recognitionScene": "Место проживания",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я останавливаюсь в квартире",
     "Мы остаёмся дома"
    ]
   },
   {
    "expected": "We stay at home",
    "meaning": "Мы остаёмся дома",
    "wrong": "We go home",
    "wrongMeaning": "Мы идём домой",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-C04-004",
      "form": "home"
     }
    ],
    "grammar": [
     "G22.plural",
     "G15.at"
    ],
    "scene": "Место проживания: передай факт карточки",
    "recognitionScene": "Место проживания",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я останавливаюсь в квартире",
     "Вы останавливаетесь в гостинице"
    ]
   }
  ]
 },
 "L-K09-019": {
  "word": "travel",
  "cases": [
   {
    "expected": "I travel by train",
    "meaning": "Я путешествую на поезде",
    "wrong": "I travel by bus",
    "wrongMeaning": "Я путешествую на автобусе",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U02-001",
      "form": "by"
     },
     {
      "id": "L-K07-003",
      "form": "train"
     }
    ],
    "grammar": [
     "G45.by",
     "G22.base"
    ],
    "scene": "Выбор транспорта: передай факт карточки",
    "recognitionScene": "Выбор транспорта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы путешествуете на машине",
     "Мы путешествуем на такси"
    ]
   },
   {
    "expected": "You travel by car",
    "meaning": "Вы путешествуете на машине",
    "wrong": "You travel by train",
    "wrongMeaning": "Вы путешествуете на поезде",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U02-001",
      "form": "by"
     },
     {
      "id": "L-T01-001",
      "form": "car"
     }
    ],
    "grammar": [
     "G45.by",
     "G22.base"
    ],
    "scene": "Выбор транспорта: передай факт карточки",
    "recognitionScene": "Выбор транспорта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я путешествую на поезде",
     "Мы путешествуем на такси"
    ]
   },
   {
    "expected": "We travel by taxi",
    "meaning": "Мы путешествуем на такси",
    "wrong": "We travel by bus",
    "wrongMeaning": "Мы путешествуем на автобусе",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U02-001",
      "form": "by"
     },
     {
      "id": "L-K07-004",
      "form": "taxi"
     }
    ],
    "grammar": [
     "G45.by",
     "G22.plural"
    ],
    "scene": "Выбор транспорта: передай факт карточки",
    "recognitionScene": "Выбор транспорта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я путешествую на поезде",
     "Вы путешествуете на машине"
    ]
   }
  ]
 },
 "L-K09-020": {
  "word": "arrive",
  "cases": [
   {
    "expected": "I arrive at the airport",
    "meaning": "Я прибываю в аэропорт",
    "wrong": "I leave the airport",
    "wrongMeaning": "Я покидаю аэропорт",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-A04-001",
      "form": "airport"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.at"
    ],
    "scene": "Время прибытия: передай факт карточки",
    "recognitionScene": "Время прибытия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы прибываете в офис",
     "Мы прибываем в гостиницу"
    ]
   },
   {
    "expected": "You arrive at the office",
    "meaning": "Вы прибываете в офис",
    "wrong": "You leave the office",
    "wrongMeaning": "Вы уходите из офиса",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K09-003",
      "form": "office"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.at"
    ],
    "scene": "Время прибытия: передай факт карточки",
    "recognitionScene": "Время прибытия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я прибываю в аэропорт",
     "Мы прибываем в гостиницу"
    ]
   },
   {
    "expected": "We arrive at the hotel",
    "meaning": "Мы прибываем в гостиницу",
    "wrong": "We leave the hotel",
    "wrongMeaning": "Мы покидаем гостиницу",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G15.at"
    ],
    "scene": "Время прибытия: передай факт карточки",
    "recognitionScene": "Время прибытия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я прибываю в аэропорт",
     "Вы прибываете в офис"
    ]
   }
  ]
 },
 "L-K09-022": {
  "word": "sleep",
  "cases": [
   {
    "expected": "I sleep on the train",
    "meaning": "Я сплю в поезде",
    "wrong": "I read on the train",
    "wrongMeaning": "Я читаю в поезде",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A06-002",
      "form": "on"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-003",
      "form": "train"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.on"
    ],
    "scene": "Режим сна: передай факт карточки",
    "recognitionScene": "Режим сна",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы спите в комнате",
     "Мы спим дома"
    ]
   },
   {
    "expected": "You sleep in the room",
    "meaning": "Вы спите в комнате",
    "wrong": "You work in the room",
    "wrongMeaning": "Вы работаете в комнате",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-005",
      "form": "room"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.in"
    ],
    "scene": "Режим сна: передай факт карточки",
    "recognitionScene": "Режим сна",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я сплю в поезде",
     "Мы спим дома"
    ]
   },
   {
    "expected": "We sleep at home",
    "meaning": "Мы спим дома",
    "wrong": "We work at home",
    "wrongMeaning": "Мы работаем дома",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-C04-004",
      "form": "home"
     }
    ],
    "grammar": [
     "G22.plural",
     "G15.at"
    ],
    "scene": "Режим сна: передай факт карточки",
    "recognitionScene": "Режим сна",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я сплю в поезде",
     "Вы спите в комнате"
    ]
   }
  ]
 },
 "L-K09-023": {
  "word": "get up",
  "cases": [
   {
    "expected": "I get up at five",
    "meaning": "Я встаю в пять часов",
    "wrong": "I get up at six",
    "wrongMeaning": "Я встаю в шесть часов",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-C03-003",
      "form": "at"
     },
     {
      "id": "L-P10-006",
      "form": "five"
     }
    ],
    "grammar": [
     "G42.at",
     "G22.base"
    ],
    "scene": "Утренний распорядок: передай факт карточки",
    "recognitionScene": "Утренний распорядок",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы встаёте в восемь часов",
     "Мы встаём в десять часов"
    ]
   },
   {
    "expected": "You get up at eight",
    "meaning": "Вы встаёте в восемь часов",
    "wrong": "You get up at nine",
    "wrongMeaning": "Вы встаёте в девять часов",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-C03-003",
      "form": "at"
     },
     {
      "id": "L-P10-009",
      "form": "eight"
     }
    ],
    "grammar": [
     "G42.at",
     "G22.base"
    ],
    "scene": "Утренний распорядок: передай факт карточки",
    "recognitionScene": "Утренний распорядок",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я встаю в пять часов",
     "Мы встаём в десять часов"
    ]
   },
   {
    "expected": "We get up at ten",
    "meaning": "Мы встаём в десять часов",
    "wrong": "We get up at seven",
    "wrongMeaning": "Мы встаём в семь часов",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-C03-003",
      "form": "at"
     },
     {
      "id": "L-P10-011",
      "form": "ten"
     }
    ],
    "grammar": [
     "G42.at",
     "G22.plural"
    ],
    "scene": "Утренний распорядок: передай факт карточки",
    "recognitionScene": "Утренний распорядок",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я встаю в пять часов",
     "Вы встаёте в восемь часов"
    ]
   }
  ]
 },
 "L-K09-024": {
  "word": "go to bed",
  "cases": [
   {
    "expected": "I go to bed at ten",
    "meaning": "Я ложусь спать в десять часов",
    "wrong": "I get up at ten",
    "wrongMeaning": "Я встаю в десять часов",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-C03-003",
      "form": "at"
     },
     {
      "id": "L-P10-011",
      "form": "ten"
     }
    ],
    "grammar": [
     "G42.at",
     "G22.base"
    ],
    "scene": "Вечерний распорядок: передай факт карточки",
    "recognitionScene": "Вечерний распорядок",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы ложитесь спать в одиннадцать часов",
     "Мы ложимся спать в девять часов"
    ]
   },
   {
    "expected": "You go to bed at eleven",
    "meaning": "Вы ложитесь спать в одиннадцать часов",
    "wrong": "You get up at eleven",
    "wrongMeaning": "Вы встаёте в одиннадцать часов",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-C03-003",
      "form": "at"
     },
     {
      "id": "L-P11-001",
      "form": "eleven"
     }
    ],
    "grammar": [
     "G42.at",
     "G22.base"
    ],
    "scene": "Вечерний распорядок: передай факт карточки",
    "recognitionScene": "Вечерний распорядок",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я ложусь спать в десять часов",
     "Мы ложимся спать в девять часов"
    ]
   },
   {
    "expected": "We go to bed at nine",
    "meaning": "Мы ложимся спать в девять часов",
    "wrong": "We get up at nine",
    "wrongMeaning": "Мы встаём в девять часов",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-C03-003",
      "form": "at"
     },
     {
      "id": "L-P10-010",
      "form": "nine"
     }
    ],
    "grammar": [
     "G42.at",
     "G22.plural"
    ],
    "scene": "Вечерний распорядок: передай факт карточки",
    "recognitionScene": "Вечерний распорядок",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я ложусь спать в десять часов",
     "Вы ложитесь спать в одиннадцать часов"
    ]
   }
  ]
 },
 "L-K13-001": {
  "word": "introduce",
  "cases": [
   {
    "expected": "I introduce him",
    "meaning": "Я представляю его",
    "wrong": "I help him",
    "wrongMeaning": "Я помогаю ему",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A07-003",
      "form": "him"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.base"
    ],
    "scene": "Знакомство людей: передай факт карточки",
    "recognitionScene": "Знакомство людей",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы представляете меня",
     "Мы представляем её"
    ]
   },
   {
    "expected": "You introduce me",
    "meaning": "Вы представляете меня",
    "wrong": "You call me",
    "wrongMeaning": "Вы звоните мне",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A07-001",
      "form": "me"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.base"
    ],
    "scene": "Знакомство людей: передай факт карточки",
    "recognitionScene": "Знакомство людей",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я представляю его",
     "Мы представляем её"
    ]
   },
   {
    "expected": "We introduce her",
    "meaning": "Мы представляем её",
    "wrong": "We help her",
    "wrongMeaning": "Мы помогаем ей",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A07-004",
      "form": "her"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.plural"
    ],
    "scene": "Знакомство людей: передай факт карточки",
    "recognitionScene": "Знакомство людей",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я представляю его",
     "Вы представляете меня"
    ]
   }
  ]
 },
 "L-Z01-008": {
  "word": "do",
  "cases": [
   {
    "expected": "I do my homework",
    "meaning": "Я выполняю домашнее задание",
    "wrong": "I forget my homework",
    "wrongMeaning": "Я забываю домашнее задание",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-P06-003",
      "form": "my"
     },
     {
      "id": "L-U03-016",
      "form": "homework"
     }
    ],
    "grammar": [
     "G22.base",
     "G02.my"
    ],
    "scene": "Выполнение дел: передай факт карточки",
    "recognitionScene": "Выполнение дел",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы выполняете домашнее задание",
     "Мы выполняем работу"
    ]
   },
   {
    "expected": "You do your homework",
    "meaning": "Вы выполняете домашнее задание",
    "wrong": "You check your homework",
    "wrongMeaning": "Вы проверяете домашнее задание",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P06-004",
      "form": "your"
     },
     {
      "id": "L-U03-016",
      "form": "homework"
     }
    ],
    "grammar": [
     "G22.base",
     "G02.your"
    ],
    "scene": "Выполнение дел: передай факт карточки",
    "recognitionScene": "Выполнение дел",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я выполняю домашнее задание",
     "Мы выполняем работу"
    ]
   },
   {
    "expected": "We do the work",
    "meaning": "Мы выполняем работу",
    "wrong": "We finish the work",
    "wrongMeaning": "Мы заканчиваем работу",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U06-006",
      "form": "work"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Выполнение дел: передай факт карточки",
    "recognitionScene": "Выполнение дел",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я выполняю домашнее задание",
     "Вы выполняете домашнее задание"
    ]
   }
  ]
 },
 "L-Z02-006": {
  "word": "live",
  "cases": [
   {
    "expected": "I live in the city",
    "meaning": "Я живу в городе",
    "wrong": "I work in the city",
    "wrongMeaning": "Я работаю в городе",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P01-002",
      "form": "city"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.in"
    ],
    "scene": "Место жительства: передай факт карточки",
    "recognitionScene": "Место жительства",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы живёте в квартире",
     "Мы живём рядом с парком"
    ]
   },
   {
    "expected": "You live in the flat",
    "meaning": "Вы живёте в квартире",
    "wrong": "You work in the flat",
    "wrongMeaning": "Вы работаете в квартире",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K12-037",
      "form": "flat"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.in"
    ],
    "scene": "Место жительства: передай факт карточки",
    "recognitionScene": "Место жительства",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я живу в городе",
     "Мы живём рядом с парком"
    ]
   },
   {
    "expected": "We live near the park",
    "meaning": "Мы живём рядом с парком",
    "wrong": "We work near the park",
    "wrongMeaning": "Мы работаем рядом с парком",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K07-021",
      "form": "near"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-018",
      "form": "park"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Место жительства: передай факт карточки",
    "recognitionScene": "Место жительства",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я живу в городе",
     "Вы живёте в квартире"
    ]
   }
  ]
 },
 "L-U01-001": {
  "word": "sit",
  "cases": [
   {
    "expected": "I sit on the chair",
    "meaning": "Я сижу на стуле",
    "wrong": "I stand by the chair",
    "wrongMeaning": "Я стою у стула",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A06-002",
      "form": "on"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-009",
      "form": "chair"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.on"
    ],
    "scene": "Положение человека: передай факт карточки",
    "recognitionScene": "Положение человека",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы сидите на кровати",
     "Мы сидим на диване"
    ]
   },
   {
    "expected": "You sit on the bed",
    "meaning": "Вы сидите на кровати",
    "wrong": "You sleep on the bed",
    "wrongMeaning": "Вы спите на кровати",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A06-002",
      "form": "on"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-010",
      "form": "bed"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.on"
    ],
    "scene": "Положение человека: передай факт карточки",
    "recognitionScene": "Положение человека",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я сижу на стуле",
     "Мы сидим на диване"
    ]
   },
   {
    "expected": "We sit on the sofa",
    "meaning": "Мы сидим на диване",
    "wrong": "We sleep on the sofa",
    "wrongMeaning": "Мы спим на диване",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A06-002",
      "form": "on"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K12-042",
      "form": "sofa"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G15.on"
    ],
    "scene": "Положение человека: передай факт карточки",
    "recognitionScene": "Положение человека",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я сижу на стуле",
     "Вы сидите на кровати"
    ]
   }
  ]
 },
 "L-U01-002": {
  "word": "run",
  "cases": [
   {
    "expected": "I run to the bus stop",
    "meaning": "Я бегу к автобусной остановке",
    "wrong": "I walk to the bus stop",
    "wrongMeaning": "Я иду пешком к автобусной остановке",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-005",
      "form": "bus stop"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Передвижение: передай факт карточки",
    "recognitionScene": "Передвижение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы бежите в парк",
     "Мы бежим на вокзал"
    ]
   },
   {
    "expected": "You run to the park",
    "meaning": "Вы бежите в парк",
    "wrong": "You walk to the park",
    "wrongMeaning": "Вы идёте пешком в парк",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-018",
      "form": "park"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Передвижение: передай факт карточки",
    "recognitionScene": "Передвижение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я бегу к автобусной остановке",
     "Мы бежим на вокзал"
    ]
   },
   {
    "expected": "We run to the station",
    "meaning": "Мы бежим на вокзал",
    "wrong": "We walk to the station",
    "wrongMeaning": "Мы идём пешком на вокзал",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-001",
      "form": "station"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Передвижение: передай факт карточки",
    "recognitionScene": "Передвижение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я бегу к автобусной остановке",
     "Вы бежите в парк"
    ]
   }
  ]
 },
 "L-U01-003": {
  "word": "try",
  "cases": [
   {
    "expected": "I try to open the door",
    "meaning": "Я пытаюсь открыть дверь",
    "wrong": "I want to open the door",
    "wrongMeaning": "Я хочу открыть дверь",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K02-024",
      "form": "open"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-006",
      "form": "door"
     }
    ],
    "grammar": [
     "G65.want",
     "G22.base",
     "G18.the"
    ],
    "scene": "Попытка выполнить действие: передай факт карточки",
    "recognitionScene": "Попытка выполнить действие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы пытаетесь найти ключ",
     "Мы пытаемся прочитать указатель"
    ]
   },
   {
    "expected": "You try to find the key",
    "meaning": "Вы пытаетесь найти ключ",
    "wrong": "You want to find the key",
    "wrongMeaning": "Вы хотите найти ключ",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K02-026",
      "form": "find"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-004",
      "form": "key"
     }
    ],
    "grammar": [
     "G65.want",
     "G22.base",
     "G18.the"
    ],
    "scene": "Попытка выполнить действие: передай факт карточки",
    "recognitionScene": "Попытка выполнить действие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я пытаюсь открыть дверь",
     "Мы пытаемся прочитать указатель"
    ]
   },
   {
    "expected": "We try to read the sign",
    "meaning": "Мы пытаемся прочитать указатель",
    "wrong": "We want to read the sign",
    "wrongMeaning": "Мы хотим прочитать указатель",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K09-008",
      "form": "read"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-007",
      "form": "sign"
     }
    ],
    "grammar": [
     "G65.want",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Попытка выполнить действие: передай факт карточки",
    "recognitionScene": "Попытка выполнить действие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я пытаюсь открыть дверь",
     "Вы пытаетесь найти ключ"
    ]
   }
  ]
 },
 "L-U01-005": {
  "word": "wash",
  "cases": [
   {
    "expected": "I wash the cup",
    "meaning": "Я мою чашку",
    "wrong": "I break the cup",
    "wrongMeaning": "Я разбиваю чашку",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-024",
      "form": "cup"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Гигиена и быт: передай факт карточки",
    "recognitionScene": "Гигиена и быт",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы моете тарелку",
     "Мы моем овощи"
    ]
   },
   {
    "expected": "You wash the plate",
    "meaning": "Вы моете тарелку",
    "wrong": "You break the plate",
    "wrongMeaning": "Вы разбиваете тарелку",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K12-045",
      "form": "plate"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Гигиена и быт: передай факт карточки",
    "recognitionScene": "Гигиена и быт",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я мою чашку",
     "Мы моем овощи"
    ]
   },
   {
    "expected": "We wash the vegetables",
    "meaning": "Мы моем овощи",
    "wrong": "We cook the vegetables",
    "wrongMeaning": "Мы готовим овощи",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-014",
      "form": "vegetables"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Гигиена и быт: передай факт карточки",
    "recognitionScene": "Гигиена и быт",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я мою чашку",
     "Вы моете тарелку"
    ]
   }
  ]
 },
 "L-U01-010": {
  "word": "put",
  "cases": [
   {
    "expected": "I put the key on the table",
    "meaning": "Я кладу ключ на стол",
    "wrong": "I find the key on the table",
    "wrongMeaning": "Я нахожу ключ на столе",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-004",
      "form": "key"
     },
     {
      "id": "L-A06-002",
      "form": "on"
     },
     {
      "id": "L-K04-008",
      "form": "table"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.on"
    ],
    "scene": "Размещение предметов: передай факт карточки",
    "recognitionScene": "Размещение предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы кладёте книгу в сумку",
     "Мы кладём телефон на полку"
    ]
   },
   {
    "expected": "You put the book in the bag",
    "meaning": "Вы кладёте книгу в сумку",
    "wrong": "You find the book in the bag",
    "wrongMeaning": "Вы находите книгу в сумке",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-005",
      "form": "book"
     },
     {
      "id": "L-A06-001",
      "form": "in"
     },
     {
      "id": "L-P04-002",
      "form": "bag"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.in"
    ],
    "scene": "Размещение предметов: передай факт карточки",
    "recognitionScene": "Размещение предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я кладу ключ на стол",
     "Мы кладём телефон на полку"
    ]
   },
   {
    "expected": "We put the phone on the shelf",
    "meaning": "Мы кладём телефон на полку",
    "wrong": "We find the phone on the shelf",
    "wrongMeaning": "Мы находим телефон на полке",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-001",
      "form": "phone"
     },
     {
      "id": "L-A06-002",
      "form": "on"
     },
     {
      "id": "L-K13-014",
      "form": "shelf"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G15.on"
    ],
    "scene": "Размещение предметов: передай факт карточки",
    "recognitionScene": "Размещение предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я кладу ключ на стол",
     "Вы кладёте книгу в сумку"
    ]
   }
  ]
 },
 "L-U01-011": {
  "word": "talk",
  "cases": [
   {
    "expected": "I talk to the neighbour",
    "meaning": "Я разговариваю с соседом",
    "wrong": "I listen to the neighbour",
    "wrongMeaning": "Я слушаю соседа",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-005",
      "form": "neighbour"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Разговоры: передай факт карточки",
    "recognitionScene": "Разговоры",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы разговариваете с врачом",
     "Мы разговариваем с учителем"
    ]
   },
   {
    "expected": "You talk to the doctor",
    "meaning": "Вы разговариваете с врачом",
    "wrong": "You listen to the doctor",
    "wrongMeaning": "Вы слушаете врача",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-E06-007",
      "form": "doctor"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Разговоры: передай факт карточки",
    "recognitionScene": "Разговоры",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я разговариваю с соседом",
     "Мы разговариваем с учителем"
    ]
   },
   {
    "expected": "We talk to the teacher",
    "meaning": "Мы разговариваем с учителем",
    "wrong": "We listen to the teacher",
    "wrongMeaning": "Мы слушаем учителя",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-007",
      "form": "teacher"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Разговоры: передай факт карточки",
    "recognitionScene": "Разговоры",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я разговариваю с соседом",
     "Вы разговариваете с врачом"
    ]
   }
  ]
 },
 "L-U01-024": {
  "word": "believe",
  "cases": [
   {
    "expected": "I believe him",
    "meaning": "Я верю ему",
    "wrong": "I call him",
    "wrongMeaning": "Я звоню ему",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A07-003",
      "form": "him"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.base"
    ],
    "scene": "Доверие к собеседникам: передай факт карточки",
    "recognitionScene": "Доверие к собеседникам",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы верите мне",
     "Мы верим ей"
    ]
   },
   {
    "expected": "You believe me",
    "meaning": "Вы верите мне",
    "wrong": "You call me",
    "wrongMeaning": "Вы звоните мне",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A07-001",
      "form": "me"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.base"
    ],
    "scene": "Доверие к собеседникам: передай факт карточки",
    "recognitionScene": "Доверие к собеседникам",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я верю ему",
     "Мы верим ей"
    ]
   },
   {
    "expected": "We believe her",
    "meaning": "Мы верим ей",
    "wrong": "We call her",
    "wrongMeaning": "Мы звоним ей",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A07-004",
      "form": "her"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.plural"
    ],
    "scene": "Доверие к собеседникам: передай факт карточки",
    "recognitionScene": "Доверие к собеседникам",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я верю ему",
     "Вы верите мне"
    ]
   }
  ]
 },
 "L-U01-028": {
  "word": "thank",
  "cases": [
   {
    "expected": "I thank him",
    "meaning": "Я благодарю его",
    "wrong": "I call him",
    "wrongMeaning": "Я звоню ему",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A07-003",
      "form": "him"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.base"
    ],
    "scene": "Благодарность: передай факт карточки",
    "recognitionScene": "Благодарность",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы благодарите меня",
     "Мы благодарим её"
    ]
   },
   {
    "expected": "You thank me",
    "meaning": "Вы благодарите меня",
    "wrong": "You call me",
    "wrongMeaning": "Вы звоните мне",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A07-001",
      "form": "me"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.base"
    ],
    "scene": "Благодарность: передай факт карточки",
    "recognitionScene": "Благодарность",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я благодарю его",
     "Мы благодарим её"
    ]
   },
   {
    "expected": "We thank her",
    "meaning": "Мы благодарим её",
    "wrong": "We call her",
    "wrongMeaning": "Мы звоним ей",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A07-004",
      "form": "her"
     }
    ],
    "grammar": [
     "G33.me",
     "G33.him",
     "G33.her",
     "G22.plural"
    ],
    "scene": "Благодарность: передай факт карточки",
    "recognitionScene": "Благодарность",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я благодарю его",
     "Вы благодарите меня"
    ]
   }
  ]
 },
 "L-E09-021": {
  "word": "return",
  "cases": [
   {
    "expected": "I return to the flat",
    "meaning": "Я возвращаюсь в квартиру",
    "wrong": "I leave the flat",
    "wrongMeaning": "Я ухожу из квартиры",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K12-037",
      "form": "flat"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Возвращение: передай факт карточки",
    "recognitionScene": "Возвращение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы возвращаетесь в офис",
     "Мы возвращаемся на вокзал"
    ]
   },
   {
    "expected": "You return to the office",
    "meaning": "Вы возвращаетесь в офис",
    "wrong": "You leave the office",
    "wrongMeaning": "Вы уходите из офиса",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K09-003",
      "form": "office"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Возвращение: передай факт карточки",
    "recognitionScene": "Возвращение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я возвращаюсь в квартиру",
     "Мы возвращаемся на вокзал"
    ]
   },
   {
    "expected": "We return to the station",
    "meaning": "Мы возвращаемся на вокзал",
    "wrong": "We leave the station",
    "wrongMeaning": "Мы покидаем вокзал",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-001",
      "form": "station"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Возвращение: передай факт карточки",
    "recognitionScene": "Возвращение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я возвращаюсь в квартиру",
     "Вы возвращаетесь в офис"
    ]
   }
  ]
 },
 "L-E07-009": {
  "word": "decide",
  "cases": [
   {
    "expected": "I decide to wait",
    "meaning": "Я решаю подождать",
    "wrong": "I want to wait",
    "wrongMeaning": "Я хочу подождать",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K02-021",
      "form": "wait"
     }
    ],
    "grammar": [
     "G90.decide",
     "G22.base"
    ],
    "scene": "Решение: передай факт карточки",
    "recognitionScene": "Решение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы решаете уйти",
     "Мы решаем остаться"
    ]
   },
   {
    "expected": "You decide to leave",
    "meaning": "Вы решаете уйти",
    "wrong": "You want to leave",
    "wrongMeaning": "Вы хотите уйти",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K09-021",
      "form": "leave"
     }
    ],
    "grammar": [
     "G90.decide",
     "G22.base"
    ],
    "scene": "Решение: передай факт карточки",
    "recognitionScene": "Решение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я решаю подождать",
     "Мы решаем остаться"
    ]
   },
   {
    "expected": "We decide to stay",
    "meaning": "Мы решаем остаться",
    "wrong": "We want to stay",
    "wrongMeaning": "Мы хотим остаться",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K09-018",
      "form": "stay"
     }
    ],
    "grammar": [
     "G90.decide",
     "G22.plural"
    ],
    "scene": "Решение: передай факт карточки",
    "recognitionScene": "Решение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я решаю подождать",
     "Вы решаете уйти"
    ]
   }
  ]
 },
 "L-E08-004": {
  "word": "agree",
  "cases": [
   {
    "expected": "I agree with him",
    "meaning": "Я согласен с ним",
    "wrong": "I talk to him",
    "wrongMeaning": "Я разговариваю с ним",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K11-009",
      "form": "with"
     },
     {
      "id": "L-A07-003",
      "form": "him"
     }
    ],
    "grammar": [
     "G22.base",
     "G33.him"
    ],
    "scene": "Согласие: передай факт карточки",
    "recognitionScene": "Согласие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы согласны со мной",
     "Мы согласны с ней"
    ]
   },
   {
    "expected": "You agree with me",
    "meaning": "Вы согласны со мной",
    "wrong": "You talk to me",
    "wrongMeaning": "Вы разговариваете со мной",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K11-009",
      "form": "with"
     },
     {
      "id": "L-A07-001",
      "form": "me"
     }
    ],
    "grammar": [
     "G22.base",
     "G33.me"
    ],
    "scene": "Согласие: передай факт карточки",
    "recognitionScene": "Согласие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я согласен с ним",
     "Мы согласны с ней"
    ]
   },
   {
    "expected": "We agree with her",
    "meaning": "Мы согласны с ней",
    "wrong": "We talk to her",
    "wrongMeaning": "Мы разговариваем с ней",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K11-009",
      "form": "with"
     },
     {
      "id": "L-A07-004",
      "form": "her"
     }
    ],
    "grammar": [
     "G22.plural",
     "G33.her"
    ],
    "scene": "Согласие: передай факт карточки",
    "recognitionScene": "Согласие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я согласен с ним",
     "Вы согласны со мной"
    ]
   }
  ]
 },
 "L-B01-010": {
  "word": "go out",
  "cases": [
   {
    "expected": "I go out in the morning",
    "meaning": "Я выхожу из дома утром",
    "wrong": "I stay at home in the morning",
    "wrongMeaning": "Я остаюсь дома утром",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-C03-005",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-004",
      "form": "morning"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G43.in"
    ],
    "scene": "Выход из дома: передай факт карточки",
    "recognitionScene": "Выход из дома",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы выходите из дома днём",
     "Мы выходим из дома вечером"
    ]
   },
   {
    "expected": "You go out in the afternoon",
    "meaning": "Вы выходите из дома днём",
    "wrong": "You stay at home in the afternoon",
    "wrongMeaning": "Вы остаётесь дома днём",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-C03-005",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-005",
      "form": "afternoon"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G43.in"
    ],
    "scene": "Выход из дома: передай факт карточки",
    "recognitionScene": "Выход из дома",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я выхожу из дома утром",
     "Мы выходим из дома вечером"
    ]
   },
   {
    "expected": "We go out in the evening",
    "meaning": "Мы выходим из дома вечером",
    "wrong": "We stay at home in the evening",
    "wrongMeaning": "Мы остаёмся дома вечером",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-C03-005",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-006",
      "form": "evening"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G43.in"
    ],
    "scene": "Выход из дома: передай факт карточки",
    "recognitionScene": "Выход из дома",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я выхожу из дома утром",
     "Вы выходите из дома днём"
    ]
   }
  ]
 },
 "L-B01-012": {
  "word": "deal with",
  "cases": [
   {
    "expected": "I deal with the problem",
    "meaning": "Я справляюсь с проблемой",
    "wrong": "I describe the problem",
    "wrongMeaning": "Я описываю проблему",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-E01-009",
      "form": "problem"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Решение сложностей: передай факт карточки",
    "recognitionScene": "Решение сложностей",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы занимаетесь решением запроса",
     "Мы справляемся с ошибкой"
    ]
   },
   {
    "expected": "You deal with the request",
    "meaning": "Вы занимаетесь решением запроса",
    "wrong": "You describe the request",
    "wrongMeaning": "Вы описываете запрос",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-E01-012",
      "form": "request"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Решение сложностей: передай факт карточки",
    "recognitionScene": "Решение сложностей",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я справляюсь с проблемой",
     "Мы справляемся с ошибкой"
    ]
   },
   {
    "expected": "We deal with the mistake",
    "meaning": "Мы справляемся с ошибкой",
    "wrong": "We describe the mistake",
    "wrongMeaning": "Мы описываем ошибку",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-E01-010",
      "form": "mistake"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Решение сложностей: передай факт карточки",
    "recognitionScene": "Решение сложностей",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я справляюсь с проблемой",
     "Вы занимаетесь решением запроса"
    ]
   }
  ]
 },
 "L-H01-018": {
  "word": "check in",
  "cases": [
   {
    "expected": "I check in at two",
    "meaning": "Я оформляю заселение в два часа",
    "wrong": "I check out at two",
    "wrongMeaning": "Я оформляю выезд в два часа",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-C03-003",
      "form": "at"
     },
     {
      "id": "L-P10-003",
      "form": "two"
     }
    ],
    "grammar": [
     "G42.at",
     "G22.base"
    ],
    "scene": "Оформление прибытия: передай факт карточки",
    "recognitionScene": "Оформление прибытия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы оформляете заселение в пять часов",
     "Мы оформляем заселение в семь часов"
    ]
   },
   {
    "expected": "You check in at five",
    "meaning": "Вы оформляете заселение в пять часов",
    "wrong": "You check out at five",
    "wrongMeaning": "Вы оформляете выезд в пять часов",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-C03-003",
      "form": "at"
     },
     {
      "id": "L-P10-006",
      "form": "five"
     }
    ],
    "grammar": [
     "G42.at",
     "G22.base"
    ],
    "scene": "Оформление прибытия: передай факт карточки",
    "recognitionScene": "Оформление прибытия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я оформляю заселение в два часа",
     "Мы оформляем заселение в семь часов"
    ]
   },
   {
    "expected": "We check in at seven",
    "meaning": "Мы оформляем заселение в семь часов",
    "wrong": "We check out at seven",
    "wrongMeaning": "Мы оформляем выезд в семь часов",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-C03-003",
      "form": "at"
     },
     {
      "id": "L-P10-008",
      "form": "seven"
     }
    ],
    "grammar": [
     "G42.at",
     "G22.plural"
    ],
    "scene": "Оформление прибытия: передай факт карточки",
    "recognitionScene": "Оформление прибытия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я оформляю заселение в два часа",
     "Вы оформляете заселение в пять часов"
    ]
   }
  ]
 },
 "L-H01-019": {
  "word": "check out",
  "cases": [
   {
    "expected": "I check out at eight",
    "meaning": "Я оформляю выезд в восемь часов",
    "wrong": "I check in at eight",
    "wrongMeaning": "Я оформляю заселение в восемь часов",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-C03-003",
      "form": "at"
     },
     {
      "id": "L-P10-009",
      "form": "eight"
     }
    ],
    "grammar": [
     "G42.at",
     "G22.base"
    ],
    "scene": "Оформление выезда: передай факт карточки",
    "recognitionScene": "Оформление выезда",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы оформляете выезд в десять часов",
     "Мы оформляем выезд в одиннадцать часов"
    ]
   },
   {
    "expected": "You check out at ten",
    "meaning": "Вы оформляете выезд в десять часов",
    "wrong": "You check in at ten",
    "wrongMeaning": "Вы оформляете заселение в десять часов",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-C03-003",
      "form": "at"
     },
     {
      "id": "L-P10-011",
      "form": "ten"
     }
    ],
    "grammar": [
     "G42.at",
     "G22.base"
    ],
    "scene": "Оформление выезда: передай факт карточки",
    "recognitionScene": "Оформление выезда",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я оформляю выезд в восемь часов",
     "Мы оформляем выезд в одиннадцать часов"
    ]
   },
   {
    "expected": "We check out at eleven",
    "meaning": "Мы оформляем выезд в одиннадцать часов",
    "wrong": "We check in at eleven",
    "wrongMeaning": "Мы оформляем заселение в одиннадцать часов",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-C03-003",
      "form": "at"
     },
     {
      "id": "L-P11-001",
      "form": "eleven"
     }
    ],
    "grammar": [
     "G42.at",
     "G22.plural"
    ],
    "scene": "Оформление выезда: передай факт карточки",
    "recognitionScene": "Оформление выезда",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я оформляю выезд в восемь часов",
     "Вы оформляете выезд в десять часов"
    ]
   }
  ]
 },
 "L-D01-005": {
  "word": "turn",
  "cases": [
   {
    "expected": "I turn left at the bank",
    "meaning": "Я поворачиваю налево у банка",
    "wrong": "I turn right at the bank",
    "wrongMeaning": "Я поворачиваю направо у банка",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K07-019",
      "form": "left"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-011",
      "form": "bank"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.at"
    ],
    "scene": "Повороты на маршруте: передай факт карточки",
    "recognitionScene": "Повороты на маршруте",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы поворачиваете направо у парка",
     "Мы поворачиваем налево у гостиницы"
    ]
   },
   {
    "expected": "You turn right at the park",
    "meaning": "Вы поворачиваете направо у парка",
    "wrong": "You turn left at the park",
    "wrongMeaning": "Вы поворачиваете налево у парка",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-Z02-009",
      "form": "right"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-018",
      "form": "park"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G15.at"
    ],
    "scene": "Повороты на маршруте: передай факт карточки",
    "recognitionScene": "Повороты на маршруте",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я поворачиваю налево у банка",
     "Мы поворачиваем налево у гостиницы"
    ]
   },
   {
    "expected": "We turn left at the hotel",
    "meaning": "Мы поворачиваем налево у гостиницы",
    "wrong": "We turn right at the hotel",
    "wrongMeaning": "Мы поворачиваем направо у гостиницы",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K07-019",
      "form": "left"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G15.at"
    ],
    "scene": "Повороты на маршруте: передай факт карточки",
    "recognitionScene": "Повороты на маршруте",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я поворачиваю налево у банка",
     "Вы поворачиваете направо у парка"
    ]
   }
  ]
 },
 "L-D01-008": {
  "word": "get off",
  "cases": [
   {
    "expected": "I get off the bus",
    "meaning": "Я выхожу из автобуса",
    "wrong": "I get on the bus",
    "wrongMeaning": "Я сажусь в автобус",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-002",
      "form": "bus"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Выход из транспорта: передай факт карточки",
    "recognitionScene": "Выход из транспорта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы выходите из поезда",
     "Мы выходим на вокзале"
    ]
   },
   {
    "expected": "You get off the train",
    "meaning": "Вы выходите из поезда",
    "wrong": "You get on the train",
    "wrongMeaning": "Вы садитесь в поезд",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-003",
      "form": "train"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Выход из транспорта: передай факт карточки",
    "recognitionScene": "Выход из транспорта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я выхожу из автобуса",
     "Мы выходим на вокзале"
    ]
   },
   {
    "expected": "We get off at the station",
    "meaning": "Мы выходим на вокзале",
    "wrong": "We get on at the station",
    "wrongMeaning": "Мы садимся на вокзале",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-001",
      "form": "station"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G15.at"
    ],
    "scene": "Выход из транспорта: передай факт карточки",
    "recognitionScene": "Выход из транспорта",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я выхожу из автобуса",
     "Вы выходите из поезда"
    ]
   }
  ]
 },
 "L-D01-009": {
  "word": "get on",
  "cases": [
   {
    "expected": "I get on the bus",
    "meaning": "Я сажусь в автобус",
    "wrong": "I get off the bus",
    "wrongMeaning": "Я выхожу из автобуса",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-002",
      "form": "bus"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Посадка в транспорт: передай факт карточки",
    "recognitionScene": "Посадка в транспорт",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы садитесь в поезд",
     "Мы садимся на вокзале"
    ]
   },
   {
    "expected": "You get on the train",
    "meaning": "Вы садитесь в поезд",
    "wrong": "You get off the train",
    "wrongMeaning": "Вы выходите из поезда",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-003",
      "form": "train"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Посадка в транспорт: передай факт карточки",
    "recognitionScene": "Посадка в транспорт",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я сажусь в автобус",
     "Мы садимся на вокзале"
    ]
   },
   {
    "expected": "We get on at the station",
    "meaning": "Мы садимся на вокзале",
    "wrong": "We get off at the station",
    "wrongMeaning": "Мы выходим на вокзале",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-001",
      "form": "station"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G15.at"
    ],
    "scene": "Посадка в транспорт: передай факт карточки",
    "recognitionScene": "Посадка в транспорт",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я сажусь в автобус",
     "Вы садитесь в поезд"
    ]
   }
  ]
 },
 "L-E01-008": {
  "word": "move",
  "cases": [
   {
    "expected": "I move to the city",
    "meaning": "Я переезжаю в город",
    "wrong": "I travel to the city",
    "wrongMeaning": "Я путешествую в город",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P01-002",
      "form": "city"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Переезд: передай факт карточки",
    "recognitionScene": "Переезд",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы переезжаете в квартиру",
     "Мы переезжаем в небольшой город"
    ]
   },
   {
    "expected": "You move to the flat",
    "meaning": "Вы переезжаете в квартиру",
    "wrong": "You return to the flat",
    "wrongMeaning": "Вы возвращаетесь в квартиру",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K12-037",
      "form": "flat"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Переезд: передай факт карточки",
    "recognitionScene": "Переезд",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я переезжаю в город",
     "Мы переезжаем в небольшой город"
    ]
   },
   {
    "expected": "We move to the town",
    "meaning": "Мы переезжаем в небольшой город",
    "wrong": "We travel to the town",
    "wrongMeaning": "Мы путешествуем в небольшой город",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-017",
      "form": "town"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Переезд: передай факт карточки",
    "recognitionScene": "Переезд",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я переезжаю в город",
     "Вы переезжаете в квартиру"
    ]
   }
  ]
 },
 "L-E06-003": {
  "word": "rest",
  "cases": [
   {
    "expected": "I rest in the afternoon",
    "meaning": "Я отдыхаю днём",
    "wrong": "I work in the afternoon",
    "wrongMeaning": "Я работаю днём",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-C03-005",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-005",
      "form": "afternoon"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G43.in"
    ],
    "scene": "Отдых персонажа: передай факт карточки",
    "recognitionScene": "Отдых персонажа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы отдыхаете дома",
     "Мы отдыхаем вечером"
    ]
   },
   {
    "expected": "You rest at home",
    "meaning": "Вы отдыхаете дома",
    "wrong": "You work at home",
    "wrongMeaning": "Вы работаете дома",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-C04-004",
      "form": "home"
     }
    ],
    "grammar": [
     "G22.base",
     "G15.at"
    ],
    "scene": "Отдых персонажа: передай факт карточки",
    "recognitionScene": "Отдых персонажа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я отдыхаю днём",
     "Мы отдыхаем вечером"
    ]
   },
   {
    "expected": "We rest in the evening",
    "meaning": "Мы отдыхаем вечером",
    "wrong": "We work in the evening",
    "wrongMeaning": "Мы работаем вечером",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-C03-005",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-006",
      "form": "evening"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G43.in"
    ],
    "scene": "Отдых персонажа: передай факт карточки",
    "recognitionScene": "Отдых персонажа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я отдыхаю днём",
     "Вы отдыхаете дома"
    ]
   }
  ]
 },
 "L-E06-004": {
  "word": "smoke",
  "cases": [
   {
    "expected": "I smoke at home",
    "meaning": "Я курю дома",
    "wrong": "I work at home",
    "wrongMeaning": "Я работаю дома",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A06-003",
      "form": "at"
     },
     {
      "id": "L-C04-004",
      "form": "home"
     }
    ],
    "grammar": [
     "G22.base",
     "G15.at"
    ],
    "scene": "Анкета вымышленного персонажа: передай факт карточки",
    "recognitionScene": "Анкета вымышленного персонажа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы курите вечером",
     "Мы курим снаружи"
    ]
   },
   {
    "expected": "You smoke in the evening",
    "meaning": "Вы курите вечером",
    "wrong": "You work in the evening",
    "wrongMeaning": "Вы работаете вечером",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-C03-005",
      "form": "in"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-006",
      "form": "evening"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the",
     "G43.in"
    ],
    "scene": "Анкета вымышленного персонажа: передай факт карточки",
    "recognitionScene": "Анкета вымышленного персонажа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я курю дома",
     "Мы курим снаружи"
    ]
   },
   {
    "expected": "We smoke outside",
    "meaning": "Мы курим снаружи",
    "wrong": "We wait outside",
    "wrongMeaning": "Мы ждём снаружи",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U02-016",
      "form": "outside"
     }
    ],
    "grammar": [
     "G22.plural"
    ],
    "scene": "Анкета вымышленного персонажа: передай факт карточки",
    "recognitionScene": "Анкета вымышленного персонажа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я курю дома",
     "Вы курите вечером"
    ]
   }
  ]
 },
 "L-E06-005": {
  "word": "take",
  "cases": [
   {
    "expected": "I take the medicine",
    "meaning": "Я принимаю лекарство",
    "wrong": "I buy the medicine",
    "wrongMeaning": "Я покупаю лекарство",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-M01-006",
      "form": "medicine"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Вымышленная анкета о лекарствах: передай факт карточки",
    "recognitionScene": "Вымышленная анкета о лекарствах",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы принимаете таблетку",
     "Мы принимаем таблетки"
    ]
   },
   {
    "expected": "You take the tablet",
    "meaning": "Вы принимаете таблетку",
    "wrong": "You buy the tablet",
    "wrongMeaning": "Вы покупаете таблетку",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-M01-009",
      "form": "tablet"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Вымышленная анкета о лекарствах: передай факт карточки",
    "recognitionScene": "Вымышленная анкета о лекарствах",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я принимаю лекарство",
     "Мы принимаем таблетки"
    ]
   },
   {
    "expected": "We take the tablets",
    "meaning": "Мы принимаем таблетки",
    "wrong": "We buy the tablets",
    "wrongMeaning": "Мы покупаем таблетки",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-M01-009",
      "form": "tablets"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the",
     "G16.s"
    ],
    "scene": "Вымышленная анкета о лекарствах: передай факт карточки",
    "recognitionScene": "Вымышленная анкета о лекарствах",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я принимаю лекарство",
     "Вы принимаете таблетку"
    ]
   }
  ]
 },
 "L-S01-016": {
  "word": "try on",
  "cases": [
   {
    "expected": "I try on the coat",
    "meaning": "Я примеряю пальто",
    "wrong": "I buy the coat",
    "wrongMeaning": "Я покупаю пальто",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K08-001",
      "form": "coat"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Примерка одежды: передай факт карточки",
    "recognitionScene": "Примерка одежды",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы примеряете куртку",
     "Мы примеряем обувь"
    ]
   },
   {
    "expected": "You try on the jacket",
    "meaning": "Вы примеряете куртку",
    "wrong": "You buy the jacket",
    "wrongMeaning": "Вы покупаете куртку",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K08-002",
      "form": "jacket"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Примерка одежды: передай факт карточки",
    "recognitionScene": "Примерка одежды",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я примеряю пальто",
     "Мы примеряем обувь"
    ]
   },
   {
    "expected": "We try on the shoes",
    "meaning": "Мы примеряем обувь",
    "wrong": "We buy the shoes",
    "wrongMeaning": "Мы покупаем обувь",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K08-003",
      "form": "shoes"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Примерка одежды: передай факт карточки",
    "recognitionScene": "Примерка одежды",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я примеряю пальто",
     "Вы примеряете куртку"
    ]
   }
  ]
 },
 "L-U05-031": {
  "word": "fill in",
  "cases": [
   {
    "expected": "I fill in the form",
    "meaning": "Я заполняю бланк",
    "wrong": "I read the form",
    "wrongMeaning": "Я читаю бланк",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-023",
      "form": "form"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Заполнение документов: передай факт карточки",
    "recognitionScene": "Заполнение документов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы заполняете бланк",
     "Мы заполняем бланк"
    ]
   },
   {
    "expected": "You fill in the form",
    "meaning": "Вы заполняете бланк",
    "wrong": "You read the form",
    "wrongMeaning": "Вы читаете бланк",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-023",
      "form": "form"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Заполнение документов: передай факт карточки",
    "recognitionScene": "Заполнение документов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я заполняю бланк",
     "Мы заполняем бланк"
    ]
   },
   {
    "expected": "We fill in the form",
    "meaning": "Мы заполняем бланк",
    "wrong": "We read the form",
    "wrongMeaning": "Мы читаем бланк",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-023",
      "form": "form"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Заполнение документов: передай факт карточки",
    "recognitionScene": "Заполнение документов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я заполняю бланк",
     "Вы заполняете бланк"
    ]
   }
  ]
 },
 "L-U05-032": {
  "word": "turn on",
  "cases": [
   {
    "expected": "I turn on the TV",
    "meaning": "Я включаю телевизор",
    "wrong": "I turn off the TV",
    "wrongMeaning": "Я выключаю телевизор",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-014",
      "form": "TV"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Управление приборами: передай факт карточки",
    "recognitionScene": "Управление приборами",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы включаете свет",
     "Мы включаем кондиционер"
    ]
   },
   {
    "expected": "You turn on the light",
    "meaning": "Вы включаете свет",
    "wrong": "You turn off the light",
    "wrongMeaning": "Вы выключаете свет",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U06-009",
      "form": "light"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Управление приборами: передай факт карточки",
    "recognitionScene": "Управление приборами",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я включаю телевизор",
     "Мы включаем кондиционер"
    ]
   },
   {
    "expected": "We turn on the air conditioning",
    "meaning": "Мы включаем кондиционер",
    "wrong": "We turn off the air conditioning",
    "wrongMeaning": "Мы выключаем кондиционер",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-E01-017",
      "form": "air conditioning"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Управление приборами: передай факт карточки",
    "recognitionScene": "Управление приборами",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я включаю телевизор",
     "Вы включаете свет"
    ]
   }
  ]
 },
 "L-U05-033": {
  "word": "turn off",
  "cases": [
   {
    "expected": "I turn off the TV",
    "meaning": "Я выключаю телевизор",
    "wrong": "I turn on the TV",
    "wrongMeaning": "Я включаю телевизор",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-014",
      "form": "TV"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Управление приборами: передай факт карточки",
    "recognitionScene": "Управление приборами",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы выключаете свет",
     "Мы выключаем кондиционер"
    ]
   },
   {
    "expected": "You turn off the light",
    "meaning": "Вы выключаете свет",
    "wrong": "You turn on the light",
    "wrongMeaning": "Вы включаете свет",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U06-009",
      "form": "light"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Управление приборами: передай факт карточки",
    "recognitionScene": "Управление приборами",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я выключаю телевизор",
     "Мы выключаем кондиционер"
    ]
   },
   {
    "expected": "We turn off the air conditioning",
    "meaning": "Мы выключаем кондиционер",
    "wrong": "We turn on the air conditioning",
    "wrongMeaning": "Мы включаем кондиционер",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-E01-017",
      "form": "air conditioning"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Управление приборами: передай факт карточки",
    "recognitionScene": "Управление приборами",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я выключаю телевизор",
     "Вы выключаете свет"
    ]
   }
  ]
 },
 "L-U06-029": {
  "word": "come back",
  "cases": [
   {
    "expected": "I come back to the office",
    "meaning": "Я возвращаюсь в офис",
    "wrong": "I leave the office",
    "wrongMeaning": "Я покидаю офис",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K09-003",
      "form": "office"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Возвращение: передай факт карточки",
    "recognitionScene": "Возвращение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы возвращаетесь в гостиницу",
     "Мы возвращаемся в магазин"
    ]
   },
   {
    "expected": "You come back to the hotel",
    "meaning": "Вы возвращаетесь в гостиницу",
    "wrong": "You leave the hotel",
    "wrongMeaning": "Вы покидаете гостиницу",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.base",
     "G18.the"
    ],
    "scene": "Возвращение: передай факт карточки",
    "recognitionScene": "Возвращение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я возвращаюсь в офис",
     "Мы возвращаемся в магазин"
    ]
   },
   {
    "expected": "We come back to the shop",
    "meaning": "Мы возвращаемся в магазин",
    "wrong": "We leave the shop",
    "wrongMeaning": "Мы покидаем магазин",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-015",
      "form": "shop"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G22.plural",
     "G18.the"
    ],
    "scene": "Возвращение: передай факт карточки",
    "recognitionScene": "Возвращение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я возвращаюсь в офис",
     "Вы возвращаетесь в гостиницу"
    ]
   }
  ]
 },
 "L-U06-023": {
  "word": "get to",
  "cases": [
   {
    "expected": "I get to the airport",
    "meaning": "Я добираюсь до аэропорта",
    "wrong": "I leave the airport",
    "wrongMeaning": "Я уезжаю из аэропорта",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-A04-001",
      "form": "airport"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Достижение места: передай факт карточки",
    "recognitionScene": "Достижение места",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы добираетесь до банка",
     "Мы добираемся до парка"
    ]
   },
   {
    "expected": "You get to the bank",
    "meaning": "Вы добираетесь до банка",
    "wrong": "You leave the bank",
    "wrongMeaning": "Вы уходите из банка",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-011",
      "form": "bank"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Достижение места: передай факт карточки",
    "recognitionScene": "Достижение места",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я добираюсь до аэропорта",
     "Мы добираемся до парка"
    ]
   },
   {
    "expected": "We get to the park",
    "meaning": "Мы добираемся до парка",
    "wrong": "We leave the park",
    "wrongMeaning": "Мы уходим из парка",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-018",
      "form": "park"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Достижение места: передай факт карточки",
    "recognitionScene": "Достижение места",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я добираюсь до аэропорта",
     "Вы добираетесь до банка"
    ]
   }
  ]
 },
 "L-U06-026": {
  "word": "take a message",
  "cases": [
   {
    "expected": "I take a message",
    "meaning": "Я принимаю сообщение",
    "wrong": "I write a message",
    "wrongMeaning": "Я пишу сообщение",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     }
    ],
    "grammar": [
     "G22.base",
     "G07.a"
    ],
    "scene": "Телефонные сообщения: передай факт карточки",
    "recognitionScene": "Телефонные сообщения",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы принимаете сообщение",
     "Мы принимаем сообщение"
    ]
   },
   {
    "expected": "You take a message",
    "meaning": "Вы принимаете сообщение",
    "wrong": "You write a message",
    "wrongMeaning": "Вы пишете сообщение",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     }
    ],
    "grammar": [
     "G22.base",
     "G07.a"
    ],
    "scene": "Телефонные сообщения: передай факт карточки",
    "recognitionScene": "Телефонные сообщения",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я принимаю сообщение",
     "Мы принимаем сообщение"
    ]
   },
   {
    "expected": "We take a message",
    "meaning": "Мы принимаем сообщение",
    "wrong": "We write a message",
    "wrongMeaning": "Мы пишем сообщение",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     }
    ],
    "grammar": [
     "G22.plural",
     "G07.a"
    ],
    "scene": "Телефонные сообщения: передай факт карточки",
    "recognitionScene": "Телефонные сообщения",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я принимаю сообщение",
     "Вы принимаете сообщение"
    ]
   }
  ]
 },
 "L-U05-034": {
  "word": "on my own",
  "cases": [
   {
    "expected": "I travel on my own",
    "meaning": "Я путешествую самостоятельно",
    "wrong": "I travel with my friend",
    "wrongMeaning": "Я путешествую с другом",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-019",
      "form": "travel"
     }
    ],
    "grammar": [
     "G22.base",
     "G02.my"
    ],
    "scene": "Самостоятельность: передай факт карточки",
    "recognitionScene": "Самостоятельность",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я учусь самостоятельно",
     "Я работаю самостоятельно"
    ]
   },
   {
    "expected": "I study on my own",
    "meaning": "Я учусь самостоятельно",
    "wrong": "I study with my friend",
    "wrongMeaning": "Я учусь с другом",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-006",
      "form": "study"
     }
    ],
    "grammar": [
     "G22.base",
     "G02.my"
    ],
    "scene": "Самостоятельность: передай факт карточки",
    "recognitionScene": "Самостоятельность",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я путешествую самостоятельно",
     "Я работаю самостоятельно"
    ]
   },
   {
    "expected": "I work on my own",
    "meaning": "Я работаю самостоятельно",
    "wrong": "I work with my friend",
    "wrongMeaning": "Я работаю с другом",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-001",
      "form": "work"
     }
    ],
    "grammar": [
     "G22.base",
     "G02.my"
    ],
    "scene": "Самостоятельность: передай факт карточки",
    "recognitionScene": "Самостоятельность",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я путешествую самостоятельно",
     "Я учусь самостоятельно"
    ]
   }
  ]
 },
 "L-K06-001": {
  "word": "today",
  "cases": [
   {
    "expected": "I work today",
    "meaning": "Я работаю сегодня",
    "wrong": "I work tomorrow",
    "wrongMeaning": "Я работаю завтра",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-001",
      "form": "work"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Планы на день: передай факт карточки",
    "recognitionScene": "Планы на день",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы учитесь сегодня",
     "Мы путешествуем сегодня"
    ]
   },
   {
    "expected": "You study today",
    "meaning": "Вы учитесь сегодня",
    "wrong": "You study tomorrow",
    "wrongMeaning": "Вы учитесь завтра",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-006",
      "form": "study"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Планы на день: передай факт карточки",
    "recognitionScene": "Планы на день",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я работаю сегодня",
     "Мы путешествуем сегодня"
    ]
   },
   {
    "expected": "We travel today",
    "meaning": "Мы путешествуем сегодня",
    "wrong": "We travel tomorrow",
    "wrongMeaning": "Мы путешествуем завтра",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K09-019",
      "form": "travel"
     }
    ],
    "grammar": [
     "G22.plural"
    ],
    "scene": "Планы на день: передай факт карточки",
    "recognitionScene": "Планы на день",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я работаю сегодня",
     "Вы учитесь сегодня"
    ]
   }
  ]
 },
 "L-K06-002": {
  "word": "tomorrow",
  "cases": [
   {
    "expected": "I will call tomorrow",
    "meaning": "Я позвоню завтра",
    "wrong": "I will call today",
    "wrongMeaning": "Я позвоню сегодня",
    "lexical": [
     {
      "id": "L-U05-019",
      "form": "I will"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Планы на следующий день: передай факт карточки",
    "recognitionScene": "Планы на следующий день",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы приедете завтра",
     "Мы уедем завтра"
    ]
   },
   {
    "expected": "You will arrive tomorrow",
    "meaning": "Вы приедете завтра",
    "wrong": "You will arrive today",
    "wrongMeaning": "Вы приедете сегодня",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-K09-020",
      "form": "arrive"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Планы на следующий день: передай факт карточки",
    "recognitionScene": "Планы на следующий день",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я позвоню завтра",
     "Мы уедем завтра"
    ]
   },
   {
    "expected": "We will leave tomorrow",
    "meaning": "Мы уедем завтра",
    "wrong": "We will leave today",
    "wrongMeaning": "Мы уедем сегодня",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-K09-021",
      "form": "leave"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Планы на следующий день: передай факт карточки",
    "recognitionScene": "Планы на следующий день",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я позвоню завтра",
     "Вы приедете завтра"
    ]
   }
  ]
 },
 "L-K06-003": {
  "word": "yesterday",
  "cases": [
   {
    "expected": "I worked yesterday",
    "meaning": "Я работал вчера",
    "wrong": "I worked today",
    "wrongMeaning": "Я работал сегодня",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-001",
      "form": "worked"
     }
    ],
    "grammar": [
     "G54.ed",
     "G22.base"
    ],
    "scene": "Прошедший день: передай факт карточки",
    "recognitionScene": "Прошедший день",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы гуляли вчера",
     "Мы ждали вчера"
    ]
   },
   {
    "expected": "You walked yesterday",
    "meaning": "Вы гуляли вчера",
    "wrong": "You walked today",
    "wrongMeaning": "Вы гуляли сегодня",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-011",
      "form": "walked"
     }
    ],
    "grammar": [
     "G54.ed",
     "G22.base"
    ],
    "scene": "Прошедший день: передай факт карточки",
    "recognitionScene": "Прошедший день",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я работал вчера",
     "Мы ждали вчера"
    ]
   },
   {
    "expected": "We waited yesterday",
    "meaning": "Мы ждали вчера",
    "wrong": "We waited today",
    "wrongMeaning": "Мы ждали сегодня",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K02-021",
      "form": "waited"
     }
    ],
    "grammar": [
     "G54.ed",
     "G22.plural"
    ],
    "scene": "Прошедший день: передай факт карточки",
    "recognitionScene": "Прошедший день",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я работал вчера",
     "Вы гуляли вчера"
    ]
   }
  ]
 },
 "L-U02-019": {
  "word": "tonight",
  "cases": [
   {
    "expected": "I will call tonight",
    "meaning": "Я позвоню сегодня вечером",
    "wrong": "I will call tomorrow",
    "wrongMeaning": "Я позвоню завтра",
    "lexical": [
     {
      "id": "L-U05-019",
      "form": "I will"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Вечерние планы: передай факт карточки",
    "recognitionScene": "Вечерние планы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы приедете сегодня вечером",
     "Мы уедем сегодня вечером"
    ]
   },
   {
    "expected": "You will arrive tonight",
    "meaning": "Вы приедете сегодня вечером",
    "wrong": "You will arrive tomorrow",
    "wrongMeaning": "Вы приедете завтра",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-K09-020",
      "form": "arrive"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Вечерние планы: передай факт карточки",
    "recognitionScene": "Вечерние планы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я позвоню сегодня вечером",
     "Мы уедем сегодня вечером"
    ]
   },
   {
    "expected": "We will leave tonight",
    "meaning": "Мы уедем сегодня вечером",
    "wrong": "We will leave tomorrow",
    "wrongMeaning": "Мы уедем завтра",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-K09-021",
      "form": "leave"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Вечерние планы: передай факт карточки",
    "recognitionScene": "Вечерние планы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я позвоню сегодня вечером",
     "Вы приедете сегодня вечером"
    ]
   }
  ]
 },
 "L-K13-042": {
  "word": "soon",
  "cases": [
   {
    "expected": "I will call soon",
    "meaning": "Я скоро позвоню",
    "wrong": "I will call tomorrow",
    "wrongMeaning": "Я позвоню завтра",
    "lexical": [
     {
      "id": "L-U05-019",
      "form": "I will"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Скорое действие: передай факт карточки",
    "recognitionScene": "Скорое действие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы скоро приедете",
     "Мы скоро уйдём"
    ]
   },
   {
    "expected": "You will arrive soon",
    "meaning": "Вы скоро приедете",
    "wrong": "You will arrive later",
    "wrongMeaning": "Вы приедете позже",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-K09-020",
      "form": "arrive"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Скорое действие: передай факт карточки",
    "recognitionScene": "Скорое действие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я скоро позвоню",
     "Мы скоро уйдём"
    ]
   },
   {
    "expected": "We will leave soon",
    "meaning": "Мы скоро уйдём",
    "wrong": "We will leave later",
    "wrongMeaning": "Мы уйдём позже",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-K09-021",
      "form": "leave"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Скорое действие: передай факт карточки",
    "recognitionScene": "Скорое действие",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я скоро позвоню",
     "Вы скоро приедете"
    ]
   }
  ]
 },
 "L-K13-044": {
  "word": "maybe",
  "cases": [
   {
    "expected": "Maybe I will call",
    "meaning": "Может быть, я позвоню",
    "wrong": "I will call",
    "wrongMeaning": "Я позвоню",
    "lexical": [
     {
      "id": "L-U05-019",
      "form": "I will"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Неопределённые планы: передай факт карточки",
    "recognitionScene": "Неопределённые планы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Может быть, вы приедете",
     "Может быть, мы уйдём"
    ]
   },
   {
    "expected": "Maybe you will arrive",
    "meaning": "Может быть, вы приедете",
    "wrong": "You will arrive",
    "wrongMeaning": "Вы приедете",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-K09-020",
      "form": "arrive"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Неопределённые планы: передай факт карточки",
    "recognitionScene": "Неопределённые планы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Может быть, я позвоню",
     "Может быть, мы уйдём"
    ]
   },
   {
    "expected": "Maybe we will leave",
    "meaning": "Может быть, мы уйдём",
    "wrong": "We will leave",
    "wrongMeaning": "Мы уйдём",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-K09-021",
      "form": "leave"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Неопределённые планы: передай факт карточки",
    "recognitionScene": "Неопределённые планы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Может быть, я позвоню",
     "Может быть, вы приедете"
    ]
   }
  ]
 },
 "L-K13-045": {
  "word": "probably",
  "cases": [
   {
    "expected": "I will probably call",
    "meaning": "Я, вероятно, позвоню",
    "wrong": "I will call",
    "wrongMeaning": "Я позвоню",
    "lexical": [
     {
      "id": "L-U05-019",
      "form": "I will"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Вероятные планы: передай факт карточки",
    "recognitionScene": "Вероятные планы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы, вероятно, приедете",
     "Мы, вероятно, уйдём"
    ]
   },
   {
    "expected": "You will probably arrive",
    "meaning": "Вы, вероятно, приедете",
    "wrong": "You will arrive",
    "wrongMeaning": "Вы приедете",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-K09-020",
      "form": "arrive"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Вероятные планы: передай факт карточки",
    "recognitionScene": "Вероятные планы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я, вероятно, позвоню",
     "Мы, вероятно, уйдём"
    ]
   },
   {
    "expected": "We will probably leave",
    "meaning": "Мы, вероятно, уйдём",
    "wrong": "We will leave",
    "wrongMeaning": "Мы уйдём",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-E02-001",
      "form": "will"
     },
     {
      "id": "L-K09-021",
      "form": "leave"
     }
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "Вероятные планы: передай факт карточки",
    "recognitionScene": "Вероятные планы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я, вероятно, позвоню",
     "Вы, вероятно, приедете"
    ]
   }
  ]
 },
 "L-U06-025": {
  "word": "right now",
  "cases": [
   {
    "expected": "I need the key right now",
    "meaning": "Мне нужен ключ прямо сейчас",
    "wrong": "I need the key tomorrow",
    "wrongMeaning": "Мне нужен ключ завтра",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-004",
      "form": "key"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Текущий момент: передай факт карточки",
    "recognitionScene": "Текущий момент",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вам нужен билет прямо сейчас",
     "Нам нужна карта прямо сейчас"
    ]
   },
   {
    "expected": "You need the ticket right now",
    "meaning": "Вам нужен билет прямо сейчас",
    "wrong": "You need the ticket tomorrow",
    "wrongMeaning": "Вам нужен билет завтра",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G22.base",
     "G18.the"
    ],
    "scene": "Текущий момент: передай факт карточки",
    "recognitionScene": "Текущий момент",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне нужен ключ прямо сейчас",
     "Нам нужна карта прямо сейчас"
    ]
   },
   {
    "expected": "We need the map right now",
    "meaning": "Нам нужна карта прямо сейчас",
    "wrong": "We need the map tomorrow",
    "wrongMeaning": "Нам нужна карта завтра",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-T01-004",
      "form": "map"
     }
    ],
    "grammar": [
     "G22.plural",
     "G18.the"
    ],
    "scene": "Текущий момент: передай факт карточки",
    "recognitionScene": "Текущий момент",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мне нужен ключ прямо сейчас",
     "Вам нужен билет прямо сейчас"
    ]
   }
  ]
 },
 "L-U06-005": {
  "word": "well",
  "cases": [
   {
    "expected": "I speak English well",
    "meaning": "Я хорошо говорю по-английски",
    "wrong": "I speak English slowly",
    "wrongMeaning": "Я медленно говорю по-английски",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-010",
      "form": "speak"
     },
     {
      "id": "L-U03-002",
      "form": "English"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Качество действия: передай факт карточки",
    "recognitionScene": "Качество действия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы хорошо водите машину",
     "Мы хорошо работаем"
    ]
   },
   {
    "expected": "You drive well",
    "meaning": "Вы хорошо водите машину",
    "wrong": "You drive slowly",
    "wrongMeaning": "Вы медленно водите машину",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-012",
      "form": "drive"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Качество действия: передай факт карточки",
    "recognitionScene": "Качество действия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я хорошо говорю по-английски",
     "Мы хорошо работаем"
    ]
   },
   {
    "expected": "We work well",
    "meaning": "Мы хорошо работаем",
    "wrong": "We work slowly",
    "wrongMeaning": "Мы медленно работаем",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K09-001",
      "form": "work"
     }
    ],
    "grammar": [
     "G22.plural"
    ],
    "scene": "Качество действия: передай факт карточки",
    "recognitionScene": "Качество действия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я хорошо говорю по-английски",
     "Вы хорошо водите машину"
    ]
   }
  ]
 },
 "L-U02-039": {
  "word": "once",
  "cases": [
   {
    "expected": "I call once",
    "meaning": "Я звоню один раз",
    "wrong": "I call twice",
    "wrongMeaning": "Я звоню дважды",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Частота действия: передай факт карточки",
    "recognitionScene": "Частота действия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы платите один раз",
     "Мы встречаемся один раз"
    ]
   },
   {
    "expected": "You pay once",
    "meaning": "Вы платите один раз",
    "wrong": "You pay twice",
    "wrongMeaning": "Вы платите дважды",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-029",
      "form": "pay"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Частота действия: передай факт карточки",
    "recognitionScene": "Частота действия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я звоню один раз",
     "Мы встречаемся один раз"
    ]
   },
   {
    "expected": "We meet once",
    "meaning": "Мы встречаемся один раз",
    "wrong": "We meet twice",
    "wrongMeaning": "Мы встречаемся дважды",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K01-008",
      "form": "meet"
     }
    ],
    "grammar": [
     "G22.plural"
    ],
    "scene": "Частота действия: передай факт карточки",
    "recognitionScene": "Частота действия",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я звоню один раз",
     "Вы платите один раз"
    ]
   }
  ]
 },
 "L-U02-006": {
  "word": "also",
  "cases": [
   {
    "expected": "I also speak English",
    "meaning": "Я также говорю по-английски",
    "wrong": "I only speak English",
    "wrongMeaning": "Я говорю только по-английски",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-010",
      "form": "speak"
     },
     {
      "id": "L-U03-002",
      "form": "English"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Дополнение сведений: передай факт карточки",
    "recognitionScene": "Дополнение сведений",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы также изучаете русский",
     "Мы также работаем здесь"
    ]
   },
   {
    "expected": "You also study Russian",
    "meaning": "Вы также изучаете русский",
    "wrong": "You only study Russian",
    "wrongMeaning": "Вы изучаете только русский",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-006",
      "form": "study"
     },
     {
      "id": "L-U03-003",
      "form": "Russian"
     }
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Дополнение сведений: передай факт карточки",
    "recognitionScene": "Дополнение сведений",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я также говорю по-английски",
     "Мы также работаем здесь"
    ]
   },
   {
    "expected": "We also work here",
    "meaning": "Мы также работаем здесь",
    "wrong": "We only work here",
    "wrongMeaning": "Мы работаем только здесь",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-U06-006",
      "form": "work"
     },
     {
      "id": "L-A01-008",
      "form": "here"
     }
    ],
    "grammar": [
     "G22.plural"
    ],
    "scene": "Дополнение сведений: передай факт карточки",
    "recognitionScene": "Дополнение сведений",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я также говорю по-английски",
     "Вы также изучаете русский"
    ]
   }
  ]
 },
 "L-U02-034": {
  "word": "quite",
  "cases": [
   {
    "expected": "It is quite cheap",
    "meaning": "Это довольно дёшево",
    "wrong": "It is very cheap",
    "wrongMeaning": "Это очень дёшево",
    "lexical": [
     {
      "id": "L-U05-005",
      "form": "it is"
     },
     {
      "id": "L-K08-010",
      "form": "cheap"
     }
    ],
    "grammar": [
     "G04.itref",
     "G21.pred",
     "G16.s"
    ],
    "scene": "Степень качества: передай факт карточки",
    "recognitionScene": "Степень качества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Это довольно маленькое",
     "Это довольно тяжёлое"
    ]
   },
   {
    "expected": "It is quite small",
    "meaning": "Это довольно маленькое",
    "wrong": "It is very small",
    "wrongMeaning": "Это очень маленькое",
    "lexical": [
     {
      "id": "L-U05-005",
      "form": "it is"
     },
     {
      "id": "L-K08-012",
      "form": "small"
     }
    ],
    "grammar": [
     "G04.itref",
     "G21.pred",
     "G16.s"
    ],
    "scene": "Степень качества: передай факт карточки",
    "recognitionScene": "Степень качества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Это довольно дёшево",
     "Это довольно тяжёлое"
    ]
   },
   {
    "expected": "It is quite heavy",
    "meaning": "Это довольно тяжёлое",
    "wrong": "It is very heavy",
    "wrongMeaning": "Это очень тяжёлое",
    "lexical": [
     {
      "id": "L-U05-005",
      "form": "it is"
     },
     {
      "id": "L-U04-002",
      "form": "heavy"
     }
    ],
    "grammar": [
     "G04.itref",
     "G21.pred",
     "G16.s"
    ],
    "scene": "Степень качества: передай факт карточки",
    "recognitionScene": "Степень качества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Это довольно дёшево",
     "Это довольно маленькое"
    ]
   }
  ]
 },
 "L-K13-039": {
  "word": "nearly",
  "cases": [
   {
    "expected": "I am nearly ready",
    "meaning": "Я почти готов",
    "wrong": "I am ready",
    "wrongMeaning": "Я готов",
    "lexical": [
     {
      "id": "L-U05-001",
      "form": "I am"
     },
     {
      "id": "L-K08-020",
      "form": "ready"
     }
    ],
    "grammar": [
     "G03.am",
     "G21.pred"
    ],
    "scene": "Приближение к состоянию: передай факт карточки",
    "recognitionScene": "Приближение к состоянию",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Комната почти пустая",
     "Автобус почти полный"
    ]
   },
   {
    "expected": "The room is nearly empty",
    "meaning": "Комната почти пустая",
    "wrong": "The room is empty",
    "wrongMeaning": "Комната пустая",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-005",
      "form": "room"
     },
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-H01-016",
      "form": "empty"
     }
    ],
    "grammar": [
     "G21.pred",
     "G18.the"
    ],
    "scene": "Приближение к состоянию: передай факт карточки",
    "recognitionScene": "Приближение к состоянию",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я почти готов",
     "Автобус почти полный"
    ]
   },
   {
    "expected": "The bus is nearly full",
    "meaning": "Автобус почти полный",
    "wrong": "The bus is full",
    "wrongMeaning": "Автобус полный",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-002",
      "form": "bus"
     },
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-H01-015",
      "form": "full"
     }
    ],
    "grammar": [
     "G21.pred",
     "G18.the"
    ],
    "scene": "Приближение к состоянию: передай факт карточки",
    "recognitionScene": "Приближение к состоянию",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я почти готов",
     "Комната почти пустая"
    ]
   }
  ]
 },
 "L-K13-026": {
  "word": "different",
  "cases": [
   {
    "expected": "The bags are different",
    "meaning": "Сумки разные",
    "wrong": "The bags are similar",
    "wrongMeaning": "Сумки похожи",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-002",
      "form": "bags"
     },
     {
      "id": "L-A01-007",
      "form": "are"
     }
    ],
    "grammar": [
     "G21.pred",
     "G18.the",
     "G16.s"
    ],
    "scene": "Сравнение предметов: передай факт карточки",
    "recognitionScene": "Сравнение предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Номера разные",
     "Билеты разные"
    ]
   },
   {
    "expected": "The rooms are different",
    "meaning": "Номера разные",
    "wrong": "The rooms are similar",
    "wrongMeaning": "Номера похожи",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U06-017",
      "form": "rooms"
     },
     {
      "id": "L-A01-007",
      "form": "are"
     }
    ],
    "grammar": [
     "G21.pred",
     "G18.the",
     "G16.s"
    ],
    "scene": "Сравнение предметов: передай факт карточки",
    "recognitionScene": "Сравнение предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сумки разные",
     "Билеты разные"
    ]
   },
   {
    "expected": "The tickets are different",
    "meaning": "Билеты разные",
    "wrong": "The tickets are similar",
    "wrongMeaning": "Билеты похожи",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P01-003",
      "form": "tickets"
     },
     {
      "id": "L-A01-007",
      "form": "are"
     }
    ],
    "grammar": [
     "G21.pred",
     "G18.the",
     "G16.s"
    ],
    "scene": "Сравнение предметов: передай факт карточки",
    "recognitionScene": "Сравнение предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Сумки разные",
     "Номера разные"
    ]
   }
  ]
 },
 "L-K13-027": {
  "word": "similar",
  "cases": [
   {
    "expected": "The keys are similar",
    "meaning": "Ключи похожи",
    "wrong": "The keys are different",
    "wrongMeaning": "Ключи разные",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-004",
      "form": "keys"
     },
     {
      "id": "L-A01-007",
      "form": "are"
     }
    ],
    "grammar": [
     "G21.pred",
     "G18.the",
     "G16.s"
    ],
    "scene": "Сходство предметов: передай факт карточки",
    "recognitionScene": "Сходство предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Пальто похожи",
     "Стулья похожи"
    ]
   },
   {
    "expected": "The coats are similar",
    "meaning": "Пальто похожи",
    "wrong": "The coats are different",
    "wrongMeaning": "Пальто разные",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K08-001",
      "form": "coats"
     },
     {
      "id": "L-A01-007",
      "form": "are"
     }
    ],
    "grammar": [
     "G21.pred",
     "G18.the",
     "G16.s"
    ],
    "scene": "Сходство предметов: передай факт карточки",
    "recognitionScene": "Сходство предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Ключи похожи",
     "Стулья похожи"
    ]
   },
   {
    "expected": "The chairs are similar",
    "meaning": "Стулья похожи",
    "wrong": "The chairs are different",
    "wrongMeaning": "Стулья разные",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-009",
      "form": "chairs"
     },
     {
      "id": "L-A01-007",
      "form": "are"
     }
    ],
    "grammar": [
     "G21.pred",
     "G18.the",
     "G16.s"
    ],
    "scene": "Сходство предметов: передай факт карточки",
    "recognitionScene": "Сходство предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Ключи похожи",
     "Пальто похожи"
    ]
   }
  ]
 },
 "L-U04-006": {
  "word": "strong",
  "cases": [
   {
    "expected": "I am strong",
    "meaning": "Я сильный",
    "wrong": "I am weak",
    "wrongMeaning": "Я слабый",
    "lexical": [
     {
      "id": "L-U05-001",
      "form": "I am"
     }
    ],
    "grammar": [
     "G03.am",
     "G21.pred"
    ],
    "scene": "Физические качества: передай факт карточки",
    "recognitionScene": "Физические качества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы сильный",
     "Мы сильные"
    ]
   },
   {
    "expected": "You are strong",
    "meaning": "Вы сильный",
    "wrong": "You are weak",
    "wrongMeaning": "Вы слабый",
    "lexical": [
     {
      "id": "L-U05-002",
      "form": "you are"
     }
    ],
    "grammar": [
     "G03.are",
     "G21.pred"
    ],
    "scene": "Физические качества: передай факт карточки",
    "recognitionScene": "Физические качества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я сильный",
     "Мы сильные"
    ]
   },
   {
    "expected": "We are strong",
    "meaning": "Мы сильные",
    "wrong": "We are weak",
    "wrongMeaning": "Мы слабые",
    "lexical": [
     {
      "id": "L-U05-006",
      "form": "we are"
     }
    ],
    "grammar": [
     "G05.we",
     "G21.pred"
    ],
    "scene": "Физические качества: передай факт карточки",
    "recognitionScene": "Физические качества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я сильный",
     "Вы сильный"
    ]
   }
  ]
 },
 "L-U04-021": {
  "word": "able",
  "cases": [
   {
    "expected": "I am able to swim",
    "meaning": "Я способен плавать",
    "wrong": "I am not able to swim",
    "wrongMeaning": "Я не способен плавать",
    "lexical": [
     {
      "id": "L-U05-001",
      "form": "I am"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K09-013",
      "form": "swim"
     }
    ],
    "grammar": [
     "G30.can",
     "G03.am",
     "G21.pred"
    ],
    "scene": "Способность персонажа: передай факт карточки",
    "recognitionScene": "Способность персонажа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы способны водить машину",
     "Мы способны ходить"
    ]
   },
   {
    "expected": "You are able to drive",
    "meaning": "Вы способны водить машину",
    "wrong": "You are not able to drive",
    "wrongMeaning": "Вы не способны водить машину",
    "lexical": [
     {
      "id": "L-U05-002",
      "form": "you are"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K09-012",
      "form": "drive"
     }
    ],
    "grammar": [
     "G30.can",
     "G03.are",
     "G21.pred"
    ],
    "scene": "Способность персонажа: передай факт карточки",
    "recognitionScene": "Способность персонажа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я способен плавать",
     "Мы способны ходить"
    ]
   },
   {
    "expected": "We are able to walk",
    "meaning": "Мы способны ходить",
    "wrong": "We are not able to walk",
    "wrongMeaning": "Мы не способны ходить",
    "lexical": [
     {
      "id": "L-U05-006",
      "form": "we are"
     },
     {
      "id": "L-U06-004",
      "form": "to"
     },
     {
      "id": "L-K09-011",
      "form": "walk"
     }
    ],
    "grammar": [
     "G30.can",
     "G05.we",
     "G21.pred"
    ],
    "scene": "Способность персонажа: передай факт карточки",
    "recognitionScene": "Способность персонажа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я способен плавать",
     "Вы способны водить машину"
    ]
   }
  ]
 },
 "L-K11-003": {
  "word": "many",
  "cases": [
   {
    "expected": "Many tickets",
    "meaning": "Много билетов",
    "wrong": "Many keys",
    "wrongMeaning": "Много ключей",
    "lexical": [
     {
      "id": "L-P01-003",
      "form": "tickets"
     }
    ],
    "grammar": [
     "G40.many",
     "G16.s"
    ],
    "scene": "Количество предметов: передай факт карточки",
    "recognitionScene": "Количество предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Много яблок",
     "Много книг"
    ]
   },
   {
    "expected": "Many apples",
    "meaning": "Много яблок",
    "wrong": "Many bananas",
    "wrongMeaning": "Много бананов",
    "lexical": [
     {
      "id": "L-K05-015",
      "form": "apples"
     }
    ],
    "grammar": [
     "G40.many",
     "G16.s"
    ],
    "scene": "Количество предметов: передай факт карточки",
    "recognitionScene": "Количество предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Много билетов",
     "Много книг"
    ]
   },
   {
    "expected": "Many books",
    "meaning": "Много книг",
    "wrong": "Many bags",
    "wrongMeaning": "Много сумок",
    "lexical": [
     {
      "id": "L-P04-005",
      "form": "books"
     }
    ],
    "grammar": [
     "G40.many",
     "G16.s"
    ],
    "scene": "Количество предметов: передай факт карточки",
    "recognitionScene": "Количество предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Много билетов",
     "Много яблок"
    ]
   }
  ]
 },
 "L-K11-004": {
  "word": "much",
  "cases": [
   {
    "expected": "Much water",
    "meaning": "Много воды",
    "wrong": "Much milk",
    "wrongMeaning": "Много молока",
    "lexical": [
     {
      "id": "L-K05-001",
      "form": "water"
     }
    ],
    "grammar": [
     "G40.much"
    ],
    "scene": "Количество вещества: передай факт карточки",
    "recognitionScene": "Количество вещества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Много риса",
     "Много сахара"
    ]
   },
   {
    "expected": "Much rice",
    "meaning": "Много риса",
    "wrong": "Much bread",
    "wrongMeaning": "Много хлеба",
    "lexical": [
     {
      "id": "L-K05-007",
      "form": "rice"
     }
    ],
    "grammar": [
     "G40.much"
    ],
    "scene": "Количество вещества: передай факт карточки",
    "recognitionScene": "Количество вещества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Много воды",
     "Много сахара"
    ]
   },
   {
    "expected": "Much sugar",
    "meaning": "Много сахара",
    "wrong": "Much salt",
    "wrongMeaning": "Много соли",
    "lexical": [
     {
      "id": "L-R01-013",
      "form": "sugar"
     }
    ],
    "grammar": [
     "G40.much"
    ],
    "scene": "Количество вещества: передай факт карточки",
    "recognitionScene": "Количество вещества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Много воды",
     "Много риса"
    ]
   }
  ]
 },
 "L-K11-001": {
  "word": "all",
  "cases": [
   {
    "expected": "All the keys",
    "meaning": "Все ключи",
    "wrong": "Some of the keys",
    "wrongMeaning": "Некоторые ключи",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-004",
      "form": "keys"
     }
    ],
    "grammar": [
     "G18.the",
     "G16.s"
    ],
    "scene": "Полный набор: передай факт карточки",
    "recognitionScene": "Полный набор",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Все билеты",
     "Все сумки"
    ]
   },
   {
    "expected": "All the tickets",
    "meaning": "Все билеты",
    "wrong": "Some of the tickets",
    "wrongMeaning": "Некоторые билеты",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P01-003",
      "form": "tickets"
     }
    ],
    "grammar": [
     "G18.the",
     "G16.s"
    ],
    "scene": "Полный набор: передай факт карточки",
    "recognitionScene": "Полный набор",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Все ключи",
     "Все сумки"
    ]
   },
   {
    "expected": "All the bags",
    "meaning": "Все сумки",
    "wrong": "Some of the bags",
    "wrongMeaning": "Некоторые сумки",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-002",
      "form": "bags"
     }
    ],
    "grammar": [
     "G18.the",
     "G16.s"
    ],
    "scene": "Полный набор: передай факт карточки",
    "recognitionScene": "Полный набор",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Все ключи",
     "Все билеты"
    ]
   }
  ]
 },
 "L-K11-002": {
  "word": "every",
  "cases": [
   {
    "expected": "Every guest",
    "meaning": "Каждый гость",
    "wrong": "One guest",
    "wrongMeaning": "Один гость",
    "lexical": [
     {
      "id": "L-H01-004",
      "form": "guest"
     }
    ],
    "grammar": [],
    "scene": "Каждый предмет: передай факт карточки",
    "recognitionScene": "Каждый предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Каждый билет",
     "Каждый номер"
    ]
   },
   {
    "expected": "Every ticket",
    "meaning": "Каждый билет",
    "wrong": "One ticket",
    "wrongMeaning": "Один билет",
    "lexical": [
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [],
    "scene": "Каждый предмет: передай факт карточки",
    "recognitionScene": "Каждый предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Каждый гость",
     "Каждый номер"
    ]
   },
   {
    "expected": "Every room",
    "meaning": "Каждый номер",
    "wrong": "One room",
    "wrongMeaning": "Один номер",
    "lexical": [
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [],
    "scene": "Каждый предмет: передай факт карточки",
    "recognitionScene": "Каждый предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Каждый гость",
     "Каждый билет"
    ]
   }
  ]
 },
 "L-U02-025": {
  "word": "both",
  "cases": [
   {
    "expected": "Both keys",
    "meaning": "Оба ключа",
    "wrong": "One key",
    "wrongMeaning": "Один ключ",
    "lexical": [
     {
      "id": "L-P04-004",
      "form": "keys"
     }
    ],
    "grammar": [
     "G16.s"
    ],
    "scene": "Пара предметов: передай факт карточки",
    "recognitionScene": "Пара предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Оба билета",
     "Обе руки"
    ]
   },
   {
    "expected": "Both tickets",
    "meaning": "Оба билета",
    "wrong": "One ticket",
    "wrongMeaning": "Один билет",
    "lexical": [
     {
      "id": "L-P01-003",
      "form": "tickets"
     }
    ],
    "grammar": [
     "G16.s"
    ],
    "scene": "Пара предметов: передай факт карточки",
    "recognitionScene": "Пара предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Оба ключа",
     "Обе руки"
    ]
   },
   {
    "expected": "Both hands",
    "meaning": "Обе руки",
    "wrong": "One hand",
    "wrongMeaning": "Одна рука",
    "lexical": [
     {
      "id": "L-K12-007",
      "form": "hands"
     }
    ],
    "grammar": [
     "G16.s"
    ],
    "scene": "Пара предметов: передай факт карточки",
    "recognitionScene": "Пара предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Оба ключа",
     "Оба билета"
    ]
   }
  ]
 },
 "L-U02-026": {
  "word": "each",
  "cases": [
   {
    "expected": "Each guest",
    "meaning": "Каждый гость по отдельности",
    "wrong": "All the guests",
    "wrongMeaning": "Все гости вместе",
    "lexical": [
     {
      "id": "L-H01-004",
      "form": "guest"
     }
    ],
    "grammar": [],
    "scene": "Отдельный предмет из группы: передай факт карточки",
    "recognitionScene": "Отдельный предмет из группы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Каждая сумка по отдельности",
     "Каждый номер по отдельности"
    ]
   },
   {
    "expected": "Each bag",
    "meaning": "Каждая сумка по отдельности",
    "wrong": "All the bags",
    "wrongMeaning": "Все сумки вместе",
    "lexical": [
     {
      "id": "L-P04-002",
      "form": "bag"
     }
    ],
    "grammar": [],
    "scene": "Отдельный предмет из группы: передай факт карточки",
    "recognitionScene": "Отдельный предмет из группы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Каждый гость по отдельности",
     "Каждый номер по отдельности"
    ]
   },
   {
    "expected": "Each room",
    "meaning": "Каждый номер по отдельности",
    "wrong": "All the rooms",
    "wrongMeaning": "Все номера вместе",
    "lexical": [
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [],
    "scene": "Отдельный предмет из группы: передай факт карточки",
    "recognitionScene": "Отдельный предмет из группы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Каждый гость по отдельности",
     "Каждая сумка по отдельности"
    ]
   }
  ]
 },
 "L-K11-006": {
  "word": "more",
  "cases": [
   {
    "expected": "More water",
    "meaning": "Больше воды",
    "wrong": "Less water",
    "wrongMeaning": "Меньше воды",
    "lexical": [
     {
      "id": "L-K05-001",
      "form": "water"
     }
    ],
    "grammar": [],
    "scene": "Запрос дополнительного количества: передай факт карточки",
    "recognitionScene": "Запрос дополнительного количества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Больше времени",
     "Больше билетов"
    ]
   },
   {
    "expected": "More time",
    "meaning": "Больше времени",
    "wrong": "Less time",
    "wrongMeaning": "Меньше времени",
    "lexical": [
     {
      "id": "L-K06-017",
      "form": "time"
     }
    ],
    "grammar": [],
    "scene": "Запрос дополнительного количества: передай факт карточки",
    "recognitionScene": "Запрос дополнительного количества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Больше воды",
     "Больше билетов"
    ]
   },
   {
    "expected": "More tickets",
    "meaning": "Больше билетов",
    "wrong": "Fewer tickets",
    "wrongMeaning": "Меньше билетов",
    "lexical": [
     {
      "id": "L-P01-003",
      "form": "tickets"
     }
    ],
    "grammar": [
     "G16.s"
    ],
    "scene": "Запрос дополнительного количества: передай факт карточки",
    "recognitionScene": "Запрос дополнительного количества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Больше воды",
     "Больше времени"
    ]
   }
  ]
 },
 "L-U02-038": {
  "word": "less",
  "cases": [
   {
    "expected": "Less milk",
    "meaning": "Меньше молока",
    "wrong": "More milk",
    "wrongMeaning": "Больше молока",
    "lexical": [
     {
      "id": "L-K05-004",
      "form": "milk"
     }
    ],
    "grammar": [],
    "scene": "Уменьшение количества: передай факт карточки",
    "recognitionScene": "Уменьшение количества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Меньше сахара",
     "Меньше денег"
    ]
   },
   {
    "expected": "Less sugar",
    "meaning": "Меньше сахара",
    "wrong": "More sugar",
    "wrongMeaning": "Больше сахара",
    "lexical": [
     {
      "id": "L-R01-013",
      "form": "sugar"
     }
    ],
    "grammar": [],
    "scene": "Уменьшение количества: передай факт карточки",
    "recognitionScene": "Уменьшение количества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Меньше молока",
     "Меньше денег"
    ]
   },
   {
    "expected": "Less money",
    "meaning": "Меньше денег",
    "wrong": "More money",
    "wrongMeaning": "Больше денег",
    "lexical": [
     {
      "id": "L-T01-011",
      "form": "money"
     }
    ],
    "grammar": [],
    "scene": "Уменьшение количества: передай факт карточки",
    "recognitionScene": "Уменьшение количества",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Меньше молока",
     "Меньше сахара"
    ]
   }
  ]
 },
 "L-R02-001": {
  "word": "some",
  "cases": [
   {
    "expected": "Some water",
    "meaning": "Немного воды",
    "wrong": "Some milk",
    "wrongMeaning": "Немного молока",
    "lexical": [
     {
      "id": "L-K05-001",
      "form": "water"
     }
    ],
    "grammar": [
     "G38.some"
    ],
    "scene": "Неопределённое количество: передай факт карточки",
    "recognitionScene": "Неопределённое количество",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Немного риса",
     "Немного сахара"
    ]
   },
   {
    "expected": "Some rice",
    "meaning": "Немного риса",
    "wrong": "Some bread",
    "wrongMeaning": "Немного хлеба",
    "lexical": [
     {
      "id": "L-K05-007",
      "form": "rice"
     }
    ],
    "grammar": [
     "G38.some"
    ],
    "scene": "Неопределённое количество: передай факт карточки",
    "recognitionScene": "Неопределённое количество",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Немного воды",
     "Немного сахара"
    ]
   },
   {
    "expected": "Some sugar",
    "meaning": "Немного сахара",
    "wrong": "Some salt",
    "wrongMeaning": "Немного соли",
    "lexical": [
     {
      "id": "L-R01-013",
      "form": "sugar"
     }
    ],
    "grammar": [
     "G38.some"
    ],
    "scene": "Неопределённое количество: передай факт карточки",
    "recognitionScene": "Неопределённое количество",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Немного воды",
     "Немного риса"
    ]
   }
  ]
 },
 "L-K11-009": {
  "word": "with",
  "cases": [
   {
    "expected": "With my friend",
    "meaning": "С моим другом",
    "wrong": "Without my friend",
    "wrongMeaning": "Без моего друга",
    "lexical": [
     {
      "id": "L-P06-003",
      "form": "my"
     },
     {
      "id": "L-K01-004",
      "form": "friend"
     }
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Совместность и состав: передай факт карточки",
    "recognitionScene": "Совместность и состав",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "С молоком",
     "С сахаром"
    ]
   },
   {
    "expected": "With milk",
    "meaning": "С молоком",
    "wrong": "Without milk",
    "wrongMeaning": "Без молока",
    "lexical": [
     {
      "id": "L-K05-004",
      "form": "milk"
     }
    ],
    "grammar": [],
    "scene": "Совместность и состав: передай факт карточки",
    "recognitionScene": "Совместность и состав",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "С моим другом",
     "С сахаром"
    ]
   },
   {
    "expected": "With sugar",
    "meaning": "С сахаром",
    "wrong": "Without sugar",
    "wrongMeaning": "Без сахара",
    "lexical": [
     {
      "id": "L-R01-013",
      "form": "sugar"
     }
    ],
    "grammar": [],
    "scene": "Совместность и состав: передай факт карточки",
    "recognitionScene": "Совместность и состав",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "С моим другом",
     "С молоком"
    ]
   }
  ]
 },
 "L-U02-010": {
  "word": "other",
  "cases": [
   {
    "expected": "The other key",
    "meaning": "Другой из двух ключей",
    "wrong": "The same key",
    "wrongMeaning": "Тот же ключ",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-004",
      "form": "key"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Выбор второго из пары: передай факт карточки",
    "recognitionScene": "Выбор второго из пары",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Другой из двух номеров",
     "Другая из двух сумок"
    ]
   },
   {
    "expected": "The other room",
    "meaning": "Другой из двух номеров",
    "wrong": "The same room",
    "wrongMeaning": "Тот же номер",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Выбор второго из пары: передай факт карточки",
    "recognitionScene": "Выбор второго из пары",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Другой из двух ключей",
     "Другая из двух сумок"
    ]
   },
   {
    "expected": "The other bag",
    "meaning": "Другая из двух сумок",
    "wrong": "The same bag",
    "wrongMeaning": "Та же сумка",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-002",
      "form": "bag"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Выбор второго из пары: передай факт карточки",
    "recognitionScene": "Выбор второго из пары",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Другой из двух ключей",
     "Другой из двух номеров"
    ]
   }
  ]
 },
 "L-U02-011": {
  "word": "another",
  "cases": [
   {
    "expected": "Another ticket",
    "meaning": "Ещё один билет",
    "wrong": "The same ticket",
    "wrongMeaning": "Тот же билет",
    "lexical": [
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [],
    "scene": "Запрос ещё одного: передай факт карточки",
    "recognitionScene": "Запрос ещё одного",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Ещё одна чашка",
     "Ещё один номер"
    ]
   },
   {
    "expected": "Another cup",
    "meaning": "Ещё одна чашка",
    "wrong": "The same cup",
    "wrongMeaning": "Та же чашка",
    "lexical": [
     {
      "id": "L-K05-024",
      "form": "cup"
     }
    ],
    "grammar": [],
    "scene": "Запрос ещё одного: передай факт карточки",
    "recognitionScene": "Запрос ещё одного",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Ещё один билет",
     "Ещё один номер"
    ]
   },
   {
    "expected": "Another room",
    "meaning": "Ещё один номер",
    "wrong": "The same room",
    "wrongMeaning": "Тот же номер",
    "lexical": [
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [],
    "scene": "Запрос ещё одного: передай факт карточки",
    "recognitionScene": "Запрос ещё одного",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Ещё один билет",
     "Ещё одна чашка"
    ]
   }
  ]
 },
 "L-U02-012": {
  "word": "same",
  "cases": [
   {
    "expected": "The same address",
    "meaning": "Тот же адрес",
    "wrong": "A different address",
    "wrongMeaning": "Другой адрес",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-002",
      "form": "address"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Совпадение предметов: передай факт карточки",
    "recognitionScene": "Совпадение предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Тот же номер",
     "Та же цена"
    ]
   },
   {
    "expected": "The same number",
    "meaning": "Тот же номер",
    "wrong": "A different number",
    "wrongMeaning": "Другой номер",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-T01-005",
      "form": "number"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Совпадение предметов: передай факт карточки",
    "recognitionScene": "Совпадение предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Тот же адрес",
     "Та же цена"
    ]
   },
   {
    "expected": "The same price",
    "meaning": "Та же цена",
    "wrong": "A different price",
    "wrongMeaning": "Другая цена",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K06-018",
      "form": "price"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Совпадение предметов: передай факт карточки",
    "recognitionScene": "Совпадение предметов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Тот же адрес",
     "Тот же номер"
    ]
   }
  ]
 },
 "L-Z01-004": {
  "word": "last",
  "cases": [
   {
    "expected": "The last train",
    "meaning": "Последний поезд",
    "wrong": "The next train",
    "wrongMeaning": "Следующий поезд",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-003",
      "form": "train"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Последний в последовательности: передай факт карточки",
    "recognitionScene": "Последний в последовательности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Последний автобус",
     "Последний день"
    ]
   },
   {
    "expected": "The last bus",
    "meaning": "Последний автобус",
    "wrong": "The next bus",
    "wrongMeaning": "Следующий автобус",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-002",
      "form": "bus"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Последний в последовательности: передай факт карточки",
    "recognitionScene": "Последний в последовательности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Последний поезд",
     "Последний день"
    ]
   },
   {
    "expected": "The last day",
    "meaning": "Последний день",
    "wrong": "The next day",
    "wrongMeaning": "Следующий день",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-C03-027",
      "form": "day"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Последний в последовательности: передай факт карточки",
    "recognitionScene": "Последний в последовательности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Последний поезд",
     "Последний автобус"
    ]
   }
  ]
 },
 "L-U02-040": {
  "word": "own",
  "cases": [
   {
    "expected": "My own room",
    "meaning": "Моя собственная комната",
    "wrong": "Your own room",
    "wrongMeaning": "Ваша собственная комната",
    "lexical": [
     {
      "id": "L-P06-003",
      "form": "my"
     },
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Личная принадлежность: передай факт карточки",
    "recognitionScene": "Личная принадлежность",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Ваш собственный телефон",
     "Наша собственная квартира"
    ]
   },
   {
    "expected": "Your own phone",
    "meaning": "Ваш собственный телефон",
    "wrong": "My own phone",
    "wrongMeaning": "Мой собственный телефон",
    "lexical": [
     {
      "id": "L-P06-004",
      "form": "your"
     },
     {
      "id": "L-P04-001",
      "form": "phone"
     }
    ],
    "grammar": [
     "G02.your"
    ],
    "scene": "Личная принадлежность: передай факт карточки",
    "recognitionScene": "Личная принадлежность",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Моя собственная комната",
     "Наша собственная квартира"
    ]
   },
   {
    "expected": "Our own flat",
    "meaning": "Наша собственная квартира",
    "wrong": "Their own flat",
    "wrongMeaning": "Их собственная квартира",
    "lexical": [
     {
      "id": "L-A06-009",
      "form": "our"
     },
     {
      "id": "L-K12-037",
      "form": "flat"
     }
    ],
    "grammar": [
     "G19.our"
    ],
    "scene": "Личная принадлежность: передай факт карточки",
    "recognitionScene": "Личная принадлежность",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Моя собственная комната",
     "Ваш собственный телефон"
    ]
   }
  ]
 },
 "L-D01-003": {
  "word": "behind",
  "cases": [
   {
    "expected": "Behind the hotel",
    "meaning": "За гостиницей",
    "wrong": "In front of the hotel",
    "wrongMeaning": "Перед гостиницей",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Положение ориентира: передай факт карточки",
    "recognitionScene": "Положение ориентира",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "За банком",
     "За музеем"
    ]
   },
   {
    "expected": "Behind the bank",
    "meaning": "За банком",
    "wrong": "In front of the bank",
    "wrongMeaning": "Перед банком",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-011",
      "form": "bank"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Положение ориентира: передай факт карточки",
    "recognitionScene": "Положение ориентира",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "За гостиницей",
     "За музеем"
    ]
   },
   {
    "expected": "Behind the museum",
    "meaning": "За музеем",
    "wrong": "In front of the museum",
    "wrongMeaning": "Перед музеем",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-017",
      "form": "museum"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Положение ориентира: передай факт карточки",
    "recognitionScene": "Положение ориентира",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "За гостиницей",
     "За банком"
    ]
   }
  ]
 },
 "L-D01-004": {
  "word": "across from",
  "cases": [
   {
    "expected": "Across from the bank",
    "meaning": "На другой стороне от банка",
    "wrong": "Next to the bank",
    "wrongMeaning": "Рядом с банком",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-011",
      "form": "bank"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Положение через дорогу: передай факт карточки",
    "recognitionScene": "Положение через дорогу",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "На другой стороне от гостиницы",
     "На другой стороне от магазина"
    ]
   },
   {
    "expected": "Across from the hotel",
    "meaning": "На другой стороне от гостиницы",
    "wrong": "Next to the hotel",
    "wrongMeaning": "Рядом с гостиницей",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Положение через дорогу: передай факт карточки",
    "recognitionScene": "Положение через дорогу",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "На другой стороне от банка",
     "На другой стороне от магазина"
    ]
   },
   {
    "expected": "Across from the shop",
    "meaning": "На другой стороне от магазина",
    "wrong": "Next to the shop",
    "wrongMeaning": "Рядом с магазином",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-015",
      "form": "shop"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Положение через дорогу: передай факт карточки",
    "recognitionScene": "Положение через дорогу",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "На другой стороне от банка",
     "На другой стороне от гостиницы"
    ]
   }
  ]
 },
 "L-U02-007": {
  "word": "into",
  "cases": [
   {
    "expected": "Into the room",
    "meaning": "Внутрь комнаты",
    "wrong": "Out of the room",
    "wrongMeaning": "Из комнаты наружу",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-005",
      "form": "room"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Движение внутрь: передай факт карточки",
    "recognitionScene": "Движение внутрь",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Внутрь кухни",
     "Внутрь магазина"
    ]
   },
   {
    "expected": "Into the kitchen",
    "meaning": "Внутрь кухни",
    "wrong": "Out of the kitchen",
    "wrongMeaning": "Из кухни наружу",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-014",
      "form": "kitchen"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Движение внутрь: передай факт карточки",
    "recognitionScene": "Движение внутрь",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Внутрь комнаты",
     "Внутрь магазина"
    ]
   },
   {
    "expected": "Into the shop",
    "meaning": "Внутрь магазина",
    "wrong": "Out of the shop",
    "wrongMeaning": "Из магазина наружу",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-015",
      "form": "shop"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Движение внутрь: передай факт карточки",
    "recognitionScene": "Движение внутрь",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Внутрь комнаты",
     "Внутрь кухни"
    ]
   }
  ]
 },
 "L-U02-009": {
  "word": "over",
  "cases": [
   {
    "expected": "Over the table",
    "meaning": "Над столом",
    "wrong": "Under the table",
    "wrongMeaning": "Под столом",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-008",
      "form": "table"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Положение выше: передай факт карточки",
    "recognitionScene": "Положение выше",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Над дверью",
     "Над кроватью"
    ]
   },
   {
    "expected": "Over the door",
    "meaning": "Над дверью",
    "wrong": "Under the door",
    "wrongMeaning": "Под дверью",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-006",
      "form": "door"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Положение выше: передай факт карточки",
    "recognitionScene": "Положение выше",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Над столом",
     "Над кроватью"
    ]
   },
   {
    "expected": "Over the bed",
    "meaning": "Над кроватью",
    "wrong": "Under the bed",
    "wrongMeaning": "Под кроватью",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-010",
      "form": "bed"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Положение выше: передай факт карточки",
    "recognitionScene": "Положение выше",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Над столом",
     "Над дверью"
    ]
   }
  ]
 },
 "L-U02-028": {
  "word": "through",
  "cases": [
   {
    "expected": "Through the door",
    "meaning": "Через дверь",
    "wrong": "Behind the door",
    "wrongMeaning": "За дверью",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-006",
      "form": "door"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Движение насквозь: передай факт карточки",
    "recognitionScene": "Движение насквозь",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Через парк",
     "Через вокзал"
    ]
   },
   {
    "expected": "Through the park",
    "meaning": "Через парк",
    "wrong": "Around the park",
    "wrongMeaning": "Вокруг парка",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-018",
      "form": "park"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Движение насквозь: передай факт карточки",
    "recognitionScene": "Движение насквозь",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Через дверь",
     "Через вокзал"
    ]
   },
   {
    "expected": "Through the station",
    "meaning": "Через вокзал",
    "wrong": "Around the station",
    "wrongMeaning": "Вокруг вокзала",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-001",
      "form": "station"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Движение насквозь: передай факт карточки",
    "recognitionScene": "Движение насквозь",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Через дверь",
     "Через парк"
    ]
   }
  ]
 },
 "L-U02-032": {
  "word": "around",
  "cases": [
   {
    "expected": "Around the park",
    "meaning": "Вокруг парка",
    "wrong": "Through the park",
    "wrongMeaning": "Через парк",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-018",
      "form": "park"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Движение вокруг: передай факт карточки",
    "recognitionScene": "Движение вокруг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вокруг дома",
     "Вокруг вокзала"
    ]
   },
   {
    "expected": "Around the house",
    "meaning": "Вокруг дома",
    "wrong": "Into the house",
    "wrongMeaning": "Внутрь дома",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K12-038",
      "form": "house"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Движение вокруг: передай факт карточки",
    "recognitionScene": "Движение вокруг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вокруг парка",
     "Вокруг вокзала"
    ]
   },
   {
    "expected": "Around the station",
    "meaning": "Вокруг вокзала",
    "wrong": "Through the station",
    "wrongMeaning": "Через вокзал",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-001",
      "form": "station"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Движение вокруг: передай факт карточки",
    "recognitionScene": "Движение вокруг",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вокруг парка",
     "Вокруг дома"
    ]
   }
  ]
 },
 "L-U02-033": {
  "word": "as",
  "cases": [
   {
    "expected": "As a driver",
    "meaning": "В качестве водителя",
    "wrong": "With a driver",
    "wrongMeaning": "С водителем",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K09-004",
      "form": "driver"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Роль человека: передай факт карточки",
    "recognitionScene": "Роль человека",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В качестве учителя",
     "В качестве гостя"
    ]
   },
   {
    "expected": "As a teacher",
    "meaning": "В качестве учителя",
    "wrong": "With a teacher",
    "wrongMeaning": "С учителем",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K01-007",
      "form": "teacher"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Роль человека: передай факт карточки",
    "recognitionScene": "Роль человека",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В качестве водителя",
     "В качестве гостя"
    ]
   },
   {
    "expected": "As a guest",
    "meaning": "В качестве гостя",
    "wrong": "With a guest",
    "wrongMeaning": "С гостем",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-H01-004",
      "form": "guest"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Роль человека: передай факт карточки",
    "recognitionScene": "Роль человека",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В качестве водителя",
     "В качестве учителя"
    ]
   }
  ]
 },
 "L-U06-003": {
  "word": "for",
  "cases": [
   {
    "expected": "For the guest",
    "meaning": "Для гостя",
    "wrong": "From the guest",
    "wrongMeaning": "От гостя",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-H01-004",
      "form": "guest"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Предназначение: передай факт карточки",
    "recognitionScene": "Предназначение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Для учителя",
     "Для моего друга"
    ]
   },
   {
    "expected": "For the teacher",
    "meaning": "Для учителя",
    "wrong": "From the teacher",
    "wrongMeaning": "От учителя",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K01-007",
      "form": "teacher"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Предназначение: передай факт карточки",
    "recognitionScene": "Предназначение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Для гостя",
     "Для моего друга"
    ]
   },
   {
    "expected": "For my friend",
    "meaning": "Для моего друга",
    "wrong": "From my friend",
    "wrongMeaning": "От моего друга",
    "lexical": [
     {
      "id": "L-P06-003",
      "form": "my"
     },
     {
      "id": "L-K01-004",
      "form": "friend"
     }
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Предназначение: передай факт карточки",
    "recognitionScene": "Предназначение",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Для гостя",
     "Для учителя"
    ]
   }
  ]
 },
 "L-U06-001": {
  "word": "to",
  "cases": [
   {
    "expected": "To the bank",
    "meaning": "К банку",
    "wrong": "From the bank",
    "wrongMeaning": "От банка",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-011",
      "form": "bank"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G18.the"
    ],
    "scene": "Направление к месту: передай факт карточки",
    "recognitionScene": "Направление к месту",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "К парку",
     "К музею"
    ]
   },
   {
    "expected": "To the park",
    "meaning": "К парку",
    "wrong": "From the park",
    "wrongMeaning": "От парка",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-018",
      "form": "park"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G18.the"
    ],
    "scene": "Направление к месту: передай факт карточки",
    "recognitionScene": "Направление к месту",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "К банку",
     "К музею"
    ]
   },
   {
    "expected": "To the museum",
    "meaning": "К музею",
    "wrong": "From the museum",
    "wrongMeaning": "От музея",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-017",
      "form": "museum"
     }
    ],
    "grammar": [
     "G45.tofrom",
     "G18.the"
    ],
    "scene": "Направление к месту: передай факт карточки",
    "recognitionScene": "Направление к месту",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "К банку",
     "К парку"
    ]
   }
  ]
 },
 "L-U06-002": {
  "word": "from",
  "cases": [
   {
    "expected": "From the station",
    "meaning": "От вокзала",
    "wrong": "To the station",
    "wrongMeaning": "К вокзалу",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-001",
      "form": "station"
     }
    ],
    "grammar": [
     "G45.from",
     "G18.the"
    ],
    "scene": "Место отправления: передай факт карточки",
    "recognitionScene": "Место отправления",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "От гостиницы",
     "Из аэропорта"
    ]
   },
   {
    "expected": "From the hotel",
    "meaning": "От гостиницы",
    "wrong": "To the hotel",
    "wrongMeaning": "К гостинице",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-014",
      "form": "hotel"
     }
    ],
    "grammar": [
     "G45.from",
     "G18.the"
    ],
    "scene": "Место отправления: передай факт карточки",
    "recognitionScene": "Место отправления",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "От вокзала",
     "Из аэропорта"
    ]
   },
   {
    "expected": "From the airport",
    "meaning": "Из аэропорта",
    "wrong": "To the airport",
    "wrongMeaning": "В аэропорт",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-A04-001",
      "form": "airport"
     }
    ],
    "grammar": [
     "G45.from",
     "G18.the"
    ],
    "scene": "Место отправления: передай факт карточки",
    "recognitionScene": "Место отправления",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "От вокзала",
     "От гостиницы"
    ]
   }
  ]
 },
 "L-A06-001": {
  "word": "in",
  "cases": [
   {
    "expected": "In the bag",
    "meaning": "В сумке",
    "wrong": "On the bag",
    "wrongMeaning": "На сумке",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-002",
      "form": "bag"
     }
    ],
    "grammar": [
     "G15.in",
     "G18.the"
    ],
    "scene": "Предмет внутри: передай факт карточки",
    "recognitionScene": "Предмет внутри",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В комнате",
     "В коробке"
    ]
   },
   {
    "expected": "In the room",
    "meaning": "В комнате",
    "wrong": "Outside the room",
    "wrongMeaning": "Вне комнаты",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-005",
      "form": "room"
     }
    ],
    "grammar": [
     "G15.in",
     "G18.the"
    ],
    "scene": "Предмет внутри: передай факт карточки",
    "recognitionScene": "Предмет внутри",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В сумке",
     "В коробке"
    ]
   },
   {
    "expected": "In the box",
    "meaning": "В коробке",
    "wrong": "On the box",
    "wrongMeaning": "На коробке",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-Z02-001",
      "form": "box"
     }
    ],
    "grammar": [
     "G15.in",
     "G18.the"
    ],
    "scene": "Предмет внутри: передай факт карточки",
    "recognitionScene": "Предмет внутри",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "В сумке",
     "В комнате"
    ]
   }
  ]
 },
 "L-A06-002": {
  "word": "on",
  "cases": [
   {
    "expected": "On the chair",
    "meaning": "На стуле",
    "wrong": "Under the chair",
    "wrongMeaning": "Под стулом",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-009",
      "form": "chair"
     }
    ],
    "grammar": [
     "G15.on",
     "G18.the"
    ],
    "scene": "Предмет на поверхности: передай факт карточки",
    "recognitionScene": "Предмет на поверхности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "На столе",
     "На полке"
    ]
   },
   {
    "expected": "On the table",
    "meaning": "На столе",
    "wrong": "Under the table",
    "wrongMeaning": "Под столом",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-008",
      "form": "table"
     }
    ],
    "grammar": [
     "G15.on",
     "G18.the"
    ],
    "scene": "Предмет на поверхности: передай факт карточки",
    "recognitionScene": "Предмет на поверхности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "На стуле",
     "На полке"
    ]
   },
   {
    "expected": "On the shelf",
    "meaning": "На полке",
    "wrong": "Under the shelf",
    "wrongMeaning": "Под полкой",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K13-014",
      "form": "shelf"
     }
    ],
    "grammar": [
     "G15.on",
     "G18.the"
    ],
    "scene": "Предмет на поверхности: передай факт карточки",
    "recognitionScene": "Предмет на поверхности",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "На стуле",
     "На столе"
    ]
   }
  ]
 },
 "L-A06-003": {
  "word": "at",
  "cases": [
   {
    "expected": "At the bank",
    "meaning": "У банка",
    "wrong": "In the bank",
    "wrongMeaning": "Внутри банка",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-011",
      "form": "bank"
     }
    ],
    "grammar": [
     "G15.at",
     "G18.the"
    ],
    "scene": "Точка маршрута: передай факт карточки",
    "recognitionScene": "Точка маршрута",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "На вокзале",
     "В аэропорту"
    ]
   },
   {
    "expected": "At the station",
    "meaning": "На вокзале",
    "wrong": "Near the station",
    "wrongMeaning": "Рядом с вокзалом",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-001",
      "form": "station"
     }
    ],
    "grammar": [
     "G15.at",
     "G18.the"
    ],
    "scene": "Точка маршрута: передай факт карточки",
    "recognitionScene": "Точка маршрута",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "У банка",
     "В аэропорту"
    ]
   },
   {
    "expected": "At the airport",
    "meaning": "В аэропорту",
    "wrong": "Near the airport",
    "wrongMeaning": "Рядом с аэропортом",
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-A04-001",
      "form": "airport"
     }
    ],
    "grammar": [
     "G15.at",
     "G18.the"
    ],
    "scene": "Точка маршрута: передай факт карточки",
    "recognitionScene": "Точка маршрута",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "У банка",
     "На вокзале"
    ]
   }
  ]
 },
 "L-A06-006": {
  "word": "his",
  "cases": [
   {
    "expected": "His bag",
    "meaning": "Его сумка",
    "wrong": "Her bag",
    "wrongMeaning": "Её сумка",
    "lexical": [
     {
      "id": "L-P04-002",
      "form": "bag"
     }
    ],
    "grammar": [
     "G19.his"
    ],
    "scene": "Принадлежность мужчине: передай факт карточки",
    "recognitionScene": "Принадлежность мужчине",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Его паспорт",
     "Его зарядное устройство"
    ]
   },
   {
    "expected": "His passport",
    "meaning": "Его паспорт",
    "wrong": "Her passport",
    "wrongMeaning": "Её паспорт",
    "lexical": [
     {
      "id": "L-P04-003",
      "form": "passport"
     }
    ],
    "grammar": [
     "G19.his"
    ],
    "scene": "Принадлежность мужчине: передай факт карточки",
    "recognitionScene": "Принадлежность мужчине",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Его сумка",
     "Его зарядное устройство"
    ]
   },
   {
    "expected": "His charger",
    "meaning": "Его зарядное устройство",
    "wrong": "Her charger",
    "wrongMeaning": "Её зарядное устройство",
    "lexical": [
     {
      "id": "L-P05-003",
      "form": "charger"
     }
    ],
    "grammar": [
     "G19.his"
    ],
    "scene": "Принадлежность мужчине: передай факт карточки",
    "recognitionScene": "Принадлежность мужчине",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Его сумка",
     "Его паспорт"
    ]
   }
  ]
 },
 "L-A06-008": {
  "word": "its",
  "cases": [
   {
    "expected": "Its door",
    "meaning": "Его дверь (часть здания)",
    "wrong": "His door",
    "wrongMeaning": "Его личная дверь (мужчины)",
    "lexical": [
     {
      "id": "L-K04-006",
      "form": "door"
     }
    ],
    "grammar": [
     "G19.its"
    ],
    "scene": "Часть предмета: передай факт карточки",
    "recognitionScene": "Часть предмета",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Его окно (часть здания)",
     "Его ключ (от устройства)"
    ]
   },
   {
    "expected": "Its window",
    "meaning": "Его окно (часть здания)",
    "wrong": "Her window",
    "wrongMeaning": "Её личное окно (женщины)",
    "lexical": [
     {
      "id": "L-K04-007",
      "form": "window"
     }
    ],
    "grammar": [
     "G19.its"
    ],
    "scene": "Часть предмета: передай факт карточки",
    "recognitionScene": "Часть предмета",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Его дверь (часть здания)",
     "Его ключ (от устройства)"
    ]
   },
   {
    "expected": "Its key",
    "meaning": "Его ключ (от устройства)",
    "wrong": "My key",
    "wrongMeaning": "Мой ключ",
    "lexical": [
     {
      "id": "L-P04-004",
      "form": "key"
     }
    ],
    "grammar": [
     "G19.its"
    ],
    "scene": "Часть предмета: передай факт карточки",
    "recognitionScene": "Часть предмета",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Его дверь (часть здания)",
     "Его окно (часть здания)"
    ]
   }
  ]
 },
 "L-A02-005": {
  "word": "a",
  "cases": [
   {
    "expected": "A ticket",
    "meaning": "Один билет, не уточнённый",
    "wrong": "The ticket",
    "wrongMeaning": "Конкретный известный билет",
    "lexical": [
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Неопределённый предмет: передай факт карточки",
    "recognitionScene": "Неопределённый предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Одна сумка, не уточнённая",
     "Одна книга, не уточнённая"
    ]
   },
   {
    "expected": "A bag",
    "meaning": "Одна сумка, не уточнённая",
    "wrong": "The bag",
    "wrongMeaning": "Конкретная известная сумка",
    "lexical": [
     {
      "id": "L-P04-002",
      "form": "bag"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Неопределённый предмет: передай факт карточки",
    "recognitionScene": "Неопределённый предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один билет, не уточнённый",
     "Одна книга, не уточнённая"
    ]
   },
   {
    "expected": "A book",
    "meaning": "Одна книга, не уточнённая",
    "wrong": "The book",
    "wrongMeaning": "Конкретная известная книга",
    "lexical": [
     {
      "id": "L-P04-005",
      "form": "book"
     }
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Неопределённый предмет: передай факт карточки",
    "recognitionScene": "Неопределённый предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Один билет, не уточнённый",
     "Одна сумка, не уточнённая"
    ]
   }
  ]
 },
 "L-A02-006": {
  "word": "an",
  "cases": [
   {
    "expected": "An egg",
    "meaning": "Одно яйцо, не уточнённое",
    "wrong": "The egg",
    "wrongMeaning": "Конкретное известное яйцо",
    "lexical": [
     {
      "id": "L-K05-008",
      "form": "egg"
     }
    ],
    "grammar": [
     "G07.an"
    ],
    "scene": "Неопределённый предмет: передай факт карточки",
    "recognitionScene": "Неопределённый предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Одно яблоко, не уточнённое",
     "Один зонт, не уточнённый"
    ]
   },
   {
    "expected": "An apple",
    "meaning": "Одно яблоко, не уточнённое",
    "wrong": "The apple",
    "wrongMeaning": "Конкретное известное яблоко",
    "lexical": [
     {
      "id": "L-K05-015",
      "form": "apple"
     }
    ],
    "grammar": [
     "G07.an"
    ],
    "scene": "Неопределённый предмет: передай факт карточки",
    "recognitionScene": "Неопределённый предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Одно яйцо, не уточнённое",
     "Один зонт, не уточнённый"
    ]
   },
   {
    "expected": "An umbrella",
    "meaning": "Один зонт, не уточнённый",
    "wrong": "The umbrella",
    "wrongMeaning": "Конкретный известный зонт",
    "lexical": [
     {
      "id": "L-K04-001",
      "form": "umbrella"
     }
    ],
    "grammar": [
     "G07.an"
    ],
    "scene": "Неопределённый предмет: передай факт карточки",
    "recognitionScene": "Неопределённый предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Одно яйцо, не уточнённое",
     "Одно яблоко, не уточнённое"
    ]
   }
  ]
 },
 "L-A02-007": {
  "word": "the",
  "cases": [
   {
    "expected": "The passport",
    "meaning": "Конкретный известный паспорт",
    "wrong": "A passport",
    "wrongMeaning": "Некий паспорт",
    "lexical": [
     {
      "id": "L-P04-003",
      "form": "passport"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Известный предмет: передай факт карточки",
    "recognitionScene": "Известный предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Конкретный известный ключ",
     "Конкретное известное окно"
    ]
   },
   {
    "expected": "The key",
    "meaning": "Конкретный известный ключ",
    "wrong": "A key",
    "wrongMeaning": "Некий ключ",
    "lexical": [
     {
      "id": "L-P04-004",
      "form": "key"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Известный предмет: передай факт карточки",
    "recognitionScene": "Известный предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Конкретный известный паспорт",
     "Конкретное известное окно"
    ]
   },
   {
    "expected": "The window",
    "meaning": "Конкретное известное окно",
    "wrong": "A window",
    "wrongMeaning": "Некое окно",
    "lexical": [
     {
      "id": "L-K04-007",
      "form": "window"
     }
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Известный предмет: передай факт карточки",
    "recognitionScene": "Известный предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Конкретный известный паспорт",
     "Конкретный известный ключ"
    ]
   }
  ]
 },
 "L-A02-001": {
  "word": "this",
  "cases": [
   {
    "expected": "This key",
    "meaning": "Этот ключ рядом",
    "wrong": "That key",
    "wrongMeaning": "Тот ключ вдали",
    "lexical": [
     {
      "id": "L-P04-004",
      "form": "key"
     }
    ],
    "grammar": [
     "G06.this"
    ],
    "scene": "Ближний предмет: передай факт карточки",
    "recognitionScene": "Ближний предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Этот телефон рядом",
     "Эта книга рядом"
    ]
   },
   {
    "expected": "This phone",
    "meaning": "Этот телефон рядом",
    "wrong": "That phone",
    "wrongMeaning": "Тот телефон вдали",
    "lexical": [
     {
      "id": "L-P04-001",
      "form": "phone"
     }
    ],
    "grammar": [
     "G06.this"
    ],
    "scene": "Ближний предмет: передай факт карточки",
    "recognitionScene": "Ближний предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Этот ключ рядом",
     "Эта книга рядом"
    ]
   },
   {
    "expected": "This book",
    "meaning": "Эта книга рядом",
    "wrong": "That book",
    "wrongMeaning": "Та книга вдали",
    "lexical": [
     {
      "id": "L-P04-005",
      "form": "book"
     }
    ],
    "grammar": [
     "G06.this"
    ],
    "scene": "Ближний предмет: передай факт карточки",
    "recognitionScene": "Ближний предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Этот ключ рядом",
     "Этот телефон рядом"
    ]
   }
  ]
 },
 "L-A02-002": {
  "word": "that",
  "cases": [
   {
    "expected": "That bag",
    "meaning": "Та сумка вдали",
    "wrong": "This bag",
    "wrongMeaning": "Эта сумка рядом",
    "lexical": [
     {
      "id": "L-P04-002",
      "form": "bag"
     }
    ],
    "grammar": [
     "G06.that"
    ],
    "scene": "Дальний предмет: передай факт карточки",
    "recognitionScene": "Дальний предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Тот билет вдали",
     "Тот стул вдали"
    ]
   },
   {
    "expected": "That ticket",
    "meaning": "Тот билет вдали",
    "wrong": "This ticket",
    "wrongMeaning": "Этот билет рядом",
    "lexical": [
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G06.that"
    ],
    "scene": "Дальний предмет: передай факт карточки",
    "recognitionScene": "Дальний предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Та сумка вдали",
     "Тот стул вдали"
    ]
   },
   {
    "expected": "That chair",
    "meaning": "Тот стул вдали",
    "wrong": "This chair",
    "wrongMeaning": "Этот стул рядом",
    "lexical": [
     {
      "id": "L-K04-009",
      "form": "chair"
     }
    ],
    "grammar": [
     "G06.that"
    ],
    "scene": "Дальний предмет: передай факт карточки",
    "recognitionScene": "Дальний предмет",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Та сумка вдали",
     "Тот билет вдали"
    ]
   }
  ]
 },
 "L-A02-003": {
  "word": "these",
  "cases": [
   {
    "expected": "These keys",
    "meaning": "Эти ключи рядом",
    "wrong": "Those keys",
    "wrongMeaning": "Те ключи вдали",
    "lexical": [
     {
      "id": "L-P04-004",
      "form": "keys"
     }
    ],
    "grammar": [
     "G17.these",
     "G16.s"
    ],
    "scene": "Ближние предметы: передай факт карточки",
    "recognitionScene": "Ближние предметы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Эти книги рядом",
     "Эти билеты рядом"
    ]
   },
   {
    "expected": "These books",
    "meaning": "Эти книги рядом",
    "wrong": "Those books",
    "wrongMeaning": "Те книги вдали",
    "lexical": [
     {
      "id": "L-P04-005",
      "form": "books"
     }
    ],
    "grammar": [
     "G17.these",
     "G16.s"
    ],
    "scene": "Ближние предметы: передай факт карточки",
    "recognitionScene": "Ближние предметы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Эти ключи рядом",
     "Эти билеты рядом"
    ]
   },
   {
    "expected": "These tickets",
    "meaning": "Эти билеты рядом",
    "wrong": "Those tickets",
    "wrongMeaning": "Те билеты вдали",
    "lexical": [
     {
      "id": "L-P01-003",
      "form": "tickets"
     }
    ],
    "grammar": [
     "G17.these",
     "G16.s"
    ],
    "scene": "Ближние предметы: передай факт карточки",
    "recognitionScene": "Ближние предметы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Эти ключи рядом",
     "Эти книги рядом"
    ]
   }
  ]
 },
 "L-A01-003": {
  "word": "it",
  "cases": [
   {
    "expected": "It is heavy",
    "meaning": "Он тяжёлый (предмет)",
    "wrong": "It is light",
    "wrongMeaning": "Он лёгкий (предмет)",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-U04-002",
      "form": "heavy"
     }
    ],
    "grammar": [
     "G04.itref",
     "G21.pred"
    ],
    "scene": "Свойство предмета: передай факт карточки",
    "recognitionScene": "Свойство предмета",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Он маленький (предмет)",
     "Он чистый (предмет)"
    ]
   },
   {
    "expected": "It is small",
    "meaning": "Он маленький (предмет)",
    "wrong": "It is big",
    "wrongMeaning": "Он большой (предмет)",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-K08-012",
      "form": "small"
     }
    ],
    "grammar": [
     "G04.itref",
     "G21.pred"
    ],
    "scene": "Свойство предмета: передай факт карточки",
    "recognitionScene": "Свойство предмета",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Он тяжёлый (предмет)",
     "Он чистый (предмет)"
    ]
   },
   {
    "expected": "It is clean",
    "meaning": "Он чистый (предмет)",
    "wrong": "It is dirty",
    "wrongMeaning": "Он грязный (предмет)",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-H01-010",
      "form": "clean"
     }
    ],
    "grammar": [
     "G04.itref",
     "G21.pred"
    ],
    "scene": "Свойство предмета: передай факт карточки",
    "recognitionScene": "Свойство предмета",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Он тяжёлый (предмет)",
     "Он маленький (предмет)"
    ]
   }
  ]
 },
 "L-A01-005": {
  "word": "we",
  "cases": [
   {
    "expected": "We are tired",
    "meaning": "Мы устали",
    "wrong": "They are tired",
    "wrongMeaning": "Они устали",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "are"
     },
     {
      "id": "L-K08-021",
      "form": "tired"
     }
    ],
    "grammar": [
     "G05.we",
     "G21.pred"
    ],
    "scene": "Состояние группы: передай факт карточки",
    "recognitionScene": "Состояние группы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мы готовы",
     "Мы голодны"
    ]
   },
   {
    "expected": "We are ready",
    "meaning": "Мы готовы",
    "wrong": "They are ready",
    "wrongMeaning": "Они готовы",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "are"
     },
     {
      "id": "L-K08-020",
      "form": "ready"
     }
    ],
    "grammar": [
     "G05.we",
     "G21.pred"
    ],
    "scene": "Состояние группы: передай факт карточки",
    "recognitionScene": "Состояние группы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мы устали",
     "Мы голодны"
    ]
   },
   {
    "expected": "We are hungry",
    "meaning": "Мы голодны",
    "wrong": "They are hungry",
    "wrongMeaning": "Они голодны",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "are"
     },
     {
      "id": "L-K08-022",
      "form": "hungry"
     }
    ],
    "grammar": [
     "G05.we",
     "G21.pred"
    ],
    "scene": "Состояние группы: передай факт карточки",
    "recognitionScene": "Состояние группы",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мы устали",
     "Мы готовы"
    ]
   }
  ]
 },
 "L-A01-007": {
  "word": "be",
  "cases": [
   {
    "expected": "You must be ready",
    "meaning": "Вы должны быть готовы",
    "wrong": "You must be careful",
    "wrongMeaning": "Вы должны быть осторожны",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-E02-004",
      "form": "must"
     },
     {
      "id": "L-K08-020",
      "form": "ready"
     }
    ],
    "grammar": [
     "G63.must"
    ],
    "scene": "Необходимое состояние: передай факт карточки",
    "recognitionScene": "Необходимое состояние",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Мы должны быть тихими",
     "Я должен быть осторожным"
    ]
   },
   {
    "expected": "We must be quiet",
    "meaning": "Мы должны быть тихими",
    "wrong": "We must be careful",
    "wrongMeaning": "Мы должны быть осторожными",
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-E02-004",
      "form": "must"
     },
     {
      "id": "L-K08-014",
      "form": "quiet"
     }
    ],
    "grammar": [
     "G63.must"
    ],
    "scene": "Необходимое состояние: передай факт карточки",
    "recognitionScene": "Необходимое состояние",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы должны быть готовы",
     "Я должен быть осторожным"
    ]
   },
   {
    "expected": "I must be careful",
    "meaning": "Я должен быть осторожным",
    "wrong": "I must be quiet",
    "wrongMeaning": "Я должен быть тихим",
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-E02-004",
      "form": "must"
     },
     {
      "id": "L-K13-033",
      "form": "careful"
     }
    ],
    "grammar": [
     "G63.must"
    ],
    "scene": "Необходимое состояние: передай факт карточки",
    "recognitionScene": "Необходимое состояние",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы должны быть готовы",
     "Мы должны быть тихими"
    ]
   }
  ]
 },
 "L-A08-004": {
  "word": "I'd like",
  "cases": [
   {
    "expected": "I'd like a cup",
    "meaning": "Я хотел бы чашку",
    "wrong": "I'd like a glass",
    "wrongMeaning": "Я хотел бы стакан",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K05-024",
      "form": "cup"
     }
    ],
    "grammar": [
     "G32.noun",
     "G07.a"
    ],
    "scene": "Вежливый заказ: передай факт карточки",
    "recognitionScene": "Вежливый заказ",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я хотел бы сэндвич",
     "Я хотел бы немного риса"
    ]
   },
   {
    "expected": "I'd like a sandwich",
    "meaning": "Я хотел бы сэндвич",
    "wrong": "I'd like a salad",
    "wrongMeaning": "Я хотел бы салат",
    "lexical": [
     {
      "id": "L-A02-005",
      "form": "a"
     },
     {
      "id": "L-K05-018",
      "form": "sandwich"
     }
    ],
    "grammar": [
     "G32.noun",
     "G07.a"
    ],
    "scene": "Вежливый заказ: передай факт карточки",
    "recognitionScene": "Вежливый заказ",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я хотел бы чашку",
     "Я хотел бы немного риса"
    ]
   },
   {
    "expected": "I'd like some rice",
    "meaning": "Я хотел бы немного риса",
    "wrong": "I'd like some soup",
    "wrongMeaning": "Я хотел бы немного супа",
    "lexical": [
     {
      "id": "L-R02-001",
      "form": "some"
     },
     {
      "id": "L-K05-007",
      "form": "rice"
     }
    ],
    "grammar": [
     "G32.noun"
    ],
    "scene": "Вежливый заказ: передай факт карточки",
    "recognitionScene": "Вежливый заказ",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Я хотел бы чашку",
     "Я хотел бы сэндвич"
    ]
   }
  ]
 },
 "L-A08-001": {
  "word": "do",
  "cases": [
   {
    "expected": "Do you work here?",
    "meaning": "Вы работаете здесь?",
    "wrong": "Do you study here?",
    "wrongMeaning": "Вы учитесь здесь?",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-006",
      "form": "work"
     },
     {
      "id": "L-A01-008",
      "form": "here"
     }
    ],
    "grammar": [
     "G26.question"
    ],
    "scene": "Вопрос о действии: передай факт карточки",
    "recognitionScene": "Вопрос о действии",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы водите машину?",
     "Вы говорите по-английски?"
    ]
   },
   {
    "expected": "Do you drive?",
    "meaning": "Вы водите машину?",
    "wrong": "Do you walk?",
    "wrongMeaning": "Вы ходите пешком?",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-012",
      "form": "drive"
     }
    ],
    "grammar": [
     "G26.question"
    ],
    "scene": "Вопрос о действии: передай факт карточки",
    "recognitionScene": "Вопрос о действии",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы работаете здесь?",
     "Вы говорите по-английски?"
    ]
   },
   {
    "expected": "Do you speak English?",
    "meaning": "Вы говорите по-английски?",
    "wrong": "Do you speak Russian?",
    "wrongMeaning": "Вы говорите по-русски?",
    "lexical": [
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-010",
      "form": "speak"
     },
     {
      "id": "L-U03-002",
      "form": "English"
     }
    ],
    "grammar": [
     "G26.question"
    ],
    "scene": "Вопрос о действии: передай факт карточки",
    "recognitionScene": "Вопрос о действии",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Вы работаете здесь?",
     "Вы водите машину?"
    ]
   }
  ]
 },
 "L-A03-001": {
  "word": "what",
  "cases": [
   {
    "expected": "What is this?",
    "meaning": "Что это (ближний предмет)?",
    "wrong": "What is that?",
    "wrongMeaning": "Что то (дальний предмет)?",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-A02-001",
      "form": "this"
     }
    ],
    "grammar": [
     "G13.what"
    ],
    "scene": "Уточнение предмета: передай факт карточки",
    "recognitionScene": "Уточнение предмета",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Что вам нужно?",
     "Что вы покупаете?"
    ]
   },
   {
    "expected": "What do you need?",
    "meaning": "Что вам нужно?",
    "wrong": "What do you want?",
    "wrongMeaning": "Что вы хотите?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-P07-001",
      "form": "need"
     }
    ],
    "grammar": [
     "G13.what",
     "G26.question"
    ],
    "scene": "Уточнение предмета: передай факт карточки",
    "recognitionScene": "Уточнение предмета",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Что это (ближний предмет)?",
     "Что вы покупаете?"
    ]
   },
   {
    "expected": "What do you buy?",
    "meaning": "Что вы покупаете?",
    "wrong": "What do you sell?",
    "wrongMeaning": "Что вы продаёте?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-028",
      "form": "buy"
     }
    ],
    "grammar": [
     "G13.what",
     "G26.question"
    ],
    "scene": "Уточнение предмета: передай факт карточки",
    "recognitionScene": "Уточнение предмета",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Что это (ближний предмет)?",
     "Что вам нужно?"
    ]
   }
  ]
 },
 "L-A03-002": {
  "word": "where",
  "cases": [
   {
    "expected": "Where do you work?",
    "meaning": "Где вы работаете?",
    "wrong": "Where do you study?",
    "wrongMeaning": "Где вы учитесь?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-006",
      "form": "work"
     }
    ],
    "grammar": [
     "G28.where",
     "G26.question"
    ],
    "scene": "Уточнение места: передай факт карточки",
    "recognitionScene": "Уточнение места",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Где вы живёте?",
     "Где банк?"
    ]
   },
   {
    "expected": "Where do you live?",
    "meaning": "Где вы живёте?",
    "wrong": "Where do you stay?",
    "wrongMeaning": "Где вы останавливаетесь?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-Z02-006",
      "form": "live"
     }
    ],
    "grammar": [
     "G28.where",
     "G26.question"
    ],
    "scene": "Уточнение места: передай факт карточки",
    "recognitionScene": "Уточнение места",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Где вы работаете?",
     "Где банк?"
    ]
   },
   {
    "expected": "Where is the bank?",
    "meaning": "Где банк?",
    "wrong": "Where is the hotel?",
    "wrongMeaning": "Где гостиница?",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K07-011",
      "form": "bank"
     }
    ],
    "grammar": [
     "G28.where",
     "G18.the"
    ],
    "scene": "Уточнение места: передай факт карточки",
    "recognitionScene": "Уточнение места",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Где вы работаете?",
     "Где вы живёте?"
    ]
   }
  ]
 },
 "L-A03-003": {
  "word": "who",
  "cases": [
   {
    "expected": "Who is he?",
    "meaning": "Кто он?",
    "wrong": "Who is she?",
    "wrongMeaning": "Кто она?",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-A01-001",
      "form": "he"
     }
    ],
    "grammar": [
     "G13.who"
    ],
    "scene": "Уточнение человека: передай факт карточки",
    "recognitionScene": "Уточнение человека",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Кто они?",
     "Кто водитель?"
    ]
   },
   {
    "expected": "Who are they?",
    "meaning": "Кто они?",
    "wrong": "Who are you?",
    "wrongMeaning": "Кто вы?",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "are"
     },
     {
      "id": "L-A01-006",
      "form": "they"
     }
    ],
    "grammar": [
     "G13.who"
    ],
    "scene": "Уточнение человека: передай факт карточки",
    "recognitionScene": "Уточнение человека",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Кто он?",
     "Кто водитель?"
    ]
   },
   {
    "expected": "Who is the driver?",
    "meaning": "Кто водитель?",
    "wrong": "Who is the teacher?",
    "wrongMeaning": "Кто учитель?",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K09-004",
      "form": "driver"
     }
    ],
    "grammar": [
     "G13.who",
     "G18.the"
    ],
    "scene": "Уточнение человека: передай факт карточки",
    "recognitionScene": "Уточнение человека",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Кто он?",
     "Кто они?"
    ]
   }
  ]
 },
 "L-A03-004": {
  "word": "when",
  "cases": [
   {
    "expected": "When do you leave?",
    "meaning": "Когда вы уезжаете?",
    "wrong": "When do you arrive?",
    "wrongMeaning": "Когда вы приезжаете?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-021",
      "form": "leave"
     }
    ],
    "grammar": [
     "G28.when",
     "G26.question"
    ],
    "scene": "Уточнение времени: передай факт карточки",
    "recognitionScene": "Уточнение времени",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Когда вы работаете?",
     "Когда вы звоните?"
    ]
   },
   {
    "expected": "When do you work?",
    "meaning": "Когда вы работаете?",
    "wrong": "When do you study?",
    "wrongMeaning": "Когда вы учитесь?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-U06-006",
      "form": "work"
     }
    ],
    "grammar": [
     "G28.when",
     "G26.question"
    ],
    "scene": "Уточнение времени: передай факт карточки",
    "recognitionScene": "Уточнение времени",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Когда вы уезжаете?",
     "Когда вы звоните?"
    ]
   },
   {
    "expected": "When do you call?",
    "meaning": "Когда вы звоните?",
    "wrong": "When do you pay?",
    "wrongMeaning": "Когда вы платите?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-031",
      "form": "call"
     }
    ],
    "grammar": [
     "G28.when",
     "G26.question"
    ],
    "scene": "Уточнение времени: передай факт карточки",
    "recognitionScene": "Уточнение времени",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Когда вы уезжаете?",
     "Когда вы работаете?"
    ]
   }
  ]
 },
 "L-A03-005": {
  "word": "why",
  "cases": [
   {
    "expected": "Why do you wait?",
    "meaning": "Почему вы ждёте?",
    "wrong": "When do you wait?",
    "wrongMeaning": "Когда вы ждёте?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-021",
      "form": "wait"
     }
    ],
    "grammar": [
     "G28.why",
     "G26.question"
    ],
    "scene": "Уточнение причины: передай факт карточки",
    "recognitionScene": "Уточнение причины",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Почему вы путешествуете?",
     "Почему вы уходите?"
    ]
   },
   {
    "expected": "Why do you travel?",
    "meaning": "Почему вы путешествуете?",
    "wrong": "When do you travel?",
    "wrongMeaning": "Когда вы путешествуете?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-019",
      "form": "travel"
     }
    ],
    "grammar": [
     "G28.why",
     "G26.question"
    ],
    "scene": "Уточнение причины: передай факт карточки",
    "recognitionScene": "Уточнение причины",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Почему вы ждёте?",
     "Почему вы уходите?"
    ]
   },
   {
    "expected": "Why do you leave?",
    "meaning": "Почему вы уходите?",
    "wrong": "When do you leave?",
    "wrongMeaning": "Когда вы уходите?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-021",
      "form": "leave"
     }
    ],
    "grammar": [
     "G28.why",
     "G26.question"
    ],
    "scene": "Уточнение причины: передай факт карточки",
    "recognitionScene": "Уточнение причины",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Почему вы ждёте?",
     "Почему вы путешествуете?"
    ]
   }
  ]
 },
 "L-A03-006": {
  "word": "how",
  "cases": [
   {
    "expected": "How do you pay?",
    "meaning": "Как вы платите?",
    "wrong": "When do you pay?",
    "wrongMeaning": "Когда вы платите?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K02-029",
      "form": "pay"
     }
    ],
    "grammar": [
     "G28.how",
     "G26.question"
    ],
    "scene": "Уточнение способа: передай факт карточки",
    "recognitionScene": "Уточнение способа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Как вы путешествуете?",
     "Как вы учитесь?"
    ]
   },
   {
    "expected": "How do you travel?",
    "meaning": "Как вы путешествуете?",
    "wrong": "When do you travel?",
    "wrongMeaning": "Когда вы путешествуете?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-019",
      "form": "travel"
     }
    ],
    "grammar": [
     "G28.how",
     "G26.question"
    ],
    "scene": "Уточнение способа: передай факт карточки",
    "recognitionScene": "Уточнение способа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Как вы платите?",
     "Как вы учитесь?"
    ]
   },
   {
    "expected": "How do you study?",
    "meaning": "Как вы учитесь?",
    "wrong": "When do you study?",
    "wrongMeaning": "Когда вы учитесь?",
    "lexical": [
     {
      "id": "L-A08-001",
      "form": "do"
     },
     {
      "id": "L-P06-002",
      "form": "you"
     },
     {
      "id": "L-K09-006",
      "form": "study"
     }
    ],
    "grammar": [
     "G28.how",
     "G26.question"
    ],
    "scene": "Уточнение способа: передай факт карточки",
    "recognitionScene": "Уточнение способа",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Как вы платите?",
     "Как вы путешествуете?"
    ]
   }
  ]
 },
 "L-A03-007": {
  "word": "which",
  "cases": [
   {
    "expected": "Which ticket?",
    "meaning": "Который из билетов?",
    "wrong": "Which key?",
    "wrongMeaning": "Который из ключей?",
    "lexical": [
     {
      "id": "L-P01-003",
      "form": "ticket"
     }
    ],
    "grammar": [
     "G13.which"
    ],
    "scene": "Выбор из вариантов: передай факт карточки",
    "recognitionScene": "Выбор из вариантов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Который из номеров?",
     "Которое из пальто?"
    ]
   },
   {
    "expected": "Which room?",
    "meaning": "Который из номеров?",
    "wrong": "Which bag?",
    "wrongMeaning": "Которая из сумок?",
    "lexical": [
     {
      "id": "L-U06-017",
      "form": "room"
     }
    ],
    "grammar": [
     "G13.which"
    ],
    "scene": "Выбор из вариантов: передай факт карточки",
    "recognitionScene": "Выбор из вариантов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Который из билетов?",
     "Которое из пальто?"
    ]
   },
   {
    "expected": "Which coat?",
    "meaning": "Которое из пальто?",
    "wrong": "Which jacket?",
    "wrongMeaning": "Которая из курток?",
    "lexical": [
     {
      "id": "L-K08-001",
      "form": "coat"
     }
    ],
    "grammar": [
     "G13.which"
    ],
    "scene": "Выбор из вариантов: передай факт карточки",
    "recognitionScene": "Выбор из вариантов",
    "accepted": [],
    "alternatives": [],
    "extraDistractors": [
     "Который из билетов?",
     "Который из номеров?"
    ]
   }
  ]
 },

 "L-E02-001": {
  "word": "will",
  "cases": [
   {
    "expected": "I will help her",
    "meaning": "Я ей помогу (обещание)",
    "wrong": "I will call her",
    "wrongMeaning": "Я ей позвоню",
    "lexical": [
     "L-P06-001",
     "L-K02-020",
     "L-A07-004"
    ],
    "grammar": [
     "G60.will",
     "G33.her"
    ],
    "scene": "Герой обещает помочь Анне",
    "recognitionScene": "Разговор о дальнейших действиях",
    "extraDistractors": [
     "Я ему помогу",
     "Я ему позвоню"
    ],
    "accepted": [],
    "alternatives": [
     "I'll help her"
    ]
   },
   {
    "expected": "We will pay",
    "meaning": "Мы заплатим (решение сейчас)",
    "wrong": "We will wait",
    "wrongMeaning": "Мы подождём",
    "lexical": [
     "L-A01-005",
     "L-K02-029"
    ],
    "grammar": [
     "G60.will"
    ],
    "scene": "В кафе герой и спутник решают оплатить счёт",
    "recognitionScene": "Разговор в кафе",
    "extraDistractors": [
     "Мы уйдём",
     "Мы уже заплатили"
    ],
    "accepted": [],
    "alternatives": [
     "We'll pay"
    ]
   },
   {
    "expected": "I will call him",
    "meaning": "Я ему позвоню (обещание)",
    "wrong": "I will help him",
    "wrongMeaning": "Я ему помогу",
    "lexical": [
     "L-P06-001",
     "L-K02-031",
     "L-A07-003"
    ],
    "grammar": [
     "G60.will",
     "G33.him"
    ],
    "scene": "Герой обещает позвонить Максу",
    "recognitionScene": "Разговор о связи с другом",
    "extraDistractors": [
     "Я ей позвоню",
     "Я ей помогу"
    ],
    "accepted": [],
    "alternatives": [
     "I'll call him"
    ]
   }
  ]
 },
 "L-E02-002": {
  "word": "could",
  "cases": [
   {
    "expected": "Could you close the door?",
    "meaning": "Не могли бы вы закрыть дверь?",
    "wrong": "Could you open the door?",
    "wrongMeaning": "Не могли бы вы открыть дверь?",
    "lexical": [
     "L-P06-002",
     "L-K02-025",
     "L-A02-007",
     "L-K04-006"
    ],
    "grammar": [
     "G61.you",
     "G18.the"
    ],
    "scene": "Сквозняк: вежливо попроси закрыть дверь",
    "recognitionScene": "Разговор в помещении",
    "extraDistractors": [
     "Не могли бы вы закрыть окно?",
     "Не могли бы вы открыть окно?"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "Could you check the address?",
    "meaning": "Не могли бы вы проверить адрес?",
    "wrong": "Could you change the address?",
    "wrongMeaning": "Не могли бы вы изменить адрес?",
    "lexical": [
     "L-P06-002",
     "L-E01-005",
     "L-A02-007",
     "L-K01-002"
    ],
    "grammar": [
     "G61.you",
     "G18.the"
    ],
    "scene": "При оформлении заказа попроси сотрудника сверить адрес",
    "recognitionScene": "Разговор об оформлении заказа",
    "extraDistractors": [
     "Не могли бы вы проверить номер?",
     "Не могли бы вы изменить номер?"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "Could you repeat the question?",
    "meaning": "Не могли бы вы повторить вопрос?",
    "wrong": "Could you answer the question?",
    "wrongMeaning": "Не могли бы вы ответить на вопрос?",
    "lexical": [
     "L-P06-002",
     "L-U01-008",
     "L-A02-007",
     "L-U03-005"
    ],
    "grammar": [
     "G61.you",
     "G18.the"
    ],
    "scene": "На встрече не расслышали вопрос: попроси повторить его",
    "recognitionScene": "Разговор на встрече",
    "extraDistractors": [
     "Не могли бы вы повторить номер?",
     "Не могли бы вы ответить на звонок?"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-E02-003": {
  "word": "have to",
  "cases": [
   {
    "expected": "I have to show the ticket",
    "meaning": "Я обязан показать билет (по правилам)",
    "wrong": "I have to buy the ticket",
    "wrongMeaning": "Я обязан купить билет",
    "lexical": [
     "L-P06-001",
     "L-U01-004",
     "L-A02-007",
     "L-P01-003"
    ],
    "grammar": [
     "G62.have",
     "G18.the"
    ],
    "scene": "Перед посадкой правила требуют предъявить билет",
    "recognitionScene": "Разговор о правилах поездки",
    "extraDistractors": [
     "Я обязан показать паспорт",
     "Я обязан купить паспорт"
    ],
    "accepted": [],
    "alternatives": [
     "I must show the ticket"
    ]
   },
   {
    "expected": "We have to leave",
    "meaning": "Мы обязаны уйти (по условиям)",
    "wrong": "We have to stay",
    "wrongMeaning": "Мы обязаны остаться",
    "lexical": [
     "L-A01-005",
     "L-K09-021"
    ],
    "grammar": [
     "G62.have"
    ],
    "scene": "Помещение закрывается: по правилам нужно уйти вместе со спутником",
    "recognitionScene": "Разговор о режиме работы",
    "extraDistractors": [
     "Мы можем уйти",
     "Мы можем остаться"
    ],
    "accepted": [],
    "alternatives": [
     "We must leave"
    ]
   },
   {
    "expected": "I have to return the key",
    "meaning": "Я обязан вернуть ключ",
    "wrong": "I have to return the book",
    "wrongMeaning": "Я обязан вернуть книгу",
    "lexical": [
     "L-P06-001",
     "L-E09-021",
     "L-A02-007",
     "L-P04-004"
    ],
    "grammar": [
     "G62.have",
     "G18.the"
    ],
    "scene": "При выезде договор требует вернуть ключ",
    "recognitionScene": "Разговор об условиях выезда",
    "extraDistractors": [
     "Я обязан купить ключ",
     "Я обязан купить книгу"
    ],
    "accepted": [],
    "alternatives": [
     "I must return the key"
    ]
   }
  ]
 },
 "L-E02-004": {
  "word": "must",
  "cases": [
   {
    "expected": "You must wait",
    "meaning": "Вы обязаны ждать (строгое правило)",
    "wrong": "You must leave",
    "wrongMeaning": "Вы обязаны уйти",
    "lexical": [
     "L-P06-002",
     "L-K02-021"
    ],
    "grammar": [
     "G63.must"
    ],
    "scene": "Сотрудник сообщает о строгом требовании оставаться в ожидании",
    "recognitionScene": "Разговор с сотрудником",
    "extraDistractors": [
     "Вы можете ждать",
     "Вы можете уйти"
    ],
    "accepted": [],
    "alternatives": [
     "You have to wait"
    ]
   },
   {
    "expected": "You must show the passport",
    "meaning": "Вы обязаны предъявить паспорт",
    "wrong": "You must show the ticket",
    "wrongMeaning": "Вы обязаны предъявить билет",
    "lexical": [
     "L-P06-002",
     "L-U01-004",
     "L-A02-007",
     "L-P04-003"
    ],
    "grammar": [
     "G63.must",
     "G18.the"
    ],
    "scene": "Правила контроля: сотрудник требует показать паспорт",
    "recognitionScene": "Разговор у контрольного пункта",
    "extraDistractors": [
     "Вы можете предъявить паспорт",
     "Вы можете предъявить билет"
    ],
    "accepted": [],
    "alternatives": [
     "You have to show the passport"
    ]
   },
   {
    "expected": "You must close the window",
    "meaning": "Вы обязаны закрыть окно",
    "wrong": "You must open the window",
    "wrongMeaning": "Вы обязаны открыть окно",
    "lexical": [
     "L-P06-002",
     "L-K02-025",
     "L-A02-007",
     "L-K04-007"
    ],
    "grammar": [
     "G63.must",
     "G18.the"
    ],
    "scene": "Перед уходом обязательное правило помещения — закрыть окно",
    "recognitionScene": "Разговор о правилах помещения",
    "extraDistractors": [
     "Вы можете закрыть окно",
     "Вы можете открыть окно"
    ],
    "accepted": [],
    "alternatives": [
     "You have to close the window"
    ]
   }
  ]
 },
 "L-E02-005": {
  "word": "should",
  "cases": [
   {
    "expected": "You should check the number",
    "meaning": "Вам следует проверить номер (совет)",
    "wrong": "You should change the number",
    "wrongMeaning": "Вам следует изменить номер",
    "lexical": [
     "L-P06-002",
     "L-E01-005",
     "L-A02-007",
     "L-T01-005"
    ],
    "grammar": [
     "G64.should",
     "G18.the"
    ],
    "scene": "Друг сомневается в номере брони; посоветуй сверить номер",
    "recognitionScene": "Разговор о бронировании",
    "extraDistractors": [
     "Вам следует проверить адрес",
     "Вам следует изменить адрес"
    ],
    "accepted": [],
    "alternatives": [
     "You ought to check the number"
    ]
   },
   {
    "expected": "You should call him",
    "meaning": "Вам стоит позвонить ему",
    "wrong": "You should call her",
    "wrongMeaning": "Вам стоит позвонить ей",
    "lexical": [
     "L-P06-002",
     "L-K02-031",
     "L-A07-003"
    ],
    "grammar": [
     "G64.should",
     "G33.him"
    ],
    "scene": "Макс знает ответ: посоветуй позвонить Максу",
    "recognitionScene": "Разговор о связи с другом",
    "extraDistractors": [
     "Вам стоит подождать его",
     "Вам стоит подождать её"
    ],
    "accepted": [],
    "alternatives": [
     "You ought to call him"
    ]
   },
   {
    "expected": "You should read the message",
    "meaning": "Вам следует прочитать сообщение",
    "wrong": "You should write the message",
    "wrongMeaning": "Вам следует написать сообщение",
    "lexical": [
     "L-P06-002",
     "L-K09-008",
     "L-A02-007",
     "L-U03-006"
    ],
    "grammar": [
     "G64.should",
     "G18.the"
    ],
    "scene": "Пришло важное сообщение: посоветуй прочитать его",
    "recognitionScene": "Разговор о сообщениях",
    "extraDistractors": [
     "Вам следует прочитать книгу",
     "Вам следует написать книгу"
    ],
    "accepted": [],
    "alternatives": [
     "You ought to read the message"
    ]
   }
  ]
 },
 "L-E02-006": {
  "word": "need to",
  "cases": [
   {
    "expected": "I need to change the booking",
    "meaning": "Мне нужно изменить бронь",
    "wrong": "I need to cancel the booking",
    "wrongMeaning": "Мне нужно отменить бронь",
    "lexical": [
     "L-P06-001",
     "L-E01-002",
     "L-A02-007",
     "L-E01-016"
    ],
    "grammar": [
     "G65.need",
     "G18.the"
    ],
    "scene": "Изменились планы: сообщи о необходимости изменить бронь",
    "recognitionScene": "Разговор о планах",
    "extraDistractors": [
     "Мне нужно изменить адрес",
     "Мне нужно отменить поездку"
    ],
    "accepted": [],
    "alternatives": [
     "I have to change the booking"
    ]
   },
   {
    "expected": "We need to find the station",
    "meaning": "Нам нужно найти вокзал",
    "wrong": "We need to find the hotel",
    "wrongMeaning": "Нам нужно найти гостиницу",
    "lexical": [
     "L-A01-005",
     "L-K02-026",
     "L-A02-007",
     "L-K07-001"
    ],
    "grammar": [
     "G65.need",
     "G18.the"
    ],
    "scene": "Герой со спутником ищут вокзал: сообщи о необходимости найти его",
    "recognitionScene": "Разговор о маршруте",
    "extraDistractors": [
     "Нам нужно найти аптеку",
     "Нам нужно найти остановку"
    ],
    "accepted": [],
    "alternatives": [
     "We have to find the station"
    ]
   },
   {
    "expected": "I need to write the address",
    "meaning": "Мне нужно записать адрес",
    "wrong": "I need to read the address",
    "wrongMeaning": "Мне нужно прочитать адрес",
    "lexical": [
     "L-P06-001",
     "L-K09-009",
     "L-A02-007",
     "L-K01-002"
    ],
    "grammar": [
     "G65.need",
     "G18.the"
    ],
    "scene": "Для анкеты необходимо записать адрес",
    "recognitionScene": "Разговор об анкете",
    "extraDistractors": [
     "Мне нужно записать номер",
     "Мне нужно прочитать номер"
    ],
    "accepted": [],
    "alternatives": [
     "I have to write the address"
    ]
   }
  ]
 },
 "L-E02-007": {
  "word": "want to",
  "cases": [
   {
    "expected": "I want to visit the museum",
    "meaning": "Я хочу посетить музей",
    "wrong": "I want to visit the park",
    "wrongMeaning": "Я хочу посетить парк",
    "lexical": [
     "L-P06-001",
     "L-K09-017",
     "L-A02-007",
     "L-K07-017"
    ],
    "grammar": [
     "G65.want",
     "G18.the"
    ],
    "scene": "Выбор досуга: герой хочет пойти в музей",
    "recognitionScene": "Разговор о досуге",
    "extraDistractors": [
     "Я хочу посетить библиотеку",
     "Я хочу посетить рынок"
    ],
    "accepted": [],
    "alternatives": [
     "I'd like to visit the museum"
    ]
   },
   {
    "expected": "We want to buy a ticket",
    "meaning": "Мы хотим купить билет",
    "wrong": "We want to buy a book",
    "wrongMeaning": "Мы хотим купить книгу",
    "lexical": [
     "L-A01-005",
     "L-K02-028",
     "L-A02-005",
     "L-P01-003"
    ],
    "grammar": [
     "G65.want",
     "G07.a"
    ],
    "scene": "Герой и спутник намерены купить билет",
    "recognitionScene": "Разговор о покупках",
    "extraDistractors": [
     "Мы хотим купить сумку",
     "Мы хотим купить карту"
    ],
    "accepted": [],
    "alternatives": [
     "We would like to buy a ticket"
    ]
   },
   {
    "expected": "I want to meet my friend",
    "meaning": "Я хочу встретиться со своим другом",
    "wrong": "I want to call my friend",
    "wrongMeaning": "Я хочу позвонить своему другу",
    "lexical": [
     "L-P06-001",
     "L-K01-008",
     "L-P06-003",
     "L-K01-004"
    ],
    "grammar": [
     "G65.want",
     "G02.my"
    ],
    "scene": "Герой хочет лично увидеться с другом",
    "recognitionScene": "Разговор о встрече",
    "extraDistractors": [
     "Я хочу встретиться с учителем",
     "Я хочу позвонить учителю"
    ],
    "accepted": [],
    "alternatives": [
     "I'd like to meet my friend"
    ]
   }
  ]
 },
 "L-E02-008": {
  "word": "I'd like to",
  "cases": [
   {
    "expected": "I'd like to book a room",
    "meaning": "Я хотел бы забронировать номер",
    "wrong": "I'd like to see a room",
    "wrongMeaning": "Я хотел бы посмотреть номер",
    "lexical": [
     "L-E01-001",
     "L-A02-005",
     "L-U06-017"
    ],
    "grammar": [
     "G66.to",
     "G07.a"
    ],
    "scene": "У стойки гостиницы вежливо сообщи о желании забронировать номер",
    "recognitionScene": "Разговор с администратором",
    "extraDistractors": [
     "Я хотел бы забронировать билет",
     "Я хотел бы посмотреть билет"
    ],
    "accepted": [
     "I would like to book a room"
    ],
    "alternatives": []
   },
   {
    "expected": "I'd like to change my address",
    "meaning": "Я хотел бы изменить свой адрес",
    "wrong": "I'd like to check my address",
    "wrongMeaning": "Я хотел бы проверить свой адрес",
    "lexical": [
     "L-E01-002",
     "L-P06-003",
     "L-K01-002"
    ],
    "grammar": [
     "G66.to",
     "G02.my"
    ],
    "scene": "В службе поддержки вежливо сообщи о желании изменить адрес",
    "recognitionScene": "Разговор со службой поддержки",
    "extraDistractors": [
     "Я хотел бы изменить свой номер",
     "Я хотел бы проверить свой номер"
    ],
    "accepted": [
     "I would like to change my address"
    ],
    "alternatives": []
   },
   {
    "expected": "I'd like to ask a question",
    "meaning": "Я хотел бы задать вопрос",
    "wrong": "I'd like to answer a question",
    "wrongMeaning": "Я хотел бы ответить на вопрос",
    "lexical": [
     "L-K02-017",
     "L-A02-005",
     "L-U03-005"
    ],
    "grammar": [
     "G66.to",
     "G07.a"
    ],
    "scene": "На встрече вежливо сообщи о желании задать вопрос",
    "recognitionScene": "Разговор на встрече",
    "extraDistractors": [
     "Я хотел бы задать ещё один вопрос",
     "Я хотел бы ответить на два вопроса"
    ],
    "accepted": [
     "I would like to ask a question"
    ],
    "alternatives": []
   }
  ]
 },
 "L-C03-003": {
  "word": "at",
  "cases": [
   {
    "expected": "At five",
    "meaning": "В пять часов",
    "wrong": "Until five",
    "wrongMeaning": "До пяти часов",
    "lexical": [
     "L-P10-006"
    ],
    "grammar": [
     "G42.at"
    ],
    "scene": "Время регистрации: 05:00",
    "recognitionScene": "Сверка времени регистрации",
    "extraDistractors": [
     "После пяти часов",
     "В девять часов"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "At eleven",
    "meaning": "В одиннадцать часов",
    "wrong": "Until eleven",
    "wrongMeaning": "До одиннадцати часов",
    "lexical": [
     "L-P11-001"
    ],
    "grammar": [
     "G42.at"
    ],
    "scene": "Время отправления: 11:00",
    "recognitionScene": "Сверка расписания транспорта",
    "extraDistractors": [
     "После одиннадцати часов",
     "В двенадцать часов"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "At eight",
    "meaning": "В восемь часов",
    "wrong": "Until eight",
    "wrongMeaning": "До восьми часов",
    "lexical": [
     "L-P10-009"
    ],
    "grammar": [
     "G42.at"
    ],
    "scene": "Время открытия: 08:00",
    "recognitionScene": "Сверка часов работы",
    "extraDistractors": [
     "После восьми часов",
     "В семь часов"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-004": {
  "word": "on",
  "cases": [
   {
    "expected": "On Tuesday",
    "meaning": "Во вторник",
    "wrong": "Until Tuesday",
    "wrongMeaning": "До вторника",
    "lexical": [
     "L-C01-002"
    ],
    "grammar": [
     "G43.on"
    ],
    "scene": "Занятие назначено на вторник",
    "recognitionScene": "Сверка дней занятий",
    "extraDistractors": [
     "После вторника",
     "В четверг"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "On Wednesday",
    "meaning": "В среду",
    "wrong": "Until Wednesday",
    "wrongMeaning": "До среды",
    "lexical": [
     "L-C01-003"
    ],
    "grammar": [
     "G43.on"
    ],
    "scene": "Встреча назначена на среду",
    "recognitionScene": "Сверка дней встреч",
    "extraDistractors": [
     "После среды",
     "В пятницу"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "On Saturday",
    "meaning": "В субботу",
    "wrong": "Until Saturday",
    "wrongMeaning": "До субботы",
    "lexical": [
     "L-C01-006"
    ],
    "grammar": [
     "G43.on"
    ],
    "scene": "Поездка назначена на субботу",
    "recognitionScene": "Сверка дней поездок",
    "extraDistractors": [
     "После субботы",
     "В воскресенье"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-005": {
  "word": "in",
  "cases": [
   {
    "expected": "In April",
    "meaning": "В апреле",
    "wrong": "Before April",
    "wrongMeaning": "До апреля",
    "lexical": [
     "L-C02-004"
    ],
    "grammar": [
     "G43.in"
    ],
    "scene": "Месяц поездки — апрель",
    "recognitionScene": "Сверка месяцев поездки",
    "extraDistractors": [
     "После апреля",
     "В июне"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "In August",
    "meaning": "В августе",
    "wrong": "Before August",
    "wrongMeaning": "До августа",
    "lexical": [
     "L-C02-008"
    ],
    "grammar": [
     "G43.in"
    ],
    "scene": "Месяц переезда — август",
    "recognitionScene": "Сверка месяцев переезда",
    "extraDistractors": [
     "После августа",
     "В сентябре"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "In November",
    "meaning": "В ноябре",
    "wrong": "Before November",
    "wrongMeaning": "До ноября",
    "lexical": [
     "L-C02-011"
    ],
    "grammar": [
     "G43.in"
    ],
    "scene": "Месяц визита — ноябрь",
    "recognitionScene": "Сверка месяцев визита",
    "extraDistractors": [
     "После ноября",
     "В декабре"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-E09-009": {
  "word": "until",
  "cases": [
   {
    "expected": "Until nine",
    "meaning": "До девяти часов",
    "wrong": "At nine",
    "wrongMeaning": "В девять часов",
    "lexical": [
     "L-P10-010"
    ],
    "grammar": [
     "G80.until"
    ],
    "scene": "Ожидание продолжается до 09:00",
    "recognitionScene": "Сверка границ ожидания",
    "extraDistractors": [
     "После девяти часов",
     "До семи часов"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "Until Friday",
    "meaning": "До пятницы",
    "wrong": "On Friday",
    "wrongMeaning": "В пятницу",
    "lexical": [
     "L-C01-005"
    ],
    "grammar": [
     "G80.until"
    ],
    "scene": "Бронь действует до пятницы",
    "recognitionScene": "Сверка срока брони",
    "extraDistractors": [
     "После пятницы",
     "До субботы"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "Until dinner",
    "meaning": "До ужина",
    "wrong": "After dinner",
    "wrongMeaning": "После ужина",
    "lexical": [
     "L-K05-021"
    ],
    "grammar": [
     "G80.until"
    ],
    "scene": "Герой остаётся на месте до ужина",
    "recognitionScene": "Сверка продолжительности пребывания",
    "extraDistractors": [
     "Во время ужина",
     "До завтрака"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-E09-010": {
  "word": "before",
  "cases": [
   {
    "expected": "Before breakfast",
    "meaning": "До завтрака",
    "wrong": "After breakfast",
    "wrongMeaning": "После завтрака",
    "lexical": [
     "L-K05-019"
    ],
    "grammar": [
     "G80.before"
    ],
    "scene": "Уточни, когда герою нужно выйти: раньше завтрака",
    "recognitionScene": "Сверка порядка утренних дел",
    "extraDistractors": [
     "Во время завтрака",
     "До ужина"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "Before the flight",
    "meaning": "До рейса",
    "wrong": "After the flight",
    "wrongMeaning": "После рейса",
    "lexical": [
     "L-A02-007",
     "L-A04-002"
    ],
    "grammar": [
     "G80.before",
     "G18.the"
    ],
    "scene": "Уточни срок действия: до конкретного рейса",
    "recognitionScene": "Сверка порядка действий в поездке",
    "extraDistractors": [
     "Во время рейса",
     "До встречи"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "Before the appointment",
    "meaning": "До назначенного приёма",
    "wrong": "After the appointment",
    "wrongMeaning": "После назначенного приёма",
    "lexical": [
     "L-A02-007",
     "L-E07-007"
    ],
    "grammar": [
     "G80.before",
     "G18.the"
    ],
    "scene": "Герою нужно заполнить анкету раньше назначенного приёма",
    "recognitionScene": "Сверка порядка действий перед приёмом",
    "extraDistractors": [
     "Во время приёма",
     "До ужина"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-E09-011": {
  "word": "after",
  "cases": [
   {
    "expected": "After lunch",
    "meaning": "После обеда",
    "wrong": "Before lunch",
    "wrongMeaning": "До обеда",
    "lexical": [
     "L-K05-020"
    ],
    "grammar": [
     "G80.after"
    ],
    "scene": "Герой возвращается позже обеда",
    "recognitionScene": "Сверка порядка дневных дел",
    "extraDistractors": [
     "Во время обеда",
     "После завтрака"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "After the class",
    "meaning": "После занятия",
    "wrong": "Before the class",
    "wrongMeaning": "До занятия",
    "lexical": [
     "L-A02-007",
     "L-U03-024"
    ],
    "grammar": [
     "G80.after",
     "G18.the"
    ],
    "scene": "Встреча состоится после конкретного занятия",
    "recognitionScene": "Сверка порядка занятий и встреч",
    "extraDistractors": [
     "Во время занятия",
     "После ужина"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "After the meeting",
    "meaning": "После встречи",
    "wrong": "Before the meeting",
    "wrongMeaning": "До встречи",
    "lexical": [
     "L-A02-007",
     "L-U03-025"
    ],
    "grammar": [
     "G80.after",
     "G18.the"
    ],
    "scene": "Звонок запланирован позже конкретной встречи",
    "recognitionScene": "Сверка порядка рабочих дел",
    "extraDistractors": [
     "Во время встречи",
     "После поездки"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-A01-002": {
  "word": "she",
  "cases": [
   {
    "expected": "She is ready",
    "meaning": "Она готова (Анна)",
    "wrong": "He is ready",
    "wrongMeaning": "Он готов",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     "L-K08-020"
    ],
    "grammar": [
     "G04.she",
     "G21.pred"
    ],
    "scene": "Анна собирается на встречу",
    "extraDistractors": [
     "Она устала",
     "Он устал"
    ],
    "accepted": [
     "She's ready"
    ],
    "recognitionScene": "Сравнение состояния Анны и Бена"
   },
   {
    "expected": "She is tired",
    "meaning": "Она устала (мама)",
    "wrong": "He is tired",
    "wrongMeaning": "Он устал",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     "L-K08-021"
    ],
    "grammar": [
     "G04.she",
     "G21.pred"
    ],
    "scene": "Мама друга после рабочего дня",
    "extraDistractors": [
     "Она готова",
     "Он готов"
    ],
    "accepted": [
     "She's tired"
    ],
    "recognitionScene": "Сравнение состояния мамы и папы"
   },
   {
    "expected": "She is busy",
    "meaning": "Она занята (Мия)",
    "wrong": "He is busy",
    "wrongMeaning": "Он занят",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     "L-K08-015"
    ],
    "grammar": [
     "G04.she",
     "G21.pred"
    ],
    "scene": "Мия на рабочем месте",
    "extraDistractors": [
     "Она свободна",
     "Он свободен"
    ],
    "accepted": [
     "She's busy"
    ],
    "recognitionScene": "Рабочая смена Мии и Макса"
   }
  ]
 },
 "L-A01-006": {
  "word": "they",
  "cases": [
   {
    "expected": "They are ready",
    "meaning": "Они готовы (другие гости)",
    "wrong": "We are ready",
    "wrongMeaning": "Мы готовы",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "are"
     },
     "L-K08-020"
    ],
    "grammar": [
     "G05.they",
     "G21.pred"
    ],
    "scene": "Два гостя собрали багаж; говорящий не входит в группу",
    "extraDistractors": [
     "Они устали",
     "Мы устали"
    ],
    "accepted": [
     "They're ready"
    ],
    "recognitionScene": "Гости перед выездом"
   },
   {
    "expected": "They are busy",
    "meaning": "Они заняты (соседи)",
    "wrong": "We are busy",
    "wrongMeaning": "Мы заняты",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "are"
     },
     "L-K08-015"
    ],
    "grammar": [
     "G05.they",
     "G21.pred"
    ],
    "scene": "Семья соседей работает; говорящий не входит в группу",
    "extraDistractors": [
     "Они свободны",
     "Мы свободны"
    ],
    "accepted": [
     "They're busy"
    ],
    "recognitionScene": "Соседи и говорящий"
   },
   {
    "expected": "They are at the station",
    "meaning": "Они на вокзале (пассажиры)",
    "wrong": "We are at the station",
    "wrongMeaning": "Мы на вокзале",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "are"
     },
     "L-A06-003",
     "L-A02-007",
     "L-K07-001"
    ],
    "grammar": [
     "G05.they",
     "G15.at",
     "G18.the"
    ],
    "scene": "Три других пассажира пришли на вокзал",
    "extraDistractors": [
     "Они в гостинице",
     "Мы в гостинице"
    ],
    "accepted": [
     "They're at the station"
    ],
    "recognitionScene": "Пассажиры на вокзале"
   }
  ]
 },
 "L-A02-004": {
  "word": "those",
  "cases": [
   {
    "expected": "Those are bags",
    "meaning": "Вон те предметы — сумки",
    "wrong": "These are bags",
    "wrongMeaning": "Вот эти предметы — сумки",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "are"
     },
     {
      "id": "L-P04-002",
      "form": "bags"
     }
    ],
    "grammar": [
     "G17.those",
     "G16.s"
    ],
    "scene": "Несколько сумок вдали от говорящего",
    "extraDistractors": [
     "Вон те предметы — книги",
     "Вот эти предметы — книги"
    ],
    "recognitionScene": "Сверка предметов на разных расстояниях"
   },
   {
    "expected": "Those are houses",
    "meaning": "Вон те здания — дома",
    "wrong": "These are houses",
    "wrongMeaning": "Вот эти здания — дома",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "are"
     },
     {
      "id": "L-K12-038",
      "form": "houses"
     }
    ],
    "grammar": [
     "G17.those",
     "G16.s"
    ],
    "scene": "Дома на противоположном берегу",
    "extraDistractors": [
     "Вон те здания — гостиницы",
     "Вот эти здания — гостиницы"
    ],
    "recognitionScene": "Сверка зданий на разных расстояниях"
   },
   {
    "expected": "Those are books",
    "meaning": "Вон те предметы — книги",
    "wrong": "These are books",
    "wrongMeaning": "Вот эти предметы — книги",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "are"
     },
     {
      "id": "L-P04-005",
      "form": "books"
     }
    ],
    "grammar": [
     "G17.those",
     "G16.s"
    ],
    "scene": "Книги на дальней полке",
    "extraDistractors": [
     "Вон те предметы — сумки",
     "Вот эти предметы — сумки"
    ],
    "recognitionScene": "Сверка предметов на полках"
   }
  ]
 },
 "L-A02-008": {
  "word": "not",
  "cases": [
   {
    "expected": "She is not ready",
    "meaning": "Она не готова",
    "wrong": "She is ready",
    "wrongMeaning": "Она готова",
    "lexical": [
     "L-A01-002",
     {
      "id": "L-A01-007",
      "form": "is"
     },
     "L-K08-020"
    ],
    "grammar": [
     "G10.is",
     "G04.she",
     "G21.pred"
    ],
    "scene": "Анна перед выходом: сборы ещё не закончены",
    "extraDistractors": [
     "Она не устала",
     "Она устала"
    ],
    "accepted": [
     "She's not ready"
    ],
    "recognitionScene": "Сборы перед выходом",
    "alternatives": [
     "She isn't ready"
    ]
   },
   {
    "expected": "I do not have the key",
    "meaning": "У меня нет ключа, о котором говорим",
    "wrong": "I have the key",
    "wrongMeaning": "У меня есть этот ключ",
    "lexical": [
     "L-P06-001",
     "L-A08-001",
     "L-P07-002",
     "L-A02-007",
     "L-P04-004"
    ],
    "grammar": [
     "G24.dont",
     "G08.have",
     "G18.the"
    ],
    "scene": "У двери: нужный ключ отсутствует",
    "extraDistractors": [
     "У меня нет билета",
     "У меня есть билет"
    ],
    "accepted": [],
    "alternatives": [
     "I don't have the key"
    ],
    "recognitionScene": "Проверка вещей у двери"
   },
   {
    "expected": "The car is not here",
    "meaning": "Машины здесь нет",
    "wrong": "The car is here",
    "wrongMeaning": "Машина здесь",
    "lexical": [
     "L-A02-007",
     "L-T01-001",
     {
      "id": "L-A01-007",
      "form": "is"
     },
     "L-A01-008"
    ],
    "grammar": [
     "G10.is",
     "G18.the"
    ],
    "scene": "Стоянка: ожидаемая машина не прибыла",
    "extraDistractors": [
     "Автобуса здесь нет",
     "Автобус здесь"
    ],
    "accepted": [],
    "alternatives": [
     "The car isn't here"
    ],
    "recognitionScene": "Ожидание транспорта"
   }
  ]
 },
 "L-A08-002": {
  "word": "can",
  "cases": [
   {
    "expected": "I can swim in the sea",
    "meaning": "Я умею плавать в море",
    "wrong": "I cannot swim in the sea",
    "wrongMeaning": "Я не умею плавать в море",
    "lexical": [
     "L-P06-001",
     "L-K09-013",
     "L-A06-001",
     "L-A02-007",
     "L-K12-034"
    ],
    "grammar": [
     "G30.can",
     "G15.in",
     "G18.the"
    ],
    "scene": "Анкета о навыках: плавание в море",
    "extraDistractors": [
     "Я умею плавать в бассейне",
     "Я не умею плавать в бассейне"
    ],
    "recognitionScene": "Анкета о спортивных навыках"
   },
   {
    "expected": "I can drive",
    "meaning": "Я умею водить машину",
    "wrong": "I cannot drive",
    "wrongMeaning": "Я не умею водить машину",
    "lexical": [
     "L-P06-001",
     "L-K09-012"
    ],
    "grammar": [
     "G30.can"
    ],
    "scene": "Анкета: вождение",
    "extraDistractors": [
     "Я умею плавать",
     "Я не умею плавать"
    ],
    "recognitionScene": "Анкета о транспортных навыках"
   },
   {
    "expected": "I can read English",
    "meaning": "Я умею читать по-английски",
    "wrong": "I cannot read English",
    "wrongMeaning": "Я не умею читать по-английски",
    "lexical": [
     "L-P06-001",
     "L-K09-008",
     "L-U03-002"
    ],
    "grammar": [
     "G30.can"
    ],
    "scene": "Языковая анкета: чтение",
    "extraDistractors": [
     "Я умею говорить по-английски",
     "Я не умею говорить по-английски"
    ],
    "accepted": [
     "I can read in English"
    ],
    "recognitionScene": "Языковая анкета"
   }
  ]
 },
 "L-A08-003": {
  "word": "can",
  "cases": [
   {
    "expected": "Can you open the door?",
    "meaning": "Можешь открыть дверь? (просьба)",
    "wrong": "Can you close the door?",
    "wrongMeaning": "Можешь закрыть дверь?",
    "lexical": [
     "L-P06-002",
     "L-K02-024",
     "L-A02-007",
     "L-K04-006"
    ],
    "grammar": [
     "G31.request",
     "G18.the"
    ],
    "scene": "Руки заняты: просьба открыть дверь",
    "extraDistractors": [
     "Можно мне открыть дверь?",
     "Можешь открыть окно?"
    ],
    "recognitionScene": "Разговор у двери"
   },
   {
    "expected": "Can I sit on the chair?",
    "meaning": "Можно мне сесть на стул?",
    "wrong": "Can you sit on the chair?",
    "wrongMeaning": "Можешь сесть на стул?",
    "lexical": [
     "L-P06-001",
     "L-U01-001",
     "L-A06-002",
     "L-A02-007",
     "L-K04-009"
    ],
    "grammar": [
     "G31.permission",
     "G15.on",
     "G18.the"
    ],
    "scene": "Зал ожидания: разрешение занять свободный стул",
    "extraDistractors": [
     "Можно мне сесть на кровать?",
     "Можешь встать со стула?"
    ],
    "recognitionScene": "Разговор в зале ожидания"
   },
   {
    "expected": "Can you help me?",
    "meaning": "Можешь мне помочь?",
    "wrong": "Can I help you?",
    "wrongMeaning": "Могу я тебе помочь?",
    "lexical": [
     "L-P06-002",
     "L-K02-020",
     "L-A07-001"
    ],
    "grammar": [
     "G31.request",
     "G33.me"
    ],
    "scene": "Герой просит собеседника помочь",
    "extraDistractors": [
     "Можешь мне позвонить?",
     "Могу я ему помочь?"
    ],
    "accepted": [
     "Can you help me, please?"
    ],
    "alternatives": [
     "Could you help me?"
    ],
    "recognitionScene": "Разговор с собеседником"
   }
  ]
 },
 "L-A08-005": {
  "word": "there is",
  "cases": [
   {
    "expected": "There is a chair",
    "meaning": "Здесь есть один стул",
    "wrong": "There is a table",
    "wrongMeaning": "Здесь есть один стол",
    "lexical": [
     "L-A02-005",
     "L-K04-009"
    ],
    "grammar": [
     "G35.sing",
     "G07.a"
    ],
    "scene": "Осмотр пустой комнаты: один стул",
    "extraDistractors": [
     "Здесь есть два стула",
     "Здесь нет стула"
    ],
    "accepted": [],
    "alternatives": [
     "There's a chair"
    ],
    "recognitionScene": "Осмотр мебели"
   },
   {
    "expected": "There is a key",
    "meaning": "Здесь есть один ключ",
    "wrong": "There is a ticket",
    "wrongMeaning": "Здесь есть один билет",
    "lexical": [
     "L-A02-005",
     "L-P04-004"
    ],
    "grammar": [
     "G35.sing",
     "G07.a"
    ],
    "scene": "Стойка: на ней один ключ",
    "extraDistractors": [
     "Здесь есть два ключа",
     "Здесь нет ключа"
    ],
    "accepted": [],
    "alternatives": [
     "There's a key"
    ],
    "recognitionScene": "Сверка предметов на стойке"
   },
   {
    "expected": "There is a door",
    "meaning": "Здесь есть одна дверь",
    "wrong": "There is a window",
    "wrongMeaning": "Здесь есть одно окно",
    "lexical": [
     "L-A02-005",
     "L-K04-006"
    ],
    "grammar": [
     "G35.sing",
     "G07.a"
    ],
    "scene": "План помещения: одна дверь",
    "extraDistractors": [
     "Здесь есть две двери",
     "Здесь нет двери"
    ],
    "accepted": [],
    "alternatives": [
     "There's a door"
    ],
    "recognitionScene": "Осмотр помещения"
   }
  ]
 },
 "L-A08-006": {
  "word": "there are",
  "cases": [
   {
    "expected": "There are two chairs in the room",
    "meaning": "В комнате есть два стула",
    "wrong": "There are three chairs in the room",
    "wrongMeaning": "В комнате есть три стула",
    "lexical": [
     "L-P10-003",
     {
      "id": "L-K04-009",
      "form": "chairs"
     },
     "L-A06-001",
     "L-A02-007",
     "L-K04-005"
    ],
    "grammar": [
     "G35.plural",
     "G16.s",
     "G15.in",
     "G18.the"
    ],
    "scene": "Осмотр комнаты: два стула",
    "extraDistractors": [
     "В комнате есть один стул",
     "В комнате есть два стола"
    ],
    "recognitionScene": "Осмотр мебели"
   },
   {
    "expected": "There are three keys",
    "meaning": "Здесь есть три ключа",
    "wrong": "There are two keys",
    "wrongMeaning": "Здесь есть два ключа",
    "lexical": [
     "L-P10-004",
     {
      "id": "L-P04-004",
      "form": "keys"
     }
    ],
    "grammar": [
     "G35.plural",
     "G16.s"
    ],
    "scene": "Стойка: три ключа",
    "extraDistractors": [
     "Здесь есть один ключ",
     "Здесь есть три билета"
    ],
    "recognitionScene": "Сверка предметов на стойке"
   },
   {
    "expected": "There are four windows",
    "meaning": "Здесь есть четыре окна",
    "wrong": "There are three windows",
    "wrongMeaning": "Здесь есть три окна",
    "lexical": [
     "L-P10-005",
     {
      "id": "L-K04-007",
      "form": "windows"
     }
    ],
    "grammar": [
     "G35.plural",
     "G16.s"
    ],
    "scene": "План помещения: четыре окна",
    "extraDistractors": [
     "Здесь есть одно окно",
     "Здесь есть четыре двери"
    ],
    "recognitionScene": "Осмотр помещения"
   }
  ]
 },
 "L-R02-002": {
  "word": "some",
  "cases": [
   {
    "expected": "Can I have some water?",
    "meaning": "Можно мне немного воды?",
    "wrong": "Can I have some milk?",
    "wrongMeaning": "Можно мне немного молока?",
    "lexical": [
     "L-A08-003",
     "L-P06-001",
     "L-P07-002",
     "L-K05-001"
    ],
    "grammar": [
     "G31.have",
     "G39.request"
    ],
    "scene": "Кафе: просьба о воде",
    "extraDistractors": [
     "Можно мне немного сахара?",
     "Можно мне немного сока?"
    ],
    "recognitionScene": "Заказ в кафе"
   },
   {
    "expected": "Can we have some milk?",
    "meaning": "Можно нам немного молока?",
    "wrong": "Can we have some water?",
    "wrongMeaning": "Можно нам немного воды?",
    "lexical": [
     "L-A08-003",
     "L-A01-005",
     "L-P07-002",
     "L-K05-004"
    ],
    "grammar": [
     "G31.have",
     "G39.request"
    ],
    "scene": "Завтрак вдвоём: просьба о молоке",
    "extraDistractors": [
     "Можно нам немного чая?",
     "Можно нам немного кофе?"
    ],
    "recognitionScene": "Завтрак в кафе"
   },
   {
    "expected": "Can I have some sugar?",
    "meaning": "Можно мне немного сахара?",
    "wrong": "Can I have some salt?",
    "wrongMeaning": "Можно мне немного соли?",
    "lexical": [
     "L-A08-003",
     "L-P06-001",
     "L-P07-002",
     "L-R01-013"
    ],
    "grammar": [
     "G31.have",
     "G39.request"
    ],
    "scene": "Чаепитие: просьба о сахаре",
    "extraDistractors": [
     "Можно мне немного молока?",
     "Можно мне немного воды?"
    ],
    "recognitionScene": "Заказ напитка"
   }
  ]
 },
 "L-R02-003": {
  "word": "any",
  "cases": [
   {
    "expected": "Is there any water?",
    "meaning": "Есть ли вообще вода?",
    "wrong": "Is there any milk?",
    "wrongMeaning": "Есть ли вообще молоко?",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     "L-C04-003",
     "L-K05-001"
    ],
    "grammar": [
     "G36.massq",
     "G38.anyq"
    ],
    "scene": "Кухня: наличие воды неизвестно",
    "extraDistractors": [
     "Есть ли вообще сахар?",
     "Воды совсем нет"
    ],
    "recognitionScene": "Запасы на кухне"
   },
   {
    "expected": "Are there any free seats?",
    "meaning": "Есть ли свободные места?",
    "wrong": "Are there any free rooms?",
    "wrongMeaning": "Есть ли свободные комнаты?",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "are"
     },
     "L-C04-003",
     "L-H01-013",
     {
      "id": "L-A04-005",
      "form": "seats"
     }
    ],
    "grammar": [
     "G36.areq",
     "G38.anyplural",
     "G21.attr",
     "G16.s"
    ],
    "scene": "Зал ожидания: наличие свободных мест неизвестно",
    "extraDistractors": [
     "Есть ли занятые места?",
     "Свободных мест нет"
    ],
    "recognitionScene": "Зал ожидания"
   },
   {
    "expected": "Is there any sugar?",
    "meaning": "Есть ли вообще сахар?",
    "wrong": "Is there any salt?",
    "wrongMeaning": "Есть ли вообще соль?",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     "L-C04-003",
     "L-R01-013"
    ],
    "grammar": [
     "G36.massq",
     "G38.anyq"
    ],
    "scene": "Кухня: наличие сахара неизвестно",
    "extraDistractors": [
     "Есть ли вообще молоко?",
     "Сахара совсем нет"
    ],
    "recognitionScene": "Запасы на кухне"
   }
  ]
 },
 "L-R02-004": {
  "word": "any",
  "cases": [
   {
    "expected": "I do not have any water",
    "meaning": "У меня совсем нет воды",
    "wrong": "I do not have any milk",
    "wrongMeaning": "У меня совсем нет молока",
    "lexical": [
     "L-P06-001",
     "L-A08-001",
     "L-A02-008",
     "L-P07-002",
     "L-K05-001"
    ],
    "grammar": [
     "G24.dont",
     "G08.have",
     "G38.anyneg"
    ],
    "scene": "Запасы: вода отсутствует",
    "extraDistractors": [
     "У меня есть немного воды",
     "У меня совсем нет сахара"
    ],
    "accepted": [
     "I don't have any water"
    ],
    "recognitionScene": "Сверка запасов"
   },
   {
    "expected": "I do not have any tickets",
    "meaning": "У меня совсем нет билетов",
    "wrong": "I do not have any keys",
    "wrongMeaning": "У меня совсем нет ключей",
    "lexical": [
     "L-P06-001",
     "L-A08-001",
     "L-A02-008",
     "L-P07-002",
     {
      "id": "L-P01-003",
      "form": "tickets"
     }
    ],
    "grammar": [
     "G24.dont",
     "G08.have",
     "G38.anypluralneg",
     "G16.s"
    ],
    "scene": "Касса: нет ни одного билета",
    "extraDistractors": [
     "У меня есть несколько билетов",
     "У меня нет сумок"
    ],
    "accepted": [
     "I don't have any tickets"
    ],
    "recognitionScene": "Сверка вещей перед поездкой"
   },
   {
    "expected": "I do not have any sugar",
    "meaning": "У меня совсем нет сахара",
    "wrong": "I do not have any salt",
    "wrongMeaning": "У меня совсем нет соли",
    "lexical": [
     "L-P06-001",
     "L-A08-001",
     "L-A02-008",
     "L-P07-002",
     "L-R01-013"
    ],
    "grammar": [
     "G24.dont",
     "G08.have",
     "G38.anyneg"
    ],
    "scene": "Кухня: сахар закончился",
    "extraDistractors": [
     "У меня есть немного сахара",
     "У меня совсем нет молока"
    ],
    "accepted": [
     "I don't have any sugar"
    ],
    "recognitionScene": "Сверка запасов"
   }
  ]
 },
 "L-R02-006": {
  "word": "how many",
  "cases": [
   {
    "expected": "How many tickets?",
    "meaning": "Сколько билетов?",
    "wrong": "How many keys?",
    "wrongMeaning": "Сколько ключей?",
    "lexical": [
     {
      "id": "L-P01-003",
      "form": "tickets"
     }
    ],
    "grammar": [
     "G40.many",
     "G16.s"
    ],
    "scene": "Касса: уточнение числа билетов",
    "extraDistractors": [
     "Сколько сумок?",
     "Сколько стоит билет?"
    ],
    "recognitionScene": "Разговор у кассы"
   },
   {
    "expected": "How many apples do you have?",
    "meaning": "Сколько у вас яблок?",
    "wrong": "How many bags do you have?",
    "wrongMeaning": "Сколько у вас сумок?",
    "lexical": [
     {
      "id": "L-K05-015",
      "form": "apples"
     },
     "L-A08-001",
     "L-P06-002",
     "L-P07-002"
    ],
    "grammar": [
     "G40.many",
     "G16.s",
     "G26.question"
    ],
    "scene": "Рынок: уточнение числа яблок у продавца",
    "extraDistractors": [
     "Сколько у вас груш?",
     "Сколько стоит яблоко?"
    ],
    "recognitionScene": "Разговор на рынке"
   },
   {
    "expected": "How many rooms?",
    "meaning": "Сколько комнат?",
    "wrong": "How many doors?",
    "wrongMeaning": "Сколько дверей?",
    "lexical": [
     {
      "id": "L-K04-005",
      "form": "rooms"
     }
    ],
    "grammar": [
     "G40.many",
     "G16.s"
    ],
    "scene": "Гостиница: уточнение числа комнат",
    "extraDistractors": [
     "Сколько окон?",
     "Сколько стоит комната?"
    ],
    "recognitionScene": "Разговор в гостинице"
   }
  ]
 },
 "L-R02-007": {
  "word": "how much",
  "cases": [
   {
    "expected": "How much water do you have?",
    "meaning": "Сколько у вас воды (объём)?",
    "wrong": "How much milk do you have?",
    "wrongMeaning": "Сколько у вас молока (объём)?",
    "lexical": [
     "L-K05-001",
     "L-A08-001",
     "L-P06-002",
     "L-P07-002"
    ],
    "grammar": [
     "G40.much",
     "G26.question"
    ],
    "scene": "Запасы: уточнение объёма воды у собеседника",
    "extraDistractors": [
     "Сколько у вас сахара?",
     "Сколько стоит вода?"
    ],
    "recognitionScene": "Заполнение ёмкости"
   },
   {
    "expected": "How much rice?",
    "meaning": "Сколько риса (количество)?",
    "wrong": "How much salt?",
    "wrongMeaning": "Сколько соли (количество)?",
    "lexical": [
     "L-K05-007"
    ],
    "grammar": [
     "G40.much"
    ],
    "scene": "Кухня: уточнение количества риса",
    "extraDistractors": [
     "Сколько воды?",
     "Сколько стоит рис?"
    ],
    "recognitionScene": "Разговор на кухне"
   },
   {
    "expected": "How much milk?",
    "meaning": "Сколько молока (объём)?",
    "wrong": "How much water?",
    "wrongMeaning": "Сколько воды (объём)?",
    "lexical": [
     "L-K05-004"
    ],
    "grammar": [
     "G40.much"
    ],
    "scene": "Завтрак: уточнение объёма молока",
    "extraDistractors": [
     "Сколько сахара?",
     "Сколько стоит молоко?"
    ],
    "recognitionScene": "Завтрак"
   }
  ]
 },
 "L-R02-008": {
  "word": "how much",
  "cases": [
   {
    "expected": "How much is the ride?",
    "meaning": "Сколько стоит поездка?",
    "wrong": "How much is the ticket?",
    "wrongMeaning": "Сколько стоит билет?",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     "L-A02-007",
     "L-T01-002"
    ],
    "grammar": [
     "G41.is",
     "G18.the"
    ],
    "scene": "Такси: цена поездки",
    "extraDistractors": [
     "Сколько стоит гостиница?",
     "Сколько поездок?"
    ],
    "recognitionScene": "Разговор о поездке"
   },
   {
    "expected": "How much is the jacket?",
    "meaning": "Сколько стоит куртка?",
    "wrong": "How much is the coat?",
    "wrongMeaning": "Сколько стоит пальто?",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     "L-A02-007",
     "L-K08-002"
    ],
    "grammar": [
     "G41.is",
     "G18.the"
    ],
    "scene": "Магазин: цена куртки",
    "extraDistractors": [
     "Сколько стоит рубашка?",
     "Сколько курток?"
    ],
    "recognitionScene": "Разговор в магазине"
   },
   {
    "expected": "How much is the ticket?",
    "meaning": "Сколько стоит билет?",
    "wrong": "How much is the ride?",
    "wrongMeaning": "Сколько стоит поездка?",
    "lexical": [
     {
      "id": "L-A01-007",
      "form": "is"
     },
     "L-A02-007",
     "L-P01-003"
    ],
    "grammar": [
     "G41.is",
     "G18.the"
    ],
    "scene": "Касса: цена одного билета",
    "extraDistractors": [
     "Сколько стоит сумка?",
     "Сколько билетов?"
    ],
    "recognitionScene": "Разговор у кассы"
   }
  ]
 },
 "L-E04-001": {
  "word": "one",
  "cases": [
   {
    "expected": "I want the blue one",
    "meaning": "Я хочу синюю из двух сумок",
    "wrong": "I want the red one",
    "wrongMeaning": "Я хочу красную из двух сумок",
    "lexical": [
     "L-P06-001",
     "L-P07-003",
     "L-A02-007",
     "L-S01-002"
    ],
    "grammar": [
     "G69.one",
     "G21.attr",
     "G08.want"
    ],
    "scene": "Выбор одной сумки; не повторять название предмета",
    "extraDistractors": [
     "Я хочу чёрную из двух сумок",
     "Я хочу обе сумки"
    ],
    "accepted": [
     "I'd like the blue one"
    ],
    "alternatives": [
     "I want the blue bag",
     "The blue bag",
     "The blue one"
    ],
    "recognitionScene": "Выбор сумки"
   },
   {
    "expected": "The big one",
    "meaning": "Большой из двух (стакан)",
    "wrong": "The small one",
    "wrongMeaning": "Маленький из двух (стакан)",
    "lexical": [
     "L-A02-007",
     "L-K08-013"
    ],
    "grammar": [
     "G69.one",
     "G21.attr"
    ],
    "scene": "Выбор одного стакана; не повторять название предмета",
    "extraDistractors": [
     "Оба стакана",
     "Ни один стакан"
    ],
    "accepted": [],
    "alternatives": [
     "The big glass",
     "The big"
    ],
    "recognitionScene": "Выбор стакана"
   },
   {
    "expected": "The long one",
    "meaning": "Длинная из двух (куртка)",
    "wrong": "The short one",
    "wrongMeaning": "Короткая из двух (куртка)",
    "lexical": [
     "L-A02-007",
     "L-S01-009"
    ],
    "grammar": [
     "G69.one",
     "G21.attr"
    ],
    "scene": "Выбор одной куртки; не повторять название предмета",
    "extraDistractors": [
     "Обе куртки",
     "Ни одна куртка"
    ],
    "accepted": [],
    "alternatives": [
     "The long jacket",
     "The long"
    ],
    "recognitionScene": "Выбор куртки"
   }
  ]
 },
 "L-E04-002": {
  "word": "ones",
  "cases": [
   {
    "expected": "The blue ones",
    "meaning": "Синие из набора (сумки)",
    "wrong": "The red ones",
    "wrongMeaning": "Красные из набора (сумки)",
    "lexical": [
     "L-A02-007",
     "L-S01-002"
    ],
    "grammar": [
     "G69.ones",
     "G21.attr"
    ],
    "scene": "Выбор нескольких сумок; не повторять название предмета",
    "extraDistractors": [
     "Все сумки",
     "Одна синяя сумка"
    ],
    "accepted": [],
    "alternatives": [
     "The blue bags"
    ],
    "recognitionScene": "Выбор сумок"
   },
   {
    "expected": "The big ones",
    "meaning": "Большие из набора (чашки)",
    "wrong": "The small ones",
    "wrongMeaning": "Маленькие из набора (чашки)",
    "lexical": [
     "L-A02-007",
     "L-K08-013"
    ],
    "grammar": [
     "G69.ones",
     "G21.attr"
    ],
    "scene": "Выбор нескольких чашек; не повторять название предмета",
    "extraDistractors": [
     "Все чашки",
     "Одна большая чашка"
    ],
    "accepted": [],
    "alternatives": [
     "The big cups"
    ],
    "recognitionScene": "Выбор чашек"
   },
   {
    "expected": "The long ones",
    "meaning": "Длинные из набора (носки)",
    "wrong": "The short ones",
    "wrongMeaning": "Короткие из набора (носки)",
    "lexical": [
     "L-A02-007",
     "L-S01-009"
    ],
    "grammar": [
     "G69.ones",
     "G21.attr"
    ],
    "scene": "Выбор нескольких носков; не повторять название предмета",
    "extraDistractors": [
     "Все носки",
     "Один длинный носок"
    ],
    "accepted": [],
    "alternatives": [
     "The long socks"
    ],
    "recognitionScene": "Выбор носков"
   }
  ]
 },
 "L-E04-003": {
  "word": "a few",
  "cases": [
   {
    "expected": "A few apples",
    "meaning": "Несколько яблок (небольшое число)",
    "wrong": "Too many apples",
    "wrongMeaning": "Слишком много яблок",
    "lexical": [
     {
      "id": "L-K05-015",
      "form": "apples"
     }
    ],
    "grammar": [
     "G70.few",
     "G16.s"
    ],
    "scene": "Рынок: небольшое положительное количество яблок",
    "extraDistractors": [
     "Ни одного яблока",
     "Несколько груш"
    ],
    "accepted": [],
    "alternatives": [
     "Some apples"
    ],
    "recognitionScene": "Рынок"
   },
   {
    "expected": "A few tickets",
    "meaning": "Несколько билетов (небольшое число)",
    "wrong": "Too many tickets",
    "wrongMeaning": "Слишком много билетов",
    "lexical": [
     {
      "id": "L-P01-003",
      "form": "tickets"
     }
    ],
    "grammar": [
     "G70.few",
     "G16.s"
    ],
    "scene": "Касса: небольшое число билетов",
    "extraDistractors": [
     "Ни одного билета",
     "Несколько ключей"
    ],
    "accepted": [],
    "alternatives": [
     "Some tickets"
    ],
    "recognitionScene": "Касса"
   },
   {
    "expected": "A few chairs",
    "meaning": "Несколько стульев (небольшое число)",
    "wrong": "Too many chairs",
    "wrongMeaning": "Слишком много стульев",
    "lexical": [
     {
      "id": "L-K04-009",
      "form": "chairs"
     }
    ],
    "grammar": [
     "G70.few",
     "G16.s"
    ],
    "scene": "Зал: небольшое число свободных стульев",
    "extraDistractors": [
     "Ни одного стула",
     "Несколько столов"
    ],
    "accepted": [],
    "alternatives": [
     "Some chairs"
    ],
    "recognitionScene": "Зал"
   }
  ]
 },
 "L-E04-004": {
  "word": "a little",
  "cases": [
   {
    "expected": "A little water",
    "meaning": "Немного воды",
    "wrong": "Too much water",
    "wrongMeaning": "Слишком много воды",
    "lexical": [
     "L-K05-001"
    ],
    "grammar": [
     "G70.little"
    ],
    "scene": "Кухня: небольшой объём воды",
    "extraDistractors": [
     "Совсем нет воды",
     "Немного молока"
    ],
    "accepted": [],
    "alternatives": [
     "Some water"
    ],
    "recognitionScene": "Кухня"
   },
   {
    "expected": "A little milk",
    "meaning": "Немного молока",
    "wrong": "Too much milk",
    "wrongMeaning": "Слишком много молока",
    "lexical": [
     "L-K05-004"
    ],
    "grammar": [
     "G70.little"
    ],
    "scene": "Завтрак: небольшой объём молока",
    "extraDistractors": [
     "Совсем нет молока",
     "Немного чая"
    ],
    "accepted": [],
    "alternatives": [
     "Some milk"
    ],
    "recognitionScene": "Завтрак"
   },
   {
    "expected": "A little time",
    "meaning": "Немного времени",
    "wrong": "Too much time",
    "wrongMeaning": "Слишком много времени",
    "lexical": [
     "L-K06-017"
    ],
    "grammar": [
     "G70.little"
    ],
    "scene": "Расписание: небольшой доступный промежуток",
    "extraDistractors": [
     "Совсем нет времени",
     "Немного денег"
    ],
    "accepted": [],
    "alternatives": [
     "Some time"
    ],
    "recognitionScene": "Расписание"
   }
  ]
 },
 "L-E04-005": {
  "word": "a lot of",
  "cases": [
   {
    "expected": "A lot of luggage",
    "meaning": "Много багажа",
    "wrong": "A little luggage",
    "wrongMeaning": "Немного багажа",
    "lexical": [
     "L-A04-010"
    ],
    "grammar": [
     "G70.lot"
    ],
    "scene": "Аэропорт: большое количество багажа без оценки избыточности",
    "extraDistractors": [
     "Нет багажа",
     "Много пассажиров"
    ],
    "recognitionScene": "Аэропорт"
   },
   {
    "expected": "A lot of guests",
    "meaning": "Много гостей",
    "wrong": "A few guests",
    "wrongMeaning": "Несколько гостей",
    "lexical": [
     {
      "id": "L-H01-004",
      "form": "guests"
     }
    ],
    "grammar": [
     "G70.lot",
     "G16.s"
    ],
    "scene": "Отель: много гостей без оценки избыточности",
    "extraDistractors": [
     "Нет гостей",
     "Много номеров"
    ],
    "accepted": [],
    "alternatives": [
     "Many guests"
    ],
    "recognitionScene": "Отель"
   },
   {
    "expected": "A lot of water",
    "meaning": "Много воды",
    "wrong": "A little water",
    "wrongMeaning": "Немного воды",
    "lexical": [
     "L-K05-001"
    ],
    "grammar": [
     "G70.lot"
    ],
    "scene": "Запасы: большой объём воды",
    "extraDistractors": [
     "Нет воды",
     "Много молока"
    ],
    "accepted": [],
    "alternatives": [
     "Lots of water"
    ],
    "recognitionScene": "Запасы"
   }
  ]
 },
 "L-E04-006": {
  "word": "too much",
  "cases": [
   {
    "expected": "Too much sugar",
    "meaning": "Слишком много сахара",
    "wrong": "A little sugar",
    "wrongMeaning": "Немного сахара",
    "lexical": [
     "L-R01-013"
    ],
    "grammar": [
     "G70.much"
    ],
    "scene": "Напиток: сахара больше, чем нужно",
    "extraDistractors": [
     "Достаточно сахара",
     "Слишком много соли"
    ],
    "recognitionScene": "Приготовление напитка"
   },
   {
    "expected": "Too much water",
    "meaning": "Слишком много воды",
    "wrong": "A little water",
    "wrongMeaning": "Немного воды",
    "lexical": [
     "L-K05-001"
    ],
    "grammar": [
     "G70.much"
    ],
    "scene": "Ёмкость: воды больше требуемого объёма",
    "extraDistractors": [
     "Достаточно воды",
     "Слишком много молока"
    ],
    "recognitionScene": "Заполнение ёмкости"
   },
   {
    "expected": "Too much time",
    "meaning": "Слишком много времени",
    "wrong": "A little time",
    "wrongMeaning": "Немного времени",
    "lexical": [
     "L-K06-017"
    ],
    "grammar": [
     "G70.much"
    ],
    "scene": "Задача: потрачено больше времени, чем требовалось",
    "extraDistractors": [
     "Достаточно времени",
     "Слишком много денег"
    ],
    "recognitionScene": "Планирование задачи"
   }
  ]
 },
 "L-E04-007": {
  "word": "too many",
  "cases": [
   {
    "expected": "Too many tickets",
    "meaning": "Слишком много билетов",
    "wrong": "A few tickets",
    "wrongMeaning": "Несколько билетов",
    "lexical": [
     {
      "id": "L-P01-003",
      "form": "tickets"
     }
    ],
    "grammar": [
     "G70.many",
     "G16.s"
    ],
    "scene": "Покупка: число билетов превышает потребность",
    "extraDistractors": [
     "Достаточно билетов",
     "Слишком много ключей"
    ],
    "recognitionScene": "Покупка билетов"
   },
   {
    "expected": "Too many bags",
    "meaning": "Слишком много сумок",
    "wrong": "A few bags",
    "wrongMeaning": "Несколько сумок",
    "lexical": [
     {
      "id": "L-P04-002",
      "form": "bags"
     }
    ],
    "grammar": [
     "G70.many",
     "G16.s"
    ],
    "scene": "Багаж: число сумок превышает допустимое",
    "extraDistractors": [
     "Достаточно сумок",
     "Слишком много коробок"
    ],
    "recognitionScene": "Багаж"
   },
   {
    "expected": "Too many guests",
    "meaning": "Слишком много гостей",
    "wrong": "A few guests",
    "wrongMeaning": "Несколько гостей",
    "lexical": [
     {
      "id": "L-H01-004",
      "form": "guests"
     }
    ],
    "grammar": [
     "G70.many",
     "G16.s"
    ],
    "scene": "Зал: гостей больше, чем мест",
    "extraDistractors": [
     "Достаточно гостей",
     "Слишком много стульев"
    ],
    "recognitionScene": "Зал"
   }
  ]
 },
 "L-E04-008": {
  "word": "mine",
  "cases": [
   {
    "expected": "The key is mine",
    "meaning": "Ключ — принадлежит мне",
    "wrong": "The key is yours",
    "wrongMeaning": "Ключ — принадлежит тебе",
    "lexical": [
     "L-A02-007",
     "L-P04-004",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.mine",
     "G18.the"
    ],
    "scene": "Ключ Алисы; ответ от её лица",
    "extraDistractors": [
     "Ключ — принадлежит сотруднику гостиницы",
     "Ключ — не принадлежит никому"
    ],
    "accepted": [
     "It is mine",
     "It's mine"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   },
   {
    "expected": "The phone is mine",
    "meaning": "Телефон — принадлежит мне",
    "wrong": "The phone is yours",
    "wrongMeaning": "Телефон — принадлежит тебе",
    "lexical": [
     "L-A02-007",
     "L-P04-001",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.mine",
     "G18.the"
    ],
    "scene": "Телефон Алисы; ответ от её лица",
    "extraDistractors": [
     "Телефон — принадлежит сотруднику гостиницы",
     "Телефон — не принадлежит никому"
    ],
    "accepted": [
     "It is mine",
     "It's mine"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   },
   {
    "expected": "The bag is mine",
    "meaning": "Сумка — принадлежит мне",
    "wrong": "The bag is yours",
    "wrongMeaning": "Сумка — принадлежит тебе",
    "lexical": [
     "L-A02-007",
     "L-P04-002",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.mine",
     "G18.the"
    ],
    "scene": "Сумка Алисы; ответ от её лица",
    "extraDistractors": [
     "Сумка — принадлежит сотруднику гостиницы",
     "Сумка — не принадлежит никому"
    ],
    "accepted": [
     "It is mine",
     "It's mine"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   }
  ]
 },
 "L-E04-009": {
  "word": "yours",
  "cases": [
   {
    "expected": "The key is yours",
    "meaning": "Ключ — принадлежит тебе",
    "wrong": "The key is mine",
    "wrongMeaning": "Ключ — принадлежит мне",
    "lexical": [
     "L-A02-007",
     "L-P04-004",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.yours",
     "G18.the"
    ],
    "scene": "Ключ собеседника Алисы",
    "extraDistractors": [
     "Ключ — принадлежит сотруднику гостиницы",
     "Ключ — не принадлежит никому"
    ],
    "accepted": [
     "It is yours",
     "It's yours"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   },
   {
    "expected": "The ticket is yours",
    "meaning": "Билет — принадлежит тебе",
    "wrong": "The ticket is mine",
    "wrongMeaning": "Билет — принадлежит мне",
    "lexical": [
     "L-A02-007",
     "L-P01-003",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.yours",
     "G18.the"
    ],
    "scene": "Билет водителя, к которому обращается Алиса",
    "extraDistractors": [
     "Билет — принадлежит сотруднику гостиницы",
     "Билет — не принадлежит никому"
    ],
    "accepted": [
     "It is yours",
     "It's yours"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   },
   {
    "expected": "The bag is yours",
    "meaning": "Сумка — принадлежит тебе",
    "wrong": "The bag is mine",
    "wrongMeaning": "Сумка — принадлежит мне",
    "lexical": [
     "L-A02-007",
     "L-P04-002",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.yours",
     "G18.the"
    ],
    "scene": "Сумка человека напротив Алисы",
    "extraDistractors": [
     "Сумка — принадлежит сотруднику гостиницы",
     "Сумка — не принадлежит никому"
    ],
    "accepted": [
     "It is yours",
     "It's yours"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   }
  ]
 },
 "L-E04-010": {
  "word": "his",
  "cases": [
   {
    "expected": "The coat is his",
    "meaning": "Пальто — принадлежит ему",
    "wrong": "The coat is hers",
    "wrongMeaning": "Пальто — принадлежит ей",
    "lexical": [
     "L-A02-007",
     "L-K08-001",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.his",
     "G18.the"
    ],
    "scene": "Пальто Бена; Алиса уточняет владельца",
    "extraDistractors": [
     "Пальто — принадлежит сотруднику гостиницы",
     "Пальто — не принадлежит никому"
    ],
    "accepted": [
     "It is his",
     "It's his"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   },
   {
    "expected": "That phone is his",
    "meaning": "Тот телефон принадлежит ему",
    "wrong": "That phone is hers",
    "wrongMeaning": "Тот телефон принадлежит ей",
    "lexical": [
     "L-A02-002",
     "L-P04-001",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.his",
     "G06.that"
    ],
    "scene": "Телефон отца на другом конце стола",
    "extraDistractors": [
     "Тот телефон принадлежит сотруднику гостиницы",
     "Тот телефон не принадлежит никому"
    ],
    "accepted": [
     "It is his",
     "It's his"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   },
   {
    "expected": "The key is his",
    "meaning": "Ключ — принадлежит ему",
    "wrong": "The key is hers",
    "wrongMeaning": "Ключ — принадлежит ей",
    "lexical": [
     "L-A02-007",
     "L-P04-004",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.his",
     "G18.the"
    ],
    "scene": "Ключ Тома; Алиса уточняет владельца",
    "extraDistractors": [
     "Ключ — принадлежит сотруднику гостиницы",
     "Ключ — не принадлежит никому"
    ],
    "accepted": [
     "It is his",
     "It's his"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   }
  ]
 },
 "L-E04-011": {
  "word": "hers",
  "cases": [
   {
    "expected": "The bag is hers",
    "meaning": "Сумка — принадлежит ей",
    "wrong": "The bag is his",
    "wrongMeaning": "Сумка — принадлежит ему",
    "lexical": [
     "L-A02-007",
     "L-P04-002",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.hers",
     "G18.the"
    ],
    "scene": "Сумка Анны; Алиса уточняет владельца",
    "extraDistractors": [
     "Сумка — принадлежит сотруднику гостиницы",
     "Сумка — не принадлежит никому"
    ],
    "accepted": [
     "It is hers",
     "It's hers"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   },
   {
    "expected": "The phone is hers",
    "meaning": "Телефон — принадлежит ей",
    "wrong": "The phone is his",
    "wrongMeaning": "Телефон — принадлежит ему",
    "lexical": [
     "L-A02-007",
     "L-P04-001",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.hers",
     "G18.the"
    ],
    "scene": "Телефон сестры; Алиса уточняет владельца",
    "extraDistractors": [
     "Телефон — принадлежит сотруднику гостиницы",
     "Телефон — не принадлежит никому"
    ],
    "accepted": [
     "It is hers",
     "It's hers"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   },
   {
    "expected": "The ticket is hers",
    "meaning": "Билет — принадлежит ей",
    "wrong": "The ticket is his",
    "wrongMeaning": "Билет — принадлежит ему",
    "lexical": [
     "L-A02-007",
     "L-P01-003",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.hers",
     "G18.the"
    ],
    "scene": "Билет Мии; Алиса уточняет владельца",
    "extraDistractors": [
     "Билет — принадлежит сотруднику гостиницы",
     "Билет — не принадлежит никому"
    ],
    "accepted": [
     "It is hers",
     "It's hers"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   }
  ]
 },
 "L-E04-012": {
  "word": "ours",
  "cases": [
   {
    "expected": "The room is ours",
    "meaning": "Комната — принадлежит нам",
    "wrong": "The room is theirs",
    "wrongMeaning": "Комната — принадлежит им",
    "lexical": [
     "L-A02-007",
     "L-K04-005",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.ours",
     "G18.the"
    ],
    "scene": "Общая комната Алисы и друга",
    "extraDistractors": [
     "Комната — принадлежит сотруднику гостиницы",
     "Комната — не принадлежит никому"
    ],
    "accepted": [
     "It is ours",
     "It's ours"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   },
   {
    "expected": "The key is ours",
    "meaning": "Ключ — принадлежит нам",
    "wrong": "The key is theirs",
    "wrongMeaning": "Ключ — принадлежит им",
    "lexical": [
     "L-A02-007",
     "L-P04-004",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.ours",
     "G18.the"
    ],
    "scene": "Общий ключ семьи Алисы",
    "extraDistractors": [
     "Ключ — принадлежит сотруднику гостиницы",
     "Ключ — не принадлежит никому"
    ],
    "accepted": [
     "It is ours",
     "It's ours"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   },
   {
    "expected": "The car is ours",
    "meaning": "Машина — принадлежит нам",
    "wrong": "The car is theirs",
    "wrongMeaning": "Машина — принадлежит им",
    "lexical": [
     "L-A02-007",
     "L-T01-001",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.ours",
     "G18.the"
    ],
    "scene": "Общая машина Алисы и спутника",
    "extraDistractors": [
     "Машина — принадлежит сотруднику гостиницы",
     "Машина — не принадлежит никому"
    ],
    "accepted": [
     "It is ours",
     "It's ours"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   }
  ]
 },
 "L-E04-013": {
  "word": "theirs",
  "cases": [
   {
    "expected": "The suitcases are theirs",
    "meaning": "Чемоданы — принадлежит им",
    "wrong": "The suitcases are ours",
    "wrongMeaning": "Чемоданы — принадлежит нам",
    "lexical": [
     "L-A02-007",
     {
      "id": "L-P05-001",
      "form": "suitcases"
     },
     {
      "id": "L-A01-007",
      "form": "are"
     }
    ],
    "grammar": [
     "G68.theirs",
     "G18.the",
     "G16.s"
    ],
    "scene": "Чемоданы других гостей",
    "extraDistractors": [
     "Чемоданы — принадлежит сотруднику гостиницы",
     "Чемоданы — не принадлежит никому"
    ],
    "accepted": [
     "They are theirs",
     "They're theirs"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   },
   {
    "expected": "The car is theirs",
    "meaning": "Машина — принадлежит им",
    "wrong": "The car is ours",
    "wrongMeaning": "Машина — принадлежит нам",
    "lexical": [
     "L-A02-007",
     "L-T01-001",
     {
      "id": "L-A01-007",
      "form": "is"
     }
    ],
    "grammar": [
     "G68.theirs",
     "G18.the"
    ],
    "scene": "Машина соседей, не Алисы",
    "extraDistractors": [
     "Машина — принадлежит сотруднику гостиницы",
     "Машина — не принадлежит никому"
    ],
    "accepted": [
     "It is theirs",
     "It's theirs"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   },
   {
    "expected": "The tickets are theirs",
    "meaning": "Билеты — принадлежит им",
    "wrong": "The tickets are ours",
    "wrongMeaning": "Билеты — принадлежит нам",
    "lexical": [
     "L-A02-007",
     {
      "id": "L-P01-003",
      "form": "tickets"
     },
     {
      "id": "L-A01-007",
      "form": "are"
     }
    ],
    "grammar": [
     "G68.theirs",
     "G18.the",
     "G16.s"
    ],
    "scene": "Билеты других пассажиров",
    "extraDistractors": [
     "Билеты — принадлежит сотруднику гостиницы",
     "Билеты — не принадлежит никому"
    ],
    "accepted": [
     "They are theirs",
     "They're theirs"
    ],
    "alternatives": [],
    "recognitionScene": "Сверка принадлежности вещей"
   }
  ]
 },
 "L-C03-001": {
  "word": "half past",
  "cases": [
   {
    "expected": "At half past six",
    "meaning": "В 6:30 (в половине седьмого)",
    "wrong": "At half past seven",
    "wrongMeaning": "В 7:30 (в половине восьмого)",
    "lexical": [
     "L-C03-003",
     "L-P10-007"
    ],
    "grammar": [
     "G42.past",
     "G42.at"
    ],
    "scene": "Расписание: рейс отправляется в 06:30; ответь, во сколько",
    "extraDistractors": [
     "В 06:15",
     "В 06:45"
    ],
    "accepted": [],
    "alternatives": [
     "At six thirty",
     "Half past six"
    ],
    "recognitionScene": "Расписание"
   },
   {
    "expected": "Half past nine",
    "meaning": "9:30 (половина десятого)",
    "wrong": "Half past eight",
    "wrongMeaning": "8:30 (половина девятого)",
    "lexical": [
     "L-P10-010"
    ],
    "grammar": [
     "G42.past"
    ],
    "scene": "Часы: уточнение времени",
    "extraDistractors": [
     "09:15",
     "09:45"
    ],
    "accepted": [],
    "alternatives": [
     "Nine thirty"
    ],
    "recognitionScene": "Расписание"
   },
   {
    "expected": "Half past two",
    "meaning": "2:30 (половина третьего)",
    "wrong": "Half past three",
    "wrongMeaning": "3:30 (половина четвёртого)",
    "lexical": [
     "L-P10-003"
    ],
    "grammar": [
     "G42.past"
    ],
    "scene": "Часы: уточнение времени",
    "extraDistractors": [
     "02:15",
     "02:45"
    ],
    "accepted": [],
    "alternatives": [
     "Two thirty"
    ],
    "recognitionScene": "Расписание"
   }
  ]
 },
 "L-U05-026": {
  "word": "quarter to",
  "cases": [
   {
    "expected": "Quarter to nine",
    "meaning": "8:45 (без четверти девять)",
    "wrong": "Quarter past nine",
    "wrongMeaning": "9:15 (четверть десятого)",
    "lexical": [
     "L-P10-010"
    ],
    "grammar": [
     "G42.to"
    ],
    "scene": "Часы: уточнение времени",
    "extraDistractors": [
     "09:45",
     "08:15"
    ],
    "accepted": [
     "A quarter to nine"
    ],
    "alternatives": [
     "Eight forty-five"
    ],
    "recognitionScene": "Расписание"
   },
   {
    "expected": "Quarter to eleven",
    "meaning": "10:45 (без четверти одиннадцать)",
    "wrong": "Quarter past eleven",
    "wrongMeaning": "11:15 (четверть двенадцатого)",
    "lexical": [
     "L-P11-001"
    ],
    "grammar": [
     "G42.to"
    ],
    "scene": "Часы: уточнение времени",
    "extraDistractors": [
     "11:45",
     "10:15"
    ],
    "accepted": [
     "A quarter to eleven"
    ],
    "alternatives": [
     "Ten forty-five"
    ],
    "recognitionScene": "Расписание"
   },
   {
    "expected": "At quarter to six",
    "meaning": "В 5:45 (без четверти шесть)",
    "wrong": "At quarter past six",
    "wrongMeaning": "В 6:15 (в четверть седьмого)",
    "lexical": [
     "L-C03-003",
     "L-P10-007"
    ],
    "grammar": [
     "G42.to",
     "G42.at"
    ],
    "scene": "Расписание: поезд отправляется в 05:45; ответь, во сколько",
    "extraDistractors": [
     "В 06:45",
     "В 05:15"
    ],
    "accepted": [
     "At a quarter to six"
    ],
    "alternatives": [
     "At five forty-five",
     "Quarter to six"
    ],
    "recognitionScene": "Расписание"
   }
  ]
 },
 "L-A06-004": {
  "word": "under",
  "cases": [
   {
    "expected": "under the table",
    "meaning": "под столом",
    "wrong": "on the table",
    "wrongMeaning": "на столе",
    "lexical": [
     "L-A02-007",
     "L-K04-008"
    ],
    "grammar": [
     "G15.under",
     "G18.the"
    ],
    "scene": "Сумка: положение относительно стола",
    "extraDistractors": [
     "у стола",
     "под стулом"
    ]
   },
   {
    "expected": "under the pillow",
    "meaning": "под подушкой",
    "wrong": "on the pillow",
    "wrongMeaning": "на подушке",
    "lexical": [
     "L-A02-007",
     "L-K13-018"
    ],
    "grammar": [
     "G15.under",
     "G18.the"
    ],
    "scene": "Ключ: положение относительно подушки",
    "extraDistractors": [
     "рядом с подушкой",
     "под кроватью"
    ]
   },
   {
    "expected": "under the chair",
    "meaning": "под стулом",
    "wrong": "on the chair",
    "wrongMeaning": "на стуле",
    "lexical": [
     "L-A02-007",
     "L-K04-009"
    ],
    "grammar": [
     "G15.under",
     "G18.the"
    ],
    "scene": "Кошка: положение относительно стула",
    "extraDistractors": [
     "перед стулом",
     "под столом"
    ]
   }
  ]
 },
 "L-A06-007": {
  "word": "her",
  "cases": [
   {
    "expected": "her bag",
    "meaning": "её сумка (Анны)",
    "wrong": "his bag",
    "wrongMeaning": "его сумка",
    "lexical": [
     "L-P04-002"
    ],
    "grammar": [
     "G19.her"
    ],
    "scene": "Анна оставила сумку",
    "extraDistractors": [
     "моя сумка",
     "её телефон"
    ]
   },
   {
    "expected": "her phone",
    "meaning": "её телефон (мамы)",
    "wrong": "his phone",
    "wrongMeaning": "его телефон",
    "lexical": [
     "L-P04-001"
    ],
    "grammar": [
     "G19.her"
    ],
    "scene": "Мама оставила телефон",
    "extraDistractors": [
     "мой телефон",
     "её сумка"
    ]
   },
   {
    "expected": "her map",
    "meaning": "её карта (Мии)",
    "wrong": "his map",
    "wrongMeaning": "его карта",
    "lexical": [
     "L-T01-004"
    ],
    "grammar": [
     "G19.her"
    ],
    "scene": "Мия дала карту",
    "extraDistractors": [
     "моя карта",
     "её ключ"
    ]
   }
  ]
 },
 "L-A06-009": {
  "word": "our",
  "cases": [
   {
    "expected": "our key",
    "meaning": "наш общий ключ",
    "wrong": "your key",
    "wrongMeaning": "ваш ключ",
    "lexical": [
     "L-P04-004"
    ],
    "grammar": [
     "G19.our"
    ],
    "scene": "Ключ Алисы и друга",
    "extraDistractors": [
     "мой личный ключ",
     "наш билет"
    ]
   },
   {
    "expected": "our flat",
    "meaning": "наша общая квартира",
    "wrong": "your flat",
    "wrongMeaning": "ваша квартира",
    "lexical": [
     "L-K12-037"
    ],
    "grammar": [
     "G19.our"
    ],
    "scene": "Семья Алисы снимает квартиру",
    "extraDistractors": [
     "моя отдельная квартира",
     "наш офис"
    ]
   },
   {
    "expected": "our table",
    "meaning": "наш столик",
    "wrong": "your table",
    "wrongMeaning": "ваш столик",
    "lexical": [
     "L-K04-008"
    ],
    "grammar": [
     "G19.our"
    ],
    "scene": "Кафе: столик Алисы и спутника",
    "extraDistractors": [
     "мой отдельный столик",
     "наш номер"
    ]
   }
  ]
 },
 "L-A06-010": {
  "word": "their",
  "cases": [
   {
    "expected": "their suitcases",
    "meaning": "их чемоданы",
    "wrong": "our suitcases",
    "wrongMeaning": "наши чемоданы",
    "lexical": [
     {
      "id": "L-P05-001",
      "form": "suitcases"
     }
    ],
    "grammar": [
     "G19.their",
     "G16.s"
    ],
    "scene": "Багаж двух других гостей",
    "extraDistractors": [
     "мои чемоданы",
     "их ключи"
    ]
   },
   {
    "expected": "their keys",
    "meaning": "их ключи",
    "wrong": "our keys",
    "wrongMeaning": "наши ключи",
    "lexical": [
     {
      "id": "L-P04-004",
      "form": "keys"
     }
    ],
    "grammar": [
     "G19.their",
     "G16.s"
    ],
    "scene": "Соседи оставили ключи",
    "extraDistractors": [
     "мои ключи",
     "их билеты"
    ]
   },
   {
    "expected": "their passports",
    "meaning": "их паспорта",
    "wrong": "our passports",
    "wrongMeaning": "наши паспорта",
    "lexical": [
     {
      "id": "L-P04-003",
      "form": "passports"
     }
    ],
    "grammar": [
     "G19.their",
     "G16.s"
    ],
    "scene": "Группа других пассажиров",
    "extraDistractors": [
     "мои паспорта",
     "их сумки"
    ]
   }
  ]
 },
 "L-A07-001": {
  "word": "me",
  "cases": [
   {
    "expected": "Give me the key",
    "meaning": "Дай мне ключ",
    "wrong": "Give him the key",
    "wrongMeaning": "Дай ему ключ",
    "lexical": [
     "L-K02-006",
     "L-A02-007",
     "L-P04-004"
    ],
    "grammar": [
     "G33.me",
     "G34.positive",
     "G18.the"
    ],
    "scene": "Говорящий просит передать ключ",
    "extraDistractors": [
     "Дай мне билет",
     "Дай ей ключ"
    ],
    "accepted": [
     "Give the key to me"
    ],
    "alternatives": []
   },
   {
    "expected": "Wait for me",
    "meaning": "Подожди меня",
    "wrong": "Wait for him",
    "wrongMeaning": "Подожди его",
    "lexical": [
     "L-K02-021"
    ],
    "grammar": [
     "G33.me",
     "G34.positive"
    ],
    "scene": "Водитель у остановки; рамка wait for + человек (предлог внутри управляемого сочетания)",
    "extraDistractors": [
     "Подожди нас",
     "Позвони мне"
    ]
   },
   {
    "expected": "Call me",
    "meaning": "Позвони мне",
    "wrong": "Call her",
    "wrongMeaning": "Позвони ей",
    "lexical": [
     "L-K02-031"
    ],
    "grammar": [
     "G33.me",
     "G34.positive"
    ],
    "scene": "Обмен контактами",
    "extraDistractors": [
     "Позвони им",
     "Подожди меня"
    ]
   }
  ]
 },
 "L-A07-002": {
  "word": "you",
  "cases": [
   {
    "expected": "I wait for you",
    "meaning": "Я жду тебя",
    "wrong": "I wait for him",
    "wrongMeaning": "Я жду его",
    "lexical": [
     "L-P06-001",
     "L-K02-021"
    ],
    "grammar": [
     "G33.you",
     "G22.base"
    ],
    "scene": "Друг: регулярное ожидание у входа; рамка wait for + человек (предлог внутри управляемого сочетания)",
    "extraDistractors": [
     "Я жду их",
     "Ты ждёшь меня"
    ]
   },
   {
    "expected": "I see you",
    "meaning": "Я вижу вас",
    "wrong": "I see him",
    "wrongMeaning": "Я вижу его",
    "lexical": [
     "L-P06-001",
     "L-K02-011"
    ],
    "grammar": [
     "G33.you",
     "G22.base"
    ],
    "scene": "Водитель и пассажир: нашли друг друга",
    "extraDistractors": [
     "Я вижу её",
     "Вы видите меня"
    ]
   },
   {
    "expected": "I give you the ticket",
    "meaning": "Я даю тебе билет",
    "wrong": "I give him the ticket",
    "wrongMeaning": "Я даю ему билет",
    "lexical": [
     "L-P06-001",
     "L-K02-006",
     "L-A02-007",
     "L-P01-003"
    ],
    "grammar": [
     "G33.you",
     "G22.base",
     "G18.the"
    ],
    "scene": "Передача билета собеседнику",
    "extraDistractors": [
     "Я даю тебе ключ",
     "Я даю ей билет"
    ],
    "accepted": [
     "I give the ticket to you"
    ]
   }
  ]
 },
 "L-A07-003": {
  "word": "him",
  "cases": [
   {
    "expected": "Give him the key",
    "meaning": "Дай ему ключ",
    "wrong": "Give her the key",
    "wrongMeaning": "Дай ей ключ",
    "lexical": [
     "L-K02-006",
     "L-A02-007",
     "L-P04-004"
    ],
    "grammar": [
     "G33.him",
     "G34.positive",
     "G18.the"
    ],
    "scene": "Бен ждёт ключ",
    "extraDistractors": [
     "Дай ему билет",
     "Дай мне ключ"
    ],
    "accepted": [
     "Give the key to him"
    ]
   },
   {
    "expected": "Call him",
    "meaning": "Позвони ему",
    "wrong": "Call her",
    "wrongMeaning": "Позвони ей",
    "lexical": [
     "L-K02-031"
    ],
    "grammar": [
     "G33.him",
     "G34.positive"
    ],
    "scene": "Нужно связаться с отцом",
    "extraDistractors": [
     "Позвони им",
     "Подожди его"
    ]
   },
   {
    "expected": "I see him",
    "meaning": "Я вижу его",
    "wrong": "I see her",
    "wrongMeaning": "Я вижу её",
    "lexical": [
     "L-P06-001",
     "L-K02-011"
    ],
    "grammar": [
     "G33.him",
     "G22.base"
    ],
    "scene": "Том в зале ожидания",
    "extraDistractors": [
     "Я вижу их",
     "Он видит меня"
    ]
   }
  ]
 },
 "L-A07-004": {
  "word": "her",
  "cases": [
   {
    "expected": "Give her the map",
    "meaning": "Дай ей карту",
    "wrong": "Give him the map",
    "wrongMeaning": "Дай ему карту",
    "lexical": [
     "L-K02-006",
     "L-A02-007",
     "L-T01-004"
    ],
    "grammar": [
     "G33.her",
     "G34.positive",
     "G18.the"
    ],
    "scene": "Анне нужна карта",
    "extraDistractors": [
     "Дай ей ключ",
     "Дай мне карту"
    ],
    "accepted": [
     "Give the map to her"
    ]
   },
   {
    "expected": "Call her",
    "meaning": "Позвони ей",
    "wrong": "Call him",
    "wrongMeaning": "Позвони ему",
    "lexical": [
     "L-K02-031"
    ],
    "grammar": [
     "G33.her",
     "G34.positive"
    ],
    "scene": "Нужно связаться с сестрой",
    "extraDistractors": [
     "Позвони им",
     "Подожди её"
    ]
   },
   {
    "expected": "I see her",
    "meaning": "Я вижу её",
    "wrong": "I see him",
    "wrongMeaning": "Я вижу его",
    "lexical": [
     "L-P06-001",
     "L-K02-011"
    ],
    "grammar": [
     "G33.her",
     "G22.base"
    ],
    "scene": "Мия в зале ожидания",
    "extraDistractors": [
     "Я вижу их",
     "Она видит меня"
    ]
   }
  ]
 },
 "L-A07-005": {
  "word": "it",
  "cases": [
   {
    "expected": "Give it to me",
    "meaning": "Дай его мне (билет)",
    "wrong": "Give them to me",
    "wrongMeaning": "Дай их мне",
    "lexical": [
     "L-K02-006",
     "L-U06-001",
     "L-A07-001"
    ],
    "grammar": [
     "G33.it",
     "G33.me",
     "G34.positive"
    ],
    "scene": "Речь об одном уже названном билете",
    "extraDistractors": [
     "Дай его ему",
     "Покажи его мне"
    ]
   },
   {
    "expected": "Put it on the table",
    "meaning": "Положи его на стол (ключ)",
    "wrong": "Put them on the table",
    "wrongMeaning": "Положи их на стол",
    "lexical": [
     "L-U01-010",
     "L-A06-002",
     "L-A02-007",
     "L-K04-008"
    ],
    "grammar": [
     "G33.it",
     "G34.positive",
     "G15.on",
     "G18.the"
    ],
    "scene": "Речь об одном уже названном ключе",
    "extraDistractors": [
     "Положи его под стол",
     "Положи его на стул"
    ]
   },
   {
    "expected": "I see it",
    "meaning": "Я вижу её (сумку)",
    "wrong": "I see them",
    "wrongMeaning": "Я вижу их",
    "lexical": [
     "L-P06-001",
     "L-K02-011"
    ],
    "grammar": [
     "G33.it",
     "G22.base"
    ],
    "scene": "Речь об одной уже названной сумке",
    "extraDistractors": [
     "Я вижу тебя",
     "Я не вижу её"
    ]
   }
  ]
 },
 "L-A07-006": {
  "word": "us",
  "cases": [
   {
    "expected": "Wait for us",
    "meaning": "Подожди нас",
    "wrong": "Wait for them",
    "wrongMeaning": "Подожди их",
    "lexical": [
     "L-K02-021"
    ],
    "grammar": [
     "G33.us",
     "G34.positive"
    ],
    "scene": "Друг ждёт Алису и спутника; рамка wait for + человек (предлог внутри управляемого сочетания)",
    "extraDistractors": [
     "Подожди меня",
     "Позвони нам"
    ]
   },
   {
    "expected": "Give us the key",
    "meaning": "Дай нам ключ",
    "wrong": "Give them the key",
    "wrongMeaning": "Дай им ключ",
    "lexical": [
     "L-K02-006",
     "L-A02-007",
     "L-P04-004"
    ],
    "grammar": [
     "G33.us",
     "G34.positive",
     "G18.the"
    ],
    "scene": "Общий ключ для Алисы и друга",
    "extraDistractors": [
     "Дай нам билет",
     "Дай мне ключ"
    ],
    "accepted": [
     "Give the key to us"
    ]
   },
   {
    "expected": "Call us",
    "meaning": "Позвони нам",
    "wrong": "Call them",
    "wrongMeaning": "Позвони им",
    "lexical": [
     "L-K02-031"
    ],
    "grammar": [
     "G33.us",
     "G34.positive"
    ],
    "scene": "Группа с Алисой ждёт звонка",
    "extraDistractors": [
     "Позвони мне",
     "Подожди нас"
    ]
   }
  ]
 },
 "L-A07-007": {
  "word": "them",
  "cases": [
   {
    "expected": "Wait for them",
    "meaning": "Подожди их",
    "wrong": "Wait for us",
    "wrongMeaning": "Подожди нас",
    "lexical": [
     "L-K02-021"
    ],
    "grammar": [
     "G33.them",
     "G34.positive"
    ],
    "scene": "Водитель ждёт двух других гостей; рамка wait for + человек (предлог внутри управляемого сочетания)",
    "extraDistractors": [
     "Подожди меня",
     "Позвони им"
    ]
   },
   {
    "expected": "Give them the tickets",
    "meaning": "Дай им билеты",
    "wrong": "Give us the tickets",
    "wrongMeaning": "Дай нам билеты",
    "lexical": [
     "L-K02-006",
     "L-A02-007",
     {
      "id": "L-P01-003",
      "form": "tickets"
     }
    ],
    "grammar": [
     "G33.them",
     "G34.positive",
     "G18.the",
     "G16.s"
    ],
    "scene": "Билеты для других пассажиров",
    "extraDistractors": [
     "Дай им ключи",
     "Дай мне билеты"
    ],
    "accepted": [
     "Give the tickets to them"
    ]
   },
   {
    "expected": "Call them",
    "meaning": "Позвони им",
    "wrong": "Call us",
    "wrongMeaning": "Позвони нам",
    "lexical": [
     "L-K02-031"
    ],
    "grammar": [
     "G33.them",
     "G34.positive"
    ],
    "scene": "Нужно связаться с соседями",
    "extraDistractors": [
     "Позвони мне",
     "Подожди их"
    ]
   }
  ]
 },
 "L-A01-008": {
  "word": "here",
  "cases": [
   {
    "expected": "I work here",
    "meaning": "Я работаю здесь",
    "wrong": "I work there",
    "wrongMeaning": "Я работаю там",
    "lexical": [
     "L-P06-001",
     "L-K09-001"
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Друг спрашивает о месте работы; говорящий на рабочем месте",
    "extraDistractors": [
     "Я живу здесь",
     "Ты работаешь здесь"
    ]
   },
   {
    "expected": "Wait here",
    "meaning": "Подожди здесь",
    "wrong": "Wait there",
    "wrongMeaning": "Подожди там",
    "lexical": [
     "L-K02-021"
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Водитель: текущая точка ожидания",
    "extraDistractors": [
     "Подожди дома",
     "Иди сюда"
    ]
   },
   {
    "expected": "Put it here",
    "meaning": "Положи это сюда",
    "wrong": "Put it there",
    "wrongMeaning": "Положи это туда",
    "lexical": [
     "L-U01-010",
     "L-A07-005"
    ],
    "grammar": [
     "G33.it",
     "G34.positive"
    ],
    "scene": "Посылка: место рядом с говорящим",
    "extraDistractors": [
     "Положи это на пол",
     "Возьми это"
    ]
   }
  ]
 },
 "L-A06-005": {
  "word": "there",
  "cases": [
   {
    "expected": "Wait there",
    "meaning": "Подожди там",
    "wrong": "Wait here",
    "wrongMeaning": "Подожди здесь",
    "lexical": [
     "L-K02-021"
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Показывают на дальнюю точку у двери",
    "extraDistractors": [
     "Иди туда",
     "Подожди дома"
    ]
   },
   {
    "expected": "I work there",
    "meaning": "Я работаю там",
    "wrong": "I work here",
    "wrongMeaning": "Я работаю здесь",
    "lexical": [
     "L-P06-001",
     "L-K09-001"
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Другое место работы на карте",
    "extraDistractors": [
     "Ты работаешь там",
     "Я живу там"
    ]
   },
   {
    "expected": "Put it there",
    "meaning": "Положи это туда",
    "wrong": "Put it here",
    "wrongMeaning": "Положи это сюда",
    "lexical": [
     "L-U01-010",
     "L-A07-005"
    ],
    "grammar": [
     "G33.it",
     "G34.positive"
    ],
    "scene": "Чемодан: указанная дальняя полка",
    "extraDistractors": [
     "Возьми это оттуда",
     "Положи это на пол"
    ]
   }
  ]
 },
 "L-C04-002": {
  "word": "without",
  "cases": [
   {
    "expected": "coffee without sugar",
    "meaning": "кофе без сахара",
    "wrong": "coffee with sugar",
    "wrongMeaning": "кофе с сахаром",
    "lexical": [
     "L-R01-015",
     "L-R01-013"
    ],
    "grammar": [
     "G18.zero"
    ],
    "scene": "Заказ напитка",
    "extraDistractors": [
     "чай без сахара",
     "кофе без молока"
    ]
   },
   {
    "expected": "go without luggage",
    "meaning": "ехать без багажа",
    "wrong": "go with luggage",
    "wrongMeaning": "ехать с багажом",
    "lexical": [
     "L-K02-002",
     "L-A04-010"
    ],
    "grammar": [
     "G34.positive",
     "G18.zero"
    ],
    "scene": "Поездка налегке",
    "extraDistractors": [
     "ехать без билета",
     "ехать с чемоданом"
    ]
   },
   {
    "expected": "salad without salt",
    "meaning": "салат без соли",
    "wrong": "salad with salt",
    "wrongMeaning": "салат с солью",
    "lexical": [
     "L-K05-017",
     "L-R01-012"
    ],
    "grammar": [
     "G18.zero"
    ],
    "scene": "Заказ блюда",
    "extraDistractors": [
     "суп без соли",
     "салат без масла"
    ]
   }
  ]
 },
 "L-K07-020": {
  "word": "straight",
  "cases": [
   {
    "expected": "Go straight",
    "meaning": "Иди прямо",
    "wrong": "Turn left",
    "wrongMeaning": "Поверни налево",
    "lexical": [
     "L-K02-002"
    ],
    "grammar": [
     "G45.straight",
     "G34.positive"
    ],
    "scene": "На перекрёстке: без поворота",
    "extraDistractors": [
     "Поверни направо",
     "Иди назад"
    ]
   },
   {
    "expected": "Go straight to the station",
    "meaning": "Иди прямо до станции",
    "wrong": "Go straight to the hotel",
    "wrongMeaning": "Иди прямо до гостиницы",
    "lexical": [
     "L-K02-002",
     "L-U06-001",
     "L-A02-007",
     "L-K07-001"
    ],
    "grammar": [
     "G45.straight",
     "G34.positive",
     "G45.tofrom",
     "G18.the"
    ],
    "scene": "Маршрут вдоль улицы: продолжить прямо к станции",
    "extraDistractors": [
     "Поверни к станции",
     "Иди прямо до банка"
    ],
    "accepted": [
     "Walk straight to the station"
    ],
    "alternatives": []
   },
   {
    "expected": "Walk straight",
    "meaning": "Иди пешком прямо",
    "wrong": "Walk back",
    "wrongMeaning": "Иди пешком назад",
    "lexical": [
     "L-K09-011"
    ],
    "grammar": [
     "G45.straight",
     "G34.positive"
    ],
    "scene": "Коридор: направление движения",
    "extraDistractors": [
     "Иди налево",
     "Иди направо"
    ]
   }
  ]
 },
 "L-K07-021": {
  "word": "near",
  "cases": [
   {
    "expected": "near the house",
    "meaning": "недалеко от дома",
    "wrong": "far from the house",
    "wrongMeaning": "далеко от дома",
    "lexical": [
     "L-A02-007",
     "L-K12-038"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Банк на небольшом расстоянии от дома",
    "extraDistractors": [
     "в доме",
     "недалеко от школы"
    ]
   },
   {
    "expected": "near the station",
    "meaning": "недалеко от станции",
    "wrong": "far from the station",
    "wrongMeaning": "далеко от станции",
    "lexical": [
     "L-A02-007",
     "L-K07-001"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Магазин в нескольких минутах от станции",
    "extraDistractors": [
     "внутри станции",
     "недалеко от парка"
    ]
   },
   {
    "expected": "near the school",
    "meaning": "недалеко от школы",
    "wrong": "far from the school",
    "wrongMeaning": "далеко от школы",
    "lexical": [
     "L-A02-007",
     "L-U03-004"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Парк вблизи школы",
    "extraDistractors": [
     "за школой",
     "недалеко от вокзала"
    ]
   }
  ]
 },
 "L-K07-022": {
  "word": "next to",
  "cases": [
   {
    "expected": "next to the café",
    "meaning": "непосредственно рядом с кафе",
    "wrong": "opposite the café",
    "wrongMeaning": "напротив кафе",
    "lexical": [
     "L-A02-007",
     "L-R01-002"
    ],
    "grammar": [
     "G45.next",
     "G18.the"
    ],
    "scene": "Аптека соседствует с кафе",
    "extraDistractors": [
     "внутри кафе",
     "рядом с банком"
    ]
   },
   {
    "expected": "next to the table",
    "meaning": "непосредственно рядом со столом",
    "wrong": "under the table",
    "wrongMeaning": "под столом",
    "lexical": [
     "L-A02-007",
     "L-K04-008"
    ],
    "grammar": [
     "G45.next",
     "G18.the"
    ],
    "scene": "Сумка вплотную к столу",
    "extraDistractors": [
     "на столе",
     "рядом с кроватью"
    ]
   },
   {
    "expected": "next to the door",
    "meaning": "непосредственно рядом с дверью",
    "wrong": "opposite the door",
    "wrongMeaning": "напротив двери",
    "lexical": [
     "L-A02-007",
     "L-K04-006"
    ],
    "grammar": [
     "G45.next",
     "G18.the"
    ],
    "scene": "Отель: соседняя точка непосредственно у входной двери",
    "extraDistractors": [
     "за дверью",
     "рядом с окном"
    ]
   }
  ]
 },
 "L-K07-023": {
  "word": "opposite",
  "cases": [
   {
    "expected": "opposite the museum",
    "meaning": "напротив музея",
    "wrong": "next to the museum",
    "wrongMeaning": "рядом с музеем",
    "lexical": [
     "L-A02-007",
     "L-K07-017"
    ],
    "grammar": [
     "G45.opposite",
     "G18.the"
    ],
    "scene": "Кафе на другой стороне улицы от музея",
    "extraDistractors": [
     "в музее",
     "напротив банка"
    ]
   },
   {
    "expected": "opposite the door",
    "meaning": "напротив двери",
    "wrong": "next to the door",
    "wrongMeaning": "рядом с дверью",
    "lexical": [
     "L-A02-007",
     "L-K04-006"
    ],
    "grammar": [
     "G45.opposite",
     "G18.the"
    ],
    "scene": "Окно на противоположной стене",
    "extraDistractors": [
     "за дверью",
     "напротив окна"
    ]
   },
   {
    "expected": "opposite the shop",
    "meaning": "напротив магазина",
    "wrong": "next to the shop",
    "wrongMeaning": "рядом с магазином",
    "lexical": [
     "L-A02-007",
     "L-K07-015"
    ],
    "grammar": [
     "G45.opposite",
     "G18.the"
    ],
    "scene": "Точка на противоположной стороне от магазина",
    "extraDistractors": [
     "в магазине",
     "напротив гостиницы"
    ]
   }
  ]
 },
 "L-K07-024": {
  "word": "between",
  "cases": [
   {
    "expected": "between the shops",
    "meaning": "между магазинами",
    "wrong": "next to the shops",
    "wrongMeaning": "рядом с магазинами",
    "lexical": [
     "L-A02-007",
     {
      "id": "L-K07-015",
      "form": "shops"
     }
    ],
    "grammar": [
     "G45.between",
     "G18.the",
     "G16.s"
    ],
    "scene": "Банк между двумя магазинами",
    "extraDistractors": [
     "внутри магазина",
     "между банками"
    ]
   },
   {
    "expected": "between the book and the phone",
    "meaning": "между книгой и телефоном",
    "wrong": "under the book",
    "wrongMeaning": "под книгой",
    "lexical": [
     "L-A02-007",
     "L-P04-005",
     "L-K10-001",
     "L-P04-001"
    ],
    "grammar": [
     "G45.between",
     "G18.the",
     "G71.and"
    ],
    "scene": "Ключ между книгой и телефоном",
    "extraDistractors": [
     "на телефоне",
     "между сумкой и книгой"
    ]
   },
   {
    "expected": "between the tables",
    "meaning": "между столами",
    "wrong": "under the tables",
    "wrongMeaning": "под столами",
    "lexical": [
     "L-A02-007",
     {
      "id": "L-K04-008",
      "form": "tables"
     }
    ],
    "grammar": [
     "G45.between",
     "G18.the",
     "G16.s"
    ],
    "scene": "Стул между двумя столами",
    "extraDistractors": [
     "на столе",
     "между кроватями"
    ]
   }
  ]
 },
 "L-K07-025": {
  "word": "in front of",
  "cases": [
   {
    "expected": "in front of the hotel",
    "meaning": "перед гостиницей",
    "wrong": "behind the hotel",
    "wrongMeaning": "за гостиницей",
    "lexical": [
     "L-A02-007",
     "L-K07-014"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Машина перед гостиницей",
    "extraDistractors": [
     "в гостинице",
     "перед банком"
    ]
   },
   {
    "expected": "in front of the window",
    "meaning": "перед окном",
    "wrong": "behind the window",
    "wrongMeaning": "за окном",
    "lexical": [
     "L-A02-007",
     "L-K04-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Стул перед окном",
    "extraDistractors": [
     "под окном",
     "перед дверью"
    ]
   },
   {
    "expected": "in front of the door",
    "meaning": "перед дверью",
    "wrong": "behind the door",
    "wrongMeaning": "за дверью",
    "lexical": [
     "L-A02-007",
     "L-K04-006"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Человек перед дверью",
    "extraDistractors": [
     "рядом с дверью",
     "перед окном"
    ]
   }
  ]
 },
 "L-U02-001": {
  "word": "by",
  "cases": [
   {
    "expected": "by bus",
    "meaning": "на автобусе",
    "wrong": "by train",
    "wrongMeaning": "на поезде",
    "lexical": [
     "L-K07-002"
    ],
    "grammar": [
     "G45.by"
    ],
    "scene": "Способ поездки: автобус",
    "extraDistractors": [
     "на такси",
     "пешком"
    ]
   },
   {
    "expected": "by train",
    "meaning": "на поезде",
    "wrong": "by bus",
    "wrongMeaning": "на автобусе",
    "lexical": [
     "L-K07-003"
    ],
    "grammar": [
     "G45.by"
    ],
    "scene": "Способ поездки: поезд",
    "extraDistractors": [
     "на машине",
     "пешком"
    ]
   },
   {
    "expected": "by taxi",
    "meaning": "на такси",
    "wrong": "by car",
    "wrongMeaning": "на машине (не такси)",
    "lexical": [
     "L-K07-004"
    ],
    "grammar": [
     "G45.by"
    ],
    "scene": "Способ поездки: нанятая машина",
    "extraDistractors": [
     "на автобусе",
     "на поезде"
    ]
   }
  ]
 },
 "L-U02-029": {
  "word": "across",
  "cases": [
   {
    "expected": "across the street",
    "meaning": "через улицу на другую сторону",
    "wrong": "along the street",
    "wrongMeaning": "вдоль улицы",
    "lexical": [
     "L-A02-007",
     "L-K07-007"
    ],
    "grammar": [
     "G45.across",
     "G18.the"
    ],
    "scene": "Пешеход переходит улицу",
    "extraDistractors": [
     "по краю улицы",
     "через реку"
    ]
   },
   {
    "expected": "across the river",
    "meaning": "через реку на другой берег",
    "wrong": "along the river",
    "wrongMeaning": "вдоль реки",
    "lexical": [
     "L-A02-007",
     "L-K12-035"
    ],
    "grammar": [
     "G45.across",
     "G18.the"
    ],
    "scene": "Переправа на другой берег",
    "extraDistractors": [
     "в реке",
     "через дорогу"
    ]
   },
   {
    "expected": "across the road",
    "meaning": "через дорогу на другую сторону",
    "wrong": "along the road",
    "wrongMeaning": "вдоль дороги",
    "lexical": [
     "L-A02-007",
     "L-K07-008"
    ],
    "grammar": [
     "G45.across",
     "G18.the"
    ],
    "scene": "Переход с одного края дороги на другой",
    "extraDistractors": [
     "по краю дороги",
     "через реку"
    ]
   }
  ]
 },
 "L-U02-030": {
  "word": "along",
  "cases": [
   {
    "expected": "along the street",
    "meaning": "вдоль улицы",
    "wrong": "across the street",
    "wrongMeaning": "поперёк улицы",
    "lexical": [
     "L-A02-007",
     "L-K07-007"
    ],
    "grammar": [
     "G45.along",
     "G18.the"
    ],
    "scene": "Маршрут параллельно улице",
    "extraDistractors": [
     "внутри здания",
     "вдоль реки"
    ]
   },
   {
    "expected": "along the river",
    "meaning": "вдоль реки",
    "wrong": "across the river",
    "wrongMeaning": "поперёк реки",
    "lexical": [
     "L-A02-007",
     "L-K12-035"
    ],
    "grammar": [
     "G45.along",
     "G18.the"
    ],
    "scene": "Прогулка по берегу",
    "extraDistractors": [
     "на другом берегу",
     "вдоль стены"
    ]
   },
   {
    "expected": "along the wall",
    "meaning": "вдоль стены",
    "wrong": "across the room",
    "wrongMeaning": "через комнату",
    "lexical": [
     "L-A02-007",
     "L-K12-039"
    ],
    "grammar": [
     "G45.along",
     "G18.the"
    ],
    "scene": "Маршрут параллельно стене",
    "extraDistractors": [
     "за стеной",
     "вдоль дороги"
    ]
   }
  ]
 },
 "L-K06-014": {
  "word": "always",
  "cases": [
   {
    "expected": "I always work",
    "meaning": "Я всегда работаю",
    "wrong": "I sometimes work",
    "wrongMeaning": "Я иногда работаю",
    "lexical": [
     "L-P06-001",
     "L-K09-001"
    ],
    "grammar": [
     "G22.base",
     "G44.verb"
    ],
    "scene": "График: все оговорённые дни",
    "extraDistractors": [
     "Я никогда не работаю",
     "Я всегда отдыхаю"
    ]
   },
   {
    "expected": "I always walk",
    "meaning": "Я всегда хожу пешком",
    "wrong": "I usually walk",
    "wrongMeaning": "Я обычно хожу пешком",
    "lexical": [
     "L-P06-001",
     "L-K09-011"
    ],
    "grammar": [
     "G22.base",
     "G44.verb"
    ],
    "scene": "Путь на работу: каждый раз пешком",
    "extraDistractors": [
     "Я иногда хожу пешком",
     "Я всегда езжу на машине"
    ]
   },
   {
    "expected": "We always pay",
    "meaning": "Мы всегда платим",
    "wrong": "We sometimes pay",
    "wrongMeaning": "Мы иногда платим",
    "lexical": [
     "L-A01-005",
     "L-K02-029"
    ],
    "grammar": [
     "G22.plural",
     "G44.verb"
    ],
    "scene": "Правило семьи: каждый раз оплачивать",
    "extraDistractors": [
     "Мы никогда не платим",
     "Мы всегда ждём"
    ]
   }
  ]
 },
 "L-K06-015": {
  "word": "usually",
  "cases": [
   {
    "expected": "I usually work",
    "meaning": "Я обычно работаю",
    "wrong": "I always work",
    "wrongMeaning": "Я всегда работаю",
    "lexical": [
     "L-P06-001",
     "L-K09-001"
    ],
    "grammar": [
     "G22.base",
     "G44.verb"
    ],
    "scene": "График: большинство дней",
    "extraDistractors": [
     "Я иногда работаю",
     "Я обычно отдыхаю"
    ]
   },
   {
    "expected": "I usually walk",
    "meaning": "Я обычно хожу пешком",
    "wrong": "I never walk",
    "wrongMeaning": "Я никогда не хожу пешком",
    "lexical": [
     "L-P06-001",
     "L-K09-011"
    ],
    "grammar": [
     "G22.base",
     "G44.verb"
    ],
    "scene": "Обычный способ добраться пешком",
    "extraDistractors": [
     "Я всегда хожу пешком",
     "Я обычно езжу на машине"
    ]
   },
   {
    "expected": "We usually eat breakfast",
    "meaning": "Мы обычно завтракаем",
    "wrong": "We sometimes eat breakfast",
    "wrongMeaning": "Мы иногда завтракаем",
    "lexical": [
     "L-A01-005",
     "L-R01-016",
     "L-K05-019"
    ],
    "grammar": [
     "G22.plural",
     "G44.verb",
     "G18.zero"
    ],
    "scene": "Семейная привычка: завтрак в большинство дней",
    "extraDistractors": [
     "Мы никогда не завтракаем",
     "Мы обычно ужинаем"
    ]
   }
  ]
 },
 "L-K06-016": {
  "word": "sometimes",
  "cases": [
   {
    "expected": "I sometimes work",
    "meaning": "Я иногда работаю",
    "wrong": "I always work",
    "wrongMeaning": "Я всегда работаю",
    "lexical": [
     "L-P06-001",
     "L-K09-001"
    ],
    "grammar": [
     "G22.base",
     "G44.verb"
    ],
    "scene": "График: лишь некоторые дни",
    "extraDistractors": [
     "Я никогда не работаю",
     "Я иногда отдыхаю"
    ]
   },
   {
    "expected": "I sometimes take a taxi",
    "meaning": "Я иногда езжу на такси",
    "wrong": "I usually take a taxi",
    "wrongMeaning": "Я обычно езжу на такси",
    "lexical": [
     "L-P06-001",
     "L-Z01-007",
     "L-A02-005",
     "L-K07-004"
    ],
    "grammar": [
     "G22.base",
     "G44.verb",
     "G07.a"
    ],
    "scene": "Транспорт: такси лишь время от времени",
    "extraDistractors": [
     "Я всегда езжу на такси",
     "Я иногда езжу на автобусе"
    ]
   },
   {
    "expected": "We sometimes eat breakfast",
    "meaning": "Мы иногда завтракаем",
    "wrong": "We never eat breakfast",
    "wrongMeaning": "Мы никогда не завтракаем",
    "lexical": [
     "L-A01-005",
     "L-R01-016",
     "L-K05-019"
    ],
    "grammar": [
     "G22.plural",
     "G44.verb",
     "G18.zero"
    ],
    "scene": "Семейный график: завтрак не каждый день",
    "extraDistractors": [
     "Мы всегда завтракаем",
     "Мы иногда ужинаем"
    ]
   }
  ]
 },
 "L-U02-014": {
  "word": "often",
  "cases": [
   {
    "expected": "I often take a bus",
    "meaning": "Я часто езжу на автобусе",
    "wrong": "I sometimes take a bus",
    "wrongMeaning": "Я иногда езжу на автобусе",
    "lexical": [
     "L-P06-001",
     "L-Z01-007",
     "L-A02-005",
     "L-K07-002"
    ],
    "grammar": [
     "G22.base",
     "G44.verb",
     "G07.a"
    ],
    "scene": "Регулярный маршрут: высокая частота поездок",
    "extraDistractors": [
     "Я никогда не езжу на автобусе",
     "Я часто езжу на такси"
    ]
   },
   {
    "expected": "I often read",
    "meaning": "Я часто читаю",
    "wrong": "I never read",
    "wrongMeaning": "Я никогда не читаю",
    "lexical": [
     "L-P06-001",
     "L-K09-008"
    ],
    "grammar": [
     "G22.base",
     "G44.verb"
    ],
    "scene": "Чтение в свободное время",
    "extraDistractors": [
     "Я иногда читаю",
     "Я часто пишу"
    ]
   },
   {
    "expected": "We often meet",
    "meaning": "Мы часто встречаемся",
    "wrong": "We sometimes meet",
    "wrongMeaning": "Мы иногда встречаемся",
    "lexical": [
     "L-A01-005",
     "L-K01-008"
    ],
    "grammar": [
     "G22.plural",
     "G44.verb"
    ],
    "scene": "Друзья: встречи много раз за месяц",
    "extraDistractors": [
     "Мы никогда не встречаемся",
     "Мы часто звоним"
    ]
   }
  ]
 },
 "L-Z02-008": {
  "word": "never",
  "cases": [
   {
    "expected": "I never work",
    "meaning": "Я никогда не работаю",
    "wrong": "I sometimes work",
    "wrongMeaning": "Я иногда работаю",
    "lexical": [
     "L-P06-001",
     "L-K09-001"
    ],
    "grammar": [
     "G22.base",
     "G44.verb"
    ],
    "scene": "График на выходных: ни разу не работаю",
    "extraDistractors": [
     "Я всегда работаю",
     "Я никогда не отдыхаю"
    ]
   },
   {
    "expected": "I never drive",
    "meaning": "Я никогда не вожу машину",
    "wrong": "I often drive",
    "wrongMeaning": "Я часто вожу машину",
    "lexical": [
     "L-P06-001",
     "L-K09-012"
    ],
    "grammar": [
     "G22.base",
     "G44.verb"
    ],
    "scene": "Транспортная привычка: не вожу ни разу",
    "extraDistractors": [
     "Я иногда вожу машину",
     "Я никогда не хожу пешком"
    ]
   },
   {
    "expected": "We never eat breakfast",
    "meaning": "Мы никогда не завтракаем",
    "wrong": "We usually eat breakfast",
    "wrongMeaning": "Мы обычно завтракаем",
    "lexical": [
     "L-A01-005",
     "L-R01-016",
     "L-K05-019"
    ],
    "grammar": [
     "G22.plural",
     "G44.verb",
     "G18.zero"
    ],
    "scene": "Семейная привычка: нулевая частота завтрака",
    "extraDistractors": [
     "Мы иногда завтракаем",
     "Мы никогда не ужинаем"
    ]
   }
  ]
 },
 "L-K06-012": {
  "word": "early",
  "cases": [
   {
    "expected": "I arrive early",
    "meaning": "Я прихожу рано",
    "wrong": "I arrive late",
    "wrongMeaning": "Я прихожу поздно",
    "lexical": [
     "L-P06-001",
     "L-K09-020"
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Встреча: до назначенного времени",
    "extraDistractors": [
     "Я ухожу рано",
     "Я прихожу вовремя"
    ]
   },
   {
    "expected": "I get up early",
    "meaning": "Я встаю рано",
    "wrong": "I get up late",
    "wrongMeaning": "Я встаю поздно",
    "lexical": [
     "L-P06-001",
     "L-K09-023"
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Будильник на раннее утро",
    "extraDistractors": [
     "Я ложусь спать рано",
     "Я встаю в полдень"
    ]
   },
   {
    "expected": "We leave early",
    "meaning": "Мы уходим рано",
    "wrong": "We leave late",
    "wrongMeaning": "Мы уходим поздно",
    "lexical": [
     "L-A01-005",
     "L-K09-021"
    ],
    "grammar": [
     "G22.plural"
    ],
    "scene": "Выезд до привычного времени",
    "extraDistractors": [
     "Мы приезжаем рано",
     "Мы уходим вовремя"
    ]
   }
  ]
 },
 "L-K06-013": {
  "word": "late",
  "cases": [
   {
    "expected": "I arrive late",
    "meaning": "Я прихожу поздно",
    "wrong": "I arrive early",
    "wrongMeaning": "Я прихожу рано",
    "lexical": [
     "L-P06-001",
     "L-K09-020"
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Встреча: после назначенного времени",
    "extraDistractors": [
     "Я ухожу поздно",
     "Я прихожу вовремя"
    ]
   },
   {
    "expected": "I go to bed late",
    "meaning": "Я ложусь спать поздно",
    "wrong": "I go to bed early",
    "wrongMeaning": "Я ложусь спать рано",
    "lexical": [
     "L-P06-001",
     "L-K09-024"
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Поздний отход ко сну",
    "extraDistractors": [
     "Я встаю поздно",
     "Я ложусь спать рано утром"
    ]
   },
   {
    "expected": "We leave late",
    "meaning": "Мы уходим поздно",
    "wrong": "We leave early",
    "wrongMeaning": "Мы уходим рано",
    "lexical": [
     "L-A01-005",
     "L-K09-021"
    ],
    "grammar": [
     "G22.plural"
    ],
    "scene": "Выезд позже обычного",
    "extraDistractors": [
     "Мы приезжаем поздно",
     "Мы уходим вовремя"
    ]
   }
  ]
 },
 "L-K10-009": {
  "word": "now",
  "cases": [
   {
    "expected": "I need it now",
    "meaning": "Мне это нужно сейчас",
    "wrong": "I need it later",
    "wrongMeaning": "Мне это нужно позже",
    "lexical": [
     "L-P06-001",
     "L-P07-001",
     "L-A07-005"
    ],
    "grammar": [
     "G08.need",
     "G33.it"
    ],
    "scene": "Текущий запрос: вещь нужна немедленно",
    "extraDistractors": [
     "Мне это нужно завтра",
     "Мне это не нужно"
    ]
   },
   {
    "expected": "Call now",
    "meaning": "Позвони сейчас",
    "wrong": "Call later",
    "wrongMeaning": "Позвони позже",
    "lexical": [
     "L-K02-031"
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Просьба о немедленном звонке",
    "extraDistractors": [
     "Позвони завтра",
     "Подожди сейчас"
    ]
   },
   {
    "expected": "Pay now",
    "meaning": "Заплати сейчас",
    "wrong": "Pay later",
    "wrongMeaning": "Заплати позже",
    "lexical": [
     "L-K02-029"
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Расчёт: оплата немедленно",
    "extraDistractors": [
     "Заплати завтра",
     "Не плати"
    ]
   }
  ]
 },
 "L-U02-018": {
  "word": "later",
  "cases": [
   {
    "expected": "Call later",
    "meaning": "Позвони позже",
    "wrong": "Call now",
    "wrongMeaning": "Позвони сейчас",
    "lexical": [
     "L-K02-031"
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Звонок отложен",
    "extraDistractors": [
     "Позвони раньше",
     "Подожди сейчас"
    ]
   },
   {
    "expected": "Meet later",
    "meaning": "Встреться позже",
    "wrong": "Meet now",
    "wrongMeaning": "Встреться сейчас",
    "lexical": [
     "L-K01-008"
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Встреча переносится на более позднее время",
    "extraDistractors": [
     "Встреться раньше",
     "Позвони позже"
    ]
   },
   {
    "expected": "Pay later",
    "meaning": "Заплати позже",
    "wrong": "Pay now",
    "wrongMeaning": "Заплати сейчас",
    "lexical": [
     "L-K02-029"
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Согласована отсрочка оплаты",
    "extraDistractors": [
     "Заплати раньше",
     "Не плати вообще"
    ]
   }
  ]
 },
 "L-K12-019": {
  "word": "snow",
  "cases": [
   {
    "expected": "some snow",
    "meaning": "немного снега",
    "wrong": "some rain",
    "wrongMeaning": "немного дождя",
    "lexical": [
     "L-R02-001"
    ],
    "grammar": [
     "G38.some"
    ],
    "scene": "Погода: количество выпавших осадков",
    "extraDistractors": [
     "много снега",
     "немного песка"
    ]
   },
   {
    "expected": "snow on the car",
    "meaning": "снег на машине",
    "wrong": "ice on the car",
    "wrongMeaning": "лёд на машине",
    "lexical": [
     "L-A06-002",
     "L-A02-007",
     "L-T01-001"
    ],
    "grammar": [
     "G15.on",
     "G18.the",
     "G18.zero"
    ],
    "scene": "Стоянка: осадки на кузове",
    "extraDistractors": [
     "снег под машиной",
     "грязь на машине"
    ]
   },
   {
    "expected": "snow on the road",
    "meaning": "снег на дороге",
    "wrong": "water on the road",
    "wrongMeaning": "вода на дороге",
    "lexical": [
     "L-A06-002",
     "L-A02-007",
     "L-K07-008"
    ],
    "grammar": [
     "G15.on",
     "G18.the",
     "G18.zero"
    ],
    "scene": "Зимний маршрут: покрытие дороги",
    "extraDistractors": [
     "снег рядом с дорогой",
     "лёд на дороге"
    ]
   }
  ]
 },
 "L-K12-020": {
  "word": "sun",
  "cases": [
   {
    "expected": "the sun",
    "meaning": "солнце как дневное светило",
    "wrong": "the moon",
    "wrongMeaning": "луна",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Дневная схема погоды: источник естественного света",
    "extraDistractors": [
     "звезда в ночном небе",
     "облако"
    ]
   },
   {
    "expected": "the sun in the sky",
    "meaning": "солнце в небе",
    "wrong": "a cloud in the sky",
    "wrongMeaning": "облако в небе",
    "lexical": [
     "L-A02-007",
     "L-A06-001",
     "L-K12-024"
    ],
    "grammar": [
     "G18.the",
     "G15.in"
    ],
    "scene": "Вид из окна: небесные объекты",
    "extraDistractors": [
     "луна в небе",
     "самолёт в небе"
    ]
   },
   {
    "expected": "the warm sun",
    "meaning": "тёплое солнце",
    "wrong": "the cold wind",
    "wrongMeaning": "холодный ветер",
    "lexical": [
     "L-A02-007",
     "L-Z02-004"
    ],
    "grammar": [
     "G18.the",
     "G21.attr"
    ],
    "scene": "Прогулка: ощущение тепла от дневного света",
    "extraDistractors": [
     "жаркое солнце",
     "тёплый ветер"
    ]
   }
  ]
 },
 "L-K12-021": {
  "word": "wind",
  "cases": [
   {
    "expected": "the wind",
    "meaning": "ветер, о котором идёт речь",
    "wrong": "the rain",
    "wrongMeaning": "дождь, о котором идёт речь",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Прогноз: движение воздуха",
    "extraDistractors": [
     "снег",
     "туман"
    ]
   },
   {
    "expected": "strong wind",
    "meaning": "сильный ветер",
    "wrong": "heavy rain",
    "wrongMeaning": "сильный дождь",
    "lexical": [
     "L-U04-006"
    ],
    "grammar": [
     "G21.attr",
     "G18.zero"
    ],
    "scene": "Улица: порывы качают деревья",
    "extraDistractors": [
     "слабый ветер",
     "мокрый снег"
    ]
   },
   {
    "expected": "cold wind",
    "meaning": "холодный ветер",
    "wrong": "cold rain",
    "wrongMeaning": "холодный дождь",
    "lexical": [
     "L-Z01-001"
    ],
    "grammar": [
     "G21.attr",
     "G18.zero"
    ],
    "scene": "Прогулка: холодный поток воздуха",
    "extraDistractors": [
     "тёплый ветер",
     "холодная вода"
    ]
   }
  ]
 },
 "L-K12-024": {
  "word": "sky",
  "cases": [
   {
    "expected": "the sky",
    "meaning": "небо над землёй",
    "wrong": "the sea",
    "wrongMeaning": "море",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Пейзаж: выделенная область над горизонтом",
    "extraDistractors": [
     "земля",
     "дорога"
    ]
   },
   {
    "expected": "the sky in the picture",
    "meaning": "небо на картине",
    "wrong": "the house in the picture",
    "wrongMeaning": "дом на картине",
    "lexical": [
     "L-A02-007",
     "L-A06-001",
     "L-K12-040"
    ],
    "grammar": [
     "G18.the",
     "G15.in"
    ],
    "scene": "Картина: выделенная часть пейзажа",
    "extraDistractors": [
     "дерево на картине",
     "дорога на картине"
    ]
   },
   {
    "expected": "the black sky",
    "meaning": "чёрное ночное небо",
    "wrong": "the blue sky",
    "wrongMeaning": "голубое небо",
    "lexical": [
     "L-A02-007",
     "L-S01-005"
    ],
    "grammar": [
     "G18.the",
     "G21.attr"
    ],
    "scene": "Ночь: цвет пространства над городом",
    "extraDistractors": [
     "белое облако",
     "серое море"
    ]
   }
  ]
 },
 "L-Z01-002": {
  "word": "rain",
  "cases": [
   {
    "expected": "some rain",
    "meaning": "небольшое количество дождя",
    "wrong": "some snow",
    "wrongMeaning": "немного снега",
    "lexical": [
     "L-R02-001"
    ],
    "grammar": [
     "G38.some"
    ],
    "scene": "Прогноз: небольшое количество жидких осадков",
    "extraDistractors": [
     "сильный дождь",
     "немного тумана"
    ]
   },
   {
    "expected": "the rain",
    "meaning": "дождь, о котором идёт речь",
    "wrong": "the wind",
    "wrongMeaning": "ветер, о котором идёт речь",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Вид из окна: текущие осадки",
    "extraDistractors": [
     "снег",
     "туман"
    ]
   },
   {
    "expected": "heavy rain",
    "meaning": "сильный дождь",
    "wrong": "heavy snow",
    "wrongMeaning": "сильный снегопад",
    "lexical": [
     "L-U04-002"
    ],
    "grammar": [
     "G21.attr",
     "G18.zero"
    ],
    "scene": "Предупреждение о погоде: обильные жидкие осадки",
    "extraDistractors": [
     "слабый дождь",
     "сильный ветер"
    ]
   }
  ]
 },
 "L-E07-001": {
  "word": "rent",
  "cases": [
   {
    "expected": "my rent",
    "meaning": "моя арендная плата",
    "wrong": "my bill",
    "wrongMeaning": "мой счёт",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Личный бюджет: ежемесячный платёж за квартиру",
    "extraDistractors": [
     "ваша арендная плата",
     "моя зарплата"
    ]
   },
   {
    "expected": "your rent",
    "meaning": "ваша арендная плата",
    "wrong": "your deposit",
    "wrongMeaning": "ваш залог",
    "lexical": [
     "L-P06-004"
    ],
    "grammar": [
     "G02.your"
    ],
    "scene": "Обсуждение договора с жильцом: регулярный платёж",
    "extraDistractors": [
     "моя арендная плата",
     "ваш счёт за электричество"
    ]
   },
   {
    "expected": "the rent",
    "meaning": "арендная плата за обсуждаемое жильё",
    "wrong": "the deposit",
    "wrongMeaning": "залог за обсуждаемое жильё",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Договор на комнату: сумма регулярного платежа",
    "extraDistractors": [
     "комиссия агента",
     "разовый штраф"
    ]
   }
  ]
 },
 "L-Z02-003": {
  "word": "home",
  "cases": [
   {
    "expected": "my home",
    "meaning": "мой дом как место, где я живу",
    "wrong": "my office",
    "wrongMeaning": "мой офис",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Личная карточка героя: место проживания",
    "extraDistractors": [
     "ваш дом",
     "мой автомобиль"
    ]
   },
   {
    "expected": "your home",
    "meaning": "ваш дом как место проживания",
    "wrong": "your hotel",
    "wrongMeaning": "ваша гостиница",
    "lexical": [
     "L-P06-004"
    ],
    "grammar": [
     "G02.your"
    ],
    "scene": "Беседа с местным жителем: постоянное жилище собеседника",
    "extraDistractors": [
     "мой дом",
     "ваше рабочее место"
    ]
   },
   {
    "expected": "his home",
    "meaning": "его дом как место проживания",
    "wrong": "his school",
    "wrongMeaning": "его школа",
    "lexical": [
     "L-A06-006"
    ],
    "grammar": [
     "G19.his"
    ],
    "scene": "Анкета Макса: место постоянного проживания",
    "extraDistractors": [
     "мой дом",
     "его офис"
    ]
   }
  ]
 },
 "L-U03-019": {
  "word": "stairs",
  "cases": [
   {
    "expected": "the stairs",
    "meaning": "лестница со ступенями, о которой говорим",
    "wrong": "the lift",
    "wrongMeaning": "лифт",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Вход в здание: способ подъёма пешком",
    "extraDistractors": [
     "коридор",
     "эскалатор"
    ]
   },
   {
    "expected": "the stairs in the house",
    "meaning": "лестница в доме",
    "wrong": "the door in the house",
    "wrongMeaning": "дверь в доме",
    "lexical": [
     "L-A02-007",
     "L-A06-001",
     "L-K12-038"
    ],
    "grammar": [
     "G18.the",
     "G15.in"
    ],
    "scene": "Дом: переход между этажами",
    "extraDistractors": [
     "окно в доме",
     "лестница на улице"
    ]
   },
   {
    "expected": "the stairs at the door",
    "meaning": "ступени у двери",
    "wrong": "the mat at the door",
    "wrongMeaning": "коврик у двери",
    "lexical": [
     "L-A02-007",
     "L-A06-003",
     "L-K04-006"
    ],
    "grammar": [
     "G18.the",
     "G15.at"
    ],
    "scene": "Вход: ступени прямо у двери",
    "extraDistractors": [
     "ступени на другом этаже",
     "ключ у двери"
    ]
   }
  ]
 },
 "L-U06-009": {
  "word": "light",
  "cases": [
   {
    "expected": "a light",
    "meaning": "один осветительный прибор",
    "wrong": "a window",
    "wrongMeaning": "одно окно",
    "lexical": [
     "L-A02-005"
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Инвентаризация: один источник искусственного света",
    "extraDistractors": [
     "два светильника",
     "одна розетка"
    ]
   },
   {
    "expected": "the light on the wall",
    "meaning": "светильник на стене",
    "wrong": "the picture on the wall",
    "wrongMeaning": "картина на стене",
    "lexical": [
     "L-A02-007",
     "L-A06-002",
     "L-K12-039"
    ],
    "grammar": [
     "G18.the",
     "G15.on"
    ],
    "scene": "Осмотр помещения: настенный осветительный прибор",
    "extraDistractors": [
     "светильник на потолке",
     "часы на стене"
    ]
   },
   {
    "expected": "a new light",
    "meaning": "новый светильник",
    "wrong": "an old light",
    "wrongMeaning": "старый светильник",
    "lexical": [
     "L-A02-005",
     "L-K08-016"
    ],
    "grammar": [
     "G07.a",
     "G21.attr"
    ],
    "scene": "Замена оборудования: один новый осветительный прибор",
    "extraDistractors": [
     "два новых светильника",
     "новое окно"
    ]
   }
  ]
 },
 "L-U06-016": {
  "word": "check",
  "cases": [
   {
    "expected": "my check",
    "meaning": "мой ресторанный счёт",
    "wrong": "my menu",
    "wrongMeaning": "моё меню",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Американское кафе: отдельный счёт говорящего",
    "extraDistractors": [
     "ваш ресторанный счёт",
     "мой заказ"
    ]
   },
   {
    "expected": "your check",
    "meaning": "ваш ресторанный счёт",
    "wrong": "your order",
    "wrongMeaning": "ваш заказ",
    "lexical": [
     "L-P06-004"
    ],
    "grammar": [
     "G02.your"
    ],
    "scene": "Американский ресторан: официант обращается к гостю",
    "extraDistractors": [
     "мой ресторанный счёт",
     "ваше меню"
    ]
   },
   {
    "expected": "the check",
    "meaning": "ресторанный счёт, о котором говорим",
    "wrong": "the receipt",
    "wrongMeaning": "чек после оплаты",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Американский ресторан: документ до расчёта",
    "extraDistractors": [
     "меню",
     "номер столика"
    ]
   }
  ]
 },
 "L-U06-017": {
  "word": "room",
  "cases": [
   {
    "expected": "my room",
    "meaning": "мой гостиничный номер",
    "wrong": "my key",
    "wrongMeaning": "мой ключ",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Гостиница: номер говорящего после заселения",
    "extraDistractors": [
     "ваш гостиничный номер",
     "мой билет"
    ]
   },
   {
    "expected": "your room",
    "meaning": "ваш гостиничный номер",
    "wrong": "your reservation",
    "wrongMeaning": "ваше бронирование",
    "lexical": [
     "L-P06-004"
    ],
    "grammar": [
     "G02.your"
    ],
    "scene": "Ресепшен: номер, выделенный гостю",
    "extraDistractors": [
     "мой гостиничный номер",
     "ваш ключ"
    ]
   },
   {
    "expected": "a quiet room",
    "meaning": "тихий гостиничный номер",
    "wrong": "a small room",
    "wrongMeaning": "маленький гостиничный номер",
    "lexical": [
     "L-A02-005",
     "L-K08-014"
    ],
    "grammar": [
     "G07.a",
     "G21.attr"
    ],
    "scene": "Бронирование: условие отсутствия шума",
    "extraDistractors": [
     "шумный гостиничный номер",
     "большой гостиничный номер"
    ]
   }
  ]
 },
 "L-E01-011": {
  "word": "noise",
  "cases": [
   {
    "expected": "the noise",
    "meaning": "шум, о котором говорим",
    "wrong": "the music",
    "wrongMeaning": "музыка, о которой говорим",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Гостиница: мешающие посторонние звуки",
    "extraDistractors": [
     "разговор",
     "тишина"
    ]
   },
   {
    "expected": "noise in the street",
    "meaning": "шум на улице",
    "wrong": "music in the street",
    "wrongMeaning": "музыка на улице",
    "lexical": [
     "L-A06-001",
     "L-A02-007",
     "L-K07-007"
    ],
    "grammar": [
     "G15.in",
     "G18.the",
     "G18.zero"
    ],
    "scene": "Город: источник неприятного звука снаружи",
    "extraDistractors": [
     "шум в помещении",
     "тишина на улице"
    ]
   },
   {
    "expected": "noise in the room",
    "meaning": "шум в комнате",
    "wrong": "music in the room",
    "wrongMeaning": "музыка в комнате",
    "lexical": [
     "L-A06-001",
     "L-A02-007",
     "L-K04-005"
    ],
    "grammar": [
     "G15.in",
     "G18.the",
     "G18.zero"
    ],
    "scene": "Помещение: звук мешает спать",
    "extraDistractors": [
     "шум на улице",
     "тишина в комнате"
    ]
   }
  ]
 },
 "L-T01-012": {
  "word": "change",
  "cases": [
   {
    "expected": "my change",
    "meaning": "моя сдача",
    "wrong": "my money",
    "wrongMeaning": "мои деньги",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Касса: сверка наличного расчёта",
    "extraDistractors": [
     "ваша сдача",
     "мой чек"
    ]
   },
   {
    "expected": "your change",
    "meaning": "ваша сдача",
    "wrong": "your ticket",
    "wrongMeaning": "ваш билет",
    "lexical": [
     "L-P06-004"
    ],
    "grammar": [
     "G02.your"
    ],
    "scene": "Такси: расчёт наличными",
    "extraDistractors": [
     "моя сдача",
     "ваш чек"
    ]
   },
   {
    "expected": "the change",
    "meaning": "сдача с платежа",
    "wrong": "the price",
    "wrongMeaning": "цена товара",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Киоск: возврат остатка",
    "extraDistractors": [
     "способ оплаты",
     "сумма залога"
    ]
   }
  ]
 },
 "L-H01-008": {
  "word": "hot water",
  "cases": [
   {
    "expected": "some hot water",
    "meaning": "немного горячей воды",
    "wrong": "some cold water",
    "wrongMeaning": "немного холодной воды",
    "lexical": [
     "L-R02-001"
    ],
    "grammar": [
     "G38.some"
    ],
    "scene": "Гостиничный душ",
    "extraDistractors": [
     "немного мыла",
     "немного молока"
    ]
   },
   {
    "expected": "I need hot water",
    "meaning": "мне нужна горячая вода",
    "wrong": "I need cold water",
    "wrongMeaning": "мне нужна холодная вода",
    "lexical": [
     "L-P06-001",
     "L-P07-001"
    ],
    "grammar": [
     "G22.base",
     "G08.need"
    ],
    "accepted": [
     "I need some hot water"
    ],
    "alternatives": [],
    "scene": "Кран в гостиничной кухне",
    "extraDistractors": [
     "мне нужен чай",
     "мне нужна помощь"
    ]
   },
   {
    "expected": "the hot water",
    "meaning": "горячая вода, о которой говорим",
    "wrong": "the cold water",
    "wrongMeaning": "холодная вода, о которой говорим",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Ванная: проверка подачи воды",
    "extraDistractors": [
     "холодный воздух",
     "чистое полотенце"
    ]
   }
  ]
 },
 "L-R01-004": {
  "word": "order",
  "cases": [
   {
    "expected": "my order",
    "meaning": "мой заказ",
    "wrong": "my bill",
    "wrongMeaning": "мой счёт",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Кафе: расчёт заказа",
    "extraDistractors": [
     "ваш заказ",
     "мой чек"
    ]
   },
   {
    "expected": "your order",
    "meaning": "ваш заказ",
    "wrong": "your menu",
    "wrongMeaning": "ваше меню",
    "lexical": [
     "L-P06-004"
    ],
    "grammar": [
     "G02.your"
    ],
    "scene": "Кафе: сверка заявки гостя",
    "extraDistractors": [
     "мой заказ",
     "ваш столик"
    ]
   },
   {
    "expected": "the order",
    "meaning": "заказ, о котором говорим",
    "wrong": "the dish",
    "wrongMeaning": "блюдо, а не заказ",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Кухня: сверка заявки",
    "extraDistractors": [
     "номер столика",
     "счёт гостя"
    ]
   }
  ]
 },
 "L-R01-014": {
  "word": "tea",
  "cases": [
   {
    "expected": "a tea, please",
    "meaning": "один чай, пожалуйста",
    "wrong": "a coffee, please",
    "wrongMeaning": "один кофе, пожалуйста",
    "lexical": [
     "L-A02-005",
     "L-P09-001"
    ],
    "grammar": [
     "G07.a"
    ],
    "accepted": [
     "one tea, please",
     "I'd like a tea, please"
    ],
    "alternatives": [],
    "scene": "Кафе: заказ одной порции",
    "extraDistractors": [
     "один сок, пожалуйста",
     "две порции чая, пожалуйста"
    ]
   },
   {
    "expected": "one tea",
    "meaning": "одна порция чая",
    "wrong": "one coffee",
    "wrongMeaning": "ровно одна порция кофе",
    "lexical": [
     "L-P10-002"
    ],
    "grammar": [],
    "accepted": [
     "a tea"
    ],
    "alternatives": [
     "one cup of tea"
    ],
    "scene": "Завтрак: количество порций",
    "extraDistractors": [
     "две порции чая",
     "одна порция сока"
    ]
   },
   {
    "expected": "I'd like a tea",
    "meaning": "я хотел бы одну порцию чая",
    "wrong": "I'd like a coffee",
    "wrongMeaning": "я хотел бы одну порцию кофе",
    "lexical": [
     "L-A08-004",
     "L-A02-005"
    ],
    "grammar": [
     "G32.noun",
     "G07.a"
    ],
    "accepted": [
     "I'd like one tea",
     "I'd like a tea, please",
     "Can I have a tea, please?"
    ],
    "alternatives": [
     "I'd like a cup of tea"
    ],
    "scene": "Киоск: вежливый заказ",
    "extraDistractors": [
     "я хотел бы один сок",
     "я хотел бы одну воду"
    ]
   }
  ]
 },
 "L-R01-015": {
  "word": "coffee",
  "cases": [
   {
    "expected": "a coffee, please",
    "meaning": "один кофе, пожалуйста",
    "wrong": "a tea, please",
    "wrongMeaning": "один чай, пожалуйста",
    "lexical": [
     "L-A02-005",
     "L-P09-001"
    ],
    "grammar": [
     "G07.a"
    ],
    "accepted": [
     "one coffee, please",
     "I'd like a coffee, please"
    ],
    "alternatives": [],
    "scene": "Кафе: заказ одной порции",
    "extraDistractors": [
     "один сок, пожалуйста",
     "две порции кофе, пожалуйста"
    ]
   },
   {
    "expected": "one coffee",
    "meaning": "одна порция кофе",
    "wrong": "one tea",
    "wrongMeaning": "ровно одна порция чая",
    "lexical": [
     "L-P10-002"
    ],
    "grammar": [],
    "accepted": [
     "a coffee"
    ],
    "alternatives": [
     "one cup of coffee"
    ],
    "scene": "Вокзал: количество порций",
    "extraDistractors": [
     "две порции кофе",
     "одна порция сока"
    ]
   },
   {
    "expected": "I'd like a coffee",
    "meaning": "я хотел бы одну порцию кофе",
    "wrong": "I'd like a tea",
    "wrongMeaning": "я хотел бы одну порцию чая",
    "lexical": [
     "L-A08-004",
     "L-A02-005"
    ],
    "grammar": [
     "G32.noun",
     "G07.a"
    ],
    "accepted": [
     "I'd like one coffee",
     "I'd like a coffee, please",
     "Can I have a coffee, please?"
    ],
    "alternatives": [
     "I'd like a cup of coffee"
    ],
    "scene": "Завтрак: вежливый заказ",
    "extraDistractors": [
     "я хотел бы один сок",
     "я хотел бы одну воду"
    ]
   }
  ]
 },
 "L-M01-004": {
  "word": "cold",
  "cases": [
   {
    "expected": "I have a cold",
    "meaning": "у меня простуда",
    "wrong": "I have a headache",
    "wrongMeaning": "у меня головная боль",
    "lexical": [
     "L-P06-001",
     "L-P07-002",
     "L-A02-005"
    ],
    "grammar": [
     "G09.have"
    ],
    "accepted": [
     "I've got a cold"
    ],
    "alternatives": [],
    "scene": "Учебный диалог о самочувствии",
    "extraDistractors": [
     "у меня зубная боль",
     "у меня кашель"
    ]
   },
   {
    "expected": "a bad cold",
    "meaning": "сильная простуда",
    "wrong": "a bad cough",
    "wrongMeaning": "сильный кашель",
    "lexical": [
     "L-A02-005",
     "L-K08-019"
    ],
    "grammar": [
     "G07.a",
     "G21.attr"
    ],
    "accepted": [
     "a heavy cold"
    ],
    "alternatives": [],
    "scene": "Вымышленная карточка симптома",
    "extraDistractors": [
     "лёгкая головная боль",
     "сильная зубная боль"
    ]
   },
   {
    "expected": "his cold",
    "meaning": "его простуда",
    "wrong": "his headache",
    "wrongMeaning": "головная боль Макса",
    "lexical": [
     "L-A06-006"
    ],
    "grammar": [
     "G19.his"
    ],
    "scene": "Вымышленная карточка Макса",
    "extraDistractors": [
     "моя простуда",
     "его кашель"
    ]
   }
  ]
 },
 "L-E03-006": {
  "word": "drink",
  "cases": [
   {
    "expected": "a drink",
    "meaning": "один напиток",
    "wrong": "a dish",
    "wrongMeaning": "одно блюдо",
    "lexical": [
     "L-A02-005"
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Меню: отдельная позиция",
    "extraDistractors": [
     "один десерт",
     "один столик"
    ]
   },
   {
    "expected": "my drink",
    "meaning": "мой напиток",
    "wrong": "my food",
    "wrongMeaning": "моя еда",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Поднос в кафе",
    "extraDistractors": [
     "ваш напиток",
     "мой десерт"
    ]
   },
   {
    "expected": "the drink",
    "meaning": "напиток из обсуждаемого заказа",
    "wrong": "the dessert",
    "wrongMeaning": "десерт из заказа",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Бланк заказа",
    "extraDistractors": [
     "номер заказа",
     "цена заказа"
    ]
   }
  ]
 },
 "L-A03-009": {
  "word": "name",
  "cases": [
   {
    "expected": "your name",
    "meaning": "ваше имя",
    "wrong": "your address",
    "wrongMeaning": "ваш адрес",
    "lexical": [
     "L-P06-004"
    ],
    "grammar": [
     "G02.your"
    ],
    "scene": "Знакомство с коллегой",
    "extraDistractors": [
     "ваш номер телефона",
     "моё имя"
    ]
   },
   {
    "expected": "his name",
    "meaning": "его имя",
    "wrong": "his phone number",
    "wrongMeaning": "его номер телефона",
    "lexical": [
     "L-A06-006"
    ],
    "grammar": [
     "G19.his"
    ],
    "scene": "Гостиничная карточка Макса",
    "extraDistractors": [
     "его адрес",
     "моё имя"
    ]
   },
   {
    "expected": "my name",
    "meaning": "моё имя",
    "wrong": "my surname",
    "wrongMeaning": "моя фамилия",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Личная анкета",
    "extraDistractors": [
     "мой адрес",
     "ваше имя"
    ]
   }
  ]
 },
 "L-S01-012": {
  "word": "jeans",
  "cases": [
   {
    "expected": "my jeans",
    "meaning": "мои джинсы",
    "wrong": "my trousers",
    "wrongMeaning": "мои брюки, не обязательно джинсы",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Покупка одежды из денима",
    "extraDistractors": [
     "ваши джинсы",
     "мои носки"
    ]
   },
   {
    "expected": "blue jeans",
    "meaning": "синие джинсы",
    "wrong": "blue shoes",
    "wrongMeaning": "синие туфли",
    "lexical": [
     "L-S01-002"
    ],
    "grammar": [
     "G21.attr"
    ],
    "scene": "Выбор цвета брюк в магазине",
    "extraDistractors": [
     "чёрные джинсы",
     "синяя рубашка"
    ]
   },
   {
    "expected": "these jeans",
    "meaning": "эти джинсы",
    "wrong": "those jeans",
    "wrongMeaning": "те джинсы вдали",
    "lexical": [
     "L-A02-003"
    ],
    "grammar": [
     "G17.these"
    ],
    "scene": "Витрина: предметы рядом",
    "extraDistractors": [
     "эти носки",
     "эти ботинки"
    ]
   }
  ]
 },
 "L-C03-027": {
  "word": "day",
  "cases": [
   {
    "expected": "one day",
    "meaning": "ровно один день",
    "wrong": "one hour",
    "wrongMeaning": "ровно один час",
    "lexical": [
     "L-P10-002"
    ],
    "grammar": [],
    "scene": "Расписание длительности",
    "extraDistractors": [
     "два дня",
     "одна неделя"
    ]
   },
   {
    "expected": "for a day",
    "meaning": "на один день",
    "wrong": "for a week",
    "wrongMeaning": "на неделю поездки",
    "lexical": [
     "L-B01-001",
     "L-A02-005"
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "План короткой поездки",
    "extraDistractors": [
     "на один час",
     "на один месяц"
    ]
   },
   {
    "expected": "this day",
    "meaning": "этот день",
    "wrong": "this week",
    "wrongMeaning": "эта неделя",
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "scene": "Календарная карточка",
    "extraDistractors": [
     "тот день",
     "этот месяц"
    ]
   }
  ]
 },
 "L-K03-013": {
  "word": "people",
  "cases": [
   {
    "expected": "some people",
    "meaning": "несколько человек",
    "wrong": "some tables",
    "wrongMeaning": "несколько столов",
    "lexical": [
     "L-R02-001"
    ],
    "grammar": [
     "G38.someplural"
    ],
    "scene": "Зал: описание группы",
    "extraDistractors": [
     "один человек",
     "несколько стульев"
    ]
   },
   {
    "expected": "many people",
    "meaning": "много людей",
    "wrong": "many cars",
    "wrongMeaning": "много машин",
    "lexical": [
     "L-K11-003"
    ],
    "grammar": [
     "G40.many"
    ],
    "scene": "Улица: описание группы",
    "extraDistractors": [
     "мало людей",
     "много автобусов"
    ]
   },
   {
    "expected": "these people",
    "meaning": "эти люди",
    "wrong": "those people",
    "wrongMeaning": "те люди вдали",
    "lexical": [
     "L-A02-003"
    ],
    "grammar": [
     "G17.these"
    ],
    "scene": "Встреча: группа рядом",
    "extraDistractors": [
     "этот человек",
     "эти стулья"
    ]
   }
  ]
 },
 "L-K03-014": {
  "word": "woman",
  "cases": [
   {
    "expected": "a woman",
    "meaning": "одна женщина",
    "wrong": "a man",
    "wrongMeaning": "один взрослый мужчина",
    "lexical": [
     "L-A02-005"
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Описание взрослого человека",
    "extraDistractors": [
     "одна девочка",
     "две женщины"
    ]
   },
   {
    "expected": "the woman",
    "meaning": "женщина, о которой говорим",
    "wrong": "the man",
    "wrongMeaning": "мужчина у стойки",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Стойка: разговор об известном человеке",
    "extraDistractors": [
     "другая женщина",
     "ребёнок у стойки"
    ]
   },
   {
    "expected": "that woman",
    "meaning": "та женщина",
    "wrong": "that man",
    "wrongMeaning": "тот мужчина на фото",
    "lexical": [
     "L-A02-002"
    ],
    "grammar": [
     "G06.that"
    ],
    "scene": "Семейное фото: выбор человека",
    "extraDistractors": [
     "эта женщина",
     "тот ребёнок"
    ]
   }
  ]
 },
 "L-K03-015": {
  "word": "man",
  "cases": [
   {
    "expected": "a man",
    "meaning": "один мужчина",
    "wrong": "a woman",
    "wrongMeaning": "одна взрослая женщина",
    "lexical": [
     "L-A02-005"
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Описание взрослого человека",
    "extraDistractors": [
     "один мальчик",
     "два мужчины"
    ]
   },
   {
    "expected": "the man",
    "meaning": "мужчина, о котором говорим",
    "wrong": "the woman",
    "wrongMeaning": "женщина на остановке",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Остановка: разговор об известном человеке",
    "extraDistractors": [
     "другой мужчина",
     "ребёнок на остановке"
    ]
   },
   {
    "expected": "that man",
    "meaning": "тот мужчина",
    "wrong": "that woman",
    "wrongMeaning": "та женщина в офисе",
    "lexical": [
     "L-A02-002"
    ],
    "grammar": [
     "G06.that"
    ],
    "scene": "Офис: выбор человека",
    "extraDistractors": [
     "этот мужчина",
     "тот ребёнок"
    ]
   }
  ]
 },
 "L-K04-004": {
  "word": "glasses",
  "cases": [
   {
    "expected": "my glasses",
    "meaning": "мои очки",
    "wrong": "my shoes",
    "wrongMeaning": "мои туфли",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "alternatives": [
     "my spectacles"
    ],
    "scene": "Предметы для зрения",
    "extraDistractors": [
     "ваши очки",
     "моя шляпа"
    ]
   },
   {
    "expected": "your glasses",
    "meaning": "ваши очки",
    "wrong": "your book",
    "wrongMeaning": "ваша книга",
    "lexical": [
     "L-P06-004"
    ],
    "grammar": [
     "G02.your"
    ],
    "alternatives": [
     "your spectacles"
    ],
    "scene": "Сверка личных вещей для чтения",
    "extraDistractors": [
     "мои очки",
     "ваша ручка"
    ]
   },
   {
    "expected": "his glasses",
    "meaning": "его очки",
    "wrong": "his hat",
    "wrongMeaning": "шляпа Макса",
    "lexical": [
     "L-A06-006"
    ],
    "grammar": [
     "G19.his"
    ],
    "alternatives": [
     "his spectacles"
    ],
    "scene": "Личные вещи Макса",
    "extraDistractors": [
     "мои очки",
     "его шарф"
    ]
   }
  ]
 },
 "L-K04-005": {
  "word": "room",
  "cases": [
   {
    "expected": "a room",
    "meaning": "одна комната",
    "wrong": "a house",
    "wrongMeaning": "один дом целиком",
    "lexical": [
     "L-A02-005"
    ],
    "grammar": [
     "G07.a"
    ],
    "scene": "Дом: описание помещений",
    "extraDistractors": [
     "одна дверь",
     "две комнаты"
    ]
   },
   {
    "expected": "the room",
    "meaning": "комната, о которой говорим",
    "wrong": "the door",
    "wrongMeaning": "сама дверь",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Обсуждение конкретного помещения",
    "extraDistractors": [
     "окно этой комнаты",
     "другая комната"
    ]
   },
   {
    "expected": "my room",
    "meaning": "моя комната",
    "wrong": "my flat",
    "wrongMeaning": "моя квартира целиком",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Квартира: распределение помещений",
    "extraDistractors": [
     "ваша комната",
     "мой стол"
    ]
   }
  ]
 },
 "L-K05-014": {
  "word": "vegetables",
  "cases": [
   {
    "expected": "some vegetables",
    "meaning": "немного овощей",
    "wrong": "some fruit",
    "wrongMeaning": "немного фруктов",
    "lexical": [
     "L-R02-001"
    ],
    "grammar": [
     "G38.someplural"
    ],
    "scene": "Продукты: несколько видов",
    "extraDistractors": [
     "немного хлеба",
     "немного мяса"
    ]
   },
   {
    "expected": "fresh vegetables",
    "meaning": "свежие овощи",
    "wrong": "fresh fruit",
    "wrongMeaning": "свежие фрукты",
    "lexical": [
     "L-R01-022"
    ],
    "grammar": [
     "G21.attr"
    ],
    "scene": "Ингредиенты для супа",
    "extraDistractors": [
     "замороженные овощи",
     "свежий хлеб"
    ]
   },
   {
    "expected": "the vegetables",
    "meaning": "овощи, о которых говорим",
    "wrong": "the meat",
    "wrongMeaning": "мясо на прилавке",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Рынок: несколько видов продукта",
    "extraDistractors": [
     "фрукты на прилавке",
     "сыр на прилавке"
    ]
   }
  ]
 },
 "L-K08-003": {
  "word": "shoes",
  "cases": [
   {
    "expected": "my shoes",
    "meaning": "мои туфли",
    "wrong": "my boots",
    "wrongMeaning": "мои сапоги",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Обувь для обеих ног",
    "extraDistractors": [
     "ваши туфли",
     "мои носки"
    ]
   },
   {
    "expected": "black shoes",
    "meaning": "чёрные туфли",
    "wrong": "black trousers",
    "wrongMeaning": "чёрные брюки",
    "lexical": [
     "L-S01-005"
    ],
    "grammar": [
     "G21.attr"
    ],
    "scene": "Рабочая одежда: выбор обуви",
    "extraDistractors": [
     "белые туфли",
     "чёрная сумка"
    ]
   },
   {
    "expected": "a pair of shoes",
    "meaning": "пара туфель",
    "wrong": "a pair of socks",
    "wrongMeaning": "пара носков",
    "lexical": [
     "L-A02-005",
     "L-S01-011",
     "L-R02-005"
    ],
    "grammar": [
     "G39.unit",
     "G07.a"
    ],
    "scene": "Комплект обуви",
    "extraDistractors": [
     "две пары туфель",
     "пара перчаток"
    ]
   }
  ]
 },
 "L-K08-004": {
  "word": "trousers",
  "cases": [
   {
    "expected": "my trousers",
    "meaning": "мои брюки",
    "wrong": "my jeans",
    "wrongMeaning": "мои джинсы",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Одежда в британском магазине",
    "extraDistractors": [
     "ваши брюки",
     "моя рубашка"
    ]
   },
   {
    "expected": "new trousers",
    "meaning": "новые брюки",
    "wrong": "new shoes",
    "wrongMeaning": "новые туфли",
    "lexical": [
     "L-K08-016"
    ],
    "grammar": [
     "G21.attr"
    ],
    "scene": "Лондон: выбор новой одежды",
    "extraDistractors": [
     "старые брюки",
     "новая рубашка"
    ]
   },
   {
    "expected": "black trousers",
    "meaning": "чёрные брюки",
    "wrong": "black boots",
    "wrongMeaning": "чёрные сапоги",
    "lexical": [
     "L-S01-005"
    ],
    "grammar": [
     "G21.attr"
    ],
    "scene": "Магазин классической одежды",
    "extraDistractors": [
     "белые брюки",
     "чёрная рубашка"
    ]
   }
  ]
 },
 "L-K12-017": {
  "word": "boots",
  "cases": [
   {
    "expected": "my boots",
    "meaning": "мои ботинки",
    "wrong": "my shoes",
    "wrongMeaning": "мои туфли",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Личные вещи: высокая обувь",
    "extraDistractors": [
     "ваши ботинки",
     "мои перчатки"
    ]
   },
   {
    "expected": "warm boots",
    "meaning": "тёплые ботинки",
    "wrong": "warm socks",
    "wrongMeaning": "тёплые носки",
    "lexical": [
     "L-Z02-004"
    ],
    "grammar": [
     "G21.attr"
    ],
    "scene": "Зимняя одежда",
    "extraDistractors": [
     "лёгкие летние ботинки",
     "тёплый шарф"
    ]
   },
   {
    "expected": "these boots",
    "meaning": "эти сапоги",
    "wrong": "those boots",
    "wrongMeaning": "те сапоги вдали",
    "lexical": [
     "L-A02-003"
    ],
    "grammar": [
     "G17.these"
    ],
    "scene": "Обувь для дождя: предметы рядом",
    "extraDistractors": [
     "эти туфли",
     "эти носки"
    ]
   }
  ]
 },
 "L-K12-023": {
  "word": "cloud",
  "cases": [
   {
    "expected": "a white cloud",
    "meaning": "одно белое облако",
    "wrong": "white snow",
    "wrongMeaning": "белый снег",
    "lexical": [
     "L-A02-005",
     "L-S01-004"
    ],
    "grammar": [
     "G07.a",
     "G21.attr"
    ],
    "scene": "Погода: цвет облака",
    "extraDistractors": [
     "одно серое облако",
     "белый шарф"
    ]
   },
   {
    "expected": "a big cloud",
    "meaning": "одно большое облако",
    "wrong": "a big mountain",
    "wrongMeaning": "одна большая гора",
    "lexical": [
     "L-A02-005",
     "L-K08-013"
    ],
    "grammar": [
     "G07.a",
     "G21.attr"
    ],
    "scene": "Горный пейзаж",
    "extraDistractors": [
     "одно маленькое облако",
     "большая река"
    ]
   },
   {
    "expected": "the cloud",
    "meaning": "облако, о котором говорим",
    "wrong": "the sun",
    "wrongMeaning": "само солнце",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Небо: известный объект",
    "extraDistractors": [
     "ветер",
     "голубое небо"
    ]
   }
  ]
 },
 "L-K12-028": {
  "word": "grass",
  "cases": [
   {
    "expected": "green grass",
    "meaning": "зелёная трава",
    "wrong": "green trees",
    "wrongMeaning": "зелёные деревья",
    "lexical": [
     "L-S01-003"
    ],
    "grammar": [
     "G21.attr"
    ],
    "scene": "Газон: описание покрова",
    "extraDistractors": [
     "сухая жёлтая трава",
     "зелёные листья"
    ]
   },
   {
    "expected": "the grass",
    "meaning": "трава, о которой говорим",
    "wrong": "the flowers",
    "wrongMeaning": "те цветы",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Луг: известный объект",
    "extraDistractors": [
     "деревья",
     "земля без травы"
    ]
   },
   {
    "expected": "on the grass",
    "meaning": "на траве",
    "wrong": "on the road",
    "wrongMeaning": "на дороге",
    "lexical": [
     "L-A06-002",
     "L-A02-007"
    ],
    "grammar": [
     "G15.on",
     "G18.the"
    ],
    "scene": "Парк: расположение предмета",
    "extraDistractors": [
     "под деревом",
     "на скамейке"
    ]
   }
  ]
 },
 "L-K12-041": {
  "word": "light",
  "cases": [
   {
    "expected": "the light",
    "meaning": "свет, о котором говорим",
    "wrong": "the lamp",
    "wrongMeaning": "лампа как предмет",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "alternatives": [
     "the lighting"
    ],
    "scene": "Видимость в комнате, не инвентарь приборов",
    "extraDistractors": [
     "темнота",
     "цвет стен"
    ]
   },
   {
    "expected": "some light",
    "meaning": "немного света",
    "wrong": "some water",
    "wrongMeaning": "немного воды",
    "lexical": [
     "L-R02-001"
    ],
    "grammar": [
     "G38.some"
    ],
    "scene": "Освещение от окна",
    "extraDistractors": [
     "немного шума",
     "немного тепла"
    ]
   },
   {
    "expected": "more light",
    "meaning": "больше света",
    "wrong": "more time",
    "wrongMeaning": "больше времени",
    "lexical": [
     "L-K11-006"
    ],
    "grammar": [
     "G37.mass"
    ],
    "alternatives": [
     "better lighting"
    ],
    "scene": "Чтение: степень освещённости",
    "extraDistractors": [
     "меньше света",
     "больше шума"
    ]
   }
  ]
 },
 "L-Z01-003": {
  "word": "back",
  "cases": [
   {
    "expected": "my back",
    "meaning": "моя спина",
    "wrong": "my face",
    "wrongMeaning": "моё лицо",
    "lexical": [
     "L-P06-003"
    ],
    "grammar": [
     "G02.my"
    ],
    "scene": "Описание тела",
    "extraDistractors": [
     "ваша спина",
     "моя рука"
    ]
   },
   {
    "expected": "your back",
    "meaning": "ваша спина",
    "wrong": "your bag",
    "wrongMeaning": "ваша сумка",
    "lexical": [
     "L-P06-004"
    ],
    "grammar": [
     "G02.your"
    ],
    "scene": "Рюкзак на человеке",
    "extraDistractors": [
     "моя спина",
     "ваше плечо"
    ]
   },
   {
    "expected": "his back",
    "meaning": "его спина",
    "wrong": "his head",
    "wrongMeaning": "голова Макса",
    "lexical": [
     "L-A06-006"
    ],
    "grammar": [
     "G19.his"
    ],
    "scene": "Положение Макса в кресле",
    "extraDistractors": [
     "моя спина",
     "его рука"
    ]
   }
  ]
 },
 "L-Z01-009": {
  "word": "tea",
  "cases": [
   {
    "expected": "some tea",
    "meaning": "немного чая",
    "wrong": "some coffee",
    "wrongMeaning": "немного кофе",
    "lexical": [
     "L-R02-001"
    ],
    "grammar": [
     "G38.some"
    ],
    "scene": "Напиток как жидкость, не заказ порции",
    "extraDistractors": [
     "немного воды",
     "немного молока"
    ]
   },
   {
    "expected": "hot tea",
    "meaning": "горячий чай",
    "wrong": "hot water",
    "wrongMeaning": "горячая вода",
    "lexical": [
     "L-U04-003"
    ],
    "grammar": [
     "G21.attr"
    ],
    "scene": "Чайник: температура напитка",
    "extraDistractors": [
     "холодный чай",
     "горячий кофе"
    ]
   },
   {
    "expected": "tea with milk",
    "meaning": "чай с молоком",
    "wrong": "coffee with milk",
    "wrongMeaning": "кофе с молоком",
    "lexical": [
     "L-K11-009",
     "L-K05-004"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": [],
    "scene": "Состав напитка, не количество чашек",
    "extraDistractors": [
     "чай без молока",
     "вода с молоком"
    ]
   }
  ]
 },
 "L-Z01-010": {
  "word": "coffee",
  "cases": [
   {
    "expected": "some coffee",
    "meaning": "немного кофе",
    "wrong": "some tea",
    "wrongMeaning": "немного чая",
    "lexical": [
     "L-R02-001"
    ],
    "grammar": [
     "G38.some"
    ],
    "scene": "Напиток как жидкость, не заказ порции",
    "extraDistractors": [
     "немного воды",
     "немного молока"
    ]
   },
   {
    "expected": "coffee with milk",
    "meaning": "кофе с молоком",
    "wrong": "tea with milk",
    "wrongMeaning": "чай с молоком",
    "lexical": [
     "L-K11-009",
     "L-K05-004"
    ],
    "grammar": [],
    "scene": "Состав напитка, не количество чашек",
    "extraDistractors": [
     "кофе без молока",
     "чай с лимоном"
    ]
   },
   {
    "expected": "hot coffee",
    "meaning": "горячий кофе",
    "wrong": "hot water",
    "wrongMeaning": "горячая вода",
    "lexical": [
     "L-U04-003"
    ],
    "grammar": [
     "G21.attr"
    ],
    "scene": "Кофейник: температура напитка",
    "extraDistractors": [
     "холодный кофе",
     "горячий чай"
    ]
   }
  ]
 },
 "L-U03-002": {
  "word": "English",
  "cases": [
   {
    "expected": "I learn English",
    "meaning": "я изучаю английский",
    "wrong": "I learn Russian",
    "wrongMeaning": "я изучаю русский",
    "lexical": [
     "L-P06-001",
     "L-K09-007"
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Языковой курс",
    "extraDistractors": [
     "я преподаю английский",
     "я изучаю историю"
    ]
   },
   {
    "expected": "we speak English",
    "meaning": "мы говорим по-английски",
    "wrong": "we speak Russian",
    "wrongMeaning": "мы говорим по-русски",
    "lexical": [
     "L-A01-005",
     "L-K09-010"
    ],
    "grammar": [
     "G22.plural"
    ],
    "scene": "Разговор в Лондоне",
    "extraDistractors": [
     "мы читаем по-английски",
     "они говорят по-английски"
    ]
   },
   {
    "expected": "you study English",
    "meaning": "ты изучаешь английский",
    "wrong": "you study Russian",
    "wrongMeaning": "ты изучаешь русский",
    "lexical": [
     "L-P06-002",
     "L-K09-006"
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Предмет обучения",
    "extraDistractors": [
     "я изучаю английский",
     "ты изучаешь математику"
    ]
   }
  ]
 },
 "L-U03-003": {
  "word": "Russian",
  "cases": [
   {
    "expected": "in Russian",
    "meaning": "на русском языке",
    "wrong": "in English",
    "wrongMeaning": "на английском языке",
    "lexical": [
     "L-A06-001"
    ],
    "grammar": [
     "G15.in"
    ],
    "scene": "Язык инструкции",
    "extraDistractors": [
     "на французском языке",
     "на немецком языке"
    ]
   },
   {
    "expected": "we study Russian",
    "meaning": "мы изучаем русский",
    "wrong": "we study English",
    "wrongMeaning": "мы изучаем английский",
    "lexical": [
     "L-A01-005",
     "L-K09-006"
    ],
    "grammar": [
     "G22.plural"
    ],
    "scene": "Учебный предмет",
    "extraDistractors": [
     "мы преподаём русский",
     "мы изучаем математику"
    ]
   },
   {
    "expected": "I speak Russian",
    "meaning": "я говорю по-русски",
    "wrong": "I speak English",
    "wrongMeaning": "я говорю по-английски",
    "lexical": [
     "L-P06-001",
     "L-K09-010"
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Разговор в России",
    "extraDistractors": [
     "я читаю по-русски",
     "мы говорим по-русски"
    ]
   }
  ]
 },
 "L-U03-012": {
  "word": "weather",
  "cases": [
   {
    "expected": "the weather",
    "meaning": "погода, о которой говорим",
    "wrong": "the road",
    "wrongMeaning": "дорога",
    "lexical": [
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Состояние атмосферы на улице",
    "extraDistractors": [
     "температура напитка",
     "время суток"
    ]
   },
   {
    "expected": "good weather",
    "meaning": "хорошая погода",
    "wrong": "bad weather",
    "wrongMeaning": "плохая погода",
    "lexical": [
     "L-K08-018"
    ],
    "grammar": [
     "G21.attr"
    ],
    "scene": "Прогноз: оценка условий",
    "extraDistractors": [
     "сильный ветер",
     "плохая дорога"
    ]
   },
   {
    "expected": "bad weather",
    "meaning": "плохая погода",
    "wrong": "good weather",
    "wrongMeaning": "хорошая погода",
    "lexical": [
     "L-K08-019"
    ],
    "grammar": [
     "G21.attr"
    ],
    "scene": "Поездка: оценка условий",
    "extraDistractors": [
     "хорошая дорога",
     "плохой билет"
    ]
   }
  ]
 },
 "L-U03-013": {
  "word": "football",
  "cases": [
   {
    "expected": "play football",
    "meaning": "играть в футбол",
    "wrong": "play tennis",
    "wrongMeaning": "играть в теннис",
    "lexical": [
     "L-K09-016"
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Игровая площадка",
    "extraDistractors": [
     "смотреть футбол",
     "играть в шахматы"
    ]
   },
   {
    "expected": "watch football",
    "meaning": "смотреть футбол",
    "wrong": "watch TV",
    "wrongMeaning": "смотреть телевизор",
    "lexical": [
     "L-K09-015"
    ],
    "grammar": [
     "G34.positive"
    ],
    "scene": "Стадион: зритель",
    "extraDistractors": [
     "играть в футбол",
     "смотреть фильм"
    ]
   },
   {
    "expected": "I play football",
    "meaning": "я играю в футбол",
    "wrong": "I play tennis",
    "wrongMeaning": "я играю в теннис",
    "lexical": [
     "L-P06-001",
     "L-K09-016"
    ],
    "grammar": [
     "G22.base"
    ],
    "scene": "Двор: сообщение о привычном занятии",
    "extraDistractors": [
     "мы играем в футбол",
     "я смотрю футбол"
    ]
   }
  ]
 },
 "L-U03-028": {
  "word": "noon",
  "cases": [
   {
    "expected": "at noon",
    "meaning": "в полдень",
    "wrong": "at midnight",
    "wrongMeaning": "в полночь",
    "lexical": [
     "L-C03-003"
    ],
    "grammar": [
     "G42.at"
    ],
    "scene": "Расписание: дневная отметка",
    "extraDistractors": [
     "утром",
     "вечером"
    ]
   },
   {
    "expected": "before noon",
    "meaning": "до полудня",
    "wrong": "after noon",
    "wrongMeaning": "после полудня",
    "lexical": [
     "L-E09-010"
    ],
    "grammar": [],
    "scene": "Срок до дневной отметки",
    "extraDistractors": [
     "до полуночи",
     "ровно в полдень"
    ]
   },
   {
    "expected": "after noon",
    "meaning": "после полудня",
    "wrong": "before noon",
    "wrongMeaning": "до полудня",
    "lexical": [
     "L-E09-011"
    ],
    "grammar": [],
    "scene": "Расписание: после дневной отметки",
    "extraDistractors": [
     "после полуночи",
     "ровно в полдень"
    ]
   }
  ]
 },
 "L-U03-029": {
  "word": "midnight",
  "cases": [
   {
    "expected": "at midnight",
    "meaning": "в полночь",
    "wrong": "at noon",
    "wrongMeaning": "в полдень",
    "lexical": [
     "L-C03-003"
    ],
    "grammar": [
     "G42.at"
    ],
    "scene": "Расписание: ночная отметка",
    "extraDistractors": [
     "вечером",
     "утром"
    ]
   },
   {
    "expected": "before midnight",
    "meaning": "до полуночи",
    "wrong": "after midnight",
    "wrongMeaning": "после полуночи",
    "lexical": [
     "L-E09-010"
    ],
    "grammar": [],
    "scene": "Срок до смены суток",
    "extraDistractors": [
     "до полудня",
     "ровно в полночь"
    ]
   },
   {
    "expected": "after midnight",
    "meaning": "после полуночи",
    "wrong": "before midnight",
    "wrongMeaning": "до полуночи",
    "lexical": [
     "L-E09-011"
    ],
    "grammar": [],
    "scene": "Расписание: после смены суток",
    "extraDistractors": [
     "после полудня",
     "ровно в полночь"
    ]
   }
  ]
 },
 "L-U03-046": {
  "word": "side",
  "cases": [
   {
    "expected": "the left side",
    "meaning": "левая сторона",
    "wrong": "the right side",
    "wrongMeaning": "правая сторона дороги",
    "lexical": [
     "L-A02-007",
     "L-K07-019"
    ],
    "grammar": [
     "G18.the",
     "G21.attr"
    ],
    "scene": "Дорога: обозначение стороны",
    "extraDistractors": [
     "середина",
     "эта сторона без указания направления"
    ]
   },
   {
    "expected": "the right side",
    "meaning": "правая сторона",
    "wrong": "the left side",
    "wrongMeaning": "левая сторона коробки",
    "lexical": [
     "L-A02-007",
     "L-Z02-009"
    ],
    "grammar": [
     "G18.the",
     "G21.attr"
    ],
    "scene": "Коробка: обозначение стороны",
    "extraDistractors": [
     "верх",
     "низ"
    ]
   },
   {
    "expected": "this side",
    "meaning": "эта сторона",
    "wrong": "that side",
    "wrongMeaning": "та сторона здания",
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "scene": "Здание: указание ближайшей стороны",
    "extraDistractors": [
     "эта дверь",
     "тот угол"
    ]
   }
  ]
 },
 "L-U03-050": {
  "word": "end",
  "cases": [
   {
    "expected": "the end of the route",
    "meaning": "конец маршрута",
    "wrong": "the start of the route",
    "wrongMeaning": "начало маршрута",
    "lexical": [
     "L-A02-007",
     "L-R02-005",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Карта маршрута",
    "extraDistractors": [
     "середина маршрута",
     "конец улицы"
    ]
   },
   {
    "expected": "the end of the class",
    "meaning": "конец занятия",
    "wrong": "the start of the class",
    "wrongMeaning": "начало занятия",
    "lexical": [
     "L-A02-007",
     "L-R02-005",
     "L-U03-024"
    ],
    "grammar": [
     "G18.the"
    ],
    "accepted": [
     "the end of class"
    ],
    "alternatives": [],
    "scene": "Расписание занятия",
    "extraDistractors": [
     "середина занятия",
     "конец рабочего дня"
    ]
   },
   {
    "expected": "the end of the street",
    "meaning": "конец улицы",
    "wrong": "the start of the street",
    "wrongMeaning": "начало улицы",
    "lexical": [
     "L-A02-007",
     "L-R02-005",
     "L-K07-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "scene": "Карта улицы",
    "extraDistractors": [
     "середина улицы",
     "конец занятия"
    ]
   }
  ]
 },
 "L-U06-006": {
  "word": "work",
  "cases": [
   {
    "expected": "at work",
    "meaning": "на работе",
    "wrong": "at home",
    "wrongMeaning": "дома",
    "lexical": [
     "L-A06-003"
    ],
    "grammar": [
     "G15.at",
     "G18.places"
    ],
    "accepted": [],
    "alternatives": [],
    "scene": "Местонахождение сотрудника",
    "extraDistractors": [
     "в школе",
     "в магазине"
    ]
   },
   {
    "expected": "from work",
    "meaning": "с работы",
    "wrong": "from school",
    "wrongMeaning": "из школы",
    "lexical": [
     "L-U06-002"
    ],
    "grammar": [
     "G45.from",
     "G18.places"
    ],
    "scene": "Возвращение сотрудника",
    "extraDistractors": [
     "из дома",
     "из гостиницы"
    ]
   },
   {
    "expected": "to work",
    "meaning": "на работу",
    "wrong": "to school",
    "wrongMeaning": "в школу",
    "lexical": [
     "L-U06-001"
    ],
    "grammar": [
     "G45.tofrom",
     "G18.places"
    ],
    "scene": "Направление утром",
    "extraDistractors": [
     "домой",
     "в гостиницу"
    ]
   }
  ]
 },
 "L-U06-014": {
  "word": "time",
  "cases": [
   {
    "expected": "one time",
    "meaning": "один раз",
    "wrong": "one day",
    "wrongMeaning": "один день",
    "lexical": [
     "L-P10-002"
    ],
    "grammar": [],
    "alternatives": [
     "once"
    ],
    "scene": "Счёт посещений",
    "extraDistractors": [
     "два раза",
     "один час"
    ]
   },
   {
    "expected": "the second time",
    "meaning": "второй раз",
    "wrong": "the first time",
    "wrongMeaning": "первый раз",
    "lexical": [
     "L-A02-007",
     "L-C03-007"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "scene": "Счёт поездок",
    "extraDistractors": [
     "третий раз",
     "второй день"
    ]
   },
   {
    "expected": "the third time",
    "meaning": "третий раз",
    "wrong": "the second time",
    "wrongMeaning": "второй раз",
    "lexical": [
     "L-A02-007",
     "L-C03-008"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "scene": "Счёт звонков",
    "extraDistractors": [
     "первый раз",
     "третья минута"
    ]
   }
  ]
 },
 "L-U06-015": {
  "word": "help",
  "cases": [
   {
    "expected": "I need help",
    "meaning": "мне нужна помощь",
    "wrong": "I need money",
    "wrongMeaning": "мне нужны деньги",
    "lexical": [
     "L-P06-001",
     "L-P07-001"
    ],
    "grammar": [
     "G22.base",
     "G08.need"
    ],
    "accepted": [
     "I need some help"
    ],
    "alternatives": [
     "I need assistance"
    ],
    "scene": "Просьба о помощи",
    "extraDistractors": [
     "мне нужен билет",
     "вам нужна помощь"
    ]
   },
   {
    "expected": "some help",
    "meaning": "немного помощи",
    "wrong": "some money",
    "wrongMeaning": "немного денег",
    "lexical": [
     "L-R02-001"
    ],
    "grammar": [
     "G38.some",
     "G37.mass"
    ],
    "accepted": [],
    "alternatives": [
     "some assistance"
    ],
    "scene": "Просьба о поддержке",
    "extraDistractors": [
     "немного еды",
     "немного времени"
    ]
   },
   {
    "expected": "your help",
    "meaning": "ваша помощь",
    "wrong": "your money",
    "wrongMeaning": "ваши деньги",
    "lexical": [
     "L-P06-004"
    ],
    "grammar": [
     "G02.your"
    ],
    "alternatives": [
     "your assistance"
    ],
    "scene": "Получение поддержки",
    "extraDistractors": [
     "моя помощь",
     "ваш совет"
    ]
   }
  ]
 },
 "L-C03-006": {
  "word": "first",
  "cases": [
   {
    "expected": "the first person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 1-м месте",
    "wrong": "the second person",
    "wrongMeaning": "человек на 2-м месте",
    "extraDistractors": [
     "человек на 3-м месте",
     "человек на 4-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the first floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №1",
    "wrong": "the second floor",
    "wrongMeaning": "этаж №2",
    "extraDistractors": [
     "этаж №3",
     "этаж №4"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 1"
    ]
   },
   {
    "expected": "the first place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №1 по порядку маршрута",
    "wrong": "the second place on the route",
    "wrongMeaning": "место №2 по порядку маршрута",
    "extraDistractors": [
     "место №3 по порядку маршрута",
     "место №4 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-007": {
  "word": "second",
  "cases": [
   {
    "expected": "the second person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 2-м месте",
    "wrong": "the third person",
    "wrongMeaning": "человек на 3-м месте",
    "extraDistractors": [
     "человек на 4-м месте",
     "человек на 5-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the second floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №2",
    "wrong": "the third floor",
    "wrongMeaning": "этаж №3",
    "extraDistractors": [
     "этаж №4",
     "этаж №5"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 2"
    ]
   },
   {
    "expected": "the second place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №2 по порядку маршрута",
    "wrong": "the third place on the route",
    "wrongMeaning": "место №3 по порядку маршрута",
    "extraDistractors": [
     "место №4 по порядку маршрута",
     "место №5 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-008": {
  "word": "third",
  "cases": [
   {
    "expected": "the third person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 3-м месте",
    "wrong": "the fourth person",
    "wrongMeaning": "человек на 4-м месте",
    "extraDistractors": [
     "человек на 5-м месте",
     "человек на 6-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the third floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №3",
    "wrong": "the fourth floor",
    "wrongMeaning": "этаж №4",
    "extraDistractors": [
     "этаж №5",
     "этаж №6"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 3"
    ]
   },
   {
    "expected": "the third place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №3 по порядку маршрута",
    "wrong": "the fourth place on the route",
    "wrongMeaning": "место №4 по порядку маршрута",
    "extraDistractors": [
     "место №5 по порядку маршрута",
     "место №6 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-009": {
  "word": "fourth",
  "cases": [
   {
    "expected": "the fourth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 4-м месте",
    "wrong": "the fifth person",
    "wrongMeaning": "человек на 5-м месте",
    "extraDistractors": [
     "человек на 6-м месте",
     "человек на 7-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the fourth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №4",
    "wrong": "the fifth floor",
    "wrongMeaning": "этаж №5",
    "extraDistractors": [
     "этаж №6",
     "этаж №7"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 4"
    ]
   },
   {
    "expected": "the fourth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №4 по порядку маршрута",
    "wrong": "the fifth place on the route",
    "wrongMeaning": "место №5 по порядку маршрута",
    "extraDistractors": [
     "место №6 по порядку маршрута",
     "место №7 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-010": {
  "word": "fifth",
  "cases": [
   {
    "expected": "the fifth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 5-м месте",
    "wrong": "the sixth person",
    "wrongMeaning": "человек на 6-м месте",
    "extraDistractors": [
     "человек на 7-м месте",
     "человек на 8-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the fifth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №5",
    "wrong": "the sixth floor",
    "wrongMeaning": "этаж №6",
    "extraDistractors": [
     "этаж №7",
     "этаж №8"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 5"
    ]
   },
   {
    "expected": "the fifth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №5 по порядку маршрута",
    "wrong": "the sixth place on the route",
    "wrongMeaning": "место №6 по порядку маршрута",
    "extraDistractors": [
     "место №7 по порядку маршрута",
     "место №8 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-011": {
  "word": "sixth",
  "cases": [
   {
    "expected": "the sixth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 6-м месте",
    "wrong": "the seventh person",
    "wrongMeaning": "человек на 7-м месте",
    "extraDistractors": [
     "человек на 8-м месте",
     "человек на 9-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the sixth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №6",
    "wrong": "the seventh floor",
    "wrongMeaning": "этаж №7",
    "extraDistractors": [
     "этаж №8",
     "этаж №9"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 6"
    ]
   },
   {
    "expected": "the sixth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №6 по порядку маршрута",
    "wrong": "the seventh place on the route",
    "wrongMeaning": "место №7 по порядку маршрута",
    "extraDistractors": [
     "место №8 по порядку маршрута",
     "место №9 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-012": {
  "word": "seventh",
  "cases": [
   {
    "expected": "the seventh person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 7-м месте",
    "wrong": "the eighth person",
    "wrongMeaning": "человек на 8-м месте",
    "extraDistractors": [
     "человек на 9-м месте",
     "человек на 10-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the seventh floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №7",
    "wrong": "the eighth floor",
    "wrongMeaning": "этаж №8",
    "extraDistractors": [
     "этаж №9",
     "этаж №10"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 7"
    ]
   },
   {
    "expected": "the seventh place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №7 по порядку маршрута",
    "wrong": "the eighth place on the route",
    "wrongMeaning": "место №8 по порядку маршрута",
    "extraDistractors": [
     "место №9 по порядку маршрута",
     "место №10 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-013": {
  "word": "eighth",
  "cases": [
   {
    "expected": "the eighth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 8-м месте",
    "wrong": "the ninth person",
    "wrongMeaning": "человек на 9-м месте",
    "extraDistractors": [
     "человек на 10-м месте",
     "человек на 11-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the eighth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №8",
    "wrong": "the ninth floor",
    "wrongMeaning": "этаж №9",
    "extraDistractors": [
     "этаж №10",
     "этаж №11"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 8"
    ]
   },
   {
    "expected": "the eighth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №8 по порядку маршрута",
    "wrong": "the ninth place on the route",
    "wrongMeaning": "место №9 по порядку маршрута",
    "extraDistractors": [
     "место №10 по порядку маршрута",
     "место №11 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-014": {
  "word": "ninth",
  "cases": [
   {
    "expected": "the ninth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 9-м месте",
    "wrong": "the tenth person",
    "wrongMeaning": "человек на 10-м месте",
    "extraDistractors": [
     "человек на 11-м месте",
     "человек на 12-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the ninth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №9",
    "wrong": "the tenth floor",
    "wrongMeaning": "этаж №10",
    "extraDistractors": [
     "этаж №11",
     "этаж №12"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 9"
    ]
   },
   {
    "expected": "the ninth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №9 по порядку маршрута",
    "wrong": "the tenth place on the route",
    "wrongMeaning": "место №10 по порядку маршрута",
    "extraDistractors": [
     "место №11 по порядку маршрута",
     "место №12 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-015": {
  "word": "tenth",
  "cases": [
   {
    "expected": "the tenth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 10-м месте",
    "wrong": "the eleventh person",
    "wrongMeaning": "человек на 11-м месте",
    "extraDistractors": [
     "человек на 12-м месте",
     "человек на 13-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the tenth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №10",
    "wrong": "the eleventh floor",
    "wrongMeaning": "этаж №11",
    "extraDistractors": [
     "этаж №12",
     "этаж №13"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 10"
    ]
   },
   {
    "expected": "the tenth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №10 по порядку маршрута",
    "wrong": "the eleventh place on the route",
    "wrongMeaning": "место №11 по порядку маршрута",
    "extraDistractors": [
     "место №12 по порядку маршрута",
     "место №13 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-016": {
  "word": "eleventh",
  "cases": [
   {
    "expected": "the eleventh person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 11-м месте",
    "wrong": "the twelfth person",
    "wrongMeaning": "человек на 12-м месте",
    "extraDistractors": [
     "человек на 13-м месте",
     "человек на 14-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the eleventh floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №11",
    "wrong": "the twelfth floor",
    "wrongMeaning": "этаж №12",
    "extraDistractors": [
     "этаж №13",
     "этаж №14"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 11"
    ]
   },
   {
    "expected": "the eleventh place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №11 по порядку маршрута",
    "wrong": "the twelfth place on the route",
    "wrongMeaning": "место №12 по порядку маршрута",
    "extraDistractors": [
     "место №13 по порядку маршрута",
     "место №14 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-017": {
  "word": "twelfth",
  "cases": [
   {
    "expected": "the twelfth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 12-м месте",
    "wrong": "the thirteenth person",
    "wrongMeaning": "человек на 13-м месте",
    "extraDistractors": [
     "человек на 14-м месте",
     "человек на 15-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the twelfth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №12",
    "wrong": "the thirteenth floor",
    "wrongMeaning": "этаж №13",
    "extraDistractors": [
     "этаж №14",
     "этаж №15"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 12"
    ]
   },
   {
    "expected": "the twelfth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №12 по порядку маршрута",
    "wrong": "the thirteenth place on the route",
    "wrongMeaning": "место №13 по порядку маршрута",
    "extraDistractors": [
     "место №14 по порядку маршрута",
     "место №15 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-018": {
  "word": "thirteenth",
  "cases": [
   {
    "expected": "the thirteenth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 13-м месте",
    "wrong": "the fourteenth person",
    "wrongMeaning": "человек на 14-м месте",
    "extraDistractors": [
     "человек на 15-м месте",
     "человек на 16-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the thirteenth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №13",
    "wrong": "the fourteenth floor",
    "wrongMeaning": "этаж №14",
    "extraDistractors": [
     "этаж №15",
     "этаж №16"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 13"
    ]
   },
   {
    "expected": "the thirteenth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №13 по порядку маршрута",
    "wrong": "the fourteenth place on the route",
    "wrongMeaning": "место №14 по порядку маршрута",
    "extraDistractors": [
     "место №15 по порядку маршрута",
     "место №16 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-019": {
  "word": "fourteenth",
  "cases": [
   {
    "expected": "the fourteenth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 14-м месте",
    "wrong": "the fifteenth person",
    "wrongMeaning": "человек на 15-м месте",
    "extraDistractors": [
     "человек на 16-м месте",
     "человек на 17-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the fourteenth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №14",
    "wrong": "the fifteenth floor",
    "wrongMeaning": "этаж №15",
    "extraDistractors": [
     "этаж №16",
     "этаж №17"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 14"
    ]
   },
   {
    "expected": "the fourteenth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №14 по порядку маршрута",
    "wrong": "the fifteenth place on the route",
    "wrongMeaning": "место №15 по порядку маршрута",
    "extraDistractors": [
     "место №16 по порядку маршрута",
     "место №17 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-020": {
  "word": "fifteenth",
  "cases": [
   {
    "expected": "the fifteenth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 15-м месте",
    "wrong": "the sixteenth person",
    "wrongMeaning": "человек на 16-м месте",
    "extraDistractors": [
     "человек на 17-м месте",
     "человек на 18-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the fifteenth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №15",
    "wrong": "the sixteenth floor",
    "wrongMeaning": "этаж №16",
    "extraDistractors": [
     "этаж №17",
     "этаж №18"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 15"
    ]
   },
   {
    "expected": "the fifteenth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №15 по порядку маршрута",
    "wrong": "the sixteenth place on the route",
    "wrongMeaning": "место №16 по порядку маршрута",
    "extraDistractors": [
     "место №17 по порядку маршрута",
     "место №18 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-021": {
  "word": "sixteenth",
  "cases": [
   {
    "expected": "the sixteenth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 16-м месте",
    "wrong": "the seventeenth person",
    "wrongMeaning": "человек на 17-м месте",
    "extraDistractors": [
     "человек на 18-м месте",
     "человек на 19-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the sixteenth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №16",
    "wrong": "the seventeenth floor",
    "wrongMeaning": "этаж №17",
    "extraDistractors": [
     "этаж №18",
     "этаж №19"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 16"
    ]
   },
   {
    "expected": "the sixteenth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №16 по порядку маршрута",
    "wrong": "the seventeenth place on the route",
    "wrongMeaning": "место №17 по порядку маршрута",
    "extraDistractors": [
     "место №18 по порядку маршрута",
     "место №19 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-022": {
  "word": "seventeenth",
  "cases": [
   {
    "expected": "the seventeenth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 17-м месте",
    "wrong": "the eighteenth person",
    "wrongMeaning": "человек на 18-м месте",
    "extraDistractors": [
     "человек на 19-м месте",
     "человек на 20-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the seventeenth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №17",
    "wrong": "the eighteenth floor",
    "wrongMeaning": "этаж №18",
    "extraDistractors": [
     "этаж №19",
     "этаж №20"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 17"
    ]
   },
   {
    "expected": "the seventeenth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №17 по порядку маршрута",
    "wrong": "the eighteenth place on the route",
    "wrongMeaning": "место №18 по порядку маршрута",
    "extraDistractors": [
     "место №19 по порядку маршрута",
     "место №20 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-023": {
  "word": "eighteenth",
  "cases": [
   {
    "expected": "the eighteenth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 18-м месте",
    "wrong": "the nineteenth person",
    "wrongMeaning": "человек на 19-м месте",
    "extraDistractors": [
     "человек на 20-м месте",
     "человек на 30-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the eighteenth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №18",
    "wrong": "the nineteenth floor",
    "wrongMeaning": "этаж №19",
    "extraDistractors": [
     "этаж №20",
     "этаж №30"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 18"
    ]
   },
   {
    "expected": "the eighteenth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №18 по порядку маршрута",
    "wrong": "the nineteenth place on the route",
    "wrongMeaning": "место №19 по порядку маршрута",
    "extraDistractors": [
     "место №20 по порядку маршрута",
     "место №30 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-024": {
  "word": "nineteenth",
  "cases": [
   {
    "expected": "the nineteenth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 19-м месте",
    "wrong": "the twentieth person",
    "wrongMeaning": "человек на 20-м месте",
    "extraDistractors": [
     "человек на 30-м месте",
     "человек на 1-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the nineteenth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №19",
    "wrong": "the twentieth floor",
    "wrongMeaning": "этаж №20",
    "extraDistractors": [
     "этаж №30",
     "этаж №1"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 19"
    ]
   },
   {
    "expected": "the nineteenth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №19 по порядку маршрута",
    "wrong": "the twentieth place on the route",
    "wrongMeaning": "место №20 по порядку маршрута",
    "extraDistractors": [
     "место №30 по порядку маршрута",
     "место №1 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-025": {
  "word": "twentieth",
  "cases": [
   {
    "expected": "the twentieth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 20-м месте",
    "wrong": "the thirtieth person",
    "wrongMeaning": "человек на 30-м месте",
    "extraDistractors": [
     "человек на 1-м месте",
     "человек на 2-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the twentieth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №20",
    "wrong": "the thirtieth floor",
    "wrongMeaning": "этаж №30",
    "extraDistractors": [
     "этаж №1",
     "этаж №2"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 20"
    ]
   },
   {
    "expected": "the twentieth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №20 по порядку маршрута",
    "wrong": "the thirtieth place on the route",
    "wrongMeaning": "место №30 по порядку маршрута",
    "extraDistractors": [
     "место №1 по порядку маршрута",
     "место №2 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C03-026": {
  "word": "thirtieth",
  "cases": [
   {
    "expected": "the thirtieth person",
    "scene": "Очередь: участники пронумерованы по порядку, начиная с 1",
    "meaning": "человек на 30-м месте",
    "wrong": "the first person",
    "wrongMeaning": "человек на 1-м месте",
    "extraDistractors": [
     "человек на 2-м месте",
     "человек на 3-м месте"
    ],
    "lexical": [
     "L-A02-007",
     "L-K03-012"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "the thirtieth floor",
    "scene": "Лифт: на списке этажи подписаны порядковыми номерами; первый — 1",
    "meaning": "этаж №30",
    "wrong": "the first floor",
    "wrongMeaning": "этаж №1",
    "extraDistractors": [
     "этаж №2",
     "этаж №3"
    ],
    "lexical": [
     "L-A02-007",
     "L-K04-015"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal"
    ],
    "accepted": [],
    "alternatives": [
     "floor 30"
    ]
   },
   {
    "expected": "the thirtieth place on the route",
    "scene": "Маршрут: последовательность посещаемых мест начинается с 1",
    "meaning": "место №30 по порядку маршрута",
    "wrong": "the first place on the route",
    "wrongMeaning": "место №1 по порядку маршрута",
    "extraDistractors": [
     "место №2 по порядку маршрута",
     "место №3 по порядку маршрута"
    ],
    "lexical": [
     "L-A02-007",
     "L-U03-018",
     "L-A06-002",
     "L-U03-041"
    ],
    "grammar": [
     "G18.the",
     "G43.ordinal",
     "G15.on"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C01-001": {
  "word": "Monday",
  "cases": [
   {
    "expected": "every Monday",
    "scene": "Повторяющееся недельное расписание: неделя начинается с понедельника",
    "meaning": "каждый понедельник (день №1)",
    "wrong": "every Tuesday",
    "wrongMeaning": "каждый вторник (день №2)",
    "extraDistractors": [
     "каждую среду (день №3)",
     "каждый четверг (день №4)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "on Monday",
    "scene": "Назначение встречи: нумерация дней с понедельника",
    "meaning": "в понедельник (день №1)",
    "wrong": "on Tuesday",
    "wrongMeaning": "в вторник (день №2)",
    "extraDistractors": [
     "в среду (день №3)",
     "в четверг (день №4)"
    ],
    "lexical": [
     "L-C03-004"
    ],
    "grammar": [
     "G43.on"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this Monday",
    "scene": "Календарь текущей недели: понедельник в первой колонке",
    "meaning": "в этот понедельник (колонка 1)",
    "wrong": "this Tuesday",
    "wrongMeaning": "в этот вторник (колонка 2)",
    "extraDistractors": [
     "в эту среду (колонка 3)",
     "в этот четверг (колонка 4)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C01-002": {
  "word": "Tuesday",
  "cases": [
   {
    "expected": "every Tuesday",
    "scene": "Повторяющееся недельное расписание: неделя начинается с понедельника",
    "meaning": "каждый вторник (день №2)",
    "wrong": "every Wednesday",
    "wrongMeaning": "каждую среду (день №3)",
    "extraDistractors": [
     "каждый четверг (день №4)",
     "каждую пятницу (день №5)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "on Tuesday",
    "scene": "Назначение встречи: нумерация дней с понедельника",
    "meaning": "в вторник (день №2)",
    "wrong": "on Wednesday",
    "wrongMeaning": "в среду (день №3)",
    "extraDistractors": [
     "в четверг (день №4)",
     "в пятницу (день №5)"
    ],
    "lexical": [
     "L-C03-004"
    ],
    "grammar": [
     "G43.on"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this Tuesday",
    "scene": "Календарь текущей недели: понедельник в первой колонке",
    "meaning": "в этот вторник (колонка 2)",
    "wrong": "this Wednesday",
    "wrongMeaning": "в эту среду (колонка 3)",
    "extraDistractors": [
     "в этот четверг (колонка 4)",
     "в эту пятницу (колонка 5)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C01-003": {
  "word": "Wednesday",
  "cases": [
   {
    "expected": "every Wednesday",
    "scene": "Повторяющееся недельное расписание: неделя начинается с понедельника",
    "meaning": "каждую среду (день №3)",
    "wrong": "every Thursday",
    "wrongMeaning": "каждый четверг (день №4)",
    "extraDistractors": [
     "каждую пятницу (день №5)",
     "каждую субботу (день №6)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "on Wednesday",
    "scene": "Назначение встречи: нумерация дней с понедельника",
    "meaning": "в среду (день №3)",
    "wrong": "on Thursday",
    "wrongMeaning": "в четверг (день №4)",
    "extraDistractors": [
     "в пятницу (день №5)",
     "в субботу (день №6)"
    ],
    "lexical": [
     "L-C03-004"
    ],
    "grammar": [
     "G43.on"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this Wednesday",
    "scene": "Календарь текущей недели: понедельник в первой колонке",
    "meaning": "в эту среду (колонка 3)",
    "wrong": "this Thursday",
    "wrongMeaning": "в этот четверг (колонка 4)",
    "extraDistractors": [
     "в эту пятницу (колонка 5)",
     "в эту субботу (колонка 6)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C01-004": {
  "word": "Thursday",
  "cases": [
   {
    "expected": "every Thursday",
    "scene": "Повторяющееся недельное расписание: неделя начинается с понедельника",
    "meaning": "каждый четверг (день №4)",
    "wrong": "every Friday",
    "wrongMeaning": "каждую пятницу (день №5)",
    "extraDistractors": [
     "каждую субботу (день №6)",
     "каждое воскресенье (день №7)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "on Thursday",
    "scene": "Назначение встречи: нумерация дней с понедельника",
    "meaning": "в четверг (день №4)",
    "wrong": "on Friday",
    "wrongMeaning": "в пятницу (день №5)",
    "extraDistractors": [
     "в субботу (день №6)",
     "в воскресенье (день №7)"
    ],
    "lexical": [
     "L-C03-004"
    ],
    "grammar": [
     "G43.on"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this Thursday",
    "scene": "Календарь текущей недели: понедельник в первой колонке",
    "meaning": "в этот четверг (колонка 4)",
    "wrong": "this Friday",
    "wrongMeaning": "в эту пятницу (колонка 5)",
    "extraDistractors": [
     "в эту субботу (колонка 6)",
     "в это воскресенье (колонка 7)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C01-005": {
  "word": "Friday",
  "cases": [
   {
    "expected": "every Friday",
    "scene": "Повторяющееся недельное расписание: неделя начинается с понедельника",
    "meaning": "каждую пятницу (день №5)",
    "wrong": "every Saturday",
    "wrongMeaning": "каждую субботу (день №6)",
    "extraDistractors": [
     "каждое воскресенье (день №7)",
     "каждый понедельник (день №1)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "on Friday",
    "scene": "Назначение встречи: нумерация дней с понедельника",
    "meaning": "в пятницу (день №5)",
    "wrong": "on Saturday",
    "wrongMeaning": "в субботу (день №6)",
    "extraDistractors": [
     "в воскресенье (день №7)",
     "в понедельник (день №1)"
    ],
    "lexical": [
     "L-C03-004"
    ],
    "grammar": [
     "G43.on"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this Friday",
    "scene": "Календарь текущей недели: понедельник в первой колонке",
    "meaning": "в эту пятницу (колонка 5)",
    "wrong": "this Saturday",
    "wrongMeaning": "в эту субботу (колонка 6)",
    "extraDistractors": [
     "в это воскресенье (колонка 7)",
     "в этот понедельник (колонка 1)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C01-006": {
  "word": "Saturday",
  "cases": [
   {
    "expected": "every Saturday",
    "scene": "Повторяющееся недельное расписание: неделя начинается с понедельника",
    "meaning": "каждую субботу (день №6)",
    "wrong": "every Sunday",
    "wrongMeaning": "каждое воскресенье (день №7)",
    "extraDistractors": [
     "каждый понедельник (день №1)",
     "каждый вторник (день №2)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "on Saturday",
    "scene": "Назначение встречи: нумерация дней с понедельника",
    "meaning": "в субботу (день №6)",
    "wrong": "on Sunday",
    "wrongMeaning": "в воскресенье (день №7)",
    "extraDistractors": [
     "в понедельник (день №1)",
     "в вторник (день №2)"
    ],
    "lexical": [
     "L-C03-004"
    ],
    "grammar": [
     "G43.on"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this Saturday",
    "scene": "Календарь текущей недели: понедельник в первой колонке",
    "meaning": "в эту субботу (колонка 6)",
    "wrong": "this Sunday",
    "wrongMeaning": "в это воскресенье (колонка 7)",
    "extraDistractors": [
     "в этот понедельник (колонка 1)",
     "в этот вторник (колонка 2)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C01-007": {
  "word": "Sunday",
  "cases": [
   {
    "expected": "every Sunday",
    "scene": "Повторяющееся недельное расписание: неделя начинается с понедельника",
    "meaning": "каждое воскресенье (день №7)",
    "wrong": "every Monday",
    "wrongMeaning": "каждый понедельник (день №1)",
    "extraDistractors": [
     "каждый вторник (день №2)",
     "каждую среду (день №3)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "on Sunday",
    "scene": "Назначение встречи: нумерация дней с понедельника",
    "meaning": "в воскресенье (день №7)",
    "wrong": "on Monday",
    "wrongMeaning": "в понедельник (день №1)",
    "extraDistractors": [
     "в вторник (день №2)",
     "в среду (день №3)"
    ],
    "lexical": [
     "L-C03-004"
    ],
    "grammar": [
     "G43.on"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this Sunday",
    "scene": "Календарь текущей недели: понедельник в первой колонке",
    "meaning": "в это воскресенье (колонка 7)",
    "wrong": "this Monday",
    "wrongMeaning": "в этот понедельник (колонка 1)",
    "extraDistractors": [
     "в этот вторник (колонка 2)",
     "в эту среду (колонка 3)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C02-001": {
  "word": "January",
  "cases": [
   {
    "expected": "every January",
    "scene": "Годовой календарь: ежегодное событие, январь — месяц №1",
    "meaning": "каждый январь (месяц №1)",
    "wrong": "every February",
    "wrongMeaning": "каждый февраль (месяц №2)",
    "extraDistractors": [
     "каждый март (месяц №3)",
     "каждый апрель (месяц №4)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "in January",
    "scene": "Месячный отчёт: укажи, когда происходило событие",
    "meaning": "в январе (месяц №1)",
    "wrong": "in February",
    "wrongMeaning": "в феврале (месяц №2)",
    "extraDistractors": [
     "в марте (месяц №3)",
     "в апреле (месяц №4)"
    ],
    "lexical": [
     "L-C03-005"
    ],
    "grammar": [
     "G43.in"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this January",
    "scene": "Анкета о событии текущего года: номер месяца в дате",
    "meaning": "в этом январе (месяц №1)",
    "wrong": "this February",
    "wrongMeaning": "в этом феврале (месяц №2)",
    "extraDistractors": [
     "в этом марте (месяц №3)",
     "в этом апреле (месяц №4)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C02-002": {
  "word": "February",
  "cases": [
   {
    "expected": "every February",
    "scene": "Годовой календарь: ежегодное событие, январь — месяц №1",
    "meaning": "каждый февраль (месяц №2)",
    "wrong": "every March",
    "wrongMeaning": "каждый март (месяц №3)",
    "extraDistractors": [
     "каждый апрель (месяц №4)",
     "каждый май (месяц №5)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "in February",
    "scene": "Месячный отчёт: укажи, когда происходило событие",
    "meaning": "в феврале (месяц №2)",
    "wrong": "in March",
    "wrongMeaning": "в марте (месяц №3)",
    "extraDistractors": [
     "в апреле (месяц №4)",
     "в мае (месяц №5)"
    ],
    "lexical": [
     "L-C03-005"
    ],
    "grammar": [
     "G43.in"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this February",
    "scene": "Анкета о событии текущего года: номер месяца в дате",
    "meaning": "в этом феврале (месяц №2)",
    "wrong": "this March",
    "wrongMeaning": "в этом марте (месяц №3)",
    "extraDistractors": [
     "в этом апреле (месяц №4)",
     "в этом мае (месяц №5)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C02-003": {
  "word": "March",
  "cases": [
   {
    "expected": "every March",
    "scene": "Годовой календарь: ежегодное событие, январь — месяц №1",
    "meaning": "каждый март (месяц №3)",
    "wrong": "every April",
    "wrongMeaning": "каждый апрель (месяц №4)",
    "extraDistractors": [
     "каждый май (месяц №5)",
     "каждый июнь (месяц №6)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "in March",
    "scene": "Месячный отчёт: укажи, когда происходило событие",
    "meaning": "в марте (месяц №3)",
    "wrong": "in April",
    "wrongMeaning": "в апреле (месяц №4)",
    "extraDistractors": [
     "в мае (месяц №5)",
     "в июне (месяц №6)"
    ],
    "lexical": [
     "L-C03-005"
    ],
    "grammar": [
     "G43.in"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this March",
    "scene": "Анкета о событии текущего года: номер месяца в дате",
    "meaning": "в этом марте (месяц №3)",
    "wrong": "this April",
    "wrongMeaning": "в этом апреле (месяц №4)",
    "extraDistractors": [
     "в этом мае (месяц №5)",
     "в этом июне (месяц №6)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C02-004": {
  "word": "April",
  "cases": [
   {
    "expected": "every April",
    "scene": "Годовой календарь: ежегодное событие, январь — месяц №1",
    "meaning": "каждый апрель (месяц №4)",
    "wrong": "every May",
    "wrongMeaning": "каждый май (месяц №5)",
    "extraDistractors": [
     "каждый июнь (месяц №6)",
     "каждый июль (месяц №7)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "in April",
    "scene": "Месячный отчёт: укажи, когда происходило событие",
    "meaning": "в апреле (месяц №4)",
    "wrong": "in May",
    "wrongMeaning": "в мае (месяц №5)",
    "extraDistractors": [
     "в июне (месяц №6)",
     "в июле (месяц №7)"
    ],
    "lexical": [
     "L-C03-005"
    ],
    "grammar": [
     "G43.in"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this April",
    "scene": "Анкета о событии текущего года: номер месяца в дате",
    "meaning": "в этом апреле (месяц №4)",
    "wrong": "this May",
    "wrongMeaning": "в этом мае (месяц №5)",
    "extraDistractors": [
     "в этом июне (месяц №6)",
     "в этом июле (месяц №7)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C02-005": {
  "word": "May",
  "cases": [
   {
    "expected": "every May",
    "scene": "Годовой календарь: ежегодное событие, январь — месяц №1",
    "meaning": "каждый май (месяц №5)",
    "wrong": "every June",
    "wrongMeaning": "каждый июнь (месяц №6)",
    "extraDistractors": [
     "каждый июль (месяц №7)",
     "каждый август (месяц №8)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "in May",
    "scene": "Месячный отчёт: укажи, когда происходило событие",
    "meaning": "в мае (месяц №5)",
    "wrong": "in June",
    "wrongMeaning": "в июне (месяц №6)",
    "extraDistractors": [
     "в июле (месяц №7)",
     "в августе (месяц №8)"
    ],
    "lexical": [
     "L-C03-005"
    ],
    "grammar": [
     "G43.in"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this May",
    "scene": "Анкета о событии текущего года: номер месяца в дате",
    "meaning": "в этом мае (месяц №5)",
    "wrong": "this June",
    "wrongMeaning": "в этом июне (месяц №6)",
    "extraDistractors": [
     "в этом июле (месяц №7)",
     "в этом августе (месяц №8)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C02-006": {
  "word": "June",
  "cases": [
   {
    "expected": "every June",
    "scene": "Годовой календарь: ежегодное событие, январь — месяц №1",
    "meaning": "каждый июнь (месяц №6)",
    "wrong": "every July",
    "wrongMeaning": "каждый июль (месяц №7)",
    "extraDistractors": [
     "каждый август (месяц №8)",
     "каждый сентябрь (месяц №9)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "in June",
    "scene": "Месячный отчёт: укажи, когда происходило событие",
    "meaning": "в июне (месяц №6)",
    "wrong": "in July",
    "wrongMeaning": "в июле (месяц №7)",
    "extraDistractors": [
     "в августе (месяц №8)",
     "в сентябре (месяц №9)"
    ],
    "lexical": [
     "L-C03-005"
    ],
    "grammar": [
     "G43.in"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this June",
    "scene": "Анкета о событии текущего года: номер месяца в дате",
    "meaning": "в этом июне (месяц №6)",
    "wrong": "this July",
    "wrongMeaning": "в этом июле (месяц №7)",
    "extraDistractors": [
     "в этом августе (месяц №8)",
     "в этом сентябре (месяц №9)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C02-007": {
  "word": "July",
  "cases": [
   {
    "expected": "every July",
    "scene": "Годовой календарь: ежегодное событие, январь — месяц №1",
    "meaning": "каждый июль (месяц №7)",
    "wrong": "every August",
    "wrongMeaning": "каждый август (месяц №8)",
    "extraDistractors": [
     "каждый сентябрь (месяц №9)",
     "каждый октябрь (месяц №10)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "in July",
    "scene": "Месячный отчёт: укажи, когда происходило событие",
    "meaning": "в июле (месяц №7)",
    "wrong": "in August",
    "wrongMeaning": "в августе (месяц №8)",
    "extraDistractors": [
     "в сентябре (месяц №9)",
     "в октябре (месяц №10)"
    ],
    "lexical": [
     "L-C03-005"
    ],
    "grammar": [
     "G43.in"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this July",
    "scene": "Анкета о событии текущего года: номер месяца в дате",
    "meaning": "в этом июле (месяц №7)",
    "wrong": "this August",
    "wrongMeaning": "в этом августе (месяц №8)",
    "extraDistractors": [
     "в этом сентябре (месяц №9)",
     "в этом октябре (месяц №10)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C02-008": {
  "word": "August",
  "cases": [
   {
    "expected": "every August",
    "scene": "Годовой календарь: ежегодное событие, январь — месяц №1",
    "meaning": "каждый август (месяц №8)",
    "wrong": "every September",
    "wrongMeaning": "каждый сентябрь (месяц №9)",
    "extraDistractors": [
     "каждый октябрь (месяц №10)",
     "каждый ноябрь (месяц №11)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "in August",
    "scene": "Месячный отчёт: укажи, когда происходило событие",
    "meaning": "в августе (месяц №8)",
    "wrong": "in September",
    "wrongMeaning": "в сентябре (месяц №9)",
    "extraDistractors": [
     "в октябре (месяц №10)",
     "в ноябре (месяц №11)"
    ],
    "lexical": [
     "L-C03-005"
    ],
    "grammar": [
     "G43.in"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this August",
    "scene": "Анкета о событии текущего года: номер месяца в дате",
    "meaning": "в этом августе (месяц №8)",
    "wrong": "this September",
    "wrongMeaning": "в этом сентябре (месяц №9)",
    "extraDistractors": [
     "в этом октябре (месяц №10)",
     "в этом ноябре (месяц №11)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C02-009": {
  "word": "September",
  "cases": [
   {
    "expected": "every September",
    "scene": "Годовой календарь: ежегодное событие, январь — месяц №1",
    "meaning": "каждый сентябрь (месяц №9)",
    "wrong": "every October",
    "wrongMeaning": "каждый октябрь (месяц №10)",
    "extraDistractors": [
     "каждый ноябрь (месяц №11)",
     "каждый декабрь (месяц №12)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "in September",
    "scene": "Месячный отчёт: укажи, когда происходило событие",
    "meaning": "в сентябре (месяц №9)",
    "wrong": "in October",
    "wrongMeaning": "в октябре (месяц №10)",
    "extraDistractors": [
     "в ноябре (месяц №11)",
     "в декабре (месяц №12)"
    ],
    "lexical": [
     "L-C03-005"
    ],
    "grammar": [
     "G43.in"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this September",
    "scene": "Анкета о событии текущего года: номер месяца в дате",
    "meaning": "в этом сентябре (месяц №9)",
    "wrong": "this October",
    "wrongMeaning": "в этом октябре (месяц №10)",
    "extraDistractors": [
     "в этом ноябре (месяц №11)",
     "в этом декабре (месяц №12)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C02-010": {
  "word": "October",
  "cases": [
   {
    "expected": "every October",
    "scene": "Годовой календарь: ежегодное событие, январь — месяц №1",
    "meaning": "каждый октябрь (месяц №10)",
    "wrong": "every November",
    "wrongMeaning": "каждый ноябрь (месяц №11)",
    "extraDistractors": [
     "каждый декабрь (месяц №12)",
     "каждый январь (месяц №1)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "in October",
    "scene": "Месячный отчёт: укажи, когда происходило событие",
    "meaning": "в октябре (месяц №10)",
    "wrong": "in November",
    "wrongMeaning": "в ноябре (месяц №11)",
    "extraDistractors": [
     "в декабре (месяц №12)",
     "в январе (месяц №1)"
    ],
    "lexical": [
     "L-C03-005"
    ],
    "grammar": [
     "G43.in"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this October",
    "scene": "Анкета о событии текущего года: номер месяца в дате",
    "meaning": "в этом октябре (месяц №10)",
    "wrong": "this November",
    "wrongMeaning": "в этом ноябре (месяц №11)",
    "extraDistractors": [
     "в этом декабре (месяц №12)",
     "в этом январе (месяц №1)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C02-011": {
  "word": "November",
  "cases": [
   {
    "expected": "every November",
    "scene": "Годовой календарь: ежегодное событие, январь — месяц №1",
    "meaning": "каждый ноябрь (месяц №11)",
    "wrong": "every December",
    "wrongMeaning": "каждый декабрь (месяц №12)",
    "extraDistractors": [
     "каждый январь (месяц №1)",
     "каждый февраль (месяц №2)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "in November",
    "scene": "Месячный отчёт: укажи, когда происходило событие",
    "meaning": "в ноябре (месяц №11)",
    "wrong": "in December",
    "wrongMeaning": "в декабре (месяц №12)",
    "extraDistractors": [
     "в январе (месяц №1)",
     "в феврале (месяц №2)"
    ],
    "lexical": [
     "L-C03-005"
    ],
    "grammar": [
     "G43.in"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this November",
    "scene": "Анкета о событии текущего года: номер месяца в дате",
    "meaning": "в этом ноябре (месяц №11)",
    "wrong": "this December",
    "wrongMeaning": "в этом декабре (месяц №12)",
    "extraDistractors": [
     "в этом январе (месяц №1)",
     "в этом феврале (месяц №2)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-C02-012": {
  "word": "December",
  "cases": [
   {
    "expected": "every December",
    "scene": "Годовой календарь: ежегодное событие, январь — месяц №1",
    "meaning": "каждый декабрь (месяц №12)",
    "wrong": "every January",
    "wrongMeaning": "каждый январь (месяц №1)",
    "extraDistractors": [
     "каждый февраль (месяц №2)",
     "каждый март (месяц №3)"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "in December",
    "scene": "Месячный отчёт: укажи, когда происходило событие",
    "meaning": "в декабре (месяц №12)",
    "wrong": "in January",
    "wrongMeaning": "в январе (месяц №1)",
    "extraDistractors": [
     "в феврале (месяц №2)",
     "в марте (месяц №3)"
    ],
    "lexical": [
     "L-C03-005"
    ],
    "grammar": [
     "G43.in"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this December",
    "scene": "Анкета о событии текущего года: номер месяца в дате",
    "meaning": "в этом декабре (месяц №12)",
    "wrong": "this January",
    "wrongMeaning": "в этом январе (месяц №1)",
    "extraDistractors": [
     "в этом феврале (месяц №2)",
     "в этом марте (месяц №3)"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-E02-009": {
  "word": "too",
  "cases": [
   {
    "expected": "too expensive",
    "scene": "Цена выше допустимого",
    "meaning": "слишком дорого",
    "wrong": "very expensive",
    "wrongMeaning": "очень дорого, не обязательно сверх допустимого",
    "extraDistractors": [
     "недостаточно дорого",
     "дёшево"
    ],
    "lexical": [
     "L-K08-011"
    ],
    "grammar": [
     "G51.too"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "too heavy",
    "scene": "Вес багажа превышает допустимый",
    "meaning": "слишком тяжёлый",
    "wrong": "very heavy",
    "wrongMeaning": "очень тяжёлый, не обязательно сверх допустимого",
    "extraDistractors": [
     "достаточно лёгкий",
     "слишком лёгкий"
    ],
    "lexical": [
     "L-U04-002"
    ],
    "grammar": [
     "G51.too"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "too hot",
    "scene": "Температура кофе выше желаемой",
    "meaning": "слишком горячий",
    "wrong": "very hot",
    "wrongMeaning": "очень горячий, не обязательно сверх желаемого",
    "extraDistractors": [
     "слишком холодный",
     "достаточно тёплый"
    ],
    "lexical": [
     "L-U04-003"
    ],
    "grammar": [
     "G51.too"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-K10-006": {
  "word": "again",
  "cases": [
   {
    "expected": "call again",
    "scene": "Разговор: просьба повторно позвонить",
    "meaning": "позвоните снова",
    "wrong": "call later",
    "wrongMeaning": "позвоните позже",
    "extraDistractors": [
     "не звоните",
     "подождите"
    ],
    "lexical": [
     "L-K02-031"
    ],
    "grammar": [
     "G34.positive"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "open the door again",
    "scene": "Дверь: повторное действие",
    "meaning": "откройте дверь снова",
    "wrong": "close the door",
    "wrongMeaning": "закройте дверь",
    "extraDistractors": [
     "откройте окно снова",
     "откройте дверь позже"
    ],
    "lexical": [
     "L-K02-024",
     "L-A02-007",
     "L-K04-006"
    ],
    "grammar": [
     "G34.positive",
     "G18.the"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "check the ticket again",
    "scene": "Билет: повторная сверка",
    "meaning": "проверьте билет снова",
    "wrong": "check the ticket later",
    "wrongMeaning": "проверьте билет позже",
    "extraDistractors": [
     "проверьте паспорт снова",
     "отмените билет"
    ],
    "lexical": [
     "L-E01-005",
     "L-A02-007",
     "L-P01-003"
    ],
    "grammar": [
     "G34.positive",
     "G18.the"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-K10-007": {
  "word": "slowly",
  "cases": [
   {
    "expected": "speak slowly",
    "scene": "Разговор: темп речи",
    "meaning": "говорите медленно",
    "wrong": "speak quickly",
    "wrongMeaning": "говорите быстро",
    "extraDistractors": [
     "говорите громко",
     "говорите снова"
    ],
    "lexical": [
     "L-K09-010"
    ],
    "grammar": [
     "G34.positive"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "I walk slowly",
    "scene": "Движение пешком",
    "meaning": "я иду медленно",
    "wrong": "I walk quickly",
    "wrongMeaning": "я иду быстро",
    "extraDistractors": [
     "ты идёшь медленно",
     "я бегу"
    ],
    "lexical": [
     "L-P06-001",
     "L-K09-011"
    ],
    "grammar": [
     "G22.base"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "I read slowly",
    "scene": "Темп чтения",
    "meaning": "я читаю медленно",
    "wrong": "I read quickly",
    "wrongMeaning": "я читаю быстро",
    "extraDistractors": [
     "ты читаешь медленно",
     "я пишу медленно"
    ],
    "lexical": [
     "L-P06-001",
     "L-K09-008"
    ],
    "grammar": [
     "G22.base"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-K10-008": {
  "word": "together",
  "cases": [
   {
    "expected": "we work together",
    "scene": "Совместная работа двух знакомых",
    "meaning": "мы работаем вместе",
    "wrong": "we work alone",
    "wrongMeaning": "мы работаем по отдельности",
    "extraDistractors": [
     "мы отдыхаем вместе",
     "они работают вместе"
    ],
    "lexical": [
     "L-A01-005",
     "L-K09-001"
    ],
    "grammar": [
     "G22.plural"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "we cook together",
    "scene": "Совместное приготовление ужина",
    "meaning": "мы готовим вместе",
    "wrong": "we cook alone",
    "wrongMeaning": "мы готовим по отдельности",
    "extraDistractors": [
     "мы едим вместе",
     "они готовят вместе"
    ],
    "lexical": [
     "L-A01-005",
     "L-K09-014"
    ],
    "grammar": [
     "G22.plural"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "we travel together",
    "scene": "Совместная поездка",
    "meaning": "мы путешествуем вместе",
    "wrong": "we travel alone",
    "wrongMeaning": "мы путешествуем по отдельности",
    "extraDistractors": [
     "мы работаем вместе",
     "они путешествуют вместе"
    ],
    "lexical": [
     "L-A01-005",
     "L-K09-019"
    ],
    "grammar": [
     "G22.plural"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-K11-005": {
  "word": "very",
  "cases": [
   {
    "expected": "very big",
    "scene": "Размер: высокая степень признака",
    "meaning": "очень большой",
    "wrong": "too big",
    "wrongMeaning": "слишком большой",
    "extraDistractors": [
     "довольно большой",
     "очень маленький"
    ],
    "lexical": [
     "L-K08-013"
    ],
    "grammar": [
     "G21.attr"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "very cold",
    "scene": "Температура: высокая степень признака",
    "meaning": "очень холодный",
    "wrong": "too cold",
    "wrongMeaning": "слишком холодный",
    "extraDistractors": [
     "довольно холодный",
     "очень горячий"
    ],
    "lexical": [
     "L-Z01-001"
    ],
    "grammar": [
     "G21.attr"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "very good",
    "scene": "Оценка: высокая степень признака",
    "meaning": "очень хороший",
    "wrong": "quite good",
    "wrongMeaning": "довольно хороший",
    "extraDistractors": [
     "плохой",
     "достаточно хороший"
    ],
    "lexical": [
     "L-K08-018"
    ],
    "grammar": [
     "G21.attr"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-U02-016": {
  "word": "outside",
  "cases": [
   {
    "expected": "wait outside",
    "scene": "Место ожидания вне здания",
    "meaning": "ждите снаружи",
    "wrong": "wait inside",
    "wrongMeaning": "ждите внутри",
    "extraDistractors": [
     "ждите здесь",
     "ждите позже"
    ],
    "lexical": [
     "L-K02-021"
    ],
    "grammar": [
     "G34.positive"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "I walk outside",
    "scene": "Прогулка вне помещения",
    "meaning": "я гуляю на улице",
    "wrong": "I walk inside",
    "wrongMeaning": "я хожу внутри помещения",
    "extraDistractors": [
     "ты гуляешь на улице",
     "я работаю на улице"
    ],
    "lexical": [
     "L-P06-001",
     "L-K09-011"
    ],
    "grammar": [
     "G22.base"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "leave the bag outside",
    "scene": "Место для сумки вне здания",
    "meaning": "оставьте сумку снаружи",
    "wrong": "leave the bag inside",
    "wrongMeaning": "оставьте сумку внутри",
    "extraDistractors": [
     "оставьте ключ снаружи",
     "возьмите сумку"
    ],
    "lexical": [
     "L-K09-021",
     "L-A02-007",
     "L-P04-002"
    ],
    "grammar": [
     "G34.positive",
     "G18.the"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-U02-017": {
  "word": "inside",
  "cases": [
   {
    "expected": "stay inside",
    "scene": "Нахождение внутри дома",
    "meaning": "оставайтесь внутри",
    "wrong": "stay outside",
    "wrongMeaning": "оставайтесь снаружи",
    "extraDistractors": [
     "оставайтесь здесь",
     "идите домой"
    ],
    "lexical": [
     "L-K09-018"
    ],
    "grammar": [
     "G34.positive"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "wait inside",
    "scene": "Вокзал: место ожидания внутри",
    "meaning": "ждите внутри",
    "wrong": "wait outside",
    "wrongMeaning": "ждите снаружи",
    "extraDistractors": [
     "ждите позже",
     "идите домой"
    ],
    "lexical": [
     "L-K02-021"
    ],
    "grammar": [
     "G34.positive"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "leave the key inside",
    "scene": "Помещение: место для ключа внутри",
    "meaning": "оставьте ключ внутри",
    "wrong": "leave the key outside",
    "wrongMeaning": "оставьте ключ снаружи",
    "extraDistractors": [
     "оставьте сумку внутри",
     "возьмите ключ"
    ],
    "lexical": [
     "L-K09-021",
     "L-A02-007",
     "L-P04-004"
    ],
    "grammar": [
     "G34.positive",
     "G18.the"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-K06-004": {
  "word": "morning",
  "cases": [
   {
    "expected": "in the morning",
    "scene": "Распорядок до полудня",
    "meaning": "утром",
    "wrong": "in the evening",
    "wrongMeaning": "вечером",
    "extraDistractors": [
     "днём",
     "ночью"
    ],
    "lexical": [
     "L-C03-005",
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this morning",
    "scene": "Сегодняшний завтрак",
    "meaning": "сегодня утром",
    "wrong": "this afternoon",
    "wrongMeaning": "сегодня днём",
    "extraDistractors": [
     "сегодня вечером",
     "прошлой ночью"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "every morning",
    "scene": "Ежедневный утренний распорядок",
    "meaning": "каждое утро",
    "wrong": "every night",
    "wrongMeaning": "каждую ночь",
    "extraDistractors": [
     "каждый вечер",
     "каждый день после полудня"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-K06-005": {
  "word": "afternoon",
  "cases": [
   {
    "expected": "in the afternoon",
    "scene": "Распорядок после полудня",
    "meaning": "днём после полудня",
    "wrong": "in the morning",
    "wrongMeaning": "утром",
    "extraDistractors": [
     "вечером",
     "ночью"
    ],
    "lexical": [
     "L-C03-005",
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this afternoon",
    "scene": "После сегодняшнего обеда",
    "meaning": "сегодня днём после полудня",
    "wrong": "this evening",
    "wrongMeaning": "сегодня вечером",
    "extraDistractors": [
     "сегодня утром",
     "прошлой ночью"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "every afternoon",
    "scene": "Регулярная встреча в 15:00",
    "meaning": "каждый день после полудня",
    "wrong": "every morning",
    "wrongMeaning": "каждое утро",
    "extraDistractors": [
     "каждый вечер",
     "каждую ночь"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-K06-006": {
  "word": "evening",
  "cases": [
   {
    "expected": "in the evening",
    "scene": "После рабочего дня",
    "meaning": "вечером",
    "wrong": "in the morning",
    "wrongMeaning": "утром",
    "extraDistractors": [
     "днём",
     "ночью"
    ],
    "lexical": [
     "L-C03-005",
     "L-A02-007"
    ],
    "grammar": [
     "G18.the"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this evening",
    "scene": "Сегодняшний ужин",
    "meaning": "сегодня вечером",
    "wrong": "this afternoon",
    "wrongMeaning": "сегодня днём",
    "extraDistractors": [
     "сегодня утром",
     "прошлой ночью"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "every evening",
    "scene": "Регулярная встреча в 19:00",
    "meaning": "каждый вечер",
    "wrong": "every morning",
    "wrongMeaning": "каждое утро",
    "extraDistractors": [
     "каждую ночь",
     "каждый день после полудня"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-K06-008": {
  "word": "week",
  "cases": [
   {
    "expected": "one week",
    "scene": "Единица длительности: семь дней",
    "meaning": "ровно одна неделя",
    "wrong": "one day",
    "wrongMeaning": "один день",
    "extraDistractors": [
     "один месяц",
     "один год"
    ],
    "lexical": [
     "L-P10-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this week",
    "scene": "Календарь с понедельника по воскресенье",
    "meaning": "эта неделя",
    "wrong": "this month",
    "wrongMeaning": "этот месяц",
    "extraDistractors": [
     "следующая неделя",
     "прошлая неделя"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "next week",
    "scene": "Следующий период недельного расписания",
    "meaning": "следующая неделя",
    "wrong": "next year",
    "wrongMeaning": "следующий год",
    "extraDistractors": [
     "эта неделя",
     "прошлая неделя"
    ],
    "lexical": [
     "L-Z01-005"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-K06-009": {
  "word": "month",
  "cases": [
   {
    "expected": "one month",
    "scene": "Единица длительности: одна двенадцатая года",
    "meaning": "ровно один месяц",
    "wrong": "one year",
    "wrongMeaning": "один год",
    "extraDistractors": [
     "одна неделя",
     "один день"
    ],
    "lexical": [
     "L-P10-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this month",
    "scene": "Календарь: от первого числа до следующего первого",
    "meaning": "этот месяц",
    "wrong": "this week",
    "wrongMeaning": "эта неделя",
    "extraDistractors": [
     "следующий месяц",
     "прошлый месяц"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "every month",
    "scene": "Регулярный платёж за аренду",
    "meaning": "каждый месяц",
    "wrong": "every day",
    "wrongMeaning": "каждый день",
    "extraDistractors": [
     "каждую неделю",
     "каждый год"
    ],
    "lexical": [
     "L-K11-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-K06-010": {
  "word": "year",
  "cases": [
   {
    "expected": "one year",
    "scene": "Длительность: двенадцать месяцев",
    "meaning": "ровно один год",
    "wrong": "one month",
    "wrongMeaning": "один месяц",
    "extraDistractors": [
     "одна неделя",
     "один день"
    ],
    "lexical": [
     "L-P10-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "this year",
    "scene": "Календарь от января до декабря",
    "meaning": "этот год",
    "wrong": "this month",
    "wrongMeaning": "этот месяц",
    "extraDistractors": [
     "следующий год",
     "прошлый год"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "next year",
    "scene": "План обучения на следующий год",
    "meaning": "следующий год",
    "wrong": "next week",
    "wrongMeaning": "следующая неделя",
    "extraDistractors": [
     "этот год",
     "прошлый год"
    ],
    "lexical": [
     "L-Z01-005"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-K06-011": {
  "word": "minute",
  "cases": [
   {
    "expected": "one minute",
    "scene": "Единица длительности: шестьдесят секунд",
    "meaning": "ровно одна минута",
    "wrong": "one hour",
    "wrongMeaning": "один час",
    "extraDistractors": [
     "одна секунда",
     "один день"
    ],
    "lexical": [
     "L-P10-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "a minute",
    "scene": "Короткое ожидание",
    "meaning": "одна минута",
    "wrong": "a day",
    "wrongMeaning": "один день",
    "extraDistractors": [
     "один час",
     "одна неделя"
    ],
    "lexical": [
     "L-A02-005"
    ],
    "grammar": [
     "G07.a"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "for a minute",
    "scene": "Таймер длительности",
    "meaning": "в течение одной минуты",
    "wrong": "for an hour",
    "wrongMeaning": "в течение часа",
    "extraDistractors": [
     "в течение дня",
     "в течение недели"
    ],
    "lexical": [
     "L-B01-001",
     "L-A02-005"
    ],
    "grammar": [
     "G07.a"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-A04-011": {
  "word": "hour",
  "cases": [
   {
    "expected": "an hour",
    "scene": "Ожидание длится 60 минут",
    "meaning": "один час",
    "wrong": "a minute",
    "wrongMeaning": "одна минута",
    "extraDistractors": [
     "один день",
     "одна неделя"
    ],
    "lexical": [
     "L-A02-006"
    ],
    "grammar": [
     "G07.an"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "one hour",
    "scene": "Длительность полёта: ровно 60 минут",
    "meaning": "ровно один час",
    "wrong": "one day",
    "wrongMeaning": "один день",
    "extraDistractors": [
     "одна минута",
     "одна неделя"
    ],
    "lexical": [
     "L-P10-002"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "for an hour",
    "scene": "Период работы по расписанию",
    "meaning": "в течение часа",
    "wrong": "for a day",
    "wrongMeaning": "в течение дня",
    "extraDistractors": [
     "в течение минуты",
     "в течение недели"
    ],
    "lexical": [
     "L-B01-001",
     "L-A02-006"
    ],
    "grammar": [
     "G07.an"
    ],
    "accepted": [],
    "alternatives": []
   }
  ]
 },
 "L-K11-008": {
  "word": "weekend",
  "cases": [
   {
    "expected": "this weekend",
    "scene": "Календарь: текущие суббота и воскресенье",
    "meaning": "эти выходные",
    "wrong": "this week",
    "wrongMeaning": "эта неделя",
    "extraDistractors": [
     "следующие выходные",
     "прошлые выходные"
    ],
    "lexical": [
     "L-A02-001"
    ],
    "grammar": [
     "G06.this"
    ],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "next weekend",
    "scene": "План после следующей рабочей недели",
    "meaning": "следующие выходные",
    "wrong": "next month",
    "wrongMeaning": "следующий месяц",
    "extraDistractors": [
     "прошлые выходные",
     "эта неделя"
    ],
    "lexical": [
     "L-Z01-005"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   },
   {
    "expected": "last weekend",
    "scene": "Два выходных дня предыдущей недели",
    "meaning": "прошлые выходные",
    "wrong": "last night",
    "wrongMeaning": "прошлая ночь",
    "extraDistractors": [
     "следующие выходные",
     "эти выходные"
    ],
    "lexical": [
     "L-Z01-004"
    ],
    "grammar": [],
    "accepted": [],
    "alternatives": []
   }
  ]
 }
};
const fixedLexicalReviews={

 "L-K01-010": {
  "word": "welcome",
  "meaning": "Добро пожаловать",
  "distractors": [
   "До свидания",
   "Спасибо за помощь",
   "Извините за опоздание"
  ],
  "settings": [
   "Гость впервые входит в гостиницу",
   "Новый участник приходит на встречу клуба",
   "Новый ученик входит в класс"
  ],
  "cues": [
   "Встреть прибывшего гостя коротким приветствием: добро пожаловать.",
   "Поприветствуй нового участника клуба словом «добро пожаловать».",
   "Скажи новому ученику «добро пожаловать» одной репликой."
  ],
  "alternatives": [],
  "wrong": [
   "Goodbye",
   "Thank you",
   "Sorry"
  ]
 }
,
 "L-D02-001": {
  "word": "entrance",
  "meaning": "Вход внутрь",
  "distractors": [
   "Выход наружу",
   "Только для сотрудников",
   "Место ожидания"
  ],
  "settings": [
   "Вокзал: табличка над дверью",
   "Музей: надпись у фасада",
   "Парк: табличка у ворот"
  ]
 },
 "L-D02-002": {
  "word": "no entry",
  "meaning": "Проход запрещён",
  "distractors": [
   "Проход разрешён",
   "Закрывается вечером",
   "Только выход"
  ],
  "settings": [
   "Служебное помещение: надпись на двери",
   "Двор: табличка на ограждении",
   "Вокзал: надпись у технического прохода"
  ]
 },
 "L-D02-003": {
  "word": "one way",
  "meaning": "Движение только в одном направлении",
  "distractors": [
   "Двустороннее движение",
   "Пешеходная зона",
   "Стоянка запрещена"
  ],
  "settings": [
   "Центр города: дорожная табличка",
   "Городская улица: дорожная надпись",
   "Перекрёсток: знак перед поворотом"
  ]
 },
 "L-D02-004": {
  "word": "out of service",
  "meaning": "Устройство не работает",
  "distractors": [
   "Устройство готово к работе",
   "Требуется оплата",
   "Требуется билет"
  ],
  "settings": [
   "Здание: табличка лифта",
   "Вокзал: надпись билетного автомата",
   "Торговый центр: объявление у эскалатора"
  ]
 },
 "L-D02-005": {
  "word": "information",
  "meaning": "Справочная информация",
  "distractors": [
   "Касса",
   "Камера хранения",
   "Выход"
  ],
  "settings": [
   "Вокзал: надпись у стойки",
   "Музей: указатель в фойе",
   "Торговый центр: табличка на схеме"
  ]
 },
 "L-D02-006": {
  "word": "toilets",
  "meaning": "Туалеты",
  "distractors": [
   "Гардероб",
   "Кассы",
   "Выходы"
  ],
  "settings": [
   "Аэропорт: указатель",
   "Кафе: табличка в коридоре",
   "Вокзал: подпись на схеме"
  ]
 },
 "L-M02-001": {
  "word": "Ask a pharmacist",
  "meaning": "Обратитесь с вопросом к фармацевту",
  "distractors": [
   "Прочитайте этикетку",
   "Сохраните упаковку",
   "Проверьте срок годности"
  ],
  "settings": [
   "Учебная аптека: вымышленная памятка",
   "Учебный макет: информационный вкладыш",
   "Учебная карточка у прилавка"
  ]
 },
 "L-M02-002": {
  "word": "Read the label",
  "meaning": "Прочитайте этикетку",
  "distractors": [
   "Спросите фармацевта",
   "Проверьте дату покупки",
   "Сохраните чек"
  ],
  "settings": [
   "Учебный макет коробки",
   "Вымышленная упаковка на карточке",
   "Учебный вкладыш"
  ]
 },
 "L-M02-003": {
  "word": "Keep out of reach of children",
  "meaning": "Хранить так, чтобы дети не могли достать",
  "distractors": [
   "Хранить этикетку",
   "Спросить фармацевта",
   "Прочитать название"
  ],
  "settings": [
   "Учебный макет: условная упаковка",
   "Вымышленное предупреждение",
   "Учебный плакат: надпись"
  ]
 },
 "L-E05-001": {
  "word": "dose",
  "meaning": "Количество средства на один приём",
  "distractors": [
   "Название средства",
   "Срок годности",
   "Производитель"
  ],
  "settings": [
   "Вымышленная упаковка: заголовок поля",
   "Учебный вкладыш: заголовок",
   "Информационная карточка: надпись"
  ]
 },
 "L-E05-002": {
  "word": "side effects",
  "meaning": "Побочные эффекты",
  "distractors": [
   "Название производителя",
   "Срок годности",
   "Условия покупки"
  ],
  "settings": [
   "Вымышленная упаковка: раздел текста",
   "Учебный вкладыш: заголовок",
   "Условная памятка"
  ]
 },
 "L-E05-003": {
  "word": "prescription",
  "meaning": "Рецепт на лекарство",
  "distractors": [
   "Кассовый чек",
   "Информационная этикетка",
   "Дата изготовления"
  ],
  "settings": [
   "Вымышленный аптечный документ",
   "Условный информационный экран",
   "Учебная карточка документов"
  ]
 },
 "L-E05-004": {
  "word": "expiry date",
  "meaning": "Срок годности",
  "distractors": [
   "Дата покупки",
   "Номер партии",
   "Название производителя"
  ],
  "settings": [
   "Учебный макет: низ коробки",
   "Условная этикетка",
   "Учебный образец маркировки"
  ]
 },
 "L-E05-005": {
  "word": "before meals",
  "meaning": "Перед едой",
  "distractors": [
   "После еды",
   "Во время еды",
   "Только для наружного применения"
  ],
  "settings": [
   "Учебный макет этикетки",
   "Вымышленный вкладыш",
   "Учебный образец текста"
  ]
 },
 "L-E05-006": {
  "word": "after meals",
  "meaning": "После еды",
  "distractors": [
   "Перед едой",
   "Во время еды",
   "Только для наружного применения"
  ],
  "settings": [
   "Учебный образец этикетки",
   "Вымышленная карточка",
   "Учебный вкладыш"
  ]
 },
 "L-E05-007": {
  "word": "once a day",
  "meaning": "Один раз в день",
  "distractors": [
   "Два раза в день",
   "Один раз в неделю",
   "Каждый час"
  ],
  "settings": [
   "Условный образец маркировки",
   "Учебный вкладыш",
   "Вымышленная этикетка"
  ]
 },
 "L-E05-008": {
  "word": "twice a day",
  "meaning": "Два раза в день",
  "distractors": [
   "Один раз в день",
   "Два раза в неделю",
   "Каждый час"
  ],
  "settings": [
   "Учебный образец маркировки",
   "Условный вкладыш",
   "Вымышленная карточка"
  ]
 },
 "L-E05-009": {
  "word": "for external use only",
  "meaning": "Только для наружного применения",
  "distractors": [
   "Перед едой",
   "После еды",
   "Только по рецепту"
  ],
  "settings": [
   "Учебная коробка",
   "Вымышленный образец предупреждения",
   "Условная информационная карточка"
  ]
 },
 "L-A05-001": {
  "word": "check-in",
  "meaning": "Регистрация пассажиров на рейс",
  "distractors": [
   "Получение багажа",
   "Паспортный контроль",
   "Выход на посадку"
  ],
  "settings": [
   "Аэропорт: указатель в терминале",
   "Аэропорт: заголовок экрана",
   "Аэропорт: табличка над стойками"
  ]
 },
 "L-A05-002": {
  "word": "baggage claim",
  "meaning": "Получение багажа после прилёта",
  "distractors": [
   "Регистрация на рейс",
   "Паспортный контроль",
   "Зал вылета"
  ],
  "settings": [
   "Аэропорт: надпись в зале",
   "Аэропорт: указатель в коридоре",
   "Аэропорт: табличка на схеме"
  ]
 },
 "L-A05-003": {
  "word": "arrivals",
  "meaning": "Зона прибывающих рейсов",
  "distractors": [
   "Зона вылета",
   "Контроль безопасности",
   "Касса"
  ],
  "settings": [
   "Аэропорт: указатель в терминале",
   "Аэропорт: заголовок табло",
   "Аэропорт: надпись над дверью"
  ]
 },
 "L-A05-004": {
  "word": "departures",
  "meaning": "Зона отправляющихся рейсов",
  "distractors": [
   "Зона прилёта",
   "Выдача багажа",
   "Паспортный контроль"
  ],
  "settings": [
   "Аэропорт: указатель в терминале",
   "Аэропорт: заголовок табло",
   "Аэропорт: надпись над дверью"
  ]
 },
 "L-A05-005": {
  "word": "security",
  "meaning": "Контроль безопасности и досмотр",
  "distractors": [
   "Паспортный контроль",
   "Регистрация на рейс",
   "Выдача багажа"
  ],
  "settings": [
   "Аэропорт: указатель в проходе",
   "Аэропорт: надпись на схеме",
   "Аэропорт: табличка перед зоной обслуживания"
  ]
 },
 "L-A05-006": {
  "word": "passport control",
  "meaning": "Проверка паспортов",
  "distractors": [
   "Досмотр ручной клади",
   "Регистрация на рейс",
   "Выдача багажа"
  ],
  "settings": [
   "Аэропорт: указатель",
   "Аэропорт: надпись над стойкой",
   "Аэропорт: табличка в коридоре"
  ]
 },
 "L-A05-007": {
  "word": "delayed",
  "meaning": "Рейс задержан",
  "distractors": [
   "Рейс отменён",
   "Рейс прибыл",
   "Посадка завершена"
  ],
  "settings": [
   "Аэропорт: статус рейса на табло",
   "Аэропорт: уведомление о вылете",
   "Аэропорт: статус на экране"
  ]
 },
 "L-A05-008": {
  "word": "boarding",
  "meaning": "Идёт посадка пассажиров",
  "distractors": [
   "Рейс отменён",
   "Выдаётся багаж",
   "Регистрация ещё не началась"
  ],
  "settings": [
   "Аэропорт: статус у выхода",
   "Аэропорт: объявление о рейсе",
   "Аэропорт: статус на табло"
  ]
 },
 "L-T01-014": {
  "word": "To the airport, please",
  "meaning": "Вежливо назвать аэропорт пунктом назначения",
  "distractors": [
   "Назвать вокзал пунктом назначения",
   "Попросить остановиться здесь",
   "Уточнить стоимость поездки"
  ],
  "settings": [
   "Такси у гостиницы",
   "Такси у дома",
   "Такси у кафе"
  ],
  "cues": [
   "Нужно доехать до аэропорта на вылет. Вежливо сообщи водителю место назначения.",
   "Водитель у дома спрашивает, куда ехать. Тебе в аэропорт; ответь кратко и вежливо.",
   "У кафе садишься в машину. Назови аэропорт местом назначения и добавь вежливость."
  ],
  "alternatives": [
   "Could you take me to the airport?",
   "The airport, please"
  ],
  "wrong": [
   "To the station, please"
  ]
 },
 "L-T01-015": {
  "word": "Stop here, please",
  "meaning": "Вежливо попросить остановиться именно здесь",
  "distractors": [
   "Попросить ехать дальше",
   "Попросить остановиться позже",
   "Назвать аэропорт местом назначения"
  ],
  "settings": [
   "Такси у подъезда",
   "Такси на улице",
   "Такси у парка"
  ],
  "cues": [
   "Машина у нужного подъезда. Вежливо попроси остановиться здесь.",
   "Увидел друга на тротуаре. Вежливо попроси водителя остановиться прямо в этом месте.",
   "У ворот парка нужно выйти. Вежливо попроси остановиться здесь, не дальше."
  ],
  "alternatives": [
   "Please stop here",
   "Could you stop here, please?"
  ],
  "wrong": [
   "Keep going, please"
  ]
 },
 "L-T01-016": {
  "word": "by card",
  "meaning": "Оплата банковской картой",
  "distractors": [
   "Оплата наличными",
   "Просьба о скидке",
   "Просьба о чеке"
  ],
  "settings": [
   "Такси: вопрос об оплате",
   "Вокзал: касса",
   "Прокат: расчёт"
  ],
  "cues": [
   "Водитель спрашивает способ оплаты. Ответь, что платишь картой.",
   "Кассир вокзала спрашивает способ оплаты. Ответь коротко: банковской картой.",
   "При расчёте за прокат назови способ оплаты картой, не наличными."
  ],
  "alternatives": [
   "With a card",
   "I'll pay by card"
  ],
  "wrong": [
   "in cash"
  ]
 },
 "L-T01-017": {
  "word": "in cash",
  "meaning": "Оплата наличными",
  "distractors": [
   "Оплата картой",
   "Оплата переводом",
   "Просьба о скидке"
  ],
  "settings": [
   "Такси: вопрос об оплате",
   "Киоск: расчёт",
   "Музей: касса"
  ],
  "cues": [
   "Водитель спрашивает способ оплаты. Ответь, что платишь банкнотами.",
   "В киоске назови способ оплаты монетами и банкнотами.",
   "У кассы музея назови способ оплаты наличными, не картой."
  ],
  "alternatives": [
   "Cash",
   "I'll pay in cash"
  ],
  "wrong": [
   "by card"
  ]
 },
 "L-T01-018": {
  "word": "How much is it?",
  "meaning": "Спросить стоимость",
  "distractors": [
   "Спросить время",
   "Спросить количество людей",
   "Спросить адрес"
  ],
  "settings": [
   "Такси: разговор",
   "Магазин: разговор",
   "Прокат: разговор"
  ],
  "cues": [
   "На экране такси нет цены. Спроси, сколько это стоит.",
   "Предмет на прилавке без ценника. Спроси стоимость.",
   "В прокате не указана цена услуги. Спроси, сколько это стоит."
  ],
  "alternatives": [
   "How much does it cost?",
   "What's the price?"
  ],
  "wrong": [
   "What time is it?"
  ]
 },
 "L-H01-017": {
  "word": "I have a reservation",
  "meaning": "Сообщить, что бронирование уже есть",
  "distractors": [
   "Попросить оформить новое бронирование",
   "Сообщить об отмене",
   "Спросить цену"
  ],
  "settings": [
   "Гостиница: стойка",
   "Другая гостиница: стойка",
   "Ресторан: встреча"
  ],
  "cues": [
   "Бронь номера уже оформлена на тебя. Сообщи, что она у тебя есть.",
   "Показываешь подтверждение другой гостинице. Сообщи, что бронь есть.",
   "В ресторане заранее заказал стол. Сообщи, что у тебя есть бронь."
  ],
  "alternatives": [
   "I've got a reservation",
   "I have a booking"
  ],
  "wrong": [
   "I need a reservation"
  ]
 },
 "L-H01-020": {
  "word": "What time is check-out?",
  "meaning": "Спросить время выезда из гостиницы",
  "distractors": [
   "Спросить время заселения",
   "Спросить стоимость номера",
   "Спросить номер комнаты"
  ],
  "settings": [
   "Гостиница: разговор перед выездом",
   "Гостиница: разговор при заезде",
   "Гостиница: уточнение условий"
  ],
  "cues": [
   "Завтра уезжаешь. Спроси, во сколько выезд.",
   "При заселении уточни, в какое время нужно сдать номер.",
   "В другом отеле не указан срок выезда. Спроси точное время выезда."
  ],
  "alternatives": [
   "When is check-out?",
   "What time do I need to check out?"
  ],
  "wrong": [
   "What time is check-in?"
  ]
 },
 "L-M01-016": {
  "word": "I have a headache",
  "meaning": "Сообщить о головной боли у себя",
  "distractors": [
   "Сообщить о боли в горле",
   "Сообщить о боли в спине",
   "Сообщить о хорошем самочувствии"
  ],
  "settings": [
   "Учебная аптека: вымышленный герой",
   "Учебная сцена: разговор",
   "Учебная карточка: ответ"
  ],
  "cues": [
   "У вымышленного героя болит голова. Сообщи об этом от его лица.",
   "В учебной сцене у персонажа головная боль. Сообщи об этом от первого лица.",
   "На ролевой карточке героя боль в голове. Назови симптом полным сообщением о себе."
  ],
  "alternatives": [
   "My head hurts",
   "I've got a headache"
  ],
  "wrong": [
   "I have a sore throat"
  ]
 },
 "L-M01-017": {
  "word": "I have a sore throat",
  "meaning": "Сообщить о боли в горле у себя",
  "distractors": [
   "Сообщить о головной боли",
   "Сообщить о боли в спине",
   "Сообщить о хорошем самочувствии"
  ],
  "settings": [
   "Учебная аптека: вымышленный герой",
   "Учебный диалог",
   "Учебная карточка: ответ"
  ],
  "cues": [
   "У вымышленного героя болит горло. Сообщи об этом от его лица.",
   "В учебном диалоге персонаж жалуется на боль в горле. Передай его сообщение о себе.",
   "На ролевой карточке указано больное горло. Сообщи об этом от первого лица."
  ],
  "alternatives": [
   "My throat hurts",
   "I've got a sore throat"
  ],
  "wrong": [
   "I have a headache"
  ]
 },
 "L-E10-001": {
  "word": "Could you say that again?",
  "meaning": "Вежливо попросить повторить сказанное",
  "distractors": [
   "Попросить записать сказанное",
   "Попросить объяснить смысл",
   "Подтвердить услышанное"
  ],
  "settings": [
   "Гостиница: уточнение реплики",
   "Вокзал: разговор",
   "Ресторан: разговор"
  ],
  "cues": [
   "Не расслышал время выезда. Вежливо попроси сказать это снова.",
   "Не расслышал номер платформы. Вежливо попроси повторить сказанное.",
   "Пропустил часть реплики официанта. Вежливо попроси произнести её ещё раз."
  ],
  "alternatives": [
   "Could you repeat that?",
   "Can you say that again?"
  ],
  "wrong": [
   "Could you write it down?"
  ]
 },
 "L-E10-002": {
  "word": "What do you mean?",
  "meaning": "Спросить, что собеседник имеет в виду",
  "distractors": [
   "Спросить, что собеседник услышал",
   "Попросить говорить медленнее",
   "Попросить записать"
  ],
  "settings": [
   "Разговор с собеседником",
   "Разговор с водителем",
   "Разговор с администратором"
  ],
  "cues": [
   "Выражение собеседника непонятно по смыслу. Спроси, что он имеет в виду.",
   "Водитель дал неясное пояснение. Спроси, что он имеет в виду.",
   "Администратор объяснил непонятное условие. Спроси о смысле его слов."
  ],
  "alternatives": [
   "What does that mean?",
   "Could you explain what you mean?"
  ],
  "wrong": [
   "What did you hear?"
  ]
 },
 "L-E10-003": {
  "word": "Could you write it down?",
  "meaning": "Вежливо попросить записать сказанное",
  "distractors": [
   "Попросить произнести повторно",
   "Попросить говорить громче",
   "Подтвердить номер"
  ],
  "settings": [
   "Разговор о номере",
   "Разговор о названии улицы",
   "Гостиница: разговор о сети"
  ],
  "cues": [
   "Не можешь запомнить длинный номер. Вежливо попроси собеседника записать его.",
   "Не разобрал на слух название улицы. Вежливо попроси записать его.",
   "В гостинице сообщили сложное имя сети. Вежливо попроси написать его."
  ],
  "alternatives": [
   "Could you write that down?",
   "Can you write it down?"
  ],
  "wrong": [
   "Could you say that again?"
  ]
 },
 "L-E10-004": {
  "word": "I'm not sure",
  "meaning": "Сообщить о собственной неуверенности",
  "distractors": [
   "Сообщить об уверенности",
   "Сказать, что собеседник ошибается",
   "Сказать, что всё понятно"
  ],
  "settings": [
   "Гостиница: разговор",
   "Маршрут: разговор",
   "Расписание: разговор"
  ],
  "cues": [
   "Не уверен, что правильно понял номер комнаты. Сообщи о своей неуверенности.",
   "Не уверен, что понял маршрут. Скажи, что не уверен.",
   "Не уверен в ответе о времени. Сообщи о своей неуверенности."
  ],
  "alternatives": [
   "I am not sure",
   "I'm uncertain"
  ],
  "wrong": [
   "I'm sure"
  ]
 },
 "L-E10-005": {
  "word": "Is that right?",
  "meaning": "Уточнить, верно ли сказанное",
  "distractors": [
   "Утвердить, что сказанное верно",
   "Спросить направление направо",
   "Попросить записать"
  ],
  "settings": [
   "Разговор об адресе",
   "Разговор о времени",
   "Разговор о заказе"
  ],
  "cues": [
   "Повторил адрес. Спроси, верно ли это.",
   "Назвал услышанное время. Уточни, правильно ли это.",
   "Повторил номер заказа. Спроси, верно ли это."
  ],
  "alternatives": [
   "Is that correct?",
   "Is it right?"
  ],
  "wrong": [
   "That's right"
  ]
 },
 "L-A08-007": {
  "word": "Here you are",
  "meaning": "Вежливо сопроводить передачу предмета",
  "distractors": [
   "Попросить передать предмет",
   "Поблагодарить за полученный предмет",
   "Попрощаться"
  ],
  "settings": [
   "Касса: передача предмета",
   "Разговор с другом",
   "Гостиница: передача предмета"
  ],
  "cues": [
   "Передаёшь покупателю чек. Скажи вежливую фразу при передаче.",
   "Отдаёшь другу ручку. Сопроводи передачу вежливой фразой.",
   "Вручаешь гостю ключ. Скажи короткую вежливую фразу при передаче."
  ],
  "alternatives": [
   "Here you go",
   "There you are"
  ],
  "wrong": [
   "Give it to me, please"
  ]
 },
 "L-A08-008": {
  "word": "I don't understand",
  "meaning": "Сообщить, что не понимаешь",
  "distractors": [
   "Сообщить, что понимаешь",
   "Сказать, что не согласен",
   "Попросить оплатить"
  ],
  "settings": [
   "Такси: разговор",
   "Гостиница: разговор",
   "Магазин: разговор"
  ],
  "cues": [
   "Не понял вопрос водителя. Скажи, что не понимаешь.",
   "Не понял реплику администратора. Сообщи об этом.",
   "Не понял объяснение продавца. Скажи, что не понимаешь."
  ],
  "alternatives": [
   "I do not understand",
   "I don't get it"
  ],
  "wrong": [
   "I understand"
  ]
 },
 "L-A08-009": {
  "word": "Please repeat",
  "meaning": "Вежливо попросить повторить",
  "distractors": [
   "Попросить записать",
   "Попросить говорить медленнее",
   "Поблагодарить"
  ],
  "settings": [
   "Гостиница: разговор",
   "Магазин: разговор",
   "Знакомство: разговор"
  ],
  "cues": [
   "Пропустил номер комнаты. Попроси повторить, добавив вежливость.",
   "Не расслышал цену. Вежливо попроси повторить.",
   "Не расслышал имя. Попроси повторить, добавив вежливость."
  ],
  "alternatives": [
   "Repeat, please",
   "Could you repeat that?"
  ],
  "wrong": [
   "Please write it down"
  ]
 },
 "L-A08-010": {
  "word": "More slowly, please",
  "meaning": "Вежливо попросить говорить медленнее",
  "distractors": [
   "Попросить говорить быстрее",
   "Попросить говорить громче",
   "Попросить записать"
  ],
  "settings": [
   "Гостиница: разговор",
   "Такси: разговор",
   "Магазин: разговор"
  ],
  "cues": [
   "В гостинице собеседник говорит слишком быстро. Вежливо попроси медленнее.",
   "Водитель говорит слишком быстро. Коротко попроси говорить медленнее.",
   "Продавец говорит слишком быстро. Вежливо попроси медленнее."
  ],
  "alternatives": [
   "Slowly, please",
   "Could you speak more slowly, please?"
  ],
  "wrong": [
   "Faster, please"
  ]
 },
 "L-A08-011": {
  "word": "Nice to meet you",
  "meaning": "Выразить радость от первого знакомства",
  "distractors": [
   "Попрощаться",
   "Извиниться за опоздание",
   "Попросить представиться"
  ],
  "settings": [
   "Знакомство с соседом",
   "Работа: знакомство",
   "Встреча с другом друга"
  ],
  "cues": [
   "Впервые знакомишься с соседом. Скажи, что приятно познакомиться.",
   "Впервые встречаешь коллегу. Скажи вежливую фразу знакомства.",
   "Друг знакомит тебя с новым человеком. Скажи, что приятно познакомиться."
  ],
  "alternatives": [
   "Pleased to meet you",
   "It's nice to meet you"
  ],
  "wrong": [
   "Goodbye"
  ]
 },
 "L-R02-009": {
  "word": "The bill, please",
  "meaning": "Вежливо попросить счёт",
  "distractors": [
   "Попросить меню",
   "Попросить дополнительное блюдо",
   "Попросить сдачу"
  ],
  "settings": [
   "Кафе: после обеда",
   "Кафе: после завтрака",
   "Ресторан: после ужина"
  ],
  "cues": [
   "Закончил обед. Коротко и вежливо попроси счёт.",
   "Закончил завтрак. Попроси счёт, добавив вежливость.",
   "Закончил ужин. Коротко и вежливо попроси счёт."
  ],
  "alternatives": [
   "Can I have the bill?",
   "The check, please"
  ],
  "wrong": [
   "The menu, please"
  ]
 },
 "L-R02-010": {
  "word": "Can I have some water?",
  "meaning": "Вежливо попросить немного воды",
  "distractors": [
   "Попросить немного молока",
   "Предложить воду собеседнику",
   "Спросить цену воды"
  ],
  "settings": [
   "После прогулки: разговор",
   "Кафе: разговор",
   "Поезд: разговор"
  ],
  "cues": [
   "После прогулки вежливо попроси немного воды.",
   "В кафе попроси немного воды в форме вежливого вопроса.",
   "В поезде вежливо попроси немного воды."
  ],
  "alternatives": [
   "Could I have some water?",
   "Can I get some water?"
  ],
  "wrong": [
   "Can I have some milk?"
  ]
 },
 "L-R02-011": {
  "word": "For here or to go?",
  "meaning": "Уточнить, будут есть здесь или возьмут с собой",
  "distractors": [
   "Уточнить способ оплаты",
   "Уточнить количество порций",
   "Уточнить время закрытия"
  ],
  "settings": [
   "Кафе: разговор у стойки",
   "Касса: разговор",
   "Кофейня: разговор"
  ],
  "cues": [
   "Ты работник кафе. Спроси клиента, будет ли он есть здесь или возьмёт с собой.",
   "Ты кассир. Кратко уточни: заказ здесь или с собой?",
   "Ты бариста. Спроси, будут ли пить кофе здесь или возьмут его с собой."
  ],
  "alternatives": [
   "Eat in or take away?",
   "Is that for here or to go?"
  ],
  "wrong": [
   "Cash or card?"
  ]
 },
 "L-R02-012": {
  "word": "To go, please",
  "meaning": "Вежливо выбрать заказ с собой",
  "distractors": [
   "Выбрать заказ для еды здесь",
   "Отказаться от заказа",
   "Попросить счёт"
  ],
  "settings": [
   "Кофейня: разговор",
   "Кафе: разговор",
   "Киоск: разговор"
  ],
  "cues": [
   "Берёшь кофе с собой. Ответь кратко и вежливо.",
   "Берёшь бутерброд с собой. Сообщи об этом кассиру.",
   "Берёшь чай с собой. Кратко и вежливо сообщи формат заказа."
  ],
  "alternatives": [
   "Takeaway, please",
   "To take away, please"
  ],
  "wrong": [
   "For here, please"
  ]
 },
 "L-R02-013": {
  "word": "No, thanks",
  "meaning": "Вежливо отказаться от предложения",
  "distractors": [
   "Вежливо принять предложение",
   "Попросить повторить предложение",
   "Попросить счёт"
  ],
  "settings": [
   "Кафе: предложение",
   "Магазин: предложение",
   "Услуга: предложение"
  ],
  "cues": [
   "Предложили десерт, но ты не хочешь. Вежливо откажись с благодарностью.",
   "Предложили пакет, он не нужен. Вежливо откажись с благодарностью.",
   "Предложили дополнительную услугу, она не нужна. Вежливо откажись с благодарностью."
  ],
  "alternatives": [
   "No, thank you"
  ],
  "wrong": [
   "Yes, please"
  ]
 },
 "L-U05-027": {
  "word": "Can I pay by card?",
  "meaning": "Спросить, можно ли оплатить картой",
  "distractors": [
   "Спросить, можно ли оплатить наличными",
   "Спросить стоимость",
   "Попросить чек"
  ],
  "settings": [
   "Кафе: расчёт",
   "Вокзал: расчёт",
   "Такси: расчёт"
  ],
  "cues": [
   "В кафе уточни, можно ли оплатить банковской картой.",
   "На вокзале спроси о возможности оплаты картой.",
   "В такси спроси, можно ли заплатить картой."
  ],
  "alternatives": [
   "Could I pay by card?",
   "Do you take cards?"
  ],
  "wrong": [
   "Can I pay in cash?"
  ]
 },
 "L-U05-028": {
  "word": "Can I have the bill?",
  "meaning": "Вежливо попросить счёт",
  "distractors": [
   "Попросить меню",
   "Попросить воды",
   "Попросить сдачу"
  ],
  "settings": [
   "Ресторан: после ужина",
   "Кафе: после обеда",
   "Кафе: после завтрака"
  ],
  "cues": [
   "После ужина попроси счёт вопросом.",
   "После обеда вежливо попроси счёт вопросом.",
   "После завтрака вежливо попроси счёт вопросом."
  ],
  "alternatives": [
   "Could I have the bill?",
   "Can I get the check?"
  ],
  "wrong": [
   "Can I have the menu?"
  ]
 },
 "L-U05-029": {
  "word": "Can you repeat that?",
  "meaning": "Попросить повторить сказанное",
  "distractors": [
   "Попросить записать сказанное",
   "Попросить говорить медленнее",
   "Подтвердить услышанное"
  ],
  "settings": [
   "Разговор об адресе",
   "Разговор о времени",
   "Разговор о номере"
  ],
  "cues": [
   "Не услышал адрес. Попроси повторить сказанное вопросом.",
   "Не услышал время. Попроси собеседника повторить вопросом.",
   "Не услышал номер. Спроси, может ли собеседник повторить."
  ],
  "alternatives": [
   "Could you repeat that?",
   "Can you say that again?"
  ],
  "wrong": [
   "Can you write that down?"
  ]
 },
 "L-U06-022": {
  "word": "I'd like a room",
  "meaning": "Вежливо сообщить, что хотел бы гостиничный номер",
  "distractors": [
   "Попросить ключ от уже имеющегося номера",
   "Сообщить об отмене бронирования",
   "Сообщить о выезде"
  ],
  "settings": [
   "Гостиница: стойка",
   "Гостиница: новый гость",
   "Гостиница: разговор"
  ],
  "cues": [
   "В гостинице нужен номер. Вежливо сообщи, что хотел бы номер.",
   "Пришёл в отель без брони и хочешь получить номер. Вырази желание вежливо.",
   "В другой гостинице хочешь снять комнату. Скажи, что хотел бы номер."
  ],
  "alternatives": [
   "I would like a room",
   "Could I have a room?"
  ],
  "wrong": [
   "I'd like a key"
  ]
 }
};
const verbReviews={
 "L-R01-005": {
  "word": "order",
  "wrong": "cook",
  "action": "оформляет заказ",
  "contrast": "готовит самостоятельно",
  "cases": [
   {
    "id": "L-R01-006",
    "form": "dish",
    "ru": "блюдо из меню",
    "article": "the"
   },
   {
    "id": "L-K05-016",
    "form": "soup",
    "ru": "суп в кафе",
    "article": "the"
   },
   {
    "id": "L-K05-018",
    "form": "sandwich",
    "ru": "сэндвич на вынос",
    "article": "the"
   }
  ]
 },
 "L-R01-016": {
  "word": "eat",
  "wrong": "buy",
  "action": "употребляет в пищу",
  "contrast": "покупает",
  "cases": [
   {
    "id": "L-K05-006",
    "form": "bread",
    "ru": "хлеб",
    "article": "the"
   },
   {
    "id": "L-K05-020",
    "form": "lunch",
    "ru": "обед",
    "article": "the"
   },
   {
    "id": "L-K05-018",
    "form": "sandwich",
    "ru": "сэндвич",
    "article": "the"
   }
  ]
 },
 "L-R01-017": {
  "word": "drink",
  "wrong": "buy",
  "action": "пьёт",
  "contrast": "покупает",
  "cases": [
   {
    "id": "L-K05-005",
    "form": "juice",
    "ru": "сок",
    "article": "the"
   },
   {
    "id": "L-K05-001",
    "form": "water",
    "ru": "воду после прогулки",
    "article": "the"
   },
   {
    "id": "L-R01-014",
    "form": "tea",
    "ru": "чай за завтраком",
    "article": "the"
   }
  ]
 },
 "L-R01-018": {
  "word": "choose",
  "wrong": "bring",
  "action": "выбирает из нескольких вариантов",
  "contrast": "приносит уже выбранное",
  "cases": [
   {
    "id": "L-R01-006",
    "form": "dish",
    "ru": "блюдо из меню",
    "article": "the"
   },
   {
    "id": "L-K05-013",
    "form": "fruit",
    "ru": "фрукт на прилавке",
    "article": "the"
   },
   {
    "id": "L-E03-005",
    "form": "dessert",
    "ru": "десерт из меню",
    "article": "the"
   }
  ]
 },
 "L-R01-019": {
  "word": "bring",
  "wrong": "order",
  "action": "приносит к получателю",
  "contrast": "заказывает, не доставляет",
  "cases": [
   {
    "id": "L-R01-006",
    "form": "dish",
    "ru": "блюдо к столу",
    "article": "the"
   },
   {
    "id": "L-K05-001",
    "form": "water",
    "ru": "воду к собеседнику",
    "article": "the"
   },
   {
    "id": "L-K04-013",
    "form": "towel",
    "ru": "полотенце гостю",
    "article": "the"
   }
  ]
 },
 "L-D01-006": {
  "word": "cross",
  "wrong": "walk along",
  "action": "переходит с одной стороны на другую",
  "contrast": "идёт вдоль",
  "cases": [
   {
    "id": "L-K07-007",
    "form": "street",
    "ru": "улицу",
    "article": "the"
   },
   {
    "id": "L-K07-009",
    "form": "bridge",
    "ru": "мост",
    "article": "the"
   },
   {
    "id": "L-K07-008",
    "form": "road",
    "ru": "дорогу",
    "article": "the"
   }
  ]
 },
 "L-D01-007": {
  "word": "follow",
  "wrong": "choose",
  "action": "следует уже указанному пути",
  "contrast": "выбирает путь",
  "cases": [
   {
    "id": "L-U03-041",
    "form": "route",
    "ru": "маршрут на карте",
    "article": "the"
   },
   {
    "id": "L-U03-041",
    "form": "route",
    "ru": "маршрут экскурсии",
    "article": "the"
   },
   {
    "id": "L-U03-041",
    "form": "route",
    "ru": "маршрут по указателям",
    "article": "the"
   }
  ]
 },
 "L-E01-001": {
  "word": "book",
  "wrong": "cancel",
  "action": "заранее бронирует",
  "contrast": "отменяет бронирование",
  "cases": [
   {
    "id": "L-K04-005",
    "form": "room",
    "ru": "номер в гостинице",
    "article": "the"
   },
   {
    "id": "L-P01-003",
    "form": "ticket",
    "ru": "билет на поезд",
    "article": "the"
   },
   {
    "id": "L-K04-008",
    "form": "table",
    "ru": "столик в ресторане",
    "article": "the"
   }
  ]
 },
 "L-E01-002": {
  "word": "change",
  "wrong": "confirm",
  "action": "заменяет прежние данные новыми",
  "contrast": "подтверждает прежние данные",
  "cases": [
   {
    "id": "L-P01-004",
    "form": "date",
    "ru": "дату брони",
    "article": "the"
   },
   {
    "id": "L-K01-002",
    "form": "address",
    "ru": "адрес доставки",
    "article": "the"
   },
   {
    "id": "L-K06-017",
    "form": "time",
    "ru": "время встречи",
    "article": "the"
   }
  ]
 },
 "L-E01-003": {
  "word": "clean",
  "wrong": "damage",
  "action": "удаляет грязь",
  "contrast": "повреждает поверхность",
  "cases": [
   {
    "id": "L-K04-008",
    "form": "table",
    "ru": "стол",
    "article": "the"
   },
   {
    "id": "L-K04-005",
    "form": "room",
    "ru": "гостиничный номер",
    "article": "the"
   },
   {
    "id": "L-K04-007",
    "form": "window",
    "ru": "окно",
    "article": "the"
   }
  ]
 },
 "L-E01-004": {
  "word": "fix",
  "wrong": "replace",
  "action": "устраняет поломку без замены",
  "contrast": "заменяет целиком",
  "cases": [
   {
    "id": "L-K04-006",
    "form": "door",
    "ru": "сломавшуюся дверь",
    "article": "the"
   },
   {
    "id": "L-K04-016",
    "form": "lift",
    "ru": "неисправный лифт",
    "article": "the"
   },
   {
    "id": "L-K04-007",
    "form": "window",
    "ru": "сломавшееся окно",
    "article": "the"
   }
  ]
 },
 "L-E01-005": {
  "word": "check",
  "wrong": "change",
  "action": "сверяет данные, не меняет",
  "contrast": "заменяет данные",
  "cases": [
   {
    "id": "L-A03-009",
    "form": "name",
    "ru": "имя на билете",
    "article": "the"
   },
   {
    "id": "L-K01-002",
    "form": "address",
    "ru": "адрес на экране",
    "article": "the"
   },
   {
    "id": "L-K06-017",
    "form": "time",
    "ru": "время бронирования",
    "article": "the"
   }
  ]
 },
 "L-E01-006": {
  "word": "confirm",
  "wrong": "change",
  "action": "подтверждает уже согласованное",
  "contrast": "изменяет",
  "cases": [
   {
    "id": "L-K06-017",
    "form": "time",
    "ru": "время для отеля",
    "article": "the"
   },
   {
    "id": "L-K01-002",
    "form": "address",
    "ru": "выбранный адрес",
    "article": "the"
   },
   {
    "id": "L-E01-016",
    "form": "booking",
    "ru": "оформленную бронь",
    "article": "the"
   }
  ]
 },
 "L-E01-007": {
  "word": "cancel",
  "wrong": "confirm",
  "action": "аннулирует ранее оформленное",
  "contrast": "подтверждает",
  "cases": [
   {
    "id": "L-E01-016",
    "form": "booking",
    "ru": "бронь",
    "article": "the"
   },
   {
    "id": "L-U03-025",
    "form": "meeting",
    "ru": "запланированную встречу",
    "article": "the"
   },
   {
    "id": "L-R01-004",
    "form": "order",
    "ru": "оформленный заказ",
    "article": "the"
   }
  ]
 },
 "L-E06-002": {
  "word": "feel",
  "wrong": "look",
  "action": "ощущает собственное состояние",
  "contrast": "выглядит так со стороны",
  "cases": [
   {
    "id": "L-M01-013",
    "form": "well",
    "ru": "хорошее самочувствие",
    "article": "bare"
   },
   {
    "id": "L-K08-021",
    "form": "tired",
    "ru": "усталость после прогулки",
    "article": "bare"
   },
   {
    "id": "L-M01-015",
    "form": "dizzy",
    "ru": "головокружение",
    "article": "bare"
   }
  ]
 },
 "L-P07-001": {
  "word": "need",
  "wrong": "have",
  "action": "нуждается: предмет необходим",
  "contrast": "уже имеет, необходимость не утверждает",
  "cases": [
   {
    "id": "L-P04-001",
    "form": "phone",
    "ru": "телефон для регистрации",
    "article": "the"
   },
   {
    "id": "L-P04-004",
    "form": "key",
    "ru": "ключ для открытия двери",
    "article": "the"
   },
   {
    "id": "L-K08-008",
    "form": "card",
    "ru": "карту для оплаты",
    "article": "the"
   }
  ]
 },
 "L-P07-002": {
  "word": "have",
  "wrong": "need",
  "action": "уже владеет предметом",
  "contrast": "нуждается в предмете, наличие не подтверждает",
  "cases": [
   {
    "id": "L-P04-004",
    "form": "key",
    "ru": "ключ в кармане",
    "article": "the"
   },
   {
    "id": "L-P04-003",
    "form": "passport",
    "ru": "паспорт в распоряжении",
    "article": "the"
   },
   {
    "id": "L-P04-002",
    "form": "bag",
    "ru": "собственную сумку",
    "article": "the"
   }
  ]
 },
 "L-P07-003": {
  "word": "want",
  "wrong": "need",
  "action": "желает предмет, не потому что необходим",
  "contrast": "нуждается в предмете",
  "cases": [
   {
    "id": "L-P04-002",
    "form": "bag",
    "ru": "сумку, не кошелёк",
    "article": "the"
   },
   {
    "id": "L-R01-014",
    "form": "tea",
    "ru": "чай по желанию",
    "article": "the"
   },
   {
    "id": "L-A04-006",
    "form": "window seat",
    "ru": "место у окна по желанию",
    "article": "the"
   }
  ]
 },
 "L-S01-018": {
  "word": "sell",
  "wrong": "buy",
  "action": "продаёт товар за деньги",
  "contrast": "покупает",
  "cases": [
   {
    "id": "L-K08-001",
    "form": "coat",
    "ru": "пальто",
    "article": "the"
   },
   {
    "id": "L-K08-002",
    "form": "jacket",
    "ru": "куртку",
    "article": "the"
   },
   {
    "id": "L-P04-002",
    "form": "bag",
    "ru": "сумку",
    "article": "the"
   }
  ]
 },
 "L-E07-002": {
  "word": "rent",
  "wrong": "buy",
  "action": "арендует за периодическую плату",
  "contrast": "покупает в собственность",
  "cases": [
   {
    "id": "L-K12-037",
    "form": "flat",
    "ru": "квартиру",
    "article": "the"
   },
   {
    "id": "L-T01-001",
    "form": "car",
    "ru": "машину",
    "article": "the"
   },
   {
    "id": "L-K04-005",
    "form": "room",
    "ru": "комнату на месяц",
    "article": "the"
   }
  ]
 },
 "L-E07-008": {
  "word": "repair",
  "wrong": "replace",
  "action": "ремонтирует сломанное",
  "contrast": "заменяет целиком",
  "cases": [
   {
    "id": "L-K04-006",
    "form": "door",
    "ru": "дверь",
    "article": "the"
   },
   {
    "id": "L-K04-016",
    "form": "lift",
    "ru": "лифт",
    "article": "the"
   },
   {
    "id": "L-K13-011",
    "form": "washing machine",
    "ru": "стиральную машину",
    "article": "the"
   }
  ]
 },
 "L-E07-010": {
  "word": "pack",
  "wrong": "unpack",
  "action": "укладывает вещи для перевозки",
  "contrast": "распаковывает",
  "cases": [
   {
    "id": "L-P05-001",
    "form": "suitcase",
    "ru": "чемодан перед поездкой",
    "article": "the"
   },
   {
    "id": "L-Z02-001",
    "form": "box",
    "ru": "коробку при переезде",
    "article": "the"
   },
   {
    "id": "L-P04-002",
    "form": "bag",
    "ru": "сумку с вещами",
    "article": "the"
   }
  ]
 },
 "L-E08-001": {
  "word": "love",
  "wrong": "hate",
  "action": "испытывает сильную любовь",
  "contrast": "ненавидит",
  "cases": [
   {
    "id": "L-U03-001",
    "form": "music",
    "ru": "музыку",
    "article": "bare"
   },
   {
    "id": "L-K03-011",
    "form": "family",
    "ru": "свою семью",
    "article": "the"
   },
   {
    "id": "L-P01-002",
    "form": "city",
    "ru": "город",
    "article": "the"
   }
  ]
 },
 "L-E08-002": {
  "word": "enjoy",
  "wrong": "dislike",
  "action": "получает удовольствие",
  "contrast": "испытывает неприязнь",
  "cases": [
   {
    "id": "L-K05-020",
    "form": "lunch",
    "ru": "обед",
    "article": "the"
   },
   {
    "id": "L-U03-015",
    "form": "film",
    "ru": "фильм",
    "article": "the"
   },
   {
    "id": "L-U03-013",
    "form": "football",
    "ru": "футбол",
    "article": "bare"
   }
  ]
 },
 "L-E08-003": {
  "word": "invite",
  "wrong": "meet",
  "action": "приглашает прийти",
  "contrast": "встречает без приглашения",
  "cases": [
   {
    "id": "L-K01-004",
    "form": "friend",
    "ru": "друга на ужин",
    "article": "the"
   },
   {
    "id": "L-K01-005",
    "form": "neighbour",
    "ru": "соседа в гости",
    "article": "the"
   },
   {
    "id": "L-K01-007",
    "form": "teacher",
    "ru": "преподавателя на праздник",
    "article": "the"
   }
  ]
 },
 "L-E08-005": {
  "word": "explain",
  "wrong": "read",
  "action": "разъясняет смысл",
  "contrast": "читает, не объясняя",
  "cases": [
   {
    "id": "L-U03-041",
    "form": "route",
    "ru": "маршрут",
    "article": "the"
   },
   {
    "id": "L-U03-040",
    "form": "plan",
    "ru": "план",
    "article": "the"
   },
   {
    "id": "L-E07-005",
    "form": "contract",
    "ru": "договор",
    "article": "the"
   }
  ]
 },
 "L-E08-006": {
  "word": "remember",
  "wrong": "forget",
  "action": "помнит",
  "contrast": "забывает",
  "cases": [
   {
    "id": "L-K01-002",
    "form": "address",
    "ru": "адрес",
    "article": "the"
   },
   {
    "id": "L-P01-004",
    "form": "date",
    "ru": "дату встречи",
    "article": "the"
   },
   {
    "id": "L-H01-005",
    "form": "room number",
    "ru": "номер комнаты",
    "article": "the"
   }
  ]
 },
 "L-E08-007": {
  "word": "forget",
  "wrong": "remember",
  "action": "забывает",
  "contrast": "помнит",
  "cases": [
   {
    "id": "L-K06-017",
    "form": "time",
    "ru": "время",
    "article": "the"
   },
   {
    "id": "L-A03-009",
    "form": "name",
    "ru": "имя",
    "article": "the"
   },
   {
    "id": "L-K01-002",
    "form": "address",
    "ru": "адрес",
    "article": "the"
   }
  ]
 },
 "L-E09-019": {
  "word": "send",
  "wrong": "receive",
  "action": "отправляет",
  "contrast": "получает",
  "cases": [
   {
    "id": "L-U03-006",
    "form": "message",
    "ru": "сообщение другу",
    "article": "the"
   },
   {
    "id": "L-K01-002",
    "form": "address",
    "ru": "адрес получателю",
    "article": "the"
   },
   {
    "id": "L-U03-023",
    "form": "form",
    "ru": "заполненный бланк",
    "article": "the"
   }
  ]
 },
 "L-E09-020": {
  "word": "receive",
  "wrong": "send",
  "action": "получает",
  "contrast": "отправляет",
  "cases": [
   {
    "id": "L-U03-006",
    "form": "message",
    "ru": "сообщение от друга",
    "article": "the"
   },
   {
    "id": "L-U03-023",
    "form": "form",
    "ru": "заполненный бланк",
    "article": "the"
   },
   {
    "id": "L-K13-002",
    "form": "invitation",
    "ru": "приглашение",
    "article": "the"
   }
  ]
 },
 "L-B01-013": {
  "word": "solve",
  "wrong": "describe",
  "action": "находит решение проблемы",
  "contrast": "только описывает проблему",
  "cases": [
   {
    "id": "L-E01-009",
    "form": "problem",
    "ru": "проблему бронирования",
    "article": "the"
   },
   {
    "id": "L-E01-009",
    "form": "problem",
    "ru": "проблему маршрута",
    "article": "the"
   },
   {
    "id": "L-E01-009",
    "form": "problem",
    "ru": "проблему оплаты",
    "article": "the"
   }
  ]
 },
 "L-B01-014": {
  "word": "suggest",
  "wrong": "reject",
  "action": "предлагает вариант",
  "contrast": "отклоняет вариант",
  "cases": [
   {
    "id": "L-U03-041",
    "form": "route",
    "ru": "альтернативный маршрут",
    "article": "the"
   },
   {
    "id": "L-K06-017",
    "form": "time",
    "ru": "другое время",
    "article": "the"
   },
   {
    "id": "L-E03-007",
    "form": "option",
    "ru": "иной вариант",
    "article": "the"
   }
  ]
 },
 "L-B01-016": {
  "word": "consider",
  "wrong": "reject",
  "action": "рассматривает возможность, не отвергая",
  "contrast": "отклоняет",
  "cases": [
   {
    "id": "L-K12-037",
    "form": "flat",
    "ru": "вариант квартиры",
    "article": "the"
   },
   {
    "id": "L-K09-002",
    "form": "job",
    "ru": "предложение о работе",
    "article": "the"
   },
   {
    "id": "L-U03-040",
    "form": "plan",
    "ru": "иной план",
    "article": "the"
   }
  ]
 },
 "L-K01-008": {
  "word": "meet",
  "wrong": "call",
  "action": "встречается лично",
  "contrast": "звонит по телефону",
  "cases": [
   {
    "id": "L-K01-004",
    "form": "friend",
    "ru": "друга у вокзала",
    "article": "the"
   },
   {
    "id": "L-K01-007",
    "form": "teacher",
    "ru": "преподавателя",
    "article": "the"
   },
   {
    "id": "L-K01-005",
    "form": "neighbour",
    "ru": "нового соседа",
    "article": "the"
   }
  ]
 },
 "L-K01-009": {
  "word": "spell",
  "wrong": "say",
  "action": "произносит по отдельным буквам",
  "contrast": "произносит целиком",
  "cases": [
   {
    "id": "L-A03-009",
    "form": "name",
    "ru": "имя по буквам",
    "article": "the"
   },
   {
    "id": "L-K01-002",
    "form": "address",
    "ru": "адрес по буквам",
    "article": "the"
   },
   {
    "id": "L-U03-020",
    "form": "word",
    "ru": "слово по буквам",
    "article": "the"
   }
  ]
 },
 "L-K02-007": {
  "word": "make",
  "wrong": "buy",
  "action": "изготавливает сам",
  "contrast": "покупает готовое",
  "cases": [
   {
    "id": "L-K05-018",
    "form": "sandwich",
    "ru": "сэндвич",
    "article": "the"
   },
   {
    "id": "L-Z02-001",
    "form": "box",
    "ru": "коробку",
    "article": "the"
   },
   {
    "id": "L-K04-008",
    "form": "table",
    "ru": "стол",
    "article": "the"
   }
  ]
 },
 "L-K02-008": {
  "word": "know",
  "wrong": "check",
  "action": "знает сведения",
  "contrast": "только проверяет сведения",
  "cases": [
   {
    "id": "L-K01-003",
    "form": "phone number",
    "ru": "номер телефона",
    "article": "the"
   },
   {
    "id": "L-K01-002",
    "form": "address",
    "ru": "адрес гостиницы",
    "article": "the"
   },
   {
    "id": "L-A03-009",
    "form": "name",
    "ru": "имя друга",
    "article": "the"
   }
  ]
 },
 "L-K02-010": {
  "word": "like",
  "wrong": "dislike",
  "action": "испытывает симпатию",
  "contrast": "не любит",
  "cases": [
   {
    "id": "L-R01-014",
    "form": "tea",
    "ru": "чай",
    "article": "bare"
   },
   {
    "id": "L-U03-001",
    "form": "music",
    "ru": "музыку",
    "article": "bare"
   },
   {
    "id": "L-P01-002",
    "form": "city",
    "ru": "город",
    "article": "the"
   }
  ]
 },
 "L-K02-011": {
  "word": "see",
  "wrong": "hear",
  "action": "видит глазами",
  "contrast": "слышит",
  "cases": [
   {
    "id": "L-T01-001",
    "form": "car",
    "ru": "машину за окном",
    "article": "the"
   },
   {
    "id": "L-K01-004",
    "form": "friend",
    "ru": "друга вдали",
    "article": "the"
   },
   {
    "id": "L-K09-004",
    "form": "driver",
    "ru": "водителя",
    "article": "the"
   }
  ]
 },
 "L-K02-017": {
  "word": "ask",
  "wrong": "answer",
  "action": "задаёт вопрос",
  "contrast": "отвечает",
  "cases": [
   {
    "id": "L-U03-005",
    "form": "question",
    "ru": "вопрос продавцу",
    "article": "the"
   },
   {
    "id": "L-U03-005",
    "form": "question",
    "ru": "вопрос о направлении",
    "article": "the"
   },
   {
    "id": "L-U03-005",
    "form": "question",
    "ru": "вопрос об имени",
    "article": "the"
   }
  ]
 },
 "L-K02-018": {
  "word": "answer",
  "wrong": "ask",
  "action": "отвечает на вопрос",
  "contrast": "задаёт вопрос",
  "cases": [
   {
    "id": "L-U03-005",
    "form": "question",
    "ru": "вопрос продавца",
    "article": "the"
   },
   {
    "id": "L-U03-005",
    "form": "question",
    "ru": "вопрос друга",
    "article": "the"
   },
   {
    "id": "L-U03-005",
    "form": "question",
    "ru": "вопрос преподавателя",
    "article": "the"
   }
  ]
 },
 "L-K02-019": {
  "word": "understand",
  "wrong": "repeat",
  "action": "понимает смысл",
  "contrast": "повторяет, не обязательно понимая",
  "cases": [
   {
    "id": "L-U03-020",
    "form": "word",
    "ru": "слово",
    "article": "the"
   },
   {
    "id": "L-U03-041",
    "form": "route",
    "ru": "маршрут",
    "article": "the"
   },
   {
    "id": "L-U03-005",
    "form": "question",
    "ru": "вопрос",
    "article": "the"
   }
  ]
 },
 "L-K02-022": {
  "word": "start",
  "wrong": "finish",
  "action": "начинает",
  "contrast": "завершает",
  "cases": [
   {
    "id": "L-U03-024",
    "form": "class",
    "ru": "занятие",
    "article": "the"
   },
   {
    "id": "L-U03-016",
    "form": "homework",
    "ru": "домашнее задание",
    "article": "the"
   },
   {
    "id": "L-K05-020",
    "form": "lunch",
    "ru": "обед",
    "article": "the"
   }
  ]
 },
 "L-K02-023": {
  "word": "finish",
  "wrong": "start",
  "action": "завершает",
  "contrast": "начинает",
  "cases": [
   {
    "id": "L-U03-024",
    "form": "class",
    "ru": "занятие",
    "article": "the"
   },
   {
    "id": "L-U03-016",
    "form": "homework",
    "ru": "домашнее задание",
    "article": "the"
   },
   {
    "id": "L-K05-020",
    "form": "lunch",
    "ru": "обед",
    "article": "the"
   }
  ]
 },
 "L-K02-024": {
  "word": "open",
  "wrong": "close",
  "action": "открывает",
  "contrast": "закрывает",
  "cases": [
   {
    "id": "L-K04-006",
    "form": "door",
    "ru": "дверь",
    "article": "the"
   },
   {
    "id": "L-K04-007",
    "form": "window",
    "ru": "окно",
    "article": "the"
   },
   {
    "id": "L-Z02-001",
    "form": "box",
    "ru": "коробку",
    "article": "the"
   }
  ]
 },
 "L-K02-025": {
  "word": "close",
  "wrong": "open",
  "action": "закрывает",
  "contrast": "открывает",
  "cases": [
   {
    "id": "L-K04-006",
    "form": "door",
    "ru": "дверь",
    "article": "the"
   },
   {
    "id": "L-K04-007",
    "form": "window",
    "ru": "окно",
    "article": "the"
   },
   {
    "id": "L-P05-001",
    "form": "suitcase",
    "ru": "чемодан",
    "article": "the"
   }
  ]
 },
 "L-K02-027": {
  "word": "lose",
  "wrong": "find",
  "action": "теряет",
  "contrast": "находит",
  "cases": [
   {
    "id": "L-P04-004",
    "form": "key",
    "ru": "ключ",
    "article": "the"
   },
   {
    "id": "L-P01-003",
    "form": "ticket",
    "ru": "билет",
    "article": "the"
   },
   {
    "id": "L-P05-002",
    "form": "wallet",
    "ru": "кошелёк",
    "article": "the"
   }
  ]
 },
 "L-K02-028": {
  "word": "buy",
  "wrong": "sell",
  "action": "покупает",
  "contrast": "продаёт",
  "cases": [
   {
    "id": "L-P01-003",
    "form": "ticket",
    "ru": "билет",
    "article": "the"
   },
   {
    "id": "L-K05-006",
    "form": "bread",
    "ru": "хлеб",
    "article": "the"
   },
   {
    "id": "L-K08-001",
    "form": "coat",
    "ru": "пальто",
    "article": "the"
   }
  ]
 },
 "L-K02-030": {
  "word": "use",
  "wrong": "buy",
  "action": "использует по назначению",
  "contrast": "покупает",
  "cases": [
   {
    "id": "L-P04-001",
    "form": "phone",
    "ru": "телефон",
    "article": "the"
   },
   {
    "id": "L-T01-004",
    "form": "map",
    "ru": "карту города",
    "article": "the"
   },
   {
    "id": "L-P04-004",
    "form": "key",
    "ru": "ключ",
    "article": "the"
   }
  ]
 },
 "L-K09-007": {
  "word": "learn",
  "wrong": "teach",
  "action": "осваивает как учащийся",
  "contrast": "преподаёт",
  "cases": [
   {
    "id": "L-U03-002",
    "form": "English",
    "ru": "английский язык",
    "article": "bare"
   },
   {
    "id": "L-U03-003",
    "form": "Russian",
    "ru": "русский язык",
    "article": "bare"
   },
   {
    "id": "L-U03-020",
    "form": "word",
    "ru": "новое слово",
    "article": "the"
   }
  ]
 },
 "L-K09-008": {
  "word": "read",
  "wrong": "write",
  "action": "читает",
  "contrast": "пишет",
  "cases": [
   {
    "id": "L-P04-005",
    "form": "book",
    "ru": "книгу",
    "article": "the"
   },
   {
    "id": "L-U03-006",
    "form": "message",
    "ru": "сообщение",
    "article": "the"
   },
   {
    "id": "L-U03-020",
    "form": "word",
    "ru": "слово",
    "article": "the"
   }
  ]
 },
 "L-K09-009": {
  "word": "write",
  "wrong": "read",
  "action": "пишет",
  "contrast": "читает",
  "cases": [
   {
    "id": "L-U03-006",
    "form": "message",
    "ru": "сообщение",
    "article": "the"
   },
   {
    "id": "L-A03-009",
    "form": "name",
    "ru": "имя",
    "article": "the"
   },
   {
    "id": "L-U03-020",
    "form": "word",
    "ru": "слово",
    "article": "the"
   }
  ]
 },
 "L-K09-014": {
  "word": "cook",
  "wrong": "buy",
  "action": "готовит еду",
  "contrast": "покупает готовую еду",
  "cases": [
   {
    "id": "L-K05-019",
    "form": "breakfast",
    "ru": "завтрак",
    "article": "the"
   },
   {
    "id": "L-K05-020",
    "form": "lunch",
    "ru": "обед",
    "article": "the"
   },
   {
    "id": "L-K05-021",
    "form": "dinner",
    "ru": "ужин",
    "article": "the"
   }
  ]
 },
 "L-K09-017": {
  "word": "visit",
  "wrong": "avoid",
  "action": "посещает",
  "contrast": "избегает посещения",
  "cases": [
   {
    "id": "L-K07-017",
    "form": "museum",
    "ru": "музей",
    "article": "the"
   },
   {
    "id": "L-K01-004",
    "form": "friend",
    "ru": "друга",
    "article": "the"
   },
   {
    "id": "L-P01-002",
    "form": "city",
    "ru": "город",
    "article": "the"
   }
  ]
 },
 "L-K09-021": {
  "word": "leave",
  "wrong": "enter",
  "action": "покидает",
  "contrast": "входит в",
  "cases": [
   {
    "id": "L-K09-003",
    "form": "office",
    "ru": "офис",
    "article": "the"
   },
   {
    "id": "L-P01-002",
    "form": "city",
    "ru": "город",
    "article": "the"
   },
   {
    "id": "L-K07-014",
    "form": "hotel",
    "ru": "гостиницу",
    "article": "the"
   }
  ]
 },
 "L-K12-018": {
  "word": "wear",
  "wrong": "buy",
  "action": "носит на себе",
  "contrast": "покупает",
  "cases": [
   {
    "id": "L-K08-002",
    "form": "jacket",
    "ru": "куртку",
    "article": "the"
   },
   {
    "id": "L-K04-004",
    "form": "glasses",
    "ru": "очки",
    "article": "bare"
   },
   {
    "id": "L-P05-004",
    "form": "shirt",
    "ru": "рубашку",
    "article": "the"
   }
  ]
 },
 "L-K13-008": {
  "word": "wrap",
  "wrong": "open",
  "action": "заворачивает для подарка",
  "contrast": "открывает упаковку",
  "cases": [
   {
    "id": "L-K13-007",
    "form": "present",
    "ru": "подарок",
    "article": "the"
   },
   {
    "id": "L-Z02-001",
    "form": "box",
    "ru": "коробку",
    "article": "the"
   },
   {
    "id": "L-K13-007",
    "form": "present",
    "ru": "подарок к празднику",
    "article": "the"
   }
  ]
 },
 "L-K13-009": {
  "word": "tidy",
  "wrong": "dirty",
  "action": "приводит в порядок",
  "contrast": "пачкает",
  "cases": [
   {
    "id": "L-K04-008",
    "form": "table",
    "ru": "стол",
    "article": "the"
   },
   {
    "id": "L-K04-005",
    "form": "room",
    "ru": "комнату",
    "article": "the"
   },
   {
    "id": "L-U03-008",
    "form": "desk",
    "ru": "рабочий стол",
    "article": "the"
   }
  ]
 },
 "L-Z01-006": {
  "word": "get",
  "wrong": "lose",
  "action": "получает",
  "contrast": "теряет",
  "cases": [
   {
    "id": "L-P01-003",
    "form": "ticket",
    "ru": "билет",
    "article": "the"
   },
   {
    "id": "L-U03-006",
    "form": "message",
    "ru": "сообщение",
    "article": "the"
   },
   {
    "id": "L-P04-004",
    "form": "key",
    "ru": "новый ключ",
    "article": "the"
   }
  ]
 },
 "L-Z01-007": {
  "word": "take",
  "wrong": "miss",
  "action": "выбирает этот транспорт и едет на нём",
  "contrast": "опаздывает и пропускает транспорт",
  "cases": [
   {
    "id": "L-K07-002",
    "form": "bus",
    "ru": "автобус",
    "article": "the"
   },
   {
    "id": "L-K07-004",
    "form": "taxi",
    "ru": "такси",
    "article": "the"
   },
   {
    "id": "L-K07-003",
    "form": "train",
    "ru": "поезд",
    "article": "the"
   }
  ]
 },
 "L-U01-004": {
  "word": "show",
  "wrong": "hide",
  "action": "показывает",
  "contrast": "прячет",
  "cases": [
   {
    "id": "L-T01-004",
    "form": "map",
    "ru": "карту города",
    "article": "the"
   },
   {
    "id": "L-P01-003",
    "form": "ticket",
    "ru": "билет",
    "article": "the"
   },
   {
    "id": "L-K12-040",
    "form": "picture",
    "ru": "фотографию",
    "article": "the"
   }
  ]
 },
 "L-U01-006": {
  "word": "plan",
  "wrong": "cancel",
  "action": "планирует",
  "contrast": "отменяет",
  "cases": [
   {
    "id": "L-T01-002",
    "form": "ride",
    "ru": "поездку",
    "article": "the"
   },
   {
    "id": "L-C03-027",
    "form": "day",
    "ru": "день",
    "article": "the"
   },
   {
    "id": "L-U03-025",
    "form": "meeting",
    "ru": "встречу",
    "article": "the"
   }
  ]
 },
 "L-U01-007": {
  "word": "enter",
  "wrong": "leave",
  "action": "входит",
  "contrast": "выходит",
  "cases": [
   {
    "id": "L-K07-014",
    "form": "hotel",
    "ru": "гостиницу",
    "article": "the"
   },
   {
    "id": "L-K04-005",
    "form": "room",
    "ru": "комнату",
    "article": "the"
   },
   {
    "id": "L-K07-017",
    "form": "museum",
    "ru": "музей",
    "article": "the"
   }
  ]
 },
 "L-U01-008": {
  "word": "repeat",
  "wrong": "change",
  "action": "повторяет без изменения",
  "contrast": "изменяет",
  "cases": [
   {
    "id": "L-U03-020",
    "form": "word",
    "ru": "слово",
    "article": "the"
   },
   {
    "id": "L-U03-005",
    "form": "question",
    "ru": "вопрос",
    "article": "the"
   },
   {
    "id": "L-K01-003",
    "form": "phone number",
    "ru": "номер телефона",
    "article": "the"
   }
  ]
 },
 "L-U01-014": {
  "word": "keep",
  "wrong": "return",
  "action": "сохраняет у себя",
  "contrast": "возвращает",
  "cases": [
   {
    "id": "L-P04-004",
    "form": "key",
    "ru": "ключ",
    "article": "the"
   },
   {
    "id": "L-P01-003",
    "form": "ticket",
    "ru": "билет",
    "article": "the"
   },
   {
    "id": "L-K08-009",
    "form": "receipt",
    "ru": "чек",
    "article": "the"
   }
  ]
 },
 "L-U01-017": {
  "word": "describe",
  "wrong": "choose",
  "action": "описывает",
  "contrast": "выбирает",
  "cases": [
   {
    "id": "L-K04-005",
    "form": "room",
    "ru": "комнату",
    "article": "the"
   },
   {
    "id": "L-K03-012",
    "form": "person",
    "ru": "человека",
    "article": "the"
   },
   {
    "id": "L-U03-041",
    "form": "route",
    "ru": "маршрут",
    "article": "the"
   }
  ]
 },
 "L-U01-018": {
  "word": "raise",
  "wrong": "lower",
  "action": "поднимает",
  "contrast": "опускает",
  "cases": [
   {
    "id": "L-K12-007",
    "form": "hand",
    "ru": "руку",
    "article": "the"
   },
   {
    "id": "L-P04-002",
    "form": "bag",
    "ru": "сумку",
    "article": "the"
   },
   {
    "id": "L-Z02-001",
    "form": "box",
    "ru": "коробку",
    "article": "the"
   }
  ]
 },
 "L-U01-019": {
  "word": "offer",
  "wrong": "take",
  "action": "предлагает",
  "contrast": "берёт себе, не предлагает",
  "cases": [
   {
    "id": "L-R01-014",
    "form": "tea",
    "ru": "чай гостю",
    "article": "the"
   },
   {
    "id": "L-K04-005",
    "form": "room",
    "ru": "другую комнату",
    "article": "the"
   },
   {
    "id": "L-E03-005",
    "form": "dessert",
    "ru": "десерт",
    "article": "the"
   }
  ]
 },
 "L-U01-025": {
  "word": "hold",
  "wrong": "drop",
  "action": "держит в руке",
  "contrast": "роняет",
  "cases": [
   {
    "id": "L-P04-004",
    "form": "key",
    "ru": "ключ",
    "article": "the"
   },
   {
    "id": "L-K05-024",
    "form": "cup",
    "ru": "чашку",
    "article": "the"
   },
   {
    "id": "L-P04-002",
    "form": "bag",
    "ru": "сумку",
    "article": "the"
   }
  ]
 },
 "L-U01-026": {
  "word": "build",
  "wrong": "destroy",
  "action": "строит",
  "contrast": "разрушает",
  "cases": [
   {
    "id": "L-K12-038",
    "form": "house",
    "ru": "дом",
    "article": "the"
   },
   {
    "id": "L-K07-009",
    "form": "bridge",
    "ru": "мост",
    "article": "the"
   },
   {
    "id": "L-K13-014",
    "form": "shelf",
    "ru": "полку",
    "article": "the"
   }
  ]
 },
 "L-U01-027": {
  "word": "provide",
  "wrong": "withhold",
  "action": "предоставляет",
  "contrast": "не предоставляет",
  "cases": [
   {
    "id": "L-K04-013",
    "form": "towel",
    "ru": "полотенце гостю",
    "article": "the"
   },
   {
    "id": "L-E01-013",
    "form": "service",
    "ru": "услугу",
    "article": "the"
   },
   {
    "id": "L-H01-007",
    "form": "Wi-Fi",
    "ru": "доступ к беспроводной сети",
    "article": "bare"
   }
  ]
 }
};
const adjectiveContrasts={"dirty":"есть грязь","clean":"нет грязи","quiet":"почти нет шума","occupied":"место занято","expensive":"цена высокая","empty":"ничего внутри нет","full":"заполнено до предела","tasteless":"вкус отсутствует","salty":"солёный вкус","stale":"продукт залежался","well":"чувствует себя хорошо","ill":"нездоров","steady":"головокружения нет","working":"исправно работает","unavailable":"нельзя получить или заказать","meaty":"содержит мясо","mild":"вкус не острый","non-allergic":"аллергии нет","not allergic":"аллергии нет","right":"правильно","wrong":"неправильно","blue":"синий цвет","red":"красный цвет","black":"чёрный цвет","white":"белый цвет","brown":"коричневый цвет","grey":"серый цвет","short":"малая длина","long":"большая длина","cheap":"цена низкая","big":"большой размер","small":"малый размер","noisy":"много шума","free":"нет дел, есть время","old":"давно используется","new":"недавно приобретено","bad":"отрицательное качество","good":"положительное качество","unprepared":"не подготовился","rested":"отдохнул","satisfied":"жажды нет","uncomfortable":"неудобно","comfortable":"удобно","dangerous":"есть опасность","safe":"нет угрозы","usual":"обычное","unusual":"необычное","impossible":"невыполнимо","possible":"осуществимо","unimportant":"не имеет важности","optional":"не обязательно","useless":"не приносит пользы","careless":"невнимателен","calm":"не тревожится","bored":"испытывает скуку","interested":"проявляет интерес","interesting":"вызывает интерес","hot":"высокая температура","cold":"низкая температура","difficult":"требует усилий","light":"малый вес","low":"низкий уровень","high":"высокий уровень","dry":"не намокло","ugly":"некрасивый вид","unfriendly":"недружелюбен","unkind":"недобр","boring":"вызывает скуку","ordinary":"обычное","invalid":"не действует","foreign":"из другого места","private":"не для общего доступа","unsure":"не уверен","closed":"закрыто","open":"открыто","busy":"занят делами","late":"поздно","early":"рано"};
const adjectiveReviews={
 "L-H01-010": {
  "word": "clean",
  "wrong": "dirty",
  "alternatives": [],
  "scenes": [
   "гостиница: простыня после уборки, пятен нет",
   "кухня: тарелка вымыта, остатков еды нет",
   "гостиница: стекло окна без грязи"
  ],
  "person": false,
  "sense": "Проверяется отсутствие грязи, не действие уборки."
 },
 "L-H01-011": {
  "word": "dirty",
  "wrong": "clean",
  "alternatives": [],
  "scenes": [
   "гостиница: на ковре грязные следы",
   "кафе: стакан не вымыт",
   "прогулка: обувь испачкана грязью"
  ],
  "person": false
 },
 "L-H01-012": {
  "word": "noisy",
  "wrong": "quiet",
  "alternatives": [
   "loud"
  ],
  "scenes": [
   "гостиница: в комнате громко играет музыка",
   "город: на улице непрерывный гул машин",
   "кафе: посетители очень громко разговаривают"
  ],
  "person": false
 },
 "L-H01-013": {
  "word": "free",
  "wrong": "occupied",
  "alternatives": [
   "available",
   "unoccupied"
  ],
  "scenes": [
   "гостиница: столик никем не занят, цена не обсуждается",
   "автобус: место никем не занято, цена не обсуждается",
   "гостиница: комната не занята, цена не обсуждается"
  ],
  "person": false,
  "sense": "Проверяется занятость конкретного места, не его цена."
 },
 "L-H01-014": {
  "word": "free",
  "wrong": "expensive",
  "alternatives": [
   "free of charge"
  ],
  "scenes": [
   "гостиница: интернет без оплаты, занятость не обсуждается",
   "музей: вход стоит ноль, занятость не обсуждается",
   "кафе: вода без оплаты, занятость не обсуждается"
  ],
  "person": false,
  "sense": "Проверяется отсутствие платы, не занятость места."
 },
 "L-H01-015": {
  "word": "full",
  "wrong": "empty",
  "alternatives": [],
  "scenes": [
   "кафе: стакан заполнен до краёв",
   "автобус: больше пассажиров не помещается",
   "переезд: в сумке не осталось места"
  ],
  "person": false
 },
 "L-H01-016": {
  "word": "empty",
  "wrong": "full",
  "alternatives": [],
  "scenes": [
   "гостиница: на полке нет вещей",
   "кафе: в стакане нет жидкости",
   "город: в зале нет посетителей"
  ],
  "person": false
 },
 "L-R01-020": {
  "word": "delicious",
  "wrong": "tasteless",
  "alternatives": [
   "tasty"
  ],
  "scenes": [
   "кафе: вкус блюда превосходный",
   "кафе: вкус пирога очень понравился",
   "ресторан: вкус супа хочется похвалить"
  ],
  "person": false
 },
 "L-R01-021": {
  "word": "sweet",
  "wrong": "salty",
  "alternatives": [],
  "scenes": [
   "кафе: чай с сахаром",
   "магазин: конфета имеет сахарный вкус",
   "ресторан: десерт сахарный на вкус"
  ],
  "person": false
 },
 "L-R01-022": {
  "word": "fresh",
  "wrong": "stale",
  "alternatives": [],
  "scenes": [
   "кафе: хлеб испечён сегодня",
   "рынок: один огурец только что сорвали",
   "кафе: сок приготовлен только что"
  ],
  "person": false
 },
 "L-M01-012": {
  "word": "ill",
  "wrong": "well",
  "alternatives": [
   "sick",
   "unwell"
  ],
  "scenes": [
   "учебная аптека: говорящий нездоров",
   "учебная карточка: собеседник заболел",
   "учебная карточка: Макс нездоров"
  ],
  "person": true
 },
 "L-M01-013": {
  "word": "well",
  "wrong": "ill",
  "alternatives": [
   "healthy"
  ],
  "scenes": [
   "учебная аптека: говорящий чувствует себя хорошо",
   "учебная карточка: собеседник сообщает о хорошем самочувствии",
   "учебная карточка: Макс здоров, чувствует себя хорошо"
  ],
  "person": true,
  "sense": "Проверяется самочувствие человека, не качество выполнения действия."
 },
 "L-M01-014": {
  "word": "sick",
  "wrong": "well",
  "alternatives": [
   "ill",
   "unwell"
  ],
  "scenes": [
   "учебная аптека: говорящий нездоров",
   "встреча: собеседник не пришёл из-за болезни",
   "учебная карточка: Макс нездоров"
  ],
  "person": true
 },
 "L-M01-015": {
  "word": "dizzy",
  "wrong": "steady",
  "alternatives": [],
  "scenes": [
   "учебная аптека: говорящему кажется, что всё вокруг кружится",
   "учебная карточка: собеседник жалуется на головокружение",
   "учебная карточка: Макс ощущает вращение пространства"
  ],
  "person": true
 },
 "L-E01-018": {
  "word": "broken",
  "wrong": "working",
  "alternatives": [
   "damaged"
  ],
  "scenes": [
   "гостиница: чайник сломался и не работает",
   "гостиница: ключ-карта физически повреждена",
   "гостиница: замок сломан"
  ],
  "person": false
 },
 "L-E01-019": {
  "word": "available",
  "wrong": "unavailable",
  "alternatives": [],
  "scenes": [
   "гостиница: комнату можно забронировать на завтра",
   "услуга: у мастера есть свободное время для заказа",
   "покупки: товар можно заказать со склада"
  ],
  "person": false
 },
 "L-E03-008": {
  "word": "vegetarian",
  "wrong": "meaty",
  "alternatives": [],
  "scenes": [
   "учебное меню: блюдо без мяса и рыбы, содержит молоко",
   "ресторан: блюдо без мяса и рыбы, содержит сыр",
   "учебное меню: блюдо без мяса и рыбы, содержит яйца"
  ],
  "person": false
 },
 "L-E03-009": {
  "word": "vegan",
  "wrong": "meaty",
  "alternatives": [
   "plant-based"
  ],
  "scenes": [
   "учебное меню: блюдо без продуктов животного происхождения",
   "ресторан: блюдо без мяса, рыбы, молока и яиц",
   "учебное меню: полностью растительное блюдо"
  ],
  "person": false
 },
 "L-E03-010": {
  "word": "spicy",
  "wrong": "mild",
  "alternatives": [
   "hot"
  ],
  "scenes": [
   "кафе: соус жгучий из-за перца",
   "ресторан: блюдо вызывает жжение от перца",
   "меню: острота вкуса, а не температура"
  ],
  "person": false
 },
 "L-E03-011": {
  "word": "allergic",
  "wrong": "not allergic",
  "alternatives": [],
  "scenes": [
   "учебное меню: говорящий имеет аллергию",
   "ролевая карточка: собеседник имеет аллергию на продукт",
   "учебная карточка: Макс имеет аллергию"
  ],
  "person": true
 },
 "L-E03-012": {
  "word": "wrong",
  "wrong": "right",
  "alternatives": [
   "incorrect"
  ],
  "scenes": [
   "ресторан: принесли не заказанное блюдо",
   "поездка: водитель ввёл неверный адрес",
   "аэропорт: в билете ошибочное имя"
  ],
  "person": false
 },
 "L-E03-013": {
  "word": "right",
  "wrong": "wrong",
  "alternatives": [
   "correct"
  ],
  "scenes": [
   "поездка: водитель ввёл верный адрес",
   "кафе: в счёте правильная сумма",
   "ресторан: принесли именно заказанное блюдо"
  ],
  "person": false,
  "sense": "Проверяется правильность, не направление движения."
 },
 "L-S01-001": {
  "word": "red",
  "wrong": "blue",
  "alternatives": [],
  "scenes": [
   "магазин: цвет спелой клубники",
   "город: цвет сигнала остановки",
   "парк: цвет красного мака"
  ],
  "person": false
 },
 "L-S01-002": {
  "word": "blue",
  "wrong": "red",
  "alternatives": [],
  "scenes": [
   "город: цвет ясного дневного неба",
   "магазин: синяя краска на куртке",
   "город: синий указатель"
  ],
  "person": false
 },
 "L-S01-003": {
  "word": "green",
  "wrong": "red",
  "alternatives": [],
  "scenes": [
   "парк: цвет свежей травы",
   "парк: цвет листьев летом",
   "город: цвет разрешающего сигнала"
  ],
  "person": false
 },
 "L-S01-004": {
  "word": "white",
  "wrong": "black",
  "alternatives": [],
  "scenes": [
   "город: цвет снега",
   "учёба: цвет белой бумаги",
   "кафе: цвет молока"
  ],
  "person": false
 },
 "L-S01-005": {
  "word": "black",
  "wrong": "white",
  "alternatives": [],
  "scenes": [
   "магазин: цвет угля",
   "учёба: цвет чёрных чернил",
   "магазин: цвет чёрной обуви"
  ],
  "person": false
 },
 "L-S01-006": {
  "word": "grey",
  "wrong": "brown",
  "alternatives": [
   "gray"
  ],
  "scenes": [
   "город: цвет серого асфальта",
   "погода: цвет пасмурного неба",
   "магазин: цвет серой шерсти"
  ],
  "person": false
 },
 "L-S01-007": {
  "word": "brown",
  "wrong": "grey",
  "alternatives": [],
  "scenes": [
   "парк: цвет коры дерева",
   "кафе: цвет молочного шоколада",
   "магазин: цвет коричневой кожи"
  ],
  "person": false
 },
 "L-S01-008": {
  "word": "yellow",
  "wrong": "blue",
  "alternatives": [],
  "scenes": [
   "кафе: цвет лимона",
   "город: цвет жёлтого автобуса",
   "парк: цвет подсолнуха"
  ],
  "person": false
 },
 "L-S01-009": {
  "word": "long",
  "wrong": "short",
  "alternatives": [],
  "scenes": [
   "магазин: шарф до колен",
   "магазин: рукав до запястья",
   "город: дорога большой длины"
  ],
  "person": false
 },
 "L-S01-010": {
  "word": "short",
  "wrong": "long",
  "alternatives": [],
  "scenes": [
   "магазин: пара шорт выше колена",
   "магазин: короткий рукав",
   "дом: верёвка малой длины"
  ],
  "person": false
 },
 "L-K08-010": {
  "word": "cheap",
  "wrong": "expensive",
  "alternatives": [
   "inexpensive"
  ],
  "scenes": [
   "магазин: товар по низкой цене",
   "поездка: недорогой билет",
   "кафе: недорогой обед"
  ],
  "person": false
 },
 "L-K08-011": {
  "word": "expensive",
  "wrong": "cheap",
  "alternatives": [
   "costly"
  ],
  "scenes": [
   "магазин: товар по высокой цене",
   "магазин: дорогая куртка",
   "поездка: дорогая гостиница"
  ],
  "person": false
 },
 "L-K08-012": {
  "word": "small",
  "wrong": "big",
  "alternatives": [
   "little"
  ],
  "scenes": [
   "переезд: сумка малого размера",
   "гостиница: маленькая комната",
   "кафе: небольшой стакан"
  ],
  "person": false
 },
 "L-K08-013": {
  "word": "big",
  "wrong": "small",
  "alternatives": [
   "large"
  ],
  "scenes": [
   "переезд: чемодан большого размера",
   "гостиница: большая комната",
   "переезд: большая коробка"
  ],
  "person": false
 },
 "L-K08-014": {
  "word": "quiet",
  "wrong": "noisy",
  "alternatives": [],
  "scenes": [
   "гостиница: в комнате мало шума",
   "город: тихая улица",
   "кафе: посетители не шумят"
  ],
  "person": false
 },
 "L-K08-015": {
  "word": "busy",
  "wrong": "free",
  "alternatives": [
   "occupied"
  ],
  "scenes": [
   "работа: говорящий занят работой",
   "встреча: у собеседника нет времени из-за дел",
   "работа: Макс занят разговором"
  ],
  "person": true,
  "sense": "Проверяется занятость человека делами."
 },
 "L-K08-016": {
  "word": "new",
  "wrong": "old",
  "alternatives": [],
  "scenes": [
   "покупки: только что купленный телефон",
   "поездка: новая машина",
   "учёба: новая книга"
  ],
  "person": false
 },
 "L-K08-017": {
  "word": "old",
  "wrong": "new",
  "alternatives": [],
  "scenes": [
   "дом: предмет давно используется",
   "дом: старый телефон",
   "магазин: старое пальто"
  ],
  "person": false
 },
 "L-K08-018": {
  "word": "good",
  "wrong": "bad",
  "alternatives": [],
  "scenes": [
   "гостиница: положительное качество услуги",
   "кафе: хорошая еда",
   "учёба: хороший результат"
  ],
  "person": false
 },
 "L-K08-019": {
  "word": "bad",
  "wrong": "good",
  "alternatives": [
   "poor"
  ],
  "scenes": [
   "гостиница: отрицательное качество услуги",
   "кафе: плохая еда",
   "учёба: плохой результат"
  ],
  "person": false
 },
 "L-K08-020": {
  "word": "ready",
  "wrong": "unprepared",
  "alternatives": [
   "prepared"
  ],
  "scenes": [
   "поездка: говорящий подготовился к выходу",
   "переезд: собеседник собрал сумку и готов",
   "учёба: Макс подготовился к уроку"
  ],
  "person": true
 },
 "L-K08-021": {
  "word": "tired",
  "wrong": "rested",
  "alternatives": [
   "exhausted"
  ],
  "scenes": [
   "работа: говорящий устал после долгой работы",
   "поездка: у собеседника нет сил после поездки",
   "прогулка: Макс устал"
  ],
  "person": true
 },
 "L-K08-022": {
  "word": "hungry",
  "wrong": "full",
  "alternatives": [],
  "scenes": [
   "кафе: говорящий хочет есть",
   "поездка: собеседник давно не ел",
   "кафе: Макс голоден перед обедом"
  ],
  "person": true
 },
 "L-K08-023": {
  "word": "thirsty",
  "wrong": "satisfied",
  "alternatives": [],
  "scenes": [
   "кафе: говорящий хочет пить",
   "прогулка: собеседнику хочется воды",
   "спорт: Макс испытывает жажду"
  ],
  "person": true
 },
 "L-K13-020": {
  "word": "comfortable",
  "wrong": "uncomfortable",
  "alternatives": [
   "comfy"
  ],
  "scenes": [
   "дом: кресло, в котором удобно сидеть",
   "гостиница: удобная кровать",
   "магазин: один ботинок удобно сидит на ноге"
  ],
  "person": false
 },
 "L-K13-021": {
  "word": "uncomfortable",
  "wrong": "comfortable",
  "alternatives": [],
  "scenes": [
   "дом: стул, на котором неудобно сидеть",
   "магазин: один ботинок неудобно сидит на ноге",
   "гостиница: неудобная кровать"
  ],
  "person": false
 },
 "L-K13-022": {
  "word": "safe",
  "wrong": "dangerous",
  "alternatives": [],
  "scenes": [
   "город: место без угрозы для героя",
   "маршрут: безопасный путь",
   "учебная игра: безопасная зона"
  ],
  "person": false
 },
 "L-K13-023": {
  "word": "dangerous",
  "wrong": "safe",
  "alternatives": [
   "unsafe"
  ],
  "scenes": [
   "город: опасный участок дороги",
   "учебная игра: опасная ситуация",
   "маршрут: опасное место для прохода"
  ],
  "person": false
 },
 "L-K13-024": {
  "word": "strange",
  "wrong": "usual",
  "alternatives": [
   "odd",
   "unusual"
  ],
  "scenes": [
   "гостиница: непривычный непонятный звук",
   "встреча: непривычное поведение персонажа",
   "город: странная ситуация"
  ],
  "person": false
 },
 "L-K13-025": {
  "word": "usual",
  "wrong": "unusual",
  "alternatives": [
   "normal",
   "ordinary"
  ],
  "scenes": [
   "город: обычный ежедневный маршрут",
   "кафе: обычный завтрак",
   "работа: обычное расписание"
  ],
  "person": false
 },
 "L-K13-028": {
  "word": "possible",
  "wrong": "impossible",
  "alternatives": [
   "feasible"
  ],
  "scenes": [
   "маршрут: путь можно выполнить",
   "встреча: встреча возможна",
   "работа: задача осуществима"
  ],
  "person": false
 },
 "L-K13-029": {
  "word": "impossible",
  "wrong": "possible",
  "alternatives": [],
  "scenes": [
   "маршрут: путь нельзя выполнить",
   "встреча: встреча невозможна",
   "работа: задача неосуществима"
  ],
  "person": false
 },
 "L-K13-030": {
  "word": "important",
  "wrong": "unimportant",
  "alternatives": [
   "significant"
  ],
  "scenes": [
   "аренда: важное условие договора",
   "работа: важная встреча",
   "общение: важное сообщение"
  ],
  "person": false
 },
 "L-K13-031": {
  "word": "necessary",
  "wrong": "optional",
  "alternatives": [
   "essential",
   "required"
  ],
  "scenes": [
   "аренда: необходимый документ",
   "поездка: необходимая вещь",
   "аренда: необходимое условие"
  ],
  "person": false
 },
 "L-K13-032": {
  "word": "useful",
  "wrong": "useless",
  "alternatives": [
   "helpful"
  ],
  "scenes": [
   "город: полезная карта",
   "общение: полезный совет",
   "работа: полезный инструмент"
  ],
  "person": false
 },
 "L-K13-033": {
  "word": "careful",
  "wrong": "careless",
  "alternatives": [
   "cautious"
  ],
  "scenes": [
   "город: говорящий внимателен при переходе улицы",
   "переезд: собеседник осторожен с хрупкой коробкой",
   "работа: Макс внимательно проверяет данные"
  ],
  "person": true
 },
 "L-K13-034": {
  "word": "worried",
  "wrong": "calm",
  "alternatives": [
   "concerned"
  ],
  "scenes": [
   "поездка: говорящий беспокоится о задержке",
   "аэропорт: собеседник обеспокоен потерей билета",
   "встреча: Макс тревожится"
  ],
  "person": true
 },
 "L-K13-035": {
  "word": "excited",
  "wrong": "bored",
  "alternatives": [
   "thrilled"
  ],
  "scenes": [
   "поездка: говорящий радостно взволнован",
   "праздник: собеседник в радостном предвкушении",
   "встреча: Макс радостно ждёт встречи"
  ],
  "person": true
 },
 "L-K13-036": {
  "word": "bored",
  "wrong": "interested",
  "alternatives": [],
  "scenes": [
   "поездка: говорящему скучно ждать",
   "учёба: собеседнику скучно на занятии",
   "встреча: Макс испытывает скуку"
  ],
  "person": true
 },
 "L-K13-037": {
  "word": "boring",
  "wrong": "interesting",
  "alternatives": [
   "dull"
  ],
  "scenes": [
   "досуг: фильм вызывает скуку",
   "учёба: занятие скучное",
   "поездка: скучное ожидание"
  ],
  "person": false
 },
 "L-Z01-001": {
  "word": "cold",
  "wrong": "hot",
  "alternatives": [],
  "scenes": [
   "кафе: вода низкой температуры",
   "гостиница: холодная комната",
   "город: холодная погода"
  ],
  "person": false,
  "sense": "Проверяется низкая температура, не заболевание."
 },
 "L-Z02-004": {
  "word": "warm",
  "wrong": "cold",
  "alternatives": [],
  "scenes": [
   "кафе: вода приятно нагрета, не горячая",
   "магазин: тёплый свитер",
   "город: тёплый воздух"
  ],
  "person": false
 },
 "L-U04-001": {
  "word": "easy",
  "wrong": "difficult",
  "alternatives": [
   "simple"
  ],
  "scenes": [
   "работа: задача не требует больших усилий",
   "учёба: простое упражнение",
   "анкета: лёгкий вопрос"
  ],
  "person": false
 },
 "L-U04-002": {
  "word": "heavy",
  "wrong": "light",
  "alternatives": [],
  "scenes": [
   "переезд: большой вес чемодана",
   "переезд: тяжёлая коробка",
   "поездка: тяжёлая сумка"
  ],
  "person": false
 },
 "L-U04-003": {
  "word": "hot",
  "wrong": "cold",
  "alternatives": [],
  "scenes": [
   "кафе: высокая температура напитка",
   "ресторан: горячая еда",
   "гостиница: горячая вода"
  ],
  "person": false
 },
 "L-U04-004": {
  "word": "high",
  "wrong": "low",
  "alternatives": [],
  "scenes": [
   "покупки: высокий уровень цены",
   "дом: высокая полка",
   "поездка: высокая гора"
  ],
  "person": false
 },
 "L-U04-005": {
  "word": "low",
  "wrong": "high",
  "alternatives": [],
  "scenes": [
   "покупки: низкий уровень цены",
   "дом: низкая полка",
   "город: низкий уровень воды"
  ],
  "person": false
 },
 "L-U04-007": {
  "word": "wet",
  "wrong": "dry",
  "alternatives": [],
  "scenes": [
   "прогулка: куртка намокла",
   "город: мокрая дорога",
   "гостиница: мокрое полотенце"
  ],
  "person": false
 },
 "L-U04-008": {
  "word": "beautiful",
  "wrong": "ugly",
  "alternatives": [
   "pretty",
   "lovely"
  ],
  "scenes": [
   "город: красивый вид города",
   "парк: красивый цветок",
   "поездка: красивый пейзаж"
  ],
  "person": false
 },
 "L-U04-009": {
  "word": "friendly",
  "wrong": "unfriendly",
  "alternatives": [],
  "scenes": [
   "гостиница: дружелюбный сотрудник",
   "дом: дружелюбный сосед",
   "встреча: дружелюбный гость"
  ],
  "person": false
 },
 "L-U04-010": {
  "word": "kind",
  "wrong": "unkind",
  "alternatives": [
   "nice"
  ],
  "scenes": [
   "встреча: человек добр и помогает другим",
   "дом: добрый сосед",
   "учёба: добрая учительница"
  ],
  "person": false,
  "sense": "Проверяется доброжелательное качество человека, не разновидность чего-либо."
 },
 "L-U04-011": {
  "word": "great",
  "wrong": "bad",
  "alternatives": [
   "excellent",
   "wonderful"
  ],
  "scenes": [
   "поездка: замечательная поездка",
   "работа: замечательная идея",
   "учёба: отличный результат"
  ],
  "person": false
 },
 "L-U04-012": {
  "word": "young",
  "wrong": "old",
  "alternatives": [],
  "scenes": [
   "знакомство: человек небольшого возраста",
   "учёба: молодой преподаватель",
   "поездка: молодой герой"
  ],
  "person": false
 },
 "L-U04-013": {
  "word": "large",
  "wrong": "small",
  "alternatives": [
   "big"
  ],
  "scenes": [
   "покупки: предмет большого размера",
   "поездка: большой чемодан",
   "переезд: большая коробка"
  ],
  "person": false
 },
 "L-U04-014": {
  "word": "interesting",
  "wrong": "boring",
  "alternatives": [],
  "scenes": [
   "досуг: книга вызывает интерес",
   "кино: интересный фильм",
   "город: интересная экскурсия"
  ],
  "person": false
 },
 "L-U04-015": {
  "word": "interested",
  "wrong": "bored",
  "alternatives": [],
  "scenes": [
   "общение: говорящий проявляет интерес к предмету",
   "учёба: собеседник заинтересован в языке",
   "музей: Макс заинтересован в истории"
  ],
  "person": true
 },
 "L-U04-016": {
  "word": "special",
  "wrong": "ordinary",
  "alternatives": [],
  "scenes": [
   "праздник: особый день",
   "покупки: особенное предложение",
   "общение: особая причина"
  ],
  "person": false
 },
 "L-U04-017": {
  "word": "valid",
  "wrong": "invalid",
  "alternatives": [],
  "scenes": [
   "поездка: билет действует",
   "аренда: документ имеет действующий статус",
   "покупки: купон действителен"
  ],
  "person": false
 },
 "L-U04-018": {
  "word": "local",
  "wrong": "foreign",
  "alternatives": [],
  "scenes": [
   "город: магазин этого района",
   "знакомство: житель этого района",
   "работа: компания этого района"
  ],
  "person": false
 },
 "L-U04-019": {
  "word": "public",
  "wrong": "private",
  "alternatives": [],
  "scenes": [
   "город: место открыто для общества",
   "поездка: общественный транспорт",
   "учёба: общественная библиотека"
  ],
  "person": false
 },
 "L-U04-020": {
  "word": "sure",
  "wrong": "unsure",
  "alternatives": [
   "certain"
  ],
  "scenes": [
   "учёба: говорящий уверен в ответе",
   "поездка: собеседник уверен во времени",
   "работа: Макс уверен в решении"
  ],
  "person": true
 },
 "L-U06-007": {
  "word": "open",
  "wrong": "closed",
  "alternatives": [],
  "scenes": [
   "магазин: открыт для покупателей",
   "дом: дверь в открытом состоянии",
   "гостиница: окно открыто"
  ],
  "person": false,
  "sense": "Проверяется открытое состояние, не действие открытия."
 },
 "L-U06-008": {
  "word": "closed",
  "wrong": "open",
  "alternatives": [
   "shut"
  ],
  "scenes": [
   "магазин: закрыт для покупателей",
   "дом: дверь закрыта",
   "гостиница: окно закрыто"
  ],
  "person": false
 },
 "L-U06-013": {
  "word": "free",
  "wrong": "busy",
  "alternatives": [
   "available"
  ],
  "scenes": [
   "работа: говорящий свободен по времени, не о цене",
   "встреча: собеседник не занят вечером",
   "встреча: Макс имеет время для встречи"
  ],
  "person": true,
  "sense": "Проверяется свободное время человека, не стоимость услуги."
 },
 "L-U06-018": {
  "word": "busy",
  "wrong": "quiet",
  "alternatives": [
   "crowded"
  ],
  "scenes": [
   "город: оживлённая многолюдная улица",
   "поездка: оживлённый вокзал",
   "кафе: многолюдное кафе"
  ],
  "person": false,
  "sense": "Проверяется многолюдность места, а не занятость человека."
 },
 "L-U06-019": {
  "word": "early",
  "wrong": "late",
  "alternatives": [],
  "scenes": [
   "аэропорт: рейс отправляется рано",
   "встреча: встреча назначена на раннее время",
   "вокзал: поезд отправляется рано"
  ],
  "person": false,
  "sense": "Проверяется раннее время события."
 },
 "L-U06-020": {
  "word": "late",
  "wrong": "early",
  "alternatives": [],
  "scenes": [
   "встреча: говорящий опоздал",
   "поездка: собеседник пришёл поздно",
   "учёба: Макс опоздал на урок"
  ],
  "person": true
 }
};
const reviewed={
 "L-E01-013":{"scenes":["гостиница: уборка, предоставленная клиенту","доставка: услуга доставки вещей","ремонт: работа мастера для клиента"],"item":"услуга","other":"товар","wrong":"product","alternatives":[],"kind":"association","facts":["уборка, предоставленная клиенту","услуга доставки вещей","работа мастера для клиента"]},
 "L-E01-017":{"scenes":["гостиница: система охлаждения воздуха в комнате","автобус: система поддержания прохлады","гостиница: неработающая система охлаждения"],"item":"кондиционирование","other":"отопление","wrong":"heating","alternatives":["AC"],"kind":"association","facts":["система охлаждения воздуха в комнате","система поддержания прохлады","неработающая система охлаждения"]},
 "L-E06-009":{"scenes":["учебная карточка: ситуация, требующая немедленной помощи","вымышленный сценарий: чрезвычайная ситуация вместо визита","информационная схема: обозначенная экстренная ситуация"],"item":"экстренная ситуация","other":"плановый визит","wrong":"appointment","alternatives":[],"kind":"association","facts":["ситуация, требующая немедленной помощи","чрезвычайная ситуация вместо визита","обозначенная экстренная ситуация"]},
 "L-K06-018":{"scenes":["билет: денежная стоимость билета","покупки: цена пальто","кафе: стоимость блюда"],"item":"цена","other":"скидка","wrong":"discount","alternatives":[],"kind":"association","facts":["денежная стоимость билета","цена пальто","стоимость блюда"]},
 "L-K13-005":{"scenes":["встреча: особое событие для встречи","подарок: повод для подарка","праздник: торжественный случай"],"item":"особый случай","other":"план","wrong":"plan","alternatives":[],"kind":"association","facts":["особое событие для встречи","повод для подарка","торжественный случай"]},
 "L-U03-001":{"scenes":["досуг: выбранные мелодии","прогулка: музыка в наушниках","праздник: музыка, выбранная для встречи"],"item":"музыка","other":"шум","wrong":"noise","alternatives":[],"kind":"association","facts":["выбранные мелодии","музыка в наушниках","музыка, выбранная для встречи"]},
 "L-U03-007":{"scenes":["город: информационный указатель на улице","вход: знак у входа","маршрут: табличка с направлением"],"item":"указатель","other":"карта","wrong":"map","alternatives":[],"kind":"association","facts":["информационный указатель на улице","знак у входа","табличка с направлением"]},
 "L-U03-020":{"scenes":["учёба: одна единица языка","словарь: выбранное слово","упражнение: слово в предложении"],"item":"слово","other":"предложение","wrong":"sentence","alternatives":[],"kind":"association","facts":["одна единица языка","выбранное слово","слово в предложении"]},
 "L-U03-021":{"scenes":["переезд: отдельная вещь без названия","коробка: отдельный предмет внутри","дом: вещь на столе"],"item":"вещь","other":"место","wrong":"place","alternatives":["object","item"],"kind":"object","facts":["отдельная вещь без названия","отдельный предмет внутри","вещь на столе"]},
 "L-U03-022":{"scenes":["поездка: способ добраться до станции","карта: выбранный путь к дому","задача: способ выполнить действие"],"item":"путь, способ","other":"пункт назначения","wrong":"destination","alternatives":["method"],"kind":"association","facts":["способ добраться до станции","выбранный путь к дому","способ выполнить действие"]},
 "L-U03-026":{"scenes":["США: очередь людей, ожидающих обслуживания","американский магазин: очередь покупателей","Нью-Йорк: очередь у кассы"],"item":"очередь","other":"группа","wrong":"group","alternatives":["queue"],"kind":"association","facts":["очередь людей, ожидающих обслуживания","очередь покупателей","очередь у кассы"]},
 "L-U03-027":{"scenes":["Британия: очередь людей, ожидающих обслуживания","Лондон: очередь на остановке","британский магазин: очередь у кассы"],"item":"очередь","other":"группа","wrong":"group","alternatives":["line"],"kind":"association","facts":["очередь людей, ожидающих обслуживания","очередь на остановке","очередь у кассы"]},
 "L-U03-035":{"scenes":["кафе: жидкая приправа к блюду","ужин: соус к пасте","заказ: выбранный соус из меню"],"item":"соус","other":"суп","wrong":"soup","alternatives":[],"kind":"object","facts":["жидкая приправа к блюду","соус к пасте","выбранный соус из меню"]},
 "L-U03-036":{"scenes":["курс: процесс организованного освоения навыка","работа: тренировка водителя","офис: обучение сотрудников"],"item":"обучение, тренировка","other":"отдых","wrong":"rest","alternatives":[],"kind":"association","facts":["процесс организованного освоения навыка","тренировка водителя","обучение сотрудников"]},
 "L-U03-037":{"scenes":["курс: практическое повторение навыка","разговор: практика устной речи","учёба: практика после урока"],"item":"практика","other":"теория","wrong":"theory","alternatives":[],"kind":"association","facts":["практическое повторение навыка","практика устной речи","практика после урока"]},
 "L-U03-049":{"scenes":["карточка: один фрагмент целого","поездка: выделенная часть маршрута","документ: часть документа"],"item":"часть","other":"целое","wrong":"whole","alternatives":["portion"],"kind":"association","facts":["один фрагмент целого","выделенная часть маршрута","часть документа"]},
 "L-U03-055":{"scenes":["разговор: сведения, соответствующие действительности","расписание: проверяемый факт о времени","сообщение: факт из сообщения"],"item":"факт","other":"мнение","wrong":"opinion","alternatives":[],"kind":"association","facts":["сведения, соответствующие действительности","проверяемый факт о времени","факт из сообщения"]},

 "L-H01-002":{"scenes":["фойе: место оформления заезда","гостиница: стойка выдачи ключей","выезд: стойка обслуживания гостей"],"item":"стойка регистрации","other":"администратор","wrong":"receptionist","alternatives":["front desk"],"kind":"place","facts":["место оформления заезда","стойка выдачи ключей","стойка обслуживания гостей"]},
 "L-R01-001":{"scenes":["обед: заведение с полноценным меню","ужин: заведение с обслуживанием за столом","гостиница: заведение для полноценного обеда"],"item":"ресторан","other":"магазин","wrong":"shop","alternatives":[],"kind":"place","facts":["заведение с полноценным меню","заведение с обслуживанием за столом","заведение для полноценного обеда"]},
 "L-R01-002":{"scenes":["перекус: небольшое заведение с кофе и выпечкой","вокзал: место для чая за столиком","парк: небольшое заведение для лёгкого перекуса"],"item":"кафе","other":"аптека","wrong":"pharmacy","alternatives":["coffee shop"],"kind":"place","facts":["небольшое заведение с кофе и выпечкой","место для чая за столиком","небольшое заведение для лёгкого перекуса"]},
 "L-D01-001":{"scenes":["город: обозначенное место перехода улицы","карта: обозначенный переход дороги","школа: место перехода с полосами"],"item":"пешеходный переход","other":"остановка","wrong":"bus stop","alternatives":["crosswalk"],"kind":"place","facts":["обозначенное место перехода улицы","обозначенный переход дороги","место перехода с полосами"],"expanded":["pedestrian crossing"]},
 "L-D01-002":{"scenes":["перекрёсток: устройство с красным, жёлтым и зелёным сигналами","переход: световой регулятор движения","поездка: устройство, у которого ждут зелёного сигнала"],"item":"светофор","other":"переход","wrong":"crossing","alternatives":["traffic signal"],"kind":"place","facts":["устройство с красным, жёлтым и зелёным сигналами","световой регулятор движения","устройство, у которого ждут зелёного сигнала"]},
 "L-A04-001":{"scenes":["перелёт: территория и здания для авиарейсов","поездка: место отправления самолёта","прибытие: место высадки авиапассажиров"],"item":"аэропорт","other":"вокзал","wrong":"station","alternatives":[],"kind":"place","facts":["территория и здания для авиарейсов","место отправления самолёта","место высадки авиапассажиров"]},
 "L-A04-008":{"scenes":["аэропорт: корпус с группой посадочных выходов","аэропорт: корпус номер два","рейс: отдельный комплекс обслуживания авиарейсов"],"item":"терминал","other":"вокзал","wrong":"station","alternatives":[],"kind":"place","facts":["корпус с группой посадочных выходов","корпус номер два","отдельный комплекс обслуживания авиарейсов"]},
 "L-A04-009":{"scenes":["аэропорт: дверь наружу из зала","здание: путь наружу","карта: обозначенная дверь из помещения"],"item":"выход","other":"вход","wrong":"entrance","alternatives":[],"kind":"place","facts":["дверь наружу из зала","путь наружу","обозначенная дверь из помещения"]},
 "L-S01-014":{"scenes":["магазин: кабинка для примерки одежды","покупки: место примерки куртки","магазин: кабинка с зеркалом и занавеской"],"item":"примерочная","other":"касса","wrong":"checkout","alternatives":["fitting room"],"kind":"place","facts":["кабинка для примерки одежды","место примерки куртки","кабинка с зеркалом и занавеской"]},
 "L-K07-001":{"scenes":["поездка: место отправления поездов","город: железнодорожный вокзал","карта: здание железнодорожной станции"],"item":"вокзал","other":"аэропорт","wrong":"airport","alternatives":[],"kind":"place","facts":["место отправления поездов","железнодорожный вокзал","здание железнодорожной станции"],"expanded":["train station","railway station"]},
 "L-K07-007":{"scenes":["город: улица с домами","адрес: улица в адресе доставки","карта: улица между кварталами"],"item":"улица","other":"мост","wrong":"bridge","alternatives":[],"kind":"place","facts":["улица с домами","улица в адресе доставки","улица между кварталами"]},
 "L-K07-008":{"scenes":["город: путь для движения автомобилей","поездка: дорога за городом","маршрут: дорога к мосту"],"item":"дорога","other":"мост","wrong":"bridge","alternatives":[],"kind":"place","facts":["путь для движения автомобилей","дорога за городом","дорога к мосту"]},
 "L-K07-009":{"scenes":["город: сооружение над рекой","маршрут: переправа через воду","карта: мост для перехода реки"],"item":"мост","other":"дорога","wrong":"road","alternatives":[],"kind":"place","facts":["сооружение над рекой","переправа через воду","мост для перехода реки"]},
 "L-K07-010":{"scenes":["город: угол здания на перекрёстке","маршрут: поворот у угла улицы","дом: угол комнаты"],"item":"угол улицы","other":"мост","wrong":"bridge","alternatives":[],"kind":"place","facts":["угол здания на перекрёстке","поворот у угла улицы","угол комнаты"]},
 "L-K07-011":{"scenes":["город: учреждение для хранения денег","поездка: банк для обмена денег","район: банковское отделение"],"item":"банк","other":"аптека","wrong":"pharmacy","alternatives":[],"kind":"place","facts":["учреждение для хранения денег","банк для обмена денег","банковское отделение"]},
 "L-K07-012":{"scenes":["город: место покупки лекарственных средств","карта: аптечный магазин","район: магазин лекарственных средств"],"item":"аптека","other":"больница","wrong":"hospital","alternatives":["chemist's","drugstore"],"kind":"place","facts":["место покупки лекарственных средств","аптечный магазин","магазин лекарственных средств"]},
 "L-K07-013":{"scenes":["город: учреждение для лечения пациентов","карта: больница у парка","район: больничное здание"],"item":"больница","other":"банк","wrong":"bank","alternatives":[],"kind":"place","facts":["учреждение для лечения пациентов","больница у парка","больничное здание"]},
 "L-K07-014":{"scenes":["поездка: здание для временного проживания","город: гостиница с номерами","карта: отель возле вокзала"],"item":"гостиница","other":"аэропорт","wrong":"airport","alternatives":[],"kind":"place","facts":["здание для временного проживания","гостиница с номерами","отель возле вокзала"]},
 "L-K07-015":{"scenes":["город: место продажи товаров","покупки: магазин одежды","район: магазин у дома"],"item":"магазин","other":"библиотека","wrong":"library","alternatives":["store"],"kind":"place","facts":["место продажи товаров","магазин одежды","магазин у дома"]},
 "L-K07-016":{"scenes":["город: место выдачи книг для чтения","учёба: библиотека с книжными полками","район: городская библиотека"],"item":"библиотека","other":"магазин","wrong":"shop","alternatives":[],"kind":"place","facts":["место выдачи книг для чтения","библиотека с книжными полками","городская библиотека"]},
 "L-K07-017":{"scenes":["город: место выставки исторических предметов","досуг: музей искусства","карта: музей с экспонатами"],"item":"музей","other":"библиотека","wrong":"library","alternatives":[],"kind":"place","facts":["место выставки исторических предметов","музей искусства","музей с экспонатами"]},
 "L-K07-018":{"scenes":["город: зелёная общественная зона для прогулок","район: парк с деревьями","досуг: парк со скамейками"],"item":"парк","other":"музей","wrong":"museum","alternatives":[],"kind":"place","facts":["зелёная общественная зона для прогулок","парк с деревьями","парк со скамейками"]},
 "L-K04-016":{"scenes":["британский отель: кабина подъёма между этажами","британская гостиница: устройство подъёма на этаж","лондонский дом: кабина для подъёма"],"item":"лифт","other":"лестница","wrong":"stairs","alternatives":["elevator"],"kind":"place","facts":["кабина подъёма между этажами","устройство подъёма на этаж","кабина для подъёма"]},
 "L-K12-025":{"scenes":["парк: растение со стволом","прогулка: дерево в парке","дом: дерево рядом с домом"],"item":"дерево","other":"клумба","wrong":"flower bed","alternatives":[],"kind":"place","facts":["растение со стволом","дерево в парке","дерево рядом с домом"]},
 "L-K12-027":{"scenes":["дом: участок с растениями у дома","прогулка: сад с яблонями","досуг: сад для отдыха"],"item":"сад","other":"магазин","wrong":"shop","alternatives":[],"kind":"place","facts":["участок с растениями у дома","сад с яблонями","сад для отдыха"]},
 "L-K12-033":{"scenes":["досуг: берег для купания и отдыха","поездка: песчаный пляж","карта: пляж у воды"],"item":"пляж","other":"парк","wrong":"park","alternatives":[],"kind":"place","facts":["берег для купания и отдыха","песчаный пляж","пляж у воды"]},
 "L-K12-034":{"scenes":["поездка: большой солёный водоём","отдых: море у курорта","прогулка: море за пляжем"],"item":"море","other":"река","wrong":"river","alternatives":[],"kind":"place","facts":["большой солёный водоём","море у курорта","море за пляжем"]},
 "L-K12-035":{"scenes":["город: текущий природный водный поток","маршрут: река под мостом","карта: река через город"],"item":"река","other":"море","wrong":"sea","alternatives":[],"kind":"place","facts":["текущий природный водный поток","река под мостом","река через город"]},
 "L-K12-036":{"scenes":["поездка: высокая природная возвышенность","маршрут: гора со снежной вершиной","карта: гора на горизонте"],"item":"гора","other":"река","wrong":"river","alternatives":[],"kind":"place","facts":["высокая природная возвышенность","гора со снежной вершиной","гора на горизонте"]},
 "L-U03-004":{"scenes":["район: учебное заведение для детей","дом: школа рядом с жильём","карта: школьное здание"],"item":"школа","other":"библиотека","wrong":"library","alternatives":[],"kind":"place","facts":["учебное заведение для детей","школа рядом с жильём","школьное здание"]},
 "L-U03-017":{"scenes":["поездка: небольшой город","карта: городок у реки","маршрут: небольшой городской населённый пункт"],"item":"городок","other":"деревня","wrong":"village","alternatives":[],"kind":"place","facts":["небольшой город","городок у реки","небольшой городской населённый пункт"]},
 "L-U03-018":{"scenes":["встреча: конкретное место встречи","карта: место на карте","досуг: место для отдыха"],"item":"место","other":"время","wrong":"time","alternatives":["spot","location"],"kind":"place","facts":["конкретное место встречи","место на карте","место для отдыха"]},
 "L-U03-044":{"scenes":["город: место торговли с продавцами","покупки: рынок овощей","карта: рынок у вокзала"],"item":"рынок","other":"банк","wrong":"bank","alternatives":[],"kind":"place","facts":["место торговли с продавцами","рынок овощей","рынок у вокзала"]},
 "L-U03-045":{"scenes":["город: определённая территория","карта: район вокруг станции","маршрут: выделенная область на карте"],"item":"район","other":"здание","wrong":"building","alternatives":["district"],"kind":"place","facts":["определённая территория","район вокруг станции","выделенная область на карте"]},
 "L-U03-056":{"scenes":["учёба: помещение для занятий","курс: учебная аудитория","школа: класс как комната"],"item":"класс","other":"офис","wrong":"office","alternatives":[],"kind":"place","facts":["помещение для занятий","учебная аудитория","класс как комната"]},
 "L-U06-010":{"scenes":["американский отель: кабина между этажами","Нью-Йорк: кабина подъёма","американское здание: лифт в отеле"],"item":"лифт","other":"лестница","wrong":"stairs","alternatives":["lift"],"kind":"place","facts":["кабина между этажами","кабина подъёма","лифт в отеле"]},
 "L-U06-011":{"scenes":["США: отдельное жильё в доме","Чикаго: квартира жильца","американская анкета: адрес квартиры"],"item":"квартира","other":"гостиница","wrong":"hotel","alternatives":["flat"],"kind":"place","facts":["отдельное жильё в доме","квартира жильца","адрес квартиры"]},
 "L-U06-012":{"scenes":["США: место продажи товаров","Бостон: магазин","американская улица: торговый магазин"],"item":"магазин","other":"библиотека","wrong":"library","alternatives":["shop"],"kind":"place","facts":["место продажи товаров","магазин","торговый магазин"]},
 "L-U06-024":{"scenes":["Северная Америка: туалет в общественном месте","Канада: туалет в кафе","вокзал США: туалет для посетителей"],"item":"туалет","other":"кухня","wrong":"kitchen","alternatives":["restroom","toilet","bathroom"],"kind":"place","facts":["туалет в общественном месте","туалет в кафе","туалет для посетителей"]},
 "L-H01-003":{"scenes":["гостиница: работник, оформляющий заезд","гостиница: сотрудник, выдающий карточку комнаты","фойе: работник, проверяющий бронирования"],"item":"администратор","other":"гость","wrong":"guest","alternatives":[],"kind":"relation","facts":["работник, оформляющий заезд","сотрудник, выдающий карточку комнаты","работник, проверяющий бронирования"]},
 "L-R01-003":{"scenes":["ресторан: мужчина, принимающий заказ у стола","кафе: мужчина, приносящий заказанные блюда","ужин: сотрудник-мужчина, обслуживающий стол"],"item":"официант","other":"повар","wrong":"cook","alternatives":["server"],"kind":"relation","facts":["мужчина, принимающий заказ у стола","мужчина, приносящий заказанные блюда","сотрудник-мужчина, обслуживающий стол"]},
 "L-M01-001":{"scenes":["учебная аптека: боль в голове вымышленного героя","анкета: боль в области головы","диалог: болезненное ощущение в голове"],"item":"головная боль","other":"боль в спине","wrong":"back pain","alternatives":[],"kind":"association","facts":["боль в голове вымышленного героя","боль в области головы","болезненное ощущение в голове"]},
 "L-M01-003":{"scenes":["учебная аптека: резкие звуки при выдохе героя","анкета: приступы кашля персонажа","диалог: кашель прерывает речь"],"item":"кашель","other":"головная боль","wrong":"headache","alternatives":[],"kind":"association","facts":["резкие звуки при выдохе героя","приступы кашля персонажа","кашель прерывает речь"]},
 "L-M01-005":{"scenes":["учебная аптека: физическое болезненное ощущение","анкета: боль без локализации","диалог: общее болезненное ощущение"],"item":"боль","other":"голод","wrong":"hunger","alternatives":[],"kind":"association","facts":["физическое болезненное ощущение","боль без локализации","общее болезненное ощущение"]},
 "L-M01-006":{"scenes":["учебная аптека: вымышленное лекарственное средство без названия","полка: средство для вымышленной роли","диалог: лекарство без указания формы"],"item":"лекарство","other":"еда","wrong":"food","alternatives":["medication"],"kind":"association","facts":["вымышленное лекарственное средство без названия","средство для вымышленной роли","лекарство без указания формы"]},
 "L-M01-007":{"scenes":["учебная аптека: боль в спине героя","анкета: болезненное ощущение в спине","диалог: герой показывает на спину из-за боли"],"item":"боль в спине","other":"головная боль","wrong":"headache","alternatives":["backache"],"kind":"association","facts":["боль в спине героя","болезненное ощущение в спине","герой показывает на спину из-за боли"]},
 "L-M01-011":{"scenes":["учебная анкета: измерение тепла тела","карточка: показание термометра тела","диалог: температура тела персонажа"],"item":"температура тела","other":"возраст","wrong":"age","alternatives":[],"kind":"association","facts":["измерение тепла тела","показание термометра тела","температура тела персонажа"],"expanded":["body temperature"]},
 "L-E03-002":{"scenes":["учебный ресторан: аллергическая реакция на продукт","ролевая карточка: аллергия персонажа","диалог: аллергия, не вкусовое предпочтение"],"item":"аллергия","other":"предпочтение","wrong":"preference","alternatives":[],"kind":"association","facts":["аллергическая реакция на продукт","аллергия персонажа","аллергия, не вкусовое предпочтение"]},
 "L-S01-011":{"scenes":["покупки: две одинаковые перчатки как единица","обувь: две туфли как комплект","одежда: два носка как комплект"],"item":"пара","other":"одна перчатка","wrong":"glove","alternatives":[],"kind":"object","facts":["две одинаковые перчатки как единица","две туфли как комплект","два носка как комплект"]},
 "L-S01-013":{"scenes":["магазин: человек, покупающий товар","услуга: посетитель, оплачивающий услугу","касса: покупатель товара"],"item":"покупатель","other":"продавец","wrong":"seller","alternatives":[],"kind":"relation","facts":["человек, покупающий товар","посетитель, оплачивающий услугу","покупатель товара"]},
 "L-S01-015":{"scenes":["покупки: снижение цены с 50 до 40","магазин: уменьшение цены покупателю","касса: снижение цены по акции"],"item":"скидка","other":"цена","wrong":"price","alternatives":[],"kind":"association","facts":["снижение цены с 50 до 40","уменьшение цены покупателю","снижение цены по акции"]},
 "L-E07-004":{"scenes":["аренда: человек, снимающий жильё","платёж: жилец, платящий ежемесячно","договор: сторона, проживающая за плату"],"item":"арендатор","other":"арендодатель","wrong":"landlord","alternatives":["renter"],"kind":"relation","facts":["человек, снимающий жильё","жилец, платящий ежемесячно","сторона, проживающая за плату"]},
 "L-B01-017":{"scenes":["встреча: заранее согласованная встреча","поездка: согласованный совместный выезд","визит: заранее организованный визит"],"item":"договорённость","other":"причина","wrong":"reason","alternatives":["agreement"],"kind":"association","facts":["заранее согласованная встреча","согласованный совместный выезд","заранее организованный визит"]},
 "L-B01-018":{"scenes":["отмена: объяснение отмены","встреча: объяснение опоздания","планы: основание решения"],"item":"причина","other":"решение","wrong":"decision","alternatives":[],"kind":"association","facts":["объяснение отмены","объяснение опоздания","основание решения"]},
 "L-B01-019":{"scenes":["маршрут: другой возможный путь","встреча: запасной вариант времени","бронь: вариант вместо отменённой брони"],"item":"альтернатива","other":"причина","wrong":"reason","alternatives":["other option"],"kind":"association","facts":["другой возможный путь","запасной вариант времени","вариант вместо отменённой брони"]},
 "L-B01-020":{"scenes":["планы: итог сделанного выбора","переезд: принятое решение о переезде","маршрут: окончательный выбор маршрута"],"item":"решение","other":"причина","wrong":"reason","alternatives":[],"kind":"association","facts":["итог сделанного выбора","принятое решение о переезде","окончательный выбор маршрута"]},
 "L-B01-021":{"scenes":["поездка: пережитый случай в поездке","город: личный опыт посещения","разговор: событие из своего прошлого"],"item":"пережитый случай","other":"план","wrong":"plan","alternatives":[],"kind":"association","facts":["пережитый случай в поездке","личный опыт посещения","событие из своего прошлого"]},
 "L-B01-022":{"scenes":["планы: условие, влияющее на выбор","поездка: внешнее условие задержки","встреча: условие, изменившее планы"],"item":"обстоятельство","other":"решение","wrong":"decision","alternatives":[],"kind":"association","facts":["условие, влияющее на выбор","внешнее условие задержки","условие, изменившее планы"]},
 "L-K01-001":{"scenes":["знакомство: государство происхождения","карта: страна происхождения","анкета: государство в поле происхождения"],"item":"страна","other":"город","wrong":"city","alternatives":[],"kind":"association","facts":["государство происхождения","страна происхождения","государство в поле происхождения"]},
 "L-K01-006":{"scenes":["курс: учащийся на занятиях","университет: обучающийся человек","школа: ученик учебного заведения"],"item":"учащийся","other":"преподаватель","wrong":"teacher","alternatives":["pupil"],"kind":"relation","facts":["учащийся на занятиях","обучающийся человек","ученик учебного заведения"]},
 "L-K01-007":{"scenes":["курс: человек, ведущий урок","английский: преподаватель языка","школа: работник, обучающий класс"],"item":"преподаватель","other":"учащийся","wrong":"student","alternatives":[],"kind":"relation","facts":["человек, ведущий урок","преподаватель языка","работник, обучающий класс"]},
 "L-K03-009":{"scenes":["семья: супруг женщины","знакомство: супруг в семье","семейная схема: супруг в семье"],"item":"муж","other":"брат","wrong":"brother","alternatives":[],"kind":"relation","facts":["супруг женщины","супруг в семье","супруг в семье"]},
 "L-K03-010":{"scenes":["семья: супруга мужчины","знакомство: супруга в семье","семейная схема: супруга в семье"],"item":"жена","other":"сестра","wrong":"sister","alternatives":[],"kind":"relation","facts":["супруга мужчины","супруга в семье","супруга в семье"]},
 "L-K09-005":{"scenes":["учебная клиника: медработник, ухаживающий за пациентами","больница: медработник по уходу","клиника: медбрат по уходу"],"item":"медсестра или медбрат","other":"врач","wrong":"doctor","alternatives":[],"kind":"relation","facts":["медработник, ухаживающий за пациентами","медработник по уходу","медбрат по уходу"]},
 "L-K12-026":{"scenes":["подарок: цветущее растение","дом: цветок в вазе","сад: цветок на клумбе"],"item":"цветок","other":"дерево","wrong":"tree","alternatives":[],"kind":"object","facts":["цветущее растение","цветок в вазе","цветок на клумбе"]},
 "L-K13-004":{"scenes":["гости: человек, принимающий гостей","вечеринка: хозяин вечеринки","встреча: хозяин, встречающий приглашённых"],"item":"хозяин, принимающий гостей","other":"гость","wrong":"guest","alternatives":[],"kind":"relation","facts":["человек, принимающий гостей","хозяин вечеринки","хозяин, встречающий приглашённых"]},
 "L-K13-010":{"scenes":["дом: бельё, которое надо постирать","быт: домашнее бельё для стирки","корзина: бельё для стирки"],"item":"бельё для стирки","other":"еда","wrong":"food","alternatives":["washing"],"kind":"association","facts":["бельё, которое надо постирать","домашнее бельё для стирки","бельё для стирки"]},
 "L-Z02-001":{"scenes":["переезд: картонная ёмкость для вещей","подарок: коробка для подарка","переезд: коробка с вещами"],"item":"коробка","other":"сумка","wrong":"bag","alternatives":[],"kind":"object","facts":["картонная ёмкость для вещей","коробка для подарка","коробка с вещами"]},
 "L-Z02-002":{"scenes":["семья: несовершеннолетний ребёнок","знакомство: ребёнок в семье","парк: ребёнок в семье на прогулке"],"item":"ребёнок","other":"родитель","wrong":"parent","alternatives":[],"kind":"relation","facts":["несовершеннолетний ребёнок","ребёнок в семье","ребёнок в семье на прогулке"]},
 "L-Z02-005":{"scenes":["дом: прибор, показывающий время","комната: настенные часы","стол: часы на столе"],"item":"часы","other":"лампа","wrong":"lamp","alternatives":[],"kind":"object","facts":["прибор, показывающий время","настенные часы","часы на столе"]},
 "L-Z02-007":{"scenes":["поездка: еда как общая категория","сумка: продукты питания","поездка: еда на дорогу"],"item":"еда","other":"одежда","wrong":"clothes","alternatives":[],"kind":"object","facts":["еда как общая категория","продукты питания","еда на дорогу"]},
 "L-U03-005":{"scenes":["курс: обращение, требующее ответа","учёба: вопрос преподавателю","анкета: вопрос в анкете"],"item":"вопрос","other":"ответ","wrong":"answer","alternatives":[],"kind":"association","facts":["обращение, требующее ответа","вопрос преподавателю","вопрос в анкете"]},
 "L-U03-006":{"scenes":["общение: текст, отправленный другу","телефон: сообщение в телефоне","гостиница: короткое сообщение от отеля"],"item":"сообщение","other":"вопрос","wrong":"question","alternatives":[],"kind":"association","facts":["текст, отправленный другу","сообщение в телефоне","короткое сообщение от отеля"]},
 "L-U03-008":{"scenes":["учёба: стол для письма","курс: рабочий стол ученика","гостиница: рабочая стойка администратора"],"item":"письменный стол","other":"стул","wrong":"chair","alternatives":[],"kind":"object","facts":["стол для письма","рабочий стол ученика","рабочая стойка администратора"],"expanded":["writing desk"]},
 "L-U03-009":{"scenes":["одежда: часть одежды для руки","магазин: рукав куртки","дом: рукав рубашки"],"item":"рукав","other":"воротник","wrong":"collar","alternatives":[],"kind":"object","facts":["часть одежды для руки","рукав куртки","рукав рубашки"]},
 "L-U03-010":{"scenes":["семья: годовщина рождения человека","друзья: день рождения друга","праздник: дата рождения"],"item":"день рождения","other":"встреча","wrong":"meeting","alternatives":[],"kind":"association","facts":["годовщина рождения человека","день рождения друга","дата рождения"]},
 "L-U03-011":{"scenes":["учёба: организованная программа занятий","английский: курс языка","расписание: учебный курс"],"item":"курс обучения","other":"урок","wrong":"lesson","alternatives":[],"kind":"association","facts":["организованная программа занятий","курс языка","учебный курс"]},
 "L-U03-015":{"scenes":["досуг: кинопроизведение","кино: фильм в кинотеатре","дом: фильм для просмотра"],"item":"фильм","other":"книга","wrong":"book","alternatives":["movie"],"kind":"association","facts":["кинопроизведение","фильм в кинотеатре","фильм для просмотра"]},
 "L-U03-016":{"scenes":["учёба: задание для выполнения дома","курс: домашняя работа после урока","школа: задание на дом"],"item":"домашнее задание","other":"урок","wrong":"lesson","alternatives":[],"kind":"association","facts":["задание для выполнения дома","домашняя работа после урока","задание на дом"]},
 "L-U03-023":{"scenes":["анкета: бланк с полями","регистрация: форма регистрации","услуга: бланк для заполнения"],"item":"бланк","other":"билет","wrong":"ticket","alternatives":[],"kind":"object","facts":["бланк с полями","форма регистрации","бланк для заполнения"]},
 "L-U03-024":{"scenes":["учёба: одно учебное занятие","английский: занятие по языку","расписание: урок в расписании"],"item":"занятие","other":"курс","wrong":"course","alternatives":["lesson"],"kind":"association","facts":["одно учебное занятие","занятие по языку","урок в расписании"]},
 "L-U03-025":{"scenes":["работа: запланированная деловая встреча","офис: встреча с коллегами","расписание: встреча в офисе"],"item":"встреча","other":"урок","wrong":"lesson","alternatives":[],"kind":"association","facts":["запланированная деловая встреча","встреча с коллегами","встреча в офисе"]},
 "L-U03-030":{"scenes":["дом: отдельный предмет для освещения","стол: настольная лампа","комната: лампа у кровати"],"item":"лампа","other":"часы","wrong":"clock","alternatives":[],"kind":"object","facts":["отдельный предмет для освещения","настольная лампа","лампа у кровати"]},
 "L-U03-034":{"scenes":["услуга: перечисление денег за услугу","бронь: оплата бронирования","поездка: платёж за поездку"],"item":"платёж","other":"скидка","wrong":"discount","alternatives":[],"kind":"association","facts":["перечисление денег за услугу","оплата бронирования","платёж за поездку"]},
 "L-U03-038":{"scenes":["разговор: идея, предложенная другому","встреча: предложение другого времени","поездка: предложение нового маршрута"],"item":"предложение","other":"решение","wrong":"decision","alternatives":[],"kind":"association","facts":["идея, предложенная другому","предложение другого времени","предложение нового маршрута"]},
 "L-U03-039":{"scenes":["аэропорт: задержка вылета","доставка: задержка доставки","встреча: задержка встречи"],"item":"задержка","other":"платёж","wrong":"payment","alternatives":[],"kind":"association","facts":["задержка вылета","задержка доставки","задержка встречи"]},
 "L-U03-041":{"scenes":["карта: путь с конкретными точками движения","поездка: маршрут автобуса","город: маршрут по карте"],"item":"маршрут","other":"место","wrong":"place","alternatives":[],"kind":"association","facts":["путь с конкретными точками движения","маршрут автобуса","маршрут по карте"]},
 "L-U03-042":{"scenes":["работа: организация, ведущая бизнес","офис: фирма работодателя","услуга: компания, предоставляющая услугу"],"item":"компания","other":"магазин","wrong":"shop","alternatives":["firm"],"kind":"association","facts":["организация, ведущая бизнес","фирма работодателя","компания, предоставляющая услугу"]},
 "L-U03-043":{"scenes":["разговор: новая мысль для решения","поездка: идея для поездки","подарок: идея для подарка"],"item":"идея","other":"причина","wrong":"reason","alternatives":[],"kind":"association","facts":["новая мысль для решения","идея для поездки","идея для подарка"]},
 "L-U03-047":{"scenes":["анкета: число прожитых лет человека","регистрация: возраст в анкете","семья: возраст ребёнка"],"item":"возраст","other":"адрес","wrong":"address","alternatives":[],"kind":"record","facts":["число прожитых лет человека","возраст в анкете","возраст ребёнка"]},
 "L-U03-048":{"scenes":["встреча: несколько объединённых людей","учёба: группа учеников","поездка: группа туристов"],"item":"группа","other":"один человек","wrong":"person","alternatives":[],"kind":"association","facts":["несколько объединённых людей","группа учеников","группа туристов"]},
 "L-U03-052":{"scenes":["курс: случай, поясняющий правило","английский: пример употребления","учёба: пример решения"],"item":"пример","other":"правило","wrong":"rule","alternatives":[],"kind":"association","facts":["случай, поясняющий правило","пример употребления","пример решения"]},
 "L-U03-053":{"scenes":["разговор: существование человека в целом","переезд: жизнь в новом городе","быт: повседневная жизнь"],"item":"жизнь","other":"работа","wrong":"job","alternatives":[],"kind":"association","facts":["существование человека в целом","жизнь в новом городе","повседневная жизнь"]},
 "L-U03-054":{"scenes":["досуг: праздничное собрание людей","друзья: вечеринка друзей","дом: вечеринка дома"],"item":"вечеринка","other":"урок","wrong":"lesson","alternatives":[],"kind":"association","facts":["праздничное собрание людей","вечеринка друзей","вечеринка дома"]},

 "L-K12-001":{"scenes":["осмотр: часть тела над шеей","подбор шапки: часть тела под головным убором","карточка: верхняя часть тела с мозгом"],"item":"голова","other":"шея","wrong":"neck","alternatives":[],"kind":"body","facts":["часть тела над шеей","часть тела под головным убором","верхняя часть тела с мозгом"]},
 "L-K12-002":{"scenes":["осмотр: передняя часть головы","зеркало: отражение передней части головы","фотография: передняя часть головы на портрете"],"item":"лицо","other":"голова","wrong":"head","alternatives":[],"kind":"body","facts":["передняя часть головы","отражение передней части головы","передняя часть головы на портрете"]},
 "L-K12-003":{"scenes":["осмотр: орган зрения","портрет: орган зрения под бровью","карточка: один из двух органов зрения"],"item":"глаз","other":"ухо","wrong":"ear","alternatives":[],"kind":"body","facts":["орган зрения","орган зрения под бровью","один из двух органов зрения"]},
 "L-K12-004":{"scenes":["осмотр: орган слуха","наушники: орган под наушником","карточка: орган слуха сбоку головы"],"item":"ухо","other":"глаз","wrong":"eye","alternatives":[],"kind":"body","facts":["орган слуха","орган под наушником","орган слуха сбоку головы"]},
 "L-K12-005":{"scenes":["осмотр: орган обоняния","портрет: часть лица в центре для обоняния","карточка: часть лица над ртом"],"item":"нос","other":"рот","wrong":"mouth","alternatives":[],"kind":"body","facts":["орган обоняния","часть лица в центре для обоняния","часть лица над ртом"]},
 "L-K12-006":{"scenes":["осмотр: часть лица для еды и речи","портрет: отверстие под носом","произношение: часть лица, открываемая для звука"],"item":"рот","other":"нос","wrong":"nose","alternatives":[],"kind":"body","facts":["часть лица для еды и речи","отверстие под носом","часть лица, открываемая для звука"]},
 "L-K12-007":{"scenes":["осмотр: часть руки с пальцами","одежда: часть руки в перчатке","карточка: часть тела, держащая ключ пальцами"],"item":"кисть руки","other":"рука от плеча","wrong":"arm","alternatives":[],"kind":"body","facts":["часть руки с пальцами","часть руки в перчатке","часть тела, держащая ключ пальцами"]},
 "L-K12-008":{"scenes":["осмотр: верхняя конечность от плеча","одежда: конечность в рукаве","карточка: поднятая конечность от плеча"],"item":"рука от плеча","other":"кисть руки","wrong":"hand","alternatives":[],"kind":"body","facts":["верхняя конечность от плеча","конечность в рукаве","поднятая конечность от плеча"]},
 "L-K12-009":{"scenes":["осмотр: нижняя конечность для ходьбы","одежда: конечность в брюках","карточка: конечность от бедра"],"item":"нога","other":"ступня","wrong":"foot","alternatives":[],"kind":"body","facts":["нижняя конечность для ходьбы","конечность в брюках","конечность от бедра"]},
 "L-K12-010":{"scenes":["обувь: часть ноги внутри туфли","одежда: нижняя часть ноги в носке","карточка: часть ноги, соприкасающаяся с полом"],"item":"ступня","other":"нога","wrong":"leg","alternatives":[],"kind":"body","facts":["часть ноги внутри туфли","нижняя часть ноги в носке","часть ноги, соприкасающаяся с полом"]},
 "L-K12-011":{"scenes":["осмотр: волосы на голове как масса","салон: волосы после стрижки","одежда: волосы под шапкой"],"item":"волосы","other":"кожа","wrong":"skin","alternatives":[],"kind":"body","facts":["волосы на голове как масса","волосы после стрижки","волосы под шапкой"]},
 "L-K12-012":{"scenes":["осмотр: один твёрдый элемент для жевания","стоматолог: отдельный зуб","карточка: один элемент в улыбке"],"item":"зуб","other":"язык","wrong":"tongue","alternatives":[],"kind":"body","facts":["один твёрдый элемент для жевания","отдельный зуб","один элемент в улыбке"]},
 "L-K12-029":{"scenes":["знакомство: домашнее животное, которое лает","прогулка: собака на поводке","дом: собака у двери"],"item":"собака","other":"кошка","wrong":"cat","alternatives":[],"kind":"relation","facts":["домашнее животное, которое лает","собака на поводке","собака у двери"]},
 "L-K12-030":{"scenes":["знакомство: животное, которое мяукает","дом: кошка на диване","кормление: кошка у миски"],"item":"кошка","other":"собака","wrong":"dog","alternatives":[],"kind":"relation","facts":["животное, которое мяукает","кошка на диване","кошка у миски"]},
 "L-K12-031":{"scenes":["знакомство: домашнее пернатое животное","двор: приручённая птица на ветке","питомец: выпущенная полетать птица"],"item":"птица","other":"кошка","wrong":"cat","alternatives":[],"kind":"relation","facts":["домашнее пернатое животное","приручённая птица на ветке","выпущенная полетать птица"]},
 "L-K12-032":{"scenes":["знакомство: животное для верховой езды","пастбище: лошадь на выпасе","конюшня: лошадь у стойла"],"item":"лошадь","other":"собака","wrong":"dog","alternatives":[],"kind":"relation","facts":["животное для верховой езды","лошадь на выпасе","лошадь у стойла"]},
 "L-E07-003":{"scenes":["аренда: владелец, сдающий жильё","платёж: хозяин, получающий арендную плату","договор: сторона, предоставляющая жильё"],"item":"арендодатель","other":"арендатор","wrong":"tenant","alternatives":[],"kind":"relation","facts":["владелец, сдающий жильё","хозяин, получающий арендную плату","сторона, предоставляющая жильё"]},
 "L-E07-005":{"scenes":["аренда: подписанное соглашение о жилье","услуга: юридическое соглашение на работы","сверка: документ с условиями между сторонами"],"item":"договор","other":"залог","wrong":"deposit","alternatives":["agreement"],"kind":"association","facts":["подписанное соглашение о жилье","юридическое соглашение на работы","документ с условиями между сторонами"]},
 "L-E07-006":{"scenes":["аренда: возвратная сумма за жильё","сверка: гарантия сохранности квартиры","прокат: сумма в обеспечение сохранности вещи"],"item":"залог","other":"арендная плата","wrong":"rent","alternatives":[],"kind":"association","facts":["возвратная сумма за жильё","гарантия сохранности квартиры","сумма в обеспечение сохранности вещи"],"expanded":["security deposit"]},
 "L-E07-007":{"scenes":["услуги: назначенный визит к мастеру","салон: запланированная запись","сверка: согласованное время приёма"],"item":"запись на услугу","other":"договор","wrong":"contract","alternatives":[],"kind":"association","facts":["назначенный визит к мастеру","запланированная запись","согласованное время приёма"]},
 "L-K07-002":{"scenes":["поездка: городская машина для многих пассажиров","расписание: автобус городского маршрута","остановка: автобус, на котором предстоит ехать"],"item":"автобус","other":"поезд","wrong":"train","alternatives":[],"kind":"association","facts":["городская машина для многих пассажиров","автобус городского маршрута","автобус, на котором предстоит ехать"]},
 "L-K07-003":{"scenes":["поездка: состав вагонов на рельсах","вокзал: поезд на платформе","расписание: железнодорожный состав"],"item":"поезд","other":"автобус","wrong":"bus","alternatives":[],"kind":"association","facts":["состав вагонов на рельсах","поезд на платформе","железнодорожный состав"]},
 "L-K07-004":{"scenes":["поездка: заказанная машина с водителем","гостиница: такси у входа","сверка: машина, заказанная для поездки"],"item":"такси","other":"автобус","wrong":"bus","alternatives":["cab"],"kind":"association","facts":["заказанная машина с водителем","такси у входа","машина, заказанная для поездки"]},
 "L-K07-005":{"scenes":["маршрут: место ожидания автобуса","расписание: остановка с табличкой времени","парк: остановка рядом со входом"],"item":"автобусная остановка","other":"железнодорожная платформа","wrong":"platform","alternatives":[],"kind":"association","facts":["место ожидания автобуса","остановка с табличкой времени","остановка рядом со входом"]},
 "L-K07-006":{"scenes":["вокзал: площадка вдоль путей","табло: платформа номер два","посадка: место ожидания поезда"],"item":"платформа","other":"автобусная остановка","wrong":"bus stop","alternatives":[],"kind":"association","facts":["площадка вдоль путей","платформа номер два","место ожидания поезда"]},
 "L-K09-002":{"scenes":["работа: должность в компании","поиск: работа, на которую подана заявка","сверка: должность, указанная в профиле"],"item":"работа, должность","other":"офис","wrong":"office","alternatives":[],"kind":"association","facts":["должность в компании","работа, на которую подана заявка","должность, указанная в профиле"]},
 "L-K09-003":{"scenes":["работа: помещение для сотрудников","компания: офис на этаже","сверка: помещение с рабочими столами"],"item":"офис","other":"должность","wrong":"job","alternatives":[],"kind":"association","facts":["помещение для сотрудников","офис на этаже","помещение с рабочими столами"]},
 "L-K09-004":{"scenes":["поездка: человек, управляющий автомобилем","такси: водитель заказанной машины","автобус: человек за рулём"],"item":"водитель","other":"пассажир","wrong":"passenger","alternatives":[],"kind":"relation","facts":["человек, управляющий автомобилем","водитель заказанной машины","человек за рулём"]},
 "L-K13-002":{"scenes":["встреча: сообщение с просьбой прийти на праздник","ужин: приглашение на вечер","сверка: сообщение с приглашением на встречу"],"item":"приглашение","other":"подарок","wrong":"present","alternatives":[],"kind":"association","facts":["сообщение с просьбой прийти на праздник","приглашение на вечер","сообщение с приглашением на встречу"]},
 "L-K13-006":{"scenes":["встреча: неожиданное приятное событие","праздник: неожиданный подарок","друзья: неожиданная встреча"],"item":"сюрприз","other":"план","wrong":"plan","alternatives":[],"kind":"association","facts":["неожиданное приятное событие","неожиданный подарок","неожиданная встреча"]},
 "L-K13-007":{"scenes":["праздник: вещь, которую дарят","гости: подарок в коробке","день рождения: подаренная вещь"],"item":"подарок","other":"приглашение","wrong":"invitation","alternatives":["gift"],"kind":"association","facts":["вещь, которую дарят","подарок в коробке","подаренная вещь"]},

 "L-K01-002":{"scenes":["служба доставки: улица и номер дома доставки","анкета жильца: почтовые данные квартиры","повторное оформление: данные места проживания"],"item":"адрес проживания","other":"номер телефона","wrong":"phone number","alternatives":[],"kind":"record","facts":["улица и номер дома доставки","почтовые данные квартиры","данные места проживания"]},
 "L-K01-003":{"scenes":["знакомство: цифры для звонка другу","анкета: контактный номер","поездка: контактный номер пассажира для такси"],"item":"номер для телефонного звонка","other":"адрес","wrong":"address","alternatives":["telephone number"],"kind":"record","facts":["цифры для звонка другу","контактный номер","контактный номер пассажира для такси"]},
 "L-K01-004":{"scenes":["знакомство: приятель, с которым давно общаются","разговор в городе: человек, с которым дружат","гости: друг, пришедший в гости"],"item":"близкий знакомый, не родственник","other":"сосед","wrong":"neighbour","alternatives":[],"kind":"relation","facts":["приятель, с которым давно общаются","человек, с которым дружат","друг, пришедший в гости"]},
 "L-K01-005":{"scenes":["знакомство: жилец соседней квартиры","район: житель соседнего дома","встреча: сосед по улице"],"item":"человек, живущий рядом","other":"друг","wrong":"friend","alternatives":[],"kind":"relation","facts":["жилец соседней квартиры","житель соседнего дома","сосед по улице"]},
 "L-K03-001":{"scenes":["семейное знакомство: женщина, воспитавшая ребёнка как мать","разговор о семье друга: мать в семье","семейная схема: мать человека в семейной схеме"],"item":"мать","other":"сестра","wrong":"sister","alternatives":["mum","mom"],"kind":"relation","facts":["женщина, воспитавшая ребёнка как мать","мать в семье","мать человека в семейной схеме"]},
 "L-K03-002":{"scenes":["семейное знакомство: мужчина-родитель","разговор о семье друга: отец в семье","семейная схема: отец человека в семейной схеме"],"item":"отец","other":"брат","wrong":"brother","alternatives":["dad"],"kind":"relation","facts":["мужчина-родитель","отец в семье","отец человека в семейной схеме"]},
 "L-K03-003":{"scenes":["семейное знакомство: один из родителей","анкета курса: родитель учащегося","семейная схема: взрослый, являющийся родителем ребёнка"],"item":"родитель","other":"ребёнок","wrong":"child","alternatives":[],"kind":"relation","facts":["один из родителей","родитель учащегося","взрослый, являющийся родителем ребёнка"]},
 "L-K03-004":{"scenes":["семейное знакомство: девочка с общими родителями","разговор о семье: сестра в семейной схеме","семейная схема: взрослая сестра человека в семейной схеме"],"item":"сестра","other":"мать","wrong":"mother","alternatives":[],"kind":"relation","facts":["девочка с общими родителями","сестра в семейной схеме","взрослая сестра человека в семейной схеме"]},
 "L-K03-005":{"scenes":["семейное знакомство: мальчик с общими родителями","разговор о семье: брат в семейной схеме","семейная схема: взрослый брат человека в семейной схеме"],"item":"брат","other":"отец","wrong":"father","alternatives":[],"kind":"relation","facts":["мальчик с общими родителями","брат в семейной схеме","взрослый брат человека в семейной схеме"]},
 "L-K03-007":{"scenes":["семейное знакомство: сын по отношению к родителю","разговор о семье: сын в семейной схеме","семейная схема: сын человека в семейной схеме"],"item":"сын","other":"дочь","wrong":"daughter","alternatives":[],"kind":"relation","facts":["сын по отношению к родителю","сын в семейной схеме","сын человека в семейной схеме"]},
 "L-K03-008":{"scenes":["семейное знакомство: дочь по отношению к родителю","разговор о семье: дочь в семейной схеме","семейная схема: дочь человека в семейной схеме"],"item":"дочь","other":"сын","wrong":"son","alternatives":[],"kind":"relation","facts":["дочь по отношению к родителю","дочь в семейной схеме","дочь человека в семейной схеме"]},
 "L-K03-011":{"scenes":["семейное знакомство: группа близких родственников","анкета: семейная группа в анкете","семейная схема: родители и дети человека в семейной схеме"],"item":"семья","other":"друзья","wrong":"friends","alternatives":[],"kind":"relation","facts":["группа близких родственников","семейная группа в анкете","родители и дети человека в семейной схеме"]},

 "L-A04-002":{"scenes":["стойка регистрации / Запланированный перелёт в Рим","личная карточка пассажира / Один перелёт из Парижа","сверка после перелёта / Авиарейс на табло"],"item":"авиарейс по билету","other":"номер комнаты","wrong":"room number","alternatives":[]},
 "L-A04-003":{"scenes":["стойка регистрации / Номер выхода к посадке","личная карточка пассажира / Пункт прохода к самолёту","сверка после перелёта / Выход для конкретной группы пассажиров"],"item":"выход на посадку по билету","other":"номер места","wrong":"seat number","alternatives":[]},
 "L-A04-004":{"scenes":["стойка регистрации / Документ для прохода к посадке","личная карточка пассажира / Электронный талон с местом","сверка после перелёта / Бумажный талон перед входом в самолёт"],"item":"посадочный талон","other":"паспорт","wrong":"passport","alternatives":[]},
 "L-A04-005":{"scenes":["стойка регистрации / Место пассажира 12","личная карточка пассажира / Кресло в салоне","сверка после перелёта / Место в ряду автобуса"],"item":"место пассажира в салоне","other":"выход на посадку","wrong":"gate","alternatives":[]},
 "L-A04-006":{"scenes":["стойка регистрации / Кресло рядом с иллюминатором","личная карточка пассажира / Место с видом наружу","сверка после перелёта / Крайнее кресло у окна самолёта"],"item":"место пассажира у окна","other":"место у прохода","wrong":"aisle seat","alternatives":[]},
 "L-A04-007":{"scenes":["стойка регистрации / Кресло рядом с проходом","личная карточка пассажира / Место, откуда легко выйти в проход","сверка после перелёта / Крайнее кресло у центрального прохода"],"item":"место пассажира у прохода","other":"место у окна","wrong":"window seat","alternatives":[]},
 "L-A04-010":{"scenes":["стойка регистрации / Все сумки пассажира как багаж","личная карточка пассажира / Вещи в багаже, не одна сумка","сверка после перелёта / Багаж на ленте как общая категория"],"item":"багаж пассажира","other":"посадочный талон","wrong":"boarding pass","alternatives":["baggage"]},
 "L-K04-001":{"scenes":["гостиница: инвентарь личных вещей / Предмет, раскрываемый над головой от дождя","карточка гостя: отдельное помещение или предмет / Складная защита от дождя","гостиница: повторная сверка / Предмет, который берут на дождливую прогулку"],"item":"зонт от дождя","other":"пальто","wrong":"coat","alternatives":[]},
 "L-K04-006":{"scenes":["гостиница: инвентарь личных вещей / Подвижная створка входа","карточка гостя: отдельное помещение или предмет / Дверь комнаты","гостиница: повторная сверка / Створка шкафа для открытия"],"item":"дверь помещения","other":"окно","wrong":"window","alternatives":[]},
 "L-K04-007":{"scenes":["гостиница: инвентарь личных вещей / Стеклянный проём в стене","карточка гостя: отдельное помещение или предмет / Окно для света","гостиница: повторная сверка / Окно у кровати"],"item":"окно в стене","other":"дверь","wrong":"door","alternatives":[]},
 "L-K04-009":{"scenes":["гостиница: инвентарь личных вещей / Мебель для сидения одного человека","карточка гостя: отдельное помещение или предмет / Стул у стола","гостиница: повторная сверка / Стул в зале ожидания"],"item":"стул для одного человека","other":"кровать","wrong":"bed","alternatives":[]},
 "L-K04-010":{"scenes":["гостиница: инвентарь личных вещей / Мебель для сна","карточка гостя: отдельное помещение или предмет / Кровать в гостинице","гостиница: повторная сверка / Кровать в спальне"],"item":"кровать для сна","other":"стул","wrong":"chair","alternatives":[]},
 "L-K04-013":{"scenes":["гостиница: инвентарь личных вещей / Ткань для вытирания тела","карточка гостя: отдельное помещение или предмет / Полотенце для рук","гостиница: повторная сверка / Полотенце после душа"],"item":"полотенце для вытирания","other":"рубашка","wrong":"shirt","alternatives":[]},
 "L-K04-015":{"scenes":["гостиница: инвентарь личных вещей / Уровень здания с помещениями","карточка гостя: отдельное помещение или предмет / Этаж номер три","гостиница: повторная сверка / Уровень гостиницы, где находится комната"],"item":"этаж проживания","other":"номер комнаты","wrong":"room number","alternatives":[]},
 "L-K04-002":{"scenes":["жильё: личные принадлежности / Письменный инструмент с чернилами","карточка помещения / Ручка для заполнения бланка","повторный бытовой запрос / Предмет для подписи"],"item":"ручка с чернилами","other":"карандаш","wrong":"pencil","alternatives":[]},
 "L-K04-003":{"scenes":["жильё: личные принадлежности / Книжка с пустыми страницами для заметок","карточка помещения / Блокнот для списка покупок","повторный бытовой запрос / Тетрадь для записи адреса"],"item":"блокнот для записей","other":"ручка","wrong":"pen","alternatives":[]},
 "L-K04-008":{"scenes":["жильё: личные принадлежности / Мебель с плоской поверхностью для еды","карточка помещения / Стол для работы","повторный бытовой запрос / Стол у окна"],"item":"стол с плоской поверхностью","other":"стул","wrong":"chair","alternatives":[]},
 "L-K04-011":{"scenes":["жильё: личные принадлежности / Помещение для мытья и умывания","карточка помещения / Ванная комната квартиры","повторный бытовой запрос / Помещение с душем и раковиной"],"item":"ванная комната","other":"кухня","wrong":"kitchen","alternatives":[]},
 "L-K04-012":{"scenes":["жильё: личные принадлежности / Устройство, подающее воду сверху для мытья","карточка помещения / Душ в гостинице","повторный бытовой запрос / Душ после спорта"],"item":"душ с подачей воды сверху","other":"ванна","wrong":"bath","alternatives":[]},
 "L-K04-014":{"scenes":["жильё: личные принадлежности / Помещение для приготовления еды","карточка помещения / Кухня квартиры","повторный бытовой запрос / Кухня с плитой"],"item":"кухня для приготовления еды","other":"ванная комната","wrong":"bathroom","alternatives":[]},
 "L-K05-001":{"scenes":["кафе: индивидуальный заказ / Прозрачная жидкость для питья","стол: личная порция / Вода в стакане","кафе: сверка отдельного заказа / Вода в бутылке"],"item":"вода как напиток","other":"сок","wrong":"juice","alternatives":[]},
 "L-K05-004":{"scenes":["кафе: индивидуальный заказ / Белый молочный напиток","стол: личная порция / Молоко в кофе","кафе: сверка отдельного заказа / Молоко для каши"],"item":"молоко","other":"вода","wrong":"water","alternatives":[]},
 "L-K05-007":{"scenes":["кафе: индивидуальный заказ / Белые крупинки для гарнира","стол: личная порция / Рис в миске","кафе: сверка отдельного заказа / Рис к рыбе"],"item":"рис как еда","other":"картофель","wrong":"potato","alternatives":[]},
 "L-K05-015":{"scenes":["кафе: индивидуальный заказ / Круглый фрукт, растущий на яблоне","стол: личная порция / Яблоко для перекуса","кафе: сверка отдельного заказа / Яблоко в корзине"],"item":"яблоко","other":"апельсин","wrong":"orange","alternatives":[]},
 "L-K05-017":{"scenes":["кафе: индивидуальный заказ / Блюдо из нарезанных овощей","стол: личная порция / Салат на обед","кафе: сверка отдельного заказа / Салат в меню"],"item":"салат как блюдо","other":"суп","wrong":"soup","alternatives":[]},
 "L-K05-018":{"scenes":["кафе: индивидуальный заказ / Два ломтика хлеба с начинкой","стол: личная порция / Бутерброд для дороги","кафе: сверка отдельного заказа / Сэндвич в кафе"],"item":"сэндвич с начинкой","other":"салат","wrong":"salad","alternatives":[]},
 "L-K05-005":{"scenes":["магазин: личная корзина / Напиток из отжатых фруктов","заказ: продукт конкретного покупателя / Апельсиновый сок","кафе: отдельная порция при повторном визите / Яблочный сок"],"item":"фруктовый сок","other":"молоко","wrong":"milk","alternatives":[]},
 "L-K05-006":{"scenes":["магазин: личная корзина / Печёный продукт из муки для бутерброда","заказ: продукт конкретного покупателя / Буханка хлеба","кафе: отдельная порция при повторном визите / Ломтик хлеба"],"item":"хлеб","other":"сыр","wrong":"cheese","alternatives":[]},
 "L-K05-008":{"scenes":["магазин: личная корзина / Продукт в скорлупе от курицы","заказ: продукт конкретного покупателя / Яйцо для завтрака","кафе: отдельная порция при повторном визите / Яйцо для омлета"],"item":"одно яйцо","other":"яблоко","wrong":"apple","alternatives":[]},
 "L-K05-009":{"scenes":["магазин: личная корзина / Молочный продукт для бутерброда","заказ: продукт конкретного покупателя / Ломтик сыра","кафе: отдельная порция при повторном визите / Тёртый сыр"],"item":"сыр","other":"хлеб","wrong":"bread","alternatives":[]},
 "L-K05-010":{"scenes":["магазин: личная корзина / Мясо как общая категория еды","заказ: продукт конкретного покупателя / Мясной продукт, не рыба","кафе: отдельная порция при повторном визите / Категория животной пищи"],"item":"мясо как пища","other":"рыба","wrong":"fish","alternatives":[]},
 "L-K05-011":{"scenes":["магазин: личная корзина / Рыба как продукт для ужина","заказ: продукт конкретного покупателя / Рыба на прилавке","кафе: отдельная порция при повторном визите / Рыбное блюдо как продукт"],"item":"рыба как пища","other":"мясо","wrong":"meat","alternatives":[]},
 "L-K05-012":{"scenes":["магазин: личная корзина / Куриное мясо для обеда","заказ: продукт конкретного покупателя / Курица в супе","кафе: отдельная порция при повторном визите / Мясо курицы в меню"],"item":"куриное мясо","other":"рыба","wrong":"fish","alternatives":[]},
 "L-K05-013":{"scenes":["магазин: личная корзина / Яблоки и бананы как категория","заказ: продукт конкретного покупателя / Фрукты в корзине","кафе: отдельная порция при повторном визите / Сладкие плоды как категория"],"item":"фрукты как категория продуктов","other":"овощи","wrong":"vegetables","alternatives":[]},
 "L-K05-016":{"scenes":["магазин: личная корзина / Жидкое первое блюдо","заказ: продукт конкретного покупателя / Суп в глубокой тарелке","кафе: отдельная порция при повторном визите / Суп на обед"],"item":"суп","other":"салат","wrong":"salad","alternatives":[]},
 "L-K05-019":{"scenes":["магазин: личная корзина / Первый утренний приём пищи","заказ: продукт конкретного покупателя / Приём пищи после пробуждения","кафе: отдельная порция при повторном визите / Утренний приём пищи в отеле"],"item":"утренний приём пищи","other":"обед","wrong":"lunch","alternatives":[]},
 "L-K05-020":{"scenes":["магазин: личная корзина / Дневной приём пищи","заказ: продукт конкретного покупателя / Обед в рабочий перерыв","кафе: отдельная порция при повторном визите / Обед в кафе в полдень"],"item":"дневной приём пищи","other":"ужин","wrong":"dinner","alternatives":[]},
 "L-K05-021":{"scenes":["магазин: личная корзина / Вечерний основной приём пищи","заказ: продукт конкретного покупателя / Ужин после работы","кафе: отдельная порция при повторном визите / Ужин в ресторане вечером"],"item":"вечерний приём пищи","other":"завтрак","wrong":"breakfast","alternatives":[]},
 "L-K05-022":{"scenes":["магазин: личная корзина / Список блюд и цен","заказ: продукт конкретного покупателя / Меню на столе кафе","кафе: отдельная порция при повторном визите / Перечень доступных блюд"],"item":"меню для выбора блюд","other":"счёт","wrong":"bill","alternatives":[]},
 "L-K05-023":{"scenes":["магазин: личная корзина / Британское слово для ресторанного счёта","заказ: продукт конкретного покупателя / Счёт в лондонском кафе","кафе: отдельная порция при повторном визите / Документ к оплате в британском ресторане"],"item":"счёт к оплате в ресторане","other":"меню","wrong":"menu","alternatives":["check"]},
 "L-K05-024":{"scenes":["магазин: личная корзина / Небольшой сосуд с ручкой для горячего напитка","заказ: продукт конкретного покупателя / Чашка чая","кафе: отдельная порция при повторном визите / Чашка кофе"],"item":"чашка с ручкой","other":"стакан","wrong":"glass","alternatives":[]},
 "L-K05-025":{"scenes":["магазин: личная корзина / Сосуд для воды без ручки","заказ: продукт конкретного покупателя / Стакан сока","кафе: отдельная порция при повторном визите / Стакан воды"],"item":"стакан для напитка","other":"бутылка","wrong":"bottle","alternatives":[]},
 "L-K05-026":{"scenes":["магазин: личная корзина / Сосуд с узким горлышком","заказ: продукт конкретного покупателя / Бутылка воды","кафе: отдельная порция при повторном визите / Бутылка сока"],"item":"бутылка с узким горлышком","other":"чашка","wrong":"cup","alternatives":[]},
 "L-K08-001":{"scenes":["магазин: личная вещь для примерки / Длинная верхняя одежда для холода","одежда на отдельной вешалке / Пальто на вешалке","магазин: сверка принадлежности / Зимнее пальто"],"item":"длинное пальто","other":"куртка","wrong":"jacket","alternatives":[]},
 "L-K08-002":{"scenes":["магазин: личная вещь для примерки / Короткая верхняя одежда с рукавами","одежда на отдельной вешалке / Куртка на молнии","магазин: сверка принадлежности / Лёгкая куртка"],"item":"куртка","other":"пальто","wrong":"coat","alternatives":[]},
 "L-K08-005":{"scenes":["магазин: данные заказа покупателя / Обозначение величины одежды","касса: сверка принадлежности / Размер обуви 40","повторная покупка: отдельный факт / Размер куртки"],"item":"размер одежды","other":"цвет","wrong":"colour","alternatives":[]},
 "L-K08-006":{"scenes":["магазин: данные заказа покупателя / Характеристика красного или синего","касса: сверка принадлежности / Цвет сумки","повторная покупка: отдельный факт / Цвет пальто"],"item":"цвет одежды","other":"размер","wrong":"size","alternatives":["color"]},
 "L-K08-007":{"scenes":["магазин: данные заказа покупателя / Физические деньги для оплаты","касса: сверка принадлежности / Наличные в кошельке","повторная покупка: отдельный факт / Банкноты и монеты"],"item":"наличные деньги","other":"банковская карта","wrong":"card","alternatives":[]},
 "L-K08-008":{"scenes":["магазин: данные заказа покупателя / Пластиковое средство оплаты","касса: сверка принадлежности / Банковская карта","повторная покупка: отдельный факт / Карта для терминала"],"item":"банковская карта для оплаты","other":"наличные","wrong":"cash","alternatives":[]},
 "L-K08-009":{"scenes":["магазин: данные заказа покупателя / Документ после оплаты покупки","касса: сверка принадлежности / Кассовый чек","повторная покупка: отдельный факт / Чек за одежду"],"item":"кассовый чек","other":"меню","wrong":"menu","alternatives":[]},
 "L-K12-037":{"scenes":["жильё: предмет на карточке хозяина / Британское название отдельного жилья в многоквартирном доме","квартира: отдельный инвентарь / Квартира в Лондоне","жильё: повторная проверка / Квартира на третьем этаже"],"item":"квартира в многоквартирном доме","other":"отдельный дом","wrong":"house","alternatives":["apartment"]},
 "L-K12-038":{"scenes":["жильё: предмет на карточке хозяина / Отдельное здание для проживания","квартира: отдельный инвентарь / Дом с крышей","жильё: повторная проверка / Дом у дороги"],"item":"отдельный жилой дом","other":"квартира","wrong":"flat","alternatives":[]},
 "L-K12-039":{"scenes":["жильё: предмет на карточке хозяина / Вертикальная поверхность комнаты","квартира: отдельный инвентарь / Стена с картиной","жильё: повторная проверка / Стена между помещениями"],"item":"стена комнаты","other":"окно","wrong":"window","alternatives":[]},
 "L-K12-040":{"scenes":["жильё: предмет на карточке хозяина / Изображение на стене","квартира: отдельный инвентарь / Фотография в рамке","жильё: повторная проверка / Картинка в книге"],"item":"картинка или фотография","other":"зеркало","wrong":"mirror","alternatives":[]},
 "L-K12-042":{"scenes":["жильё: предмет на карточке хозяина / Мягкая мебель для нескольких сидящих","квартира: отдельный инвентарь / Диван в гостиной","жильё: повторная проверка / Диван у стены"],"item":"диван","other":"кровать","wrong":"bed","alternatives":["couch"]},
 "L-K12-044":{"scenes":["жильё: предмет на карточке хозяина / Холодильный шкаф для продуктов","квартира: отдельный инвентарь / Холодильник на кухне","жильё: повторная проверка / Холодильник с молоком"],"item":"холодильник","other":"плита","wrong":"stove","alternatives":["refrigerator"]},
 "L-K12-045":{"scenes":["жильё: предмет на карточке хозяина / Плоская посуда для еды","квартира: отдельный инвентарь / Тарелка с салатом","жильё: повторная проверка / Тарелка на столе"],"item":"тарелка","other":"чашка","wrong":"cup","alternatives":[]},
 "L-K12-046":{"scenes":["жильё: предмет на карточке хозяина / Прибор с углублением для супа","квартира: отдельный инвентарь / Ложка для чая","жильё: повторная проверка / Ложка рядом с тарелкой"],"item":"ложка","other":"вилка","wrong":"fork","alternatives":[]},
 "L-K12-047":{"scenes":["жильё: предмет на карточке хозяина / Прибор с зубцами для еды","квартира: отдельный инвентарь / Вилка для салата","жильё: повторная проверка / Вилка рядом с ножом"],"item":"вилка","other":"ложка","wrong":"spoon","alternatives":[]},
 "L-K12-013":{"scenes":["знакомство: личная вещь / Предмет одежды для головы","карточка одежды знакомого / Шляпа с полями","повторная сверка личных вещей / Головной убор от солнца"],"item":"головной убор с полями","other":"шарф","wrong":"scarf","alternatives":[]},
 "L-K12-014":{"scenes":["знакомство: личная вещь / Цельная женская одежда с юбочной частью","карточка одежды знакомого / Платье на вешалке","повторная сверка личных вещей / Платье для праздника"],"item":"платье","other":"юбка","wrong":"skirt","alternatives":[]},
 "L-K12-015":{"scenes":["знакомство: личная вещь / Одежда от талии без отдельных штанин","карточка одежды знакомого / Юбка до колена","повторная сверка личных вещей / Юбка в магазине"],"item":"юбка","other":"платье","wrong":"dress","alternatives":[]},
 "L-K12-016":{"scenes":["знакомство: личная вещь / Один предмет одежды на ступню","карточка одежды знакомого / Носок под обувью","повторная сверка личных вещей / Один из двух носков"],"item":"один носок","other":"ботинок","wrong":"shoe","alternatives":[]},
 "L-K13-011":{"scenes":["жильё: список личных вещей / Машина для стирки белья","квартира: отдельный предмет хозяина / Бытовой прибор для одежды","ремонт: сверка инвентаря / Машина с барабаном для стирки"],"item":"стиральная машина","other":"посудомоечная машина","wrong":"dishwasher","alternatives":[]},
 "L-K13-012":{"scenes":["жильё: список личных вещей / Прибор для мытья посуды","квартира: отдельный предмет хозяина / Машина для тарелок и чашек","ремонт: сверка инвентаря / Кухонная машина для посуды"],"item":"посудомоечная машина","other":"стиральная машина","wrong":"washing machine","alternatives":[]},
 "L-K13-013":{"scenes":["жильё: список личных вещей / Прибор для всасывания пыли","квартира: отдельный предмет хозяина / Пылесос для ковра","ремонт: сверка инвентаря / Пылесос для пола"],"item":"пылесос","other":"стиральная машина","wrong":"washing machine","alternatives":[]},
 "L-K13-014":{"scenes":["жильё: список личных вещей / Горизонтальная поверхность для хранения книг","квартира: отдельный предмет хозяина / Полка в шкафу","ремонт: сверка инвентаря / Полка на стене"],"item":"полка","other":"выдвижной ящик","wrong":"drawer","alternatives":[]},
 "L-K13-015":{"scenes":["жильё: список личных вещей / Отделение мебели, выдвигаемое наружу","квартира: отдельный предмет хозяина / Ящик письменного стола","ремонт: сверка инвентаря / Выдвижной ящик шкафа"],"item":"выдвижной ящик мебели","other":"полка","wrong":"shelf","alternatives":[]},
 "L-K13-016":{"scenes":["жильё: список личных вещей / Ткань, закрывающая окно","квартира: отдельный предмет хозяина / Занавеска у окна","ремонт: сверка инвентаря / Штора в спальне"],"item":"занавеска у окна","other":"одеяло","wrong":"blanket","alternatives":[]},
 "L-K13-017":{"scenes":["жильё: список личных вещей / Покрывало для тепла во время сна","квартира: отдельный предмет хозяина / Одеяло на кровати","ремонт: сверка инвентаря / Одеяло в холодной комнате"],"item":"одеяло для сна","other":"подушка","wrong":"pillow","alternatives":[]},
 "L-K13-018":{"scenes":["жильё: список личных вещей / Мягкий предмет под головой при сне","квартира: отдельный предмет хозяина / Подушка на кровати","ремонт: сверка инвентаря / Подушка на диване"],"item":"подушка для сна","other":"одеяло","wrong":"blanket","alternatives":[]},
 "L-K13-019":{"scenes":["жильё: список личных вещей / Поверхность, отражающая лицо","квартира: отдельный предмет хозяина / Зеркало в ванной","ремонт: сверка инвентаря / Зеркало в примерочной"],"item":"зеркало","other":"картина","wrong":"picture","alternatives":[]},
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
const sceneFloor={"L-E01-013":12,"L-E01-017":12,"L-E06-009":13,"L-K06-018":7,"L-K13-005":14,"L-U03-001":10,"L-U03-007":10,"L-U03-020":10,"L-U03-021":10,"L-U03-022":10,"L-U03-026":10,"L-U03-027":10,"L-U03-035":16,"L-U03-036":16,"L-U03-037":16,"L-U03-049":16,"L-U03-055":16,"L-H01-002":3,"L-R01-001":3,"L-R01-002":3,"L-D01-001":4,"L-D01-002":4,"L-A04-001":2,"L-A04-008":2,"L-A04-009":2,"L-S01-014":4,"L-K07-001":3,"L-K07-007":3,"L-K07-008":7,"L-K07-009":7,"L-K07-010":7,"L-K07-011":6,"L-K07-012":6,"L-K07-013":7,"L-K07-014":6,"L-K07-015":7,"L-K07-016":7,"L-K07-017":7,"L-K07-018":7,"L-K04-016":4,"L-K12-025":9,"L-K12-027":9,"L-K12-033":9,"L-K12-034":9,"L-K12-035":9,"L-K12-036":9,"L-U03-004":9,"L-U03-017":10,"L-U03-018":10,"L-U03-044":16,"L-U03-045":16,"L-U03-056":11,"L-U06-010":11,"L-U06-011":11,"L-U06-012":11,"L-U06-024":11,"L-H01-003":3,"L-R01-003":3,"L-M01-001":4,"L-M01-003":4,"L-M01-005":4,"L-M01-006":4,"L-M01-007":4,"L-M01-011":4,"L-E03-002":12,"L-S01-011":4,"L-S01-013":4,"L-S01-015":4,"L-E07-004":13,"L-B01-017":17,"L-B01-018":17,"L-B01-019":17,"L-B01-020":17,"L-B01-021":17,"L-B01-022":17,"L-K01-001":5,"L-K01-006":6,"L-K01-007":6,"L-K03-009":6,"L-K03-010":6,"L-K09-005":8,"L-K12-026":9,"L-K13-004":14,"L-K13-010":14,"L-Z02-001":4,"L-Z02-002":4,"L-Z02-005":9,"L-Z02-007":9,"L-U03-005":10,"L-U03-006":10,"L-U03-008":10,"L-U03-009":10,"L-U03-010":10,"L-U03-011":10,"L-U03-015":10,"L-U03-016":5,"L-U03-023":10,"L-U03-024":10,"L-U03-025":10,"L-U03-030":11,"L-U03-034":16,"L-U03-038":16,"L-U03-039":16,"L-U03-041":12,"L-U03-042":16,"L-U03-043":16,"L-U03-047":16,"L-U03-048":16,"L-U03-052":16,"L-U03-053":16,"L-U03-054":16,"L-K12-001":9,"L-K12-002":9,"L-K12-003":9,"L-K12-004":9,"L-K12-005":9,"L-K12-006":9,"L-K12-007":9,"L-K12-008":9,"L-K12-009":9,"L-K12-010":9,"L-K12-011":9,"L-K12-012":9,"L-K12-029":9,"L-K12-030":9,"L-K12-031":9,"L-K12-032":9,"L-E07-003":13,"L-E07-005":13,"L-E07-006":13,"L-E07-007":13,"L-K07-002":4,"L-K07-003":6,"L-K07-004":3,"L-K07-005":7,"L-K07-006":7,"L-K09-002":8,"L-K09-003":8,"L-K09-004":8,"L-K13-002":14,"L-K13-006":14,"L-K13-007":14,"L-K01-002":5,"L-K01-003":5,"L-K01-004":5,"L-K01-005":5,"L-K03-001":6,"L-K03-002":6,"L-K03-003":6,"L-K03-004":6,"L-K03-005":6,"L-K03-007":6,"L-K03-008":6,"L-K03-011":6,"L-A04-002":4,"L-A04-003":4,"L-A04-004":4,"L-A04-005":4,"L-A04-006":4,"L-A04-007":4,"L-A04-010":4,"L-K04-001":4,"L-K04-006":4,"L-K04-007":4,"L-K04-009":4,"L-K04-010":4,"L-K04-013":4,"L-K04-015":4,"L-K04-002":6,"L-K04-003":6,"L-K04-008":6,"L-K04-011":6,"L-K04-012":6,"L-K04-014":6,"L-K05-001":5,"L-K05-004":5,"L-K05-007":5,"L-K05-015":5,"L-K05-017":5,"L-K05-018":5,"L-K05-005":7,"L-K05-006":7,"L-K05-008":7,"L-K05-009":7,"L-K05-010":7,"L-K05-011":7,"L-K05-012":7,"L-K05-013":7,"L-K05-016":7,"L-K05-019":7,"L-K05-020":7,"L-K05-021":7,"L-K05-022":7,"L-K05-023":7,"L-K05-024":7,"L-K05-025":7,"L-K05-026":7,"L-K08-001":7,"L-K08-002":7,"L-K08-005":8,"L-K08-006":8,"L-K08-007":8,"L-K08-008":8,"L-K08-009":8,"L-K12-037":9,"L-K12-038":9,"L-K12-039":9,"L-K12-040":9,"L-K12-042":9,"L-K12-044":9,"L-K12-045":9,"L-K12-046":9,"L-K12-047":9,"L-K12-013":9,"L-K12-014":9,"L-K12-015":9,"L-K12-016":9,"L-K13-011":15,"L-K13-012":15,"L-K13-013":15,"L-K13-014":15,"L-K13-015":15,"L-K13-016":15,"L-K13-017":15,"L-K13-018":15,"L-K13-019":15,"L-T01-002":3,"L-T01-003":3,"L-T01-005":3,"L-T01-011":3,"L-H01-001":4,"L-H01-004":4,"L-H01-005":4,"L-R01-006":5,"L-R01-007":5,"L-M01-010":8,"L-E01-009":12,"L-E01-010":12,"L-E01-012":12,"L-E01-014":13,"L-E01-015":13,"L-E01-016":12,"L-E03-001":13,"L-E03-004":13,"L-E03-007":13,"L-E06-006":14,"L-E06-007":14,'L-T01-001':3,'L-T01-004':6,'L-H01-006':4,'L-H01-009':4,'L-R01-008':5,'L-R01-009':5,'L-R01-010':5,'L-R01-011':5,'L-R01-012':5,'L-R01-013':5,'L-M01-009':8,'L-E03-003':13,'L-E03-005':13,'L-E06-008':14};
const modifiers=[
 {word:'my',key:'L-P06-003',grammar:'G02.my',owner:'Алиса',ownerInstruction:'Алиса говорит о выделенном ей предмете.'},
 {word:'your',key:'L-P06-004',grammar:'G02.your',owner:'собеседник',ownerInstruction:'Алиса говорит с собеседником о предмете, выделенном ему.'},
 {word:'his',key:'L-A06-006',grammar:'G19.his',owner:'Макс',ownerInstruction:'Алиса и собеседник обсуждают предмет, выделенный Максу.'}
];
const placeFrames=[
 {word:'at the',key:'L-A06-003',form:'at',grammar:'G15.at',owner:'текущая точка',ownerInstruction:'Отметь, где сейчас находится герой.'},
 {word:'to the',key:'L-U06-001',form:'to',grammar:'G45.tofrom',owner:'пункт назначения',ownerInstruction:'Отметь, куда направляется герой.'},
 {word:'from the',key:'L-U06-002',form:'from',grammar:'G45.from',owner:'точка отправления',ownerInstruction:'Отметь, откуда вышел герой.'}
];
// Static locative prepositions are chosen for the actual referent, not by a generic rule.
const staticOn=new Set(['L-K07-007','L-K07-008','L-K07-009','L-K12-036']);
const staticIn=new Set(['L-K07-010','L-K12-034','L-U03-045','L-U03-056','L-U06-024']);
function locationFrames(key){
 const base=placeFrames[0];
 const staticFrame=staticOn.has(key)?{...base,word:'on the',key:'L-A06-002',form:'on',grammar:'G15.on'}:staticIn.has(key)?{...base,word:'in the',key:'L-A06-001',form:'in',grammar:'G15.in'}:base;
 return [staticFrame,...placeFrames.slice(1)];
}
export function makePriorityLexicalReference(source,map,route,model){
 const L=new Map(map.lexical.map(x=>[x.key,x])),M=new Map(map.micro.map(x=>[x.id,x]));
 const tasks=[];
 function grammarDep(id,ch,preferred=ch){const g=M.get(id),m=g.channels.includes(ch)?ch:g.channels.includes(preferred)?preferred:g.channels.includes('R')?'R':'L';if(!g.channels.includes(m))throw Error(id+' '+ch+' '+preferred);
  const required=[...g.requiresAll,...(g.requiresAny[0]??[])];return {id,modality:m,prerequisites:Object.fromEntries([...new Set(required)].map(z=>[z,grammarDep(z,m,preferred)]))};}
 for(const [key,r] of Object.entries(reviewed)){
  const s=source.entries.find(x=>x.key===key),l=L.get(key);if(!s||!l||s.homographKeys.length||l.forms[0]!==s.headword||s.contexts.length!==3||!['count','mass'].includes(s.kind))throw Error('source '+key);
  for(const ch of s.channels)for(let i=0;i<3;i++){
   const place=r.kind==='place',frames=place?locationFrames(key):modifiers,mod=frames[i],otherMod=frames[(i+1)%3],c=s.contexts[i],productive=ch==='S'||ch==='W',expected=mod.word+' '+s.headword;
   const lexical=L.get(mod.key);if(!lexical.channels.includes(ch)||!lexical.forms.includes(mod.form??mod.word))throw Error('modifier '+key);
   const dependencies=[{id:mod.key,modality:ch,form:mod.form??mod.word},...(place?[{id:'L-A02-007',modality:ch,form:'the'}]:[]),...(productive?[grammarDep(mod.grammar,ch),...(place?[grammarDep('G18.the',ch)]:[])]:[])];
   // The existing source context is retained as provenance. The authored fact card
   // disambiguates the headword by object/owner, rather than a repeated isolated word.
   const chapter=Math.max(l.chapter,s.chapter,sceneFloor[key],lexical.chapter,M.get(mod.grammar).chapter,...(place?[M.get('G18.the').chapter]:[]));
   const fact=(place&&i===0&&key==='L-K12-034')?'большой солёный водоём, герой находится в воде':(place&&i===0&&key==='L-K07-010')?'внутренний угол помещения':r.facts?.[i]??r.item;
   const choiceRows=[
    {id:'item-a',owner:mod.owner,item:fact},
    {id:'item-b',owner:otherMod.owner,item:fact},
    {id:'item-c',owner:mod.owner,item:r.other},
    {id:'item-d',owner:otherMod.owner,item:r.other}
   ];
   const shift=(i+key.charCodeAt(key.length-1)+(ch==='L'?1:0))%4;
   const choices=[...choiceRows.slice(shift),...choiceRows.slice(0,shift)].map((c,j)=>({...c,id:'option-'+(j+1)}));
   const choiceId=choices.find(c=>c.owner===mod.owner&&c.item===fact).id;
   const related=r.kind==='relation',record=r.kind==='record',body=r.kind==='body',association=r.kind==='association';
   const prompt=place?(productive?'Назови указанное место и его роль в маршруте (где, куда или откуда) одним коротким английским словосочетанием.':'Выбери карточку, соответствующую названному месту и его роли в маршруте.'):body?(productive?'От лица Алисы назови указанную часть тела и укажи, чья она. Ответь коротким английским словосочетанием.':'Выбери карточку с нужной частью тела и человеком.'):association?(productive?'От лица Алисы назови указанный объект, событие или документ и человека, с которым он связан, коротким английским словосочетанием.':'Выбери карточку с нужным объектом, событием или документом и человеком.'):related?(productive?'От лица Алисы назови человека или питомца и связь и укажи, с кем она связана. Ответь коротким английским словосочетанием.':'Выбери карточку с нужным человеком или питомцем и соответствующей связью.'):record?(productive?'От лица Алисы назови вид контактных данных и человека, к которому они относятся, коротким английским словосочетанием.':'Выбери карточку с нужным видом контактных данных и нужным человеком.'):(productive?'Ответь от лица Алисы: назови выделенный предмет вместе с принадлежностью одним коротким английским словосочетанием.':'Определи указанный предмет и кому он выделен. Выбери одну карточку.');
   const visible={scene:productive?r.scenes[i]:r.scenes[i].split(':')[0]+' — сверка четырёх карточек',role:place?'Герой сверяет текущую точку, пункт назначения и точку отправления.':'Алиса разговаривает с собеседником; третье лицо — Макс.',prompt,
    ...(productive?{card:{owner:mod.owner,item:fact},situation:place?mod.ownerInstruction:related||record||body||association?'Назови указанный факт именно относительно человека из карточки.':mod.ownerInstruction}:{choices,...(ch==='R'?{reading:expected}:{})})};
   const id='LX07-INDEX-'+key+'-'+ch+'-'+(i+1),factKey=c.factGroup;
   tasks.push({id,target:{id:key,modality:ch,form:s.headword},band:map.chapters[chapter].band,scope:l.scope,chapter,phase:i===2?'review':'independent',channels:[ch],dependencies,contextKey:c.id,factKey,sourceCue:c.cueRu,minimumHoursAfterIndependent:i===2?24:0,fresh:true,authorValidated:true,exactDependenciesComplete:true,reviewScope:'author_reference_only',visible,evaluator:{expected,accepted:[expected,...(r.expanded??[]).map(x=>mod.word+' '+x)],meaningAlternatives:r.alternatives.map(x=>mod.word+' '+x),wrong:[otherMod.word+' '+s.headword,mod.word+' '+r.wrong],choiceId,form:s.headword,meaning:s.meaningRu},delivery:{mode:ch==='R'?'reading_observation':ch==='L'?'audio_observation':ch==='S'?'recorded_speech':'authored_text',audio:ch==='L'?expected:null,stimulusId:id+':stimulus'},checkpoint:null});
  }
 }
 // Contextual predicative adjectives. A repeated spelling is not a shared lexical sense.
 const personFrames=[
  {prefix:'I am',subject:'L-P06-001',form:'I',be:'am',grammar:'G03.am',owner:'говорящий'},
  {prefix:'you are',subject:'L-P06-002',form:'you',be:'are',grammar:'G03.are',owner:'собеседник'},
  {prefix:'he is',subject:'L-A01-001',form:'he',be:'is',grammar:'G04.he',owner:'Макс'}
 ];
 const objectFrames=[
  {prefix:'it is',subject:'L-A01-003',form:'it',be:'is',grammar:'G04.itref',owner:'выделенный предмет'},
  {prefix:'this is',subject:'L-A02-001',form:'this',be:'is',grammar:'G06.this',owner:'ближний предмет'},
  {prefix:'that is',subject:'L-A02-002',form:'that',be:'is',grammar:'G06.that',owner:'дальний предмет'}
 ];
 for(const [key,r] of Object.entries(adjectiveReviews)){
  const s=source.entries.find(x=>x.key===key),l=L.get(key);
  if(!s||!l||s.kind!=='adjective'||s.headword!==r.word||l.forms[0]!==r.word||s.contexts.length!==3)throw Error('adjective source '+key);
  const frames=r.person?personFrames:objectFrames;
  for(const ch of s.channels)for(let i=0;i<3;i++){
   const mod=frames[i],other=frames[(i+1)%3],c=s.contexts[i],productive=['S','W'].includes(ch),expected=mod.prefix+' '+r.word;
   const dependencies=[{id:mod.subject,modality:ch,form:mod.form},{id:'L-A01-007',modality:ch,form:mod.be},...(productive?[grammarDep(mod.grammar,ch),grammarDep('G21.pred',ch),...(key==='L-K13-036'||key==='L-U04-015'?[grammarDep('G21.ed',ch)]:key==='L-K13-037'||key==='L-U04-014'?[grammarDep('G21.ing',ch)]:[])]:[])];
   const chapter=Math.max(l.chapter,s.chapter,...dependencies.map(d=>(L.get(d.id)??M.get(d.id)).chapter));
   const fact=r.scenes[i].split(': ')[1];
   // Contrast is authored in Russian below, not exposed as English answer material.
   const opposite=adjectiveContrasts[r.wrong];if(!opposite)throw Error('missing contrast '+key);
   const contrastFact=opposite;
   const raw=[{owner:mod.owner,item:fact},{owner:other.owner,item:fact},{owner:mod.owner,item:contrastFact},{owner:other.owner,item:contrastFact}];
   const shift=(i+key.charCodeAt(key.length-1)+(ch==='L'?1:0))%4;
   const choices=[...raw.slice(shift),...raw.slice(0,shift)].map((v,j)=>({...v,id:'option-'+(j+1)}));
   const choiceId=choices.find(v=>v.owner===mod.owner&&v.item===fact).id;
   const visible={scene:r.scenes[i].split(':')[0],role:(r.person?'Говорящий, собеседник и Макс сверяют карточки состояния.':'Герой сверяет выделенный, ближний и дальний предметы.')+(r.sense?' '+r.sense:''),prompt:productive?'Опиши качество или состояние указанного референта коротким английским предложением.':'Выбери карточку, соответствующую референту и качеству.',...(productive?{card:{owner:mod.owner,item:fact}}:{choices,...(ch==='R'?{reading:expected}:{})})};
   const id='LX07-INDEX-'+key+'-'+ch+'-'+(i+1);
   const contracted=mod.prefix==='I am'?"I'm":mod.prefix==='you are'?"you're":mod.prefix==='he is'?"he's":mod.prefix==='it is'?"it's":mod.prefix==='that is'?"that's":null;
   tasks.push({id,target:{id:key,modality:ch,form:r.word},band:map.chapters[chapter].band,scope:l.scope,chapter,phase:i===2?'review':'independent',channels:[ch],dependencies,contextKey:c.id,factKey:c.factGroup,sourceCue:c.cueRu,minimumHoursAfterIndependent:i===2?24:0,fresh:true,authorValidated:true,exactDependenciesComplete:true,reviewScope:'author_reference_only',visible,evaluator:{expected,accepted:[expected,...(contracted?[contracted+' '+r.word]:[])],meaningAlternatives:r.alternatives.map(x=>mod.prefix+' '+x),wrong:[other.prefix+' '+r.word,mod.prefix+' '+r.wrong],choiceId,form:r.word,meaning:s.meaningRu},delivery:{mode:ch==='R'?'reading_observation':ch==='L'?'audio_observation':ch==='S'?'recorded_speech':'authored_text',audio:ch==='L'?expected:null,stimulusId:id+':stimulus'},checkpoint:null});
  }
 }
 // Contextual base-form verbs with explicit argument identity, subject and meaning contrasts.
 const verbSubjects=[
  {word:'I',key:'L-P06-001',owner:'говорящий',grammar:'G22.base'},
  {word:'you',key:'L-P06-002',owner:'собеседник',grammar:'G22.base'},
  {word:'we',key:'L-A01-005',owner:'говорящий и его спутник',grammar:'G22.plural'}
 ];
 for(const [key,r] of Object.entries(verbReviews)){
  const s=source.entries.find(x=>x.key===key),l=L.get(key);
  if(!s||!l||s.kind!=='verb'||s.headword!==r.word||l.forms[0]!==r.word||s.contexts.length!==3)throw Error('verb source '+key);
  for(const ch of s.channels)for(let i=0;i<3;i++){
   const mod=verbSubjects[i],other=verbSubjects[(i+1)%3],c=s.contexts[i],arg=r.cases[i],productive=['S','W'].includes(ch);
   const argument=(arg.article==='bare'?'':arg.article+' ')+arg.form;
   const expected=mod.word+' '+r.word+' '+argument;
   const dependencies=[{id:mod.key,modality:ch,form:mod.word},{id:arg.id,modality:ch,form:arg.form},...(arg.article==='the'?[{id:'L-A02-007',modality:ch,form:'the'}]:[]),...(productive?[grammarDep(mod.grammar,ch),...(arg.article==='the'?[grammarDep('G18.the',ch)]:[])]:[])];
   const chapter=Math.max(l.chapter,s.chapter,...dependencies.map(d=>(L.get(d.id)??M.get(d.id)).chapter));
   const fact='Действие: '+r.action+'. Объект: '+arg.ru+'.';
   const contrast='Действие: '+r.contrast+'. Объект: '+arg.ru+'.';
   const raw=[{owner:mod.owner,item:fact},{owner:other.owner,item:fact},{owner:mod.owner,item:contrast},{owner:other.owner,item:contrast}];
   const shift=(i+key.charCodeAt(key.length-1)+(ch==='L'?1:0))%4;
   const choices=[...raw.slice(shift),...raw.slice(0,shift)].map((v,j)=>({...v,id:'option-'+(j+1)}));
   const choiceId=choices.find(v=>v.owner===mod.owner&&v.item===fact).id;
   const visible={scene:'Карточка существующей ситуации: '+arg.ru,role:'Алиса сообщает о действии от своего лица, о собеседнике или о себе и спутнике.',prompt:productive?'Передай факт о действии указанного человека или группы простым английским предложением.':'Выбери карточку, соответствующую исполнителю и смыслу действия.',...(productive?{card:{owner:mod.owner,item:fact}}:{choices,...(ch==='R'?{reading:expected}:{})})};
   const id='LX07-INDEX-'+key+'-'+ch+'-'+(i+1);
   tasks.push({id,target:{id:key,modality:ch,form:r.word},band:map.chapters[chapter].band,scope:l.scope,chapter,phase:i===2?'review':'independent',channels:[ch],dependencies,contextKey:c.id,factKey:c.factGroup,sourceCue:c.cueRu,minimumHoursAfterIndependent:i===2?24:0,fresh:true,authorValidated:true,exactDependenciesComplete:true,reviewScope:'author_reference_only',visible,evaluator:{expected,accepted:[expected],meaningAlternatives:[],wrong:[other.word+' '+r.word+' '+argument,mod.word+' '+r.wrong+' '+argument],choiceId,form:r.word,meaning:s.meaningRu},delivery:{mode:ch==='R'?'reading_observation':ch==='L'?'audio_observation':ch==='S'?'recorded_speech':'authored_text',audio:ch==='L'?expected:null,stimulusId:id+':stimulus'},checkpoint:null});
  }
 }
 // Whole lexical units have fixed surface form. New facts and purposes, not a
 // paraphrased English target, establish lexical transfer; no grammar credit is assigned.
 for(const [key,r] of Object.entries(fixedLexicalReviews)){
  const s=source.entries.find(x=>x.key===key),l=L.get(key);
  if(!s||!l||!['label','chunk'].includes(s.kind)||s.headword!==r.word||l.forms[0]!==r.word||s.contexts.length!==3)throw Error('fixed lexical source '+key);
  for(const ch of s.channels)for(let i=0;i<3;i++){
   const c=s.contexts[i],productive=['S','W'].includes(ch),expected=r.word;
   if(productive&&!r.cues)throw Error('unsupported production '+key);
   const chapter=Math.max(l.chapter,s.chapter);
   const raw=[r.meaning,...r.distractors],shift=(i+key.charCodeAt(key.length-1)+(ch==='L'?1:0))%4;
   const choices=[...raw.slice(shift),...raw.slice(0,shift)].map((item,j)=>({item,id:'option-'+(j+1)}));
   const choiceId=choices.find(v=>v.item===r.meaning).id;
   const visible={scene:r.settings[i],role:productive?'Самостоятельная короткая реплика без английского образца.':key.startsWith('L-E05-')||key.startsWith('L-M02-')?'Только понимание вымышленной учебной надписи; не инструкция к применению.':'Определи смысл надписи или реплики в этой ситуации.',prompt:productive?r.cues[i]:'Выбери значение услышанной или прочитанной надписи или реплики.',...(productive?{}:{choices,...(ch==='R'?{reading:expected}:{})})};
   const id='LX07-INDEX-'+key+'-'+ch+'-'+(i+1);
   tasks.push({id,target:{id:key,modality:ch,form:r.word},band:map.chapters[chapter].band,scope:l.scope,chapter,phase:i===2?'review':'independent',channels:[ch],dependencies:[],contextKey:c.id,factKey:c.factGroup,sourceCue:c.cueRu,minimumHoursAfterIndependent:i===2?24:0,fresh:true,authorValidated:true,exactDependenciesComplete:true,reviewScope:'author_reference_only',lexicalTransfer:'fixed_unit_context_only',visible,evaluator:{expected,accepted:[expected],meaningAlternatives:r.alternatives??[],wrong:r.wrong??[],choiceId,form:r.word,meaning:s.meaningRu},delivery:{mode:ch==='R'?'reading_observation':ch==='L'?'audio_observation':ch==='S'?'recorded_speech':'authored_text',audio:ch==='L'?expected:null,stimulusId:id+':stimulus'},checkpoint:null});
  }
 }
 // Explicit phrase contexts: exact lexical identities rather than inferred word spelling.
 for(const [key,r] of Object.entries(explicitPhraseReviews)){
  const s=source.entries.find(x=>x.key===key),l=L.get(key);
  if(!s||!l||s.headword!==r.word||l.forms[0]!==r.word||s.contexts.length!==3||r.cases.length!==3)throw Error('phrase source '+key);
  for(const ch of s.channels)for(let i=0;i<3;i++){
   const c=s.contexts[i],q=r.cases[i],next=r.cases[(i+1)%3],productive=ch==='S'||ch==='W';
   const dependencies=[...q.lexical.map(d=>{const id=typeof d==='string'?d:d.id;return {id,modality:ch,form:typeof d==='string'?L.get(id).forms[0]:d.form};}),...(productive?q.grammar.map(id=>grammarDep(id,ch)):[])];
   const chapter=Math.max(l.chapter,s.chapter,...q.lexical.map(d=>L.get(typeof d==='string'?d:d.id).chapter),...q.grammar.map(id=>M.get(id).chapter));
   const raw=[q.meaning,q.wrongMeaning,...q.extraDistractors];
   if(new Set(raw).size!==4)throw Error('ambiguous choice '+key);
   const shift=(i+key.charCodeAt(key.length-1)+(ch==='L'?1:0))%4;
   const choices=[...raw.slice(shift),...raw.slice(0,shift)].map((item,j)=>({item,id:'option-'+(j+1)}));
   const choiceId=choices.find(v=>v.item===q.meaning).id;
   const visible={scene:productive?q.scene:q.recognitionScene??q.scene,role:'Смысловая проверка конкретной лексической единицы в словосочетании.',prompt:productive?'Передай указанный факт коротким английским словосочетанием или репликой.':'Выбери точное значение английского словосочетания.',...(productive?{card:{item:q.meaning}}:{choices,...(ch==='R'?{reading:q.expected}:{})})};
   const id='LX07-INDEX-'+key+'-'+ch+'-'+(i+1);
   tasks.push({id,target:{id:key,modality:ch,form:r.word},band:map.chapters[chapter].band,scope:l.scope,chapter,phase:i===2?'review':'independent',channels:[ch],dependencies,contextKey:c.id,factKey:c.factGroup,sourceCue:c.cueRu,minimumHoursAfterIndependent:i===2?24:0,fresh:true,authorValidated:true,exactDependenciesComplete:true,reviewScope:'author_reference_only',lexicalTransfer:'explicit_phrase_context',visible,evaluator:{expected:q.expected,accepted:[q.expected,...(q.accepted??[])],meaningAlternatives:q.alternatives??[],wrong:[q.wrong],choiceId,form:r.word,meaning:s.meaningRu},delivery:{mode:ch==='R'?'reading_observation':ch==='L'?'audio_observation':ch==='S'?'recorded_speech':'authored_text',audio:ch==='L'?q.expected:null,stimulusId:id+':stimulus'},checkpoint:null});
  }
 }

 // Explicit contextual single-word probes for bootstrap vocabulary. No sentence claim.
 const focus={"L-K06-001":["today","сегодня","вчера","завтра","позавчера",["Событие происходит в текущий календарный день.","На календаре выделен день, в который идёт разговор.","Запись относится к нынешнему дню, а не к предыдущему или следующему."]],"L-K06-002":["tomorrow","завтра","сегодня","вчера","позавчера",["На календаре указан день сразу после текущего.","Покупатель планирует вернуться на следующий день.","Встреча назначена на день после сегодняшней даты."]],"L-K06-003":["yesterday","вчера","сегодня","завтра","позавчера",["На календаре выделен день непосредственно перед текущим.","В дневнике поездки отмечен день перед сегодняшним.","В разговоре о датах нужно назвать день сразу до нынешнего."]],"L-U06-001":["to","к, в (направление)","из (отправление)","в (нахождение)","рядом с",["Маршрут заканчивается у вокзала: назови предлог направления к цели.","Стрелка движения направлена в гостиницу: назови предлог направления к цели.","Ты направляешься к другу: назови предлог направления к цели."]],"L-U06-002":["from","из (место отправления)","к (направление)","в (нахождение)","рядом с",["На схеме вокзал обозначен как исходная точка пути: назови предлог отправления.","Маршрут начинается в гостинице: назови предлог отправления.","На билете отмечен город, из которого начинается поездка: назови предлог отправления."]],"L-A01-001":["he","он","она","мы","они",["Сотрудник говорит о мужчине.","Знакомый мужчина изображён на фото.","Пассажир сообщает о другом мужчине."]],"L-A01-002":["she","она","он","мы","они",["Сотрудник говорит о женщине.","Знакомая женщина изображена на фото.","Пассажир сообщает о другой женщине."]],"L-A01-003":["it","оно / это (предмет)","он (человек)","она (человек)","они",["Указывают на уже названный ключ.","Речь об одном ранее названном кресле.","Речь об одной конкретной сумке."]],"L-A01-005":["we","мы","они","ты","он",["Говорящий и его друг.","Говорящий со своей семьёй.","Говорящий и его коллега."]],"L-A01-006":["they","они","мы","он","она",["Двое других пассажиров.","Сотрудники, о которых говорят.","Соседи, не включая говорящего."]],"L-A01-008":["here","здесь","там","вчера","завтра",["Точка, где находится говорящий.","Место прямо рядом с говорящим.","Текущее место встречи."]],"L-A06-005":["there","там","здесь","сейчас","вчера",["Точка вдали от говорящего.","Место, на которое указывают вдали.","Другой конец помещения."]],"L-K08-014":["quiet","тихий","громкий","быстрый","голодный",["В библиотеке почти нет шума.","В комнате не слышно разговоров.","На улице спокойно, без шума."]],"L-K08-015":["busy","занятый","свободный","голодный","тихий",["У человека много дел.","У сотрудника нет свободного времени.","Человек занят текущей работой."]],"L-K08-020":["ready","готовый","занятый","усталый","голодный",["Чемодан собран, можно выезжать.","Пассажир подготовился к посадке.","Человек подготовился к встрече."]],"L-K08-021":["tired","уставший","голодный","готовый","занятый",["Человек устал после дороги.","Человек хочет отдохнуть после работы.","После долгой прогулки сил мало."]],"L-K08-022":["hungry","голодный","уставший","готовый","тихий",["Человек давно не ел.","Перед обедом человек хочет есть.","После прогулки человек хочет перекусить."]],"L-K09-001":["work","работать","учиться","читать","готовить еду",["Человек выполняет рабочие обязанности.","Сотрудник занимается своей работой.","Человек трудится на предприятии."]],"L-K09-006":["study","учиться","работать","гулять","готовить еду",["Студент осваивает учебный материал.","Человек занимается по учебнику.","Ученик готовится к занятию."]],"L-K09-008":["read","читать","писать","говорить","слушать",["Человек знакомится с текстом книги.","Пассажир читает надпись.","Человек читает сообщение."]],"L-K09-011":["walk","ходить пешком","ехать","бежать","читать",["Человек идёт до остановки пешком.","Пассажир идёт без транспорта.","Человек неспешно идёт по улице."]],"L-K09-014":["cook","готовить еду","есть","пить","работать",["Человек готовит обед на кухне.","Человек готовит блюдо.","Человек готовит ужин."]],"L-K13-033":["careful","осторожный","быстрый","уставший","громкий",["Человек аккуратно обращается с хрупкой вещью.","Пешеход внимательно переходит дорогу.","Человек избегает ненужного риска."]],"L-Z02-004":["warm","тёплый","холодный","горячий","сухой",["Вода приятно тёплая, не горячая.","В комнате тепло, но не жарко.","На улице приятно тепло."]],"L-Z02-006":["live","жить (проживать)","работать","учиться","читать",["Человек постоянно проживает в городе.","У человека дом в определённом месте.","Человек сообщает, где проживает."]],"L-U06-020":["late","опоздавший","готовый","ранний","свободный",["Человек пришёл после назначенного времени.","Пассажир прибыл позже срока.","Участник встречи не успел вовремя."]]};
 Object.assign(focus,{"L-A04-001":["airport","аэропорт","вокзал","гостиница","аптека",["Место отправления самолёта; видны терминал и взлётная полоса.","На схеме пункт, куда приезжают перед авиарейсом.","Здание с регистрацией на авиарейс и выдачей багажа."]],"L-K07-001":["station","вокзал / станция","аэропорт","гостиница","магазин",["Пассажиры ожидают поезд на железнодорожной платформе.","Здание, откуда отправляются поезда.","На транспортной схеме пункт остановки поездов."]],"L-K07-011":["bank","банк","аптека","гостиница","библиотека",["Учреждение для открытия счёта.","Место, где обслуживают банковские счета.","На карте нужно найти финансовое учреждение."]],"L-K07-012":["pharmacy","аптека","банк","магазин одежды","вокзал",["Место продажи лекарств.","На вывеске нужно обозначить учреждение, где работает фармацевт.","Герой ищет аптечный пункт, а не больницу."]],"L-K07-014":["hotel","гостиница","вокзал","школа","библиотека",["Здание с номерами для приезжих.","Герой ночует в оплаченном гостевом номере.","На карте нужно найти место временного проживания с ресепшеном."]],"L-K07-015":["shop","магазин","музей","гостиница","вокзал",["Помещение с товарами и кассой.","Место, где выбирают и покупают вещи.","Торговая точка на городской карте."]],"L-K07-016":["library","библиотека","музей","банк","гостиница",["В этом месте берут книги почитать.","Читальный зал и выдача книг.","Общественное учреждение с книжным фондом."]],"L-K07-017":["museum","музей","библиотека","магазин","школа",["Здание с выставленными историческими экспонатами.","Учреждение, где посетители рассматривают коллекцию.","На карте обозначено место выставки произведений искусства."]],"L-K07-018":["park","парк","вокзал","магазин","библиотека",["Городское зелёное пространство с дорожками.","Место прогулки среди деревьев и скамеек.","Общественная зелёная зона, не отдельный сад."]],"L-U03-004":["school","школа","вокзал","банк","гостиница",["Здание, где ученики посещают занятия.","Место обычного школьного обучения.","На карте обозначено учебное заведение для детей."]],"L-K02-002":["go","идти / ехать куда-либо","приходить к говорящему","оставаться","останавливаться",["Стрелка движения направлена от героя к другой точке.","Человек отправляется из дома к месту назначения.","Пассажир движется к указанной цели; способ не уточняется."]],"L-K08-012":["small","маленький","большой","тяжёлый","длинный",["Сумка занимает мало места.","Коробка заметно меньше стандартной.","Комната небольшой площади."]],"L-K08-013":["big","большой","маленький","лёгкий","короткий",["Чемодан большого размера.","Коробка занимает много места.","Комната заметно больше соседней."]],"L-K06-015":["usually","обычно","никогда","иногда","редко",["Действие выполняется в большинство обычных дней.","Это типичный распорядок, хотя есть исключения.","Привычный вариант в повседневной ситуации."]],"L-K06-016":["sometimes","иногда","всегда","никогда","обычно",["Действие происходит время от времени, не регулярно.","В календаре отмечено несколько отдельных случаев.","Человек делает это в отдельные дни, а не каждый день."]],"L-U02-014":["often","часто","никогда","редко","однажды",["Действие повторяется много раз за короткий период.","В расписании отмечены частые, но не постоянные события.","Герой регулярно возвращается к действию несколько раз."]],"L-K09-007":["learn","учиться / изучать","преподавать","забывать","отдыхать",["Ученик осваивает новый материал.","Человек приобретает новое знание.","Герой старается запомнить и понять новое слово."]],"L-K09-010":["speak","говорить","слушать","читать","писать",["Человек произносит слова на языке.","Герой устно общается с собеседником.","Человек рассказывает что-то голосом, а не письменно."]],"L-U03-002":["English","английский язык","русский язык","французский язык","немецкий язык",["На учебной карточке указан язык Великобритании и США.","В языковом курсе выбран английский, не русский.","Собеседники общаются на языке, изучаемом в этой игре."]],"L-C04-001":["than","чем (сравнительный союз)","и (соединение)","или (выбор)","потому что (причина)",["Две цены сравнивают по величине; нужно слово, соединяющее сравнительную степень со вторым объектом.","Два предмета различаются размером; назови английский сравнительный союз «чем».","Две поездки сравнивают по длительности; назови слово перед вторым объектом сравнения."]],"L-E07-009":["decide","принимать решение","сомневаться","откладывать","забывать",["Герой выбирает окончательный вариант из двух.","Человек принимает решение о следующем действии.","После обсуждения герой определяет, что будет делать."]],"L-K10-009":["now","сейчас","вчера","завтра","позже",["Событие происходит в момент разговора.","На временной шкале выделена текущая точка.","Герой сообщает о действии в данный момент."]],"L-C01-001":["Monday","понедельник","вторник","среда","четверг",["Календарь: выделен день недели №1, счёт с понедельника.","Карточка расписания: указан понедельник; назови день недели.","В новой записи календаря нужно назвать понедельник по-английски."]],"L-C01-002":["Tuesday","вторник","среда","четверг","пятница",["Календарь: выделен день недели №2, счёт с понедельника.","Карточка расписания: указан вторник; назови день недели.","В новой записи календаря нужно назвать вторник по-английски."]],"L-C01-003":["Wednesday","среда","четверг","пятница","суббота",["Календарь: выделен день недели №3, счёт с понедельника.","Карточка расписания: указан среда; назови день недели.","В новой записи календаря нужно назвать среда по-английски."]],"L-C01-004":["Thursday","четверг","пятница","суббота","воскресенье",["Календарь: выделен день недели №4, счёт с понедельника.","Карточка расписания: указан четверг; назови день недели.","В новой записи календаря нужно назвать четверг по-английски."]],"L-C01-005":["Friday","пятница","суббота","воскресенье","понедельник",["Календарь: выделен день недели №5, счёт с понедельника.","Карточка расписания: указан пятница; назови день недели.","В новой записи календаря нужно назвать пятница по-английски."]],"L-C01-006":["Saturday","суббота","воскресенье","понедельник","вторник",["Календарь: выделен день недели №6, счёт с понедельника.","Карточка расписания: указан суббота; назови день недели.","В новой записи календаря нужно назвать суббота по-английски."]],"L-C01-007":["Sunday","воскресенье","понедельник","вторник","среда",["Календарь: выделен день недели №7, счёт с понедельника.","Карточка расписания: указан воскресенье; назови день недели.","В новой записи календаря нужно назвать воскресенье по-английски."]],"L-C02-001":["January","январь","февраль","март","апрель",["Календарь: выделен месяц года №1, счёт с января.","Карточка расписания: указан январь; назови месяц года.","В новой записи календаря нужно назвать январь по-английски."]],"L-C02-002":["February","февраль","март","апрель","май",["Календарь: выделен месяц года №2, счёт с января.","Карточка расписания: указан февраль; назови месяц года.","В новой записи календаря нужно назвать февраль по-английски."]],"L-C02-003":["March","март","апрель","май","июнь",["Календарь: выделен месяц года №3, счёт с января.","Карточка расписания: указан март; назови месяц года.","В новой записи календаря нужно назвать март по-английски."]],"L-C02-004":["April","апрель","май","июнь","июль",["Календарь: выделен месяц года №4, счёт с января.","Карточка расписания: указан апрель; назови месяц года.","В новой записи календаря нужно назвать апрель по-английски."]],"L-C02-005":["May","май","июнь","июль","август",["Календарь: выделен месяц года №5, счёт с января.","Карточка расписания: указан май; назови месяц года.","В новой записи календаря нужно назвать май по-английски."]],"L-C02-006":["June","июнь","июль","август","сентябрь",["Календарь: выделен месяц года №6, счёт с января.","Карточка расписания: указан июнь; назови месяц года.","В новой записи календаря нужно назвать июнь по-английски."]],"L-C02-007":["July","июль","август","сентябрь","октябрь",["Календарь: выделен месяц года №7, счёт с января.","Карточка расписания: указан июль; назови месяц года.","В новой записи календаря нужно назвать июль по-английски."]],"L-C02-008":["August","август","сентябрь","октябрь","ноябрь",["Календарь: выделен месяц года №8, счёт с января.","Карточка расписания: указан август; назови месяц года.","В новой записи календаря нужно назвать август по-английски."]],"L-C02-009":["September","сентябрь","октябрь","ноябрь","декабрь",["Календарь: выделен месяц года №9, счёт с января.","Карточка расписания: указан сентябрь; назови месяц года.","В новой записи календаря нужно назвать сентябрь по-английски."]],"L-C02-010":["October","октябрь","ноябрь","декабрь","январь",["Календарь: выделен месяц года №10, счёт с января.","Карточка расписания: указан октябрь; назови месяц года.","В новой записи календаря нужно назвать октябрь по-английски."]],"L-C02-011":["November","ноябрь","декабрь","январь","февраль",["Календарь: выделен месяц года №11, счёт с января.","Карточка расписания: указан ноябрь; назови месяц года.","В новой записи календаря нужно назвать ноябрь по-английски."]],"L-C02-012":["December","декабрь","январь","февраль","март",["Календарь: выделен месяц года №12, счёт с января.","Карточка расписания: указан декабрь; назови месяц года.","В новой записи календаря нужно назвать декабрь по-английски."]]});const bootstrapWrong={"airport":"station","station":"airport","bank":"pharmacy","pharmacy":"bank","hotel":"station","shop":"museum","library":"museum","museum":"library","park":"shop","school":"bank","go":"stay","small":"big","big":"small","usually":"never","sometimes":"always","often":"never","learn":"teach","speak":"listen","English":"Russian","than":"and","decide":"forget","now":"yesterday","Monday":"Tuesday","Tuesday":"Wednesday","Wednesday":"Thursday","Thursday":"Friday","Friday":"Saturday","Saturday":"Sunday","Sunday":"Monday","January":"February","February":"March","March":"April","April":"May","May":"June","June":"July","July":"August","August":"September","September":"October","October":"November","November":"December","December":"January"};
 Object.assign(focus,{"L-U03-013":["football","футбол","теннис","плавание","бег",["На поле игроки ногами ведут мяч к воротам.","Две команды играют с мячом на футбольном поле.","На спортивной афише указана игра с мячом и воротами."]],"L-U03-014":["TV","телевидение / телевизор","радио","кинотеатр","книга",["Человек выбирает передачу на телевизионном экране.","В гостиной смотрят телевизионную программу.","В расписании отдыха обозначен просмотр телевидения."]],"L-K02-021":["wait","ждать","уходить","помогать","бежать",["Пассажир остаётся на месте до приезда машины.","Герой ждёт очереди у стойки.","Человек остаётся у входа до прихода друга."]],"L-K07-019":["left","налево / слева","направо","прямо","назад",["На схеме стрелка направлена влево.","Указатель ведёт в левую сторону.","Отмечен предмет по левую руку."]],"L-Z02-009":["right","направо / справа","налево","прямо","назад",["На схеме стрелка направлена вправо.","Указатель ведёт в правую сторону.","Отмечен предмет по правую руку."]],"L-D01-005":["turn","поворачивать","продолжать прямо","ждать","останавливаться",["На маршруте нужно изменить направление движения.","Перед углом дороги герой меняет направление.","На схеме автомобиль сворачивает с прежнего пути."]],"L-A04-011":["hour","час (60 минут)","минута","день","неделя",["На шкале отмечен период в 60 минут.","Поездка занимает один полный оборот минутной стрелки.","В расписании выделен интервал длительностью 60 минут."]],"L-Z02-008":["never","никогда (о привычке)","всегда","иногда","часто",["В распорядке это действие не выполняется ни разу.","За все обычные дни в календаре нет ни одной отметки этого действия.","Человек не имеет такой привычки и не делает этого вообще."]],"L-K06-014":["always","всегда","никогда","иногда","редко",["Действие выполняется каждый раз без исключений.","В календаре отмечены все обычные дни.","Привычное действие происходит при каждом таком событии."]],"L-K06-017":["time","время (длительность)","день","дата","час (единица)",["Герою не хватает времени, чтобы закончить дело.","Речь о доступной длительности, а не о числе повторений.","Человек просит оставить больше времени на задачу."]],"L-K11-006":["more","больше (количество)","меньше","достаточно","ничего",["В стакан нужно добавить ещё воды.","Герою нужно большее количество предметов.","Количество на второй карточке должно увеличиться."]],"L-T01-007":["dollar","доллар","фунт","евро","цент",["На ценнике указана американская денежная единица.","При обмене валют нужна денежная единица США.","На карточке изображена единица валюты с символом $."]],"L-T01-006":["pound","фунт (валюта)","доллар","евро","цент",["На ценнике указана британская денежная единица.","При обмене валют нужна денежная единица Великобритании.","На карточке изображена валюта с символом £."]],"L-T01-008":["euro","евро","фунт","доллар","цент",["На ценнике указана общая валюта стран еврозоны.","При обмене денег нужна денежная единица с символом €.","Герой оплачивает товар в европейской валюте € ."]],"L-U04-015":["interested","заинтересованный (человек испытывает интерес)","скучный (предмет)","скучающий","интересный (предмет)",["Человек с интересом слушает рассказ.","Посетитель хочет узнать больше о выставке.","Герой увлечён темой беседы."]],"L-K13-036":["bored","скучающий (человеку скучно)","скучный (предмет)","заинтересованный","весёлый",["Человек испытывает скуку в ожидании.","Слушателю скучно на занятии.","Герой потерял интерес и зевает."]],"L-U04-014":["interesting","интересный (вызывает интерес)","заинтересованный (человек)","скучный","дорогой",["Рассказ вызывает интерес у слушателей.","Книга увлекает читателя.","Тема занятия вызывает любопытство."]],"L-K13-037":["boring","скучный (вызывает скуку)","скучающий (человек)","интересный","дорогой",["Фильм вызывает скуку у зрителей.","Занятие кажется неинтересным.","Рассказ не увлекает слушателей."]],"L-C04-004":["home","домой / дома","в школу","в гостиницу","на работу",["Герой возвращается к себе домой.","Человек остаётся дома, в месте своего проживания.","После дороги герой направляется туда, где живёт."]]});Object.assign(bootstrapWrong,{"football":"tennis","TV":"radio","wait":"leave","left":"right","right":"left","turn":"wait","hour":"minute","never":"always","always":"never","time":"date","more":"less","dollar":"euro","pound":"euro","euro":"dollar","interested":"bored","bored":"interested","interesting":"boring","boring":"interesting","home":"work"});
 Object.assign(focus,{"L-K02-006":["give","давать","брать","покупать","хранить",["Герой передаёт ключ другому человеку.","Человек вручает документ собеседнику.","На карточке предмет переходит от владельца к получателю."]],"L-K02-020":["help","помогать","просить","ждать","мешать",["Герой помогает пассажиру с сумкой.","Человек помогает другу решить задачу.","Сотрудник оказывает помощь посетителю."]]});Object.assign(bootstrapWrong,{"give":"take","help":"wait"});
 for(const t of tasks){const f=focus[t.target.id];if(!f)continue;const [word,meaning,...rest]=f,scenes=rest[3],ch=t.target.modality,prod=ch==='S'||ch==='W',i=Number(t.id.slice(-1))-1;const l=L.get(t.target.id),s=source.entries.find(x=>x.key===t.target.id);if(t.target.form!==word||!scenes[i])throw Error('focus identity '+t.id);const raw=[meaning,...rest.slice(0,3)],shift=(i+(ch==='L'?1:0))%4,choices=[...raw.slice(shift),...raw.slice(0,shift)].map((item,j)=>({item,id:'option-'+(j+1)}));t.lexicalTransfer='contextual_focus_word';t.dependencies=[];t.chapter=Math.max(l.chapter,s.chapter);t.band=map.chapters[t.chapter].band;t.visible={scene:prod?'Назови слово: '+scenes[i]:['Карточка словаря в личной анкете','Словарная запись во время прогулки','Новая карточка в личном словаре'][i],role:'Лексическое значение слова — '+meaning.split(' ')[0].replace(/[a-z]/gi,'') ,prompt:prod?scenes[i]+' Назови по-английски только слово со значением «'+meaning+'».':'Выбери значение английского слова.',...(prod?{}:{choices,...(ch==='R'?{reading:word}:{})})};if(!prod)t.visible.role='Распознавание значения отдельного слова.';t.evaluator={expected:word,accepted:[word],meaningAlternatives:[],wrong:[bootstrapWrong[word]??({"today":"yesterday","tomorrow":"today","yesterday":"tomorrow","to":"from","from":"to","he":"she","she":"he","it":"they","we":"they","they":"we","here":"there","there":"here","quiet":"noisy","busy":"free","ready":"hungry","tired":"hungry","hungry":"tired","work":"study","study":"work","read":"write","walk":"run","cook":"eat","careful":"careless","warm":"cold","live":"work","late":"early"})[word]],choiceId:choices.find(x=>x.item===meaning).id,form:word,meaning:s.meaningRu};t.delivery.audio=ch==='L'?word:null;}
 return makeLexicalReferenceEvaluator(tasks,map,route,model);
}
// Shared exact-form reference evaluator; no change to headword scoring.
export function makeLexicalReferenceEvaluator(tasks,map,route,model){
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
 function audioSpec(id,p,at,cap,chapter){const t=entries.get(id);return eligible(t,p,at,cap,chapter)&&t.delivery.audio?{text:t.delivery.audio,...(t.delivery.pronunciation?{pronunciation:structuredClone(t.delivery.pronunciation)}:{})}:null;}
 function grade(id,input,identity,p,cap,chapter){
  const t=entries.get(id);if(!identity?.id||!identity?.attemptId||!Number.isFinite(identity.at)||!eligible(t,p,identity.at,cap,chapter))return null;
  if(input?.trustedAdapter!==true||input.presentedTaskId!==id||input.support!=='H0'||input.answerLeak||input.linguisticHint||input.copy||input.imitation||input.sameTrainingAnswer)return null;
  const ch=t.target.modality,k=t.evaluator;let semantic='unverified',targetForm='not_targeted',answer=null;
  if(!input.technicalFailure){
   if(ch==='R'||ch==='L'){
    const observed=input.stimulusId===t.delivery.stimulusId&&input.firstCommitted===true&&input.actualAction===true&&t.visible.choices.some(c=>c.id===input.selected);
    const delivered=ch==='R'?input.readingDisplayed===true:input.audioPlayed===true&&input.transcriptDisplayed!==true&&input.responseAfterAudio===true;
    if(observed&&delivered&&(!k.pronunciation||ch!=='L'||input.audioPronunciation===k.pronunciation.ipa)){semantic=input.selected===k.choiceId?'correct':'incorrect';targetForm=semantic;}
   }else{
    if(ch==='W'&&input.actualTyping===true)answer=norm(input.text);
    if(ch==='S'&&input.recordedSpeech===true&&input.calibratedVerifier===true&&typeof input.recordingId==='string'&&input.recordingId&&input.verifierRecordingId===input.recordingId&&input.verifierTaskId===id&&input.verified===true&&(!k.pronunciation||input.pronunciationVerified===true))answer=norm(input.transcript);
    if(answer){
     if(k.accepted.some(x=>norm(x)===answer)){semantic='correct';const calendarWriting=ch==='W'&&/^L-C0[12]-/.test(t.target.id);const literal=String(input.text??'').normalize('NFKC').replace(/’/g,"'").trim();targetForm=calendarWriting&&!literal.includes(t.target.form)?'incorrect':'correct';}
     else if(k.meaningAlternatives.some(x=>norm(x)===answer)){semantic='correct';targetForm='incorrect';}
     else if(k.wrong.some(x=>norm(x)===answer)){semantic='incorrect';targetForm='incorrect';}
     else if(input.semanticReviewVerified===true&&input.semanticReviewTaskId===id&&['correct','incorrect'].includes(input.semantic)){semantic=input.semantic;targetForm='incorrect';}
    }
   }
  }
  if(ch==='S'&&k.pronunciation&&semantic==='correct'&&input.targetPronunciation!==k.pronunciation.ipa)targetForm='incorrect';
  return {type:'evidence',schemaVersion:1,id:identity.id,attemptId:identity.attemptId,at:identity.at,itemId:id,contextKey:t.contextKey,factKey:t.factKey,targetId:t.target.id,form:t.target.form,modality:ch,phase:t.phase,fresh:true,support:'H0',verification:semantic==='unverified'?'unverified':'verified',semantic,targetForm,answerHidden:true,trustedAdapter:true,actualMode:t.delivery.mode,audioPlayed:input.audioPlayed===true,calibratedVerifier:input.calibratedVerifier===true};
 }
 return {tasks,view,eligible,audio,audioSpec,grade};
}
