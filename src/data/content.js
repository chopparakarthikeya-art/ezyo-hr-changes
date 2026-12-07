// EZYO site content — single source of truth for pages, SEO, sitemap and the AI assistant.
'use strict';

const site = {
  name: 'EZYO',
  legalName: 'EZYO',
  tagline: 'Everything Made EZY',
  domain: 'https://www.ezyglob.com',
  email: 'info@ezyglob.com',
  phone: '',                       // add your phone number, e.g. '+91 90000 00000'
  partner: 'ONAS Global Services',
  description:
    'EZYO builds complete AI solutions — AI agents, voice agents, WhatsApp AI employees and automation — for healthcare, education, agriculture, retail, finance and manufacturing, plus IT staffing and EdTech. Everything Made EZY.',
  keywords: [
    'AI solutions company', 'AI automation agency', 'AI agents for business', 'AI voice calling',
    'WhatsApp AI chatbot', 'AI receptionist', 'AI SaaS', 'generative AI services', 'AI consulting India',
    'IT staffing services', 'EdTech AI tutor', 'AI training India', 'EZYO', 'ezyglob'
  ],
  social: {
    linkedin: 'https://www.linkedin.com/company/ezyo-global-services',
    youtube: 'https://www.youtube.com/@ONASGlobalServicess',
    instagram: 'https://www.instagram.com/ezyoglobal/'
  },
  outcomes: [
    { title: 'Saves time', text: 'Agents handle enquiries, bookings and follow-ups around the clock.' },
    { title: 'Reduces cost', text: 'Repetitive admin, data entry and reporting move off your payroll.' },
    { title: 'Increases sales', text: 'Every lead gets an instant reply and a persistent follow-up.' },
    { title: 'Replaces manual work', text: 'Invoices, reports and stock checks run themselves.' }
  ],
  focusAreas: [
    'AI agents that operate businesses automatically',
    'AI automation services for small & medium businesses',
    'AI-powered healthcare & education solutions',
    'AI robotics & smart manufacturing',
    'AI platforms for agriculture, finance & commerce'
  ],
  partners: ['SAP', 'Oracle', 'Salesforce', 'Microsoft Dynamics', 'Workday', 'ServiceNow', 'Microsoft Azure', 'AWS', 'Databricks', 'Tableau', 'WhatsApp Business API', 'Anthropic Claude']
};

/* ---------------- AI SOLUTIONS ---------------- */
const aiSolutions = [
  {
    slug: 'ai-agents', name: 'AI Agents & Agentic Automation', icon: 'agent',
    summary: 'Autonomous agents that run multi-step business workflows — enquiries, sales, invoices, follow-ups and reporting — end to end.',
    capabilities: ['Multi-step task planning and execution', 'Tool use across CRM, ERP, email and WhatsApp', 'Human approval checkpoints for sensitive actions', 'Audit logs of every action'],
    tech: ['LLM orchestration', 'Function calling', 'Workflow engines', 'Vector search'],
    useCases: ['Lead qualification to booking', 'Invoice receipt to ledger posting', 'Ticket triage to resolution'],
    products: ['ai-sales-agent', 'ai-accountant-assistant', 'ai-customer-support', 'ai-ezy-erp']
  },
  {
    slug: 'conversational-ai', name: 'Conversational AI (WhatsApp & Web)', icon: 'chat',
    summary: 'AI employees on WhatsApp, website chat and apps that answer, sell and support 24/7 in English and regional languages.',
    capabilities: ['Natural conversations grounded in your data', 'Catalogue, payment and order-status flows', 'Seamless hand-off to human agents', 'Multilingual: English, Hindi, Telugu, Tamil and more'],
    tech: ['WhatsApp Business API', 'Retrieval-augmented generation', 'Intent routing', 'CRM sync'],
    useCases: ['24/7 customer service', 'Order tracking', 'Appointment reminders'],
    products: ['whatsapp-ai-employee', 'ai-customer-support']
  },
  {
    slug: 'voice-ai', name: 'Voice AI & AI Calling', icon: 'phone',
    summary: 'Human-sounding voice agents that answer calls, speak local languages, book appointments and call back leads.',
    capabilities: ['Inbound call answering and routing', 'Outbound lead callbacks and reminders', 'Live calendar booking', 'Call summaries pushed to CRM'],
    tech: ['Speech-to-text', 'Text-to-speech', 'Telephony / SIP', 'LLM dialogue'],
    useCases: ['Clinic reception', 'Real estate lead callbacks', 'Restaurant reservations'],
    products: ['ai-receptionist', 'ai-appointment-system']
  },
  {
    slug: 'generative-ai', name: 'Generative AI Content & Marketing', icon: 'spark',
    summary: 'On-brand content, campaigns, product listings and creatives generated at scale — with you in control of the voice.',
    capabilities: ['Social posts, ads and emails', 'Product titles and descriptions in bulk', 'Campaign planning and weekly performance notes', 'Brand-voice guardrails'],
    tech: ['Large language models', 'Image generation', 'Prompt libraries', 'Analytics connectors'],
    useCases: ['E-commerce catalogue listing', 'Lead-nurture campaigns', 'Course content for EdTech'],
    products: ['ai-marketing-manager']
  },
  {
    slug: 'document-ai', name: 'Document AI & Intelligent OCR', icon: 'doc',
    summary: 'Read invoices, receipts, contracts, CVs and medical paperwork — extract fields, validate and post them automatically.',
    capabilities: ['Invoice and receipt extraction', 'Contract clause analysis', 'CV parsing and scoring', 'Validation against business rules'],
    tech: ['Vision-language models', 'OCR', 'Schema extraction', 'ERP integration'],
    useCases: ['Accounts payable automation', 'Legal document review', 'HR screening'],
    products: ['ai-accountant-assistant', 'ai-hr-assistant', 'ai-ezy-talent']
  },
  {
    slug: 'predictive-analytics', name: 'Predictive Analytics & AI Reporting', icon: 'chart',
    summary: 'Forecast demand, spot risks early and get a plain-language daily brief of what changed in your business and why.',
    capabilities: ['Demand and stock forecasting', 'Churn and risk scoring', 'Automated daily and weekly reports', 'Ask-your-data natural-language queries'],
    tech: ['Time-series ML', 'BI (Tableau, Power BI)', 'Databricks', 'LLM summarisation'],
    useCases: ['Inventory planning', 'Sales forecasting', 'Owner dashboards'],
    products: ['ai-inventory-manager', 'ai-reporting-assistant']
  },
  {
    slug: 'computer-vision', name: 'Computer Vision & Robotics', icon: 'eye',
    summary: 'Visual inspection, crop-disease detection, production monitoring and warehouse robotics for the physical world.',
    capabilities: ['Defect detection on production lines', 'Crop disease detection from phone photos', 'Predictive maintenance from sensors', 'Warehouse pick-and-place robots'],
    tech: ['Vision models', 'Edge devices', 'IoT sensors', 'Robot integration'],
    useCases: ['Smart manufacturing', 'Precision agriculture', 'Warehouse automation'],
    products: []
  },
  {
    slug: 'ai-security', name: 'AI Cybersecurity & Fraud Detection', icon: 'shield',
    summary: 'Always-on monitoring, phishing detection, fraud alerts and vulnerability management powered by AI.',
    capabilities: ['24/7 anomaly monitoring', 'Phishing email detection', 'Transaction fraud alerts', 'Vulnerability prioritisation'],
    tech: ['Anomaly detection', 'SIEM integration', 'Threat intelligence', 'LLM triage'],
    useCases: ['Banks and fintechs', 'SME IT protection', 'E-commerce fraud'],
    products: []
  },
  {
    slug: 'ai-integration', name: 'AI for ERP, CRM & Enterprise Apps', icon: 'plug',
    summary: 'Bring AI copilots and automation into SAP, Oracle, Salesforce, Dynamics, Workday and ServiceNow — where your work already lives.',
    capabilities: ['Copilots inside ERP and CRM screens', 'Automated data entry and reconciliation', 'AI-assisted service desk', 'Secure enterprise data connectors'],
    tech: ['SAP', 'Oracle', 'Salesforce', 'Microsoft Dynamics', 'Workday', 'ServiceNow'],
    useCases: ['Finance close automation', 'Sales copilot', 'IT service management'],
    products: ['ai-ezy-erp', 'ai-reporting-assistant', 'ai-accountant-assistant']
  },
  {
    slug: 'ai-consulting', name: 'AI Strategy, Consulting & Governance', icon: 'compass',
    summary: 'A free AI audit, a prioritised roadmap, responsible-AI guardrails and change management so AI actually gets adopted.',
    capabilities: ['AI opportunity audit and ROI model', 'Data readiness assessment', 'Responsible AI and privacy policies', 'Team training and adoption'],
    tech: ['Discovery workshops', 'ROI modelling', 'DPDP-aligned data practices', 'EdTech upskilling'],
    useCases: ['First AI project selection', 'Board-level AI roadmap', 'AI policy for staff'],
    products: []
  }
];

/* ---------------- PRODUCTS ---------------- */
const products = [
  { slug: 'ai-ezy-talent', name: 'AI EZY HR', category: 'AI HRMS & Payroll', icon: 'users', platform: true,
    does: 'Runs HR, payroll and talent end to end with AI',
    description: 'An all-in-one AI HRMS: Payroll Agent for 22 countries, attendance with biometric and GPS check-in, leave, recruitment (ATS), background verification, onboarding, performance, expenses and compliance — with AI on every page.',
    features: ['Payroll Agent with one-tap approval for 22 countries', 'PF, ESI, PT, TDS, LWF and Form 16 / 130', 'Biometric, selfie + GPS attendance with geofencing', 'Recruitment (ATS) with explainable AI match scores', 'Background verification and e-sign onboarding', 'Copilot on every page with AI approval reviews'],
    industries: ['healthcare', 'manufacturing-robotics', 'finance-accounting', 'education', 'ecommerce-retail'] },
  { slug: 'ai-ezy-erp', name: 'AI EZY ERP', category: 'AI-first ERP', icon: 'plug', platform: true,
    does: 'Completes finance and operations transactions in one sentence',
    description: 'An AI-first ERP for finance and operations: procure-to-pay with 3-way match, order-to-cash, expenses, fixed assets, IFRS 16 leases, projects, budgetary control, general ledger and bank reconciliation — with a copilot that turns one sentence into a completed transaction.',
    features: ['One-sentence transactions with an AI copilot', 'Procure-to-pay with AI supplier ranking and 3-way match', 'Order-to-cash with AI cash application', 'IFRS 16 leases, fixed assets and projects', 'Budgetary control and general ledger', '32 reports that drill down to the source document'],
    industries: ['manufacturing-robotics', 'ecommerce-retail', 'finance-accounting', 'logistics-energy', 'healthcare'] },
  { slug: 'whatsapp-ai-employee', name: 'WhatsApp AI Employee', category: 'Messaging', does: 'Answers customers 24/7',
    description: 'A WhatsApp agent that handles questions, shares catalogues, takes orders and payments, and updates order status — in English and regional languages.',
    features: ['24/7 replies in seconds', 'Catalogue, cart and payment links', 'Order status and reminders', 'Human hand-off with full context'],
    industries: ['healthcare', 'ecommerce-retail', 'real-estate-hospitality', 'education'] },
  { slug: 'ai-sales-agent', name: 'AI Sales Agent', category: 'Revenue', does: 'Finds and follows up with leads',
    description: 'Captures leads from ads, website and portals, qualifies and scores them, then runs persistent multi-channel follow-ups until they book or buy.',
    features: ['Lead capture from every source', 'Qualification and scoring', 'WhatsApp, email and call follow-ups', 'CRM updates automatically'],
    industries: ['real-estate-hospitality', 'education', 'ecommerce-retail', 'finance-accounting'] },
  { slug: 'ai-receptionist', name: 'AI Receptionist', category: 'Voice', does: 'Answers calls and books appointments',
    description: 'A voice agent that picks up every call, speaks local languages, checks availability and confirms bookings — no missed calls, even after hours.',
    features: ['Answers every call instantly', 'Regional-language speech', 'Live calendar booking', 'Call summaries to your team'],
    industries: ['healthcare', 'real-estate-hospitality'] },
  { slug: 'ai-accountant-assistant', name: 'AI Accountant Assistant', category: 'Finance', does: 'Processes invoices and expenses',
    description: 'Reads invoices and bills, categorises expenses, matches bank entries and prepares postings for a qualified accountant to approve.',
    features: ['Invoice and receipt OCR', 'Expense categorisation', 'Bank reconciliation matching', 'Maker-checker approvals'],
    industries: ['finance-accounting', 'manufacturing-robotics', 'ecommerce-retail'] },
  { slug: 'ai-marketing-manager', name: 'AI Marketing Manager', category: 'Growth', does: 'Creates content and campaigns',
    description: 'Plans campaigns, writes posts, ads and emails in your brand voice, and reports weekly on what is working.',
    features: ['Content calendar', 'Posts, ads and emails', 'Brand-voice guardrails', 'Weekly performance notes'],
    industries: ['ecommerce-retail', 'education', 'real-estate-hospitality'] },
  { slug: 'ai-hr-assistant', name: 'AI HR Assistant', category: 'People', does: 'Screens applications and schedules interviews',
    description: 'Parses CVs, scores them against the role, shortlists candidates and coordinates interview slots with your panel.',
    features: ['CV parsing and scoring', 'Shortlists with reasons', 'Interview scheduling', 'Candidate status updates'],
    industries: ['healthcare', 'manufacturing-robotics', 'finance-accounting'] },
  { slug: 'ai-reporting-assistant', name: 'AI Reporting Assistant', category: 'Insight', does: 'Creates daily business reports',
    description: 'Pulls sales, operations and finance data into a plain-language daily brief for owners and managers — on WhatsApp or email.',
    features: ['Daily and weekly briefs', 'Ask-your-data questions', 'Anomaly alerts', 'Works with ERP, CRM and sheets'],
    industries: ['finance-accounting', 'manufacturing-robotics', 'ecommerce-retail', 'logistics-energy'] },
  { slug: 'ai-customer-support', name: 'AI Customer Support', category: 'Service', does: 'Resolves common customer questions',
    description: 'Resolves routine tickets instantly across chat, email and WhatsApp, and hands complex cases to your team with a summary.',
    features: ['Instant answers from your knowledge base', 'Ticket triage and tagging', 'Escalation with summaries', 'CSAT tracking'],
    industries: ['ecommerce-retail', 'cybersecurity', 'education', 'finance-accounting'] },
  { slug: 'ai-inventory-manager', name: 'AI Inventory Manager', category: 'Operations', does: 'Predicts stock requirements',
    description: 'Forecasts demand from sales history and seasonality, flags reorders before stock-outs and reduces dead stock.',
    features: ['Demand forecasting', 'Reorder alerts', 'Dead-stock detection', 'Supplier lead-time awareness'],
    industries: ['ecommerce-retail', 'manufacturing-robotics', 'agriculture', 'logistics-energy'] },
  { slug: 'ai-appointment-system', name: 'AI Appointment System', category: 'Scheduling', does: 'Books, reschedules and sends reminders',
    description: 'Online, WhatsApp and phone booking with automatic reschedules, no-show reminders and waitlist fills.',
    features: ['Multi-channel booking', 'Automated reminders', 'Reschedule and cancel flows', 'Waitlist auto-fill'],
    industries: ['healthcare', 'education', 'real-estate-hospitality'] }
];

const serviceLines = [
  { name: 'AI Agent Automation Agency', text: 'Agents for enquiries, sales, appointments, invoices, follow-ups and reporting — for hospitals, hotels, shops, real estate agents and small companies.', revenue: 'Setup fee + monthly subscription' },
  { name: 'AI Voice Calling', text: 'Voice agents that answer calls, speak local languages, book appointments and follow up with leads for clinics, property dealers, restaurants and service businesses.', revenue: 'Setup + per-minute or monthly plan' },
  { name: 'Vertical AI SaaS', text: 'Focused software that solves one problem well — automatic billing, employee management, inventory or customer support.', revenue: 'Monthly or annual subscription' }
];

/* ---------------- INDUSTRIES (+ granular AI reports) ---------------- */
const industries = [
  { slug: 'healthcare', name: 'Healthcare', icon: 'health',
    summary: 'Appointment management, patient reminders, medical documentation, clinic administration and report organisation.',
    intro: 'Front desks are overloaded with calls, no-shows waste doctor time and documentation eats into patient care. EZYO automates the administration around care so your staff can focus on patients.',
    useCases: ['AI receptionist', 'Patient reminders', 'Medical documentation', 'Report delivery'],
    customers: 'Hospitals, clinics and diagnostic centres',
    note: 'Clinical decisions always remain with qualified medical professionals.',
    products: ['ai-receptionist', 'ai-appointment-system', 'whatsapp-ai-employee', 'ai-ezy-talent'],
    report: { readiness: 4, complexity: 'Medium',
      stack: ['AI Receptionist (voice, regional languages)', 'AI Appointment System with reminders', 'WhatsApp AI Employee for reports and queries', 'Documentation assistant for clinic admin'],
      kpis: [['Missed calls', 'down'], ['No-show rate', 'down'], ['Front-desk hours on phones', 'down'], ['Report delivery time', 'down']],
      rollout: ['Audit call volumes; launch AI receptionist on one branch line.', 'Add WhatsApp reminders and report delivery; connect your HMS.', 'Expand to all branches; documentation assistant pilot.'],
      guardrails: ['AI handles administration only — clinical decisions remain with qualified medical professionals.', 'Patient data access is role-based and logged.'] } },
  { slug: 'education', name: 'Education', icon: 'edu',
    summary: 'Personalised AI tutors, exam preparation, regional-language learning and automated practice tests.',
    intro: 'Teachers cannot personalise for every student and parents want clear progress. AI tutors and auto-generated tests close that gap at scale.',
    useCases: ['AI tutor', 'Exam preparation', 'Regional-language lessons', 'Automated practice tests'],
    customers: 'Students, parents, schools and coaching centres',
    products: ['whatsapp-ai-employee', 'ai-sales-agent', 'ai-marketing-manager', 'ai-appointment-system'],
    report: { readiness: 5, complexity: 'Low–Medium',
      stack: ['Personalised AI tutor (web + WhatsApp)', 'Practice-test and question-bank generator', 'Regional-language lesson engine', 'Parent progress reports'],
      kpis: [['Practice tests completed', 'up'], ['Average test scores', 'up'], ['Teacher grading hours', 'down'], ['Student retention', 'up']],
      rollout: ['Load syllabus; launch tutor for one grade or batch.', 'Automated weekly tests; parent reports on WhatsApp.', 'Add regional languages; scale to all batches.'],
      guardrails: ['Content aligned to your syllabus and reviewed by your faculty.', 'Age-appropriate safety filters; no data sharing with third parties.'] } },
  { slug: 'agriculture', name: 'Agriculture', icon: 'agri',
    summary: 'Crop disease detection, weather alerts, irrigation recommendations, soil analysis and farm advisory in regional languages.',
    intro: 'Farmers lose yield to late disease detection and unpredictable weather. A photo and a voice note in their own language can deliver timely, practical advice.',
    useCases: ['Crop disease detection', 'Weather alerts', 'Irrigation advice', 'Soil analysis'],
    customers: 'Farmers, FPOs, agri-businesses and agricultural suppliers',
    products: ['whatsapp-ai-employee', 'ai-inventory-manager', 'ai-reporting-assistant'],
    report: { readiness: 3, complexity: 'Medium–High',
      stack: ['Crop disease detection from phone photos', 'Hyper-local weather alerts', 'Irrigation and soil recommendations', 'Voice advisory in regional languages'],
      kpis: [['Time to diagnose disease', 'down'], ['Water used per acre', 'down'], ['Active farmers advised', 'up'], ['Input sales via advisory', 'up']],
      rollout: ['Partner with one FPO; launch WhatsApp advisory bot.', 'Add photo-based disease detection for key crops.', 'Weather and irrigation alerts; expand to more villages.'],
      guardrails: ['Recommendations reviewed by agronomists for each crop and region.', 'Works on basic smartphones and low bandwidth.'] } },
  { slug: 'ecommerce-retail', name: 'E-commerce & Retail', icon: 'cart',
    summary: 'Automated product listings, customer support, order tracking, marketing, inventory and product recommendations.',
    intro: 'Sellers spend hours on listings, “where is my order” queries and stock checks. Automation lets small teams run large catalogues.',
    useCases: ['Product listings', 'Order tracking', 'Recommendations', 'Inventory forecasting'],
    customers: 'Online sellers, D2C brands, shops and marketplaces',
    products: ['ai-customer-support', 'ai-ezy-erp', 'ai-inventory-manager', 'whatsapp-ai-employee'],
    report: { readiness: 5, complexity: 'Low',
      stack: ['Product listing and description generator', 'AI Customer Support with order tracking', 'AI Inventory Manager', 'AI Marketing Manager and recommendations'],
      kpis: [['Time to list a product', 'down'], ['Tickets resolved without humans', 'up'], ['Stock-outs', 'down'], ['Repeat-order rate', 'up']],
      rollout: ['Support bot on WhatsApp and site; order-status integration.', 'Bulk listing generation; inventory forecasting.', 'Personalised recommendations and campaigns.'],
      guardrails: ['Refunds and exceptions escalate to your team.', 'Brand voice and pricing rules locked by you.'] } },
  { slug: 'finance-accounting', name: 'Finance & Accounting', icon: 'finance',
    summary: 'Invoice processing, expense tracking, bookkeeping assistance, reconciliation and financial reporting.',
    intro: 'Invoice entry, expense claims and month-end reconciliation are repetitive and error-prone. AI does the first pass and qualified people approve.',
    useCases: ['Invoice processing', 'Expense tracking', 'Reconciliation', 'Financial reporting'],
    customers: 'SMEs, CA firms, finance teams and NBFCs',
    products: ['ai-ezy-erp', 'ai-accountant-assistant', 'ai-reporting-assistant', 'ai-customer-support'],
    report: { readiness: 4, complexity: 'Medium',
      stack: ['AI Accountant Assistant (invoice OCR + coding)', 'Expense tracking from receipts', 'Bank reconciliation matching', 'AI Reporting Assistant for daily cash and P&L'],
      kpis: [['Invoice processing time', 'down'], ['Month-end close days', 'down'], ['Manual entry errors', 'down'], ['Reports delivered on time', 'up']],
      rollout: ['Invoice capture into your accounting software.', 'Expense claims and reconciliation matching.', 'Automated daily financial reporting.'],
      guardrails: ['Maker-checker approvals on every posting.', 'Full audit trail; AI assists accountants and never replaces sign-off.'] } },
  { slug: 'manufacturing-robotics', name: 'Manufacturing & Robotics', icon: 'factory',
    summary: 'Smart inspection, production monitoring, predictive maintenance and warehouse robots.',
    intro: 'Unplanned downtime and manual inspection limit output. Sensors, computer vision and robots move plants toward predictable production.',
    useCases: ['Vision inspection', 'Predictive maintenance', 'Production monitoring', 'Warehouse robots'],
    customers: 'Factories, plants, warehouses and 3PLs',
    products: ['ai-ezy-erp', 'ai-inventory-manager', 'ai-reporting-assistant', 'ai-ezy-talent'],
    report: { readiness: 3, complexity: 'High',
      stack: ['Computer-vision quality inspection', 'Predictive maintenance from machine sensors', 'Production monitoring dashboards', 'Warehouse robots and pick optimisation'],
      kpis: [['Unplanned downtime', 'down'], ['Defect escape rate', 'down'], ['Overall equipment effectiveness', 'up'], ['Pick accuracy', 'up']],
      rollout: ['Instrument one critical line; baseline downtime.', 'Vision inspection pilot at one station.', 'Predictive maintenance alerts; plan robot rollout.'],
      guardrails: ['Safety-certified robotics integration; humans keep stop authority.', 'Integrates with SAP / Oracle ERP for work orders.'] } },
  { slug: 'cybersecurity', name: 'Cybersecurity', icon: 'shield',
    summary: 'Automated security monitoring, phishing detection, fraud alerts and vulnerability management.',
    intro: 'AI-driven phishing and fraud are rising faster than small security teams can respond. Automated monitoring triages threats around the clock.',
    useCases: ['24/7 monitoring', 'Phishing detection', 'Fraud alerts', 'Vulnerability management'],
    customers: 'Banks, fintechs, SMEs and IT teams',
    products: ['ai-customer-support', 'ai-reporting-assistant'],
    report: { readiness: 4, complexity: 'Medium–High',
      stack: ['24/7 automated security monitoring', 'Phishing email detection', 'Transaction fraud alerts', 'Vulnerability scanning and prioritisation'],
      kpis: [['Mean time to detect', 'down'], ['Mean time to respond', 'down'], ['Phishing click-through', 'down'], ['Open critical vulnerabilities', 'down']],
      rollout: ['Asset inventory; vulnerability baseline.', 'Email phishing protection and staff simulations.', '24/7 monitoring with fraud alerting live.'],
      guardrails: ['Defensive monitoring only, within authorised scope agreed in writing.', 'Analyst review before any blocking action on production systems.'] } },
  { slug: 'real-estate-hospitality', name: 'Real Estate & Hospitality', icon: 'home',
    summary: 'Lead generation, site-visit booking, property management, guest enquiries and reservation follow-ups.',
    intro: 'Leads go cold within hours and guests expect instant answers. Voice and WhatsApp agents respond in seconds, any time of day.',
    useCases: ['Lead capture', 'Voice callbacks', 'Bookings', 'Property management'],
    customers: 'Property dealers, builders, hotels and restaurants',
    products: ['ai-sales-agent', 'ai-receptionist', 'whatsapp-ai-employee', 'ai-appointment-system'],
    report: { readiness: 5, complexity: 'Low',
      stack: ['AI Voice Calling for lead callbacks', 'AI Sales Agent with site-visit booking', 'WhatsApp AI Employee for guest and buyer queries', 'Property and reservation workflows'],
      kpis: [['Lead response time', 'down'], ['Site visits / bookings', 'up'], ['Lead-to-sale conversion', 'up'], ['After-hours calls handled', 'up']],
      rollout: ['Connect lead sources; instant WhatsApp replies.', 'Voice callbacks and visit/booking scheduling.', 'Nurture sequences and owner dashboards.'],
      guardrails: ['Consent-based calling that respects DND preferences.', 'Pricing and commitments confirmed by your sales team.'] } },
  { slug: 'logistics-energy', name: 'Logistics & Energy', icon: 'truck',
    summary: 'Fleet and delivery route optimisation, plus renewable energy and smart electricity management.',
    intro: 'Fuel, idle time and failed deliveries erode margins, while energy costs rise. AI optimises routes, loads and consumption continuously.',
    useCases: ['Route optimisation', 'Fleet tracking', 'Smart metering', 'Load forecasting'],
    customers: 'Fleets, couriers, utilities and solar operators',
    products: ['ai-ezy-erp', 'ai-reporting-assistant', 'ai-inventory-manager', 'ai-customer-support'],
    report: { readiness: 3, complexity: 'Medium–High',
      stack: ['Route and load optimisation', 'Live fleet tracking with ETA prediction', 'Smart-meter analytics', 'Energy demand forecasting'],
      kpis: [['Fuel cost per delivery', 'down'], ['On-time delivery rate', 'up'], ['Energy cost per unit output', 'down'], ['Forecast accuracy', 'up']],
      rollout: ['Connect GPS/telematics and meter data; baseline.', 'Route optimisation for one hub or region.', 'Demand forecasting and automated customer ETAs.'],
      guardrails: ['Driver privacy respected; tracking limited to duty hours.', 'Grid-control actions require operator approval.'] } }
];

const watching = ['AI recruitment & employee management', 'AI legal document & contract analysis', 'Banking, Insurance & Capital Markets', 'Life Sciences & Public Services'];

/* ---------------- WHY EZYO ---------------- */
const why = [
  { trio: ['Price', 'Convenience', 'Customer Service'], points: [
    ['Price', 'Transparent setup-plus-subscription pricing sized for SMB budgets, with enterprise options as you scale.'],
    ['Convenience', 'One partner for AI products, integration, staffing and training — no juggling vendors.'],
    ['Customer service', '24/7 monitoring and support with a named success manager.'] ] },
  { trio: ['The Culture', 'Trust', 'Reputation'], points: [
    ['Culture', 'Engineers and consultants who own outcomes, not just tickets.'],
    ['Trust', 'Your data stays yours — access controls, audit logs and human-in-the-loop for sensitive actions.'],
    ['Reputation', 'A track record of long-term client relationships built on delivery, not promises.'] ] },
  { trio: ['Consistency', 'The Way', 'The Why'], points: [
    ['Consistency', 'Repeatable delivery playbooks make every rollout predictable.'],
    ['The way', 'Pilot fast, measure, then scale — AI-accelerated deployment with clear checkpoints.'],
    ['The why', 'Every project is tied to a measurable outcome: time saved, cost cut, revenue gained.'] ] }
];

const process = [
  ['Discover', 'A free AI audit maps your repetitive work and what it costs.'],
  ['Pilot', 'One AI agent live in 2–4 weeks on a real workflow.'],
  ['Measure', 'KPIs tracked against your pre-AI baseline.'],
  ['Scale', 'Roll out across teams, channels and branches.']
];

/* ---------------- STAFFING & EDTECH ---------------- */
const staffing = {
  intro: 'From a single specialist to a full offshore delivery team, we source, screen and deploy IT talent fast — our AI EZY Talent platform shortlists, and human experts assess.',
  models: [
    ['Contract staffing', 'Skilled consultants for projects of any length.'],
    ['Contract-to-hire', 'Evaluate on the job before you commit.'],
    ['Permanent hiring', 'End-to-end search for key roles.'],
    ['Dedicated offshore teams', 'Managed pods delivering from India.']
  ],
  skills: ['AI / ML & GenAI', 'AI agent developers', 'SAP', 'Oracle', 'Salesforce', 'Workday', 'ServiceNow', 'Microsoft Dynamics', 'Cloud & DevOps', 'Data engineering', 'Cybersecurity', 'Full-stack'],
  steps: [['Brief', 'Share the role, skills and timeline.'], ['AI shortlist', 'AI EZY Talent screens and ranks profiles.'], ['Expert interview', 'Technical leads assess the shortlist.'], ['Deploy', 'Candidates onboard in days, not months.']]
};

const edtech = {
  intro: 'AI tutors, exam preparation and job-ready technology programs, in English and regional languages, for students, schools, coaching centres and corporate teams.',
  offerings: [
    ['Personalised AI tutor', 'Adapts pace and explanations to each student.'],
    ['Exam preparation', 'Auto-generated practice tests with instant feedback.'],
    ['Regional-language learning', 'Lessons in the language students think in.'],
    ['Corporate upskilling', 'AI, ERP and cloud programs for your teams.']
  ],
  programs: ['Building AI agents', 'Generative AI', 'Prompt engineering', 'Data analytics', 'SAP', 'Oracle', 'Salesforce', 'Cloud'],
  audiences: ['Students & parents', 'Schools', 'Coaching centres', 'Corporate L&D']
};

/* ---------------- FAQ ---------------- */
const faqs = [
  ['What does EZYO do?', 'EZYO builds complete AI solutions — AI agents, voice agents, WhatsApp AI employees and workflow automation — that save time, reduce costs, increase sales and replace repetitive manual work. We also provide IT staffing and EdTech programs.'],
  ['How is EZYO pricing structured?', 'Most AI products are a one-time setup fee plus a monthly subscription, so you pay for a working system and ongoing improvement rather than a one-off project.'],
  ['Do your AI agents support Indian regional languages?', 'Yes. Voice agents, WhatsApp agents and our agriculture and education platforms work in regional languages alongside English.'],
  ['Does AI make clinical decisions in your healthcare solutions?', 'No. Our healthcare automation covers appointments, reminders, documentation and administration. Clinical decisions always remain with qualified medical professionals.'],
  ['How long does it take to go live?', 'A focused pilot such as an AI receptionist or WhatsApp AI employee typically goes live in two to four weeks, with a full rollout planned over about 90 days.'],
  ['Is my business data safe with EZYO?', 'Yes. We use role-based access, audit logs and human approval for sensitive actions, and your data is never used to train public models.']
];

module.exports = { site, aiSolutions, products, serviceLines, industries, watching, why, process, staffing, edtech, faqs };
