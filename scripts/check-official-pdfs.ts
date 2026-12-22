/* Check that every official ISC PDF link in QuestionPapersPage.tsx still works. */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const source = readFileSync(resolve(root, 'src/components/QuestionPapersPage.tsx'), 'utf8');

const urls = Array.from(new Set(source.match(/https:\/\/cisce\.org\/[^\s"'`]+\.pdf/g) ?? []));

if (urls.length === 0) {
  console.error('FAIL  no official PDF URLs found');
  process.exit(1);
}

let failures = 0;

async function checkUrl(url: string): Promise<void> {
  try {
    let res = await fetch(url, { method: 'HEAD' });
    if (!res.ok) {
      res = await fetch(url, { method: 'GET' });
    }
    const type = res.headers.get('content-type') ?? '';
    const ok = res.ok && type.toLowerCase().includes('application/pdf');
    if (ok) {
      console.log(`ok    ${url} — ${res.status} ${type}`);
    } else {
      failures += 1;
      console.error(`FAIL  ${url} — ${res.status} ${type}`);
    }
  } catch (error) {
    failures += 1;
    console.error(`FAIL  ${url} — ${error instanceof Error ? error.message : String(error)}`);
  }
}

await Promise.all(urls.map(checkUrl));

console.log(`\nChecked ${urls.length} official PDF links; ${failures} failed.`);
if (failures > 0) process.exit(1);
