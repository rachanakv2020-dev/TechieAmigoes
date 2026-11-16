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

await mkdir('qa',{recursive:true});
const checks=[];
await visit('/');
await evaluate("localStorage.removeItem('techieamigoes_theme')");
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:'dark'}]});
await visit('/');
checks.push({systemDark:await evaluate("document.documentElement.dataset.theme==='dark'")});
await evaluate("document.querySelector('.theme-toggle').click()");await pause(100);
checks.push({lightToggle:await evaluate("document.documentElement.dataset.theme==='light'&&localStorage.getItem('techieamigoes_theme')==='light'")});
await visit('/about');
checks.push({lightPersists:await evaluate("document.documentElement.dataset.theme==='light'")});
await evaluate("document.querySelector('.theme-toggle').click()");await pause(100);
await visit('/contact');
checks.push({darkPersists:await evaluate("document.documentElement.dataset.theme==='dark'")});
for(const width of [1440,390,320]){
await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<650});
await visit('/');
checks.push(await evaluate("({width:document.documentElement.clientWidth,noOverflow:document.documentElement.scrollWidth===document.documentElement.clientWidth,toggleVisible:document.querySelector('.theme-toggle').getBoundingClientRect().right<=document.documentElement.clientWidth,background:getComputedStyle(document.documentElement).backgroundColor})"));
if(width===1440){const shot=await send('Page.captureScreenshot',{format:'png'});await writeFile('qa/dark-desktop.png',Buffer.from(shot.data,'base64'));}
}
checks.push({noRuntimeErrors:errors.length===0});
console.log(JSON.stringify(checks,null,2));
if(checks.some(c=>Object.values(c).some(v=>v===false)))process.exitCode=1;
}finally{clearTimeout(deadline);clearInterval(keepAlive);if(ws?.readyState===1)ws.close();browser.kill();}
