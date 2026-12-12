import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');
const sitemapPath = path.join(rootDir, 'public', 'sitemap.xml');

function getRoutesFromSitemap() {
  const xml = fs.readFileSync(sitemapPath, 'utf-8');
  const locMatches = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)];
  const routes = new Set();

  for (const match of locMatches) {
    const url = new URL(match[1].trim());
    const normalized = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : '/';
    routes.add(normalized);
  }

  return [...routes];
}

function buildHeadTags(helmet) {
  if (!helmet) return '';
  return [
    helmet.title?.toString(),
    helmet.priority?.toString(),
    helmet.meta?.toString(),
    helmet.link?.toString(),
    helmet.script?.toString(),
  ]
    .filter(Boolean)
    .join('\n    ');
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function assertValidHtml(route, html) {
  const titleCount = (html.match(/<title[\s>]/gi) || []).length;
  const descMatches = html.match(/<meta[^>]+name=["']description["'][^>]*>/gi) || [];
  const descCount = descMatches.length;
  const canonicalCount = (html.match(/<link[^>]+rel=["']canonical["']/gi) || []).length;
  const hasH1 = /<h1[\s>]/i.test(html);
  const hasLoader = html.includes('class="spinner"');

  if (titleCount !== 1) {
    throw new Error(`[prerender] ${route}: expected 1 <title>, found ${titleCount}`);
  }
  if (descCount !== 1) {
    throw new Error(`[prerender] ${route}: expected 1 <meta name="description">, found ${descCount}`);
  }
  const contentMatch = descMatches[0].match(/content=["']([^"']*)["']/i);
  const descLen = contentMatch ? decodeHtmlEntities(contentMatch[1]).length : 0;
  if (descLen < 70 || descLen > 155) {
    throw new Error(`[prerender] ${route}: meta description length ${descLen} outside 70-155 chars`);
  }
  if (canonicalCount !== (route === '/404' ? 0 : 1)) {
    throw new Error(`[prerender] ${route}: expected ${route === '/404' ? 0 : 1} <link rel="canonical">, found ${canonicalCount}`);
  }
  if (route === '/404' && !/content=["']noindex,\s*follow["']/i.test(html)) {
    throw new Error(`[prerender] ${route}: expected noindex robots meta tag on 404 page`);
  }
  if (!hasH1) {
    throw new Error(`[prerender] ${route}: missing <h1> in pre-rendered HTML`);
  }
  if (hasLoader) {
    throw new Error(`[prerender] ${route}: rendered Suspense fallback spinner instead of page content`);
  }
}

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');
  const routes = [...getRoutesFromSitemap(), '/404'];

  if (routes.length <= 1) {
    throw new Error('No routes found in public/sitemap.xml');
  }

  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  for (const route of routes) {
    const { html: appHtml, helmet } = await render(route);
    const headTags = buildHeadTags(helmet);

    let pageHtml = template.replace(/<title>[\s\S]*?<\/title>/i, headTags);
    pageHtml = pageHtml.replace(
      '<div id="root"></div>',
      `<div id="root" data-prerendered-path="${route}">${appHtml}</div>`
    );

    assertValidHtml(route, pageHtml);

    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, `${route.slice(1)}.html`);

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf-8');
    console.log(`Pre-rendered ${route} -> ${path.relative(rootDir, outPath)}`);
  }

  console.log(`\nSuccessfully pre-rendered ${routes.length} routes.`);
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
