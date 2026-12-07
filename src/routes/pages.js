'use strict';
const express = require('express');
const C = require('../data/content');
const S = require('../lib/seo');
const PL = require('../data/platforms');
const router = express.Router();

const bySlug = (arr, slug) => arr.find(x => x.slug === slug);
const prodMap = Object.fromEntries(C.products.map(p => [p.slug, p]));
const indMap = Object.fromEntries(C.industries.map(i => [i.slug, i]));
const render = (res, view, seo, data = {}) => res.render('pages/' + view, { seo, C, prodMap, indMap, ...data });

router.get('/', (req, res) => render(res, 'home', S.build({
  title: 'EZYO | Complete AI Solutions, AI Agents, Staffing & EdTech — Everything Made EZY',
  description: C.site.description, path: '/',
  schema: [S.faqSchema(), S.itemList('EZYO AI Products', C.products.map(p => ({ name: p.name, path: '/products/' + p.slug })))]
})));

router.get('/ai-solutions', (req, res) => render(res, 'ai-solutions', S.build({
  title: 'AI Solutions: Agents, Voice AI, Generative AI & More', path: '/ai-solutions',
  description: 'Complete AI solutions from EZYO: AI agents, conversational and voice AI, generative AI, document AI, predictive analytics, computer vision, AI security and enterprise AI integration.',
  keywords: ['AI solutions', 'AI agents', 'voice AI', 'generative AI services'], crumbs: [{ name: 'AI Solutions', path: '/ai-solutions' }],
  schema: [S.itemList('EZYO AI Solutions', C.aiSolutions.map(s => ({ name: s.name, path: '/ai-solutions/' + s.slug })))]
})));
router.get('/ai-solutions/:slug', (req, res, next) => {
  const s = bySlug(C.aiSolutions, req.params.slug); if (!s) return next();
  render(res, 'ai-solution', S.build({ title: s.name, description: s.summary, path: '/ai-solutions/' + s.slug,
    keywords: [s.name, ...s.tech.slice(0, 3)], crumbs: [{ name: 'AI Solutions', path: '/ai-solutions' }, { name: s.name, path: '/ai-solutions/' + s.slug }],
    schema: [S.serviceSchema(s.name, s.summary, '/ai-solutions/' + s.slug, 'Artificial intelligence services')] }), { s });
});

router.get('/industries', (req, res) => render(res, 'industries', S.build({
  title: 'Industries We Serve with AI', path: '/industries',
  description: 'AI for healthcare, education, agriculture, e-commerce, finance, manufacturing, cybersecurity, real estate, hospitality, logistics and energy — built around measurable outcomes.',
  keywords: ['AI for healthcare', 'AI in education', 'AI agriculture', 'AI retail'], crumbs: [{ name: 'Industries', path: '/industries' }],
  schema: [S.itemList('Industries', C.industries.map(i => ({ name: 'AI for ' + i.name, path: '/industries/' + i.slug })))]
})));
router.get('/industries/:slug', (req, res, next) => {
  const i = indMap[req.params.slug]; if (!i) return next();
  render(res, 'industry', S.build({ title: `AI for ${i.name}: Use Cases & Solutions`, description: `${i.summary} ${i.intro}`, path: '/industries/' + i.slug,
    keywords: ['AI for ' + i.name, ...i.useCases], crumbs: [{ name: 'Industries', path: '/industries' }, { name: i.name, path: '/industries/' + i.slug }],
    schema: [S.serviceSchema('AI solutions for ' + i.name, i.summary, '/industries/' + i.slug, 'AI automation')] }), { i });
});

router.get('/products', (req, res) => render(res, 'products', S.build({
  title: 'AI Products: AI EZY Talent, AI EZY ERP & AI Employees', path: '/products',
  description: 'AI EZY Talent, AI EZY ERP, WhatsApp AI Employee, AI Sales Agent, AI Receptionist, AI Accountant, AI Marketing Manager, AI HR Assistant and more — setup fee plus monthly subscription.',
  keywords: ['AI ERP software', 'AI talent platform', 'AI recruitment software', 'WhatsApp AI chatbot', 'AI receptionist'], crumbs: [{ name: 'Products', path: '/products' }],
  schema: [S.itemList('EZYO AI Products', C.products.map(p => ({ name: p.name, path: '/products/' + p.slug })))]
})));
const softwareApp = (pl, p, extra = {}) => ({ '@type': 'SoftwareApplication', '@id': C.site.domain + '/products/' + pl.slug + '#software', name: p.name,
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web, iOS, Android', description: p.description, url: C.site.domain + '/products/' + pl.slug,
  publisher: { '@id': C.site.domain + '/#org' }, featureList: pl.modules.map(m => m.name),
  offers: { '@type': 'Offer', priceCurrency: 'INR', description: p.slug === 'ai-ezy-talent' ? 'Per-employee monthly subscription' : 'Setup + subscription', availability: 'https://schema.org/InStock' }, ...extra });

router.get('/products/:slug/:module', (req, res, next) => {
  const pl = PL.bySlug[req.params.slug]; if (!pl) return next();
  const m = pl.modules.find(x => x.slug === req.params.module); if (!m) return next();
  const p = prodMap[pl.slug], path = `/products/${pl.slug}/${m.slug}`;
  render(res, 'platform-module', S.build({ title: `${m.name} — ${p.name}`, description: `${m.summary} Part of ${p.name}.`, path,
    keywords: [...m.keywords, p.name], crumbs: [{ name: 'Products', path: '/products' }, { name: p.name, path: '/products/' + pl.slug }, { name: m.name, path }],
    schema: [{ '@type': 'WebPage', '@id': C.site.domain + path + '#module', about: { '@id': C.site.domain + '/products/' + pl.slug + '#software' } },
      { '@type': 'ItemList', name: m.name + ' features', itemListElement: m.features.map((f, i) => ({ '@type': 'ListItem', position: i + 1, name: f })) }] }), { pl, p, m });
});

router.get('/products/:slug', (req, res, next) => {
  const p = prodMap[req.params.slug]; if (!p) return next();
  const pl = PL.bySlug[p.slug];
  if (pl) return render(res, 'platform', S.build({ title: pl.seo.title, description: pl.seo.description, path: '/products/' + p.slug,
    keywords: pl.seo.keywords, crumbs: [{ name: 'Products', path: '/products' }, { name: p.name, path: '/products/' + p.slug }],
    schema: [softwareApp(pl, p), S.faqSchema(pl.faqs), S.itemList(p.name + ' modules', pl.modules.map(m => ({ name: m.name, path: `/products/${pl.slug}/${m.slug}` })))] }), { pl, p });
  render(res, 'product', S.build({ title: `${p.name} — ${p.does}`, description: p.description, path: '/products/' + p.slug,
    keywords: [p.name, p.category + ' AI'], crumbs: [{ name: 'Products', path: '/products' }, { name: p.name, path: '/products/' + p.slug }],
    schema: [{ ...S.serviceSchema(p.name, p.description, '/products/' + p.slug, p.category), offers: { '@type': 'Offer', priceCurrency: 'INR', description: 'One-time setup + monthly subscription', availability: 'https://schema.org/InStock' } }] }), { p });
});

router.get('/why-ezyo', (req, res) => render(res, 'why', S.build({
  title: 'Why EZYO: Price, Trust, Consistency', path: '/why-ezyo',
  description: 'Why businesses choose EZYO: transparent pricing, convenience and 24/7 service; culture, trust and reputation; consistent delivery with a measurable why.',
  crumbs: [{ name: 'Why EZYO', path: '/why-ezyo' }]
})));
router.get('/staffing-solutions', (req, res) => render(res, 'staffing', S.build({
  title: 'IT Staffing Solutions: AI, SAP, Oracle, Salesforce Talent', path: '/staffing-solutions',
  description: 'Contract, contract-to-hire, permanent and dedicated offshore IT staffing — AI/ML, SAP, Oracle, Salesforce, Workday, cloud and cybersecurity talent screened by AI and vetted by experts.',
  keywords: ['IT staffing', 'contract staffing India', 'SAP consultants'], crumbs: [{ name: 'Staffing Solutions', path: '/staffing-solutions' }],
  schema: [S.serviceSchema('IT Staffing Solutions', C.staffing.intro, '/staffing-solutions', 'Staffing')]
})));
router.get('/edtech', (req, res) => render(res, 'edtech', S.build({
  title: 'EdTech: AI Tutors, Exam Prep & AI Career Programs', path: '/edtech',
  description: 'Personalised AI tutors, exam preparation, regional-language learning and job-ready programs in AI agents, GenAI, SAP, Oracle, Salesforce and cloud.',
  keywords: ['AI tutor', 'EdTech India', 'generative AI course'], crumbs: [{ name: 'EdTech', path: '/edtech' }],
  schema: [{ '@type': 'EducationalOrganization', name: 'EZYO EdTech', url: C.site.domain + '/edtech', parentOrganization: { '@id': C.site.domain + '/#org' } }]
})));
router.get('/ai-reports', (req, res) => render(res, 'reports', S.build({
  title: 'Granular AI Reports by Industry', path: '/ai-reports',
  description: 'Industry-by-industry AI reports: the problem worth solving, the AI stack, KPIs to measure and a 90-day rollout plan for healthcare, education, retail, finance and more.',
  keywords: ['AI industry report', 'AI roadmap', 'AI KPIs'], crumbs: [{ name: 'AI Reports', path: '/ai-reports' }],
  schema: [S.itemList('AI Reports', C.industries.map(i => ({ name: i.name + ' AI report', path: '/ai-reports/' + i.slug })))]
})));
router.get('/ai-reports/:slug', (req, res, next) => {
  const i = indMap[req.params.slug]; if (!i) return next();
  const path = '/ai-reports/' + i.slug;
  render(res, 'report', S.build({ title: `${i.name} AI Report: Stack, KPIs & 90-Day Plan`, description: `${i.intro} AI stack, KPIs and a 90-day rollout plan for ${i.name.toLowerCase()}.`, path, type: 'article',
    keywords: [i.name + ' AI report', 'AI rollout plan'], crumbs: [{ name: 'AI Reports', path: '/ai-reports' }, { name: i.name, path }],
    schema: [{ '@type': 'TechArticle', headline: `${i.name} AI Report`, description: i.intro, author: { '@id': C.site.domain + '/#org' }, publisher: { '@id': C.site.domain + '/#org' }, datePublished: '2026-11-11', dateModified: '2026-11-11', mainEntityOfPage: C.site.domain + path, image: C.site.domain + '/img/og-image.png' }] }), { i });
});
router.get('/contact', (req, res) => render(res, 'contact', S.build({
  title: 'Contact EZYO — Book a Free AI Audit', path: '/contact',
  description: 'Book a free 30-minute AI audit with EZYO. Tell us where your team loses the most time and we will show you which AI employee to hire first.',
  crumbs: [{ name: 'Contact', path: '/contact' }],
  schema: [{ '@type': 'ContactPage', name: 'Contact EZYO', url: C.site.domain + '/contact' }]
})));
router.get('/privacy', (req, res) => render(res, 'privacy', S.build({ title: 'Privacy Policy', path: '/privacy', description: 'How EZYO collects, uses and protects your information.', crumbs: [{ name: 'Privacy', path: '/privacy' }] })));

module.exports = router;
