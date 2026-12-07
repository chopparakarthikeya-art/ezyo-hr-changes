'use strict';
// Static export of every page.
//   npm run export             → dist/preview      (relative links; opens anywhere, used for previews)
//   npm run export -- --site   → dist/static-site  (root links + .htaccess; upload to public_html of www.ezyglob.com)
// In static mode the AI assistant and AI Solution Finder run in the browser; forms open the visitor's email app.
process.env.NODE_ENV = 'development';
const fs = require('fs'); const path = require('path');
const app = require('../src/server');
const C = require('../src/data/content');
const { buildKB } = require('../src/lib/kb');
const { allRoutes } = require('../src/lib/routes');

const SITE = process.argv.includes('--site');
const OUT = path.join(__dirname, '..', 'dist', SITE ? 'static-site' : 'preview');
const routes = allRoutes().map(r => r[0]);

const rel = depth => depth ? '../'.repeat(depth) : './';
function toFile(u, prefix) {
  const [p, hash] = u.split('#'); const h = hash !== undefined ? '#' + hash : '';
  if (p === '') return h;
  if (p === '/') return prefix + 'index.html' + h;
  if (/\.[a-z0-9]+$/i.test(p)) return prefix + p.slice(1) + h;
  return prefix + p.slice(1) + '/index.html' + h;
}
const LINK_FN = `function(u){var s=u.split('#'),p=s[0],h=s.length>1?'#'+s[1]:'';if(p==='')return h;if(p==='/')return EZYO_STATIC+'index.html'+h;return EZYO_STATIC+p.slice(1)+'/index.html'+h;}`;

fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(path.join(__dirname, '..', 'public'), OUT, { recursive: true });
fs.mkdirSync(path.join(OUT, 'data'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'data', 'ezyo-data.json'), JSON.stringify({ site: C.site, industries: C.industries, products: C.products, aiSolutions: C.aiSolutions, kb: buildKB() }));

function transform(html, depth) {
  if (SITE) return html.replace('<script src="', `<script>window.EZYO_STATIC='/';window.EZYO_STATIC_SITE=true;window.EZYO_LINK=function(u){return u};</script>\n<script src="`);
  const prefix = rel(depth);
  return html.replace(/(href|src)="(\/[^"]*)"/g, (m, a, u) => `${a}="${toFile(u, prefix)}"`)
    .replace('<script src="', `<script>window.EZYO_STATIC=${JSON.stringify(prefix)};window.EZYO_LINK=${LINK_FN};</script>\n<script src="`);
}

const server = app.listen(0, async () => {
  const base = `http://127.0.0.1:${server.address().port}`;
  for (const r of routes) {
    const html = await (await fetch(base + r)).text();
    const depth = r === '/' ? 0 : r.split('/').length - 1;
    const file = path.join(OUT, r === '/' ? 'index.html' : r.slice(1) + '/index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, transform(html, depth));
  }
  // 404 page, sitemap, robots, manifest
  fs.writeFileSync(path.join(OUT, '404.html'), transform(await (await fetch(base + '/__not-found__')).text(), 0));
  for (const f of ['sitemap.xml', 'robots.txt', 'manifest.webmanifest']) fs.writeFileSync(path.join(OUT, f), await (await fetch(base + '/' + f)).text());
  if (SITE) {
    fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${C.site.domain}/sitemap.xml\n`);
    fs.copyFileSync(path.join(__dirname, '..', 'deploy', 'static.htaccess'), path.join(OUT, '.htaccess'));
    fs.writeFileSync(path.join(OUT, 'UPLOAD-README.txt'), [
      'EZYO static website — www.ezyglob.com', '',
      'Upload EVERYTHING in this folder (including the hidden .htaccess file) into public_html (or your site root).',
      'Apache / cPanel / Hostinger: .htaccess gives clean URLs, https + www redirects, gzip and caching.',
      'Nginx: use  try_files $uri $uri/index.html =404;  and  error_page 404 /404.html;', '',
      'Static hosting has no server, so:',
      ' - The AI assistant and AI Solution Finder run in the visitor\'s browser (built-in engine).',
      ' - Contact / demo forms open the visitor\'s email app addressed to ' + C.site.email + '.',
      'For saved leads and Claude-powered answers, deploy onas-fullstack-redesign (Node.js) instead.', '',
      'After upload: submit https://www.ezyglob.com/sitemap.xml in Google Search Console.'].join('\n') + '\n');
  }
  console.log(`Exported ${routes.length} pages to ${OUT}`);
  server.close(); process.exit(0);
});
