// Checked against the canonical questions and keys. These exercises assess factual
// comprehension or sound discrimination, never free speech or CEFR certification.
const q=(prompt,answers,options)=>({prompt,answers:answers.split('|'),...(options?{options}: {})});
const pairs=(options,keys)=>options.split(';').map((p,i)=>q('Запись '+(i+1),keys.split(';')[i],p.split('/')));
const repeat=(options,n,keys)=>Array.from({length:n},(_,i)=>q('Запись '+(i+1),keys[i],options));
const read={
 'A1-RD02-1':[q('Which place is closed on Sunday?','Library|the library|West Park Library|библиотека'),q('Where can you swim at seven in the evening on Friday?','Sports centre|the sports centre|West Park Sports Centre|sports center|спортцентр|спортивный центр'),q('How much is a library card?','Free|free of charge|£0|0|бесплатно'),q('What must you bring to swim?','Your own towel|a towel|towel|own towel|полотенце|своё полотенце'),q('Can you pay by card at the café today?','No|no, you cannot|no, you can’t|нет'),q('Where can you have breakfast at eleven?','Café|cafe|the café|the cafe|West Park Café|кафе')],
 'A1-RD02-2':[q('Where is Mia at first?','At the station|station|the station|на вокзале|у вокзала|на станции'),q('Why is Leo late?','His bus is late|the bus is late|bus is late|автобус опаздывает|автобус опоздал'),q('Which café is their meeting place?','Green Café|Green Cafe'),q('Which street is it on?','King Street|King St|Кинг-стрит'),q('What time can Leo arrive?','10:30|half past ten|ten thirty|в 10:30'),q('What drink does Mia want?','Tea|a tea|чай')],
 'A1-RD02-3':[q('When does Mark come home?','At six in the evening|six in the evening|6 pm|6:00 pm|18:00|в шесть вечера'),q('What is the key in his pocket like?','Small and silver|silver and small|маленький и серебристый|маленький серебристый'),q('Who has another flat key?','His sister|sister|Mark’s sister|его сестра|сестра'),q('Where is his sister?','Supermarket|at the supermarket|in the supermarket|в супермаркете'),q('Where is the correct key?','Kitchen table|on the kitchen table|на кухонном столе'),q('What does the silver key open?','Bicycle lock|bicycle|bike lock|bike|замок велосипеда|велосипед')]
};
const listen={
 'A1-L02-1':[q('Кто говорит о библиотеке?','Emma|Эмма'),q('Где ждёт первый человек?','Front door of the library, Park Street|near the front door of the library on Park Street|у входа в библиотеку на Парк-стрит|у входа в библиотеку'),q('Во сколько начинается встреча?','10:15|ten fifteen|a quarter past ten|в 10:15'),q('Где ждёт второй?','Sports centre, Green Street|outside the sports centre on Green Street|sports centre|sports center|у спортивного центра|у спортцентра|у спортивного центра на Грин-стрит'),q('Какое время он предлагает?','11:30|half past eleven|eleven thirty|в 11:30'),q('Какую вещь нужно принести на занятие Эммы?','Notebook|a notebook|тетрадь|блокнот')],
 'A1-L02-2':[q('Какого цвета куртку хочет покупатель?','Blue|синюю|синий|синяя'),q('Какой размер?','Medium|M|средний'),q('Сколько стоит синяя?','£45|45|45 pounds|forty-five pounds|45 фунтов'),q('Сколько стоит серая?','£35|35|35 pounds|thirty-five pounds|35 фунтов'),q('Какую выбирает покупатель?','Grey|gray|grey jacket|gray jacket|серую|серая'),q('Почему?','Cheaper and fits well|it is cheaper and fits well|cheaper and it fits well|дешевле и хорошо сидит|дешевле и подходит по размеру')]
};
const sound={
 'A1-SOUND-001':pairs('cat/cut;cap/cup;hat/hut;bag/bug;cat/cut;cap/cup;hat/hut;bag/bug','cat;cup;hut;bag;cut;cap;hat;bug'),
 'A1-SOUND-004':pairs('pen/pan;bed/bad;men/man;said/sad;pen/pan;bed/bad;men/man;said/sad','pan;bed;man;said;pen;bad;men;sad'),
 'A1-SOUND-006':pairs('hat/at;hair/air;heat/eat;hill/ill;hat/at;hair/air;heat/eat;hill/ill','at;hair;eat;hill;hat;air;heat;ill'),
 'A1-SOUND-008':pairs('bat/bad;bet/bed;back/bag;pick/pig;bat/bad;bet/bed;back/bag;pick/pig','bad;bet;bag;pick;bat;bed;back;pig'),
 'A1-SOUND-010':pairs('sin/sing;thin/thing;ran/rang;win/wing;sin/sing;thin/thing;ran/rang;win/wing','sing;thin;rang;win;sin;thing;ran;wing'),
 'A1-SOUND-012':repeat(['1','2'],8,['1','2','1','2','1','2','2','2']),
 'A1-SOUND-017':['cup/tea','go/school','bread/cheese','bottle/water','bag/apples','cup/coffee'].map((a,i)=>q('Фраза '+(i+1)+': два смысловых слова',a+'|'+a.replace('/',' '))),
 'A1-SOUND-019':[q('Направление','right|направо'),q('Место','library|библиотека'),q('Число','sixteen|16'),q('День','Saturday|суббота')],
 'A1-SOUND-025':['I/waiting','she/reading','they/sitting','we/going','he/working','you/listening'].map((a,i)=>q('Реплика '+(i+1)+': кто и действие',a+'|'+a.replace('/',' '))),
 'A1-SOUND-029':repeat(['предложение','вопрос','отказ','переспрос','подтверждение','благодарность'],6,['благодарность','предложение','отказ','переспрос','вопрос','подтверждение']),
 'A1-PH01':pairs('ship/sheep;seat/sit;leave/live;fit/feet;beat/bit;sheep/ship;sit/seat;feet/fit','sheep;sit;leave;feet;bit;ship;seat;fit'),
 'A1-PH02':pairs('west/vest;vine/wine;wet/vet;veal/wheel;verse/worse;wine/vine;vet/wet;wheel/veal','vest;wine;wet;wheel;verse;vine;vet;veal'),
 'A1-PH03':pairs('thin/tin;tree/three;taught/thought;then/den;dough/though;three/tree;tin/thin;den/then','thin;tree;thought;den;though;three;tin;then'),
 'A1-PH04':pairs('book/books;bag/bags;box/boxes;cup/cups;rice/rise;cap/cab;watch/watches;pen/pens','books;bag;boxes;cups;rise;cap;watches;pen'),
 'A1-PH-NUM':pairs('13/30;14/40;15/50;16/60;17/70;18/80;19/90;13/30','30;14;50;16;70;18;90;13'),
 'A1-PH-ED':repeat(['/t/','/d/','/ɪd/'],6,['/t/','/d/','/ɪd/','/t/','/d/','/ɪd/'])
};
export function skillQuiz(id,source,resolve){
 const items=read[id]||listen[id]||sound[id];
 if(!items)return null;
 const reading=Boolean(read[id]),phonetic=Boolean(sound[id]);
 const audio=reading?null:resolve('../../audio/A1/'+id+'.mp3');
 const passage=reading?source.match(/^### Текст\s*\n([\s\S]*?)(?=^### Вопросы)/m)?.[1]?.trim():null;
 if(reading&&!passage||!reading&&!audio)throw Error('Missing quiz source '+id);
 // Guard against accidental loss of an authored exercise during conversion.
 if(items.some(x=>!x.answers.length||x.options&&!x.options.includes(x.answers[0])))throw Error('Invalid quiz options '+id);
 return {kind:'quiz',title:reading?'Проверьте понимание текста':phonetic?'Различение на слух':'Проверьте понимание записи',mode:reading?'reading':'listening',passage,audio,items,lead:reading?'Ответьте кратко, сверяясь с текстом. Можно по-русски или по-английски.':phonetic?'Прослушайте всю запись и отметьте ответы в исходном порядке. Слова можно переслушать, но результат остаётся тренировочным до проверки аудио.':'Прослушайте запись и ответьте на вопросы. Не открывайте скрипт до первой попытки.'};
}
export function quizTarget(id,title){return Boolean(read[id]||listen[id])?/^Вопросы/.test(title):id==='A1-PH-NUM'?title==='Перед началом':Boolean(sound[id])&&/различение на слух|слуховое различение/i.test(title);}
