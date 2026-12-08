import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { services, projects, questions, routeMeta } from '../src/content.js';

const base = (process.env.SITE_URL || 'https://techie-amigoes-fdkc.vercel.app').replace(/\/$/, '');

const routes = [
  ['/', routeMeta['/'][0], routeMeta['/'][1]],
  ['/services', routeMeta['/services'][0], routeMeta['/services'][1]],
  ['/work', routeMeta['/work'][0], routeMeta['/work'][1]],
  ['/about', routeMeta['/about'][0], routeMeta['/about'][1]],
  ['/contact', routeMeta['/contact'][0], routeMeta['/contact'][1]],
  ['/privacy', routeMeta['/privacy'][0], routeMeta['/privacy'][1]],
  ['/terms', routeMeta['/terms'][0], routeMeta['/terms'][1]],
  ...services.map((s) => [`/services/${s.slug}`, s.title, s.description]),
  ...projects.map((p) => [`/work/${p.slug}`, `${p.name} — Design concept`, p.description]),
];

const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const template = await readFile('dist/index.html', 'utf8');

function buildSchemas(path, title, description, canonical) {
  const schemas = [];
  if (path === '/') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Techie Amigoes',
      url: base,
      email: 'hello@techieamigoes.com',
      logo: `${base}/icon-512.png`,
      description,
      serviceType: services.map((s) => s.title),
    });
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Techie Amigoes',
      url: base,
    });
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: questions.slice(0, 3).map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  } else {
    const parts = path.split('/').filter(Boolean);
    const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }];
    if (parts[0]) {
      const parentPath = `/${parts[0]}`;
      const parentTitle = routeMeta[parentPath]?.[0] || parts[0];
      crumbs.push({ '@type': 'ListItem', position: 2, name: parentTitle, item: `${base}${parentPath}` });
    }
    if (parts[1]) {
      crumbs.push({ '@type': 'ListItem', position: 3, name: title, item: canonical });
    }
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs,
    });
    if (path === '/services') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: questions.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      });
    } else if (path.startsWith('/services/')) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: title,
        description,
        provider: { '@type': 'Organization', name: 'Techie Amigoes', url: base },
        url: canonical,
      });
    }
  }
  return schemas;
}

function renderHtml(App, path, title, description) {
  globalThis.location = { pathname: path, search: '', hash: '' };
  const html = renderToString(createElement(App));
  const canonical = base + (path === '/' ? '/' : path);
  const fullTitle = `${title} | Techie Amigoes`;
  const schemas = buildSchemas(path, title, description, canonical);
  let output = template
    .replace('<div id="root"></div>', '<div id="root">' + html + '</div>')
    .replace(/<title>.*?<\/title>/, `<title>${escape(fullTitle)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${escape(description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${escape(fullTitle)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${escape(description)}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${escape(fullTitle)}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${escape(description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${canonical}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${canonical}`);

  if (schemas.length) {
    const ldTags = schemas
      .map((schema) => '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>')
      .join('');
    output = output.replace('</head>', ldTags + '</head>');
  }
  return output;
}

const server = await createServer({
  configLoader: 'runner',
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, watch: null },
  appType: 'custom',
});

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  for (const [path, title, description] of routes) {
    const output = renderHtml(App, path, title, description);
    const dir = resolve('dist', '.' + path);
    await mkdir(dir, { recursive: true });
    await writeFile(resolve(dir, 'index.html'), output);
  }

  const notFoundHtml = renderHtml(
    App,
    '/404',
    'Page not found',
    'This page does not exist. Explore Techie Amigoes services or start a project.'
  );
  await writeFile(resolve('dist', '404.html'), notFoundHtml);

  await writeFile(
    'dist/sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      routes.map(([p]) => '<url><loc>' + base + (p === '/' ? '/' : p) + '</loc></url>').join('') +
      '</urlset>'
  );
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
  console.log(`Generated ${routes.length} pages + 404.html with unique metadata, sitemap and structured data.`);
} finally {
  await server.close();
  delete globalThis.location;
}
