// Pilot lesson, derived from the canonical A1-001 manuscript.
// Closed tasks and constrained written transfer only; no automatic speaking assessment.
export const theory=[
 {title:'Представьтесь по-английски',lead:'Через несколько минут вы сможете назвать имя, страну и занятие человека.',cards:[['I am Lina.','Я Лина.','1'],['He is a student.','Он студент.','2'],['She is from Italy.','Она из Италии.','3']],tip:'В русском можно сказать «Я Лина». В английской фразе I am Lina. слово am обязательно. Оно связывает того, о ком говорим, с именем, местом или состоянием.'},
 {title:'Три формы одного глагола',lead:'Выбирайте am, is или are по тому, о ком говорите.',groups:[['I','я','am'],['he / she / it','он / она / оно','is'],['you / we / they','ты, вы / мы / они','are']],cards:[['We are here.','Мы здесь.','4'],['My parents are at home.','Мои родители дома.','5']],tip:'My parents — мои родители, то есть they (они). Поэтому are. The shop — магазин, то есть it (он, неодушевлённое). Поэтому is.'},
 {title:'Говорите коротко и естественно',lead:'В разговоре формы глагола часто сокращаются.',cards:[["I'm ready.",'Я готов(а).','6'],["You're Sam.",'Ты Сэм.','7'],['They are ready.','Они готовы.','8']],tip:"I am = I'm; he is = he's; she is = she's; it is = it's; you are = you're; we are = we're; they are = they're. Не пропускайте сам глагол. A student — студент, пока запомните как готовое сочетание."}
];
const choose=(prompt,ru,answer,why)=>({kind:'choice',prompt,ru,answers:[answer],why});
const write=(prompt,ru,answers,why)=>({kind:'write',prompt,ru,answers,why});
export const questions=[
 choose('I ___ from Spain.','Я из Испании.','am','С I используем am. I am from Spain.'),
 choose('She ___ a student.','Она студентка.','is','С she используем is. She is a student.'),
 choose('We ___ here.','Мы здесь.','are','С we используем are. We are here.'),
 choose('I ___ from Riga.','Я из Риги.','am','I → am. I am from Riga.'),
 choose('My parents ___ at home.','Мои родители дома.','are','Parents — родители, несколько человек (they). Поэтому are.'),
 choose('The shop ___ open.','Магазин открыт.','is','Shop — один предмет (it). Поэтому is.'),
 write('My name Alex.','Исправьте предложение: Меня зовут Алекс.',['My name is Alex.'],"My name — одно имя; нужна форма is. My name is Alex."),
 write('Переведите на английский.','Мы из Польши.',['We are from Poland.', "We're from Poland."],'We → are. Допустима полная и сокращённая форма.'),
 write('Sam (he) · Italy · student','Назовите имя: Он Сэм.',['He is Sam.', "He's Sam.", 'His name is Sam.', 'This is Sam.'],'С he используем is; His name is Sam и This is Sam тоже передают имя.'),
 write('Sam (he) · Italy · student','Назовите страну: Он из Италии.',['He is from Italy.', "He's from Italy.",'Sam is from Italy.'],'He/Sam → is. From Italy — из Италии.'),
 write('Sam (he) · Italy · student','Назовите занятие: Он студент.',['He is a student.', "He's a student.",'Sam is a student.'],'He/Sam → is. A student — готовое сочетание.'),
 write('Lina (she) · Poland · teacher','Назовите имя: Она Лина.',['She is Lina.', "She's Lina.",'Her name is Lina.','This is Lina.'],'She → is; Her name is Lina и This is Lina тоже передают имя.'),
 write('Lina (she) · Poland · teacher','Назовите страну: Она из Польши.',['She is from Poland.', "She's from Poland.",'Lina is from Poland.'],'She/Lina → is. From Poland — из Польши.'),
 write('Lina (she) · Poland · teacher','Назовите занятие: Она преподаватель.',['She is a teacher.', "She's a teacher.",'Lina is a teacher.'],'She/Lina → is. A teacher — готовое сочетание.')
];
export const vocabulary=[['teacher','преподаватель'],['student','студент, учащийся'],['ready','готов(а)'],['here','здесь'],['from','из'],['parents','родители'],['at home','дома'],['shop','магазин'],['open','открыт'],['name','имя'],['Spain','Испания'],['Riga','Рига'],['Italy','Италия'],['Poland','Польша']];
export function normalize(value){return String(value??'').toLowerCase().replace(/[‘’]/g,"'").trim().replace(/[.!?]+$/,'').replace(/\s+/g,' ');}
export function correct(question,value){return question.answers.some(a=>normalize(a)===normalize(value));}
export function result(records){return {first:questions.filter((_,i)=>records[i]?.first===true).length,solved:questions.filter((_,i)=>records[i]?.solved===true).length,help:questions.filter((_,i)=>records[i]?.revealed===true).length,total:questions.length};}
