// Writes a coloured SVG for every technology into public/tech/<id>.svg.
// Run with `npm run icons` after adding a technology to src/data/technologies.ts.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { technologies } from '../src/data/technologies.ts';
import * as simpleIcons from 'simple-icons';

const require = createRequire(import.meta.url);
const out = new URL('../public/tech/', import.meta.url);
mkdirSync(out, { recursive: true });

const sets = {
  logos: require('@iconify-json/logos/icons.json'),
  vscode: require('@iconify-json/vscode-icons/icons.json'),
};

function iconify(set, name) {
  const data = sets[set];
  const alias = data.aliases?.[name];
  const icon = data.icons[alias?.parent ?? name];
  if (!icon) throw new Error(`${set}:${name} not found`);
  const w = icon.width ?? data.width ?? 16;
  const h = icon.height ?? data.height ?? 16;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${icon.left ?? 0} ${icon.top ?? 0} ${w} ${h}">${icon.body}</svg>`;
}

function devicon(name) {
  const dir = require.resolve('devicon/package.json').replace(/package\.json$/, `icons/${name}/`);
  for (const variant of ['original', 'plain']) {
    const file = `${dir}${name}-${variant}.svg`;
    if (existsSync(file)) return readFileSync(file, 'utf8');
  }
  throw new Error(`devicon:${name} not found`);
}

function simple(slug) {
  const key = 'si' + slug.charAt(0).toUpperCase() + slug.slice(1);
  const icon = simpleIcons[key];
  if (!icon) throw new Error(`si:${slug} not found`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#${icon.hex}" d="${icon.path}"/></svg>`;
}

let written = 0;
for (const [id, tech] of Object.entries(technologies)) {
  const [source, name] = tech.icon.split(':');
  if (source === 'file') {
    if (!existsSync(new URL(name, out))) throw new Error(`public/tech/${name} is missing (${id})`);
    continue;
  }
  const svg =
    source === 'devicon' ? devicon(name) : source === 'si' ? simple(name) : iconify(source === 'vscode' ? 'vscode' : 'logos', name);
  writeFileSync(new URL(`${id}.svg`, out), svg);
  written++;
}
console.log(`Wrote ${written} icons to public/tech/`);
