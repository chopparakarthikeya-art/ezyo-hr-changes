'use strict';
// Single list of every public URL — used by the sitemap, smoke test and static export.
const C = require('../data/content');
const P = require('../data/platforms');

function allRoutes() {
  const r = [
    ['/', '1.0', 'weekly'], ['/ai-solutions', '0.9', 'monthly'], ['/industries', '0.9', 'monthly'], ['/products', '0.9', 'monthly'],
    ['/why-ezyo', '0.7', 'monthly'], ['/staffing-solutions', '0.8', 'monthly'], ['/edtech', '0.8', 'monthly'], ['/ai-reports', '0.8', 'weekly'],
    ['/contact', '0.7', 'yearly'], ['/privacy', '0.2', 'yearly'],
    ...C.aiSolutions.map(s => ['/ai-solutions/' + s.slug, '0.8', 'monthly']),
    ...C.industries.map(i => ['/industries/' + i.slug, '0.8', 'monthly']),
    ...C.industries.map(i => ['/ai-reports/' + i.slug, '0.7', 'monthly']),
    ...C.products.map(p => ['/products/' + p.slug, P.bySlug[p.slug] ? '0.95' : '0.8', 'monthly'])
  ];
  Object.values(P.bySlug).forEach(pl => pl.modules.forEach(m => r.push([`/products/${pl.slug}/${m.slug}`, '0.85', 'monthly'])));
  return r;
}
const allPaths = () => allRoutes().map(r => r[0]);
module.exports = { allRoutes, allPaths };
