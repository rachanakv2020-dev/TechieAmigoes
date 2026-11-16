import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
const browser=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--no-first-run','--remote-debugging-port=9334','--user-data-dir='+process.cwd()+'/.qa-browser-2','about:blank'],{windowsHide:true,stdio:'ignore'});
const deadline=setTimeout(()=>{console.error('Browser QA timed out');browser.kill();process.exit(1);},45000);
const keepAlive=setInterval(()=>{},1000);
let ws;let counter=0;const callbacks=new Map();let errors=[];
const pause=ms=>new Promise(r=>setTimeout(r,ms));
try{
let target;for(let i=0;i<30;i++){try{const targets=await(await fetch('http://127.0.0.1:9334/json')).json();target=targets.find(t=>t.type==='page');if(target)break;}catch{}await pause(300);}if(!target)throw Error('Chrome debugging target unavailable');
ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej;});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const c=callbacks.get(m.id);callbacks.delete(m.id);m.error?c.reject(m.error):c.resolve(m.result);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text);};
const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++counter;callbacks.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;};
await send('Page.enable');await send('Runtime.enable');
const visit=async path=>{await send('Page.navigate',{url:'http://127.0.0.1:3000'+path});await pause(650);};


await mkdir('qa',{recursive:true});const checks=[];
for(const theme of ['light','dark']){
await visit('/');await evaluate("localStorage.setItem('techieamigoes_theme','"+theme+"')");
for(const width of [1440,768,390,320]){
await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<650});await visit('/');await evaluate('document.fonts.ready');
checks.push(await evaluate("({theme:document.documentElement.dataset.theme,width:document.documentElement.clientWidth,noOverflow:document.documentElement.scrollWidth===document.documentElement.clientWidth,serviceRows:document.querySelectorAll('.service-line').length,missionVisible:!!document.querySelector('.purpose-row'),heroIllustration:document.querySelector('.hero-illustration img')?.complete&&document.querySelector('.hero-illustration img')?.naturalWidth>0,toggleVisible:document.querySelector('.theme-toggle').getBoundingClientRect().right<=document.documentElement.clientWidth})"));
if(width===1440||width===390){let shot=await send('Page.captureScreenshot',{format:'png'});await writeFile('qa/redesign-'+theme+'-'+width+'.png',Buffer.from(shot.data,'base64'));}
if(width===1440){await evaluate("window.scrollTo({top:document.querySelector('#services').offsetTop+100,behavior:'instant'})");await pause(400);let shot=await send('Page.captureScreenshot',{format:'png'});await writeFile('qa/services-'+theme+'.png',Buffer.from(shot.data,'base64'));}
}
}
checks.push({noRuntimeErrors:errors.length===0});console.log(JSON.stringify(checks,null,2));if(checks.some(c=>c.serviceRows!==undefined&&c.serviceRows!==6||c.noOverflow===false||c.toggleVisible===false||c.noRuntimeErrors===false))process.exitCode=1;
}finally{clearTimeout(deadline);clearInterval(keepAlive);if(ws?.readyState===1)ws.close();browser.kill();}
