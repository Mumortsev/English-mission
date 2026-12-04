import {skillQuiz,quizTarget} from './skill-quizzes.js';
// Compile canonical Markdown into ordered learning steps without inventing answer keys.
import {renderMarkdown,esc} from './textbook-markdown.js';
export const normalize=s=>String(s??'').normalize('NFC').trim().toLowerCase().replace(/[‘’]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ');
export const templateFor=category=>({'лексика':'vocabulary','языковая форма':'grammar','грамматическая практика':'practice','произношение':'pronunciation','интеграция навыков':'integrated','говорение':'speaking','письмо':'writing','углубление формы':'grammar','чтение':'reading','аудирование':'listening','повторение':'review','контроль':'assessment','комплексная практика':'integrated','итоговый контроль':'assessment'})[category]||'study';
export function lexicalRows(source){
 return source.split(/\r?\n/).flatMap(line=>{
  if(!line.startsWith('| '))return [];
  const c=line.split('|').slice(1,-1).map(s=>s.trim());
  if(c.length!==3||!c.every(Boolean)||/^(Единица|Слово|Слово \/ выражение)$/.test(c[0])||/^[-:]+$/.test(c[0])||/[А-Яа-яЁё]/.test(c[0]))return [];
  return [{word:c[0],meaning:c[1],example:c[2]}];
 });
}
function classify(title,body,template){
 if(/ключ|ответы|скрипт|карточка собеседника|карточка для собеседника|возможный ответ/i.test(title))return 'check';
 if(/письм|говорение|речь|произнос|перенос|новая ситуация|самостоятель|производство|отсрочен/i.test(title))return 'response';
 if(/провер|вопрос|трениров|задани|извлечение|различение|практик/i.test(title))return 'response';
 if(/аудирован|прослушив/i.test(title))return 'response';
 if(template==='assessment'&&(/чтение|форма|слух/i.test(title)||/^\d+\.\s/m.test(body)))return 'response';
 return /<details>/i.test(body)?'response':'study';
}
export function splitSource(source){
 const lines=source.replace(/\r\n/g,'\n').split('\n');let current={title:'Перед началом',lines:[]},steps=[],depth=0,fence=null;
 const flush=()=>{const body=current.lines.join('\n').trim();if(body)steps.push({title:current.title,body});};
 for(const line of lines){
  const t=line.trim();
  if(!depth&&!fence){
   if(/^# /.test(t)||/^\[.*\]\(.*\) · \[Оглавление A1\]/.test(t)||/^Занятие \d+ из \d+\.$/.test(t)||/^Направление:/.test(t)||/^---$/.test(t))continue;
   // Internal provenance and status labels remain in the full reference manuscript.
   if(/^(?:Источник(?: упражнений|и)?|Источники|Исходный материал):/.test(t)||/^\*\*Результат:\*\* самостоятельно \//.test(t))continue;
   const h=/^#{2,6}\s+(.+)$/.exec(t);
   if(h){flush();current={title:h[1],lines:[]};continue;}
   const b=/^\*\*(Чтение|Аудирование|Говорение|Письмо|Извлечение|Новый контекст|Закрепление|Перенос|Результат|Цель)\.?:?\*\*\s*(.*)$/.exec(t);
   if(b){flush();current={title:b[1],lines:b[2]?[b[2]]:[]};continue;}
  }
  if(/^(?:~~~|\x60{3})/.test(t)){const f=t.slice(0,3);fence=fence===f?null:fence||f;}
  if(!fence){depth+=(line.match(/<details>/g)||[]).length-(line.match(/<\/details>/g)||[]).length;}
  current.lines.push(line);
 }
 flush();return steps;
}
// Strict extraction for numbered grammar practice with explicit explanations.
// Compound/multi-answer items remain self-checked from the original manuscript.
export function closedGrammar(source,core=false){
 const task=(core?source.match(/^### Тренировка\s*\n([\s\S]*?)(?=^### |^<details>)/m):source.match(/^### Проверка[^\n]*\n([\s\S]*?)(?=^### |^<details>)/m))?.[1];
 const key=(core?source.match(/<summary>Ответы A1-\d{3}[^\n]*<\/summary>\s*([\s\S]*?)(?=\n\n(?:Модел|Карточк|Возможн|По схеме)|<\/details>)/):source.match(/<summary>Ответы после попытки<\/summary>\s*([\s\S]*?)(?=\n\*\*Пример|<\/details>)/))?.[1];
 if(!task||!key)return [];
 const prompts=new Map(),answers=new Map();
 for(const m of task.matchAll(/^(\d+)\.\s+(.+)$/gm)){
  if(prompts.has(m[1]))return [];prompts.set(m[1],m[2]);
 }
 for(const m of key.matchAll(core?/^(\d+)\.\s+(.+)$/gm:/^(\d+)\.\s+(.+?)\s+—\s+\*\*Почему:\*\*\s*(.+)$/gm)){
  if(answers.has(m[1]))return [];answers.set(m[1],{answer:m[2],why:m[3]||'Сверьте с моделью этого урока.'});
 }
 if(!prompts.size||prompts.size!==answers.size||[...prompts.keys()].some(n=>!answers.has(n)))return [];
 return [...prompts].flatMap(([n,prompt])=>{
  const {answer,why}=answers.get(n);
  if(!answer||/[А-Яа-яЁё;|]/.test(answer)||/[,()]/.test(answer)||/\s\/\s/.test(answer)||(prompt.match(/___/g)||[]).length>1)return [];
  if(!/___|исправьте|переведите|вопрос|отрицание/i.test(prompt))return [];
  return [{prompt,answer,why,number:n}];
 });
}
const guides={
 vocabulary:['Выучите новые слова','Сначала разберитесь в значениях. Затем слушайте запись, глядя на слова, и повторяйте. В конце попробуйте вспомнить английские слова без подсказки.'],
 grammar:['Разберитесь в правиле','Прочитайте объяснение и примеры. Затем выполните короткие задания и попробуйте использовать правило в новой ситуации.'],
 practice:['Закрепите знакомое правило','Вспомните правило по примерам, выполните задания, затем сравните свои ответы с образцом.'],
 pronunciation:['Научитесь различать звуки','Сначала прочитайте объяснение и послушайте образец. Затем выполните слуховое задание и повторите фразы вслух.'],
 reading:['Поймите английский текст','Прочитайте текст, найдите нужные сведения и ответьте на вопросы. Не обязательно переводить каждое слово.'],
 listening:['Поймите сообщение на слух','Сначала узнайте ситуацию и прочитайте вопросы. Затем послушайте запись и ответьте. Текст записи открывайте только после попытки.'],
 speaking:['Потренируйтесь говорить','Прочитайте свою роль, подготовьтесь и отвечайте вслух. Сравните смысл своего ответа с образцом после попытки.'],
 writing:['Напишите свой текст','Посмотрите на пример, разберите полезные выражения и напишите собственный ответ. Сравните его с критериями и образцом.'],
 integrated:['Примените английский в ситуации','Прочитайте условие, выполните задания на понимание, затем попробуйте самостоятельно сказать или написать ответ.'],
 review:['Вспомните изученное','Попробуйте выполнить задания без подсказок. Отметьте то, что забыли, и вернитесь к соответствующему материалу.'],
 assessment:['Проверьте свои знания','Выполните задания без просмотра ответов. Ключи и критерии открывайте после попытки. Свободная речь и письмо требуют отдельной оценки.'],
 study:['Разберите тему','Прочитайте цель и примеры, затем выполните задания по порядку.']
};
const firstExamples={"student":"Я студент(ка).","be":"Я здесь. Она здесь.","I":"Я здесь.","you":"Ты здесь. / Вы здесь.","he":"Он студент.","she":"Она студентка.","it":"Холодно.","we":"Мы здесь."};
function cleanLearnerText(body){
 return body.replace(/\s+— (?:используйте после проверки звучания|после проверки записи|после проверки звучания)\.?/gi,'')
 .replace(/Не требуйте продуктивного владения ещё не введённой конструкцией\./g,'Пока не нужно самостоятельно строить такие предложения.')
 .replace(/Закройте таблицу\./g,'Попробуйте вспомнить слова без подсказки.')
 .replace(/Восстановите единицу по значению/g,'Вспомните английское слово по его переводу')
 .replace(/английская единица/g,'английское слово')
 .replace(/Для служебных слов используйте их только в целевой конструкции\./g,'Служебные слова повторяйте в изученных сочетаниях.')
 .replace(/Источник упражнений: [^\n]+/g,'')
 .replace(/— используется только после появления файла и проверки записи\./g,'')
 .replace(/— после публикации и проверки записи\./g,'')
 .replace(/Пока файл недоступен, навык не засчитывается\./g,'Если звук не работает, отметьте, что слуховое задание не проверено.');
}
export function compileLesson({id,category,source,resolve}){
 const template=templateFor(category),sections=splitSource(source),steps=[];
 // Put a main recording next to the questions it answers, not on a detached opening screen.
 if(['integrated','assessment'].includes(template)){
  const pre=sections.find(x=>x.title==='Перед началом');
  const task=sections.find(x=>/^Аудирование(?:\s|$)/i.test(x.title));
  if(pre&&task&&!/\.mp3\)/.test(task.body)){
   const link=pre.body.split('\n').find(l=>/^\[Аудиозапись к занятию\]\([^)]+\.mp3\)/.test(l));
   if(link){pre.body=pre.body.split('\n').filter(l=>l!==link).join('\n').trim();task.body='Сначала прочитайте вопросы. Затем включите запись.\n\n'+task.body.replace(/(<details>)/,'[Слушать запись]('+link.match(/\]\(([^)]+)\)/)[1]+')\n\n$1');if(!/\.mp3\)/.test(task.body))task.body+='\n\n[Слушать запись]('+link.match(/\]\(([^)]+)\)/)[1]+')';}
  }
 }
 const [headline,lead]=guides[template]||guides.study;
 const topic=(source.match(/^# (.+)$/m)?.[1]||id).replace(/^A1-[A-Z0-9-]+\.\s*/,'');
 const goal=sections.find(s=>/^(Цель|Результат)$/.test(s.title))?.body;
 steps.push({kind:'intro',title:topic,headline,lead,html:goal?renderMarkdown(cleanLearnerText(goal),resolve):''});
 let rows=[];
 if(template==='vocabulary'){
  rows=lexicalRows(source);
  if(!rows.length)throw Error('Missing lexical table '+id);
  let preparation=sections.filter(s=>/^Слова и формулы$/.test(s.title)).map(s=>s.body.split('\n').filter(l=>!l.trim().startsWith('|')).join('\n').trim()).filter(Boolean).join('\n\n');
  if(id==='A1-V001-1')steps[0]={...steps[0],title:'Первые слова: я, ты, он, она',headline:'8 слов для знакомства',lead:'Вы научитесь узнавать и вспоминать восемь английских слов. Не нужно знать грамматику: сейчас достаточно понимать слова и готовые короткие фразы.',html:'<p>Если английские буквы пока незнакомы, начните с <a href="../../START_FROM_ZERO.html">подготовки с нуля</a>. Если можете читать латиницу, продолжайте.</p>'};
  if(id==='A1-V001-1'){
   preparation='Сейчас вы учите отдельные слова, а не правила грамматики.\n\n- **I am here.** — Я здесь. Слово here означает «здесь».\n- **She is a student.** — Она студентка. Пока запомните фразу целиком.\n- **It is cold.** — Холодно. В английском в такой фразе нужно it.\n\nAm, is и are — разные формы слова be («быть»). Вы разберётесь в них на следующем занятии.\n\nДля заданий: from Spain — из Испании; ready — готов(а); Ben и Anna — имена.';
   rows=rows.map(r=>r.word==='it'?{...r,meaning:'оно, это; также в выражениях о погоде'}:r);
  }
  if(preparation)steps.push({kind:'study',title:'Как читать примеры',html:renderMarkdown(cleanLearnerText(preparation),resolve)});
  for(const row of rows)steps.push({kind:'word',title:'Изучите слово',...row,translation:id==='A1-V001-1'?firstExamples[row.word]:undefined});
  const links=[...source.matchAll(/\[[^\]\n]+\]\(([^)]+\.mp3)\)/g)].map(m=>resolve(m[1])).filter(Boolean);
  if(links.length)steps.push({kind:'listenWords',title:'Послушайте и повторите',audio:links[0],rows:rows.map(r=>({...r,translation:id==='A1-V001-1'?firstExamples[r.word]:undefined}))});
  for(const row of rows)steps.push({kind:'recall',title:'Вспомните слово',...row,answers:rows.filter(r=>r.meaning===row.meaning).map(r=>r.word)});
 }
 const strict=template==='practice'||template==='grammar'?closedGrammar(source,template==='grammar'):[];
 const listenLinks=template==='listening'?[...source.matchAll(/^.*\.mp3\).*$/gm)]:[];
 const quiz=skillQuiz(id,source,resolve);let quizAdded=false;
 let lastReading='';
 for(const section of sections){
  let body=cleanLearnerText(section.body);
  if(/^(Цель|Результат)$/.test(section.title)&&section.body===goal)continue;
  if(template==='vocabulary'){
   if(/^Слова и формулы$/.test(section.title))continue;
   body=body.split('\n').filter(l=>!l.trim().startsWith('|')&&!/\.mp3\)/.test(l)).join('\n').trim();
   if(id==='A1-V001-1')body=body.replace(/формальное подлежащее/g,'слово, необходимое в выражении о погоде');
  }
  if(template==='listening'&&section.title==='Перед началом')body=body.split('\n').filter(l=>!/\.mp3\)/.test(l)).join('\n').trim();
  if(!body)continue;
  if(quiz&&quizTarget(id,section.title)){
   if(!quizAdded){steps.push(quiz);quizAdded=true;}
   steps.push({kind:'check',title:'Разбор задания',html:renderMarkdown(body,resolve)});continue;
  }
  const target=(template==='practice'&&/^Проверка/.test(section.title))||(template==='grammar'&&/^Тренировка$/.test(section.title));
  if(target&&strict.length){
   const nums=new Set(strict.map(q=>q.number));
   body=body.split('\n').filter(l=>{const m=/^(\d+)\.\s/.exec(l);return !m||!nums.has(m[1]);}).join('\n').trim();
  }
  if(template==='reading'&&/^Текст/.test(section.title)&&!body.includes('<details>'))lastReading=body;
  if(template==='reading'&&/^Вопросы/.test(section.title)&&lastReading)body='<details>\n<summary>Открыть текст для чтения</summary>\n\n'+lastReading+'\n\n</details>\n\n'+body;
  if(template==='listening'&&/^Вопросы/.test(section.title)&&listenLinks.length===1&&!body.includes('.mp3)'))body=listenLinks[0][0]+'\n\n'+body;
  if(body){const kind=target&&!/^\d+\.\s/m.test(body)&&!body.includes('<details>')?'study':classify(section.title,body,template);steps.push({kind,title:section.title,html:renderMarkdown(body,resolve)});}
  if(target)for(const q of strict)steps.push({kind:'closed',title:'Проверьте себя',...q,answers:[q.answer]});
 }
 if(quiz&&!quizAdded)throw Error('Quiz not placed '+id);
 if(steps.length<2)throw Error('Empty lesson '+id);
 return {id,template,category,topic,steps,lexical:steps.filter(s=>s.kind==='word').length,automatic:steps.reduce((n,s)=>n+(['recall','closed'].includes(s.kind)?1:s.kind==='quiz'?s.items.length:0),0)};
}
