import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { services, projects, articles, questions, routeMeta } from '../src/content.js';

const base = (process.env.SITE_URL || 'https://techie-amigoes-fdkc.vercel.app').replace(/\/$/, '');

const routes = [
  ...Object.entries(routeMeta).map(([path, [title, description]]) => [path, title, description]),
  ...services.map((s) => ['/services/' + s.slug, s.title, s.description]),
  ...projects.map((p) => ['/work/' + p.slug, p.name + ' — Fictional Concept', p.description]),
  ...articles.map((a) => ['/insights/' + a.slug, a.title, a.excerpt]),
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
      email: 'techieamigoes@gmail.com',
      logo: `${base}/techieamigoes-icon.jpg`,
      description,
      serviceType: services.map((s) => s.title),
    });
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Techie Amigoes',
      url: base,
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
    } else if (path.startsWith('/insights/')) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        author: { '@type': 'Organization', name: 'Techie Amigoes' },
        mainEntityOfPage: canonical,
      });
    }
  }
  return schemas;
}

// Rendering static pages needs no browser dependency discovery or prebundling.
const server = await createServer({
  configLoader: 'runner',
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, watch: null },
  appType: 'custom',
});

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  for (const [path, title, description] of routes) {
    globalThis.location = { pathname: path };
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
    const dir = resolve('dist', '.' + path);
    await mkdir(dir, { recursive: true });
    await writeFile(resolve(dir, 'index.html'), output);
  }

  await writeFile(
    'dist/sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.w3.org/2000/svg">'
      .replace('http://www.w3.org/2000/svg', 'http://www.sitemaps.org/schemas/sitemap/0.9') +
      routes.map(([p]) => '<url><loc>' + base + (p === '/' ? '/' : p) + '</loc></url>').join('') +
      '</urlset>'
  );
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
  console.log(`Generated ${routes.length} pages with unique metadata, sitemap and structured data.`);
} finally {
  await server.close();
  delete globalThis.location;
}
