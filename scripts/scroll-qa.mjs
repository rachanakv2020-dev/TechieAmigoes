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
await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});await visit('/');await pause(300);
const before=await evaluate("getComputedStyle(document.querySelector('.hero-illustration img')).transform");await evaluate("window.scrollTo({top:400,behavior:'instant'})");await pause(200);const after=await evaluate("getComputedStyle(document.querySelector('.hero-illustration img')).transform");checks.push({illustrationRespondsToScroll:before!==after});
checks.push({readingProgress:await evaluate("parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--page-progress'))>0")});
const ribbonTop=await evaluate("document.querySelector('.motion-ribbon').getBoundingClientRect().top+scrollY");await evaluate('window.scrollTo({top:'+Math.max(0,ribbonTop-750)+',behavior:"instant"})');await pause(150);const ribbonBefore=await evaluate("document.querySelector('.motion-ribbon').style.getPropertyValue('--ribbon-x')");await evaluate('window.scrollTo({top:'+ribbonTop+',behavior:"instant"})');await pause(150);const ribbonAfter=await evaluate("document.querySelector('.motion-ribbon').style.getPropertyValue('--ribbon-x')");checks.push({ribbonRespondsToScroll:ribbonBefore!==ribbonAfter});
const timelineTop=await evaluate("document.querySelector('.process-grid').getBoundingClientRect().top+scrollY");await evaluate('window.scrollTo({top:'+(timelineTop-1100)+',behavior:"instant"})');await pause(150);const progressBefore=await evaluate("document.querySelector('.process-grid').style.getPropertyValue('--process-progress')");await evaluate('window.scrollTo({top:'+(timelineTop-200)+',behavior:"instant"})');await pause(300);const progressAfter=await evaluate("document.querySelector('.process-grid').style.getPropertyValue('--process-progress')");checks.push({timelineProgresses:parseFloat(progressAfter)>parseFloat(progressBefore),activeSteps:await evaluate("document.querySelectorAll('.process-grid .step-active').length")});
await evaluate("document.querySelector('.service-line').scrollIntoView({block:'center',behavior:'instant'})");await pause(800);checks.push({serviceRevealed:await evaluate("document.querySelector('.service-line').classList.contains('is-revealed')")});

for(const kind of ['services','industries','stack','launch']){
const selector='.motif-'+kind;const top=await evaluate('document.querySelector('+JSON.stringify(selector)+').getBoundingClientRect().top+scrollY');
await evaluate('window.scrollTo({top:'+Math.max(0,top-800)+',behavior:"instant"})');await pause(200);
const first=await evaluate('getComputedStyle(document.querySelector('+JSON.stringify(selector+' .motif-node-0')+')).transform');
await evaluate('window.scrollTo({top:'+Math.max(0,top-300)+',behavior:"instant"})');await pause(750);
const second=await evaluate('getComputedStyle(document.querySelector('+JSON.stringify(selector+' .motif-node-0')+')).transform');
checks.push({section:kind,iconsRespondToScroll:first!==second});const shot=await send('Page.captureScreenshot',{format:'png'});await writeFile('qa/motion-'+kind+'.png',Buffer.from(shot.data,'base64'));
}
checks.push({movingIconGroups:await evaluate("document.querySelectorAll('.service-line-icon, .industry-grid article > svg, .stack-grid > div > b').length")});
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await pause(200);checks.push({allExtraMotionDisabled:await evaluate("Array.from(document.querySelectorAll('.motif-node, .service-line-icon, .industry-grid article > svg, .stack-grid > div > b')).every(el=>getComputedStyle(el).transform==='none')")});checks.push({reducedMotion:await evaluate("document.documentElement.dataset.motion==='reduced'&&getComputedStyle(document.querySelector('.hero-illustration img')).transform==='none'&&getComputedStyle(document.querySelector('.reading-progress')).display==='none'&&getComputedStyle(document.querySelector('.service-line')).opacity==='1'")});
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});await pause(200);checks.push({motionCanResume:await evaluate("document.documentElement.dataset.motion==='active'")});
for(const width of [390,320]){await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:true});await visit('/');checks.push(await evaluate("({width:innerWidth,noOverflow:document.documentElement.scrollWidth===document.documentElement.clientWidth})"));}
checks.push({noRuntimeErrors:errors.length===0});console.log(JSON.stringify(checks,null,2));await writeFile('qa/scroll-results.json',JSON.stringify(checks,null,2));if(checks.some(c=>Object.values(c).some(v=>v===false)))process.exitCode=1;
}finally{clearTimeout(deadline);clearInterval(keepAlive);if(ws?.readyState===1)ws.close();browser.kill();}
