import { zeroRecordings } from './zero.js';
import { welcomeRecordings } from './welcome.js';

// Display text uses airport notation. The recordings pronounce flight IDs digit by digit.
const lines = [
  ["mayaPassport", "Maya", "Good morning. May I see your passport, please?", "Доброе утро. Покажите, пожалуйста, ваш паспорт."],
  ["travelerPassport", "Traveller", "Of course. Here you are.", "Конечно. Вот, пожалуйста."],
  ["mayaLuggage", "Maya", "Do you have any luggage to check in?", "У вас есть багаж для сдачи?"],
  ["travelerBag", "Traveller", "Yes, I do. I have one suitcase.", "Да. У меня один чемодан."],
  ["mayaSeat", "Maya", "Would you like a window seat or an aisle seat?", "Вы хотите место у окна или у прохода?"],
  ["travelerWindow", "Traveller", "I'd like a window seat, please.", "Я хотел бы место у окна, пожалуйста."],
  ["mayaPass", "Maya", "Here is your boarding pass. Your gate is A6.", "Вот ваш посадочный талон. Ваш выход — A6."],
  ["travelerThanks", "Traveller", "Thank you very much.", "Большое спасибо."],
  ["checkDictation", "Traveller", "I have two suitcases.", "У меня два чемодана."],
  ["checkRequest", "Traveller", "Can I have an aisle seat, please?", "Можно мне место у прохода, пожалуйста?"],
  ["gateAnnouncement", "Announcer", "Attention, passengers on flight EM204 to London. Your gate has changed from A6 to B12. Boarding starts at 2:45 p.m.", "Вниманию пассажиров рейса EM204 в Лондон. Выход изменён с A6 на B12. Посадка начинается в 14:45."],
  ["gateFinal", "Announcer", "Flight EM204 to London will now board at gate C8. The new boarding time is 3:10 p.m.", "Посадка на рейс EM204 в Лондон переносится к выходу C8. Новое время посадки — 15:10."],
  ["travelerGate", "Traveller", "Excuse me. Where is gate B12?", "Извините. Где выход B12?"],
  ["leoBoard", "Leo", "You can check the departures board.", "Вы можете посмотреть на табло вылетов."],
  ["travelerDirections", "Traveller", "How can I get there?", "Как мне туда пройти?"],
  ["leoDirections", "Leo", "Go straight ahead, then turn left at the café. Gate B12 is on your right.", "Идите прямо, затем поверните налево у кафе. Выход B12 будет справа."],
  ["leoFinalDirections", "Leo", "Go straight ahead, then turn right at the café. Gate C8 is on your left.", "Идите прямо, затем поверните направо у кафе. Выход C8 будет слева."],
  ["gateDictation", "Leo", "Turn left at the café.", "Поверните налево у кафе."]
];

export const recordings = {
  ...Object.fromEntries(lines.map(([key, speaker, en, ru]) =>
    [key, { file: `./audio/${key}.mp3`, en, ru, speaker }]
  )),
  ...welcomeRecordings,
  ...zeroRecordings,
};
