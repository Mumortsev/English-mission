const phrases=[
  ['z-d03','Gate B fifteen.','Выход B15.'],
  ['z-d07','May I see your ticket, please?','Покажите билет, пожалуйста.','Agent'],
  ['z1-a1',"Hello! I'm Emma. What's your name?",'Привет! Я Эмма. Как вас зовут?','Receptionist'],
  ['z1-a2',"Hi! I'm Alex. Nice to meet you.",'Привет! Я Алекс. Приятно познакомиться.','Guest'],
  ['z1-a3','Nice to meet you, too. Are you ready?','Мне тоже приятно. Вы готовы?','Receptionist'],
  ['z1-listen',"I'm Emma.",'Я Эмма.','Receptionist'],
  ['z1-sam',"Hi, I'm Sam. Are you ready?",'Привет, я Сэм. Вы готовы?','Guest'],
  ['z1-mia',"Hi, I'm Mia. Are you a student?",'Привет, я Мия. Вы студент?','Receptionist'],
  ['z2-a1','Your gate is C eight.','Ваш выход C8.'],
  ['z2-a2','Flight E M two zero four.','Рейс EM204.'],
  ['z2-a3','Twelve, not twenty.','Двенадцать, а не двадцать.'],
  ['z2-a4','Fifteen, not fifty.','Пятнадцать, а не пятьдесят.'],
  ['z2-b12','B twelve.','B12.'],
  ['z2-em204','E M two zero four.','EM204.'],
  ['z2-xa','Gate D nineteen. Flight N C three one zero.','Выход D19. Рейс NC310.'],
  ['z2-xb','Gate A fourteen. Flight B E two one five.','Выход A14. Рейс BE215.'],
  ['z3-a1','I have a passport and a ticket.','У меня есть паспорт и билет.','Guest'],
  ['z3-a2','I have two bags.','У меня две сумки.','Guest'],
  ['z3-a3','Do you have an umbrella?|Yes, I do.','У вас есть зонт? Да.','Agent'],
  ['z3-ask','Do you have a passport?','У вас есть паспорт?','Agent'],
  ['z4-a1','Can I have a ticket, please?|Of course. Here you are.|Thank you.','Можно мне билет? Конечно. Вот, пожалуйста. Спасибо.','Guest'],
  ['z4-a2','May I see your passport, please?|Here you are.','Покажите паспорт, пожалуйста. Вот, пожалуйста.','Agent'],
  ['z4-here','Here you are.','Вот, пожалуйста.','Agent'],
  ['z5-a1',"Excuse me. Where is the exit?|Go straight ahead. It's on your left.",'Извините, где выход? Идите прямо. Он будет слева.','Guest'],
  ['z5-a2','Where are the toilets?|Turn right.','Где туалеты? Поверните направо.','Guest'],
  ['z5-left','Turn left.','Поверните налево.','Agent'],
  ['z5-right','Turn right.','Поверните направо.','Agent'],
  ['z5-xa','Go straight ahead, then turn left.','Идите прямо, затем поверните налево.','Agent'],
  ['z5-xb','Go straight ahead, then turn right.','Идите прямо, затем поверните направо.','Agent'],
];

const numbers='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty'.split(' ');
const numberLabels=[...numbers.slice(0,21).map((_,i)=>i),30,40,50];
const letterSounds=['ay','bee','see','dee','ee','eff','gee','aitch','eye','jay','kay','ell','em','en','oh','pee','cue','ar','ess','tee','you','vee','double you','ex','why','zed'];
export const zeroNumbers=numbers.map((en,index)=>({id:'z-num-'+numberLabels[index],label:numberLabels[index],en}));
export const zeroLetters=letterSounds.map((spoken,index)=>({id:'z-letter-'+String.fromCharCode(97+index),label:String.fromCharCode(65+index),spoken}));

export const zeroRecordings=Object.fromEntries([
  ...phrases,
  ...zeroNumbers.map(({id,en,label})=>[id,en,String(label)]),
  ...zeroLetters.map(({id,label,spoken})=>[id,label,label,'Announcer',spoken]),
].map(([id,line,ru,speaker='Announcer',spoken])=>{
  const parts=line.split('|').map((en,i)=>({en:spoken??en,speaker:i%2?(speaker==='Guest'?'Agent':'Guest'):speaker}));
  return [id,{en:line.replaceAll('|','\n'),ru,speaker,parts,file:'./audio/'+id+'.mp3'}];
}));
