import { copyFileSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const output = path.join(root, 'vercel-dist');
const publicFiles = [
  'index.html', 'classic.html', 'device-reports.js', 'network-map.js',
  'india-map.svg', 'mapbox-logo.svg', 'supabase.js', 'maplibre-gl.css',
  'maplibre-gl.js', 'jspdf.umd.min.js', 'supabase-LICENSE.txt',
  'maplibre-LICENSE.txt', 'jspdf-LICENSE.txt',
];

// Validate the entire upload before writing any artifacts.
const required = [...publicFiles, 'basemap.mjs', 'vercel.json'];
const missing = required.filter(name => !statSync(path.join(root, name), { throwIfNoEntry: false })?.isFile());
if (missing.length) {
  throw new Error('Incomplete upload. Add these files from the release ZIP to the repository root: ' + missing.join(', '));
}
mkdirSync(output, { recursive: true });
for (const name of publicFiles) {
  const source = path.join(root, name);
  const dest = path.join(output, name);
  if (name === 'index.html') {
    const html = readFileSync(source, 'utf8').replace('data-edition="auto"', 'data-edition="device"');
    writeFileSync(dest, html);
  } else {
    copyFileSync(source, dest);
  }
}
console.log('Built NADI Flow device edition in vercel-dist/');
