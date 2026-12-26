// The website: home page and its sections. The simulation itself lives in app.js.
import { S, t, L, esc, $, setKeys } from './app.js';
import { SOURCES, TOOLS, STAGES, TACTICS, PEOPLE, DAY1, DAY2A } from './data.js';

const X = {
  // nav
  nav_scam: { en: 'The scam', hi: 'Scam kya hai' },
  nav_how: { en: 'How it works', hi: 'Kaise khelein' },
  nav_modes: { en: 'Ways to play', hi: 'Khelne ke tareeke' },
  nav_banks: { en: 'For banks', hi: 'Banks ke liye' },
  nav_checks: { en: 'Real checks', hi: 'Asli checks' },
  nav_evidence: { en: 'Evidence', hi: 'Saboot' },
  navPlay: { en: 'Play', hi: 'Khelo' },
  navLabel: { en: 'Sections', hi: 'Sections' },
  // hero
  viewYou: { en: 'What you see', hi: 'Aap kya dekhte ho' },
  viewOp: { en: 'What’s really happening', hi: 'Asal mein kya ho raha hai' },
  viewGroup: { en: 'Switch the preview between the member’s view and the operator’s view', hi: 'Preview ko member ke view aur operator ke view ke beech badlo' },
  typed: { en: 'Typed by the operator', hi: 'Operator ne type kiya' },
  realTrades: { en: 'Real trades', hi: 'Asli trades' },
  grounded: { en: 'Grounded in public advisories and research from', hi: 'Inke public advisories aur research pe based' },
  global: { en: 'The same “investment club” con runs worldwide, often called pig-butchering. This edition uses India’s rails (UPI, SEBI, 1930). The story, checks and helplines live in data files, so another country’s edition reuses the same engine.', hi: 'Yahi “investment club” con duniya bhar mein chalta hai, jise aksar pig-butchering kehte hain. Yeh edition India ke rails (UPI, SEBI, 1930) use karta hai. Kahani, checks aur helplines data files mein hain, isliye kisi aur desh ka edition wahi engine use kar sakta hai.' },
  // why band
  whyT: { en: 'Why this matters', hi: 'Yeh kyun zaroori hai' },
  why: [
    { n: '~76%', en: 'of what Indians lost to cyber fraud in 2025 went to investment fraud', hi: '2025 mein cyber fraud ke nuksaan ka itna hissa investment fraud mein gaya', src: 0, sl: 'MHA data · ThePrint' },
    { n: '7', en: 'stages in SEBI’s explainer of the fake trading app scam, from lure to “recovery”', hi: 'stage, SEBI ke fake trading app scam explainer mein, jaal se “recovery” tak', src: 2, sl: 'SEBI' },
    { n: '~90', en: 'members in a documented group scam outside India, many of them appearing automated', hi: 'members, India ke bahar ek documented group scam mein, jinme kai automated lagte the', src: 3, sl: 'Check Point' },
    { n: '21 days', hi_n: '21 din', en: 'how long scam-spotting gains held in Google’s ShieldUp! trial in India', hi: 'Google ke ShieldUp! trial (India) mein scam pehchaanne ka fayda itne din tak bana raha', src: 6, sl: 'Google Research' },
  ],
  source: { en: 'Source', hi: 'Source' },
  // scam
  scamEye: { en: 'How the scam works', hi: 'Scam kaise chalta hai' },
  scamT: { en: 'Seven stages. One script. Every stage is built to stop you from checking.', hi: 'Saat stage. Ek script. Har stage isliye bana hai ki aap check na karo.' },
  scamLede: { en: 'InnerCircle’s story follows the stages in SEBI’s explainer of the fake trading app scam. The chat looks like a community. Behind it, an operator works through a playbook.', hi: 'InnerCircle ki kahani SEBI ke fake trading app scam explainer ke stages pe chalti hai. Chat ek community jaisi dikhti hai. Peeche ek operator playbook ke hisaab se chalta hai.' },
  scamSrc: { en: 'Read SEBI’s explainer', hi: 'SEBI ka explainer padho' },
  stageNames: { en: STAGES, hi: ['Jaal', 'Bharosa', 'Deposit', 'Pump', 'Lock-in', 'Gayab', 'Recovery'] },
  stageText: [
    { en: 'An ad promises free stock lessons. You’re added to an invitation-only group with one admin and a crowd of members.', hi: 'Ek ad free stock lessons ka vaada karta hai. Aapko ek invitation-only group mein add kiya jaata hai, ek admin aur bahut saare members.', tac: ['reciprocity'] },
    { en: 'Free daily picks “hit target”. Members cheer and post profit screenshots. They can be bots or paid accounts.', hi: 'Free daily picks “target hit” karte hain. Members taaliyan bajaate hain aur profit screenshot daalte hain. Yeh bots ya paid accounts ho sakte hain.', tac: ['socialProof', 'fakeProof'] },
    { en: 'You’re “shortlisted” for VIP. Install an app from a private link and activate it by paying a personal-looking UPI ID.', hi: 'Aap VIP ke liye “shortlist” hote ho. Private link se app install karo aur ek personal jaise UPI ID pe paisa bhejkar activate karo.', tac: ['authority', 'scarcity'] },
    { en: 'The app’s balance climbs. A small withdrawal really works, to build trust. Then comes a “pre-IPO allotment” with a deadline tonight.', hi: 'App ka balance badhta hai. Ek chhota withdrawal sach mein aata hai, bharosa banane ke liye. Phir aaj raat ki deadline wala “pre-IPO allotment”.', tac: ['fakeProof', 'scarcity'] },
    { en: 'You try to withdraw. First, a 20% “profit tax” under a “new SEBI rule”. The rule is invented.', hi: 'Aap withdraw karte ho. Pehle 20% “profit tax”, “naye SEBI rule” ke naam pe. Woh rule jhootha hai.', tac: ['authority', 'sunkCost'] },
    { en: 'The group is deleted and the app stops loading. The balance was only a number on their server.', hi: 'Group delete ho jaata hai aur app khulna band. Balance sirf unke server pe ek number tha.', tac: [] },
    { en: 'A “recovery desk” offers to get your money back, for a fee. Same victim list, second bite.', hi: 'Ek “recovery desk” fees lekar paisa wapas dilaane ka vaada karta hai. Wahi victim list, doosra waar.', tac: ['authority', 'sunkCost'] },
  ],
  chartLabel: { en: 'Illustrative chart: the app’s balance rises through the stages and vanishes at the exit, while the money in your bank falls at every payment.', hi: 'Udaharan chart: app ka balance har stage pe badhta hai aur exit pe gayab ho jaata hai, jabki bank ka paisa har payment pe ghat-ta hai.' },
  lgApp: { en: 'What the app shows', hi: 'App kya dikhata hai' },
  lgBank: { en: 'What’s in your bank', hi: 'Aapke bank mein kya hai' },
  illus: { en: 'Illustrative, not data', hi: 'Sirf samjhane ke liye, data nahi' },
  // how
  howEye: { en: 'How InnerCircle works', hi: 'InnerCircle kaise kaam karta hai' },
  howT: { en: 'Live through the con in six minutes. Safely.', hi: 'Chhe minute mein poora con jee lo. Bina kisi khatre ke.' },
  howLede: { en: 'You play the target first. Then you watch your own chat from the operator’s side. Then you sit at the console yourself.', hi: 'Pehle aap target bante ho. Phir apni hi chat operator ki taraf se dekhte ho. Phir khud console pe baithte ho.' },
  howTime: ['60 s', '~3 min', '~1 min', '60 s'],
  howText: [
    { en: 'Four real-format messages, two scams and two genuine. A sure, right answer scores best, and false alarms count too.', hi: 'Chaar asli jaise messages, do scam aur do genuine. Pakka aur sahi jawab sabse zyada score karta hai, aur bekaar alarm bhi gine jaate hain.' },
    { en: 'Three in-game days in Kuber Wealth Circle with ₹1,00,000 of simulated savings. Every decision offers a check modelled on a real tool.', hi: 'Kuber Wealth Circle mein game ke teen din, ₹1,00,000 ki nakli bachat ke saath. Har faisle pe ek asli tool jaisa check milta hai.' },
    { en: 'Your chat replays beside the operator console: bots labelled, tactics tagged, and the field where your balance was typed.', hi: 'Aapki chat operator console ke saath replay hoti hai: bots ke label, tactics ke tag, aur woh field jahan aapka balance type hua.' },
    { en: 'You’re the operator. Your lead is Asha aunty, 62. Pull levers, watch her trust, and see one SEBI check beat them all.', hi: 'Ab aap operator ho. Aapki lead hai Asha aunty, 62. Levers chalao, unka bharosa dekho, aur dekho ki SEBI ka ek check sab pe bhaari hai.' },
  ],
  howAfter: { en: 'Then your results: what the app showed vs what you sent vs what came back, the checks that would have stopped it, and real helplines.', hi: 'Phir aapke results: app ne kya dikhaya, aapne kya bheja aur kya wapas aaya, kaunse check bacha sakte the, aur asli helplines.' },
  // modes
  modesEye: { en: 'Try it three ways', hi: 'Teen tareeke se khelo' },
  modesT: { en: 'Pick your run.', hi: 'Apna run chuno.' },
  modes: [
    { id: 'full', time: '6 min', name: { en: 'Full run', hi: 'Poora run' }, d: { en: 'Gut check, three days in the group, Backstage, run the con, then your results.', hi: 'Gut check, group mein teen din, Backstage, con chalao, phir aapke results.' }, b: { en: 'Start the full run', hi: 'Poora run shuru karo' }, tag: { en: 'Recommended', hi: 'Sabse achha' } },
    { id: 'parent', time: '3 min', name: { en: 'Parent mode', hi: 'Mummy-papa mode' }, d: { en: 'A Hinglish cut with no quizzes and no villain round: survive, Backstage, results. Made to send to family.', hi: 'Hinglish mein chhota version, bina quiz aur villain round ke: survive, Backstage, results. Ghar walon ko bhejne ke liye.' }, b: { en: 'Play in Hinglish', hi: 'Hinglish mein khelo' }, tag: { en: 'Hinglish', hi: 'Hinglish' } },
    { id: 'demo', time: '1 min', name: { en: 'Judge demo', hi: 'Judge demo' }, d: { en: 'Auto-plays a typical member’s choices, reaches Backstage in about 15 seconds, then ends on the results. No clicks needed.', hi: 'Ek aam member ke faisle auto-play hote hain, lagbhag 15 second mein Backstage, phir results. Koi click nahi.' }, b: { en: 'Watch the 1-minute auto-play', hi: '1 minute ka auto-play dekho' }, tag: { en: 'For judges', hi: 'Judges ke liye' } },
  ],
  link: { en: 'Link', hi: 'Link' },
  // banks
  bankEye: { en: 'Built for the payment moment', hi: 'Payment ke pal ke liye bana' },
  bankT: { en: 'The best moment to stop the con is the first payment.', hi: 'Con todne ka sabse achha pal pehla payment hai.' },
  bankLede: { en: 'Scam money moves through ordinary UPI transfers. InnerCircle teaches the checks SEBI built and the facts that decide whether money can be stopped, and the same replay can run inside a bank, broker or UPI app.', hi: 'Scam ka paisa aam UPI transfer se jaata hai. InnerCircle SEBI ke banaye checks aur woh baatein sikhata hai jinse tay hota hai ki paisa ruk sakta hai ya nahi, aur yahi replay bank, broker ya UPI app ke andar chal sakta hai.' },
  rails: [
    { k: '@valid', en: ['Validated UPI handles', 'SEBI-registered brokers and advisers collect money through “@valid” handles you can look up on SEBI Check.'], hi: ['Validated UPI handles', 'SEBI-registered brokers aur advisers “@valid” handle se paisa lete hain, jise SEBI Check pe dekh sakte ho.'] },
    { k: '✓', en: ['Verified broker apps', 'Since March 2026, registered brokers’ trading apps on Google Play carry a “Verified” label. A private-link app can show any balance.'], hi: ['Verified broker apps', 'March 2026 se Google Play pe registered brokers ke trading apps pe “Verified” label hota hai. Private link wala app koi bhi balance dikha sakta hai.'] },
    { k: '⇄', en: ['Rented mule accounts', 'A personal-looking handle is often a rented “mule” account, rotated every few days.'], hi: ['Kiraye ke mule accounts', 'Personal jaisa handle aksar kiraye ka “mule” account hota hai, jo har kuch din mein badalta hai.'] },
    { k: '₹?', en: ['Balances are just numbers', 'A fake app’s balance lives on someone’s server. Only money in your own bank is real.'], hi: ['Balance sirf number hai', 'Nakli app ka balance kisi ke server pe hota hai. Sirf apne bank ka paisa asli hai.'] },
  ],
  bankConcept: { en: 'The concept: a fictional bank app, DemoBank, pauses a first payment to a handle that is not SEBI-validated when it is above ₹5,000 or the note sounds like investing. It shows which signs fired and offers a 40-second replay of how the con unfolds, before the person decides.', hi: 'Concept: ek nakli bank app, DemoBank, aise handle ko pehla payment rokta hai jo SEBI-validated nahi, jab amount ₹5,000 se zyada ho ya note investment jaisa lage. Woh batata hai kaunse sign mile aur faisle se pehle con ka 40 second ka replay dikhata hai.' },
  bankHonest: { en: 'Simple rules to show the idea, not a fraud model. In a real bank its own risk signals decide when to pause; InnerCircle is what the person sees when they fire.', hi: 'Idea dikhane ke simple rules, fraud model nahi. Asli bank mein uske apne risk signals tay karte hain kab rokna hai; InnerCircle woh hai jo signal aane pe insaan dekhta hai.' },
  bankRbi: { en: 'RBI has proposed a one-hour hold on UPI and IMPS transfers above ₹10,000 (discussion paper, April 2026). A hold needs something on the screen that actually changes minds; plain warnings get tapped past. InnerCircle’s 40-second replay is built to be that screen.', hi: 'RBI ne ₹10,000 se upar ke UPI aur IMPS transfers pe ek ghante ka hold propose kiya hai (discussion paper, April 2026). Hold ke dauraan screen pe kuch aisa chahiye jo sach mein soch badle; saadi warning log tap karke aage badh jaate hain. InnerCircle ka 40 second ka replay wahi screen banne ke liye bana hai.' },
  bankCta: { en: 'Try the bank app concept', hi: 'Bank app concept aazmao' },
  mockTag: { en: 'Fictional bank · no payment is made', hi: 'Nakli bank · koi payment nahi hota' },
  mockPay: { en: 'Pay a new UPI ID', hi: 'Naye UPI ID ko pay karo' },
  mockUpi: { en: 'UPI ID', hi: 'UPI ID' }, mockAmt: { en: 'Amount', hi: 'Amount' }, mockNote: { en: 'Note', hi: 'Note' },
  mockPause: { en: 'Before you pay, a 40-second check', hi: 'Pay karne se pehle, 40 second ka check' },
  mockWhy: { en: 'Why we paused this payment', hi: 'Humne yeh payment kyun roka' },
  mockSig: [
    { en: 'First payment to this UPI ID', hi: 'Is UPI ID ko pehla payment' },
    { en: 'Not a SEBI-validated “@valid” handle', hi: 'SEBI-validated “@valid” handle nahi' },
    { en: 'Amount above ₹5,000', hi: '₹5,000 se zyada amount' },
    { en: 'Note uses investment words', hi: 'Note mein investment ke shabd' },
  ],
  mockWatch: { en: 'Watch the 40-second replay', hi: '40 second ka replay dekho' },
  mockCancel: { en: 'Cancel payment', hi: 'Payment cancel karo' },
  // checks
  chkEye: { en: 'What actually stops it', hi: 'Asal mein kya rokta hai' },
  chkT: { en: 'Four real checks the scam is built to stop you from doing.', hi: 'Chaar asli checks, jinhe rokne ke liye hi scam bana hai.' },
  chkLede: { en: 'In the game every check is simulated. These are the real tools. Use them before you send money to anyone new.', hi: 'Game mein har check simulated hai. Yeh asli tools hain. Kisi naye ko paisa bhejne se pehle inhe use karo.' },
  checks: [
    { tool: 2, en: ['Check the adviser', 'Find them on SEBI’s intermediary list, then contact them only through the details on SEBI’s record. A real registration number doesn’t mean the person messaging you is that adviser.'], hi: ['Adviser check karo', 'SEBI ki intermediary list pe dhoondo, aur sirf SEBI record wale contact se hi baat karo. Asli registration number ka matlab yeh nahi ki message karne wala wahi adviser hai.'] },
    { tool: 3, en: ['Check the UPI handle', 'Registered brokers and advisers use validated “@valid” handles. Look the handle up on SEBI Check before you pay.'], hi: ['UPI handle check karo', 'Registered brokers aur advisers validated “@valid” handle use karte hain. Pay karne se pehle SEBI Check pe handle dekho.'] },
    { tool: 4, en: ['Check the app', 'Look for SEBI’s “Verified” label on registered brokers’ apps on Google Play. Never install a trading app from a private link.'], hi: ['App check karo', 'Google Play pe registered brokers ke apps pe SEBI ka “Verified” label dekho. Private link se kabhi trading app install mat karo.'] },
    { tool: null, en: ['Never pay to withdraw', 'SEBI is a regulator and does not collect tax. A “pay first, then withdraw” demand is the final stage of this scam.'], hi: ['Withdraw ke liye kabhi pay mat karo', 'SEBI regulator hai, tax nahi leta. “Pehle pay karo, phir withdraw” wali maang is scam ka aakhri stage hai.'] },
  ],
  rule: { en: 'Rule of thumb', hi: 'Seedha niyam' },
  sentT: { en: 'Already sent money?', hi: 'Paisa bhej chuke ho?' },
  sentD: { en: 'Stop paying, then report as fast as you can.', hi: 'Paisa dena band karo, phir jitna jaldi ho sake report karo.' },
  call: { en: 'Call 1930', hi: '1930 pe call karo' },
  allSteps: { en: 'See every step', hi: 'Saare steps dekho' },
  // help strip
  helpT: { en: 'In a group like this right now?', hi: 'Abhi aise kisi group mein ho?' },
  helpD: { en: 'Don’t pay any “tax” or “fee” to unlock a withdrawal. Call 1930 as soon as you can and report at cybercrime.gov.in.', hi: 'Withdrawal unlock karne ke liye koi “tax” ya “fee” mat do. Jitna jaldi ho sake 1930 pe call karo aur cybercrime.gov.in pe report karo.' },
  helpB: { en: 'What to do now', hi: 'Abhi kya karein' },
  // evidence
  evEye: { en: 'Evidence and honesty', hi: 'Saboot aur imaandari' },
  evT: { en: 'What’s real, what’s simulated, and what we haven’t proven yet.', hi: 'Kya asli hai, kya simulated hai, aur kya abhi saabit nahi hua.' },
  srcT: { en: 'Sources', hi: 'Sources' },
  simT: { en: 'What’s simulated', hi: 'Kya simulated hai' },
  simD: { en: 'Every name, ticker, app, phone number and UPI handle is fictional or masked. Tickers are fictional because SEBI cautions against games built on real share prices. The operator console is a reconstruction based on Check Point’s research on a similar scam outside India and SEBI’s advisory; operator tools are illustrative.', hi: 'Har naam, share, app, phone number aur UPI handle nakli ya chhupa hua hai. Share nakli hain kyunki SEBI asli share prices pe bane games se saavdhaan karta hai. Operator console ek reconstruction hai, India ke bahar ke ek milte-julte scam pe Check Point ki research aur SEBI ki advisory pe based; operator tools sirf udaharan hain.' },
  studyT: { en: 'No user study yet', hi: 'Abhi user study nahi hui' },
  priorD: { en: 'Flintech / FinSim, Google’s ShieldUp!, Cambridge’s Bad News and FINRA’s Con ’Em If You Can came first. InnerCircle goes deep on one long con, replays your own run from the operator’s console and adds a playable villain round. It complements WhatsApp and SEBI’s Scam Alert: the alert flags a message; this trains the person before the message arrives.', hi: 'Flintech / FinSim, Google ka ShieldUp!, Cambridge ka Bad News aur FINRA ka Con ’Em If You Can pehle aaye. InnerCircle ek lambe con pe gehraai se jaata hai, aapka run operator ke console se replay karta hai aur ek villain round jodta hai. Yeh WhatsApp aur SEBI ke Scam Alert ke saath kaam karta hai: alert message ko flag karta hai; yeh message aane se pehle insaan ko taiyaar karta hai.' },
  privT: { en: 'Private by design', hi: 'Shuru se private' },
  privD: { en: 'No accounts, no analytics, no backend, no API keys. Nothing you do leaves your browser. Results export as a JSON file that stays on your device.', hi: 'Koi account, analytics, backend ya API key nahi. Aapka kuch bhi browser se bahar nahi jaata. Results ek JSON file mein aapke device pe hi rehte hain.' },
  // final + footer
  finalT: { en: 'Three days. ₹1,00,000. Try to keep it.', hi: 'Teen din. ₹1,00,000. Bachaa ke dikhao.' },
  finalD: { en: 'Six minutes, no sign-up, nothing leaves your browser.', hi: 'Chhe minute, koi sign-up nahi, kuch bhi browser se bahar nahi jaata.' },
  tagline: { en: 'Survive a stock-tip scam. Then run one.', hi: 'Stock-tip scam se bacho. Phir khud chalao.' },
  built: { en: 'Built for the Global FinTech Innovation Challenge 2026: fraud prevention and financial literacy.', hi: 'Global FinTech Innovation Challenge 2026 ke liye bana: fraud se bachaav aur financial literacy.' },
  fict: { en: 'Fictional names. No real money. Nothing leaves your browser.', hi: 'Naam nakli. Paisa nakli. Kuch bhi browser se bahar nahi jaata.' },
  fExplore: { en: 'Explore', hi: 'Dekho' }, fPlay: { en: 'Play', hi: 'Khelo' }, fHelp: { en: 'Help and method', hi: 'Madad aur tareeka' },
  licence: { en: 'MIT licence', hi: 'MIT licence' },
  backTop: { en: 'Back to top', hi: 'Upar jao' },
};
const x = k => L(X[k]);
const NAV = ['scam', 'how', 'modes', 'banks', 'checks', 'evidence'];
const reduced = () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// ---------- header nav (static markup in index.html) ----------
function paintNav(lang) {
  const pick = o => o[lang] ?? o.en;
  const nav = document.getElementById('siteNav'); if (!nav) return;
  nav.setAttribute('aria-label', pick(X.navLabel));
  nav.querySelectorAll('[data-nav]').forEach(a => { const o = X['nav_' + a.dataset.nav]; if (o) a.textContent = pick(o); });
  const p = document.querySelector('#navPlay span'); if (p) p.textContent = pick(X.navPlay);
}
function scrollToId(id) {
  const el = document.getElementById(id); if (!el) return;
  el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  const h = el.querySelector('h1, h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
document.addEventListener('click', e => {
  const a = e.target.closest?.('a[data-nav], a[data-jump]');
  if (a) {
    e.preventDefault();
    const id = a.dataset.nav || a.dataset.jump;
    if (!document.querySelector('#app > .site')) { document.querySelector('.brand')?.click(); requestAnimationFrame(() => scrollToId(id)); }
    else scrollToId(id);
    return;
  }
  if (e.target.closest?.('#navPlay')) {
    const s = document.getElementById('startFull');
    if (s) s.click(); else { document.querySelector('.brand')?.click(); setTimeout(() => document.getElementById('startFull')?.click(), 0); }
  }
  const l = e.target.closest?.('[data-lang]'); if (l) paintNav(l.dataset.lang);
});

// ---------- section markup ----------
const head = (eye, title, lede, tone = '') => `<header class="s-head rv">
  <p class="s-eye ${tone}">${eye}</p><h2>${title}</h2>${lede ? `<p class="s-lede">${lede}</p>` : ''}</header>`;
const tacChips = keys => keys.map(k => `<span class="s-tac" style="--c:${TACTICS[k].color}">${esc(L(TACTICS[k]))}</span>`).join('');
const srcLink = (i, label) => `<a href="${SOURCES[i][1]}" target="_blank" rel="noopener">${label}<span class="sr"> (opens in a new tab)</span></a>`;

const HERO_MSGS = [DAY1[2], DAY1[3], DAY1[6], DAY2A[2], DAY2A[3]];
function heroViz() {
  const bubble = ev => {
    const p = PEOPLE[ev.from];
    const shot = ev.img ? `<div class="s-shot"><span>${ev.img.ticker} · P&amp;L</span><b>+₹${ev.img.amount.toLocaleString('en-IN')} ▲</b><em>${x('typed')}</em></div>` : '';
    return `<div class="s-b"><div class="s-who"><span style="color:${p.color}">${esc(p.name)}</span>${p.bot ? `<span class="s-bot">${p.bot}</span>` : p.admin ? '<span class="s-adm">admin</span>' : ''}</div>
      <div class="s-txt">${esc(L(ev.text)).replace(/\n/g, '<br>')}</div>${shot}<div class="s-tacs">${tacChips(ev.tactics)}</div></div>`;
  };
  const bots = ['deepak', 'meena', 'sanjay', 'farah', 'rahul'];
  return `<div class="s-viz rv" id="heroViz" data-view="you">
    <div class="s-viz-bar" role="group" aria-label="${esc(x('viewGroup'))}">
      <button type="button" data-v="you" aria-pressed="true">${x('viewYou')}</button>
      <button type="button" data-v="op" aria-pressed="false">${x('viewOp')}</button>
    </div>
    <div class="s-stage" aria-hidden="true">
      <div class="s-console">
        <div class="s-c-top"><span class="s-dots"><i></i><i></i><i></i></span>OPERATOR CONSOLE<span class="s-live">● LIVE</span></div>
        <div class="s-c-lbl">${t('stage')}</div>
        <div class="s-track">${STAGES.map((s, i) => `<span class="${i < 2 ? 'done' : i === 2 ? 'on' : ''}">${s}</span>`).join('')}</div>
        <div class="s-c-lbl">${t('botFarm')}</div>
        <div class="s-farm">${bots.map((b, i) => `<div><span>${PEOPLE[b].bot}</span><span>${esc(PEOPLE[b].name)}</span><i class="${i < 3 ? 'on' : ''}"></i></div>`).join('')}</div>
        <div class="s-c-lbl">${t('override')}</div>
        <div class="s-override">₹14,860<span class="s-caret">▍</span></div>
        <div class="s-c-row"><span>${x('realTrades')}</span><b>0</b></div>
        <div class="s-c-lbl">${t('opLog')}</div>
        <div class="s-log">${HERO_MSGS.slice(2).map(ev => `<p>› ${esc(ev.op.log)}</p>`).join('')}</div>
      </div>
      <div class="s-phone"><div class="s-notch"></div>
        <div class="s-ph-head"><span class="s-gav">💎</span><span><b>Kuber Wealth Circle</b><small>${t('members')}</small></span></div>
        <div class="s-chat">${HERO_MSGS.map(bubble).join('')}<div class="s-b s-me">${L({ en: 'Is this safe? 🤔', hi: 'Yeh safe hai? 🤔' })}</div></div>
        <div class="s-input">${L({ en: 'Message', hi: 'Message' })}</div>
      </div>
    </div>
  </div>`;
}

function stageChart() {
  // illustrative shapes only; no data. x = centre of each of the 7 stage columns
  const X7 = i => i * 100 + 50;
  const bank = [30, 30, 62, 88, 108, 108, 124];
  return `<figure class="s-chart rv" role="img" aria-label="${esc(x('chartLabel'))}">
    <svg viewBox="0 0 700 140" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs><linearGradient id="gApp" x1="0" x2="1"><stop offset="0" stop-color="#ffb020"/><stop offset="1" stop-color="#ff8593"/></linearGradient></defs>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${X7(i)}" x2="${X7(i)}" y1="8" y2="136" class="s-grid"/>`).join('')}
      <path d="M${X7(2)},104 L${X7(3)},58 L${X7(4)},18" class="s-ln-app"/>
      <path d="M${X7(4)},18 L${X7(5)},136" class="s-ln-app s-crash"/>
      <path d="${bank.map((y, i) => `${i ? 'L' : 'M'}${X7(i)},${y}`).join(' ')}" class="s-ln-bank"/>
    </svg>
    <div class="s-ticks" aria-hidden="true">${L(X.stageNames).map((n, i) => `<span><b>${String(i + 1).padStart(2, '0')}</b> <i>${esc(n)}</i></span>`).join('')}</div>
    <figcaption><span class="s-lg s-lg-app">${x('lgApp')}</span><span class="s-lg s-lg-bank">${x('lgBank')}</span><span class="s-illus">${x('illus')}</span></figcaption>
  </figure>`;
}

function mock() {
  return `<div class="s-bank rv" aria-hidden="true">
    <div class="s-bank-tag">${x('mockTag')}</div>
    <div class="s-bank-phone">
      <div class="s-bank-h"><b>DemoBank</b><span>${x('mockPay')}</span></div>
      <div class="s-bank-body">
        <div class="s-f"><small>${x('mockUpi')}</small><span class="mono">novagain.settle@okpay</span></div>
        <div class="s-f"><small>${x('mockAmt')}</small><span class="big">₹10,000</span></div>
        <div class="s-f"><small>${x('mockNote')}</small><span>VIP activation</span></div>
      </div>
      <div class="s-sheet">
        <div class="s-sheet-h"><span class="s-pause">II</span><b>${x('mockPause')}</b></div>
        <small>${x('mockWhy')}</small>
        <ul>${X.mockSig.map(s => `<li>${L(s)}</li>`).join('')}</ul>
        <div class="s-sheet-b"><span class="s-bb">▶ ${x('mockWatch')}</span><span class="s-bb ghost">${x('mockCancel')}</span></div>
      </div>
    </div>
  </div>`;
}

const ICONS = [
  '<path d="M4 12h4l2-6 4 12 2-6h4"/>',
  '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10 6h4M9 11h6M9 15h4"/>',
  '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  '<path d="M4 6h16v10H4z"/><path d="M8 20h8M12 16v4M7 10l2 2 3-3"/>',
];
const icon = i => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[i]}</svg>`;

export function renderHome(act) {
  const app = $('#app');
  const st = t('steps');
  paintNav(S.lang);
  app.innerHTML = `<div class="site">
  <section class="s-hero" aria-labelledby="heroTitle">
    <div class="s-wrap s-hero-grid">
      <div class="s-hero-copy rv">
        <p class="s-eye">${t('eyebrow')}</p>
        <h1 id="heroTitle">${t('heroTitle').replace(/(stock-tip)/, '<span class="s-nw">$1</span>')}</h1>
        <p class="s-hero-lede">${t('heroLede')}</p>
        <div class="s-stat"><b>₹22,495 cr</b><span>${t('statText')} ${srcLink(0, t('statSrc'))}</span></div>
        <div class="s-cta">
          <button class="btn btn-primary s-btn-lg" id="startFull">${t('start')} <span class="kbd">↵</span></button>
          <button class="btn btn-ghost s-btn-lg" id="startQuick">${t('quick')}</button>
        </div>
        <p class="s-note">${t('quickNote')}</p>
        <div class="s-pills">
          <button class="s-pill amber" id="startDemo"><span aria-hidden="true">▶</span> ${t('demoLink')}</button>
          <button class="s-pill green" id="embedBtn"><span aria-hidden="true">🏦</span> ${t('embedCta')}</button>
          <button class="s-pill red" id="helpNow"><span aria-hidden="true">🆘</span> ${t('helpCta')}</button>
        </div>
      </div>
      ${heroViz()}
    </div>
    <div class="s-wrap s-grounded rv"><span>${x('grounded')}</span><b>SEBI</b><b>MHA · ThePrint</b><b>Google Research</b><b>Check Point</b></div>
    <p class="s-wrap s-global rv">${x('global')}</p>
  </section>

  <section class="s-why" aria-labelledby="whyT">
    <div class="s-wrap">
      <h2 class="s-mini-h" id="whyT">${x('whyT')}</h2>
      <ul class="s-figs">${X.why.map((f, i) => `<li class="rv" style="--i:${i}"><b>${S.lang === 'hi' && f.hi_n ? f.hi_n : f.n}</b><span>${L(f)}</span><small>${x('source')}: ${srcLink(f.src, f.sl)}</small></li>`).join('')}</ul>
    </div>
  </section>

  <section class="s-sec" id="scam" aria-labelledby="scamT">
    <div class="s-wrap">
      ${head(x('scamEye'), `<span id="scamT">${x('scamT')}</span>`, `${x('scamLede')} ${srcLink(2, x('scamSrc') + ' ↗')}`, 'red')}
      ${stageChart()}
      <ol class="s-stages">${STAGES.map((s, i) => `<li class="rv" style="--i:${i};--k:${i / 6}">
        <span class="s-num">${String(i + 1).padStart(2, '0')}</span>
        <h3>${esc(L(X.stageNames)[i])}${S.lang === 'hi' && L(X.stageNames)[i] !== s ? ` <small>${s}</small>` : ''}</h3>
        <p>${L(X.stageText[i])}</p>
        <div class="s-tacs">${tacChips(X.stageText[i].tac)}</div></li>`).join('')}</ol>
    </div>
  </section>

  <section class="s-sec s-alt" id="how" aria-labelledby="howT">
    <div class="s-wrap">
      ${head(x('howEye'), `<span id="howT">${x('howT')}</span>`, x('howLede'))}
      <ol class="s-steps">${st.map(([n, a, b], i) => `<li class="rv s-step-${i}" style="--i:${i}">
        <div class="s-step-top"><span class="s-ico">${icon(i)}</span><span class="s-time">${X.howTime[i]}</span></div>
        <span class="s-num">${n}</span><h3>${a}</h3><p class="s-step-sub">${b}</p><p>${L(X.howText[i])}</p></li>`).join('')}</ol>
      <p class="s-after rv">${x('howAfter')}</p>
    </div>
  </section>

  <section class="s-sec" id="modes" aria-labelledby="modesT">
    <div class="s-wrap">
      ${head(x('modesEye'), `<span id="modesT">${x('modesT')}</span>`, '')}
      <div class="s-modes">${X.modes.map((m, i) => `<article class="s-mode s-mode-${m.id} rv" style="--i:${i}">
        <div class="s-mode-top"><span class="s-tag">${L(m.tag)}</span><span class="s-dur">${m.time}</span></div>
        <h3>${L(m.name)}</h3><p>${L(m.d)}</p>
        ${m.id === 'parent' ? `<p class="s-link"><span>${x('link')}:</span> <code>?lang=hi&amp;mode=quick</code></p>` : m.id === 'demo' ? `<p class="s-link"><span>${x('link')}:</span> <code>?mode=demo</code></p>` : ''}
        <button class="btn ${m.id === 'full' ? 'btn-primary' : m.id === 'demo' ? 'btn-op' : 'btn-ghost'} s-mode-btn" data-act="${m.id}">${L(m.b)} <span aria-hidden="true">→</span></button>
      </article>`).join('')}</div>
    </div>
  </section>

  <section class="s-sec s-fin" id="banks" aria-labelledby="bankT">
    <div class="s-wrap s-fin-grid">
      <div>
        ${head(x('bankEye'), `<span id="bankT">${x('bankT')}</span>`, x('bankLede'), 'blue')}
        <ul class="s-rails">${X.rails.map((r, i) => { const [a, b] = L(r); return `<li class="rv" style="--i:${i}"><span class="s-rk">${esc(r.k)}</span><div><h3>${a}</h3><p>${b}</p></div></li>`; }).join('')}</ul>
        <p class="s-concept rv">${x('bankConcept')}</p>
        <p class="s-honest rv">${x('bankRbi')}</p>
        <p class="s-honest rv">${x('bankHonest')}</p>
        <button class="btn btn-primary s-bank-btn rv" data-act="embed">${x('bankCta')} <span aria-hidden="true">→</span></button>
      </div>
      ${mock()}
    </div>
  </section>

  <section class="s-sec" id="checks" aria-labelledby="chkT">
    <div class="s-wrap">
      ${head(x('chkEye'), `<span id="chkT">${x('chkT')}</span>`, x('chkLede'), 'green')}
      <ol class="s-checks">${X.checks.map((c, i) => { const [a, b] = L(c); const tl = c.tool != null ? TOOLS[c.tool] : null; return `<li class="rv" style="--i:${i}">
        <span class="s-num">${String(i + 1).padStart(2, '0')}</span><h3>${a}</h3><p>${b}</p>
        ${tl ? `<a class="s-ext" href="${tl.href}" target="_blank" rel="noopener">${esc(L(tl))} ↗<span class="sr"> (opens in a new tab)</span></a>` : `<span class="s-rule">${x('rule')}</span>`}</li>`; }).join('')}</ol>
      <div class="s-sent rv">
        <div><h3>${x('sentT')}</h3><p>${x('sentD')}</p></div>
        <div class="s-sent-a">
          <a class="btn btn-ghost btn-sm" href="${TOOLS[0].href}">📞 ${x('call')}</a>
          <a class="btn btn-ghost btn-sm" href="${TOOLS[1].href}" target="_blank" rel="noopener">cybercrime.gov.in ↗<span class="sr"> (opens in a new tab)</span></a>
          <button class="btn btn-ghost btn-sm" data-act="help">${x('allSteps')} →</button>
        </div>
      </div>
    </div>
  </section>

  <section class="s-help" aria-labelledby="helpStripT">
    <div class="s-wrap"><div class="s-help-in rv">
      <span class="s-help-ico" aria-hidden="true">!</span>
      <div><h2 id="helpStripT">${x('helpT')}</h2><p>${x('helpD')}</p></div>
      <div class="s-help-a"><button class="btn s-btn-red" data-act="help">${x('helpB')} →</button><a class="s-help-call" href="tel:1930">${x('call')}</a></div>
    </div></div>
  </section>

  <section class="s-sec s-alt" id="evidence" aria-labelledby="evT">
    <div class="s-wrap">
      ${head(x('evEye'), `<span id="evT">${x('evT')}</span>`, '')}
      <div class="s-ev-grid">
        <div class="s-ev-src rv">
          <h3>${x('srcT')}</h3>
          <ol>${SOURCES.map(([s, h]) => `<li><a href="${h}" target="_blank" rel="noopener">${esc(s)}<span class="sr"> (opens in a new tab)</span></a></li>`).join('')}</ol>
          <button class="btn btn-ghost btn-sm" data-act="sources">${t('sourcesT')}</button>
        </div>
        <div class="s-ev-cards">
          <article class="rv"><h3>${x('simT')}</h3><p>${x('simD')}</p></article>
          <article class="rv s-warnc"><h3>${x('studyT')}</h3><p>${t('methodText')}</p></article>
          <article class="rv"><h3>${t('priorT')}</h3><p>${x('priorD')}</p></article>
          <article class="rv"><h3>${x('privT')}</h3><p>${x('privD')}</p></article>
        </div>
      </div>
    </div>
  </section>

  <section class="s-final" aria-labelledby="finalT">
    <div class="s-wrap s-final-in rv">
      <h2 id="finalT">${x('finalT')}</h2><p>${x('finalD')}</p>
      <div class="s-cta"><button class="btn btn-primary s-btn-lg" data-act="full">${t('start')} →</button><button class="btn btn-ghost s-btn-lg" data-act="quick">${t('quick')}</button></div>
    </div>
  </section>

  <footer class="s-foot">
    <div class="s-wrap s-foot-grid">
      <div class="s-foot-brand"><p class="s-fb"><span class="logo" aria-hidden="true"></span>InnerCircle</p><p>${x('tagline')}</p><p class="s-small">${x('built')}</p></div>
      <nav aria-label="${esc(x('fExplore'))}"><h2>${x('fExplore')}</h2><ul>${NAV.map(n => `<li><a href="#${n}" data-jump="${n}">${x('nav_' + n)}</a></li>`).join('')}</ul></nav>
      <div><h2>${x('fPlay')}</h2><ul>
        <li><button class="s-flink" data-act="full">${L(X.modes[0].name)}</button></li>
        <li><button class="s-flink" data-act="parent">${L(X.modes[1].name)}</button></li>
        <li><button class="s-flink" data-act="demo">${L(X.modes[2].name)}</button></li>
        <li><button class="s-flink" data-act="embed">DemoBank</button></li></ul></div>
      <div><h2>${x('fHelp')}</h2><ul>
        <li><button class="s-flink" data-act="help">${x('helpB')}</button></li>
        <li><button class="s-flink" data-act="sources">${t('sourcesT')}</button></li>
        <li><a href="#top" data-jump="top">${x('backTop')} ↑</a></li></ul></div>
    </div>
    <div class="s-wrap s-foot-base"><span>${x('fict')}</span><span>${x('licence')} · ${t('helpNote')}</span></div>
  </footer>
  </div>`;
  app.querySelector('.s-hero').id = 'top';

  $('#startFull').onclick = act.startFull;
  $('#startQuick').onclick = act.startQuick;
  $('#helpNow').onclick = act.help;
  $('#embedBtn').onclick = act.embed;
  $('#startDemo').onclick = act.startDemo;
  const acts = {
    full: act.startFull, quick: act.startQuick, demo: act.startDemo, help: act.help, embed: act.embed, sources: act.sources,
    parent: () => { if (S.lang !== 'hi') document.querySelector('[data-lang="hi"]')?.click(); act.startQuick(); },
  };
  app.querySelectorAll('[data-act]').forEach(b => { b.onclick = () => acts[b.dataset.act]?.(); });
  setKeys(e => { if (e.key === 'Enter' && !e.target.closest?.('button, a, input, textarea, select')) $('#startFull').click(); });
  wireViz();
  wireMotion(app);
}

// ---------- hero toggle ----------
let vizTimer = null;
function wireViz() {
  clearInterval(vizTimer);
  const viz = $('#heroViz'); if (!viz) return;
  const set = v => {
    viz.dataset.view = v;
    viz.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
  };
  const stop = () => clearInterval(vizTimer);
  viz.querySelectorAll('[data-v]').forEach(b => { b.onclick = () => { stop(); set(b.dataset.v); }; });
  viz.addEventListener('pointerenter', stop); viz.addEventListener('focusin', stop);
  if (reduced() || !window.IntersectionObserver) return;
  let n = 0;
  vizTimer = setInterval(() => {
    if (!viz.isConnected || ++n > 8) return stop();
    set(viz.dataset.view === 'you' ? 'op' : 'you');
  }, 4200);
}

// ---------- scroll reveal + section spy ----------
let observers = [], cleanups = [];
function wireMotion(app) {
  observers.forEach(o => o.disconnect()); observers = [];
  cleanups.forEach(f => f()); cleanups = [];
  const links = [...document.querySelectorAll('#siteNav [data-nav]')];
  links.forEach(a => a.removeAttribute('aria-current'));
  if (!window.IntersectionObserver) return;
  const site = app.querySelector('.site');
  if (!reduced()) {
    site.classList.add('js-rv');
    let pending = [...site.querySelectorAll('.rv')];
    let raf = 0;
    const sweep = () => {
      raf = 0;
      if (!site.isConnected) { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); return; }
      const vh = window.innerHeight || 800;
      pending = pending.filter(el => { if (el.getBoundingClientRect().top < vh * 0.94) { el.classList.add('in'); return false; } return true; });
      if (!pending.length) { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(sweep); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    cleanups.push(() => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); });
    sweep();
  }
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => {
      if (a.dataset.nav !== e.target.id) return a.removeAttribute('aria-current');
      a.setAttribute('aria-current', 'true');
      const ul = a.closest('ul');
      if (ul && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: Math.max(0, a.parentElement.offsetLeft - ul.offsetLeft - 16), behavior: reduced() ? 'auto' : 'smooth' });
    });
  }), { rootMargin: '-45% 0px -50% 0px' });
  NAV.forEach(id => { const s = document.getElementById(id); if (s) spy.observe(s); });
  const hero = document.getElementById('top');
  if (hero) {
    const hs = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; links.forEach(a => a.removeAttribute('aria-current')); links[0]?.closest('ul')?.scrollTo({ left: 0 }); }), { rootMargin: '-45% 0px -50% 0px' });
    hs.observe(hero); observers.push(hs);
  }
  observers.push(spy);
}
