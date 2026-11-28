import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { site } from './config.mjs';
import { escape, pages } from './pages.mjs';

const source = dirname(fileURLToPath(import.meta.url));
const output = join(source, '..', 'dist');
const footerLinks = [
  ['Privacy Policy', '/privacy/'], ['Google Data Use', '/google-data-use/'],
  ['Data Management', '/data-management/'], ['Delete Account', '/delete-account/'],
  ['AI Transparency', '/ai-transparency/'], ['Security', '/security/'],
  ['Terms of Service', '/terms/'], ['Support', '/support/'], ['About', '/about/'],
];

function html(path, page) {
  const title = page.home ? page.title : `${page.title} | Briefsight`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(page.description)}">
  ${path === '/404.html' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${escape(new URL(path, site.origin))}">`}
  <title>${escape(title)}</title>
  <link rel="icon" href="/mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="header shell">
    <a class="brand" href="/"><img src="/mark.svg" alt="" width="28" height="28">Briefsight</a>
    <nav class="nav" aria-label="Main navigation">
      <a href="/#features">Features</a>
      <a href="/privacy/">Privacy Policy</a>
      <a href="/google-data-use/">Google Data Use</a>
    </nav>
  </header>
  <main id="main" class="${page.home ? 'home' : 'shell article'}">
    ${page.home ? '' : `<h1>${escape(page.title)}</h1>`}
    ${page.content}
  </main>
  <footer class="footer shell">
    <strong>Briefsight</strong>
    <nav class="footer-links" aria-label="Footer">
      ${footerLinks.map(([label, href]) => `<a href="${href}">${label}</a>`).join('\n      ')}
    </nav>
  </footer>
</body>
</html>
`;
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const [path, page] of Object.entries(pages)) {
  const target = join(output, path === '/404.html' ? '404.html' : `.${path}index.html`);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html(path, page));
}
await Promise.all(['styles.css', 'mark.svg'].map((file) => cp(join(source, file), join(output, file))));
console.log(`Built ${Object.keys(pages).length} pages in dist/`);
