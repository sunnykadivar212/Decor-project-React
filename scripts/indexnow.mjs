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

async function submitIndexNow() {
  const urlList = getSitemapUrls();
  if (urlList.length === 0) {
    throw new Error('No URLs found in public/sitemap.xml');
  }

  const key = fs.readFileSync(keyFilePath, 'utf-8').trim();
  const host = new URL(urlList[0]).host;
  const keyLocation = `https://${host}/${keyFileName}`;

  const keyRes = await fetch(keyLocation);
  if (!keyRes.ok) {
    throw new Error(`Key file check failed (${keyRes.status}) at ${keyLocation}`);
  }
  const liveKey = (await keyRes.text()).trim();
  if (liveKey !== key) {
    throw new Error(`Live key mismatch at ${keyLocation}`);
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
