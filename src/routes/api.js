'use strict';
const express = require('express');
const rateLimit = require('express-rate-limit');
const C = require('../data/content');
const AI = require('../../public/js/ai-engine');
const { buildKB, kbAsContext } = require('../lib/kb');
const db = require('../lib/db');

const router = express.Router();
const KB = buildKB();
const CONTEXT = kbAsContext();
const limiter = rateLimit({ windowMs: 60 * 1000, limit: 30, standardHeaders: 'draft-7', legacyHeaders: false });
router.use(express.json({ limit: '20kb' }));

const clean = (v, n = 500) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const isEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

// Public content for apps / headless use
router.get('/content', (req, res) => res.json({ site: C.site, aiSolutions: C.aiSolutions, industries: C.industries, products: C.products }));
router.get('/kb', (req, res) => res.json(KB.map(({ _t, ...d }) => d)));
router.get('/health', (req, res) => res.json({ ok: true, ai: process.env.ANTHROPIC_API_KEY ? 'llm' : 'retrieval' }));

// AI assistant: Claude (if ANTHROPIC_API_KEY is set) grounded in site content, else built-in retrieval engine.
async function askLLM(question, history, page) {
  const sys = `You are the EZYO AI assistant on www.ezyglob.com. EZYO's tagline is "Everything Made EZY".
Answer only using the EZYO information below. Be concise (under 120 words), friendly and practical. Recommend specific EZYO products or pages with their URL paths.
If the answer is not in the information, say so and suggest booking a free AI audit at /contact. Never invent prices, clients or statistics.
Healthcare: never give medical advice; clinical decisions stay with qualified professionals.

${CONTEXT}`;
  const msgs = [...history.slice(-6), { role: 'user', content: (page ? `[Visitor is on page ${page}]\n` : '') + question }];
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5', max_tokens: 400, system: sys, messages: msgs }),
    signal: AbortSignal.timeout(20000)
  });
  if (!r.ok) throw new Error('LLM ' + r.status);
  const j = await r.json();
  return j.content.filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
}

router.post('/ai/chat', limiter, async (req, res) => {
  const q = clean(req.body?.message, 600);
  if (!q) return res.status(400).json({ error: 'Message is required.' });
  const history = (Array.isArray(req.body?.history) ? req.body.history : [])
    .filter(m => m && (m.role === 'user' || m.role === 'assistant')).map(m => ({ role: m.role, content: clean(m.content, 800) })).filter(m => m.content);
  const page = clean(req.body?.page, 200);
  const local = AI.answer(q, KB, page);
  let mode = 'retrieval';
  if (process.env.ANTHROPIC_API_KEY) {
    try { local.reply = await askLLM(q, history, page); mode = 'llm'; } catch (e) { console.warn('[ai] LLM fallback:', e.message); }
  }
  try { db.logChat(q, mode); } catch {}
  res.json({ ...local, mode });
});

router.post('/ai/recommend', limiter, (req, res) => {
  const b = req.body || {};
  const out = AI.recommend({ industry: clean(b.industry, 60), challenges: (Array.isArray(b.challenges) ? b.challenges : []).map(x => clean(x, 30)).slice(0, 8), teamSize: b.teamSize, hoursPerWeek: b.hoursPerWeek }, C);
  res.json(out);
});

router.post('/leads', limiter, (req, res) => {
  const b = req.body || {};
  if (clean(b.website)) return res.json({ ok: true }); // honeypot
  const lead = { name: clean(b.name, 120), email: clean(b.email, 160).toLowerCase(), company: clean(b.company, 160), phone: clean(b.phone, 40),
    interest: clean(b.interest, 80), message: clean(b.message, 3000), source: clean(b.source, 120), finder: b.finder && typeof b.finder === 'object' ? b.finder : null };
  if (!lead.name || !isEmail(lead.email)) return res.status(400).json({ ok: false, error: 'Please enter your name and a valid email.' });
  const id = db.addLead(lead);
  console.log(`[lead] #${id} ${lead.email} — ${lead.interest}`);
  res.status(201).json({ ok: true, id });
});

// Minimal admin export: GET /api/admin/leads with header  x-admin-token: <ADMIN_TOKEN>
router.get('/admin/leads', (req, res) => {
  if (!process.env.ADMIN_TOKEN || req.get('x-admin-token') !== process.env.ADMIN_TOKEN) return res.status(401).json({ error: 'Unauthorized' });
  res.json(db.listLeads());
});

module.exports = router;
