import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { aiService, ApiError } from './ai.js';

const root=fileURLToPath(new URL('../dist',import.meta.url));
const args=process.argv.slice(2);
const flag=name=>args.includes(name)?args[args.indexOf(name)+1]:undefined;
const port=Number(flag('--port')??process.env.PORT??3000);
const amount=Number(process.env.POLZA_DAILY_BUDGET_RUB??2);
const ai=aiService({key:process.env.POLZA_API_KEY,budget:Number.isFinite(amount)&&amount>=0?amount:2,
  usageFile:resolve(process.env.POLZA_USAGE_FILE??'.mission-usage.json')});
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8',
  '.webmanifest':'application/manifest+json','.mp3':'audio/mpeg','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'};
const headers={
  'X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','X-Frame-Options':'DENY',
  'Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'; media-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
  'Permissions-Policy':'microphone=(self), camera=(), geolocation=()'
};
function send(res,status,value,head=false){
  res.writeHead(status,{...headers,'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
  res.end(head?undefined:JSON.stringify(value));
}
async function requestJson(req){
  if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']??''))throw new ApiError(415,'Требуется JSON');
  const chunks=[];
  let bytes=0;
  for await(const chunk of req){
    bytes+=chunk.length;
    if(bytes>3072)throw new ApiError(413,'Текст слишком длинный');
    chunks.push(chunk);
  }
  try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}
  catch{throw new ApiError(400,'Некорректный JSON');}
}
async function handle(req,res){
  const url = new URL(req.url,'http://localhost');
  if(url.pathname==='/api/status'&&req.method==='GET')return send(res,200,await ai.status());
  if(url.pathname==='/api/ai'&&req.method==='POST'){
    const origin=req.headers.origin;
    if(origin){
      try{if(new URL(origin).host!==req.headers.host)throw new Error('cross-origin');}
      catch{throw new ApiError(403,'Недопустимый источник');}
    }
    const result=await ai.ask(await requestJson(req),req.socket.remoteAddress??'unknown');
    return send(res,200,result);
  }
  if(!['GET','HEAD'].includes(req.method))return send(res,405,{error:'Метод недоступен'});
  const relative=decodeURIComponent(url.pathname==='/'
    ?'/index.html':url.pathname.endsWith('/')&&url.pathname.startsWith('/textbook/')?url.pathname+'index.html':url.pathname);
  const target=resolve(root,'.'+relative);
  if(!target.startsWith(root+sep)||!mime[extname(target)])return send(res,404,{error:'Страница недоступна'});
  let data;
  try{data=await readFile(target);}catch(error){
    if(error.code==='ENOENT'||error.code==='EISDIR')return send(res,404,{error:'Страница недоступна'});
    throw error;
  }
  let status=200;
  const outputHeaders={...headers,'Content-Type':mime[extname(target)],'Cache-Control':'no-cache'};
  if(extname(target)==='.mp3'){
    outputHeaders['Accept-Ranges']='bytes';
    if(req.headers.range){
      const size=data.length;
      const parts=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
      const from=parts?Number(parts[1]):size;
      const to=parts?.[2]?Math.min(Number(parts[2]),size-1):size-1;
      if(from>to){res.writeHead(416,{...outputHeaders,'Content-Range':'bytes */'+size});return res.end();}
      outputHeaders['Content-Range']='bytes '+from+'-'+to+'/'+size;
      data=data.subarray(from,to+1);
      status=206;
    }
  }
  outputHeaders['Content-Length']=String(data.length);
  res.writeHead(status,outputHeaders);
  res.end(req.method==='HEAD'?undefined:data);
}
createServer({requestTimeout:20000,headersTimeout:10000},(req,res)=>{
  handle(req,res).catch(error=>{
    if(!res.headersSent&&!res.destroyed)send(res,error.status??500,{error:error.status?error.message:'Ошибка сервера'});
  });
}).listen(port,flag('--host')??process.env.HOST??'0.0.0.0',()=>console.log('English Mission listening on '+port));
