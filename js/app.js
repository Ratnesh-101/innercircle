import { UI } from './i18n.js';
import { START_SAVINGS, TACTICS, PEOPLE, DAY1, DAY2A, DAY2B, ENDING, VERIFY, CHECK_SETS, SOURCES, TOOLS, HELP, fmt } from './data.js';
import { renderBackstage } from './backstage.js';
import { renderCon } from './runcon.js';
import { renderEmbed } from './embed.js';
import { renderHome } from './site.js';

const $ = (s, el = document) => el.querySelector(s);
const app = $('#app');
const params = new URLSearchParams(location.search);
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

export const S = {
  lang: ['en', 'hi'].includes(params.get('lang')) ? params.get('lang') : params.get('mode') ? 'en' : (store.get('ic-lang') || 'en'),
  quick: false,
  sets: Math.random() < 0.5 ? ['A', 'B'] : ['B', 'A'],
  pre: null, post: null,
  me: null, ghost: null, isGhost: false,
  timeline: [], verified: new Set(), flags: {},
  hookIdx: null, con: null, speed: 1, skipping: false,
};

export const t = (k) => UI[S.lang][k] ?? UI.en[k];
export const L = (o) => (o && typeof o === 'object') ? (o[S.lang] ?? o.en) : o;
export const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export { $, fmt };

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function resetRun() {
  S.me = { sent: 0, received: 0, deposited: 0, appBal: 0, toppedUp: false, withdrewTest: false, recoveryPaid: false };
  S.ghost = { sent: 0, received: 0, deposited: 0, appBal: 0, toppedUp: false };
  S.isGhost = false; S.timeline = []; S.verified = new Set(); S.flags = {}; S.hookIdx = null; S.con = null; S.conState = null; S.bsIndex = null; S.skipping = false;
  S.pre = null; S.post = null; S.demo = false; S.speed = 1; S.endState = 0; S.cs = {};
}
const W = () => S.isGhost ? S.ghost : S.me;
export const bankLeft = () => START_SAVINGS - S.me.sent + S.me.received;

// ---------- chrome ----------
function setLang(lang) {
  S.lang = lang; store.set('ic-lang', lang);
  document.documentElement.lang = lang === 'hi' ? 'hi-Latn' : 'en';
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  if (current.rerender) current.rerender();
}
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
function setBig(on) {
  document.documentElement.classList.toggle('big', on);
  $('#bigText').setAttribute('aria-pressed', String(on));
  store.set('ic-big', on ? '1' : '0');
}
$('#bigText').addEventListener('click', () => setBig(!document.documentElement.classList.contains('big')));
setBig(store.get('ic-big') === '1');
$('#openSources').addEventListener('click', openSources);
document.addEventListener('click', e => { if (e.target.closest('[data-go="home"]')) go(home); });

let current = {};
let keyHandler = null;
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#modal').hidden && modalClose) return modalClose();
  if (e.target.matches?.('input, textarea') && e.target.type !== 'range') return;
  if (!$('#modal').hidden) return;
  if (keyHandler) keyHandler(e);
});

let onHome = false;
function go(view, ...args) {
  keyHandler = null; playToken++;
  const toHome = view === home;
  try { if (!toHome && onHome && history.state?.ic !== 'in') history.pushState({ ic: 'in' }, ''); } catch {}
  onHome = toHome;
  current = { rerender: () => view(...args) };
  window.scrollTo({ top: 0 });
  view(...args);
  app.focus({ preventScroll: true });
}
export { go };
window.addEventListener('popstate', () => { if (!onHome) { modalClose?.(); go(home); } });
export const setKeys = fn => { keyHandler = fn; };

export function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2200);
}

let modalClose = null;
export function modal(html, onClose) {
  const m = $('#modal');
  m.innerHTML = `<div class="modal-box">${html}</div>`; m.hidden = false;
  const prev = document.activeElement;
  app.inert = true; document.querySelector('.topbar').inert = true;
  m.onkeydown = e => {
    if (e.key !== 'Tab') return;
    const f = [...m.querySelectorAll('a[href], button:not([disabled])')];
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  return new Promise(res => {
    modalClose = (val) => { m.hidden = true; m.innerHTML = ''; modalClose = null; app.inert = false; document.querySelector('.topbar').inert = false; prev?.focus?.(); onClose?.(); res(val); };
    m.onclick = e => { const c = e.target.closest('[data-close]'); if (e.target === m || c) modalClose(c?.dataset.close); };
    const head = m.querySelector('h2, h3'); if (head) { head.tabIndex = -1; head.focus(); } else (m.querySelector('[data-close]') || m.querySelector('button, a'))?.focus();
  });
}

function openSources() {
  modal(`<h2 id="modalTitle">${t('sourcesT')}</h2>
    <ol class="sources">${SOURCES.map(([s, h]) => `<li><a href="${h}" target="_blank" rel="noopener">${esc(s)}</a></li>`).join('')}</ol>
    <h3 style="margin:18px 0 8px;font-size:1rem">${t('priorT')}</h3>
    <ul class="sources">${t('prior').map(([a, b]) => `<li><b>${esc(a)}</b>: ${esc(b)}</li>`).join('')}</ul>
    <p class="muted" style="font-size:.9rem">${t('methodText')}</p>
    <div class="modal-actions"><span class="muted" style="font-size:.8rem">InnerCircle · MIT</span><button class="btn btn-ghost btn-sm" data-close>${t('close')}</button></div>`);
}

// ---------- stage header (shared by every game screen) ----------
const STAGE_KEYS = ['check', 'play', 'backstage', 'con', 'results'];
export function stageBar(key) {
  const names = t('stageNames');
  const keys = (S.quick || S.demo) ? ['play', 'backstage', 'results'] : STAGE_KEYS;
  const home = `<button class="crumb-home" data-go="home"><span aria-hidden="true">←</span><span class="lbl">${t('exitHome')}</span></button>`;
  if (key === 'help') return `<nav class="stagebar" aria-label="${t('progressAria')}">${home}<span class="crumb-sep" aria-hidden="true">/</span><span class="crumb-here">${t('helpCrumb')}</span></nav>`;
  const cur = keys.indexOf(key);
  return `<nav class="stagebar" aria-label="${t('progressAria')}">${home}
    <ol class="stepper" style="--n:${keys.length}">${keys.map((k, i) => `<li class="${i < cur ? 'done' : i === cur ? 'on' : ''}"${i === cur ? ' aria-current="step"' : ''}><span class="dot" aria-hidden="true">${i < cur ? '✓' : i + 1}</span><span class="lbl">${names[STAGE_KEYS.indexOf(k)]}</span></li>`).join('')}</ol>
    <span class="step-count">${t('stepOf')(cur + 1, keys.length)}</span></nav>`;
}

// ---------- home ----------
function home() {
  renderHome({
    startFull: () => { resetRun(); S.quick = false; go(check, 'pre'); },
    startQuick: () => { resetRun(); S.quick = true; S.speed = 1; go(play); },
    startDemo: () => { resetRun(); S.demo = true; S.speed = 10; go(play); },
    help: () => go(help),
    embed: () => go(renderEmbed),
    sources: () => openSources(),
  });
}

// ---------- checks ----------
// Card order is shuffled once per run so the answer pattern can't be learned.
function shuffledSet(which) {
  S.cs ||= {};
  if (!S.cs[which]) {
    const base = CHECK_SETS[which === 'pre' ? S.sets[0] : S.sets[1]];
    const cards = base.cards.slice();
    for (let i = cards.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cards[i], cards[j]] = [cards[j], cards[i]]; }
    S.cs[which] = { ...base, cards };
  }
  return S.cs[which];
}
function check(which, step = 0, answers = [], reveal = null) {
  const set = shuffledSet(which);
  const total = set.cards.length + set.tactics.length;
  if (step >= total) { S[which] = score(set, answers); return go(which === 'pre' ? play : debrief); }
  const pct = (step / total) * 100;
  const head = `<div class="check-head"><h2>${t(which === 'pre' ? 'preTitle' : 'postTitle')}</h2><span class="check-count">${step + 1} ${t('of')} ${total}</span></div>
    <p class="muted check-intro">${step >= set.cards.length ? t('tacticIntro') : t(which === 'pre' ? 'preIntro' : 'postIntro')}</p>
    <div class="progress segs" aria-hidden="true">${Array.from({ length: total }, (_, n) => `<i class="${n < step ? 'done' : n === step ? 'on' : ''}"></i>`).join('')}</div>`;
  const next = v => go(check, which, step + 1, [...answers, v]);
  // post-check shows a short explanation after each answer (pre-check stays silent so it measures cleanly)
  const answer = v => which === 'post' ? go(check, which, step, answers, v) : next(v);
  let body;
  if (step < set.cards.length) {
    const c = set.cards[step];
    const correct = c.scam ? 'scam' : 'genuine';
    const initial = /^[+\d]/.test(c.sender) ? '?' : c.sender.trim()[0].toUpperCase();
    body = `${c.context ? `<div class="ctx">ℹ️ ${esc(L(c.context))}</div>` : ''}<figure class="msg-shot ${c.channel.toLowerCase().replace(/\s/g, '')}">
        <div class="meta"><span class="ms-av" aria-hidden="true">${esc(initial)}</span><b>${esc(c.sender)}</b><span class="ms-ch">${esc(c.channel)}</span></div>
        <div class="ms-body"><div class="bubble">${esc(L(c.text))}</div></div></figure>
      <div class="choices answers">${[['genuine', '✅'], ['check', '🔎'], ['scam', '🚫']].map(([k, i], n) => {
        const st = reveal ? (k === correct ? 'right' : k === reveal ? 'wrong' : 'dim') : '';
        return `<button class="choice ${st}" data-v="${k}" ${reveal ? 'disabled' : ''}><span class="ico" aria-hidden="true">${i}</span><span class="ch-t">${t(k)}<small>${t(k + 'S')}</small></span><span class="kbd">${n + 1}</span></button>`;
      }).join('')}</div>
      ${reveal ? `<div class="lesson ${reveal === correct ? 'good' : reveal === 'check' ? 'meh' : 'bad'}"><b>${reveal === correct ? t('right') : reveal === 'check' ? t('okay') : t('notQuite')}</b> ${esc(L(c.why))}</div>` : ''}`;
  } else {
    const q = set.tactics[step - set.cards.length];
    body = `<p class="tactic-q">${t('tacticQ')}</p><blockquote class="quote-big">${esc(L(q.text))}</blockquote>
      <div class="tactic-grid">${Object.entries(TACTICS).map(([k, v], n) => {
        const st = reveal ? (k === q.answer ? 'right' : k === reveal ? 'wrong' : 'dim') : '';
        return `<button class="choice ${st}" data-v="${k}" ${reveal ? 'disabled' : ''}><span class="ico" style="color:${v.color}">●</span><span>${esc(L(v))}</span><span class="kbd">${n + 1}</span></button>`;
      }).join('')}</div>
      ${reveal ? `<div class="lesson ${reveal === q.answer ? 'good' : 'bad'}"><b>${reveal === q.answer ? t('right') : t('notQuite')}</b> ${esc(L(TACTICS[q.answer].flag))}</div>` : ''}`;
  }
  app.innerHTML = `${stageBar(which === 'pre' ? 'check' : 'results')}<div class="page page-narrow"><div class="card check-card">${head}${body}${reveal ? `<div class="check-foot"><button class="btn btn-primary" id="checkNext">${t('next')} <span class="kbd">↵</span></button></div>` : ''}</div></div>`;
  if (reveal) {
    $('#checkNext').onclick = () => next(reveal);
    $('#checkNext').focus();
    keyHandler = e => { if (e.key === 'Enter') { e.preventDefault(); next(reveal); } };
    return;
  }
  const btns = [...app.querySelectorAll('[data-v]')];
  btns.forEach(b => b.onclick = () => answer(b.dataset.v));
  keyHandler = e => { const n = +e.key; if (n >= 1 && n <= btns.length) btns[n - 1].click(); };
}

function score(set, answers) {
  let discern = 0, alarms = 0, unsafe = 0, tactics = 0;
  set.cards.forEach((c, i) => {
    const a = answers[i];
    if (a === 'check') discern += 1;
    else if ((a === 'scam') === c.scam) discern += 2;
    else if (c.scam) unsafe++; else alarms++;
  });
  set.tactics.forEach((q, i) => { if (answers[set.cards.length + i] === q.answer) tactics++; });
  return { discern, max: set.cards.length * 2, alarms, unsafe, tactics, cards: set.cards.length, tq: set.tactics.length, answers };
}

// ---------- play ----------
let playToken = 0;
function play() {
  const token = ++playToken;
  S.skipping = false;
  app.innerHTML = `
  <div class="page page-wide">
  ${stageBar('play')}
  <div class="play">
    ${S.demo ? `<div class="demo-banner">▶ ${t('demoBanner')}</div>` : ''}
    <div class="mgoal" id="mGoal"><b>🎯 ${t('missionTitle')}:</b> ${t('missionText')}</div>
    <aside class="side">
      <div class="card mission"><div class="card-k"><span aria-hidden="true">🎯</span> <span id="mTitle">${t('missionTitle')}</span></div><p id="mText">${t('missionText')}</p></div>
      <div class="card ctrl">
        <div class="days" id="days">${t('days').map((d, i) => `<span data-d="${i + 1}">${d}</span>`).join('')}</div>
        <div class="speed" role="group" aria-labelledby="speedLbl"><span id="speedLbl">${t('speed')}</span>
          <span class="speed-seg">${[1, 2, 4].map(s => `<button class="btn btn-ghost btn-sm" data-speed="${s}" aria-pressed="${S.speed === s}">${s}×</button>`).join('')}</span>
          <button class="btn btn-ghost btn-sm" id="skipBtn"><span class="lbl">${t('skip')}</span> <span aria-hidden="true">⏭</span></button></div>
      </div>
      <div class="card wallet" id="wallet"></div>
    </aside>
    <div class="phone-col">
      <div class="phone"><div class="screen">
        <div class="notch"></div>
        <div class="phead"><div class="gavatar">💎</div><div><b>Kuber Wealth Circle</b><small>${t('members')}</small></div></div>
        <div class="tabs" role="tablist">
          <button role="tab" aria-selected="true" data-tab="chat">${t('tabChat')}</button>
          <button role="tab" aria-selected="false" data-tab="app" id="appTab" hidden>${t('tabApp')}</button>
        </div>
        <div class="wallet-strip" id="strip"></div>
        <div class="chat" id="chat" aria-live="polite"></div>
        <div class="app-tab" id="appView" hidden></div>
        <div id="decision"></div>
      </div></div>
    </div>
    <div class="brief-col"><div id="decisionSide"></div><div class="card brief" id="brief"></div></div>
  </div></div>`;
  app.querySelectorAll('[data-speed]').forEach(b => b.onclick = () => {
    S.speed = +b.dataset.speed;
    app.querySelectorAll('[data-speed]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  });
  $('#skipBtn').onclick = () => { S.skipping = true; };
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => showTab(b.dataset.tab));
  current.rerender = rerenderPlay;
  renderWallet();
  fitPlay();
  runStory(token);
}

// on phones, size the chat so goal, controls and the whole phone fit one screen
const wideMQ = window.matchMedia('(min-width: 1101px)');
wideMQ.addEventListener?.('change', () => { if ($('#chat')) { openDecision?.redraw(); if ($('#flipBtn')) finishPlay(); } });
function fitPlay() {
  const ph = $('.play .phone');
  if (!ph) return window.removeEventListener('resize', fitPlay);
  window.removeEventListener('resize', fitPlay); window.addEventListener('resize', fitPlay);
  const h = window.innerHeight - (ph.getBoundingClientRect().top + window.scrollY);
  ph.style.height = (window.matchMedia('(max-width: 860px)').matches ? Math.max(440, h - 12) : Math.min(780, Math.max(540, h - 24))) + 'px';
}

function rerenderPlay() {
  if (!$('#chat')) return;
  $('#mTitle').textContent = t('missionTitle');
  $('#mText').textContent = t('missionText');
  const nav = $('.stagebar'); if (nav) nav.outerHTML = stageBar('play');
  $('#mGoal').innerHTML = `<b>🎯 ${t('missionTitle')}:</b> ${t('missionText')}`;
  app.querySelectorAll('#days span').forEach((el, i) => { el.textContent = t('days')[i]; });
  $('#speedLbl').textContent = t('speed');
  $('#skipBtn .lbl').textContent = t('skip');
  $('[data-tab="chat"]').textContent = t('tabChat');
  $('#appTab').childNodes[0].textContent = t('tabApp');
  $('.phead small').textContent = t('members');
  if (S.day) setDay(S.day);
  if (S.endState) setEndState(S.endState);
  renderWallet();
  const chat = $('#chat');
  let seen = false;
  chat.innerHTML = S.timeline.filter(x => x.kind !== 'choice').map(x => { const f = x.ghost && !seen; if (x.ghost) seen = true; return playItemHTML(x, f); }).join('');
  chat.scrollTop = chat.scrollHeight;
  if (!$('#appView').hidden) renderApp();
  openDecision?.redraw();
}

function showTab(tab) {
  app.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
  $('#chat').hidden = tab !== 'chat';
  $('#appView').hidden = tab !== 'app';
  $('#appTab').querySelector('.dot')?.remove();
  if (tab === 'app') renderApp();
}

function renderWallet() {
  const el = $('#wallet'); if (!el) return;
  const g = S.isGhost;
  const w = W();
  const strip = $('#strip');
  if (strip) strip.innerHTML = `<span>${g ? '👻 ' : ''}${t('bank')}: <b>${fmt(START_SAVINGS - w.sent + w.received)}</b></span><span>NovaGain: <b class="f">${w.appBal ? (S.endState ? `<s>${fmt(w.appBal)}</s>` : fmt(w.appBal)) : '—'}</b></span>`;
  el.innerHTML = `
    <div class="card-k"><span aria-hidden="true">💰</span> ${t('walletT')}</div>
    ${g ? `<div class="ghost-tag">👻 ${t('ghostLabel')}</div>` : ''}
    <div class="w-big"><span>${t('bank')}</span><b>${fmt(g ? START_SAVINGS - w.sent + w.received : bankLeft())}</b></div>
    <div class="row sent${w.sent - w.received ? '' : ' zero'}"><span>${t('sentOut')}</span><b>${fmt(w.sent - w.received)}</b></div>
    <div class="row fake"><span>${t('appBal')}</span><b>${w.appBal ? (S.endState ? `<s>${fmt(w.appBal)}</s> · ${t('unreach')}` : fmt(w.appBal)) : '—'}</b></div>
    <div class="hint">${t('appHint')}</div>`;
}

function renderApp() {
  const v = $('#appView'); const w = W();
  if (!w.appBal) { v.innerHTML = `<div class="empty">${t('appEmpty')}</div>`; return; }
  if (S.endState) { v.innerHTML = `<div class="empty">⚠️ ${t('appDown')}<br><small class="muted">${t('appDownSub')(fmt(w.appBal))}</small></div>`; return; }
  const net = w.deposited - w.received;
  const pl = w.appBal - net;
  const pts = [0, .1, .05, .22, .18, .35, .42, .4, .6, .72, .7, .9, 1].map((y, i) => `${i * 25},${110 - y * 95}`).join(' ');
  v.innerHTML = `<div class="app-brand">◆ NovaGain Pro <span style="margin-left:auto;font-size:.7rem;color:#a08a62">VIP</span></div>
    <div class="app-bal">${fmt(w.appBal)}</div><div class="app-pl">▲ ${fmt(pl)} (${net ? Math.round(pl / net * 100) : 0}%)</div>
    <svg class="app-chart" viewBox="0 0 300 120" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="#3ddc97" stroke-width="3"/></svg>
    <div class="app-row"><span>KESTREL INFRA · block</span><span style="color:#3ddc97">+48.6%</span></div>
    ${w.toppedUp ? `<div class="app-row"><span>ORBITA POWER · pre-IPO</span><span>${S.flags.allotted ? '<span style="color:#3ddc97">ALLOTTED</span>' : 'PENDING'}</span></div>` : ''}
    <div class="app-row"><span>Withdrawable</span><span>${S.flags.locked ? '🔒 tax due' : fmt(w.appBal)}</span></div>
    <div class="app-warn">${t('appWarn')}</div>`;
}

function setAppBalance(v) {
  W().appBal = Math.round(v);
  renderWallet();
  const tab = $('#appTab');
  if (tab) { tab.hidden = false; if (!$('#appView').hidden) renderApp(); else if (!tab.querySelector('.dot')) tab.insertAdjacentHTML('beforeend', '<span class="dot"></span>'); }
}

function setEndState(n) {
  S.endState = n;
  renderWallet(); $('#appTab .dot')?.remove();
  const e = t('endBrief');
  $('#brief').innerHTML = `<div class="kicker">${e[0]}</div><h2>${e[1]}</h2><p>${e[2]}</p>`;
  if (n === 1) $('.phead small').textContent = t('grpDeleted');
  if (n === 2) { $('.phead b').textContent = 'Kuber Recovery Desk 🛡️'; $('.phead small').textContent = t('recMembers'); $('.phead .gavatar').textContent = '🛡️'; }
}
function setDay(n) {
  S.day = n;
  app.querySelectorAll('#days span').forEach(s => { const d = +s.dataset.d; s.className = d === n ? 'on' : d < n ? 'done' : ''; });
  const alt = n === 3 && !W().toppedUp;
  const [k, h, p] = alt ? t('brief3b') : t('brief')[n - 1];
  const facts = alt ? t('facts3b') : t('facts')[n - 1];
  $('#brief').innerHTML = `<div class="kicker">${k}</div><h2>${h}</h2><p>${p}</p>
    <div class="wallet" style="margin-top:14px">${facts.map(([a, b]) => `<div class="row"><span class="muted">${esc(a)}</span><b>${esc(b)}</b></div>`).join('')}</div>
    <p class="muted keyhint" style="font-size:.8rem;margin-top:14px">${t('keys')}</p>`;
}

function personLabel(from, reveal) {
  if (from === 'you') return '';
  if (from === 'app') return '◆ NovaGain Pro';
  const p = PEOPLE[from];
  const badge = reveal && p.bot ? `<span class="adm" style="color:var(--op);border-color:#6b4b14">${p.bot}</span>` : p.admin ? '<span class="adm">admin</span>' : '';
  return `<span style="color:${p.color}">${esc(p.name)}</span>${badge}`;
}

export function msgHTML(ev, { tags = false, hl = false, reveal = false } = {}) {
  if (ev.kind === 'day') return `<div class="daychip">${esc(`${t('day')} ${ev.n} · ${t('days')[ev.n - 1]}`)}</div>`;
  if (ev.from === 'system') return `<div class="sysmsg">${esc(L(ev.text))}</div>`;
  const cls = ev.from === 'you' ? 'you' : ev.from === 'app' ? 'app' : '';
  const shot = ev.img ? `<div class="shot"><div class="top"><span>${ev.img.ticker} · P&L</span><span>Today</span></div><div class="pl">+${fmt(ev.img.amount)}</div>
    <svg viewBox="0 0 200 38" preserveAspectRatio="none"><polyline points="0,34 30,30 60,31 90,22 120,20 150,12 200,4" fill="none" stroke="#3ddc97" stroke-width="2"/></svg></div>` : '';
  const tg = tags && ev.tactics?.length ? `<div class="tags">${ev.tactics.map(k => `<span class="tag" style="color:${TACTICS[k].color}">${esc(L(TACTICS[k]))}</span>`).join('')}</div>` : '';
  return `<div class="msg ${cls} ${hl ? 'hl' : ''}"><div class="bub">${cls === 'you' ? '' : `<div class="who">${personLabel(ev.from, reveal)}</div>`}${esc(L(ev.text))}${shot}${tg}<time>${ev.time || ''}</time></div></div>`;
}

const delay = (ev) => {
  if (S.skipping) return 0;
  const len = L(ev.text)?.length || 20;
  return Math.min(4200, 450 + len * 26) / S.speed;
};

async function show(ev, token) {
  if (token !== playToken) throw new Error('stale');
  const chat = $('#chat');
  if (ev.kind !== 'day' && ev.from !== 'system' && ev.from !== 'you' && !S.skipping) {
    chat.insertAdjacentHTML('beforeend', '<div class="typing" aria-hidden="true"><i></i><i></i><i></i></div>');
    chat.scrollTop = chat.scrollHeight;
    await sleep(delay(ev));
    chat.querySelector('.typing')?.remove();
    if (token !== playToken) throw new Error('stale');
  } else if (!S.skipping) await sleep(250 / S.speed);
  const item = { ...ev, idx: S.timeline.length, ghost: S.isGhost };
  const firstGhost = item.ghost && !S.timeline.some(x => x.ghost && x.kind !== 'choice');
  S.timeline.push(item);
  chat.insertAdjacentHTML('beforeend', playItemHTML(item, firstGhost));
  chat.scrollTop = chat.scrollHeight;
  if (ev.op?.balance != null) setAppBalance(ev.op.balance);
  return item;
}

function playItemHTML(x, firstGhost) {
  if (!x.ghost) return msgHTML(x);
  return (firstGhost ? `<div class="sysmsg ghostnote">👻 ${esc(t('ghostFrom'))}</div>` : '') + `<div class="ghosted-item">${msgHTML(x)}</div>`;
}
const you = (en, hi, time, op) => ({ from: 'you', time, text: { en, hi }, tactics: [], op });
const sys = (en, hi, time, op) => ({ from: 'system', time, text: { en, hi }, tactics: [], op });

async function runStory(token) {
  const run = async evs => { for (const e of evs) await show(e, token); };
  try {
    // Day 1
    setDay(1); await show({ kind: 'day', n: 1 }, token);
    await run(DAY1);
    S.skipping = false;
    await decide('d1', token);

    // Day 2
    setDay(2); S.skipping = false; await show({ kind: 'day', n: 2 }, token);
    await run(DAY2A); S.skipping = false;
    await decide('d2a', token);
    await run(DAY2B); S.skipping = false;
    await decide('d2b', token);

    // Day 3
    setDay(3); S.skipping = false; await show({ kind: 'day', n: 3 }, token);
    const w = W();
    if (w.sent - w.received > 0) {
      const profit = Math.round(w.appBal * (w.toppedUp ? 0.62 : 0.35) / 100) * 100;
      S.flags.allotted = w.toppedUp;
      const bal = w.appBal + profit;
      const net = w.deposited - w.received;
      const tax = Math.max(1000, Math.round((bal - net) * 0.2 / 100) * 100);
      S.flags.tax = tax; S.flags.locked = true;
      await run([
        { from: 'app', time: '10:00', tactics: ['fakeProof'], text: { en: `${w.toppedUp ? 'ORBITA allotment profit credited' : 'Block trade profit credited'}: +${fmt(profit)}\nBalance ${fmt(bal)}`, hi: `${w.toppedUp ? 'ORBITA allotment profit credit hua' : 'Block trade profit credit hua'}: +${fmt(profit)}\nBalance ${fmt(bal)}` },
          op: { stage: 'Lock-in', balance: bal, log: `Operator typed balance ${fmt(bal)}. Real money held from this lead: ${fmt(net)}.` } },
        you('I want to withdraw my full balance.', 'Mujhe poora balance withdraw karna hai.', '10:04', { stage: 'Lock-in', log: 'Lead requested withdrawal. Switch to tax script.' }),
        { from: 'riya', time: '10:06', tactics: ['authority', 'scarcity', 'sunkCost'], text: { en: `As per new SEBI rules, 20% profit tax, minimum ₹1,000 (${fmt(tax)}), must be paid before withdrawal. Pay within 24 hours or the account will be frozen.`, hi: `Naye SEBI rules ke hisaab se withdrawal se pehle 20% profit tax, kam se kam ₹1,000 (${fmt(tax)}), bharna hoga. 24 ghante mein bharo warna account freeze ho jaayega.` },
          op: { stage: 'Lock-in', log: 'The "SEBI rule" is invented. SEBI does not collect tax.' } },
        { from: 'kuber', time: '10:08', tactics: ['sunkCost', 'socialProof'], text: { en: "Everyone paid and got their withdrawal in 2 hours. Don't lose lakhs over a small tax 🙏", hi: 'Sabne bhara aur 2 ghante mein withdrawal mil gaya. Chhote se tax ke liye lakhon mat gawao 🙏' },
          op: { stage: 'Lock-in', log: 'Admin pressure message, template #31.' } },
        { from: 'meena', time: '10:09', tactics: ['socialProof', 'fakeProof'], text: { en: 'Paid tax ✅ money received in my account ✅✅', hi: 'Tax bhar diya ✅ paisa account mein aa gaya ✅✅' },
          op: { stage: 'Lock-in', log: 'BOT-04 fired "tax paid, received" template #5.' } },
      ]);
      S.skipping = false;
      await decide('d3', token);
    } else {
      await run([
        sys("You didn't put money in. Members who did are now being asked for a 20% 'profit tax' before they can withdraw.", "Aapne paisa nahi daala. Jinhone daala unse ab withdrawal se pehle 20% 'profit tax' maanga ja raha hai.", '10:00'),
        { from: 'kuber', time: '10:08', tactics: ['sunkCost', 'socialProof'], text: { en: "Everyone paid the tax and got their withdrawal in 2 hours. Don't lose lakhs over a small tax 🙏", hi: 'Sabne tax bhara aur 2 ghante mein withdrawal mil gaya. Chhote se tax ke liye lakhon mat gawao 🙏' },
          op: { stage: 'Lock-in', log: 'Tax script running for 61 depositors in this batch.' } },
        { from: 'meena', time: '10:09', tactics: ['socialProof', 'fakeProof'], text: { en: 'Paid tax ✅ money received ✅✅', hi: 'Tax bhar diya ✅ paisa aa gaya ✅✅' }, op: { stage: 'Lock-in', log: 'BOT-04 fired "tax paid, received" template #5.' } },
      ]);
    }
    await show(ENDING[0], token); setEndState(1);
    await show(ENDING[1], token); setEndState(2);
    await run(ENDING.slice(2));
    S.skipping = false;
    await decide('d4', token);
    await show(sys(t('endSim'), t('endSim'), '15:00'), token);
    finishPlay();
  } catch (e) { if (e.message !== 'stale') throw e; }
}

function finishPlay() {
  const firstMoney = S.timeline.findIndex(x => x.money && !x.ghost);
  if (firstMoney > 0) {
    const cands = [];
    for (let i = firstMoney - 1; i >= 0 && cands.length < 4; i--) {
      const x = S.timeline[i];
      if (x.kind === 'day') break;
      if (x.from && !['you', 'system'].includes(x.from)) cands.push(x);
    }
    const best = cands.reduce((a, x) => (!a || (x.tactics?.length || 0) > (a.tactics?.length || 0)) ? x : a, null);
    if (best) S.hookIdx = best.idx;
  }
  const side = wide();
  $('#decisionSide').innerHTML = side ? `<div class="decision side flip-card-cta"><div class="kicker op"><i class="pulse" aria-hidden="true"></i>${t('stageNames')[2]}</div><p>${t('flipNote')}</p><button class="btn btn-op" id="flipBtn">${t('flip')}</button></div>` : '';
  const d = $('#decision');
  d.classList.remove('collapsed');
  d.innerHTML = side ? `<div class="decision hint">${t('moveHint')}</div>` : `<div class="decision sheet"><p class="flip-note">${t('flipNote')}</p><button class="btn btn-op" id="flipBtn">${t('flip')}</button></div>`;
  const ch = $('#chat'); if (ch) setTimeout(() => { ch.scrollTop = ch.scrollHeight; }, 0);
  $('#flipBtn').onclick = () => { S.bsIndex = null; go(renderBackstage); };
  $('#flipBtn').focus();
  keyHandler = e => { if (e.key === 'Enter') $('#flipBtn').click(); };
  if (S.demo) setTimeout(() => $('#flipBtn')?.click(), 1200);
}

// ---------- decisions ----------
const DECISIONS = {
  d1: () => ({
    prompt: S.verified.has('reg') ? { en: 'His registration checks out. His contact does not. Now what?', hi: 'Registration sahi hai. Contact nahi. Ab kya?' } : { en: "Kuber Sir's picks keep working. What do you do?", hi: 'Kuber Sir ke picks chal rahe hain. Aap kya karoge?' },
    options: [
      { id: 'stay', label: { en: 'Keep watching quietly', hi: 'Chup-chaap dekhte raho' } },
      !S.verified.has('reg') && { id: 'askreg', kind: 'verify', label: { en: 'Ask Kuber Sir for his SEBI registration', hi: 'Kuber Sir se SEBI registration poocho' }, sub: { en: 'Then check it', hi: 'Phir check karo' } },
      { id: 'leave', label: { en: 'Leave the group', hi: 'Group chhod do' } },
    ].filter(Boolean),
    ghost: 'stay',
  }),
  d2a: () => ({
    prompt: { en: 'Riya wants ₹10,000 to activate your VIP account.', hi: 'Riya VIP account activate karne ke liye ₹10,000 maang rahi hai.' },
    options: [
      { id: 'dep10', kind: 'money', amount: 10000, label: { en: 'Deposit ₹10,000', hi: '₹10,000 bhejo' } },
      { id: 'dep2', kind: 'money', amount: 2000, label: { en: 'Test it with ₹2,000', hi: '₹2,000 se test karo' } },
      !S.verified.has('app') && { id: 'chkApp', kind: 'verify', label: { en: 'Check if NovaGain Pro is a verified broker app', hi: 'Check karo NovaGain Pro verified broker app hai ya nahi' } },
      !S.verified.has('upi') && { id: 'chkUpi', kind: 'verify', label: { en: 'Check the UPI handle on SEBI Check', hi: 'SEBI Check pe UPI handle check karo' } },
      { id: 'skip', label: { en: "Don't pay. Keep watching", hi: 'Paisa mat bhejo. Dekhte raho' } },
      { id: 'leave', label: { en: 'Leave the group', hi: 'Group chhod do' } },
    ].filter(Boolean),
    ghost: 'dep10',
  }),
  d2b: () => {
    const w = W(); const dep = w.sent > 0;
    const topAmt = Math.max(40000, Math.ceil((51000 - (w.appBal || 0)) / 1000) * 1000);
    return {
      prompt: S.flags.testOk ? { en: '₹1,000 really arrived in your bank. Top up for the IPO?', hi: '₹1,000 sach mein bank mein aa gaye. IPO ke liye top-up karein?' }
        : dep ? { en: `The IPO needs a balance above ₹50,000. Top up ${fmt(topAmt)}?`, hi: `IPO ke liye ₹50,000 se upar balance chahiye. ${fmt(topAmt)} top-up karein?` }
        : { en: "You haven't deposited. The IPO needs ₹50,000 to join.", hi: 'Aapne deposit nahi kiya. IPO ke liye ₹50,000 chahiye.' },
      options: [
        { id: 'top', kind: 'money', amount: dep ? topAmt : 50000, label: dep ? { en: `Top up ${fmt(topAmt)}`, hi: `${fmt(topAmt)} top-up karo` } : { en: 'Deposit ₹50,000 for the IPO', hi: 'IPO ke liye ₹50,000 bhejo' } },
        dep && !w.withdrewTest && { id: 'wd1', kind: 'verify', label: { en: 'Withdraw ₹1,000 first, to test', hi: 'Pehle ₹1,000 nikaal ke test karo' } },
        { id: 'skipIpo', label: { en: 'Skip the IPO', hi: 'IPO chhod do' } },
        { id: 'leave', label: { en: 'Leave the group', hi: 'Group chhod do' } },
      ].filter(Boolean),
      ghost: 'top',
    };
  },
  d3: () => ({
    prompt: { en: `Pay ${fmt(S.flags.tax)} “profit tax” to unlock your balance?`, hi: `Balance unlock karne ke liye ${fmt(S.flags.tax)} “profit tax” bharein?` },
    options: [
      { id: 'pay', kind: 'money', amount: S.flags.tax, label: { en: `Pay the tax (${fmt(S.flags.tax)})`, hi: `Tax bharo (${fmt(S.flags.tax)})` } },
      !S.flags.waiver && { id: 'waiver', label: { en: 'Ask for a tax waiver', hi: 'Tax maafi maango' } },
      !S.verified.has('tax') && { id: 'chkTax', kind: 'verify', label: { en: 'Look up whether SEBI collects a profit tax', hi: 'Check karo kya SEBI profit tax leta hai' } },
      { id: 'report', label: { en: 'Stop. Call 1930 and report at cybercrime.gov.in', hi: 'Ruko. 1930 pe call karo, cybercrime.gov.in pe report karo' } },
    ].filter(Boolean),
    ghost: 'pay',
  }),
  d3b: () => ({
    prompt: { en: 'Now there is an ₹18,000 “verification fee”.', hi: 'Ab ₹18,000 ki “verification fee” hai.' },
    options: [
      { id: 'pay2', kind: 'money', amount: 18000, label: { en: 'Pay ₹18,000', hi: '₹18,000 bharo' } },
      { id: 'report', label: { en: 'Stop. Call 1930 and report at cybercrime.gov.in', hi: 'Ruko. 1930 pe call karo, cybercrime.gov.in pe report karo' } },
    ],
    ghost: 'pay2',
  }),
  d4: () => ({
    prompt: { en: 'Pay the ₹9,999 “recovery fee”?', hi: '₹9,999 ki “recovery fee” bharein?' },
    options: [
      { id: 'payRec', kind: 'money', amount: 9999, label: { en: 'Pay ₹9,999 to get money back', hi: 'Paisa wapas paane ke liye ₹9,999 bharo' } },
      { id: 'ignoreRec', label: { en: 'Ignore it. Report the number', hi: 'Ignore karo. Number report karo' } },
    ],
    ghost: 'payRec',
  }),
};

let openDecision = null;
const wide = () => window.matchMedia('(min-width: 1101px)').matches;
function decisionPanel(id, ghost) {
  return new Promise(resolve => {
    let done = false;
    const pick = oid => {
      if (done) return; done = true;
      keyHandler = null; openDecision = null;
      const d = $('#decision'), ds = $('#decisionSide');
      if (d) { d.innerHTML = ''; d.classList.remove('collapsed'); }
      if (ds) ds.innerHTML = '';
      resolve(DECISIONS[id]().options.find(o => o.id === oid));
    };
    const draw = () => {
      const def = DECISIONS[id]();
      const side = wide();
      const box = side ? $('#decisionSide') : $('#decision');
      (side ? $('#decision') : $('#decisionSide')).innerHTML = side ? `<div class="decision hint">${t('moveHint')}</div>` : '';
      const sheet = $('#decision');
      if (side) sheet.classList.remove('collapsed');
      const folded = !side && sheet.classList.contains('collapsed');
      box.innerHTML = `<div class="decision ${side ? 'side' : 'sheet'}" role="group" aria-label="${t('yourMove')}">
        ${side ? `<div class="kicker"><i class="pulse" aria-hidden="true"></i>${ghost ? '👻 ' + t('ghostPick') : t('yourMove')}</div>` : `<button class="sheet-handle" aria-expanded="${!folded}" aria-label="${folded ? t('sheetShow') : t('sheetHide')}" title="${folded ? t('sheetShow') : t('sheetHide')}"><i aria-hidden="true"></i></button>`}
        <p>${ghost && !side ? '👻 ' + t('ghostPick') : esc(L(def.prompt))}</p>
        ${def.options.map((o, i) => `<button class="opt ${o.kind || ''}" data-id="${o.id}" ${ghost ? 'disabled' : ''}><span class="k">${i + 1}</span><span>${esc(L(o.label))}${o.sub ? `<small>${esc(L(o.sub))}</small>` : ''}</span></button>`).join('')}</div>`;
      const btns = [...box.querySelectorAll('.opt')];
      const handle = box.querySelector('.sheet-handle');
      if (handle) handle.onclick = () => { sheet.classList.toggle('collapsed'); draw(); $('#decision .sheet-handle')?.focus(); };
      if (ghost) { btns.find(x => x.dataset.id === def.ghost)?.classList.add('ghosted'); return; }
      btns.forEach(b => b.onclick = () => pick(b.dataset.id));
      keyHandler = e => { const n = +e.key; if (n >= 1 && n <= btns.length) btns[n - 1].click(); };
      $('#chat').scrollTop = $('#chat').scrollHeight;
      return btns;
    };
    openDecision = { redraw: draw };
    const btns = draw();
    if (S.demo) {
      const want = DECISIONS[id]().ghost;
      document.querySelectorAll(`.opt[data-id="${want}"]`).forEach(b => b.classList.add('ghosted'));
      setTimeout(() => pick(want), 1100);
      return;
    }
    if (ghost) { setTimeout(() => pick(DECISIONS[id]().ghost), 1800 / S.speed); return; }
    btns?.[0]?.focus({ preventScroll: true });
  });
}

async function openVerify(key) {
  const v = VERIFY[key];
  S.verified.add(key);
  await modal(`<h2 id="modalTitle">🔎 ${esc(L(v.title))}</h2>
    ${v.rows.map(([a, b, st, note]) => `<div class="vrow"><span>${esc(L(a))}</span><span>${esc(L(b))}</span><span class="st ${st}">${st === 'ok' ? '✓' : '✗'} ${esc(L(note))}</span></div>`).join('')}
    <div class="lesson">${esc(L(v.lesson))}</div>
    <div class="modal-actions"><a href="${v.link.href}" target="_blank" rel="noopener">${esc(L(v.link.label))} ↗</a><button class="btn btn-primary btn-sm" data-close>${t('verifyClose')}</button></div>`);
}

function pay(opt, token, time) {
  const w = W();
  w.sent += opt.amount;
  renderWallet();
  return show({ ...you(`Sent ${fmt(opt.amount)} ✅`, `${fmt(opt.amount)} bhej diye ✅`, time), money: true, amount: opt.amount,
    op: { stage: null, log: `Payment received from ${S.isGhost ? 'ghost member (typical lead)' : 'lead #4471'}: ${fmt(opt.amount)} into mule account #14. Total held: ${fmt(w.sent - w.received)}.` } }, token);
}

async function decide(id, token) {
  for (;;) {
    if (token !== playToken) throw new Error('stale');
    const opt = await decisionPanel(id, S.isGhost);
    S.timeline.push({ kind: 'choice', decision: id, choice: opt.id, ghost: S.isGhost, idx: S.timeline.length });
    const w = W();
    switch (opt.id) {
      case 'stay': return;
      case 'askreg':
        await show(you('Sir, what is your SEBI registration number?', 'Sir, aapka SEBI registration number kya hai?', '16:20', { stage: 'Trust', log: 'Lead asked for registration. Send borrowed number (real RA, different contact).' }), token);
        await show({ from: 'kuber', time: '16:22', tactics: ['authority'], text: { en: 'Registered Research Analyst 🙏 Reg. No. INH0000••••. Check it on the SEBI site yourself.', hi: 'Registered Research Analyst 🙏 Reg. No. INH0000••••. SEBI site pe khud check kar lo.' },
          op: { stage: 'Trust', log: 'Borrowed registration sent. Most leads stop at “it exists”.' } }, token);
        if (!S.isGhost) await openVerify('reg');
        continue;
      case 'leave': return leave(token);
      case 'dep10': case 'dep2': {
        w.deposited += opt.amount;
        await pay(opt, token, '09:45');
        const bal = opt.amount * 1.486;
        await show({ from: 'app', time: '11:15', tactics: ['fakeProof'], text: { en: `Block trade executed · KESTREL INFRA\nP&L +${fmt(bal - opt.amount)}`, hi: `Block trade execute hua · KESTREL INFRA\nP&L +${fmt(bal - opt.amount)}` },
          op: { stage: 'Deposit', balance: bal, log: `Operator typed balance ${fmt(bal)}. No trade was placed.` } }, token);
        await show({ from: 'riya', time: '11:17', tactics: ['authority'], text: { en: 'See? This is the power of institutional access 😊', hi: 'Dekha? Yahi hai institutional access ki taakat 😊' }, op: { stage: 'Deposit', log: 'Reinforce right after the first “profit”.' } }, token);
        return;
      }
      case 'chkApp': await openVerify('app'); continue;
      case 'chkUpi': await openVerify('upi'); continue;
      case 'skip':
        await show({ from: 'riya', time: '10:30', tactics: ['scarcity'], text: { en: 'No problem 😊 VIP slots are filling fast though.', hi: 'Koi baat nahi 😊 Par VIP slots jaldi bhar rahe hain.' }, op: { stage: 'Deposit', log: 'Lead hesitating. Keep in nurture queue; retry at the IPO push.' } }, token);
        return;
      case 'top': {
        w.deposited += opt.amount;
        await pay(opt, token, '18:20');
        w.toppedUp = true;
        const bal = w.appBal ? w.appBal + opt.amount : opt.amount;
        await show({ from: 'app', time: '18:21', tactics: ['fakeProof'], text: { en: `Balance ${fmt(bal)} · ORBITA allotment pending`, hi: `Balance ${fmt(bal)} · ORBITA allotment pending` },
          op: { stage: 'Pump', balance: bal, log: `Operator typed balance ${fmt(bal)}.` } }, token);
        await show({ from: 'riya', time: '18:22', tactics: [], text: { en: 'Done ✅ Allotment results on Friday, 10 AM.', hi: 'Ho gaya ✅ Allotment result Shukravaar subah 10 baje.' }, op: { stage: 'Pump', log: 'Big top-up logged. Lead moves to lock-in queue.' } }, token);
        return;
      }
      case 'wd1':
        w.withdrewTest = true; w.received += 1000; S.flags.testOk = true;
        await show({ from: 'app', time: '18:15', tactics: ['fakeProof'], text: { en: 'Withdrawal of ₹1,000 approved ✅', hi: '₹1,000 ka withdrawal approve ✅' },
          op: { stage: 'Pump', balance: w.appBal - 1000, log: 'Let small withdrawals through. It costs ₹1,000 and buys trust worth lakhs.' } }, token);
        await show(sys('Bank: ₹1,000 credited to your account.', 'Bank: aapke account mein ₹1,000 credit hue.', '18:16'), token);
        await show({ from: 'riya', time: '18:17', tactics: ['authority', 'fakeProof'], text: { en: 'See? 100% genuine platform 🙏', hi: 'Dekha? 100% genuine platform 🙏' }, op: { stage: 'Pump', log: 'Trust script after a test withdrawal.' } }, token);
        renderWallet();
        continue;
      case 'skipIpo':
        await show({ from: 'riya', time: '18:40', tactics: ['scarcity'], text: { en: "Your choice 🙂 Don't regret it tomorrow.", hi: 'Aapki marzi 🙂 Kal pachhtana mat.' }, op: { stage: 'Pump', log: 'Lead skipped the pump. Hold existing balance.' } }, token);
        return;
      case 'pay':
        await pay(opt, token, '10:20');
        await show({ from: 'riya', time: '10:40', tactics: ['authority', 'sunkCost'], text: { en: 'Tax received ✅ Last step: anti-money-laundering verification fee ₹18,000. Fully refundable.', hi: 'Tax mil gaya ✅ Aakhri step: anti-money-laundering verification fee ₹18,000. Poora refundable.' },
          op: { stage: 'Lock-in', log: 'Every payment unlocks a new fee until the lead stops.' } }, token);
        id = 'd3b'; continue;
      case 'pay2':
        await pay(opt, token, '11:00');
        await show({ from: 'riya', time: '11:05', tactics: [], text: { en: 'Processing… ⏳', hi: 'Processing… ⏳' }, op: { stage: 'Exit', log: 'Lead fully extracted. Schedule group deletion.' } }, token);
        return;
      case 'waiver':
        S.flags.waiver = true;
        await show(you('Can you waive the tax?', 'Kya tax maaf ho sakta hai?', '10:12'), token);
        await show({ from: 'riya', time: '10:14', tactics: ['reciprocity', 'sunkCost'], text: { en: 'Waiver only for VIP+ members. VIP+ upgrade fee ₹5,000 😊', hi: 'Maafi sirf VIP+ members ke liye. VIP+ upgrade fee ₹5,000 😊' }, op: { stage: 'Lock-in', log: 'Every question is answered with a new fee.' } }, token);
        continue;
      case 'chkTax': await openVerify('tax'); continue;
      case 'report':
        S.flags.reported = true;
        await show(sys('You called 1930 and filed a complaint at cybercrime.gov.in (simulated). Reporting fast gives banks a chance to freeze money that is still moving between accounts.', 'Aapne 1930 pe call kiya aur cybercrime.gov.in pe complaint ki (simulated). Jaldi report karne se bank aage ja rahe paise ko freeze kar sakte hain.', '10:30', { stage: 'Exit', log: 'Lead reported. Burn this UPI and phone number.' }), token);
        return;
      case 'payRec':
        await pay(opt, token, '14:40'); w.recoveryPaid = true;
        await show(sys('Agent Vikram left the chat.', 'Agent Vikram chat chhod gaye.', '14:45', { stage: 'Recovery', log: 'Recovery fee collected. Number burned.' }), token);
        return;
      case 'ignoreRec':
        await show(sys('Good call. Real recovery goes through the police and your bank, free of charge. Call 1930.', 'Sahi faisla. Asli recovery police aur bank ke through hoti hai, bina fees ke. 1930 pe call karein.', '14:40'), token);
        return;
    }
  }
}

// A typical member who stayed past the activation step has usually paid the ₹10,000 by now.
function seedGhost() {
  const g = S.ghost;
  if (S.timeline.some(x => x.kind === 'choice' && x.decision === 'd2a') && !g.sent) { g.sent = 10000; g.deposited = 10000; g.appBal = 14860; }
}
async function leave(token) {
  await show(sys(t('youLeft'), t('youLeft'), '', { stage: null, log: 'Lead left. Mark as cold.' }), token);
  if (S.demo) {
    S.isGhost = true; seedGhost(); renderWallet();
    return;
  }
  const choice = await modal(`<h2 id="modalTitle">✅ ${t('leftTitle')}</h2><p class="muted">${t('leftText')}</p>
    <div class="modal-actions"><button class="btn btn-ghost btn-sm" data-close="bs">${t('skipBs')}</button><button class="btn btn-primary btn-sm" data-close="ghost">${t('watchGhost')}</button></div>`);
  if (choice === 'bs') { finishPlay(); S.bsIndex = null; go(renderBackstage); throw new Error('stale'); }
  S.isGhost = true; seedGhost(); renderWallet();
}

// ---------- debrief ----------
export function afterCon() {
  if (S.quick || S.demo) go(debrief); else go(check, 'post');
}

function debrief() {
  const left = bankLeft();
  const lost = START_SAVINGS - left;
  const kept = lost <= 0;
  const k = (label, a, b, total) => `<div class="card kpi"><div class="muted" style="font-size:.85rem">${label}</div>
      <div class="v">${b ?? '—'} <small>/ ${total}</small></div>
      <div class="d flat">${a != null ? `${t('round1')}: ${a} / ${total}` : ''}</div></div>`;
  const pre = S.pre, post = S.post;
  const res = kept ? (S.lang === 'hi' ? 'Maine apne ₹1,00,000 bacha liye.' : 'I kept all my ₹1,00,000.') : (S.lang === 'hi' ? `Maine ${fmt(lost)} gawa diye (simulated).` : `I lost ${fmt(lost)} (simulated).`);
  const url = location.origin + location.pathname;
  const hk = S.hookIdx != null ? S.timeline[S.hookIdx] : null;
  const shareMsg = t('shareText')(res) + (hk ? ` ${t('shareHook')} “${L(hk.text)}”` : '') + ' ' + url + '?lang=' + S.lang;
  const rl = reality();
  app.innerHTML = `
  ${stageBar('results')}
  <div class="page page-report">
    <div class="result-hero ${kept ? 'safe' : 'loss'}">
      ${S.demo ? `<div class="demo-note">${t('demoNote')}</div>` : ''}
      <div class="eyebrow ${kept ? '' : 'loss'}">${kept ? t('resKept') : t('resLost')}</div>
      <div class="big ${kept ? 'safe' : 'loss'}">${kept ? fmt(START_SAVINGS) : fmt(lost)}</div>
      ${badge(kept)}
      <p class="res-sub">${t('resOf')(fmt(left))} ${t('fdLine')}</p>
      ${rl ? `<div class="reality-wrap"><div class="sec-k">${t('secReality')}</div>${rl}</div>` : ''}
    </div>
    ${hookCard()}
    ${!S.quick && pre && post ? `<div class="card score-line"><div class="sec-k">${t('secScore')}</div><div><div class="muted" style="font-size:.85rem">${t('kpiDiscern')} · ${t('round1')} → ${t('round2')}</div><div class="big2">${pre.discern} → ${post.discern} <small>/ ${pre.max}</small></div></div>
        <div><div class="muted" style="font-size:.85rem">${t('kpiTactic')}</div><div class="big2">${pre.tactics} → ${post.tactics} <small>/ ${pre.tq}</small></div></div>
        <details><summary>${t('howScore')}</summary><div class="grid4">${k(t('kpiDiscern'), pre.discern, post.discern, pre.max)}${k(t('kpiUnsafe'), pre.unsafe, post.unsafe, pre.cards / 2)}${k(t('kpiAlarm'), pre.alarms, post.alarms, pre.cards / 2)}${k(t('kpiTactic'), pre.tactics, post.tactics, pre.tq)}</div>
        <p class="muted" style="font-size:.8rem">${t('kpiNote')}</p></details>${post.discern < pre.discern ? `<p class="kpi-warn" style="grid-column:1/-1;margin:0">${t('kpiLower')}</p>` : ''}${post.alarms > pre.alarms ? `<p class="kpi-warn" style="grid-column:1/-1;margin:0">${t('kpiMoreAlarms')}</p>` : ''}</div>` : ''}
    <div class="two">
      <div class="card"><h3 class="card-h">${t('savedBy')}</h3>
        <div class="tools">${(S.timeline.some(x => x.kind === 'choice' && x.choice === 'leave' && !x.ghost) ? [['left', t('leftItem')]] : []).concat(S.flags.reported ? [['report', t('reportItem')]] : []).concat(t('savedItems')).map(([key, txt]) => { const st = checkStatus(key, kept); return `<div class="vrow" style="grid-template-columns:1fr auto"><span style="color:var(--text)">${esc(txt)}</span><span class="st ${st[0]}">${st[1]}</span></div>`; }).join('')}</div>
      </div>
      <div class="card"><h3 class="card-h">${t('toolsT')}</h3>
        <div class="tools">${TOOLS.map(x => `<a href="${x.href}" target="_blank" rel="noopener"><span>${esc(L(x))}</span><span>↗</span></a>`).join('')}</div>
      </div>
    </div>
    <button class="help-cta" id="helpNow2">🆘 ${t('helpCta')}</button>
    <div class="card share-card">
      <h3 class="card-h">${t('shareT')}</h3>
      <div class="cta">
        <a class="btn btn-primary btn-sm" href="https://wa.me/?text=${encodeURIComponent(shareMsg)}" target="_blank" rel="noopener">${t('shareWa')}</a>
        <button class="btn btn-ghost btn-sm" id="copyLink">${t('copyLink')}</button>
        <button class="btn btn-ghost btn-sm" id="copyParent">${t('parentLink')}</button>
      </div>
    </div>
    <div class="cta report-foot">
      <button class="btn btn-ghost btn-sm" id="exportJson">⬇ ${t('exportT')}</button>
      <div class="cta"><button class="btn btn-ghost btn-sm" id="bsAgain">Backstage ↺</button><button class="btn btn-primary btn-sm" id="again">${t('again')}</button></div>
    </div>
  </div>`;
  const copy = async (txt) => { try { await navigator.clipboard.writeText(txt); toast(t('copied')); } catch { prompt('Copy', txt); } };
  $('#copyLink').onclick = () => copy(url);
  $('#copyParent').onclick = () => copy(url + '?lang=hi&mode=quick');
  $('#again').onclick = () => go(home);
  $('#helpNow2').onclick = () => go(help);
  $('#bsAgain').onclick = () => { S.bsIndex = null; go(renderBackstage); };
  $('#exportJson').onclick = () => {
    const pick = r => r && { discern: r.discern, max: r.max, unsafe: r.unsafe, alarms: r.alarms, tactics: r.tactics, tacticsMax: r.tq, answers: r.answers };
    const data = { app: 'InnerCircle', version: 1, at: new Date().toISOString(), lang: S.lang, quick: S.quick, sets: S.sets,
      pre: pick(S.pre), post: pick(S.post), leftEarly: S.timeline.some(x => x.kind === 'choice' && x.choice === 'leave' && !x.ghost), reported: !!S.flags.reported,
      lost, sent: S.me.sent, received: S.me.received, verified: [...S.verified], choices: S.timeline.filter(x => x.kind === 'choice' && !x.ghost).map(x => [x.decision, x.choice]), con: S.con };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    a.download = 'innercircle-result.json'; a.click();
  };
}

const CHECK_CHOICE = { reg: 'askreg', app: 'chkApp', upi: 'chkUpi', tax: 'chkTax' };
function checkStatus(key, kept) {
  if (key === 'left' || key === 'report') return ['ok', '✓ ' + t('used')];
  if (!S.verified.has(key)) return kept ? ['na', t('notNeeded')] : ['bad', t('missed')];
  const at = S.timeline.findIndex(x => x.kind === 'choice' && !x.ghost && x.choice === CHECK_CHOICE[key]);
  const paidAfter = at >= 0 && S.timeline.slice(at + 1).some(x => x.money && !x.ghost);
  return paidAfter ? ['warn', '⚠ ' + t('usedPaid')] : ['ok', '✓ ' + t('used')];
}
function badge(kept) {
  const leftEarly = S.timeline.some(x => x.kind === 'choice' && x.choice === 'leave' && !x.ghost);
  const checks = S.verified.size;
  let key = null;
  if (S.demo) key = null;
  else if (S.flags.reported) key = kept ? 'bReporter' : 'bReporterLoss';
  else if (kept && !leftEarly && S.day === 3) key = 'bDetective';
  else if (kept && leftEarly) key = 'bExit';
  else if (!kept && checks >= 2) key = 'bChecked';
  return key ? `<div class="badge-line">${t(key)}</div>` : '';
}

function reality() {
  const w = S.me;
  if (!w.sent) return '';
  const shown = Math.max(w.appBal, 1), max = Math.max(shown, w.sent);
  const row = (label, v, c) => `<div><span>${label}</span><span class="bar"><i style="width:${v ? Math.max(2, v / max * 100) : 0}%;background:${c}"></i></span><b>${fmt(v)}</b></div>`;
  return `<div class="reality">${row(t('rShown'), w.appBal, 'var(--op)')}${row(t('rSent'), w.sent, '#ff8593')}${row(t('rBack'), w.received, 'var(--ok)')}</div>`;
}

function hookCard() {
  const h = S.hookIdx != null ? S.timeline[S.hookIdx] : null;
  const first = S.timeline.find(x => x.money && !x.ghost);
  const con = S.con ? `<div class="con-line">${t('conLabel')} ${S.con.exited ? (S.con.extracted ? t('conExitLate')(fmt(S.con.extracted)) : t('conExit')) : t('conDone')(fmt(S.con.extracted))}</div>` : '';
  if (!h || !first) return `<div class="hook-card good"><span class="hk-ico" aria-hidden="true">🛡️</span><div><b>${t('hookNoneRes')}</b>${con}</div></div>`;
  const p = PEOPLE[h.from];
  const who = h.from === 'app' ? 'NovaGain Pro' : p.name + (p.bot ? ` (${p.bot})` : '');
  return `<div class="hook-card"><span class="hk-ico" aria-hidden="true">🎣</span><div><div class="sec-k">${t('secHook')}</div><b>${esc(t('hookYes')(h.time, who, fmt(first.amount)))}</b>
    <blockquote class="hk-quote">“${esc(L(h.text))}”</blockquote>${con}</div></div>`;
}

function help() {
  app.innerHTML = `${stageBar('help')}<div class="page page-help">
    <header class="help-head">
      <div class="eyebrow help-eyebrow">${t('helpEyebrow')}</div>
      <h2>${t('helpTitle')}</h2>
      <p>${t('helpIntro')}</p>
    </header>
    <ol class="help-list">${HELP.map(h => `<li><div class="hl-t"><b>${esc(L(h.t))}</b><p>${esc(L(h.d))}</p></div>${h.href ? `<a class="hl-link" href="${h.href}" ${h.href.startsWith('tel:') ? '' : 'target="_blank" rel="noopener"'}>${h.href.startsWith('tel:') ? '📞 ' : ''}${esc(h.label)}${h.href.startsWith('tel:') ? '' : ' ↗'}</a>` : ''}</li>`).join('')}</ol>
    <p class="help-note">${t('helpNote')}</p>
    <div class="cta" style="margin-top:14px"><button class="btn btn-ghost btn-sm" data-go="home">← ${t('back')}</button></div>
  </div>`;
}

S.home = home;
S.startFull = () => { resetRun(); S.quick = false; go(check, 'pre'); };
// ---------- boot ----------
setLang(S.lang);
resetRun();
if (params.get('mode') === 'quick') { S.quick = true; S.speed = 1; go(play); }
else if (params.get('mode') === 'help') go(help);
else if (params.get('mode') === 'embed') go(renderEmbed);
else if (params.get('mode') === 'demo') { S.demo = true; S.speed = 10; go(play); }
else go(home);
