import { S, t, L, esc, $, fmt, afterCon, setKeys, stageBar } from './app.js';
import { TACTICS, CON_ROUNDS, LEVERS, ASHA } from './data.js';

const PAY_AT = 55;   // she only sends money once trust is at least this
const CHECK_AT = 50; // below this before the top-up, she asks her son and checks SEBI

export function renderCon() {
  const fresh = !S.conState;
  const st = S.conState || (S.conState = { round: 0, trust: 40, extracted: 0, used: [], log: [], over: false, exited: false, last: null });
  const app = $('#app');

  function badLine(k) {
    if (k === 'slots') return ASHA.bad[0];
    if (k === 'sunk') return st.extracted ? ASHA.bad[2] : ASHA.bad[1];
    if (k === 'proof') return ASHA.bad[3];
    return ASHA.bad[2];
  }

  function draw() {
    const r = CON_ROUNDS[st.round];
    const last = st.last;
    app.innerHTML = `<div class="page page-wide page-con">
      ${stageBar('con')}
      <div class="bs-head"><div><div class="eyebrow" style="color:var(--op)">${t('conEyebrow')}</div><h2>${t('conTitle')}</h2>
        <p class="muted con-intro">${t('conIntro')}</p></div>
        ${st.over ? '' : `<div class="con-moves" aria-hidden="true">${CON_ROUNDS.map((_, k) => `<i class="${k < st.round ? 'done' : k === st.round ? 'on' : ''}"></i>`).join('')}</div>`}</div>
      <div class="con">
        <div class="card asha-card">
          <div class="asha"><div class="av" aria-hidden="true">👩🏽‍🏫</div><div><b>Asha aunty, 62</b><div class="muted" style="font-size:.85rem">FD ₹3,00,000 · Lead #5208</div></div></div>
          <div class="trust-row"><span>${t('trust')}</span><b>${st.trust}%</b></div>
          <div class="meter" role="meter" aria-valuenow="${st.trust}" aria-valuemin="0" aria-valuemax="100" aria-label="${t('trust')}"><i style="width:${st.trust}%"></i></div>
          ${last && !st.over ? `<div class="con-delta"><span class="${last.d >= 0 ? 'up' : 'down'}">${t('trust')} ${last.d >= 0 ? '+' : ''}${last.d}</span>${last.got ? `<span class="up">+${fmt(last.got)}</span>` : last.d > 0 && !st.exited ? `<span class="muted">${t('conMeh')}</span>` : ''}${last.ev ? `<span class="down">${t('conEvent')} ${last.ev}</span>` : ''}</div>` : ''}
          <div class="chat con-chat" id="conChat" aria-live="polite">
            ${st.log.map(m => m.from === 'sys' ? `<div class="sysmsg">⚠️ ${esc(m.text)}</div>` : m.from === 'op'
              ? `<div class="msg you"><div class="bub" style="background:#3a2a10">${esc(m.text)}</div></div>`
              : `<div class="msg"><div class="bub"><div class="who" style="color:#f687b3">Asha aunty</div>${esc(m.text)}</div></div>`).join('') || `<div class="sysmsg">${esc(L({ en: 'Asha joined the group from a Facebook ad.', hi: 'Asha aunty Facebook ad se group mein judi.' }))}</div>`}
          </div>
        </div>
        <div class="console con-console">
          ${st.over ? reveal() : `
          <div class="con-top"><span class="rec" aria-hidden="true"></span>${t('consoleT')}<span class="con-clock">Lead #5208</span></div>
          <div class="con-kpis"><div class="cbox"><h4>${t('move')} ${st.round + 1} / 4 · ${esc(L(r.stage))}</h4><div class="goal">${esc(L(r.goal))}</div></div>
          <div class="cbox"><h4>${t('extracted')}</h4><div class="extracted">${fmt(st.extracted)}</div></div></div>
          <div class="levers">${Object.entries(LEVERS).map(([k, v], n) => `<button class="lever" data-k="${k}" style="--c:${TACTICS[v.tactic].color}"><span class="lv-dot" aria-hidden="true"></span><span>${esc(L(v))}<small class="lever-t">${esc(L(TACTICS[v.tactic]))}</small></span><span class="kbd k">${n + 1}</span></button>`).join('')}</div>`}
        </div>
      </div></div>`;
    const chat = $('#conChat'); chat.scrollTop = chat.scrollHeight;
    if (st.over) {
      $('#conNext').onclick = afterCon;
      $('#conNext').focus({ preventScroll: true });
      setKeys(e => { if (e.key === 'Enter') { e.preventDefault(); afterCon(); } });
      return;
    }
    const btns = [...app.querySelectorAll('.lever')];
    btns.forEach(b => b.onclick = () => pull(b.dataset.k));
    setKeys(e => { const n = +e.key; if (n >= 1 && n <= btns.length) btns[n - 1].click(); });
  }

  function pull(k) {
    if (st.over) return;
    const r = CON_ROUNDS[st.round];
    let [dTrust, take] = r.effects[k];
    // Urgency works on people who already trust you; it backfires on people who don't.
    if (k === 'slots' && st.round > 0 && st.trust >= 70) { dTrust = 10; take = Math.round(Math.max(...Object.values(r.effects).map(e => e[1])) * 0.6 / 1000) * 1000; st.urgencyWorked = true; }
    st.trust = Math.max(0, Math.min(100, st.trust + dTrust));
    st.used.push(k); (st.deltas ||= []).push(dTrust);
    st.log.push({ from: 'op', text: L(LEVERS[k].said) });
    let got = 0;
    if (st.trust < 30 || (st.round === 1 && st.trust < CHECK_AT)) {
      st.log.push({ from: 'asha', text: L(ASHA.exit) });
      st.exited = true; st.over = true;
    } else {
      const good = dTrust > 0;
      got = good && st.trust >= PAY_AT ? take : 0;
      st.extracted += got;
      st.log.push({ from: 'asha', text: L(!good ? badLine(k) : got || st.round === 0 ? ASHA.good[st.round] : ASHA.meh) });
      st.round++;
      if (st.round >= CON_ROUNDS.length) st.over = true;
      const ev = CON_ROUNDS[st.round]?.event;
      if (ev && !st.over) { st.trust = Math.max(0, st.trust + ev.trust); st.log.push({ from: 'sys', text: L(ev.text) }); st.evD = ev.trust; }
    }
    st.last = { d: dTrust, got, ev: st.evD || 0 }; st.evD = 0;
    S.con = { extracted: st.extracted, exited: st.exited, levers: st.used };
    draw();
  }

  function reveal() {
    const uniq = [...new Set(st.used.map(k => LEVERS[k].tactic))];
    const worst = st.used.map((k, i) => ({ k, i, d: st.deltas?.[i] ?? CON_ROUNDS[i]?.effects[k]?.[0] ?? 0 })).filter(x => x.d < 0).sort((a, b) => a.d - b.d)[0];
    const worstLine = worst ? `<div class="cbox"><h4>${t('conWorst')}</h4><div style="color:#fff;font-family:var(--font)">${esc(L(LEVERS[worst.k]))} · ${esc(L(CON_ROUNDS[worst.i].stage))}: ${t('trust')} ${worst.d}. ${t('conWorstWhy')}</div></div>` : '';
    const urgLine = st.urgencyWorked ? `<div class="cbox"><h4>${t('conUrgT')}</h4><div style="color:#fff;font-family:var(--font)">${t('conUrg')}</div></div>` : '';
    return `<div class="cbox"><h4>${st.exited ? '🛑' : '💸'} ${t('extracted')}: ${fmt(st.extracted)}</h4>
        <div style="color:#fff;font-family:var(--font)">${st.exited ? (st.extracted ? t('conExitLate')(fmt(st.extracted)) : t('conExit')) : t('conDone')(fmt(st.extracted))}</div></div>${worstLine}${urgLine}
      <div style="font-family:var(--font);color:var(--text)"><h3 style="font-size:1.05rem;margin:6px 0">${t('conRevealT')}</h3>
        <div class="reveal-list">${uniq.map(k => `<div class="reveal-item" style="--c:${TACTICS[k].color}"><b>${esc(L(TACTICS[k]))}</b><p>${esc(L(TACTICS[k].flag))}</p><p class="c">✓ ${esc(L(TACTICS[k].counter))}</p></div>`).join('')}</div>
        <button class="btn btn-primary" id="conNext" style="margin-top:16px">${S.quick ? t('toResults') : t('toPost')} <span class="kbd">↵</span></button></div>`;
  }

  if (fresh) S.con = null;
  draw();
}
