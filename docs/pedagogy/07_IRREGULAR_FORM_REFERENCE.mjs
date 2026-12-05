// B07-02: exact lexical-specific irregular forms in licensed past/result constructions.
import {makeContextualFormReference} from './07_AUXILIARY_REFERENCE.mjs';
const authored=[
 {
  "key": "L-R01-016",
  "form": "ate",
  "role": "past",
  "grammar": "G77.contrast",
  "scene": "Рассказ о вчерашнем событии",
  "rows": [
   {
    "expected": "I ate rice yesterday",
    "meaning": "Я вчера ел рис",
    "wrong": "I did not eat rice yesterday",
    "wrongMeaning": "Я вчера не ел рис",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-K05-007",
      "form": "rice"
     }
    ],
    "grammar": [
     "G77.contrast"
    ]
   },
   {
    "expected": "We ate sandwiches yesterday",
    "meaning": "Мы вчера ели бутерброды",
    "wrong": "We did not eat sandwiches yesterday",
    "wrongMeaning": "Мы вчера не ели бутерброды",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-K05-018",
      "form": "sandwiches"
     }
    ],
    "grammar": [
     "G77.contrast",
     "G16.es"
    ]
   },
   {
    "expected": "They ate apples yesterday",
    "meaning": "Они вчера ели яблоки",
    "wrong": "They did not eat apples yesterday",
    "wrongMeaning": "Они вчера не ели яблоки",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-K05-015",
      "form": "apples"
     }
    ],
    "grammar": [
     "G77.contrast",
     "G16.s"
    ]
   }
  ]
 },
 {
  "key": "L-R01-016",
  "form": "eaten",
  "role": "past_participle",
  "grammar": "G76.participle",
  "scene": "Сообщение об уже достигнутом результате",
  "rows": [
   {
    "expected": "I have already eaten breakfast",
    "meaning": "Я уже позавтракал",
    "wrong": "I have not eaten breakfast",
    "wrongMeaning": "Я ещё не завтракал",
    "alternatives": [
     "I already ate breakfast"
    ],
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
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-K05-019",
      "form": "breakfast"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already"
    ]
   },
   {
    "expected": "We have already eaten lunch",
    "meaning": "Мы уже пообедали",
    "wrong": "We have not eaten lunch",
    "wrongMeaning": "Мы ещё не обедали",
    "alternatives": [
     "We already ate lunch"
    ],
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
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-K05-020",
      "form": "lunch"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already"
    ]
   },
   {
    "expected": "They have already eaten dinner",
    "meaning": "Они уже поужинали",
    "wrong": "They have not eaten dinner",
    "wrongMeaning": "Они ещё не ужинали",
    "alternatives": [
     "They already ate dinner"
    ],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-K05-021",
      "form": "dinner"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already"
    ]
   }
  ]
 },
 {
  "key": "L-R01-017",
  "form": "drank",
  "role": "past",
  "grammar": "G77.contrast",
  "scene": "Рассказ о вчерашнем событии",
  "rows": [
   {
    "expected": "I drank water yesterday",
    "meaning": "Я вчера пил воду",
    "wrong": "I did not drink water yesterday",
    "wrongMeaning": "Я вчера не пил воду",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-K05-001",
      "form": "water"
     }
    ],
    "grammar": [
     "G77.contrast"
    ]
   },
   {
    "expected": "We drank tea yesterday",
    "meaning": "Мы вчера пили чай",
    "wrong": "We did not drink tea yesterday",
    "wrongMeaning": "Мы вчера не пили чай",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-Z01-009",
      "form": "tea"
     }
    ],
    "grammar": [
     "G77.contrast"
    ]
   },
   {
    "expected": "They drank milk yesterday",
    "meaning": "Они вчера пили молоко",
    "wrong": "They did not drink milk yesterday",
    "wrongMeaning": "Они вчера не пили молоко",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-K05-004",
      "form": "milk"
     }
    ],
    "grammar": [
     "G77.contrast"
    ]
   }
  ]
 },
 {
  "key": "L-R01-017",
  "form": "drunk",
  "role": "past_participle",
  "grammar": "G76.participle",
  "scene": "Сообщение об уже достигнутом результате",
  "rows": [
   {
    "expected": "I have already drunk the coffee",
    "meaning": "Я уже выпил кофе",
    "wrong": "I have not drunk the coffee",
    "wrongMeaning": "Я ещё не выпил кофе",
    "alternatives": [
     "I already drank the coffee"
    ],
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
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-Z01-010",
      "form": "coffee"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   },
   {
    "expected": "We have already drunk the juice",
    "meaning": "Мы уже выпили сок",
    "wrong": "We have not drunk the juice",
    "wrongMeaning": "Мы ещё не выпили сок",
    "alternatives": [
     "We already drank the juice"
    ],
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
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-005",
      "form": "juice"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   },
   {
    "expected": "They have already drunk the water",
    "meaning": "Они уже выпили воду",
    "wrong": "They have not drunk the water",
    "wrongMeaning": "Они ещё не выпили воду",
    "alternatives": [
     "They already drank the water"
    ],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-001",
      "form": "water"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   }
  ]
 },
 {
  "key": "L-R01-018",
  "form": "chose",
  "role": "past",
  "grammar": "G77.contrast",
  "scene": "Рассказ о вчерашнем событии",
  "rows": [
   {
    "expected": "I chose the soup yesterday",
    "meaning": "Я вчера выбрал суп",
    "wrong": "I did not choose the soup yesterday",
    "wrongMeaning": "Я вчера не выбирал суп",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-016",
      "form": "soup"
     }
    ],
    "grammar": [
     "G77.contrast",
     "G18.the"
    ]
   },
   {
    "expected": "We chose the salad yesterday",
    "meaning": "Мы вчера выбрали салат",
    "wrong": "We did not choose the salad yesterday",
    "wrongMeaning": "Мы вчера не выбирали салат",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-017",
      "form": "salad"
     }
    ],
    "grammar": [
     "G77.contrast",
     "G18.the"
    ]
   },
   {
    "expected": "They chose the fruit yesterday",
    "meaning": "Они вчера выбрали фрукты",
    "wrong": "They did not choose the fruit yesterday",
    "wrongMeaning": "Они вчера не выбирали фрукты",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-013",
      "form": "fruit"
     }
    ],
    "grammar": [
     "G77.contrast",
     "G18.the"
    ]
   }
  ]
 },
 {
  "key": "L-R01-018",
  "form": "chosen",
  "role": "past_participle",
  "grammar": "G76.participle",
  "scene": "Сообщение об уже достигнутом результате",
  "rows": [
   {
    "expected": "I have already chosen the rice",
    "meaning": "Я уже выбрал рис",
    "wrong": "I have not chosen the rice",
    "wrongMeaning": "Я ещё не выбрал рис",
    "alternatives": [
     "I already chose the rice"
    ],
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
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-007",
      "form": "rice"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   },
   {
    "expected": "We have already chosen the sandwich",
    "meaning": "Мы уже выбрали бутерброд",
    "wrong": "We have not chosen the sandwich",
    "wrongMeaning": "Мы ещё не выбрали бутерброд",
    "alternatives": [
     "We already chose the sandwich"
    ],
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
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-018",
      "form": "sandwich"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   },
   {
    "expected": "They have already chosen the apple",
    "meaning": "Они уже выбрали яблоко",
    "wrong": "They have not chosen the apple",
    "wrongMeaning": "Они ещё не выбрали яблоко",
    "alternatives": [
     "They already chose the apple"
    ],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-015",
      "form": "apple"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   }
  ]
 },
 {
  "key": "L-E08-007",
  "form": "forgot",
  "role": "past",
  "grammar": "G77.contrast",
  "scene": "Рассказ о вчерашнем событии",
  "rows": [
   {
    "expected": "I forgot the key yesterday",
    "meaning": "Я вчера забыл ключ",
    "wrong": "I did not forget the key yesterday",
    "wrongMeaning": "Я вчера не забыл ключ",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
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
     "G77.contrast",
     "G18.the"
    ]
   },
   {
    "expected": "We forgot the phone yesterday",
    "meaning": "Мы вчера забыли телефон",
    "wrong": "We did not forget the phone yesterday",
    "wrongMeaning": "Мы вчера не забыли телефон",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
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
     "G77.contrast",
     "G18.the"
    ]
   },
   {
    "expected": "They forgot the name yesterday",
    "meaning": "Они вчера забыли имя",
    "wrong": "They did not forget the name yesterday",
    "wrongMeaning": "Они вчера не забыли имя",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-A03-009",
      "form": "name"
     }
    ],
    "grammar": [
     "G77.contrast",
     "G18.the"
    ]
   }
  ]
 },
 {
  "key": "L-E08-007",
  "form": "forgotten",
  "role": "past_participle",
  "grammar": "G76.participle",
  "scene": "Сообщение об уже достигнутом результате",
  "rows": [
   {
    "expected": "I have already forgotten the address",
    "meaning": "Я уже забыл адрес",
    "wrong": "I have not forgotten the address",
    "wrongMeaning": "Я ещё не забыл адрес",
    "alternatives": [
     "I already forgot the address"
    ],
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
      "id": "L-E09-015",
      "form": "already"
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
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   },
   {
    "expected": "We have already forgotten the time",
    "meaning": "Мы уже забыли время",
    "wrong": "We have not forgotten the time",
    "wrongMeaning": "Мы ещё не забыли время",
    "alternatives": [
     "We already forgot the time"
    ],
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
      "id": "L-E09-015",
      "form": "already"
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
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   },
   {
    "expected": "They have already forgotten the question",
    "meaning": "Они уже забыли вопрос",
    "wrong": "They have not forgotten the question",
    "wrongMeaning": "Они ещё не забыли вопрос",
    "alternatives": [
     "They already forgot the question"
    ],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-005",
      "form": "question"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   }
  ]
 },
 {
  "key": "L-K02-006",
  "form": "gave",
  "role": "past",
  "grammar": "G77.contrast",
  "scene": "Рассказ о вчерашнем событии",
  "rows": [
   {
    "expected": "I gave the key to the guest yesterday",
    "meaning": "Я вчера передал ключ гостю",
    "wrong": "I did not give the key to the guest yesterday",
    "wrongMeaning": "Я вчера не передал ключ гостю",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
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
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-H01-004",
      "form": "guest"
     }
    ],
    "grammar": [
     "G77.contrast",
     "G18.the"
    ]
   },
   {
    "expected": "We gave the pen to the student yesterday",
    "meaning": "Мы вчера передали ручку ученику",
    "wrong": "We did not give the pen to the student yesterday",
    "wrongMeaning": "Мы вчера не передали ручку ученику",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-002",
      "form": "pen"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-K01-006",
      "form": "student"
     }
    ],
    "grammar": [
     "G77.contrast",
     "G18.the"
    ]
   },
   {
    "expected": "They gave the book to the teacher yesterday",
    "meaning": "Они вчера передали книгу учителю",
    "wrong": "They did not give the book to the teacher yesterday",
    "wrongMeaning": "Они вчера не передали книгу учителю",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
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
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-K01-007",
      "form": "teacher"
     }
    ],
    "grammar": [
     "G77.contrast",
     "G18.the"
    ]
   }
  ]
 },
 {
  "key": "L-K02-006",
  "form": "given",
  "role": "past_participle",
  "grammar": "G76.participle",
  "scene": "Сообщение об уже достигнутом результате",
  "rows": [
   {
    "expected": "I have already given the form to the doctor",
    "meaning": "Я уже передал анкету врачу",
    "wrong": "I have not given the form to the doctor",
    "wrongMeaning": "Я ещё не передал анкету врачу",
    "alternatives": [
     "I already gave the form to the doctor"
    ],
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
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-023",
      "form": "form"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-E06-007",
      "form": "doctor"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   },
   {
    "expected": "We have already given the ticket to the guest",
    "meaning": "Мы уже передали билет гостю",
    "wrong": "We have not given the ticket to the guest",
    "wrongMeaning": "Мы ещё не передали билет гостю",
    "alternatives": [
     "We already gave the ticket to the guest"
    ],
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
      "id": "L-E09-015",
      "form": "already"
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
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-H01-004",
      "form": "guest"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   },
   {
    "expected": "They have already given the phone to their friend",
    "meaning": "Они уже отдали телефон своему другу",
    "wrong": "They have not given the phone to their friend",
    "wrongMeaning": "Они ещё не отдали телефон своему другу",
    "alternatives": [
     "They already gave the phone to their friend"
    ],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-E09-015",
      "form": "already"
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
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A06-010",
      "form": "their"
     },
     {
      "id": "L-K01-004",
      "form": "friend"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G18.the",
     "G19.their"
    ]
   }
  ]
 },
 {
  "key": "L-K09-009",
  "form": "wrote",
  "role": "past",
  "grammar": "G77.contrast",
  "scene": "Рассказ о вчерашнем событии",
  "rows": [
   {
    "expected": "I wrote the address yesterday",
    "meaning": "Я вчера записал адрес",
    "wrong": "I did not write the address yesterday",
    "wrongMeaning": "Я вчера не записал адрес",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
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
     "G77.contrast",
     "G18.the"
    ]
   },
   {
    "expected": "We wrote the name yesterday",
    "meaning": "Мы вчера записали имя",
    "wrong": "We did not write the name yesterday",
    "wrongMeaning": "Мы вчера не записали имя",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-A03-009",
      "form": "name"
     }
    ],
    "grammar": [
     "G77.contrast",
     "G18.the"
    ]
   },
   {
    "expected": "They wrote the word yesterday",
    "meaning": "Они вчера записали слово",
    "wrong": "They did not write the word yesterday",
    "wrongMeaning": "Они вчера не записали слово",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-020",
      "form": "word"
     }
    ],
    "grammar": [
     "G77.contrast",
     "G18.the"
    ]
   }
  ]
 },
 {
  "key": "L-K09-009",
  "form": "written",
  "role": "past_participle",
  "grammar": "G76.participle",
  "scene": "Сообщение об уже достигнутом результате",
  "rows": [
   {
    "expected": "I have already written the message",
    "meaning": "Я уже написал сообщение",
    "wrong": "I have not written the message",
    "wrongMeaning": "Я ещё не написал сообщение",
    "alternatives": [
     "I already wrote the message"
    ],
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
      "id": "L-E09-015",
      "form": "already"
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
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   },
   {
    "expected": "We have already written the question",
    "meaning": "Мы уже написали вопрос",
    "wrong": "We have not written the question",
    "wrongMeaning": "Мы ещё не написали вопрос",
    "alternatives": [
     "We already wrote the question"
    ],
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
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-U03-005",
      "form": "question"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   },
   {
    "expected": "They have already written their names",
    "meaning": "Они уже написали свои имена",
    "wrong": "They have not written their names",
    "wrongMeaning": "Они ещё не написали свои имена",
    "alternatives": [
     "They already wrote their names"
    ],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-A06-010",
      "form": "their"
     },
     {
      "id": "L-A03-009",
      "form": "names"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G19.their",
     "G16.s"
    ]
   }
  ]
 },
 {
  "key": "L-K09-010",
  "form": "spoke",
  "role": "past",
  "grammar": "G77.contrast",
  "scene": "Рассказ о вчерашнем событии",
  "rows": [
   {
    "expected": "I spoke English yesterday",
    "meaning": "Я вчера говорил по-английски",
    "wrong": "I did not speak English yesterday",
    "wrongMeaning": "Я вчера не говорил по-английски",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     },
     {
      "id": "L-U03-002",
      "form": "English"
     }
    ],
    "grammar": [
     "G77.contrast"
    ]
   },
   {
    "expected": "We spoke to the teacher yesterday",
    "meaning": "Мы вчера поговорили с учителем",
    "wrong": "We did not speak to the teacher yesterday",
    "wrongMeaning": "Мы вчера не говорили с учителем",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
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
     "G77.contrast",
     "G18.the"
    ]
   },
   {
    "expected": "They spoke to the guest yesterday",
    "meaning": "Они вчера поговорили с гостем",
    "wrong": "They did not speak to the guest yesterday",
    "wrongMeaning": "Они вчера не говорили с гостем",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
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
      "id": "L-H01-004",
      "form": "guest"
     }
    ],
    "grammar": [
     "G77.contrast",
     "G18.the"
    ]
   }
  ]
 },
 {
  "key": "L-K09-010",
  "form": "spoken",
  "role": "past_participle",
  "grammar": "G76.participle",
  "scene": "Сообщение об уже достигнутом результате",
  "rows": [
   {
    "expected": "I have already spoken to the doctor",
    "meaning": "Я уже поговорил с врачом",
    "wrong": "I have not spoken to the doctor",
    "wrongMeaning": "Я ещё не поговорил с врачом",
    "alternatives": [
     "I already spoke to the doctor"
    ],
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
      "id": "L-E09-015",
      "form": "already"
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
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   },
   {
    "expected": "We have already spoken to the student",
    "meaning": "Мы уже поговорили с учеником",
    "wrong": "We have not spoken to the student",
    "wrongMeaning": "Мы ещё не поговорили с учеником",
    "alternatives": [
     "We already spoke to the student"
    ],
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
      "id": "L-E09-015",
      "form": "already"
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
      "id": "L-K01-006",
      "form": "student"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G18.the"
    ]
   },
   {
    "expected": "They have already spoken to their friend",
    "meaning": "Они уже поговорили со своим другом",
    "wrong": "They have not spoken to their friend",
    "wrongMeaning": "Они ещё не поговорили со своим другом",
    "alternatives": [
     "They already spoke to their friend"
    ],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-U06-031",
      "form": "have"
     },
     {
      "id": "L-E09-015",
      "form": "already"
     },
     {
      "id": "L-U06-001",
      "form": "to"
     },
     {
      "id": "L-A06-010",
      "form": "their"
     },
     {
      "id": "L-K01-004",
      "form": "friend"
     }
    ],
    "grammar": [
     "G76.participle",
     "G77.already",
     "G19.their"
    ]
   }
  ]
 }
];
export const makeIrregularFormReference=(source,map,route,model)=>makeContextualFormReference(source,map,route,model,authored,'irregular_form_context');
