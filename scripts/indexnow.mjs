import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const sitemapPath = path.join(rootDir, 'public', 'sitemap.xml');
const keyFileName = '4a1216cea0344b20a147d856aaaa5d3e.txt';
const keyFilePath = path.join(rootDir, 'public', keyFileName);

function getSitemapUrls() {
  const xml = fs.readFileSync(sitemapPath, 'utf-8');
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1].trim());
}

function normalizeTargetUrls(rawArgs, baseOrigin) {
  return rawArgs.map((arg) => {
    if (/^https?:\/\//i.test(arg)) return arg.trim();
    const cleaned = arg.startsWith('/') ? arg : `/${arg}`;
    return `${baseOrigin}${cleaned}`;
  });
}

async function submitSingleUrl(targetUrl, key, keyLocation) {
  const endpoint = new URL('https://api.indexnow.org/indexnow');
  endpoint.searchParams.set('url', targetUrl);
  endpoint.searchParams.set('key', key);
  endpoint.searchParams.set('keyLocation', keyLocation);

  const res = await fetch(endpoint);
  const body = await res.text();
  if (!res.ok) {
    throw new Error(`IndexNow submission failed for ${targetUrl} (${res.status} ${res.statusText}): ${body}`);
  }
  console.log(`IndexNow accepted ${targetUrl} (HTTP ${res.status} ${res.statusText}).`);
}

async function submitIndexNow() {
  const args = process.argv.slice(2);
  const streamMode = args.includes('--stream');
  const urlArgs = args.filter((a) => !a.startsWith('--'));

  const sitemapUrls = getSitemapUrls();
  if (sitemapUrls.length === 0) {
    throw new Error('No URLs found in public/sitemap.xml');
  }

  const baseUrl = new URL(sitemapUrls[0]);
  const host = baseUrl.host;
  const key = fs.readFileSync(keyFilePath, 'utf-8').trim();
  const keyLocation = `https://${host}/${keyFileName}`;

  const keyRes = await fetch(keyLocation);
  if (!keyRes.ok) {
    throw new Error(`Key file check failed (${keyRes.status}) at ${keyLocation}`);
  }
  const liveKey = (await keyRes.text()).trim();
  if (liveKey !== key) {
    throw new Error(`Live key mismatch at ${keyLocation}`);
  }

  const urlList =
    urlArgs.length > 0 ? normalizeTargetUrls(urlArgs, baseUrl.origin) : sitemapUrls;

  if (urlList.length === 1 || streamMode) {
    for (const targetUrl of urlList) {
      await submitSingleUrl(targetUrl, key, keyLocation);
    }
    return;
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
  });

  const body = await res.text();
  if (!res.ok) {
    throw new Error(`IndexNow submission failed (${res.status} ${res.statusText}): ${body}`);
  }

  console.log(`IndexNow accepted ${urlList.length} URLs (HTTP ${res.status} ${res.statusText}).`);
  if (body) console.log(body);
}

submitIndexNow().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
