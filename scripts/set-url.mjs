// Usage: node scripts/set-url.mjs https://your-app.vercel.app
// Makes the link-preview tags absolute so WhatsApp, X and LinkedIn show the preview image.
import { readFile, writeFile } from 'node:fs/promises';
const base = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^https:\/\/[^/\s]+$/.test(base)) { console.error('Give the deployed origin, e.g. https://innercircle.vercel.app'); process.exit(1); }
const file = new URL('../index.html', import.meta.url);
let html = await readFile(file, 'utf8');
html = html
  .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${base}/$2`)
  .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${base}/assets/og.png$2`)
  .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${base}/assets/og.png$2`);
await writeFile(file, html);
console.log('Preview tags now point at', base);
