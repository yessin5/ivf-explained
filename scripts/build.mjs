// Generates index.html with a server-rendered, screen-reader/SEO-friendly article.
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sections, terms } from '../src/data.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

const article = `<article class="sr-only" id="main-content">
<h1>The IVF Dictionary</h1>
<p>The vocabulary of IVF treatment, in plain English. Educational only — this is not medical advice; your clinic is the source of truth for your own treatment.</p>
${sections.map((section) => {
  const items = terms.filter((t) => t.section === section.id);
  return `<section>
<h2>${esc(section.name)}</h2>
<dl>
${items.map((t) => `<div><dt>${esc(t.term)}</dt><dd>${esc(t.def)}</dd></div>`).join('\n')}
</dl>
</section>`;
}).join('\n')}
<p>${sections.length} sections describing how IVF treatment works.</p>
</article>`;

const template = await readFile(resolve(root, 'src/index.template.html'), 'utf8');
await writeFile(resolve(root, 'index.html'), template.replace('<!--ARTICLE-->', article), 'utf8');
console.log(`Built index.html with ${terms.length} terms in ${sections.length} sections.`);
