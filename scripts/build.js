'use strict';
// npm run build — production build check for EZYO.
// 1) checks the Node version  2) validates content links  3) renders and tests every page and API
// 4) writes a static copy of the site to dist/ (optional static hosting / CDN fallback).
// The Node server itself needs no compilation: after building, run `npm start`.
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const [maj, min] = process.versions.node.split('.').map(Number);
if (maj < 18) { console.error(`✗ Node ${process.versions.node} is too old. Install Node 22 LTS (minimum 18).`); process.exit(1); }
console.log(`✓ Node ${process.versions.node}${maj > 22 || (maj === 22 && min >= 5) ? '' : ' (leads will be stored in data/leads.json; Node 22.5+ uses SQLite)'}`);

const C = require('../src/data/content');
const prod = new Set(C.products.map(p => p.slug)), ind = new Set(C.industries.map(i => i.slug));
const errs = [];
C.industries.forEach(i => i.products.forEach(s => prod.has(s) || errs.push(`industry ${i.slug} → unknown product ${s}`)));
C.products.forEach(p => p.industries.forEach(s => ind.has(s) || errs.push(`product ${p.slug} → unknown industry ${s}`)));
C.aiSolutions.forEach(a => a.products.forEach(s => prod.has(s) || errs.push(`solution ${a.slug} → unknown product ${s}`)));
if (errs.length) { console.error('✗ Content errors:\n  ' + errs.join('\n  ')); process.exit(1); }
console.log('✓ Content links valid');

const run = f => execFileSync(process.execPath, ['--no-warnings', path.join(__dirname, f)], { stdio: 'inherit', env: { ...process.env, NODE_ENV: 'development' } });
try { run('smoke-test.js'); run('export-static.js'); } catch { console.error('✗ Build failed'); process.exit(1); }

const dist = path.join(__dirname, '..', 'dist');
fs.writeFileSync(path.join(dist, 'BUILD_INFO.txt'), `EZYO build ${new Date().toISOString()}\nNode ${process.versions.node}\nRun the live site with: npm start\n`);
console.log('\n✓ Build complete. Start the production server with:  npm start');
