// Films film.html frame by frame in Chrome: node film.mjs <outDir> <pilates|food|fashion> <all|t1,t2> <port>
import {spawn} from 'node:child_process';import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const [,,dir,lang,mode,port]=process.argv,FPS=24,DUR={pilates:31.4,food:15,fashion:13.9}[process.argv[3]],ROOT=path.resolve(import.meta.dirname,'../..'),W=ms=>new Promise(r=>setTimeout(r,ms));
const T={html:'text/html',jpg:'image/jpeg',webp:'image/webp',png:'image/png',woff2:'font/woff2'};
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,path.normalize(q.url.split('?')[0]));if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[f.split('.').pop()]||''});fs.createReadStream(f).pipe(r)}).listen(+port+50,'127.0.0.1');
const out=`${dir}/${mode=='all'?'fr':'key'}-${lang}`;fs.mkdirSync(out,{recursive:true});
spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+dir+'/prof-'+lang,'--no-first-run','--hide-scrollbars','about:blank'],{stdio:'ignore'});
let v;for(let i=0;i<60&&!v;i++){await W(250);try{v=await(await fetch(`http://127.0.0.1:${port}/json/version`)).json()}catch{}}
const ws=new WebSocket(v.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const p=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){p.get(m.id)(m.result??m);p.delete(m.id)}};
const send=(method,params={},sessionId)=>new Promise(r=>{p.set(++id,r);ws.send(JSON.stringify({id,method,params,sessionId}))});
const N=Math.round(FPS*DUR),all=mode=='all'?Array.from({length:N},(_,i)=>i):mode.split(',').map(x=>Math.round(x*FPS));const K=mode=='all'?3:2;
await Promise.all(Array.from({length:K},async(_,w)=>{const{targetId}=await send('Target.createTarget',{url:'about:blank',newWindow:true});const{sessionId:s}=await send('Target.attachToTarget',{targetId,flatten:true});
 await send('Emulation.setDeviceMetricsOverride',{width:1080,height:1920,deviceScaleFactor:1,mobile:false},s);await send('Emulation.setFocusEmulationEnabled',{enabled:true},s);await send('Page.enable',{},s);await send('Page.navigate',{url:`http://127.0.0.1:${+port+50}/tools/reel/film.html?l=${lang}`},s);
 const ev=async x=>{const r=await send('Runtime.evaluate',{expression:x,returnByValue:true},s);if(r.exceptionDetails)console.log(r.exceptionDetails.exception?.description);return r.result?.value};for(let i=0;i<100&&!await ev('window.ready');i++)await W(100);
 for(let k=w;k<all.length;k+=K){const n=all[k];await ev(`seek(${n/FPS})`);const r=await send('Page.captureScreenshot',{format:'jpeg',quality:95},s);fs.writeFileSync(`${out}/${String(n).padStart(4,'0')}.jpg`,Buffer.from(r.data,'base64'))}}));
await send('Browser.close');process.exit(0)
