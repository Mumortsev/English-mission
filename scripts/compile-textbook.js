import {skillQuiz,quizTarget} from './skill-quizzes.js';
// Compile canonical Markdown into ordered learning steps without inventing answer keys.
import {renderMarkdown} from './textbook-markdown.js';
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
export function compileLesson({id,category,source,resolve}){
 const template=templateFor(category),sections=splitSource(source),steps=[];
 if(template==='vocabulary'){
  const rows=lexicalRows(source);
  if(!rows.length)throw Error('Missing lexical table '+id);
  const links=[...source.matchAll(/\[[^\]\n]+\]\(([^)]+\.mp3)\)/g)].map(m=>resolve(m[1])).filter(Boolean);
  if(links.length)steps.push({kind:'study',title:'Послушайте слова и примеры',html:renderMarkdown(sections.flatMap(s=>s.body.split('\n').filter(l=>/\.mp3\)/.test(l))).join('\n'),resolve)});
  for(const row of rows)steps.push({kind:'word',title:'Новое слово',...row});
  for(const row of rows)steps.push({kind:'recall',title:'Вспомните английское слово',...row,answers:rows.filter(r=>r.meaning===row.meaning).map(r=>r.word)});
 }
 const strict=template==='practice'||template==='grammar'?closedGrammar(source,template==='grammar'):[];
 const listenLinks=template==='listening'?[...source.matchAll(/^.*\.mp3\).*$/gm)]:[];
 const quiz=skillQuiz(id,source,resolve);let quizAdded=false;
 let lastReading='';
 for(const section of sections){
  let body=section.body;
  if(template==='vocabulary'){
   // The table and audio are shown in dedicated steps; retain every original practice and transfer.
   body=body.split('\n').filter(l=>!l.trim().startsWith('|')&&!/\.mp3\)/.test(l)).join('\n').trim();
  }
  if(!body)continue;
  if(quiz&&quizTarget(id,section.title)){
   if(!quizAdded){steps.push(quiz);quizAdded=true;}
   // Keep the source block as a follow-up reference, including its original explanations and keys.
   steps.push({kind:'check',title:'Разбор задания',html:renderMarkdown(body,resolve)});continue;
  }
  const target=(template==='practice'&&/^Проверка/.test(section.title))||(template==='grammar'&&/^Тренировка$/.test(section.title));
  if(target&&strict.length){
   // Do not ask a learner to answer the same closed exercise twice.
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
 if(!steps.length)throw Error('Empty lesson '+id);
 return {id,template,category,steps,lexical:steps.filter(s=>s.kind==='word').length,automatic:steps.reduce((n,s)=>n+(['recall','closed'].includes(s.kind)?1:s.kind==='quiz'?s.items.length:0),0)};
}
