import test from 'node:test';
import assert from 'node:assert/strict';
import {addDifficult,dueItems,reviewResult,matches} from '../textbook-ui/review-core.js';
test('spaced reviews use days 1, 3, 7, 14 and reset on error',()=>{
 const day=86400000,t=Date.UTC(2026,0,1,12),id='A1-V001-1',item={index:1,prompt:'ручка',answers:['pen'],why:'a pen'};
 let q=addDifficult({},id,[item],t);const k=id+':1';
 assert.equal(dueItems(q,t).length,0);assert.equal(dueItems(q,t+day).length,1);
 q=reviewResult(q,k,true,t+day);assert.equal(q[k].due,t+3*day);
 q=reviewResult(q,k,true,t+3*day);assert.equal(q[k].due,t+7*day);
 q=reviewResult(q,k,true,t+7*day);assert.equal(q[k].due,t+14*day);
 assert.deepEqual(reviewResult(q,k,true,t+14*day),{});
 q=reviewResult(q,k,false,t+14*day);assert.equal(q[k].stage,0);assert.equal(q[k].due,t+15*day);
 assert.deepEqual(addDifficult(q,id,[item],t+20*day),q);
 assert.ok(matches(["We're here."]," WE’RE here! "));assert.ok(!matches(['pen'],'pencil'));
});
