'use strict';
// npm test — boots the app and checks every page, SEO tags and API endpoint.
process.env.NODE_ENV = 'development';
const assert = require('assert');
const app = require('../src/server');
const C = require('../src/data/content');
const pages = require('../src/lib/routes').allPaths();
const server = app.listen(0, async () => {
  const base = `http://127.0.0.1:${server.address().port}`; let n = 0; const titles = new Set();
  try {
    for (const p of pages) {
      const r = await fetch(base + p); assert.equal(r.status, 200, p); const h = await r.text();
      const title = (h.match(/<title>([^<]+)/) || [])[1]; assert(title, 'title ' + p); assert(!titles.has(title), 'duplicate title ' + p); titles.add(title);
      assert(/<meta name="description" content="[^"]{50,}"/.test(h), 'description ' + p);
      assert(h.includes(`<link rel="canonical" href="${C.site.domain}${p === '/' ? '/' : p}">`), 'canonical ' + p);
      assert.equal((h.match(/<h1[\s>]/g) || []).length, 1, 'single h1 ' + p);
      JSON.parse(h.match(/application\/ld\+json">(.*?)<\/script>/s)[1]); n++;
    }
    assert.equal((await fetch(base + '/missing')).status, 404);
    const post = (u, b) => fetch(base + u, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) });
    const chat = await (await post('/api/ai/chat', { message: 'How does pricing work?' })).json(); assert(/subscription/i.test(chat.reply));
    const rec = await (await post('/api/ai/recommend', { industry: 'healthcare', challenges: ['calls'] })).json(); assert.equal(rec.products[0].slug, 'ai-receptionist');
    assert.equal((await post('/api/leads', { name: '', email: 'x' })).status, 400);
    const sm = await (await fetch(base + '/sitemap.xml')).text(); assert.equal((sm.match(/<url>/g) || []).length, pages.length);
    console.log(`✓ ${n} pages (unique titles, descriptions, canonicals, one H1, valid JSON-LD), sitemap, AI chat, AI finder, lead validation`);
  } catch (e) { console.error('✗', e.message); process.exitCode = 1; }
  server.close();
});
