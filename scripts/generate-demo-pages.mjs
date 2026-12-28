import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { demos } from '../src/config/demos.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const catalogUrl = 'https://byteshark.app/demos/';
const catalog = await readFile(resolve(dist, 'index.html'), 'utf8');
const router = await readFile(resolve(root, 'src/router.jsx'), 'utf8');
const routePaths = [...router.matchAll(/<Route\s+path="\/([a-z0-9-]+)\/"\s/g)].map((match) => match[1]);
const slugs = demos.map(({ slug }) => slug);
if (new Set(slugs).size !== slugs.length || slugs.some((slug) => !/^[a-z0-9-]+$/.test(slug)) ||
    [...slugs].sort().join(',') !== [...routePaths].sort().join(',')) {
  throw new Error('Las rutas del catálogo y el router no coinciden.');
}

function replaceOnce(source, pattern, replacement) {
  const matches = source.match(pattern);
  if (!matches || matches.length !== 1) throw new Error(`Etiqueta esperada ausente o duplicada: ${pattern}`);
  return source.replace(pattern, () => replacement);
}
const escape = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

for (const { slug, name, path } of demos) {
  if (path !== `${slug}/`) throw new Error(`Ruta inválida: ${path}`);
  let html = replaceOnce(catalog, /<title>[^<]*<\/title>/g, `<title>${escape(name)} | Demo ByteShark</title>`);
  html = replaceOnce(html, /<meta name="robots" content="index, follow"\s*\/?>/g, '<meta name="robots" content="noindex, follow" />');
  html = replaceOnce(html, /<link rel="canonical" href="https:\/\/byteshark\.app\/demos\/"\s*\/?>/g,
    `<link rel="canonical" href="${catalogUrl}${slug}/" />`);
  const destination = resolve(dist, slug, 'index.html');
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, html);
}
console.log(`Generadas ${slugs.length} entradas HTML de demos (noindex, follow).`);
