// Stage07: contextual reference decisions for existing concrete priority lexical cues.
// Facts are shared between channels; these do not add story missions or count as learner evidence.
import {DAY} from './06_ADAPTIVE_ENGINE.mjs';
const norm=s=>typeof s==='string'?s.normalize('NFKC').replace(/’/g,"'").trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!?]+$/,''):null;
const explicitPhraseReviews={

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
     if(k.accepted.some(x=>norm(x)===answer)){semantic='correct';const calendarWriting=ch==='W'&&/^L-C0[12]-/.test(t.target.id);const literal=String(input.text??'').normalize('NFKC').replace(/’/g,"'").trim();targetForm=calendarWriting&&!literal.includes(t.target.form)?'incorrect':'correct';}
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
