import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { basename, dirname, posix } from 'node:path';
import MarkdownIt from 'markdown-it';

const source = 'https://github.com/amanrahangdale0/engineering-systems-handbook';
const markdown = new MarkdownIt({ html: false, linkify: true });
const escape = markdown.utils.escapeHtml;
const folders = ['docs', 'references'];
const pages = [];

for (const folder of folders) {
  const files = (await readdir(folder)).filter((file) => file.endsWith('.md')).sort();
  for (const file of files) {
    const path = `${folder}/${file}`;
    const content = await readFile(path, 'utf8');
    const title = content.match(/^#\s+(.+)$/m)?.[1] ?? basename(file, '.md');
    pages.push({ path, content, title });
  }
}

const byPath = new Set(pages.map((page) => page.path));
const htmlPath = (path) => `/${path.replace(/\.md$/, '.html')}`;
const renderLink = markdown.renderer.rules.link_open;
markdown.renderer.rules.link_open = (tokens, index, options, env, renderer) => {
  const token = tokens[index];
  const href = token.attrGet('href');
  if (href && !/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(href)) {
    const [path, anchor = ''] = href.split(/(?=#)/, 2);
    const resolved = posix.normalize(posix.join(dirname(env.pagePath), path));
    const target = byPath.has(resolved) ? htmlPath(resolved) : `${source}/blob/main/${resolved}`;
    token.attrSet('href', target + anchor);
  }
  return renderLink ? renderLink(tokens, index, options, env, renderer) : renderer.renderToken(tokens, index, options);
};

markdown.renderer.rules.heading_open = (tokens, index, options, env, renderer) => {
  const title = tokens[index + 1].content.toLowerCase();
  const slug = title.replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');
  const count = env.headings.get(slug) || 0;
  env.headings.set(slug, count + 1);
  tokens[index].attrSet('id', count ? `${slug}-${count}` : slug);
  return renderer.renderToken(tokens, index, options);
};

const navigation = pages.map((page) => `<li><a href="${htmlPath(page.path)}">${escape(page.title)}</a></li>`).join('');
const layout = (title, content) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Engineering reference for system design, full-stack architecture, algorithms, and DevOps.">
<title>${escape(title)}</title>
<link rel="icon" href="/favicon.ico" type="image/x-icon">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="System design, software architecture, algorithms, and DevOps guides with reusable templates.">
<meta property="og:image" content="https://engineering-systems-handbook.vercel.app/social-preview.png">
<meta name="twitter:card" content="summary_large_image">
<style>
:root{color-scheme:light dark;font:16px/1.65 system-ui,sans-serif;--text:#142630;--paper:#f6faf9;--accent:#00695e;--line:#bfd2ce;--code:#e7f0ee} @media(prefers-color-scheme:dark){:root{--text:#e4eeed;--paper:#101a21;--accent:#8ae2c8;--line:#344c54;--code:#1a2933}}
*{box-sizing:border-box} body{margin:0;color:var(--text);background:var(--paper)} main,header{max-width:82ch;margin:auto;padding:1rem 1.25rem} header{border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap} .brand{display:inline-flex;align-items:center;gap:.55rem;font-weight:650} a{color:var(--accent);text-underline-offset:.19em} h1,h2,h3{line-height:1.2;margin-top:1.65em} h1{font-size:clamp(2rem,5vw,3.1rem);margin-top:.4em} pre{overflow:auto;padding:1rem;background:var(--code);border-radius:.4rem} code{font-family:Consolas,monospace} p code{background:var(--code);padding:0 .2rem} table{display:block;overflow:auto;border-collapse:collapse} td,th{padding:.45rem .75rem;border:1px solid var(--line)} img{max-width:100%} li{margin:.42rem 0} blockquote{border-left:.22rem solid var(--accent);padding-left:.85rem;margin-left:0} nav ul{padding-left:1.3rem}
</style></head><body><header><a href="/" class="brand"><img src="/brand.png" width="26" height="26" alt="">Engineering Systems Handbook</a><a href="${source}">GitHub source</a></header><main>${content}</main></body></html>`;

await mkdir('dist', { recursive: true });
for (const asset of ['favicon.ico', 'brand.png', 'social-preview.png']) {
  await copyFile('site-assets/' + asset, 'dist/' + asset);
}
await writeFile('dist/index.html', layout('Engineering Systems Handbook', `<h1>Engineering Systems Handbook</h1><p>A practical reference for system design, backend and frontend architecture, algorithms, and production workflows.</p><nav aria-label="Handbook contents"><h2>Contents</h2><ul>${navigation}</ul></nav><p><a href="${source}/tree/main/templates">Browse reusable templates on GitHub</a></p>`));
for (const page of pages) {
  const output = `dist${htmlPath(page.path)}`;
  await mkdir(dirname(output), { recursive: true });
  const content = markdown.render(page.content, { pagePath: page.path, headings: new Map() });
  await writeFile(output, layout(page.title, content));
}
