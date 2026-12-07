'use strict';
// Lead storage on Node's built-in SQLite (Node 22.5+). No native modules to compile.
const path = require('path');
const fs = require('fs');
let DatabaseSync;
try { ({ DatabaseSync } = require('node:sqlite')); } catch { DatabaseSync = null; }

const dir = process.env.DATA_DIR || path.join(__dirname, '..', '..', 'data');
fs.mkdirSync(dir, { recursive: true });

let db = null;
if (DatabaseSync) {
  db = new DatabaseSync(path.join(dir, 'ezyo.db'));
  db.exec(`CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    name TEXT NOT NULL, email TEXT NOT NULL, company TEXT, phone TEXT,
    interest TEXT, message TEXT, source TEXT, finder_json TEXT)`);
  db.exec(`CREATE TABLE IF NOT EXISTS chats (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    question TEXT, mode TEXT)`);
}
const jsonFile = path.join(dir, 'leads.json');

function addLead(l) {
  if (db) {
    const r = db.prepare('INSERT INTO leads (name,email,company,phone,interest,message,source,finder_json) VALUES (?,?,?,?,?,?,?,?)')
      .run(l.name, l.email, l.company || '', l.phone || '', l.interest || '', l.message || '', l.source || '', l.finder ? JSON.stringify(l.finder) : null);
    return Number(r.lastInsertRowid);
  }
  const all = fs.existsSync(jsonFile) ? JSON.parse(fs.readFileSync(jsonFile, 'utf8')) : [];
  const id = all.length + 1; all.push({ id, created_at: new Date().toISOString(), ...l });
  fs.writeFileSync(jsonFile, JSON.stringify(all, null, 2)); return id;
}
function listLeads() {
  if (db) return db.prepare('SELECT * FROM leads ORDER BY id DESC LIMIT 500').all();
  return fs.existsSync(jsonFile) ? JSON.parse(fs.readFileSync(jsonFile, 'utf8')).reverse() : [];
}
function logChat(question, mode) { if (db) db.prepare('INSERT INTO chats (question, mode) VALUES (?,?)').run(String(question).slice(0, 500), mode); }

module.exports = { addLead, listLeads, logChat };
