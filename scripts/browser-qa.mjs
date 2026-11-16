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
await mkdir('qa',{recursive:true});const results=[];
for(const width of [1440,768,390,320]){
await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<650});await visit('/');await evaluate('document.fonts.ready');
results.push(await evaluate(`({width:innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,h1:document.querySelector('h1')?.textContent,services:document.querySelectorAll('.service-card').length,projects:document.querySelectorAll('.project-card').length,faqs:document.querySelectorAll('details').length,overflowElements:Array.from(document.querySelectorAll('main *')).filter(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+1).map(e=>e.className).slice(0,12)})`));
if(width===1440||width===390){const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await writeFile('qa/home-'+width+'.png',Buffer.from(shot.data,'base64'));}
}
results.push({faq:await evaluate(`(()=>{document.querySelector('summary').click();return document.querySelector('details').open})()`)});
await evaluate(`document.querySelector('.menu-toggle').click()`);await pause(100);results.push({mobileMenu:await evaluate(`document.querySelector('.menu-toggle').getAttribute('aria-expanded')==='true'&&getComputedStyle(document.querySelector('nav')).display!=='none'`)});
await visit('/work');await evaluate(`Array.from(document.querySelectorAll('.filters button')).find(b=>b.textContent==='E-commerce Store').click()`);results.push({filter:await evaluate(`document.querySelectorAll('.project-card').length===1&&document.querySelector('.project-card h3').textContent.includes('Everyday')`)});
await visit('/contact');results.push({invalidForm:await evaluate(`!document.querySelector('form').checkValidity()`)});
await evaluate(`(()=>{let f=document.querySelector('form');f.elements.name.value='QA Test';f.elements.email.value='test@example.com';f.elements.service.selectedIndex=1;f.elements.details.value='A responsive website for our business.';f.requestSubmit()})()`);await pause(100);results.push({emailDraft:await evaluate(`document.querySelector('.form-status').textContent.includes('Nothing has been sent')&&document.querySelector('.draft-actions a').href.includes('QA%20Test')`)});
for(const path of ['/about','/services/website-development','/work/forma','/insights/design-mistakes','/privacy','/terms']){await visit(path);results.push(await evaluate(`({path:location.pathname,title:document.title,h1:document.querySelector('h1')?.textContent,overflow:document.documentElement.scrollWidth>innerWidth})`));}
results.push({runtimeErrors:errors});await writeFile('qa/results.json',JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));
}finally{clearTimeout(deadline);clearInterval(keepAlive);if(ws?.readyState===1)ws.close();browser.kill();}
