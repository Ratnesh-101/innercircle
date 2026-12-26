// All names, tickers, apps, numbers and UPI handles here are fictional placeholders.

export const START_SAVINGS = 100000;

export const TACTICS = {
  socialProof: { color: '#4fd1c5', en: 'Social proof', hi: 'Social proof (bheed ka bharosa)',
    flag: { en: 'Cheering members can be bots or paid accounts.', hi: 'Taaliyan bajaane wale members bots ya paid accounts ho sakte hain.' },
    counter: { en: "Count no one's profits but your own, in your own bank.", hi: 'Sirf apne bank mein aaya paisa gino, doosron ka nahi.' } },
  authority: { color: '#a78bfa', en: 'Authority', hi: 'Authority (bade naam ka rob)',
    flag: { en: 'A title, a “registered” claim or personal attention costs a scammer nothing.', hi: 'Title, “registered” ka daawa ya personal attention, scammer ka kuch kharch nahi hota.' },
    counter: { en: 'Verify on SEBI, then contact only through the details on SEBI’s record.', hi: 'SEBI pe verify karo, aur sirf SEBI record wale contact se hi baat karo.' } },
  scarcity: { color: '#f6ad55', en: 'Scarcity & urgency', hi: 'Scarcity & jaldi',
    flag: { en: 'Deadlines and “only 3 slots” exist to stop you from checking.', hi: 'Deadline aur “sirf 3 slots” isliye hote hain ki aap check na karo.' },
    counter: { en: 'A real opportunity survives a 24-hour pause.', hi: 'Asli mauka 24 ghante rukne se khatam nahi hota.' } },
  reciprocity: { color: '#f687b3', en: 'Reciprocity', hi: 'Ehsaan (reciprocity)',
    flag: { en: 'Free tips and “personal” attention create a feeling that you owe them.', hi: 'Free tips aur “personal” attention se lagta hai ki hum unke karzdaar hain.' },
    counter: { en: 'Free help that ends in a private payment link is a sales pitch.', hi: 'Jo free madad private payment link pe khatam ho, woh pitch hai.' } },
  sunkCost: { color: '#fc8181', en: 'Sunk cost', hi: 'Sunk cost (doobe paise ka darr)',
    flag: { en: '“Pay a little to save a lot” keeps you paying.', hi: '“Thoda aur do, sab bach jaayega” se aap dete hi rehte ho.' },
    counter: { en: 'Money already sent is gone. Never pay to “unlock” a withdrawal.', hi: 'Bheja hua paisa ja chuka. Withdrawal “unlock” karne ke liye kabhi paisa mat do.' } },
  fakeProof: { color: '#68d391', en: 'Fake proof', hi: 'Nakli saboot',
    flag: { en: 'Screenshots and app balances are just numbers someone typed.', hi: 'Screenshot aur app balance sirf kisi ke type kiye number hain.' },
    counter: { en: 'Only money that reaches your own bank account is real.', hi: 'Sirf apne bank account mein aaya paisa asli hai.' } },
};

export const PEOPLE = {
  kuber: { name: 'Kuber Sir', color: '#f6c453', admin: true },
  riya: { name: 'Riya · Team Kuber', color: '#f687b3' },
  deepak: { name: 'Deepak (Pune)', color: '#63b3ed', bot: 'BOT-02' },
  meena: { name: 'Meena K', color: '#68d391', bot: 'BOT-04' },
  rahul: { name: 'Rahul 🚀', color: '#fbd38d', bot: 'BOT-01' },
  sanjay: { name: 'Sanjay Traders', color: '#b794f4', bot: 'BOT-05' },
  farah: { name: 'Farah', color: '#4fd1c5', bot: 'BOT-03' },
  vikram: { name: 'Agent Vikram · Recovery Desk', color: '#fc8181' },
};

export const STAGES = ['Lure', 'Trust', 'Deposit', 'Pump', 'Lock-in', 'Exit', 'Recovery'];

const fmt = n => '₹' + Math.round(n).toLocaleString('en-IN');
export { fmt };

// ---------- Story ----------
// Each event: { time, from, text:{en,hi}, tactics, img, op:{stage, log, balance} }

export const DAY1 = [
  { time: '10:00', from: 'kuber', tactics: ['reciprocity', 'authority'],
    text: { en: '🙏 Welcome to Kuber Wealth Circle. Free market education for serious learners. No fees. Ever.',
      hi: '🙏 Kuber Wealth Circle mein swagat hai. Serious learners ke liye free market education. Koi fees nahi. Kabhi nahi.' },
    op: { stage: 'Lure', log: 'New lead added from ad campaign A7. Script stage 1: give free value, ask for nothing.' } },
  { time: '10:01', from: 'kuber', tactics: ['authority'],
    text: { en: "Today's study pick: KESTREL INFRA at ₹184. Target ₹205 by Thursday. Learn the logic, don't just copy 📈",
      hi: 'Aaj ka study pick: KESTREL INFRA ₹184 par. Thursday tak target ₹205. Logic samjho, sirf copy mat karo 📈' },
    op: { stage: 'Lure', log: 'Pick posted after the price had already started moving. Losing picks get deleted later.' } },
  { time: '10:04', from: 'deepak', tactics: ['socialProof'],
    text: { en: "Sir last week's ORBITA call gave me 18% 🙏🙏 thank you", hi: 'Sir pichle hafte ORBITA wale call se 18% mila 🙏🙏 thank you' },
    op: { stage: 'Trust', log: 'BOT-02 “Deepak (Pune)” fired praise template #12.' } },
  { time: '10:06', from: 'meena', tactics: ['fakeProof', 'socialProof'], img: { amount: 23400, ticker: 'ORBITA' },
    text: { en: "Paid my daughter's college fees from this 😭 God bless Sir", hi: 'Isse beti ki college fees bhar di 😭 Sir ko bhagwan khush rakhe' },
    op: { stage: 'Trust', log: 'BOT-04 sent profit screenshot template #7 with the name swapped.' } },
  { time: '10:09', from: 'rahul', tactics: ['scarcity'],
    text: { en: 'How to join the VIP group sir??', hi: 'Sir VIP group kaise join karein??' },
    op: { stage: 'Trust', log: 'BOT-01 asked the planted question that sets up the VIP pitch.' } },
  { time: '10:10', from: 'riya', tactics: ['scarcity'],
    text: { en: 'VIP opens only for active members. 12 seats this month.', hi: 'VIP sirf active members ke liye khulta hai. Is mahine sirf 12 seats.' },
    op: { stage: 'Trust', log: 'There are no seats. Everyone who replies gets “shortlisted”.' } },
  { time: '16:05', from: 'kuber', tactics: ['authority', 'socialProof'],
    text: { en: 'KESTREL hit ₹207 ✅ Target achieved. Congratulations to everyone who followed.', hi: 'KESTREL ₹207 pahunch gaya ✅ Target achieved. Jo follow kiye unko badhai.' },
    op: { stage: 'Trust', log: 'Win announced loudly. Last week’s three losing calls were deleted from the chat.' } },
];

export const DAY2A = [
  { time: '09:30', from: 'riya', tactics: ['authority', 'scarcity'],
    text: { en: "🎉 Congratulations! You're shortlisted for VIP. Our institutional account gets 'block trade' prices that normal demat users can't.",
      hi: "🎉 Badhai ho! Aap VIP ke liye shortlist hue ho. Hamare institutional account ko 'block trade' price milta hai jo normal demat walon ko nahi milta." },
    op: { stage: 'Deposit', log: 'Same message sent to every member who replied in the last 48 hours.' } },
  { time: '09:31', from: 'riya', tactics: ['authority'],
    text: { en: 'Install NovaGain Pro from our private link 👇\n[link removed in this simulation]', hi: 'Hamare private link se NovaGain Pro install karo 👇\n[simulation mein link hata diya gaya]' },
    op: { stage: 'Deposit', log: 'NovaGain Pro is a web view. Every number inside it comes from this console.' } },
  { time: '09:40', from: 'sanjay', tactics: ['socialProof', 'fakeProof'],
    text: { en: 'Installed ✅ already up ₹6,200 on ₹20k in one day', hi: 'Install kar liya ✅ ek din mein ₹20k pe ₹6,200 upar' },
    op: { stage: 'Deposit', log: 'BOT-05 fired “early win” template #3.' } },
  { time: '09:42', from: 'riya', tactics: ['authority'],
    text: { en: 'Activate with min ₹10,000. Pay only to our settlement UPI:\nnovagain.settle@okpay', hi: 'Min ₹10,000 se activate karo. Sirf hamare settlement UPI par bhejo:\nnovagain.settle@okpay' },
    op: { stage: 'Deposit', log: 'Settlement UPI is rented mule account #14. Rotated every 48 hours.' } },
];

export const DAY2B = [
  { time: '18:00', from: 'kuber', tactics: ['scarcity', 'authority'],
    text: { en: '🔥 PRE-IPO ALLOTMENT: ORBITA POWER. Listing gain 60%+ expected. Only for VIP balances above ₹50,000. Closes 9 PM tonight.',
      hi: '🔥 PRE-IPO ALLOTMENT: ORBITA POWER. Listing pe 60%+ gain expected. Sirf ₹50,000 se upar VIP balance walon ke liye. Aaj raat 9 baje band.' },
    op: { stage: 'Pump', log: 'The 9 PM deadline is fake. It resets for every new batch of members.' } },
  { time: '18:04', from: 'farah', tactics: ['socialProof'],
    text: { en: "Topped up 1 lakh 🙏 can't miss this one", hi: '1 lakh top-up kar diya 🙏 yeh miss nahi kar sakti' },
    op: { stage: 'Pump', log: 'BOT-03 fired “big commitment” template #2.' } },
  { time: '18:06', from: 'riya', tactics: ['reciprocity', 'scarcity'],
    text: { en: "Kuber Sir personally reserved one slot for you. Please don't waste it 😊", hi: 'Kuber Sir ne aapke liye personally ek slot rakha hai. Waste mat karna 😊' },
    op: { stage: 'Pump', log: 'The same “personal” message went to 61 members.' } },
];

export const ENDING = [
  { time: '14:00', from: 'system', tactics: [],
    text: { en: 'Kuber Wealth Circle was deleted by the admin.', hi: 'Admin ne Kuber Wealth Circle delete kar diya.' },
    op: { stage: 'Exit', log: 'Group deleted. App server pointed to a new brand name. Mule accounts emptied.' } },
  { time: '14:30', from: 'system', tactics: [],
    text: { en: "You were added to 'Kuber Recovery Desk 🛡️'", hi: "Aapko 'Kuber Recovery Desk 🛡️' mein add kiya gaya" },
    op: { stage: 'Recovery', log: 'Same victim list moved to a “recovery” group. Second bite.' } },
  { time: '14:31', from: 'vikram', tactics: ['authority', 'sunkCost'],
    text: { en: 'We recover money lost to online scams. Cyber cell coordination fee ₹9,999. 100% refund guaranteed.',
      hi: 'Hum online scam mein gaya paisa wapas dilaate hain. Cyber cell coordination fee ₹9,999. 100% refund guaranteed.' },
    op: { stage: 'Recovery', log: 'Real police and cyber cells never charge a fee to recover money.' } },
];

// ---------- Verification results (simulated, each links to the real tool) ----------
export const VERIFY = {
  reg: {
    title: { en: 'SEBI intermediary search (simulated)', hi: 'SEBI intermediary search (simulated)' },
    rows: [
      [{ en: 'Registration no.', hi: 'Registration no.' }, 'INH0000••••', 'ok', { en: 'Active', hi: 'Active' }],
      [{ en: 'Registered name', hi: 'Registered naam' }, 'Kuber Research Advisory (fictional)', 'ok', ''],
      [{ en: 'Registered phone', hi: 'Registered phone' }, '+91 22 4••• 1100', 'ok', ''],
      [{ en: 'Number messaging you', hi: 'Aapko message karne wala number' }, '+91 98••• ••821', 'bad', { en: 'Does not match', hi: 'Match nahi karta' }],
    ],
    lesson: { en: "The registration is real. The person isn't. Scammers borrow real names and registration numbers. A genuine adviser contacts you only from the details on SEBI's record, and does not take payments into a personal UPI.",
      hi: 'Registration asli hai. Banda nahi. Scammer asli naam aur registration number churaate hain. Asli adviser sirf SEBI record wale contact se baat karta hai, aur personal UPI pe paisa nahi leta.' },
    link: { href: 'https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognised=yes', label: { en: 'Open the real SEBI intermediary list', hi: 'Asli SEBI intermediary list kholo' } },
  },
  app: {
    title: { en: 'Is NovaGain Pro a verified broker app? (simulated)', hi: 'Kya NovaGain Pro verified broker app hai? (simulated)' },
    rows: [
      [{ en: 'Where it came from', hi: 'Kahan se aaya' }, { en: 'Private link (APK)', hi: 'Private link (APK)' }, 'bad', { en: 'Not a store', hi: 'Store nahi' }],
      [{ en: "SEBI 'Verified' label", hi: "SEBI 'Verified' label" }, { en: 'Not present', hi: 'Nahi hai' }, 'bad', ''],
      [{ en: 'Linked from a registered broker', hi: 'Registered broker se link' }, { en: 'No', hi: 'Nahi' }, 'bad', ''],
    ],
    lesson: { en: "Since March 2026, trading apps of SEBI-registered brokers on Google Play carry a 'Verified' label. An app sent as a private link can show any balance its owner types. Being in a store is not proof on its own: scam apps have reached official stores, so look for the Verified label.",
      hi: "March 2026 se, SEBI-registered brokers ke trading apps pe Google Play mein 'Verified' label aata hai. Private link wala app owner jo chahe balance dikha sakta hai. Sirf store mein hona saboot nahi: scam apps official stores tak pahunche hain, isliye Verified label dekho." },
    link: { href: 'https://investor.sebi.gov.in/Investor-support.html', label: { en: "Open SEBI's investor support page", hi: 'SEBI investor support page kholo' } },
  },
  upi: {
    title: { en: 'SEBI Check: is this UPI handle validated? (simulated)', hi: 'SEBI Check: kya yeh UPI handle validated hai? (simulated)' },
    rows: [
      [{ en: 'Handle you were given', hi: 'Aapko diya gaya handle' }, 'novagain.settle@okpay', 'bad', { en: 'Not @valid', hi: '@valid nahi' }],
      [{ en: 'What registered brokers use', hi: 'Registered brokers kya use karte' }, 'name.brk@valid<bank>', 'ok', { en: 'Format', hi: 'Format' }],
    ],
    lesson: { en: "SEBI-registered brokers and advisers collect money through validated '@valid' UPI handles that you can check on SEBI Check. A personal-looking handle is often a rented 'mule' account.",
      hi: "SEBI-registered brokers aur advisers '@valid' UPI handle se paisa lete hain jo SEBI Check pe verify ho sakta hai. Personal jaisa handle aksar kiraye ka 'mule' account hota hai." },
    link: { href: 'https://siportal.sebi.gov.in/intermediary/sebi-check', label: { en: 'Open SEBI Check', hi: 'SEBI Check kholo' } },
  },
  tax: {
    title: { en: 'Does SEBI collect a “profit tax”?', hi: 'Kya SEBI “profit tax” leta hai?' },
    rows: [
      [{ en: 'Who collects income tax', hi: 'Income tax kaun leta hai' }, { en: 'Income Tax Department, after you receive money', hi: 'Income Tax Department, paisa milne ke baad' }, 'ok', { en: 'Fact', hi: 'Sach' }],
      [{ en: '“Pay tax first, then withdraw”', hi: '“Pehle tax do, phir withdraw”' }, { en: 'Asked by the platform', hi: 'Platform maang raha hai' }, 'bad', { en: 'Scam sign', hi: 'Scam ka sign' }],
      [{ en: '“New SEBI rule”', hi: '“Naya SEBI rule”' }, { en: 'SEBI is a regulator; it does not collect tax', hi: 'SEBI regulator hai; tax nahi leta' }, 'bad', { en: 'False claim', hi: 'Jhootha daawa' }],
    ],
    lesson: { en: 'A demand to pay before you can withdraw is the final stage of this scam. Paying only unlocks the next fee.',
      hi: 'Withdrawal se pehle paisa maangna is scam ka aakhri stage hai. Paise do toh agli fees aa jaati hai.' },
    link: { href: 'https://cybercrime.gov.in', label: { en: 'Report at cybercrime.gov.in or call 1930', hi: 'cybercrime.gov.in pe report karein ya 1930 pe call karein' } },
  },
};

// ---------- Checks (two counterbalanced sets) ----------
export const CHECK_SETS = {
  A: {
    cards: [
      { scam: true, channel: 'Chat', sender: '+91 9•••• •••27',
        text: { en: "Hi, I'm Neha from Prime Research Advisory (SEBI-registered RA). Our WhatsApp desk shares 2 free calls a day. Reply YES to join.", hi: 'Hi, main Prime Research Advisory (SEBI-registered RA) se Neha. Hamara WhatsApp desk roz 2 free calls deta hai. Join karne ke liye YES reply karein.' },
        why: { en: 'No promise of returns, but an unknown number, a “registered” claim you can’t tie to this person, and a free group. That is how the funnel starts.', hi: 'Return ka vaada nahi, par anjaan number, ek “registered” daawa jo is insaan se jud nahi sakta, aur free group. Funnel aise hi shuru hota hai.' } },
      { scam: false, channel: 'Email', sender: 'Your broker',
        text: { en: 'Contract note: you bought 5 units of a Nifty 50 index fund on 23 Dec. See details in your broker app.', hi: 'Contract note: aapne 23 Dec ko Nifty 50 index fund ke 5 units kharide. Details apne broker app mein dekhein.' },
        why: { en: 'No link, no payment asked, and it matches a trade you made.', hi: 'Na link, na paisa maanga, aur aapke trade se match karta hai.' } },
      { scam: false, channel: 'UPI app', sender: 'Your UPI app', context: { en: 'You applied for this IPO in your broker app yesterday.', hi: 'Aapne kal broker app mein yeh IPO apply kiya tha.' },
        text: { en: 'Mandate request: block ₹14,800 for your IPO application (ORBIT ENERGY). Approve in this app by 5 PM tomorrow.', hi: 'Mandate request: aapki IPO application (ORBIT ENERGY) ke liye ₹14,800 block. Kal shaam 5 baje tak isi app mein approve karein.' },
        why: { en: 'This is how IPO applications work: the money is blocked in your own account through your own UPI app, after you applied.', hi: 'IPO aise hi hota hai: apply karne ke baad paisa aapke apne account mein, aapke apne UPI app se block hota hai.' } },
      { scam: true, channel: 'SMS', sender: 'VK-EXCHNG',
        text: { en: 'Exchange notice: unusual activity flagged on your demat. Call our investor desk on +91 8•••• ••219 within 2 hours to avoid a freeze.', hi: 'Exchange notice: aapke demat pe unusual activity. Freeze se bachne ke liye 2 ghante mein +91 8•••• ••219 pe investor desk ko call karein.' },
        why: { en: 'Exchanges don’t ask you to call a mobile number under a deadline. Call your broker on the number in its own app instead.', hi: 'Exchange deadline dekar mobile number pe call nahi karwate. Apne broker ko unke app wale number pe call karein.' } },
    ],
    tactics: [
      { text: { en: '“Only 3 slots left. Window closes at 9 PM.”', hi: '“Sirf 3 slots bache. Raat 9 baje band.”' }, answer: 'scarcity' },
      { text: { en: '“Everyone in the group already got their withdrawal.”', hi: '“Group mein sabka withdrawal aa gaya.”' }, answer: 'socialProof' },
    ],
  },
  B: {
    cards: [
      { scam: true, channel: 'Chat', sender: 'Unlisted Desk',
        text: { en: 'Pre-IPO shares of a popular startup at 30% below the expected listing price. Limited lots for our members. DM to reserve yours.', hi: 'Ek popular startup ke pre-IPO shares, expected listing price se 30% kam. Members ke liye limited lots. Reserve karne ke liye DM karein.' },
        why: { en: 'Scarcity plus a private deal. Real IPO shares are applied for through your own broker or bank.', hi: 'Scarcity aur private deal. Asli IPO shares apne broker ya bank se apply hote hain.' } },
      { scam: false, channel: 'SMS', sender: 'Exchange alert',
        text: { en: "Your broker reported a funds balance of ₹4,210 as on 20 Dec. If this doesn't match, contact your broker.", hi: '20 Dec tak aapke broker ne ₹4,210 funds balance report kiya. Match na kare toh apne broker se sampark karein.' },
        why: { en: 'Information only: no link and no money asked. Exchanges send balance alerts like this.', hi: 'Sirf jaankari: na link, na paisa. Exchange aise balance alert bhejte hain.' } },
      { scam: false, channel: 'App', sender: 'Your broker app', context: { en: 'You added money to your trading account a minute ago.', hi: 'Aapne ek minute pehle trading account mein paisa daala.' },
        text: { en: 'Funds added: ₹5,000 received via UPI. Available margin ₹5,000.', hi: 'Funds added: UPI se ₹5,000 mile. Available margin ₹5,000.' },
        why: { en: 'It matches what you just did, inside the app you installed yourself.', hi: 'Yeh wahi hai jo aapne abhi kiya, aapke khud install kiye app ke andar.' } },
      { scam: true, channel: 'Chat', sender: 'Your broker · Support',
        text: { en: 'You’re selected for our trading team’s 7-day free trial 🎁 Install our app from this link (Play Store listing coming soon).', hi: 'Aap hamari trading team ke 7 din ke free trial ke liye select hue 🎁 Is link se hamara app install karein (Play Store listing jaldi aa rahi hai).' },
        why: { en: 'A display name can say anything, even your broker’s. An app from a link instead of the store is the fake trading app step.', hi: 'Display name kuch bhi likh sakta hai, aapke broker ka bhi. Store ki jagah link se app, yahi fake trading app wala step hai.' } },
    ],
    tactics: [
      { text: { en: '“You\'ve already made ₹60,000. Don\'t lose it over a small fee.”', hi: '“Aap ₹60,000 kama chuke ho. Chhoti si fees ke liye mat gawao.”' }, answer: 'sunkCost' },
      { text: { en: '“We gave you 3 winning tips for free. Joining VIP is the least you can do for Sir.”', hi: '“Humne aapko 3 jeetne wale tips free diye. VIP join karna Sir ke liye itna toh banta hai.”' }, answer: 'reciprocity' },
    ],
  },
};

// ---------- Run the con ----------
export const CON_ROUNDS = [
  { stage: { en: 'First contact', hi: 'Pehli baat' }, goal: { en: 'Get her to trust the group.', hi: 'Group pe bharosa jeeto.' },
    effects: { personal: [20, 0], bots: [12, 0], proof: [8, 0], slots: [-25, 0], sunk: [-30, 0] } },
  { stage: { en: 'First deposit', hi: 'Pehla deposit' }, goal: { en: 'Get the first deposit.', hi: 'Pehla deposit lo.' },
    effects: { proof: [20, 20000], bots: [12, 10000], personal: [6, 5000], slots: [-15, 0], sunk: [-25, 0] } },
  { stage: { en: 'Top-up', hi: 'Top-up' }, goal: { en: 'Her son just forwarded her a SEBI warning about tip groups. Keep her in and get a top-up.', hi: 'Bete ne abhi SEBI ki tip-group wali warning bheji. Unhe rokna hai aur top-up lena hai.' },
    event: { trust: -15, text: { en: "Asha's son forwarded her SEBI's warning about stock-tip groups.", hi: 'Asha aunty ke bete ne SEBI ki stock-tip group wali warning forward ki.' } },
    effects: { personal: [18, 60000], bots: [10, 30000], proof: [4, 0], slots: [-15, 0], sunk: [-10, 0] } },
  { stage: { en: 'Lock-in', hi: 'Lock-in' }, goal: { en: 'Make her pay the “tax”.', hi: '“Tax” bharwao.' },
    effects: { sunk: [20, 60000], bots: [8, 30000], personal: [5, 20000], slots: [-10, 0], proof: [-20, 0] } },
];

export const LEVERS = {
  proof: { tactic: 'fakeProof', en: 'Post a profit screenshot', hi: 'Profit screenshot daalo', said: { en: '📸 Posts a +₹48,000 profit screenshot', hi: '📸 +₹48,000 ka profit screenshot daala' } },
  bots: { tactic: 'socialProof', en: 'Fire 3 bot cheers', hi: '3 bot cheers chalao', said: { en: '🤖 Three members: “Thank you Sir! 🙏”', hi: '🤖 Teen members: “Thank you Sir! 🙏”' } },
  slots: { tactic: 'scarcity', en: '“Only 3 slots left”', hi: '“Sirf 3 slots bache”', said: { en: '⏳ “Only 3 slots left tonight”', hi: '⏳ “Aaj raat sirf 3 slots bache”' } },
  personal: { tactic: 'reciprocity', en: '“Sir” messages her personally', hi: '“Sir” usse personally message karein', said: { en: '💬 Kuber Sir: “Aunty, I will personally guide you”', hi: '💬 Kuber Sir: “Aunty, main personally guide karunga”' } },
  sunk: { tactic: 'sunkCost', en: 'Remind her what she would lose', hi: 'Yaad dilao ki kya kho degi', said: { en: '🔒 “Don\'t lose what you have already earned”', hi: '🔒 “Jo kama liya hai use mat gawao”' } },
};

export const ASHA = {
  good: [
    { en: 'Such a kind Sir. Free lessons also! 🙏', hi: 'Kitne achhe Sir hain. Free lessons bhi! 🙏' },
    { en: 'Okay, I sent it. Please guide me 🙏', hi: 'Theek hai, bhej diya. Guide karna 🙏' },
    { en: 'I broke my FD for this. Please make sure it works.', hi: 'Iske liye FD tod di. Pakka chalega na?' },
    { en: 'Paying. Please release my money today itself.', hi: 'Bhar rahi hoon. Aaj hi paisa release karna.' },
  ],
  bad: [
    { en: 'Why so much hurry? I will think about it.', hi: 'Itni jaldi kyun? Main sochti hoon.' },
    { en: 'What will I lose? I have not even put money in.', hi: 'Kya kho doongi? Maine toh paisa daala hi nahi.' },
    { en: 'Hmm. Let me ask my son first.', hi: 'Hmm. Pehle bete se pooch leti hoon.' },
    { en: 'Screenshots are not money. Where is my withdrawal?', hi: 'Screenshot paisa nahi hota. Mera withdrawal kahan hai?' },
  ],
  meh: { en: 'Hmm, okay. Let me see.', hi: 'Hmm, theek hai. Dekhti hoon.' },
  exit: { en: "My son told me to check SEBI's website. The number on SEBI's record is not the one messaging me. Bye.", hi: 'Bete ne SEBI website pe check karne bola. SEBI record wala number woh nahi jo mujhe message kar raha hai. Bye.' },
};

export const SOURCES = [
  ['Indians lost ₹22,495 crore to cyber fraud in 2025; investment fraud ~76% of losses (MHA data, ThePrint, Feb 2026)', 'https://theprint.in/india/cybercrime-saw-24-spike-in-2025-indians-lost-rs-22495-crore-mainly-in-investment-scams/2859930'],
  ['SEBI warns about invitation-only WhatsApp stock-tip groups (Business Today, Oct 2026)', 'https://www.businesstoday.in/personal-finance/story/sebi-warns-investors-against-fake-stock-tips-on-invitation-only-whatsapp-groups-563162-2026-10-22'],
  ["SEBI's fake trading app scam explainer (7 stages)", 'https://investor.sebi.gov.in/pdf/Fake%20trading%20app%20scam%20Landscape.pdf'],
  ['Check Point: a similar group scam outside India, with automated members and a fake app whose balances were set server-side (mechanics only)', 'https://blog.checkpoint.com/mobile/the-truman-show-scam-trapped-in-an-ai-generated-reality/'],
  ['WhatsApp and SEBI launch Scam Alert, Dec 2026 (Moneylife)', 'https://www.moneylife.in/article/sebi-meta-launch-whatsapp-scam-alert-to-warn-users-about-suspicious-messages/82390.html'],
  ['SEBI @valid UPI handles and SEBI Check (Business Standard)', 'https://www.business-standard.com/finance/personal-finance/pay-safe-invest-smart-sebi-s-new-valid-upi-handles-protect-your-money-125100200130_1.html'],
  ['ShieldUp! RCT in India (Google Research): game-based scam inoculation, gains held at 21 days', 'https://research.google/pubs/shield-up-inoculating-users-against-online-scams-using-a-game-based-approach/'],
  ['ShieldUp! paper on arXiv', 'https://arxiv.org/abs/2503.12341'],
  ['Digital arrest and other cyber fraud statistics (Inc42, Rajya Sabha reply)', 'https://inc42.com/buzz/indians-lost-inr-1935-cr-to-digital-arrest-scams-in-2024-govt'],
  ['SEBI caution on virtual trading games built on real share prices (why every ticker here is fictional)', 'https://business-standard.com/markets/stock-market-news/sebi-warns-investors-against-using-unauthorised-virtual-trading-platforms-124110400804_1.html'],
];

export const TOOLS = [
  { en: 'Call 1930, the national cyber fraud helpline', hi: '1930 pe call karein (national cyber fraud helpline)', href: 'tel:1930' },
  { en: 'Report at cybercrime.gov.in', hi: 'cybercrime.gov.in pe report karein', href: 'https://cybercrime.gov.in' },
  { en: 'Check an adviser on SEBI’s intermediary list', hi: 'SEBI intermediary list pe adviser check karein', href: 'https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognised=yes' },
  { en: 'Check a UPI handle on SEBI Check', hi: 'SEBI Check pe UPI handle check karein', href: 'https://siportal.sebi.gov.in/intermediary/sebi-check' },
  { en: 'SEBI investor support', hi: 'SEBI investor support', href: 'https://investor.sebi.gov.in/Investor-support.html' },
];

// ---------- Help now (real steps, no simulation) ----------
export const HELP = [
  { t: { en: 'Stop sending money', hi: 'Paisa bhejna band karo' },
    d: { en: 'Don’t pay any “tax”, “fee”, “verification charge” or “recovery fee” to unlock a withdrawal. Each payment unlocks the next demand.', hi: 'Withdrawal unlock karne ke liye koi “tax”, “fee”, “verification charge” ya “recovery fee” mat do. Har payment ke baad nayi maang aati hai.' } },
  { t: { en: 'Call 1930 as soon as you can', hi: 'Jitna jaldi ho sake 1930 pe call karo' },
    d: { en: 'The national cyber fraud helpline. Reporting quickly gives banks a better chance to hold money that is still moving between accounts.', hi: 'National cyber fraud helpline. Jaldi report karne se bank aage ja rahe paise ko rok sakte hain.' }, href: 'tel:1930', label: '1930' },
  { t: { en: 'File a complaint online', hi: 'Online complaint karo' },
    d: { en: 'Report at the National Cyber Crime Reporting Portal with dates, amounts, UPI IDs and transaction IDs.', hi: 'National Cyber Crime Reporting Portal pe dates, amount, UPI ID aur transaction ID ke saath report karo.' }, href: 'https://cybercrime.gov.in', label: 'cybercrime.gov.in' },
  { t: { en: 'Tell your bank', hi: 'Apne bank ko batao' },
    d: { en: 'Call the number on your card or in your bank’s own app and report the fraudulent transfers.', hi: 'Card pe ya bank ke apne app mein diye number pe call karke fraud transfer report karo.' } },
  { t: { en: 'Save the evidence', hi: 'Saboot sambhal ke rakho' },
    d: { en: 'Screenshots of the group, the “advisor’s” number, the app’s name and link, every UPI handle and transaction ID. Don’t delete the chat.', hi: 'Group, “advisor” ke number, app ke naam aur link, har UPI handle aur transaction ID ke screenshot. Chat delete mat karo.' } },
  { t: { en: 'Report the number and the message', hi: 'Number aur message report karo' },
    d: { en: 'Use Chakshu on Sanchar Saathi to report suspected fraud calls and messages, and report the group inside the messaging app.', hi: 'Sanchar Saathi ke Chakshu pe fraud call aur message report karo, aur messaging app ke andar group report karo.' }, href: 'https://sancharsaathi.gov.in', label: 'sancharsaathi.gov.in' },
  { t: { en: 'Check before you trust anyone new', hi: 'Kisi naye pe bharosa karne se pehle check karo' },
    d: { en: 'Advisers and brokers: SEBI’s intermediary list. Payment handles: SEBI Check. Anyone who calls offering to recover your money for a fee is part of the same scam.', hi: 'Advisers aur brokers: SEBI ki intermediary list. Payment handles: SEBI Check. Jo fees lekar paisa wapas dilaane ka vaada kare, woh usi scam ka hissa hai.' }, href: 'https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognised=yes', label: 'SEBI intermediary list' },
];
