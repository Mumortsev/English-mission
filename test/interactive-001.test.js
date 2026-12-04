import test from 'node:test';
import assert from 'node:assert/strict';
import {theory,questions,correct,result} from '../textbook-ui/interactive-001-data.js';
test('pilot covers original eight checks and six transfer sentences',()=>{assert.equal(theory.length,3);assert.equal(questions.length,14);assert.equal(questions.filter(x=>x.kind==='choice').length,6);assert.equal(questions.filter(x=>x.kind==='write').length,8);for(const q of questions){assert.ok(correct(q,q.answers[0]));assert.ok(q.why);assert.ok(!correct(q,''));}});
test('normalizes contractions, capitalization and punctuation but rejects incorrect grammar',()=>{assert.ok(correct(questions[7]," WE’RE  FROM Poland! "));assert.ok(!correct(questions[7],'We is from Poland.'));assert.ok(correct(questions[9],"Sam is from Italy"));});
test('retries and revealed models do not count as first-attempt independent answers',()=>{const r=result({0:{first:true,solved:true},1:{first:false,solved:true},2:{first:false,revealed:true}});assert.deepEqual(r,{first:1,solved:2,help:1,total:14});});
