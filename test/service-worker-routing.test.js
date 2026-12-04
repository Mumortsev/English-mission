import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const worker=readFileSync(new URL('../scripts/service-worker.js.txt',import.meta.url),'utf8').replace('__VERSION__','test').replace('__ASSETS__','["./"]');
function setup({offline=false}={}){
 const listeners={};
 const scope='https://example.test/English-mission/';
 const fallback=new Response('cached application');
 const net=new Response('network');
 vm.runInNewContext(worker,{URL,Response,self:{registration:{scope},location:{origin:'https://example.test'},addEventListener:(name,fn)=>listeners[name]=fn},caches:{open:async()=>({match:async()=>fallback})},fetch:async()=>{if(offline)throw Error('offline');return net;}});
 function visit(path,mode='navigate'){
  let response;
  listeners.fetch({request:{url:new URL(path,scope).href,method:'GET',mode,headers:new Headers()},respondWith:p=>{response=p;}});
  return response;
 }
 return {visit,net,fallback};
}
test('textbook HTML and assets never use application shell or application cache',()=>{
 const {visit}=setup();
 for(const path of ['textbook','textbook/','textbook/index.html','textbook/course/A1/A1-001.html','textbook/reader.css','textbook/audio/A1/A1-V001-1.mp3'])assert.equal(visit(path),undefined,path);
 assert.equal(visit('other.html'),undefined);
});
test('application navigation prefers network with offline shell fallback',async()=>{
 const online=setup();assert.equal(await online.visit(''),online.net);
 const offline=setup({offline:true});assert.equal(await offline.visit(''),offline.fallback);
 assert.equal(await offline.visit('index.html'),offline.fallback);
});
