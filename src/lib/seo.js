'use strict';
// Granular, per-page SEO: title, description, canonical, robots, Open Graph, Twitter, hreflang and JSON-LD.
const { site, faqs } = require('../data/content');

const org = {
  '@type': 'Organization', '@id': site.domain + '/#org', name: site.name, alternateName: 'EZYO Global',
  url: site.domain + '/', logo: site.domain + '/img/ezyo-logo.png', slogan: site.tagline,
  email: site.email, description: site.description,
  areaServed: ['IN', 'Worldwide'],
  knowsAbout: ['Artificial intelligence', 'AI agents', 'Conversational AI', 'Voice AI', 'Generative AI', 'Business automation', 'IT staffing', 'EdTech'],
  sameAs: Object.values(site.social).filter(Boolean)
};
const website = { '@type': 'WebSite', '@id': site.domain + '/#website', url: site.domain + '/', name: site.name, inLanguage: 'en-IN', publisher: { '@id': site.domain + '/#org' } };

function clamp(s, n) { s = String(s).replace(/\s+/g, ' ').trim(); return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…'; }

function build({ title, description, path = '/', type = 'website', image, keywords = [], crumbs = [], schema = [], noindex = false }) {
  const url = site.domain + (path === '/' ? '/' : path);
  const fullTitle = path === '/' ? title : (title.length <= 52 ? title + ' | EZYO' : clamp(title, 66));
  const desc = clamp(description || site.description, 158);
  const graph = [org, website,
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: fullTitle, description: desc, isPartOf: { '@id': site.domain + '/#website' }, inLanguage: 'en-IN' }];
  if (crumbs.length) graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: site.domain + c.path })) });
  graph.push(...schema);
  return {
    title: fullTitle, description: desc, canonical: url, type, keywords: [...keywords, ...site.keywords.slice(0, 6)].join(', '),
    image: site.domain + (image || '/img/og-image.png'), robots: noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1',
    crumbs, jsonld: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
  };
}

const faqSchema = (list = faqs) => ({ '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const serviceSchema = (name, desc, path, category) => ({ '@type': 'Service', name, description: desc, serviceType: category || name, url: site.domain + path, provider: { '@id': site.domain + '/#org' }, areaServed: 'IN', brand: site.name });
const itemList = (name, items) => ({ '@type': 'ItemList', name, itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: site.domain + it.path })) });

module.exports = { build, faqSchema, serviceSchema, itemList, clamp };
