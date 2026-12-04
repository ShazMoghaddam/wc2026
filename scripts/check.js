#!/usr/bin/env node
/**
 * check.js
 * CI check for the single-file app. No install needed.
 *   1. The inline <script> in index.html parses
 *   2. The real Round of 32 lists 32 different teams (the June bug listed
 *      some teams twice)
 *   3. Every result points at a valid winner, and the bracket produces
 *      Spain as champions and England as third
 *   4. Files the page and README point at exist
 *
 * Usage: node scripts/check.js
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let failed = 0;
const ok = (msg) => console.log(`  ok    ${msg}`);
const fail = (msg) => { failed++; console.error(`  FAIL  ${msg}`); };

console.log('Script syntax');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (!scripts.length) fail('no inline <script> found');
scripts.forEach((code, i) => {
  const tmp = path.join(os.tmpdir(), `wc2026-inline-${i}.js`);
  fs.writeFileSync(tmp, code);
  try { execFileSync(process.execPath, ['--check', tmp], { stdio: 'pipe' }); ok(`<script> block ${i + 1} parses`); }
  catch (e) { fail(`<script> block ${i + 1}\n${e.stderr}`); }
});

console.log('Bracket data');
// Pull the data section out of the page and run it on its own
const src = scripts[0] || '';
const start = src.indexOf('const FLAG=');
const end = src.indexOf('/* ── SHAZ');
if (start < 0 || end < 0) {
  fail('could not find the bracket data block');
} else {
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(src.slice(start, end) + ';this.out={L32,R32,RES,actualStages};', ctx);
  const { L32, R32, RES, actualStages } = ctx.out;
  const names = [...L32, ...R32].flat().map(t => t.n);
  const dupes = names.filter((n, i) => names.indexOf(n) !== i);
  names.length === 32 && !dupes.length ? ok('32 different teams in the Round of 32') : fail(`duplicates: ${dupes.join(', ') || 'count ' + names.length}`);
  const noFlag = [...L32, ...R32].flat().filter(t => t.f === '🏳️').map(t => t.n);
  noFlag.length ? fail(`missing flags: ${noFlag.join(', ')}`) : ok('every team has a flag');
  let bad = 0;
  ['L', 'R'].forEach(s => [8, 4, 2, 1].forEach((n, r) => {
    if (RES[s][r].length !== n) { bad++; return; }
    RES[s][r].forEach(([a, b, w, note]) => {
      if (![0, 1].includes(w)) bad++;
      else if (a !== b && (w === 0) !== (a > b)) bad++;          // winner must match the score
      else if (a === b && !note) bad++;                             // a draw needs a pens note
    });
  }));
  bad ? fail(`${bad} result(s) inconsistent`) : ok('every result has a valid, consistent winner');
  const a = actualStages();
  a.champ === 'Spain' && a.runnerUp === 'Argentina' && a.third === 'England'
    ? ok('champion Spain, runners-up Argentina, third England')
    : fail(`unexpected podium: ${a.champ}, ${a.runnerUp}, ${a.third}`);
}

console.log('Linked files');
['preview.png', 'assets/banner.jpg', 'assets/social-preview.png', 'assets/bracket.jpg',
 'assets/results.jpg', 'assets/mobile.jpg', 'assets/quiz.jpg', 'assets/shaz-prediction-2026-06-09.png']
  .forEach(f => fs.existsSync(path.join(root, f)) ? ok(f) : fail(`missing ${f}`));

if (failed) { console.error(`\n${failed} check(s) failed`); process.exit(1); }
console.log('\nAll checks passed');
