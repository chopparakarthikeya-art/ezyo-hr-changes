'use strict';
require('./lib/env');
const path = require('path');
const express = require('express');
const compression = require('compression');
const helmet = require('helmet');
const C = require('./data/content');
const S = require('./lib/seo');

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, '..');
// Production unless started with --dev or NODE_ENV=development (works the same on Windows, macOS and Linux)
const PROD = !process.argv.includes('--dev') && process.env.NODE_ENV !== 'development';
if (PROD && !process.env.NODE_ENV) process.env.NODE_ENV = 'production';

app.set('view engine', 'ejs');
app.set('views', path.join(ROOT, 'views'));
app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(helmet({
  contentSecurityPolicy: { directives: {
    defaultSrc: ["'self'"], scriptSrc: ["'self'", "'unsafe-inline'"], styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
    fontSrc: ["'self'", 'https://fonts.gstatic.com'], imgSrc: ["'self'", 'data:'], connectSrc: ["'self'"], upgradeInsecureRequests: PROD ? [] : null } },
  crossOriginEmbedderPolicy: false
}));
app.use(compression());

// Canonical host: redirect ezyglob.com and http -> https://www.ezyglob.com (production only)
app.use((req, res, next) => {
  if (!PROD) return next();
  const host = (req.get('host') || '').toLowerCase();
  if (!host.endsWith('ezyglob.com')) return next(); // never redirect localhost / staging hosts
  if (host === 'ezyglob.com' || req.protocol === 'http') return res.redirect(301, 'https://www.ezyglob.com' + req.originalUrl);
  next();
});
// Remove trailing slashes for clean, canonical URLs
app.use((req, res, next) => (req.path.length > 1 && req.path.endsWith('/')) ? res.redirect(301, req.path.slice(0, -1) + (req.url.slice(req.path.length) || '')) : next());

app.use(express.static(path.join(ROOT, 'public'), { maxAge: PROD ? '7d' : 0, etag: true }));
app.locals.year = new Date().getFullYear();
app.use((req, res, next) => { res.locals.path = req.path; res.locals.base = ''; next(); });

app.use('/api', require('./routes/api'));
app.get('/robots.txt', (req, res) => res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${C.site.domain}/sitemap.xml\n`));
app.get('/sitemap.xml', (req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = require('./lib/routes').allRoutes();
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map(([u, p, f]) => `  <url><loc>${C.site.domain}${u === '/' ? '/' : u}</loc><lastmod>${today}</lastmod><changefreq>${f}</changefreq><priority>${p}</priority></url>`).join('\n') + '\n</urlset>\n');
});
app.get('/manifest.webmanifest', (req, res) => res.type('application/manifest+json').send(JSON.stringify({
  name: 'EZYO — Everything Made EZY', short_name: 'EZYO', start_url: '/', display: 'standalone', background_color: '#ffffff', theme_color: '#15414F',
  icons: [{ src: '/img/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/img/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }]
})));

app.use('/', require('./routes/pages'));

app.use((req, res) => res.status(404).render('pages/404', { C, seo: S.build({ title: 'Page not found', path: req.path, noindex: true, description: 'The page you are looking for could not be found.' }) }));
app.use((err, req, res, next) => { console.error(err); res.status(500).send('Something went wrong. Please try again.'); });

if (require.main === module) app.listen(PORT, () => console.log(`EZYO running on http://localhost:${PORT}`));
module.exports = app;
