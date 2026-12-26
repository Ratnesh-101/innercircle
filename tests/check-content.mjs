// Dependency-free checks on the story content and translations.
import assert from 'node:assert/strict';
import { HELP, TACTICS, PEOPLE, DAY1, DAY2A, DAY2B, ENDING, VERIFY, CHECK_SETS, CON_ROUNDS, LEVERS, ASHA, SOURCES, TOOLS, STAGES } from '../js/data.js';
import { UI } from '../js/i18n.js';

let n = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); n++; };
const bilingual = (o, where) => ok(o && typeof o.en === 'string' && typeof o.hi === 'string' && o.en && o.hi, `missing en/hi at ${where}`);

for (const [k, v] of Object.entries(TACTICS)) { bilingual(v, `tactic ${k}`); bilingual(v.flag, `tactic ${k}.flag`); bilingual(v.counter, `tactic ${k}.counter`); }
const story = [...DAY1, ...DAY2A, ...DAY2B, ...ENDING];
story.forEach((e, i) => {
  bilingual(e.text, `story #${i}`);
  ok(e.from === 'system' || PEOPLE[e.from], `unknown sender ${e.from}`);
  (e.tactics || []).forEach(t => ok(TACTICS[t], `unknown tactic ${t}`));
  if (e.op?.stage) ok(STAGES.includes(e.op.stage), `unknown stage ${e.op.stage}`);
  ok(/^\d\d:\d\d$/.test(e.time), `bad time at #${i}`);
});
ok(story.length >= 15 && story.length <= 30, 'story length within the scoped range');
for (const [k, v] of Object.entries(VERIFY)) {
  bilingual(v.title, `verify ${k}`); bilingual(v.lesson, `verify ${k}.lesson`); bilingual(v.link.label, `verify ${k}.link`);
  ok(v.link.href.startsWith('https://'), `verify ${k} link`);
  v.rows.forEach((r, i) => { bilingual(r[0], `verify ${k} row ${i} label`); ok(['ok', 'bad'].includes(r[2]), `verify ${k} row ${i} status`); if (typeof r[1] !== 'string') bilingual(r[1], `verify ${k} row ${i} value`); if (r[3]) bilingual(r[3], `verify ${k} row ${i} note`); });
}
for (const [name, set] of Object.entries(CHECK_SETS)) {
  ok(set.cards.some(c => c.scam) && set.cards.some(c => !c.scam), `set ${name} mixes scam and genuine`);
  set.cards.forEach((c, i) => { bilingual(c.text, `set ${name} card ${i}`); bilingual(c.why, `set ${name} why ${i}`); });
  set.tactics.forEach(q => { bilingual(q.text, `set ${name} tactic q`); ok(TACTICS[q.answer], `set ${name} answer`); });
}
ok(CHECK_SETS.A.cards.length === CHECK_SETS.B.cards.length && CHECK_SETS.A.tactics.length === CHECK_SETS.B.tactics.length, 'sets are the same size');
CON_ROUNDS.forEach((r, i) => { bilingual(r.stage, `con ${i}`); for (const k of Object.keys(LEVERS)) ok(Array.isArray(r.effects[k]), `con ${i} lever ${k}`); });
Object.values(LEVERS).forEach(l => { bilingual(l, 'lever'); bilingual(l.said, 'lever said'); ok(TACTICS[l.tactic], 'lever tactic'); });
CON_ROUNDS.filter(r => r.event).forEach(r => bilingual(r.event.text, 'con event'));
[...ASHA.good, ...ASHA.bad, ASHA.exit].forEach((a, i) => bilingual(a, `asha ${i}`));
SOURCES.forEach(([t, h]) => ok(t && /^https:\/\//.test(h), `source ${t}`));
TOOLS.forEach(t => bilingual(t, 'tool'));
HELP.forEach((h, i) => { bilingual(h.t, `help ${i}`); bilingual(h.d, `help ${i} detail`); if (h.href) ok(/^(https:\/\/|tel:)/.test(h.href), `help ${i} link`); });

const keys = Object.keys(UI.en);
for (const k of keys) ok(k in UI.hi, `Hinglish string missing: ${k}`);
for (const k of Object.keys(UI.hi)) ok(k in UI.en, `English string missing: ${k}`);
for (const k of keys) ok(typeof UI.en[k] === typeof UI.hi[k], `type mismatch for ${k}`);

// Fictional-only guard: no phone numbers, real-looking URLs or 10-digit numbers in story text.
const all = JSON.stringify([story, CHECK_SETS, ASHA]);
ok(!/\b[6-9]\d{9}\b/.test(all), 'no full Indian mobile numbers in content');
ok(!/https?:\/\//.test(JSON.stringify(story)), 'no links inside the scam script');

console.log(`✓ ${n} content checks passed`);
