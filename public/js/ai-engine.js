/* EZYO AI engine — shared by the Node.js server and the browser (UMD).
   - answer(): retrieval-based assistant over the site knowledge base (works offline, no API key)
   - recommend(): AI Solution Finder — maps a business profile to products, savings and a 90-day plan */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EzyoAI = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var STOP = 'a an the and or of to for in on with is are do does can i we you my our your me what how which who why when where it this that be by at as from about any have has will would should could please tell want need get'.split(' ');
  var stop = {}; STOP.forEach(function (w) { stop[w] = 1; });

  function tokens(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9ऀ-෿ ]+/g, ' ').split(/\s+/)
      .filter(function (w) { return w && w.length > 1 && !stop[w]; })
      .map(stem);
  }
  function stem(w) { return w.length > 4 ? w.replace(/(ing|ed|es|s)$/, '').replace(/e$/, '') : w.replace(/s$/, ''); }

  var SYN = { price: 'pricing cost fee subscription', cost: 'pricing price', whatsapp: 'chat messaging', call: 'voice phone receptionist',
    phone: 'voice call receptionist', hospital: 'healthcare clinic', clinic: 'healthcare', doctor: 'healthcare', school: 'education edtech',
    student: 'education edtech tutor', farm: 'agriculture', farmer: 'agriculture crop', shop: 'retail ecommerce', store: 'retail ecommerce',
    invoice: 'accountant finance payables', account: 'finance accountant', hire: 'staffing recruitment talent', hrms: 'talent hr payroll', hr: 'talent hrms', payroll: 'talent payslip', payslip: 'payroll talent', salary: 'payroll', pf: 'payroll statutory', esi: 'payroll statutory', tds: 'payroll statutory tax', attendance: 'attendance clock geofence', biometric: 'attendance', geofence: 'attendance gps', gps: 'attendance geofence', shift: 'attendance roster', leave: 'leave attendance', bgv: 'background verification', verification: 'background bgv', appraisal: 'performance review', review: 'performance', contractor: 'contract workforce', eor: 'employer record global hiring', country: 'countries global', countries: 'country global payroll', po: 'procure purchase order', purchase: 'procure pay', procurement: 'procure supplier', supplier: 'procure vendor', vendor: 'supplier', ifrs: 'lease ifrs', lease: 'lease ifrs asset', depreciation: 'asset depreciation', asset: 'asset', reconcile: 'bank reconciliation cash', reconciliation: 'bank cash', ledger: 'general ledger journal', gl: 'general ledger', journal: 'ledger', budget: 'budgetary control fund', month: 'month end', copilot: 'ai copilot command sentence', sentence: 'copilot command', receivable: 'order cash', receipt: 'cash application order', erp: 'ezy erp billing inventory accounts', billing: 'erp invoicing', payroll: 'erp hr', onboarding: 'talent', consultant: 'staffing hire skills', developer: 'staffing hire skills', engineer: 'staffing hire skills', talent: 'staffing hire', resource: 'staffing', job: 'staffing career', recruit: 'staffing hr talent', recruitment: 'talent hiring', ats: 'talent hiring',
    course: 'edtech training program', train: 'edtech training', factory: 'manufacturing', robot: 'robotics manufacturing',
    hotel: 'hospitality', property: 'real estate', security: 'cybersecurity', fraud: 'cybersecurity security', lead: 'sales',
    language: 'regional languages multilingual', telugu: 'regional languages', hindi: 'regional languages', tamil: 'regional languages' };

  var SYNS = null; // synonym table keyed by stemmed word
  function expand(tks) {
    if (!SYNS) { SYNS = {}; Object.keys(SYN).forEach(function (k) { SYNS[stem(k)] = SYN[k]; }); }
    var out = tks.slice();
    tks.forEach(function (t) { if (SYNS[t]) out = out.concat(tokens(SYNS[t])); });
    return out;
  }

  function search(q, kb, k, page) {
    q = String(q).replace(/\b(do|does|can|could)\s+(you|ezyo|it)\s+(offer|have|provide|support|give|do)\b/gi, ' ');
    var tks0 = tokens(q), qt = expand(tks0), ql = String(q).toLowerCase(), orig = {};
    tks0.forEach(function (t) { orig[t] = 1; });
    var root = page && /^\/products\/ai-ezy-/.test(page) ? page.split('/').slice(0, 3).join('/') : '';
    if (!qt.length) return [];
    var N = kb.length, df = {};
    kb.forEach(function (d) {
      if (!d._t) { d._t = tokens(d.title + ' ' + d.title + ' ' + (d.keywords || '') + ' ' + d.text); d._tt = tokens(d.title); }
      var seen = {}; d._t.forEach(function (t) { if (!seen[t]) { seen[t] = 1; df[t] = (df[t] || 0) + 1; } });
    });
    var scored = kb.map(function (d) {
      var tf = {}; d._t.forEach(function (t) { tf[t] = (tf[t] || 0) + 1; });
      var s = 0;
      var seenQ = {};
      qt.forEach(function (t) {
        if (seenQ[t]) return; seenQ[t] = 1;
        var w = orig[t] ? 1 : 0.4; // words the visitor typed count more than synonyms
        if (tf[t]) { var idf = Math.log(1 + N / df[t]); s += w * idf * (tf[t] * 2.2) / (tf[t] + 1.2 * (0.25 + 0.75 * d._t.length / 60)); }
      });
      tks0.forEach(function (t) { if (d._tt.indexOf(t) !== -1) s += 1.2; }); // words in the page/product title
      if (d.type === 'faq') s *= 1.15;
      if (d.type === 'role') s *= 0.75;
      if (root && d.url && d.url.indexOf(root) === 0) s *= 1.7; // prefer the product / section the visitor is on
      if (d.title && ql.indexOf(d.title.toLowerCase()) !== -1) s += 12; // exact product/page name in the question
      return { doc: d, score: s };
    }).filter(function (x) { return x.score > 0.4; });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, k || 3);
  }

  function answer(question, kb, page) {
    var q = String(question || '').trim();
    if (!q) return { reply: 'Ask me anything about EZYO — AI solutions, industries, products, staffing or EdTech.', sources: [] };
    if (/^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/i.test(q))
      return { reply: 'Hello! I am the EZYO AI assistant. I can recommend the right AI product for your business, explain pricing, or help you book a free AI audit. What does your business do?', sources: [],
        suggestions: ['Which AI product suits a clinic?', 'How does pricing work?', 'Do you offer staffing?'] };
    if (/(contact|reach|email|call you|talk to|demo|audit|book)/i.test(q) && !/(appointment system|receptionist)/i.test(q))
      return { reply: 'You can book a free 30-minute AI audit on our Contact page, or email info@ezyglob.com. Tell us where your team loses the most time and we will show you which AI employee to hire first.', sources: [{ title: 'Contact EZYO', url: '/contact' }] };

    var hits = search(q, kb, 3, page);
    if (!hits.length)
      return { reply: 'I could not find that on our site. Try asking about a product (like the WhatsApp AI Employee), an industry (like healthcare or retail), staffing, EdTech or pricing — or book a free AI audit and our team will answer directly.', sources: [{ title: 'Book a free AI audit', url: '/contact' }] };

    var top = hits[0].doc;
    var reply = top.answer || top.text;
    if (reply.length > 420) reply = reply.slice(0, 420).replace(/\s+\S*$/, '') + '…';
    var sources = hits.filter(function (h) { return h.doc.url; }).map(function (h) { return { title: h.doc.title, url: h.doc.url }; });
    var seen = {}; sources = sources.filter(function (s) { if (seen[s.url]) return false; seen[s.url] = 1; return true; });
    return { reply: reply, sources: sources };
  }

  /* -------- AI Solution Finder -------- */
  var CHALLENGES = {
    calls:      { label: 'Missed calls & bookings',        products: ['ai-receptionist', 'ai-appointment-system'], rate: 0.6 },
    queries:    { label: 'Repetitive customer questions',  products: ['whatsapp-ai-employee', 'ai-customer-support'], rate: 0.55 },
    leads:      { label: 'Slow lead follow-up',            products: ['ai-sales-agent'], rate: 0.5 },
    invoices:   { label: 'Invoices, expenses & bookkeeping', products: ['ai-accountant-assistant'], rate: 0.5 },
    reports:    { label: 'Manual reporting',               products: ['ai-reporting-assistant'], rate: 0.65 },
    marketing:  { label: 'Content & marketing',            products: ['ai-marketing-manager'], rate: 0.45 },
    hiring:     { label: 'Hiring & CV screening',          products: ['ai-ezy-talent', 'ai-hr-assistant'], rate: 0.5 },
    payroll:    { label: 'Payroll, attendance & HR compliance', products: ['ai-ezy-talent'], rate: 0.6 },
    erp:        { label: 'Spreadsheets & disconnected systems', products: ['ai-ezy-erp', 'ai-reporting-assistant'], rate: 0.5 },
    inventory:  { label: 'Stock-outs & inventory',         products: ['ai-inventory-manager'], rate: 0.4 }
  };

  function recommend(input, data) {
    input = input || {};
    var chosen = (input.challenges || []).filter(function (c) { return CHALLENGES[c]; });
    var industry = (data.industries || []).filter(function (i) { return i.slug === input.industry; })[0];
    if (!chosen.length && industry) chosen = ['queries', 'reports'];
    if (!chosen.length) chosen = ['queries'];
    var hours = Math.max(1, Math.min(2000, Number(input.hoursPerWeek) || 20));
    var team = Math.max(1, Math.min(10000, Number(input.teamSize) || 5));
    var score = {};
    chosen.forEach(function (c, i) {
      CHALLENGES[c].products.forEach(function (p, j) { score[p] = (score[p] || 0) + 10 - i - j; });
    });
    if (industry) industry.products.forEach(function (p) { if (score[p]) score[p] += 3; });
    var list = Object.keys(score).sort(function (a, b) { return score[b] - score[a]; }).slice(0, 3);
    var byslug = {}; (data.products || []).forEach(function (p) { byslug[p.slug] = p; });
    var avgRate = chosen.reduce(function (s, c) { return s + CHALLENGES[c].rate; }, 0) / chosen.length;
    // Conservative: assume only 70% of the stated hours are automatable, then apply the per-task automation rate.
    var saved = Math.round(hours * 0.7 * avgRate * 4.3);
    return {
      industry: industry ? { name: industry.name, slug: industry.slug } : null,
      challenges: chosen.map(function (c) { return CHALLENGES[c].label; }),
      products: list.map(function (s) { var p = byslug[s] || { name: s }; return { slug: s, name: p.name, does: p.does, url: '/products/' + s }; }),
      estimate: { hoursSavedPerMonth: saved, fteEquivalent: +(saved / 160).toFixed(1), teamSize: team,
        assumptions: 'Assumes ~70% of the stated weekly hours are automatable and applies a typical automation rate of ' + Math.round(avgRate * 100) + '% for the selected tasks. We confirm with your real baseline before go-live.' },
      plan: [
        'Days 1–30: Launch ' + (list[0] ? (byslug[list[0]] || {}).name : 'your first AI agent') + ' on one workflow and record a baseline.',
        'Days 31–60: Add ' + (list[1] ? (byslug[list[1]] || {}).name : 'reminders and reporting') + ' and connect your existing systems.',
        'Days 61–90: Scale across teams' + (list[2] ? ' and add ' + (byslug[list[2]] || {}).name : '') + '; review KPIs monthly.'
      ],
      reportUrl: industry ? '/ai-reports/' + industry.slug : '/ai-reports'
    };
  }

  return { tokens: tokens, search: search, answer: answer, recommend: recommend, CHALLENGES: CHALLENGES };
});
