# EZYO — Everything Made EZY

Full-stack website and web app for **www.ezyglob.com**.

| Layer | Technology |
|---|---|
| Backend | Node.js 22 + Express (REST API, security headers, rate limiting, gzip) |
| Rendering | Server-side rendered EJS templates — every page is complete HTML for search engines |
| Database | SQLite via Node's built-in `node:sqlite` (leads + AI chat logs), no native build step |
| AI | EZYO AI Assistant (Claude API when `ANTHROPIC_API_KEY` is set, built-in retrieval engine otherwise) and AI Solution Finder |
| Front end | Responsive CSS (desktop mega menus, mobile drawer), vanilla JS, installable PWA manifest |

## Run it

```bash
npm install
cp .env.example .env      # optional: add ANTHROPIC_API_KEY and ADMIN_TOKEN
npm run dev               # development, http://localhost:3000 (auto-restart)
npm run build             # production check: content, all 48 pages, SEO, APIs + static copy in dist/
npm start                 # production server (Windows, macOS and Linux)
```

Node 22 LTS is recommended (SQLite storage needs 22.5+; Node 18–22.4 stores leads in `data/leads.json`).
`npm start` runs in production mode by default; the www/https redirect only applies on the ezyglob.com domain, so it also works on localhost.


## Pages (73 URLs, all in `/sitemap.xml`)

- `/` home: hero, AI solutions, industries, products, Why EZYO, partners, staffing & EdTech, AI reports, AI Solution Finder, FAQ
- `/ai-solutions` + 10 solution pages · `/industries` + 9 industry pages · `/products` + 12 product pages, incl. AI EZY Talent (11 module pages) and AI EZY ERP (12 module pages) — 73 URLs in total
- `/ai-reports` + 9 granular industry reports (stack, KPIs, 90-day rollout, guardrails)
- `/why-ezyo` · `/staffing-solutions` · `/edtech` · `/contact` · `/privacy`

**Edit content in one place:** `src/data/content.js` drives every page, menu, sitemap entry, structured data and the AI assistant's knowledge.

## API

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/ai/chat` | `{ message, history[] }` → `{ reply, sources[], mode }` |
| POST | `/api/ai/recommend` | `{ industry, challenges[], teamSize, hoursPerWeek }` → products, hours saved, 90-day plan |
| POST | `/api/leads` | Contact / audit form → stored in SQLite |
| GET | `/api/admin/leads` | Lead export, header `x-admin-token: $ADMIN_TOKEN` |
| GET | `/api/content`, `/api/kb`, `/api/health` | Content for mobile apps / integrations |

## SEO built in

Per page: unique `<title>` and meta description, canonical URL, `hreflang en-IN`, robots directives, Open Graph + Twitter cards with a 1200×630 image, breadcrumbs.
Structured data (JSON-LD): Organization, WebSite, WebPage, BreadcrumbList, Service, Offer, ItemList, FAQPage, TechArticle (reports), EducationalOrganization, ContactPage.
Site-wide: dynamic `sitemap.xml`, `robots.txt`, clean URLs, 301 redirects (`ezyglob.com` → `www`, http → https, trailing slashes), one H1 per page, semantic HTML, alt text, gzip and caching, fast server-rendered pages.

After launch: verify the domain in Google Search Console and Bing Webmaster Tools and submit `https://www.ezyglob.com/sitemap.xml`.

## Deploy

- **VPS (recommended):** Node 22 + `pm2 start ecosystem.config.js` + `deploy/nginx-ezyglob.conf` + Let's Encrypt (certbot).
- **Docker:** `docker build -t ezyo . && docker run -d -p 3000:3000 -v ezyo-data:/app/data --env-file .env ezyo`
- **Render / Railway:** start command `npm start`, add a persistent disk mounted at `DATA_DIR`.
- Point DNS: `A` record for `ezyglob.com` and `www` to the server IP.

### Static hosting (no Node.js)

`npm run export:site` builds `dist/static-site` — upload its contents (including `.htaccess`) to `public_html`.
Same pages, URLs and SEO; the AI assistant and AI Solution Finder run in the browser, and forms open the visitor's email app.
Leads storage and Claude-powered answers need the Node.js deployment above.
`npm run export` builds `dist/preview` with relative links for local previews.

## Before launch
- Add a phone number in `src/data/content.js` (`site.phone`). Social links live in `site.social`.
- Have the privacy policy reviewed.
- Optional: connect email notifications for new leads (e.g. nodemailer in `src/routes/api.js`).
