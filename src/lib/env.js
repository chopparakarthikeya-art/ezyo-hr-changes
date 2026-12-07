'use strict';
// Tiny .env loader (no dependency). Real environment variables take precedence.
const fs = require('fs'); const path = require('path');
const f = path.join(__dirname, '..', '..', '.env');
if (fs.existsSync(f)) for (const line of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/); if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
}
