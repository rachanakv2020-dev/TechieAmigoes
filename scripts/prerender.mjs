import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createServer} from 'vite';
import {createElement} from 'react';
import {renderToString} from 'react-dom/server';
import {services,projects,articles} from '../src/content.js';
const base=(process.env.SITE_URL||'https://techie-amigoes-fdkc.vercel.app').replace(/\/$/,'');
const routes=[['/','Your Digital Growth Partner','Thoughtful websites, e-commerce and digital products. Techie Amigoes helps ambitious businesses turn ideas into useful digital experiences.'],['/services','Our Services','Website development, e-commerce, applications, UI/UX, maintenance and technical SEO. Explore our services.'],['/about','About Us','Meet the approach behind Techie Amigoes: thoughtful design, practical technology and clear communication.'],['/work','Our Work','Explore three clearly labelled fictional concepts for business websites, e-commerce and web applications.'],['/contact','Start a Project','Tell Techie Amigoes about your project. Prepare an enquiry email with your business goals and requirements.'],['/insights','Insights & Resources','Practical ideas for better websites, customer experiences and digital strategy.'],['/privacy','Privacy Policy','How website enquiries and information are handled.'],['/terms','Terms & Conditions','Information about using this website and discussing project work.'],...services.map(s=>['/services/'+s.slug,s.title,s.description]),...projects.map(p=>['/work/'+p.slug,p.name+' — Fictional Concept',p.description]),...articles.map(a=>['/insights/'+a.slug,a.title,a.excerpt])];
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const template=await readFile('dist/index.html','utf8');
// Rendering static pages needs no browser dependency discovery or prebundling.
const server=await createServer({configLoader:'runner',optimizeDeps:{noDiscovery:true,include:[]},server:{middlewareMode:true,watch:null},appType:'custom'});
try{
const {default:App}=await server.ssrLoadModule('/src/App.jsx');
for(const [path,title,description] of routes){
globalThis.location={pathname:path};
const html=renderToString(createElement(App));
const canonical=base+(path==='/'?'/':path);
const schema=path==='/'?{'@context':'https://schema.org','@type':'Organization',name:'Techie Amigoes',url:base,email:'techieamigoes@gmail.com'}:path.startsWith('/insights/')?{'@context':'https://schema.org','@type':'Article',headline:title,description,author:{'@type':'Organization',name:'Techie Amigoes'},mainEntityOfPage:canonical}:null;
let output=template.replace('<div id="root"></div>','<div id="root">'+html+'</div>').replace(/<title>.*?<\/title>/,`<title>${escape(title)} | Techie Amigoes</title>`).replace(/(<meta name="description" content=")[^"]*/,`$1${escape(description)}`).replace(/(<meta property="og:title" content=")[^"]*/,`$1${escape(title+' | Techie Amigoes')}`).replace(/(<meta property="og:description" content=")[^"]*/,`$1${escape(description)}`).replace(/(<meta property="og:url" content=")[^"]*/,`$1${canonical}`).replace(/(<link rel="canonical" href=")[^"]*/,`$1${canonical}`);
if(schema)output=output.replace('</head>','<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script></head>');
const dir=resolve('dist','.'+path);await mkdir(dir,{recursive:true});await writeFile(resolve(dir,'index.html'),output);
}
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(([p])=>'<url><loc>'+base+(p==='/'?'/':p)+'</loc></url>').join('')+'</urlset>');
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
console.log(`Generated ${routes.length} pages with unique metadata, sitemap and structured data.`);
}finally{await server.close();delete globalThis.location;}
