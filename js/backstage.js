import { S, t, L, esc, $, fmt, go, msgHTML, afterCon, setKeys, stageBar } from './app.js';
import { TACTICS, PEOPLE, STAGES } from './data.js';
import { renderCon } from './runcon.js';

const FUNNEL = [['Leads', 1000], ['Engaged', 420], ['Deposited', 120], ['Topped up', 61], ['Paid “tax”', 38], ['Paid recovery', 9]];
const STEP_OF = { stay: 1, askreg: 1, dep10: 2, dep2: 2, top: 3, pay: 4, pay2: 4, payRec: 5 };

export function renderBackstage() {
  const items = S.timeline.filter(x => x.kind !== 'choice');
  if (!items.length) return go(renderCon);
  let i = 0, timer = null;
  const resume = S.bsIndex != null;
  const hookPos = S.hookIdx != null ? items.findIndex(x => x.idx === S.hookIdx) : -1;
  const firstMoney = items.find(x => x.money && !x.ghost);
  const nextLabel = S.quick || S.demo ? t('toResults') : t('runCon');

  const app = $('#app');
  app.innerHTML = `<div class="page page-wide page-bs">
    ${stageBar('backstage')}
    <div class="bs-head"><div><div class="eyebrow" style="color:var(--op)">${t('bsEyebrow')}</div><h2>${t('bsTitle')}</h2></div>
      <div class="bs-head-r"><p class="recon">${t('bsRecon')}</p><p class="bs-hint">▶ ${t('bsHint')}</p></div></div>
    <div class="bs-body">
    <div class="split" id="split" data-view="chat">
      <div class="pane pane-chat"><div class="pane-k"><i aria-hidden="true"></i>${t('bsYouSaw')}</div>
      <div class="phone"><div class="screen"><div class="notch"></div>
        <div class="phead"><div class="gavatar">💎</div><div><b>Kuber Wealth Circle</b><small>${t('members')}</small></div></div>
        <div class="mstrip" id="mstrip" aria-hidden="true"></div>
        <div class="chat" id="bsChat"></div></div></div></div>
      <div class="pane pane-op"><div class="pane-k"><i aria-hidden="true"></i>${t('bsTheyRan')}</div>
      <div class="console" id="console"></div></div>
    </div>
      <div class="tl-sticky"><div class="tl-controls">
        <button class="btn btn-op btn-sm" id="tlPlay"></button>
        <button class="btn btn-ghost btn-sm" id="tlPrev" aria-label="Previous">◀</button>
        <button class="btn btn-ghost btn-sm" id="tlNext" aria-label="Next">▶</button>
        <span class="muted" id="tlPos"></span>
        <div class="tl-wrap">
          <div class="markers" id="markers"></div>
          <input type="range" id="scrub" min="0" max="${items.length - 1}" value="0" aria-label="Timeline">
        </div>
        <span class="seg view-toggle" role="group" aria-label="View"><button data-view="chat" aria-pressed="true">${t('tabChat')}</button><button data-view="console" aria-pressed="false">Console</button></span>
        ${hookPos >= 0 ? `<button class="btn btn-ghost btn-sm" id="tlHook" aria-label="Hook" title="Hook"><span aria-hidden="true">●</span><span class="lbl"> Hook</span></button>` : ''}
      </div></div>
    </div>
    <div class="card timeline">
      <div class="legend">${Object.entries(TACTICS).map(([, v]) => `<span style="--c:${v.color}">${esc(L(v))}</span>`).join('')}<span style="--c:var(--danger)">Hook</span></div>
      <div class="hook-card"><span class="hk-ico" aria-hidden="true">🎣</span><div id="hookText"></div></div>
      <p class="recon recon-low">${t('bsRecon')}</p>
      <div class="bs-next"><button class="btn btn-op" id="toCon">${nextLabel}</button></div>
    </div></div>`;

  const markers = $('#markers');
  markers.innerHTML = items.map((x, n) => {
    const pos = items.length > 1 ? (n / (items.length - 1)) * 100 : 0;
    if (n === hookPos) return `<button class="marker hook" style="left:${pos}%" data-n="${n}" title="Hook"></button>`;
    if (!x.tactics?.length) return '';
    return `<button class="marker" style="left:${pos}%;background:${TACTICS[x.tactics[0]].color}" data-n="${n}" title="${esc(x.tactics.map(k => L(TACTICS[k])).join(', '))}"></button>`;
  }).join('');
  markers.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { stop(); set(+b.dataset.n); });

  if (hookPos >= 0) {
    const h = items[hookPos];
    const who = h.from === 'app' ? 'NovaGain Pro' : PEOPLE[h.from]?.name + (PEOPLE[h.from]?.bot ? ` (${PEOPLE[h.from].bot})` : '');
    $('#hookText').innerHTML = `<b>${esc(t('hookYes')(h.time, who, fmt(firstMoney.amount)))}</b><div class="muted" style="font-size:.9rem;margin-top:4px">“${esc(L(h.text))}”</div>`;
    $('#tlHook').onclick = () => { stop(); set(hookPos); };
  } else $('#hookText').textContent = t('hookNone');

  function consoleState(n) {
    const upto = items.slice(0, n + 1);
    const cur = items[n];
    let stage = 'Lure', bal = null;
    for (const x of upto) { if (x.op?.stage) stage = x.op.stage; if (x.op?.balance != null) bal = x.op.balance; }
    const logs = upto.filter(x => x.op?.log).slice(-8).map(x => `[${x.time || '--:--'}] ${x.op.log}`);
    const lastIdx = cur.idx;
    let step = 0, ghost = false, sent = 0, left = false, reported = false; const checks = [];
    for (const x of S.timeline) {
      if (x.idx > lastIdx) break;
      if (x.kind === 'choice') { if (x.choice === 'leave') left = true; if (x.choice === 'report' && !x.ghost) reported = true; if (x.choice === 'wd1' && !x.ghost) sent -= 1000; const ck = { askreg: 'reg', chkApp: 'app', chkUpi: 'upi', chkTax: 'tax' }[x.choice]; if (ck && !x.ghost && !checks.includes(ck)) checks.push(ck); if (STEP_OF[x.choice]) step = Math.max(step, STEP_OF[x.choice]); if (x.ghost) ghost = true; }
      if (x.money && !x.ghost) sent += x.amount;
    }
    return { stage, bal, logs, cur, step, ghost, sent, left, reported, checks };
  }

  function renderConsole(n) {
    const c = consoleState(n);
    const si = STAGES.indexOf(c.stage);
    const bots = Object.entries(PEOPLE).filter(([, p]) => p.bot);
    $('#console').innerHTML = `
      <div class="con-top wide"><span class="rec" aria-hidden="true"></span>${t('consoleT')}<span class="con-clock">${esc(c.cur.time || '--:--')}</span></div>
      <div class="cbox wide"><h4>${t('stage')}</h4><div class="stage-track">${STAGES.map((s, k) => `<span class="${k === si ? 'on' : k < si ? 'past' : ''}">${s}</span>`).join('')}</div></div>
      <div class="cbox wide"><h4>${c.ghost ? t('overrideGhost') : t('override')}</h4>
        <div class="override"><div class="field ${c.cur.op?.balance != null ? 'typing' : ''}">${c.bal != null ? fmt(c.bal) : '—'}</div></div>
        <small>${t('overrideHint')}</small></div>
      <div class="cbox wide oplog"><h4>${t('opLog')}</h4><div class="log">${c.logs.slice(-4).map(l => `<div>${esc(l)}</div>`).join('')}</div></div>
      <div class="cbox"><h4>${t('botFarm')}</h4><div class="bots">${bots.map(([k, p]) => `<div class="${c.cur.from === k ? 'fire' : ''}"><i></i><span>${p.bot} · ${esc(p.name)}</span></div>`).join('')}</div></div>
      <div class="cbox"><h4>${t('victimT')}</h4><div class="victim">
        <div>${t('vHeld')}: <b style="color:#fff">${fmt(Math.max(0, c.sent))}</b></div>
        <div>${t('vStatus')}: ${c.left ? t('vLeft') : c.reported ? t('vReported') : (c.stage === 'Exit' || c.stage === 'Recovery') && c.sent > 0 ? t('vExtracted') : t('vActive')}</div>
        <div>${t('vChecks')}: ${c.checks.length ? c.checks.map(k => t('vCheck_' + k)).join(', ') : t('vNone')}</div>
        ${c.ghost ? `<div style="color:var(--op)">👻 ${t('vGhost')}</div>` : ''}</div></div>
      <div class="cbox"><h4>${t('funnelT')}</h4><div class="funnel">${FUNNEL.map(([, v], k) => [t('funnel')[k], v]).map(([name, v], k) => `<div class="${k === c.step && !c.ghost && !c.left ? 'you' : ''}"><span>${name}</span><span class="bar"><i style="width:${v / 10}%"></i></span><span>${v}${k === c.step && !c.ghost && !c.left ? ' ◀' : ''}</span></div>`).join('')}</div></div>`;
    const log = $('#console .log'); if (log) log.scrollTop = log.scrollHeight;
    const fire = PEOPLE[c.cur.from]?.bot;
    $('#mstrip').innerHTML = `<span>${c.stage.toUpperCase()}</span><span>${t('balShort')}: <b>${c.bal != null ? fmt(c.bal) : '—'}</b></span>${fire ? `<span class="fire">● ${fire}</span>` : ''}`;
  }

  function renderChat(n) {
    const chat = $('#bsChat');
    let shownGhost = false;
    chat.innerHTML = items.slice(0, n + 1).map((x, k) => {
      const note = x.ghost && !shownGhost ? (shownGhost = true, `<div class="sysmsg ghostnote">👻 ${esc(t('ghostFrom'))}</div>`) : '';
      return note + `<div class="${x.ghost ? 'ghosted-item' : ''}">${msgHTML(x, { tags: true, reveal: true, hl: k === hookPos })}</div>`;
    }).join('');
    chat.scrollTop = chat.scrollHeight;
  }

  function set(n) {
    i = Math.max(0, Math.min(items.length - 1, n));
    S.bsIndex = i;
    $('#scrub').value = i;
    $('#tlPos').textContent = `${i + 1} / ${items.length}${items[i].time ? ' · ' + items[i].time : ''}`;
    renderChat(i); renderConsole(i);
  }
  const playBtn = $('#tlPlay');
  function stop() { clearInterval(timer); timer = null; playBtn.textContent = '▶ ' + t('play'); }
  function start() {
    if (i >= items.length - 1) set(0);
    playBtn.textContent = '❚❚ ' + t('pause');
    timer = setInterval(() => { if (!document.body.contains(playBtn)) return clearInterval(timer); if (i >= items.length - 1) { stop(); if (S.demo) setTimeout(() => { if (document.body.contains(playBtn)) $('#toCon')?.click(); }, 2500); return; } set(i + 1); }, S.demo ? 650 : 1100);
  }
  playBtn.onclick = () => timer ? stop() : start();
  // size the panes so chat, console and the sticky timeline bar fit one screen
  const fit = () => {
    const split = $('#split'); const ph = $('#split .phone'); if (!ph) return window.removeEventListener('resize', fit);
    const mob = window.matchMedia('(max-width: 860px)').matches;
    const sticky = $('.tl-sticky')?.offsetHeight || 150;
    const ref = [ph, $('#console')].find(e => e.offsetParent) || split;
    const h = window.innerHeight - (ref.getBoundingClientRect().top + window.scrollY) - sticky - (mob ? 16 : 24);
    split.style.setProperty('--bsH', (mob ? Math.max(380, h) : Math.min(760, Math.max(460, h))) + 'px');
  };
  fit(); window.addEventListener('resize', fit);
  $('#tlPrev').onclick = () => { stop(); set(i - 1); };
  $('#tlNext').onclick = () => { stop(); set(i + 1); };
  $('#scrub').oninput = e => { stop(); set(+e.target.value); };
  app.querySelectorAll('.view-toggle [data-view]').forEach(b => b.onclick = () => {
    $('#split').dataset.view = b.dataset.view;
    app.querySelectorAll('.view-toggle [data-view]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  });
  $('#toCon').onclick = () => { stop(); S.bsIndex = null; S.conState = null; S.quick || S.demo ? afterCon() : go(renderCon); };

  setKeys(e => {
    if (e.target.id === 'scrub') return;
    if (e.key === 'ArrowRight') { stop(); set(i + 1); }
    if (e.key === 'ArrowLeft') { stop(); set(i - 1); }
    if (e.key === ' ') { e.preventDefault(); playBtn.click(); }
  });

  if (resume) { set(S.bsIndex); stop(); return; }
  set(S.demo && hookPos > 4 ? hookPos - 4 : 0);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) start(); else stop();
}
