import test from 'node:test';
import assert from 'node:assert/strict';
import {compileLesson,closedGrammar,splitSource,templateFor} from '../scripts/compile-textbook.js';
test('lexical lesson has cards, recall and original transfer; no invented translation',()=>{
 const source='# A1-V001-1. Words\n\n[Слушать](a.mp3)\n\n| Единица | Значение | Модель |\n|---|---|---|\n| pen | ручка | a pen |\n\n### Новый контекст\nНапишите пример.\n\n<details>\n<summary>Ответ</summary>\nA pen.\n</details>';
 const x=compileLesson({id:'A1-V001-1',category:'лексика',source,resolve:x=>x});
 assert.equal(x.lexical,1);assert.equal(x.automatic,1);assert.equal(x.steps.find(s=>s.kind==='recall').answers[0],'pen');assert.ok(x.steps.some(s=>s.html?.includes('Напишите пример.')));assert.equal(x.steps[0].kind,'intro');assert.ok(x.steps.findIndex(s=>s.kind==='word')<x.steps.findIndex(s=>s.kind==='listenWords'));assert.equal(x.steps.find(s=>s.kind==='listenWords').audio,'a.mp3');
});
test('headings inside hidden answer blocks do not become visible steps',()=>{
 const source='# Test\n\n### Вопросы\n1. Test?\n<details>\n<summary>Ключ</summary>\n### Secret\nanswer\n</details>\n### Перенос\nNew task';
 const x=splitSource(source);assert.equal(x.length,2);assert.match(x[0].body,/### Secret/);assert.equal(x[1].title,'Перенос');
});
test('strict numbered grammar pairs require aligned explicit keys',()=>{
 const s='### Проверка без подсказки\n1. I ___ here\n2. исправьте They is here.\n### Новая ситуация\nTask\n<details>\n<summary>Ответы после попытки</summary>\n1. am — **Почему:** I → am.\n2. They are here. — **Почему:** They → are.\n</details>';
 assert.equal(closedGrammar(s).length,2);assert.deepEqual(closedGrammar(s.replace('2. They are here.','3. They are here.')),[]);
 assert.equal(templateFor('итоговый контроль'),'assessment');
});
