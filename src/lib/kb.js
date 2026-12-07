'use strict';
// Builds the knowledge base the EZYO AI assistant answers from.
const c = require('../data/content');
const PL = require('../data/platforms');

function buildKB() {
  const kb = [];
  const add = (type, title, url, text, extra = {}) => kb.push({ type, title, url, text, ...extra });
  c.faqs.forEach(([q, a]) => add('faq', q, '/#faq', q + ' ' + a, { answer: a }));
  c.products.forEach(p => add('product', p.name, '/products/' + p.slug,
    `${p.name} — ${p.does}. ${p.description} Features: ${p.features.join(', ')}.`,
    { answer: `${p.name}: ${p.description} Key features: ${p.features.join(', ')}. Pricing is a one-time setup plus a monthly subscription.`, keywords: p.category + (p.slug === 'ai-ezy-talent' ? ' recruitment software hiring platform ats onboarding' : p.slug === 'ai-ezy-erp' ? ' erp software business management billing accounting inventory payroll' : '') }));
  c.industries.forEach(i => {
    add('industry', 'AI for ' + i.name, '/industries/' + i.slug,
      `${i.name}: ${i.summary} ${i.intro} For ${i.customers}. ${i.note || ''}`,
      { answer: `For ${i.name.toLowerCase()} we deliver ${i.summary.charAt(0).toLowerCase() + i.summary.slice(1)} Recommended products: ${i.products.map(s => (c.products.find(p => p.slug === s) || {}).name).join(', ')}. ${i.note || ''}`, keywords: i.useCases.join(' ') });
    add('report', i.name + ' AI report', '/ai-reports/' + i.slug,
      `${i.name} AI report rollout plan KPIs. Stack: ${i.report.stack.join(', ')}. KPIs: ${i.report.kpis.map(k => k[0]).join(', ')}. 90-day: ${i.report.rollout.join(' ')}`,
      { answer: `Our ${i.name} AI report covers the stack (${i.report.stack.slice(0, 3).join(', ')}), KPIs we measure (${i.report.kpis.map(k => k[0].toLowerCase()).join(', ')}) and a 90-day rollout starting with: ${i.report.rollout[0]}` });
  });
  c.aiSolutions.forEach(s => add('solution', s.name, '/ai-solutions/' + s.slug,
    `${s.name}. ${s.summary} Capabilities: ${s.capabilities.join(', ')}. Technology: ${s.tech.join(', ')}.`,
    { answer: `${s.name}: ${s.summary} Capabilities include ${s.capabilities.slice(0, 3).join(', ').toLowerCase()}.` }));
  add('page', 'Staffing Solutions', '/staffing-solutions',
    `Staffing hiring recruitment talent contract permanent offshore. ${c.staffing.intro} Models: ${c.staffing.models.map(m => m[0]).join(', ')}. Skills: ${c.staffing.skills.join(', ')}.`,
    { answer: `Yes — EZYO Staffing offers ${c.staffing.models.map(m => m[0].toLowerCase()).join(', ')}. We place ${c.staffing.skills.slice(0, 7).join(', ')} and more, shortlisted by our AI HR assistant and assessed by experts.` });
  add('page', 'EdTech', '/edtech',
    `EdTech education training courses programs learning tutor. ${c.edtech.intro} Programs: ${c.edtech.programs.join(', ')}.`,
    { answer: `EZYO EdTech offers ${c.edtech.offerings.map(o => o[0].toLowerCase()).join(', ')}, plus career programs in ${c.edtech.programs.join(', ')}. Learn, certify and get placed through EZYO Staffing.` });
  add('page', 'Why EZYO', '/why-ezyo',
    'Why choose EZYO trust reputation culture price convenience consistency. ' + c.why.map(w => w.points.map(p => p.join(': ')).join(' ')).join(' '),
    { answer: 'Clients choose EZYO for Price, Convenience and Customer Service; Culture, Trust and Reputation; and Consistency, The Way and The Why.' });
  add('page', 'Pricing', '/products#pricing',
    'pricing price cost fee subscription setup monthly plan how much',
    { answer: 'EZYO AI products are priced as a one-time setup fee (integration and training on your business) plus a monthly subscription covering hosting, monitoring and continuous improvement. Book a free AI audit for a quote sized to your business.' });
  // ---- Platform products: one doc per module, FAQ, AI capability, role, command (granular answers)
  Object.values(PL.bySlug).forEach(pl => {
    const p = c.products.find(x => x.slug === pl.slug), base = '/products/' + pl.slug, short = p.name.replace('AI EZY ', '');
    add('platform', `${p.name} — ${pl.kicker.split(' · ').slice(0, 2).join(' & ')}`, base, `${p.name} ${short} ${pl.kicker}. ${pl.headline} ${pl.promise} Modules: ${pl.modules.map(m => m.name).join(', ')}.`,
      { answer: `${p.name} — ${pl.headline} ${p.description} It has ${pl.modules.length} modules: ${pl.modules.map(m => m.name).join(', ')}.`, keywords: pl.seo.keywords.join(' ') + ' ' + short });
    pl.modules.forEach(m => add('module', `${p.name}: ${m.name}`, `${base}/${m.slug}`,
      `${p.name} ${short} ${m.name}. ${m.summary} Features: ${m.features.join('. ')}. AI: ${m.ai.join('. ')}.`,
      { answer: `${m.name} in ${p.name}: ${m.summary} Key features: ${m.features.slice(0, 4).join('; ')}. AI: ${m.ai.join('; ')}.`, keywords: m.keywords.join(' ') + ' ' + short }));
    pl.faqs.forEach(([q, a]) => add('faq', q, base + '#faq', `${short} ${q} ${q} ${a}`, { answer: a }));
    pl.ai.forEach(([t, d]) => add('ai', `${p.name} AI: ${t}`, base, `${short} AI ${t}. ${d}`, { answer: `${t} (${p.name}): ${d}` }));
    (pl.roles || []).forEach(([r, items]) => add('role', `${p.name} for ${r}`, base, `${short} ${r} role gets ${items.join(', ')}`, { answer: `In ${p.name}, the ${r} role gets: ${items.join('; ')}.` }));
  });
  return kb;
}

// Compact text version used as grounding context for an LLM.
function kbAsContext() {
  return buildKB().map(d => `## ${d.title} (${d.url})\n${d.answer || d.text}`).join('\n\n');
}

module.exports = { buildKB, kbAsContext };
