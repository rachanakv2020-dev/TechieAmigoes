import {readFile,readdir,stat} from 'node:fs/promises';
import {resolve} from 'node:path';
const root=resolve('dist');let pages=[];
async function walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const path=resolve(dir,entry.name);if(entry.isDirectory())await walk(path);else if(entry.name==='index.html')pages.push(path);}}
await walk(root);const titles=new Set();const problems=[];
for(const page of pages){const html=await readFile(page,'utf8');const title=html.match(/<title>(.*?)<\/title>/)?.[1];if(!title||titles.has(title))problems.push('Missing or duplicate title: '+page);titles.add(title);if(!/<h1[ >]/.test(html))problems.push('No rendered h1: '+page);if(!html.includes('rel="canonical"'))problems.push('No canonical: '+page);for(const match of html.matchAll(/href="(\/[^"#?]*)/g)){const href=match[1];try{await stat(resolve(root,'.'+href, 'index.html'));}catch{try{await stat(resolve(root,'.'+href));}catch{problems.push('Broken internal link '+href+' in '+page);}}}}
if(problems.length){console.error(problems.join('\n'));process.exit(1);}console.log(`PASS: ${pages.length} rendered pages, unique titles, canonical links and all internal destinations verified.`);
