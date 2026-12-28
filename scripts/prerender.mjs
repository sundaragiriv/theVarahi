#!/usr/bin/env node
/**
 * Runs after `vite build`. Writes one HTML file per route into dist/, so that
 * every page carries its own title, description, canonical and share preview in
 * the raw HTML. Without it, every URL serves the homepage's head, including a
 * canonical that points at the homepage, and link previews on LinkedIn show the
 * homepage whatever page was shared.
 *
 * No dependencies. Cloudflare's asset handling serves dist/foo.html at /foo.
 * React still renders the page as before: it replaces what is inside #root.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.resolve(ROOT, process.env.PRERENDER_DIST || 'dist');
const SITE = 'https://thevarahi.com';

/** Case studies: kept, by the owner's decision of 2026-12-25. */
const INCLUDE_CASE_STUDIES = true;

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** title / description as passed to <Seo> in the page source (drift is checked below). */
const PAGES = [
  ['/solutions', 'src/pages/varahi/SolutionsPage.tsx'],
  ['/practice', 'src/pages/varahi/VisionPages.tsx'],
  ['/products', 'src/pages/varahi/ProductsPage.tsx'],
  ['/sap-commerce-upgrade', 'src/pages/varahi/CommerceRescuePage.tsx'],
  ['/approach', 'src/pages/varahi/VisionPages.tsx'],
  ['/our-thinking', 'src/pages/varahi/VisionPages.tsx'],
  ['/about', 'src/pages/varahi/VisionPages.tsx'],
  ['/engage', 'src/pages/varahi/VisionPages.tsx'],
].map(([route, file]) => {
  // the <Seo ...> block that carries this path
  const block = read(file)
    .split('<Seo')
    .slice(1)
    .map((b) => b.slice(0, 1500))
    .find((b) => b.includes(`path="${route}"`));
  const title = block?.match(/\btitle="([^"]+)"/)?.[1];
  const description = block?.match(/\bdescription="([^"]+)"/)?.[1];
  if (!title || !description) throw new Error(`prerender: no <Seo> title/description for ${route} in ${file}`);
  const plain = (s) => s.replace(/&amp;/g, '&');
  return { route, title: plain(title), description: plain(description) };
});

const capabilities = read('src/data/capabilities.ts');
for (const route of ['/sap-practice', '/sap-ai', '/agentic-ai']) {
  const at = capabilities.indexOf(`path: '${route}',\n    kicker`);
  const label = capabilities.slice(0, at).match(/label: '([^']+)',\s*$/)?.[1];
  const lede = capabilities.slice(at).match(/lede:\s*'((?:[^'\\]|\\.)*)'/)?.[1];
  if (at < 0 || !label || !lede) throw new Error(`prerender: no practice data for ${route}`);
  PAGES.push({ route, title: label, description: lede.replace(/\\'/g, "'").slice(0, 180) });
}

const generated = read('src/data/content.generated.ts');
const list = (name) => {
  const m = generated.match(new RegExp(`export const ${name}[^=]*= (\\[[\\s\\S]*?\\n\\]);`));
  if (!m) throw new Error(`prerender: ${name} not found in content.generated.ts`);
  return JSON.parse(m[1]);
};
const articles = [...list('insights'), ...(INCLUDE_CASE_STUDIES ? list('caseStudies') : [])];
for (const a of articles) {
  PAGES.push({
    route: `/our-thinking/${a.kind}/${a.slug}`,
    title: a.title,
    description: a.description,
    type: 'article',
    body: a.html,
  });
}

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

/** Replace exactly one match, or stop the build. */
const swap = (html, re, value, what) => {
  const hits = html.match(new RegExp(re.source, re.flags + 'g'))?.length ?? 0;
  if (hits !== 1) throw new Error(`prerender: expected one ${what}, found ${hits}`);
  return html.replace(re, () => value);
};

for (const page of PAGES) {
  const title = esc(`${page.title} | Varahi`);
  const desc = esc(page.description);
  const url = `${SITE}${page.route}`;
  let html = template;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, 'title');
  html = swap(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`, 'canonical');
  for (const [attr, key, value] of [
    ['name', 'description', desc],
    ['property', 'og:type', page.type || 'website'],
    ['property', 'og:title', title],
    ['property', 'og:description', desc],
    ['property', 'og:url', url],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', desc],
  ]) {
    html = swap(html, new RegExp(`<meta ${attr}="${key}"[^>]*>`), `<meta ${attr}="${key}" content="${value}" />`, key);
  }
  const body =
    `<main style="max-width:68ch;margin:0 auto;padding:8rem 1.5rem;line-height:1.65">` +
    `<h1>${esc(page.title)}</h1><p>${desc}</p>${page.body || ''}` +
    `<p><a href="/our-thinking">Our thinking</a> <a href="/engage">Talk to us</a></p></main>`;
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`, 'root');

  const out = path.join(DIST, `${page.route.slice(1)}.html`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}
console.log(`prerender: wrote ${PAGES.length} pages`);
