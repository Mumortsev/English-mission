// B07-02: author-reviewed finite realizations of the two auxiliary senses.
// A canonical lemma is an index, not an observed inflected surface. No evidence is emitted for bare be.
import {makeLexicalReferenceEvaluator} from './07_PRIORITY_LEXICAL_REFERENCE.mjs';
const authored=[
 {
  "key": "L-U06-032",
  "form": "am",
  "grammar": "G46.ing",
  "rows": [
   {
    "expected": "I am working",
    "meaning": "Я сейчас работаю",
    "wrong": "I work",
    "wrongMeaning": "Я работаю вообще",
    "alternatives": [
     "I'm working"
    ],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-001",
      "form": "working"
     }
    ],
    "scene": "Наблюдение: действие в процессе / 1",
    "grammar": [
     "G46.ing"
    ]
   },
   {
    "expected": "I am reading",
    "meaning": "Я сейчас читаю",
    "wrong": "I read",
    "wrongMeaning": "Я читаю вообще",
    "alternatives": [
     "I'm reading"
    ],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-008",
      "form": "reading"
     }
    ],
    "scene": "Наблюдение: действие в процессе / 2",
    "grammar": [
     "G46.ing"
    ]
   },
   {
    "expected": "I am walking",
    "meaning": "Я сейчас иду пешком",
    "wrong": "I walk",
    "wrongMeaning": "Я хожу пешком вообще",
    "alternatives": [
     "I'm walking"
    ],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K09-011",
      "form": "walking"
     }
    ],
    "scene": "Наблюдение: действие в процессе / 3",
    "grammar": [
     "G46.ing"
    ]
   }
  ]
 },
 {
  "key": "L-U06-032",
  "form": "is",
  "grammar": "G46.sing",
  "rows": [
   {
    "expected": "She is waiting",
    "meaning": "Она сейчас ждёт",
    "wrong": "She waits",
    "wrongMeaning": "Она обычно ждёт",
    "alternatives": [
     "She's waiting"
    ],
    "lexical": [
     {
      "id": "L-A01-002",
      "form": "she"
     },
     {
      "id": "L-K02-021",
      "form": "waiting"
     }
    ],
    "scene": "Наблюдение: действие в процессе / 1",
    "grammar": [
     "G46.sing"
    ]
   },
   {
    "expected": "He is cooking",
    "meaning": "Он сейчас готовит еду",
    "wrong": "He cooks",
    "wrongMeaning": "Он обычно готовит еду",
    "alternatives": [
     "He's cooking"
    ],
    "lexical": [
     {
      "id": "L-A01-001",
      "form": "he"
     },
     {
      "id": "L-K09-014",
      "form": "cooking"
     }
    ],
    "scene": "Наблюдение: действие в процессе / 2",
    "grammar": [
     "G46.sing"
    ]
   },
   {
    "expected": "She is studying",
    "meaning": "Она сейчас занимается учёбой",
    "wrong": "She studies",
    "wrongMeaning": "Она учится вообще",
    "alternatives": [
     "She's studying"
    ],
    "lexical": [
     {
      "id": "L-A01-002",
      "form": "she"
     },
     {
      "id": "L-K09-006",
      "form": "studying"
     }
    ],
    "scene": "Наблюдение: действие в процессе / 3",
    "grammar": [
     "G46.sing"
    ]
   }
  ]
 },
 {
  "key": "L-U06-032",
  "form": "are",
  "grammar": "G46.plural",
  "rows": [
   {
    "expected": "They are reading",
    "meaning": "Они сейчас читают",
    "wrong": "They read",
    "wrongMeaning": "Они читают вообще",
    "alternatives": [
     "They're reading"
    ],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-K09-008",
      "form": "reading"
     }
    ],
    "scene": "Наблюдение: действие в процессе / 1",
    "grammar": [
     "G46.plural"
    ]
   },
   {
    "expected": "We are listening",
    "meaning": "Мы сейчас слушаем",
    "wrong": "We listen",
    "wrongMeaning": "Мы обычно слушаем",
    "alternatives": [
     "We're listening"
    ],
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K02-013",
      "form": "listening"
     }
    ],
    "scene": "Наблюдение: действие в процессе / 2",
    "grammar": [
     "G46.plural"
    ]
   },
   {
    "expected": "They are sleeping",
    "meaning": "Они сейчас спят",
    "wrong": "They sleep",
    "wrongMeaning": "Они спят вообще",
    "alternatives": [
     "They're sleeping"
    ],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-K09-022",
      "form": "sleeping"
     }
    ],
    "scene": "Наблюдение: действие в процессе / 3",
    "grammar": [
     "G46.plural"
    ]
   }
  ]
 },
 {
  "key": "L-U06-032",
  "form": "was",
  "grammar": "G74.was",
  "rows": [
   {
    "expected": "I was waiting",
    "meaning": "Я в тот момент ждал",
    "wrong": "I waited",
    "wrongMeaning": "Я подождал (завершённое действие)",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-021",
      "form": "waiting"
     }
    ],
    "scene": "Воспоминание: действие в указанный момент прошлого / 1",
    "grammar": [
     "G74.was"
    ]
   },
   {
    "expected": "He was reading",
    "meaning": "Он в тот момент читал",
    "wrong": "He reads",
    "wrongMeaning": "Он обычно читает",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-001",
      "form": "he"
     },
     {
      "id": "L-K09-008",
      "form": "reading"
     }
    ],
    "scene": "Воспоминание: действие в указанный момент прошлого / 2",
    "grammar": [
     "G74.was"
    ]
   },
   {
    "expected": "She was working",
    "meaning": "Она в тот момент работала",
    "wrong": "She works",
    "wrongMeaning": "Она работает вообще",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-002",
      "form": "she"
     },
     {
      "id": "L-K09-001",
      "form": "working"
     }
    ],
    "scene": "Воспоминание: действие в указанный момент прошлого / 3",
    "grammar": [
     "G74.was"
    ]
   }
  ]
 },
 {
  "key": "L-U06-032",
  "form": "were",
  "grammar": "G74.were",
  "rows": [
   {
    "expected": "We were walking",
    "meaning": "Мы в тот момент шли пешком",
    "wrong": "We walk",
    "wrongMeaning": "Мы обычно ходим пешком",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K09-011",
      "form": "walking"
     }
    ],
    "scene": "Воспоминание: действие в указанный момент прошлого / 1",
    "grammar": [
     "G74.were"
    ]
   },
   {
    "expected": "They were talking",
    "meaning": "Они в тот момент разговаривали",
    "wrong": "They talk",
    "wrongMeaning": "Они обычно разговаривают",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-006",
      "form": "they"
     },
     {
      "id": "L-U01-011",
      "form": "talking"
     }
    ],
    "scene": "Воспоминание: действие в указанный момент прошлого / 2",
    "grammar": [
     "G74.were"
    ]
   },
   {
    "expected": "We were cooking",
    "meaning": "Мы в тот момент готовили еду",
    "wrong": "We cook",
    "wrongMeaning": "Мы обычно готовим еду",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A01-005",
      "form": "we"
     },
     {
      "id": "L-K09-014",
      "form": "cooking"
     }
    ],
    "scene": "Воспоминание: действие в указанный момент прошлого / 3",
    "grammar": [
     "G74.were"
    ]
   }
  ]
 },
 {
  "key": "L-U06-033",
  "form": "am",
  "grammar": "G86.present",
  "rows": [
   {
    "expected": "I am paid every week",
    "meaning": "Мне платят каждую неделю",
    "wrong": "I pay every week",
    "wrongMeaning": "Я плачу каждую неделю",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-029",
      "form": "paid"
     },
     {
      "id": "L-K11-002",
      "form": "every"
     },
     {
      "id": "L-K06-008",
      "form": "week"
     }
    ],
    "scene": "Сообщение о порядке обслуживания / 1",
    "grammar": [
     "G86.present"
    ]
   },
   {
    "expected": "I am called every day",
    "meaning": "Мне звонят каждый день",
    "wrong": "I call every day",
    "wrongMeaning": "Я звоню каждый день",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-K02-031",
      "form": "called"
     },
     {
      "id": "L-K11-002",
      "form": "every"
     },
     {
      "id": "L-C03-027",
      "form": "day"
     }
    ],
    "scene": "Сообщение о порядке обслуживания / 2",
    "grammar": [
     "G86.present"
    ]
   },
   {
    "expected": "I am checked every day",
    "meaning": "Меня проверяют каждый день",
    "wrong": "I check every day",
    "wrongMeaning": "Я проверяю каждый день",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-P06-001",
      "form": "I"
     },
     {
      "id": "L-E01-005",
      "form": "checked"
     },
     {
      "id": "L-K11-002",
      "form": "every"
     },
     {
      "id": "L-C03-027",
      "form": "day"
     }
    ],
    "scene": "Сообщение о порядке обслуживания / 3",
    "grammar": [
     "G86.present"
    ]
   }
  ]
 },
 {
  "key": "L-U06-033",
  "form": "is",
  "grammar": "G86.present",
  "rows": [
   {
    "expected": "The room is cleaned every day",
    "meaning": "Комнату убирают каждый день",
    "wrong": "The room was cleaned yesterday",
    "wrongMeaning": "Комнату убрали вчера",
    "alternatives": [],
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
      "id": "L-E01-003",
      "form": "cleaned"
     },
     {
      "id": "L-K11-002",
      "form": "every"
     },
     {
      "id": "L-C03-027",
      "form": "day"
     }
    ],
    "scene": "Сообщение о порядке обслуживания / 1",
    "grammar": [
     "G86.present",
     "G18.the"
    ]
   },
   {
    "expected": "The car is washed every week",
    "meaning": "Машину моют каждую неделю",
    "wrong": "The car was washed yesterday",
    "wrongMeaning": "Машину помыли вчера",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-T01-001",
      "form": "car"
     },
     {
      "id": "L-U01-005",
      "form": "washed"
     },
     {
      "id": "L-K11-002",
      "form": "every"
     },
     {
      "id": "L-K06-008",
      "form": "week"
     }
    ],
    "scene": "Сообщение о порядке обслуживания / 2",
    "grammar": [
     "G86.present",
     "G18.the"
    ]
   },
   {
    "expected": "The door is closed every day",
    "meaning": "Дверь закрывают каждый день",
    "wrong": "The door was closed yesterday",
    "wrongMeaning": "Дверь закрыли вчера",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-006",
      "form": "door"
     },
     {
      "id": "L-K02-025",
      "form": "closed"
     },
     {
      "id": "L-K11-002",
      "form": "every"
     },
     {
      "id": "L-C03-027",
      "form": "day"
     }
    ],
    "scene": "Сообщение о порядке обслуживания / 3",
    "grammar": [
     "G86.present",
     "G18.the"
    ]
   }
  ]
 },
 {
  "key": "L-U06-033",
  "form": "are",
  "grammar": "G86.present",
  "rows": [
   {
    "expected": "The tickets are checked every day",
    "meaning": "Билеты проверяют каждый день",
    "wrong": "The tickets were checked yesterday",
    "wrongMeaning": "Билеты проверили вчера",
    "alternatives": [],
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
      "id": "L-E01-005",
      "form": "checked"
     },
     {
      "id": "L-K11-002",
      "form": "every"
     },
     {
      "id": "L-C03-027",
      "form": "day"
     }
    ],
    "scene": "Сообщение о порядке обслуживания / 1",
    "grammar": [
     "G86.present",
     "G18.the",
     "G16.s"
    ]
   },
   {
    "expected": "The tables are cleaned every day",
    "meaning": "Столы убирают каждый день",
    "wrong": "The tables were cleaned yesterday",
    "wrongMeaning": "Столы убрали вчера",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-008",
      "form": "tables"
     },
     {
      "id": "L-E01-003",
      "form": "cleaned"
     },
     {
      "id": "L-K11-002",
      "form": "every"
     },
     {
      "id": "L-C03-027",
      "form": "day"
     }
    ],
    "scene": "Сообщение о порядке обслуживания / 2",
    "grammar": [
     "G86.present",
     "G18.the",
     "G16.s"
    ]
   },
   {
    "expected": "The windows are washed every week",
    "meaning": "Окна моют каждую неделю",
    "wrong": "The windows were washed yesterday",
    "wrongMeaning": "Окна помыли вчера",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-007",
      "form": "windows"
     },
     {
      "id": "L-U01-005",
      "form": "washed"
     },
     {
      "id": "L-K11-002",
      "form": "every"
     },
     {
      "id": "L-K06-008",
      "form": "week"
     }
    ],
    "scene": "Сообщение о порядке обслуживания / 3",
    "grammar": [
     "G86.present",
     "G18.the",
     "G16.s"
    ]
   }
  ]
 },
 {
  "key": "L-U06-033",
  "form": "was",
  "grammar": "G86.past",
  "rows": [
   {
    "expected": "The phone was repaired yesterday",
    "meaning": "Телефон починили вчера",
    "wrong": "The phone is repaired every week",
    "wrongMeaning": "Телефон ремонтируют каждую неделю",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-P04-001",
      "form": "phone"
     },
     {
      "id": "L-E07-008",
      "form": "repaired"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     }
    ],
    "scene": "Отчёт о выполненной услуге в прошлом / 1",
    "grammar": [
     "G86.past",
     "G18.the"
    ]
   },
   {
    "expected": "The bill was paid yesterday",
    "meaning": "Счёт оплатили вчера",
    "wrong": "The bill is paid every week",
    "wrongMeaning": "Счёт оплачивают каждую неделю",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K05-023",
      "form": "bill"
     },
     {
      "id": "L-K02-029",
      "form": "paid"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     }
    ],
    "scene": "Отчёт о выполненной услуге в прошлом / 2",
    "grammar": [
     "G86.past",
     "G18.the"
    ]
   },
   {
    "expected": "The room was booked yesterday",
    "meaning": "Номер забронировали вчера",
    "wrong": "The room is booked every week",
    "wrongMeaning": "Номер бронируют каждую неделю",
    "alternatives": [],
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
      "id": "L-E01-001",
      "form": "booked"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     }
    ],
    "scene": "Отчёт о выполненной услуге в прошлом / 3",
    "grammar": [
     "G86.past",
     "G18.the"
    ]
   }
  ]
 },
 {
  "key": "L-U06-033",
  "form": "were",
  "grammar": "G86.past",
  "rows": [
   {
    "expected": "The bags were checked yesterday",
    "meaning": "Сумки проверили вчера",
    "wrong": "The bags are checked every day",
    "wrongMeaning": "Сумки проверяют каждый день",
    "alternatives": [],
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
      "id": "L-E01-005",
      "form": "checked"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     }
    ],
    "scene": "Отчёт о выполненной услуге в прошлом / 1",
    "grammar": [
     "G86.past",
     "G18.the",
     "G16.s"
    ]
   },
   {
    "expected": "The doors were opened yesterday",
    "meaning": "Двери открыли вчера",
    "wrong": "The doors are opened every day",
    "wrongMeaning": "Двери открывают каждый день",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-K04-006",
      "form": "doors"
     },
     {
      "id": "L-K02-024",
      "form": "opened"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     }
    ],
    "scene": "Отчёт о выполненной услуге в прошлом / 2",
    "grammar": [
     "G86.past",
     "G18.the",
     "G16.s"
    ]
   },
   {
    "expected": "The cars were repaired yesterday",
    "meaning": "Машины отремонтировали вчера",
    "wrong": "The cars are repaired every week",
    "wrongMeaning": "Машины ремонтируют каждую неделю",
    "alternatives": [],
    "lexical": [
     {
      "id": "L-A02-007",
      "form": "the"
     },
     {
      "id": "L-T01-001",
      "form": "cars"
     },
     {
      "id": "L-E07-008",
      "form": "repaired"
     },
     {
      "id": "L-K06-003",
      "form": "yesterday"
     }
    ],
    "scene": "Отчёт о выполненной услуге в прошлом / 3",
    "grammar": [
     "G86.past",
     "G18.the",
     "G16.s"
    ]
   }
  ]
 }
];
export function makeAuxiliaryReference(source,map,route,model){const L=new Map(map.lexical.map(x=>[x.key,x]));const reviewed=structuredClone(authored);for(const g of reviewed.filter(g=>g.key==='L-U06-032'))for(const q of g.rows){q.assessedContextForms=[];q.lexical=q.lexical.map(d=>{const base=L.get(d.id).forms[0];if(d.form!==base&&d.form.endsWith('ing')&&q.expected.split(' ').includes(d.form)){q.assessedContextForms.push({id:d.id,form:d.form,base});return {id:d.id,form:base};}return d;});if(q.assessedContextForms.length!==1)throw Error('progressive predicate '+q.expected);}return makeContextualFormReference(source,map,route,model,reviewed,'finite_auxiliary_context');}
export function makeContextualFormReference(source,map,route,model,groups,transfer){
 const L=new Map(map.lexical.map(x=>[x.key,x])),M=new Map(map.micro.map(x=>[x.id,x]));const tasks=[];
 function grammarDep(id,ch,preferred=ch){const g=M.get(id),modality=g.channels.includes(ch)?ch:g.channels.includes(preferred)?preferred:g.channels.includes('R')?'R':'L';if(!g.channels.includes(modality))throw Error('grammar channel '+id);return {id,modality,prerequisites:Object.fromEntries([...new Set([...g.requiresAll,...(g.requiresAny[0]??[])])].map(z=>[z,grammarDep(z,modality,preferred)]))};}
 for(const g of groups){const l=L.get(g.key),src=source.entries.find(x=>x.key===g.key);if(!l||!src||(l.forms[0]===g.form&&!(g.sameSurfaceRole===true&&['past','past_participle'].includes(g.role)))||!l.forms.includes(g.form)||g.rows.length!==3||(src.samples??src.contexts)?.length!==3)throw Error('auxiliary identity '+g.key);
 for(const ch of (g.channels??l.channels))for(let i=0;i<3;i++){if(!l.channels.includes(ch))throw Error('variant channel '+g.key);const q=g.rows[i],c=(src.samples??src.contexts)[i],productive=['S','W'].includes(ch);const suffix=transfer==='contextual_verb_role'?':'+g.role:'';const id='LX07-FORM-'+g.key+'-'+g.form+'-'+ch+'-'+(i+1)+suffix;
 const dependencies=[...q.lexical.map(d=>({...d,modality:ch})),...(productive?q.grammar.map(x=>grammarDep(ch==='S'?({'G54.d':'G54.ed','G54.ied':'G54.ed','G54.double':'G54.ed','G46.drop-e':'G46.ing','G46.double':'G46.ing','G49.ier':'G49.er','G49.double':'G49.er'}[x]??x):x,ch)):[])];const chapter=Math.max(l.chapter,...q.lexical.map(d=>L.get(d.id).chapter),...q.grammar.map(x=>M.get(x).chapter),g.minChapter??(g.role==='past'?12:g.role==='past_participle'?16:0));
 const raw=[q.meaning,q.wrongMeaning,...(q.distractors??g.rows.filter((_,j)=>i!==j).map(x=>x.meaning))],shift=(i+(ch==='L'?1:0))%4;if(new Set(raw).size!==4)throw Error(id+' choices');const choices=[...raw.slice(shift),...raw.slice(0,shift)].map((item,j)=>({item,id:'option-'+(j+1)}));
 const visible={scene:(productive?q.scene:q.recognitionScene)??g.scene??(g.key==='L-U06-032'?'Сообщение о действии':'Сообщение об обслуживании'),role:productive?'Передай факт без английского образца.':'Определи смысл сообщения.',prompt:productive?(q.prompt??'Скажи или напиши указанное сообщение.'):'Выбери точный смысл сообщения.',...(productive?{card:{item:q.meaning}}:{choices,...(ch==='R'?{reading:q.expected}:{})})};
 tasks.push({id,target:{id:g.key,modality:ch,form:g.form},band:map.chapters[chapter].band,scope:l.scope,chapter,phase:i===2?'review':'independent',channels:[ch],dependencies,contextKey:c.id+':'+g.form+suffix,factKey:c.factGroup+':'+g.form+suffix,sourceContextId:c.id,sourceFactId:c.factGroup,sourceCue:c.cueRu,minimumHoursAfterIndependent:i===2?24:0,fresh:true,authorValidated:true,exactDependenciesComplete:true,reviewScope:'author_reference_only',lexicalTransfer:transfer,construction:g.grammar,formRole:g.role??'auxiliary_context',visible,evaluator:{expected:q.expected,accepted:[q.expected],meaningAlternatives:q.alternatives,wrong:[q.wrong],choiceId:choices.find(x=>x.item===q.meaning).id,form:g.form,meaning:src.meaningRu,...(q.assessedContextForms?{assessedContextForms:q.assessedContextForms}:{}),...(q.pronunciation?{pronunciation:q.pronunciation}:{})},delivery:{mode:ch==='R'?'reading_observation':ch==='L'?'audio_observation':ch==='S'?'recorded_speech':'authored_text',audio:ch==='L'?q.expected:null,stimulusId:id+':stimulus',...(q.pronunciation&&ch==='L'?{pronunciation:q.pronunciation}:{})},checkpoint:null});}}
 return makeLexicalReferenceEvaluator(tasks,map,route,model);
}
