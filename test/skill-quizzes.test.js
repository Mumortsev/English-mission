import test from 'node:test';
import assert from 'node:assert/strict';
import {skillQuiz,quizTarget} from '../scripts/skill-quizzes.js';
test('all sixteen phonetic quizzes use explicit canonical keys',()=>{
 const ids=['A1-SOUND-001','A1-SOUND-004','A1-SOUND-006','A1-SOUND-008','A1-SOUND-010','A1-SOUND-012','A1-SOUND-017','A1-SOUND-019','A1-SOUND-025','A1-SOUND-029','A1-PH01','A1-PH02','A1-PH03','A1-PH04','A1-PH-NUM','A1-PH-ED'];
 for(const id of ids){const x=skillQuiz(id,'',x=>x);assert.ok(x.items.length>=4);assert.equal(x.mode,'listening');assert.match(x.audio,/\.mp3$/);assert.ok(quizTarget(id,id==='A1-PH-NUM'?'Перед началом':'Слуховое различение'));}
});
test('reading retains the source text and does not expose a key as passage',()=>{
 const x=skillQuiz('A1-RD02-1','### Текст\nlibrary passage\n### Вопросы\nquestion\n<details>key</details>',x=>x);
 assert.equal(x.passage,'library passage');assert.equal(x.items.length,6);assert.equal(x.audio,null);
});
