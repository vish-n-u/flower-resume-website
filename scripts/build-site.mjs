// Copies only the public website files into dist/ for Cloudflare Pages.
import { cpSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const out = 'dist';
rmSync(out, { recursive: true, force: true });
mkdirSync(out);

const rootExt = new Set(['.html', '.txt', '.xml', '.svg', '.png', '.ico', '.webmanifest']);
for (const f of readdirSync('.')) {
  if (statSync(f).isFile() && rootExt.has(extname(f))) cpSync(f, join(out, f));
}
for (const dir of ['blog', 'compare', 'css', 'js', 'images']) {
  cpSync(dir, join(out, dir), { recursive: true, filter: (src) => !src.endsWith('tailwind.input.css') });
}
for (const f of ['_headers', '_redirects']) {
  try { cpSync(f, join(out, f)); } catch {}
}
console.log('Built', out);
