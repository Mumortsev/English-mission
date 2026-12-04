import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { relative, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const source = new URL('../public/', import.meta.url);
const dist = new URL('../dist/', import.meta.url);
const files = (await readdir(fileURLToPath(source), { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && !entry.name.startsWith('.'))
  .map(entry => relative(fileURLToPath(source), join(entry.parentPath, entry.name)))
  .sort();
const code = await readFile(new URL('./service-worker.js.txt', import.meta.url), 'utf8');
const hash = createHash('sha256').update(code);
for (const file of files) hash.update(file).update(await readFile(new URL(file, source)));
await rm(dist, { recursive: true, force: true });
await mkdir(dist);
await cp(source, dist, { recursive: true });
await writeFile(new URL('sw.js', dist), code
  .replace('__VERSION__', hash.digest('hex').slice(0, 16))
  .replace('__ASSETS__', JSON.stringify(['./', ...files])));
console.log(`Built ${files.length} offline assets`);
await import('./build-textbook.js');
