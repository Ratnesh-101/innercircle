import { S, t, L, esc, $, fmt, go, setKeys } from './app.js';

// A concept screen: how a bank or UPI app could use InnerCircle at the moment of payment.
// The bank, app and handles are fictional; no payment is ever made.
const X = {
  eyebrow: { en: 'Concept · point of payment', hi: 'Concept · payment ke waqt' },
  title: { en: 'A 40-second pause at the one payment that matters', hi: 'Us ek payment pe 40 second ka pause jo sabse zaroori hai' },
  intro: { en: 'Stock-tip scams are paid through ordinary UPI transfers. The first payment to a new, unvalidated UPI ID is the cheapest place to break the con. DemoBank is a fictional bank app that checks a few signals it already has, then replays the con before any money moves.', hi: 'Stock-tip scam ka paisa aam UPI transfer se jaata hai. Naye, bina validate UPI ID ko pehla payment con todne ka sabse sasta pal hai. DemoBank ek nakli bank app hai jo apne paas pehle se maujood kuch signals dekhta hai, aur paisa jaane se pehle con ka replay dikhata hai.' },
  facts: [
    { k: '5', en: 'yes-or-no checks on data the bank already has', hi: 'haan-ya-nahi checks, us data pe jo bank ke paas pehle se hai' },
    { k: '40 s', en: 'pause, never a block', hi: 'pause, block kabhi nahi' },
    { k: '0', en: 'new data collected', hi: 'naya data nahi liya jaata' },
  ],
  tryH: { en: 'Try a payment', hi: 'Ek payment aazmao' },
  tryP: { en: 'Pick a scenario, or edit the payment in the phone, then press Continue.', hi: 'Koi scenario chuno, ya phone mein payment badlo, phir Aage dabao.' },
  presets: [
    { en: 'VIP tip payment', hi: 'VIP tip payment', upi: 'novagain.settle@okpay', amt: '10000', note: 'VIP activation' },
    { en: 'Rent, ₹2,000', hi: 'Kiraya, ₹2,000', upi: 'flatowner@okpay', amt: '2000', note: 'rent' },
    { en: '₹49,000, no note', hi: '₹49,000, bina note', upi: 'quickhelp.desk@okpay', amt: '49000', note: '' },
    { en: 'Validated broker', hi: 'Validated broker', upi: 'broker.brk@validhdfc', amt: '50000', note: 'IPO top-up' },
    { en: 'Lookalike “@valid”', hi: 'Nakli “@valid”', upi: 'kuber.brk@validpay', amt: '25000', note: 'IPO allotment' },
  ],
  live: { en: 'Live demo · edit me', hi: 'Live demo · badal ke dekho' },
  bank: 'DemoBank', newPayee: { en: 'Pay a new UPI ID', hi: 'Naye UPI ID ko pay karo' },
  upi: { en: 'To UPI ID', hi: 'UPI ID ko' }, amount: { en: 'Amount', hi: 'Amount' }, note: { en: 'Note', hi: 'Note' },
  hintNew: { en: 'New payee · first payment to this UPI ID', hi: 'Naya payee · is UPI ID ko pehla payment' },
  hintSaved: { en: 'Saved payee · you have paid them before', hi: 'Saved payee · pehle bhi pay kiya hai' },
  from: { en: 'From Savings ••4821', hi: 'Savings ••4821 se' },
  cont: { en: 'Continue', hi: 'Aage' },
  pause: { en: 'Before you pay, a 40-second check', hi: 'Pay karne se pehle, 40 second ka check' },
  signalsT: { en: 'Why we paused this payment', hi: 'Humne yeh payment kyun roka' },
  checkedT: { en: 'What we checked', hi: 'Humne kya dekha' },
  signals: {
    first: { en: 'First payment to this UPI ID', hi: 'Is UPI ID ko pehla payment' },
    handle: { en: 'Not a SEBI-validated “@valid” handle', hi: 'SEBI-validated “@valid” handle nahi' },
    amount: { en: 'Amount above ₹5,000', hi: '₹5,000 se zyada amount' },
    words: { en: 'Note uses investment or scam words (VIP, IPO, profit, tax, unlock…)', hi: 'Note mein investment ya scam ke shabd (VIP, IPO, profit, tax, unlock…)' },
  },
  yes: { en: 'Yes', hi: 'Haan' }, no: { en: 'No', hi: 'Nahi' },
  ruleLine: { en: 'Pauses when the first two are true and at least one of the last two, or when the handle is a lookalike “@valid”.', hi: 'Rokta hai jab pehle do sach hon aur aakhri do mein se kam se kam ek, ya handle nakli “@valid” jaisa ho.' },
  decide: { en: 'You decide. Nothing is blocked.', hi: 'Faisla aapka. Kuch block nahi hota.' },
  validOk: { en: 'The format looks like a SEBI-validated handle from a known bank. The format alone proves nothing: before paying, confirm on SEBI Check that it belongs to the broker or adviser you meant.', hi: 'Yeh ek jaane-maane bank ka SEBI-validated handle lagta hai. Pay karne se pehle SEBI Check pe confirm karo ki yeh usi broker ya adviser ka hai.' },
  fakeT: { en: 'This handle looks official but doesn’t match the SEBI-validated format this demo recognises (name, category, then @valid and a known bank). Lookalike handles are a known trick: check it on SEBI Check.', hi: 'Yeh handle official dikhta hai par is demo ke pehchaane SEBI-validated format (naam, category, phir @valid aur jaana-maana bank) se match nahi karta. Nakli milte-julte handle ek jaani-maani trick hai: SEBI Check pe dekho.' },
  badUpi: { en: 'Enter a UPI ID like name@bank.', hi: 'name@bank jaisa UPI ID daalo.' },
  badAmt: { en: 'Enter an amount between ₹1 and ₹1,00,000 (the usual UPI limit), like 2500 or 2,500.', hi: '₹1 se ₹1,00,000 (UPI ki aam limit) ke beech amount daalo, jaise 2500 ya 2,500.' },
  savedT: { en: 'Saved payees (not first payments):', hi: 'Saved payees (pehla payment nahi):' },
  opLine: { en: 'Operator console, a few seconds later: “Payment received from new lead into mule account #14.”', hi: 'Operator console, kuch second baad: “Naye lead se payment mule account #14 mein aaya.”' },
  clearT: { en: 'No pause needed', hi: 'Rokne ki zaroorat nahi' },
  rbi: { en: 'RBI has proposed a one-hour hold on UPI and IMPS transfers above ₹10,000 (discussion paper, April 2026). A hold needs something on the screen that actually changes minds; plain warnings get tapped past. InnerCircle’s 40-second replay is built to be that screen.', hi: 'RBI ne ₹10,000 se upar ke UPI aur IMPS transfers pe ek ghante ka hold propose kiya hai (discussion paper, April 2026). Hold ke dauraan screen pe kuch aisa chahiye jo sach mein soch badle; saadi warning log tap karke aage badh jaate hain. InnerCircle ka 40 second ka replay wahi screen banne ke liye bana hai.' },
  validT: { en: 'Format looks right: confirm on SEBI Check', hi: 'Format sahi lagta hai: SEBI Check pe confirm karo' },
  clear: { en: 'No pause needed. In a real app this payment would go through as usual.', hi: 'Rokne ki zaroorat nahi. Asli app mein yeh payment aam tarah se chala jaata.' },
  again: { en: 'Try another payment', hi: 'Doosra payment aazmao' },
  watch: { en: 'See what usually happens next (40 s)', hi: 'Dekho aage aksar kya hota hai (40 s)' },
  cancel: { en: 'Cancel this payment', hi: 'Yeh payment cancel karo' },
  payAnyway: { en: 'Pay anyway', hi: 'Phir bhi pay karo' },
  prev: { en: 'Previous step', hi: 'Pichhla hissa' }, next: { en: 'Next step', hi: 'Agla hissa' },
  still: { en: 'has not left your account.', hi: 'abhi aapke account se nahi gaya.' },
  beats: [
    { k: 'Day 1', op: 'BOT-01…BOT-05 · auto-cheer on', en: 'Free tips. 20 “members” cheer every win. Most of them are bots run from one console.', hi: 'Free tips. Har jeet pe 20 “members” taali bajaate hain. Zyaadatar ek hi console se chalne wale bots.' },
    { k: 'Day 2', op: 'Balance override · ₹14,860', en: 'You pay ₹10,000 to a UPI ID like this one. The app shows ₹14,860. The operator typed that number.', hi: 'Aap aise hi UPI ID pe ₹10,000 bhejte ho. App ₹14,860 dikhata hai. Woh number operator ne type kiya.' },
    { k: 'Day 2', op: 'Payout · ₹1,000 · trust +', en: 'A ₹1,000 withdrawal really works. It costs them ₹1,000 and buys your trust for the big top-up.', hi: '₹1,000 ka withdrawal sach mein aata hai. Unka ₹1,000 lagta hai aur bade top-up ke liye aapka bharosa milta hai.' },
    { k: 'Day 3', op: 'Fee request · 20% “tax”', en: 'To withdraw, you must first pay a 20% “profit tax”. SEBI collects no such tax.', hi: 'Withdraw ke liye pehle 20% “profit tax” bharna hai. SEBI aisa koi tax nahi leta.' },
    { k: 'Day 3', op: 'Group deleted · mule a/c emptied', en: 'The group is deleted. The UPI ID was a rented account and is already empty.', hi: 'Group delete. UPI ID kiraye ka account tha aur khaali ho chuka hai.' },
    { k: 'Day 3', op: 'New number · “Recovery desk”', en: 'A “recovery desk” offers to get your money back for a fee. Same people.', hi: '“Recovery desk” fees lekar paisa wapas dilaane ka vaada karta hai. Wahi log.' },
  ],
  v: {
    members: { en: '20 members · 1 console', hi: '20 members · 1 console' },
    paid: { en: 'You paid', hi: 'Aapne bheja' }, shows: { en: 'App shows', hi: 'App dikhata hai' }, typed: { en: 'typed by the operator', hi: 'operator ne type kiya' },
    credited: { en: 'credited', hi: 'aa gaya' }, cost: { en: 'Costs them ₹1,000', hi: 'Unka ₹1,000 lagta hai' }, buys: { en: 'Buys your trust', hi: 'Aapka bharosa milta hai' },
    tax: { en: '“Profit tax” · 20%', hi: '“Profit tax” · 20%' }, payFirst: { en: 'Pay first to withdraw', hi: 'Withdraw se pehle bharo' }, noTax: { en: 'SEBI collects no such tax', hi: 'SEBI aisa tax nahi leta' },
    deleted: { en: 'This group was deleted', hi: 'Yeh group delete ho gaya' }, mule: { en: 'Mule a/c #14 · balance', hi: 'Mule a/c #14 · balance' },
    call: { en: 'Recovery desk · incoming', hi: 'Recovery desk · call aa raha' }, fee: { en: 'fee upfront', hi: 'pehle fees' }, same: { en: 'same people', hi: 'wahi log' },
  },
  cancelled: { en: 'Payment cancelled. Nothing was sent.', hi: 'Payment cancel. Kuch nahi bheja gaya.' },
  nextT: { en: 'If someone sent you this UPI ID', hi: 'Agar kisi ne yeh UPI ID bheja' },
  nextL: [
    { en: 'Check the handle on SEBI Check before any payment.', hi: 'Kisi bhi payment se pehle SEBI Check pe handle dekho.' },
    { en: 'Report the group: call 1930 or use cybercrime.gov.in.', hi: 'Group report karo: 1930 pe call ya cybercrime.gov.in.' },
    { en: 'Anyone asking for a fee to “recover” money is the same scam.', hi: 'Paisa “recover” karne ke liye fees maange, toh woh wahi scam hai.' },
  ],
  keptT: { en: 'stays with you', hi: 'aapke paas hi hai' },
  paidT: { en: 'You chose Pay anyway', hi: 'Aapne phir bhi pay chuna' },
  paid: { en: 'This is a simulation, so nothing was sent. In real life, reporting to 1930 within hours improves the chance that the bank can freeze the money.', hi: 'Yeh simulation hai, kuch nahi bheja gaya. Asli zindagi mein, ghanton ke andar 1930 pe report karne se bank ke paisa freeze kar paane ki sambhavna badhti hai.' },
  flowH: { en: 'How the check works', hi: 'Check kaise kaam karta hai' },
  flowP: { en: 'Five yes-or-no questions, all answered from data the app already has. The diagram follows the payment in the phone as you type.', hi: 'Paanch haan-ya-nahi sawaal, sab us data se jo app ke paas pehle se hai. Diagram phone wale payment ke saath type karte hi badalta hai.' },
  checking: { en: 'Checking', hi: 'Check ho raha' },
  flowErr: { en: 'Fix the UPI ID or amount to run the check', hi: 'Check chalane ke liye UPI ID ya amount theek karo' },
  src: { first: { en: 'payee history', hi: 'payee history' }, handle: { en: 'validated-handle list', hi: 'validated-handle list' }, amount: { en: 'payment amount', hi: 'payment amount' }, words: { en: 'note text', hi: 'note ka text' }, fake: { en: 'handle format', hi: 'handle format' } },
  wordsN: { en: 'Investment or scam words in the note', hi: 'Note mein investment ya scam ke shabd' },
  fakeN: { en: 'Lookalike “@valid” handle', hi: 'Nakli “@valid” handle' },
  both: { en: 'both true', hi: 'dono sach' },
  anyOf: { en: 'and at least one of', hi: 'aur kam se kam ek' },
  or: { en: 'or', hi: 'ya' }, and: { en: 'and', hi: 'aur' },
  outPause: { en: 'Pause · 40-second check', hi: 'Pause · 40 second ka check' },
  outGo: { en: 'Goes through as usual', hi: 'Aam tarah se chala jaata' },
  knowH: { en: 'What the bank already knows at the moment of payment', hi: 'Payment ke waqt bank pehle se kya jaanta hai' },
  know: [
    { i: 'user', en: 'Payee history', hi: 'Payee history', d: { en: 'Whether you have paid this UPI ID before. Saved payees and past transfers are already in the bank’s records.', hi: 'Kya aapne is UPI ID ko pehle pay kiya hai. Saved payees aur purane transfer bank ke record mein pehle se hain.' } },
    { i: 'shield', en: 'Validated handles', hi: 'Validated handles', d: { en: 'SEBI-registered brokers and advisers collect money through “@valid” handles like name.brk@validbank, which anyone can check on SEBI Check.', hi: 'SEBI-registered brokers aur advisers “@valid” handle (jaise name.brk@validbank) se paisa lete hain, jo koi bhi SEBI Check pe dekh sakta hai.' } },
    { i: 'rupee', en: 'Amount', hi: 'Amount', d: { en: 'What you typed, before you confirm. Small everyday payments are left alone.', hi: 'Jo aapne type kiya, confirm se pehle. Chhote rozana payments ko chhod diya jaata hai.' } },
    { i: 'note', en: 'Note text', hi: 'Note ka text', d: { en: 'The words in the note. Tip-group payments often say VIP, IPO, profit, tax or unlock.', hi: 'Note ke shabd. Tip-group payments mein aksar VIP, IPO, profit, tax ya unlock likha hota hai.' } },
  ],
  knowF: { en: 'No new data is collected, and this demo sends nothing anywhere.', hi: 'Koi naya data nahi liya jaata, aur yeh demo kuch bhi kahin nahi bhejta.' },
  whyH: { en: 'Why pause instead of block', hi: 'Block ki jagah pause kyun' },
  whyP: [
    { en: 'The person still decides', hi: 'Faisla insaan ka hi', d: { en: 'The pause explains; “Pay anyway” stays one tap away. Nobody is locked out of their own money.', hi: 'Pause samjhaata hai; “Phir bhi pay karo” ek tap door rehta hai. Koi apne hi paise se bahar nahi hota.' } },
    { en: 'Everyday payments keep moving', hi: 'Rozana payments chalte rehte hain', d: { en: 'Rent, family and validated brokers go through without friction. Only stacked warning signs slow a payment down.', hi: 'Kiraya, family aur validated brokers bina rukawat jaate hain. Sirf jab kai signs saath hon tab payment dheema hota hai.' } },
    { en: 'It shows the con, not a warning wall', hi: 'Warning ki deewar nahi, con dikhata hai', d: { en: 'The fake balance, the payout that works, the “profit tax”, the deleted group: the same story as InnerCircle’s Backstage, cut to six steps.', hi: 'Nakli balance, chalne wala payout, “profit tax”, delete hua group: wahi kahani jo InnerCircle ke Backstage mein hai, chhe hisson mein.' } },
  ],
  honestH: { en: 'Illustrative rules, not a fraud model', hi: 'Udaharan ke rules, fraud model nahi' },
  honestP: { en: 'The ₹5,000 threshold, the word list and the bank-suffix list are simple examples chosen to show the idea. In a real bank these placeholders would be replaced by its own risk signals (for example how new the payee’s account is, how many first-time payers it suddenly receives, or a match in a fraud registry). InnerCircle’s part is what the person sees when those signals fire: a 40-second replay of how the con unfolds, instead of a warning people tap past. The handle check here only looks at the format; always confirm the name on SEBI Check.', hi: '₹5,000 ki seema, shabdon ki list aur bank-suffix list idea dikhane ke liye simple udaharan hain. Asli bank mein yeh apne risk signals se badle jaayenge (jaise payee ka account kitna naya hai, use achanak kitne naye payers paisa bhej rahe hain, ya fraud registry mein match). InnerCircle ka hissa woh hai jo signal aane pe insaan dekhta hai: con kaise khulta hai, uska 40 second ka replay, na ki ek warning jise log tap karke aage badh jaate hain. Yahan handle check sirf format dekhta hai; naam hamesha SEBI Check pe confirm karo.' },
  ctaH: { en: 'See the whole con from both sides', hi: 'Poora con dono taraf se dekho' },
  ctaP: { en: 'Survive three days in the group, then run the console yourself.', hi: 'Group mein teen din bacho, phir khud console chalao.' },
  play: { en: 'Play the full 6-minute version', hi: 'Poora 6 minute ka version khelo' },
  label: { en: 'Fictional bank · concept only · no real payment', hi: 'Nakli bank · sirf concept · koi asli payment nahi' },
};

const ICON = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  rupee: '<path d="M7 4h10M7 8.5h10M7 4h3a4.5 4.5 0 010 9H7l8 7"/>',
  note: '<path d="M5 3h10l4 4v14H5z"/><path d="M9 11h6M9 15h6M9 7h3"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
  hand: '<path d="M12 21a8 8 0 100-16 8 8 0 000 16z"/><path d="M12 9v4l2.5 2"/>',
  flow: '<path d="M4 12h12M12 6l6 6-6 6"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
};
const svg = (k, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;

const FRESH = () => ({ stage: 'form', beat: 0, upi: 'novagain.settle@okpay', amt: '10000', note: 'VIP activation' });
let E = FRESH(), timer = null;
const DEV = /(आईपीओ|निवेश|मुनाफ|टैक्स|शेयर|ट्रेडिंग|प्रॉफिट)/;
const WORDS = /\b(vip|activat\w*|profits?|tax|ipo|pre-ipo|allot\w*|unlock|withdraw\w*|upgrade|recovery|slot|guarantee\w*|trading|tips?|stocks?|shares?|invest\w*|returns?|course|nivesh|munafa|kamai|double)\b/i;
const UPI = /^[a-z0-9][a-z0-9._-]{1,48}@[a-z][a-z0-9]{1,24}$/i;
const SAVED = ['landlord@okaxis', 'mom@oksbi'];
// Illustrative list of bank suffixes for SEBI-validated handles; a real app would use the live list.
const BANKS = ['validhdfc', 'validicici', 'validsbi', 'validaxis', 'validkotak', 'validyes', 'validpnb', 'validbob'];
function parseAmt(v) {
  const s = String(v).replace(/[₹,\s]/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(s)) return NaN;
  return Math.round(parseFloat(s));
}
function check(f) {
  const amt = parseAmt(f.amt);
  const upi = f.upi.trim();
  const m = upi.toLowerCase().match(/^[a-z0-9._-]+\.(brk|mf)@(valid[a-z]+)$/);
  const valid = !!m && BANKS.includes(m[2]);
  const fakeValid = !valid && (/@valid/i.test(upi) || /(sebi|valid|official|verified)/i.test(upi.split('@')[0]));
  const first = !SAVED.includes(upi.toLowerCase());
  const hits = { first, handle: !valid, amount: amt > 5000, words: WORDS.test(f.note) || DEV.test(f.note) };
  const err = !UPI.test(upi) ? 'badUpi' : !(amt >= 1 && amt <= 100000) ? 'badAmt' : null;
  return { hits, amt: amt || 0, valid, fakeValid, err, pause: hits.first && hits.handle && (hits.amount || hits.words || fakeValid) };
}
const initial = s => esc((s.trim()[0] || '?').toUpperCase());

export function renderEmbed() {
  if (!$('#app .embed')) E = FRESH();
  let { stage, beat } = E;
  const f = E;
  const app = $('#app');
  const stop = () => { clearInterval(timer); timer = null; };
  stop();
  function tick() {
    stop();
    timer = setInterval(() => { if (!document.body.contains($('.beat'))) return stop(); if (beat >= X.beats.length - 1) { stop(); return; } beat++; draw(); }, 6000);
  }

  const paidAmt = () => check(f).amt || 10000;
  const shown = () => Math.round(paidAmt() * 1.486);
  const beatText = b => L(b).replace('₹10,000', fmt(paidAmt())).replace('₹14,860', fmt(shown()));
  const hico = (c, ch) => `<i class="hico ${c}" aria-hidden="true">${ch}</i>`;
  const status = `<div class="bank-status" aria-hidden="true"><time>9:41</time><i class="sb"></i></div>`;
  const yn = v => esc(L(v ? X.yes : X.no));

  function sigList(r, title) {
    return `<div class="sig-card"><div class="sig-t">${esc(L(title))}</div><ul class="sig">${Object.entries(X.signals).map(([k, v]) => `<li class="${r.hits[k] ? 'hit' : 'miss'}"><i class="sdot" aria-hidden="true"></i><span>${esc(L(v))}</span><em>${yn(r.hits[k])}</em></li>`).join('')}</ul><small class="bank-try">${esc(L(X.ruleLine))}</small></div>`;
  }
  function vis(i) {
    const V = X.v, l = o => esc(L(o));
    const bub = (n, txt, c = '') => `<div class="vb ${c}"><i>${n}</i><span>${txt}</span></div>`;
    return [
      () => `<div class="vis v-bots">${bub('B1', 'Target hit! 🎯')}${bub('B2', 'Thank you sir 🙏')}${bub('B3', '+18% today 🚀')}<small class="vtag">${l(V.members)}</small></div>`,
      () => `<div class="vis v-bal"><div class="vk"><small>${l(V.paid)}</small><b>${fmt(paidAmt())}</b></div><i class="varr" aria-hidden="true">→</i><div class="vk fake"><small>${l(V.shows)}</small><b>${fmt(shown())}</b><em>${l(V.typed)}</em></div></div>`,
      () => `<div class="vis v-pay"><div class="vn"><i class="vok" aria-hidden="true">✓</i><div><b>₹1,000 ${l(V.credited)}</b><small>Kuber Wealth Circle</small></div></div><div class="vchips"><small>${l(V.cost)}</small><small class="hot">${l(V.buys)}</small></div></div>`,
      () => `<div class="vis v-tax"><div class="vinv"><b>${l(V.tax)}</b><small>${l(V.payFirst)}</small></div><div class="vstamp">${l(V.noTax)}</div></div>`,
      () => `<div class="vis v-del"><div class="vgone"><small>${l(V.deleted)}</small></div><div class="vk"><small>${l(V.mule)}</small><b>₹0</b></div></div>`,
      () => `<div class="vis v-call"><div class="vring" aria-hidden="true"></div><div><b>${l(V.call)}</b><div class="vchips"><small class="hot">${l(V.fee)}</small><small>${l(V.same)}</small></div></div></div>`,
    ][i]();
  }

  function phone() {
    if (stage === 'form') {
      const saved = SAVED.includes(f.upi.trim().toLowerCase());
      return `${status}
      <div class="bank-h"><div class="bank-brand"><i class="bank-logo" aria-hidden="true"></i><b>${X.bank}</b><em class="bank-upi">UPI</em></div><span>${esc(L(X.newPayee))}</span></div>
      <form class="bank-body" id="eForm" novalidate>
        <div class="bf"><label for="fUpi">${esc(L(X.upi))}</label>
          <div class="fld"><i class="fld-av" id="eAv" aria-hidden="true">${initial(f.upi)}</i><input class="bank-field" id="fUpi" value="${esc(f.upi)}" autocomplete="off" spellcheck="false" maxlength="100" aria-describedby="eHint"></div>
          <small class="fld-hint ${saved ? 'ok' : ''}" id="eHint">${esc(L(saved ? X.hintSaved : X.hintNew))}</small></div>
        <div class="bf amt-box"><label for="fAmt">${esc(L(X.amount))}</label>
          <div class="amt"><i aria-hidden="true">₹</i><input class="bank-field big" id="fAmt" value="${esc(f.amt)}" inputmode="decimal" maxlength="9"></div></div>
        <div class="bf"><label for="fNote">${esc(L(X.note))}</label><input class="bank-field" id="fNote" value="${esc(f.note)}" autocomplete="off" maxlength="100"></div>
        <div class="pay-from"><i class="acct" aria-hidden="true"></i><small>${esc(L(X.from))}</small></div>
        <button class="btn bank-btn bank-primary" id="eCont" type="submit">${esc(L(X.cont))}</button>
        <small class="bank-err" id="fErr" role="alert"></small>
        <div class="saved"><small>${esc(L(X.savedT))}</small><div>${SAVED.map(x => `<button type="button" class="chip-btn" data-upi="${x}"><i aria-hidden="true">${initial(x)}</i>${x}</button>`).join('')}</div></div>
      </form>`;
    }
    const r = check(f);
    const head = (cls, b, sub) => `${status}<div class="bank-h ${cls}" tabindex="-1"><b>${b}</b>${sub != null ? `<span>${sub}</span>` : ''}</div>`;
    const to = `${fmt(r.amt)} → ${esc(f.upi)}`;
    const rc = (cls, ico, title) => `<div class="rc ${cls}"><i class="rc-ico" aria-hidden="true">${ico}</i><b>${title}</b></div>`;
    const again = `<button class="btn bank-btn bank-ghost" id="eAgain">↺ ${esc(L(X.again))}</button>`;
    const exits = `<div class="bank-acts">
        <button class="btn bank-btn bank-cancel" id="eCancel">${esc(L(X.cancel))}</button>
        <button class="linkbtn bank-pay" id="ePay">${esc(L(X.payAnyway))} →</button>
        <small class="bank-decide">${esc(L(X.decide))}</small></div>`;
    if (stage === 'clear') return `${head('ok', `${hico('ok', '✓')} ${X.bank}`, to)}
      <div class="bank-body">${rc(r.valid ? 'ok valid' : 'ok', '✓', esc(L(r.valid ? X.validT : X.clearT)))}<div class="beat">${esc(L(r.valid ? X.validOk : X.clear))}</div>${sigList(r, X.checkedT)}
        ${again}</div>`;
    if (stage === 'pause') return `${head('warn', `${hico('warn', '⚠️')} ${esc(L(X.pause))}`, to)}
      <div class="bank-body">
        ${r.fakeValid ? `<div class="bank-alert" role="note">${svg('info')}<span>${esc(L(X.fakeT))}</span></div>` : ''}
        ${sigList(r, X.signalsT)}
        <button class="btn bank-btn bank-watch" id="eWatch">▶ ${esc(L(X.watch))}</button>
        ${exits}
      </div>`;
    if (stage === 'watch') {
      const b = X.beats[beat], last = beat === X.beats.length - 1;
      return `${head('bs', `Backstage · ${beat + 1}/${X.beats.length}`, S.lang === 'hi' ? b.k.replace('Day', 'Din') : b.k)}
      <div class="bank-body">
        <div class="beat-nav">
          <button class="bn" id="ePrev" aria-label="${esc(L(X.prev))}" ${beat === 0 ? 'disabled' : ''}>‹</button>
          <div class="beat-bar" aria-hidden="true">${X.beats.map((_, i) => `<i class="${i < beat ? 'on' : i === beat ? 'on cur' + (timer && !last ? ' run' : '') : ''}"></i>`).join('')}</div>
          <button class="bn" id="eNext" aria-label="${esc(L(X.next))}" ${last ? 'disabled' : ''}>›</button>
        </div>
        <div class="beat-op"><i>OPERATOR</i> · ${esc(b.op.replace('₹14,860', fmt(shown())))}</div>
        ${vis(beat)}
        <div class="beat">${esc(beatText(b))}</div>
        ${last ? `<div class="beat-still"><b>${fmt(paidAmt())}</b> ${esc(L(X.still))}</div>` : ''}
        ${exits}
      </div>`;
    }
    if (stage === 'cancelled') return `${head('ok', `${hico('ok', '✓')} ${X.bank}`, to)}
      <div class="bank-body">${rc('ok', '✓', `${fmt(r.amt)} ${esc(L(X.keptT))}`)}<div class="beat">${esc(L(X.cancelled))}</div><div class="next-c"><b>${esc(L(X.nextT))}</b><ul>${X.nextL.map(x => `<li>${esc(L(x))}</li>`).join('')}</ul></div>${again}</div>`;
    return `${head('warn', `${hico('info', 'ℹ️')} ${X.bank}`, to)}
      <div class="bank-body">${rc('warn', '!', esc(L(X.paidT)))}<div class="beat">${esc(L(X.paid))}</div><div class="beat-op">${esc(L(X.opLine))}</div>
        ${again}</div>`;
  }

  function flow() {
    const node = (k, label, n) => `<div class="fnode" data-n="${k}">${n ? `<i class="fnum">${n}</i>` : ''}<div><b>${esc(L(label))}</b><small>${esc(L(X.src[k]))}</small></div><em class="fst"></em></div>`;
    const op = w => `<div class="fop">${esc(L(w))}</div>`;
    return `<div class="flow" id="eFlow">
      <div class="flow-live"><span class="dot" aria-hidden="true"></span><span id="eFlowCap"></span></div>
      <div class="frow">${node('first', X.signals.first, 1)}${op(X.and)}${node('handle', X.signals.handle, 2)}</div>
      <div class="fjoin"><span>${esc(L(X.both))} · ${esc(L(X.anyOf))}</span></div>
      <div class="frow three">${node('amount', X.signals.amount, 3)}${op(X.or)}${node('words', X.wordsN, 4)}${op(X.or)}${node('fake', X.fakeN, 5)}</div>
      <div class="fjoin split"><span>${esc(L(X.yes))}</span><span>${esc(L(X.no))}</span></div>
      <div class="fout">
        <div class="fo pause" data-o="pause">${svg('pause')}<b>${esc(L(X.outPause))}</b></div>
        <div class="fo go" data-o="go">${svg('flow')}<b>${esc(L(X.outGo))}</b></div>
      </div>
    </div>`;
  }
  function updFlow() {
    const el = $('#eFlow'); if (!el) return;
    const r = check(f), on = { ...r.hits, fake: r.fakeValid };
    el.classList.toggle('err', !!r.err);
    el.querySelectorAll('[data-n]').forEach(n => { const v = !!on[n.dataset.n]; n.classList.toggle('on', v); n.querySelector('.fst').textContent = L(v ? X.yes : X.no); });
    el.querySelector('[data-o="pause"]').classList.toggle('on', !r.err && r.pause);
    el.querySelector('[data-o="go"]').classList.toggle('on', !r.err && !r.pause);
    $('#eFlowCap').textContent = r.err ? L(X.flowErr) : `${L(X.checking)}: ${fmt(r.amt)} → ${f.upi.trim()}`;
  }

  function draw(focusHead) {
    Object.assign(E, { stage, beat });
    const prevId = document.activeElement && app.contains(document.activeElement) ? document.activeElement.id : '';
    app.innerHTML = `
      <div class="embed embed2">
        <section class="e-hero">
          <div class="e-head">
            <div class="eyebrow e-eye">${esc(L(X.eyebrow))}</div>
            <h1 class="e-title">${esc(L(X.title))}</h1>
            <p class="e-lede">${esc(L(X.intro))}</p>
            <p class="e-rbi">${esc(L(X.rbi))}</p>
            <ul class="e-facts">${X.facts.map(x => `<li><b>${x.k}</b><span>${esc(L(x))}</span></li>`).join('')}</ul>
            <div class="e-try">
              <div class="e-try-h">${svg('eye')}<b>${esc(L(X.tryH))}</b></div>
              <p>${esc(L(X.tryP))}</p>
              <div class="e-presets">${X.presets.map((p, i) => `<button type="button" class="preset${p.upi === f.upi.trim() && p.amt === String(f.amt).trim() && p.note === f.note.trim() ? ' cur' : ''}" data-preset="${i}">${esc(L(p))}</button>`).join('')}</div>
            </div>
          </div>
          <div class="e-phone">
            <div class="e-live"><span class="dot" aria-hidden="true"></span>${esc(L(X.live))}</div>
            <div class="phone bank"><div class="screen"><div class="notch"></div>${phone()}</div></div>
            <p class="e-label">${esc(L(X.label))}</p>
          </div>
        </section>
        <section class="e-sec" aria-labelledby="hFlow">
          <div class="e-sec-h"><h2 id="hFlow">${esc(L(X.flowH))}</h2><p>${esc(L(X.flowP))}</p></div>
          ${flow()}
        </section>
        <section class="e-sec" aria-labelledby="hKnow">
          <div class="e-sec-h"><h2 id="hKnow">${esc(L(X.knowH))}</h2></div>
          <div class="e-know">${X.know.map(k => `<div class="kn">${svg(k.i, 'kn-i')}<b>${esc(L(k))}</b><p>${esc(L(k.d))}</p></div>`).join('')}</div>
          <p class="e-note">${esc(L(X.knowF))}</p>
        </section>
        <section class="e-sec e-two">
          <div><h2>${esc(L(X.whyH))}</h2>
            <ol class="e-why">${X.whyP.map((w, i) => `<li><i aria-hidden="true">${i + 1}</i><div><b>${esc(L(w))}</b><p>${esc(L(w.d))}</p></div></li>`).join('')}</ol></div>
          <aside class="e-honest">${svg('info', 'h-i')}<h3>${esc(L(X.honestH))}</h3><p>${esc(L(X.honestP))}</p></aside>
        </section>
        <section class="e-cta">
          <div><h2>${esc(L(X.ctaH))}</h2><p>${esc(L(X.ctaP))}</p></div>
          <div class="cta"><button class="btn btn-primary" id="ePlay">${esc(L(X.play))}</button><button class="btn btn-ghost" data-go="home">← ${t('back')}</button></div>
        </section>
      </div>`;
    updFlow();
    const on = (id, fn) => { const el = $('#' + id); if (el) el.onclick = fn; };
    const form = $('#eForm');
    const live = () => {
      const s = SAVED.includes(f.upi.trim().toLowerCase()), h = $('#eHint');
      if (h) { h.textContent = L(s ? X.hintSaved : X.hintNew); h.classList.toggle('ok', s); }
      const av = $('#eAv'); if (av) av.textContent = (f.upi.trim()[0] || '?').toUpperCase();
      app.querySelectorAll('[data-preset]').forEach(b => { const p = X.presets[b.dataset.preset]; b.classList.toggle('cur', p.upi === f.upi.trim() && p.amt === String(f.amt).trim() && p.note === f.note.trim()); });
      updFlow();
    };
    app.querySelectorAll('[data-upi]').forEach(b => b.onclick = () => { $('#fUpi').value = b.dataset.upi; f.upi = b.dataset.upi; live(); });
    app.querySelectorAll('[data-preset]').forEach(b => b.onclick = () => {
      const p = X.presets[b.dataset.preset];
      stop(); Object.assign(f, { upi: p.upi, amt: p.amt, note: p.note }); stage = 'form'; beat = 0; draw();
      $('#eCont').focus({ preventScroll: true });
      if (innerWidth < 900) $('.e-phone').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    if (form) form.oninput = () => { f.upi = $('#fUpi').value; f.amt = $('#fAmt').value; f.note = $('#fNote').value; live(); };
    if (form) form.onsubmit = e => {
      e.preventDefault();
      f.upi = $('#fUpi').value.trim(); f.amt = $('#fAmt').value; f.note = $('#fNote').value.trim();
      const r = check(f);
      if (r.err) { const el = $('#fErr'); if (el) el.textContent = L(X[r.err]); updFlow(); return; }
      stage = r.pause ? 'pause' : 'clear'; draw(true);
    };
    on('eWatch', () => { stage = 'watch'; beat = 0; tick(); draw(true); });
    on('eCancel', () => { stop(); stage = 'cancelled'; draw(true); });
    on('ePay', () => { stop(); stage = 'paid'; draw(true); });
    on('eAgain', () => { stage = 'form'; beat = 0; draw(); $('#fUpi').focus({ preventScroll: true }); });
    on('ePrev', () => { if (beat > 0) { stop(); beat--; draw(); } });
    on('eNext', () => { if (beat < X.beats.length - 1) { stop(); beat++; draw(); } });
    on('ePlay', () => { stop(); S.startFull(); });
    setKeys(e => {
      if (stage === 'watch' && e.key === 'ArrowRight' && beat < X.beats.length - 1) { stop(); beat++; draw(); }
      if (stage === 'watch' && e.key === 'ArrowLeft' && beat > 0) { stop(); beat--; draw(); }
    });
    const keep = prevId && $('#' + prevId);
    if (focusHead) $('.bank-h')?.focus({ preventScroll: true });
    else if (keep && !keep.disabled) keep.focus({ preventScroll: true });
    else if (prevId === 'eNext' || prevId === 'ePrev') $('#eCancel')?.focus({ preventScroll: true });
  }
  if (stage === 'watch' && beat < X.beats.length - 1) tick();
  draw();
}
