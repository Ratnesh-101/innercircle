# InnerCircle

**Survive a stock-tip scam. Then run one.**

A 6-minute browser simulation of India's biggest cyber-fraud: the invitation-only "VIP stock tips" chat group and its fake trading app. You spend three in-game days in the group trying to end with the most money. Then you flip the phone around and replay your own chat beside the scammer's operator console. Then you sit at that console yourself.

> Built for the Global FinTech Innovation Challenge 2026 (fraud prevention and financial security, financial literacy).

## Why this matters

- Indians lost **₹22,495 crore** to cyber fraud in 2025, and about **76%** of that money went to investment fraud ([MHA data via ThePrint](https://theprint.in/india/cybercrime-saw-24-spike-in-2025-indians-lost-rs-22495-crore-mainly-in-investment-scams/2859930)).
- SEBI has warned repeatedly about invitation-only WhatsApp stock-tip groups ([Business Today, Oct 2026](https://www.businesstoday.in/personal-finance/story/sebi-warns-investors-against-fake-stock-tips-on-invitation-only-whatsapp-groups-563162-2026-10-22)) and publishes a seven-stage explainer of the fake trading app scam ([SEBI](https://investor.sebi.gov.in/pdf/Fake%20trading%20app%20scam%20Landscape.pdf)).
- In a similar scam outside India, security researchers documented groups of about 90 members where many "members" appeared centrally controlled or automated and the app's balances were set on the operator's server ([Check Point](https://blog.checkpoint.com/mobile/the-truman-show-scam-trapped-in-an-ai-generated-reality/)).
- Game-based "inoculation" works: the ShieldUp! randomised trial from Google Research with about 3,000 people in India improved scam discernment, and the gain held at 21 days ([Google Research](https://research.google/pubs/shield-up-inoculating-users-against-online-scams-using-a-game-based-approach/), [arXiv](https://arxiv.org/abs/2503.12341)).
- WhatsApp and SEBI launched an in-app Scam Alert in December 2026 ([Moneylife](https://www.moneylife.in/article/sebi-meta-launch-whatsapp-scam-alert-to-warn-users-about-suspicious-messages/82390.html)). The alert flags a message; InnerCircle trains the person before the message arrives.

## What the player does

| Step | Time | What happens |
|---|---|---|
| 1. Gut check | 60 s | Four real-format messages (two scams, two genuine) answered "Genuine / Not sure / Scam", plus two "which tactic is this?" items. A sure, right answer scores 2, "Not sure" scores 1, so always hedging can't win, and calling a genuine message a scam counts as an unneeded alarm. |
| 2. Survive | ~3 min | "Kuber Wealth Circle 💎": free tips and staged wins, the private-link app, a first deposit, a small withdrawal that **really works** (to build trust), a "pre-IPO allotment" push, a 20% "profit tax" to unlock withdrawals, the group's deletion and a "recovery desk" that asks for a fee. Each decision offers a verification step modelled on a real tool. One trap: the adviser's registration number checks out, but his contact details don't match SEBI's record. |
| 3. Backstage | ~1 min | Split screen. Left: your chat replay with every bot labelled and every message tagged with its tactic. Right: the operator console with the script stage, the bot farm firing, the field where the operator typed your app balance, a batch funnel and the operator log. One timeline scrubber drives both; your "hook moment" is marked. |
| 4. Run the con | 60 s | You're the operator. Your lead is "Asha aunty, 62". Pick one lever per move (fake proof, bot cheers, scarcity, personal attention, sunk cost) and watch her trust meter. Wrong lever at the wrong time and she checks SEBI and leaves. Then every lever you pulled is revealed as a red flag with its counter-move. |
| 5. Results | | Money lost or kept, "what the app showed vs what you sent vs what came back", your hook, before/after scores, which checks would have stopped it, real helplines and tools, a WhatsApp share card and a Hinglish parent link. |

**Parent mode:** `?lang=hi&mode=quick` opens a 3-minute Hinglish cut (Survive, Backstage, Results). The language toggle switches the interface and the story, even mid-game. The operator log in Backstage stays in English, as a real ops console would.

**Judge mode:** `?mode=demo` (or the link under the start buttons) auto-plays a typical member's run: Backstage in about 15 seconds, then the results, about a minute in all, with no clicks.

## Where it fits in fintech

InnerCircle teaches people the checks SEBI built and the facts that decide whether money can be stopped: validated `@valid` UPI handles and SEBI Check, SEBI's "Verified" label for registered brokers' apps, rented mule accounts that rotate every few days, and the fact that a fake app's balance is just a number on someone's server. The same engine could be embedded by a bank, broker or UPI app at the moment a customer adds a new payee or sends a large first transfer to an unvalidated handle: RBI has proposed a one-hour hold on UPI and IMPS transfers above ₹10,000 ([discussion paper, April 2026](https://rbi.org.in/Scripts/PublicationsView.aspx?id=23810)). A hold needs something on the screen that actually changes minds; plain warnings get tapped past. InnerCircle's 40-second replay is built to be that screen. A pilot would measure one number: the share of paused payments the sender cancels, against a plain-text warning.

**See it at the point of payment:** `?mode=embed` (or the 🏦 button on the home page) is a fictional bank app paying a new UPI ID. You can edit the UPI ID, amount and note. A first payment to a handle that is not SEBI-validated is paused when it is above ₹5,000 or the note uses investment or scam words. The app shows which signs fired and offers a 40-second replay of how the con usually unfolds before the person decides. A handle in the SEBI-validated format from a recognised bank suffix is not paused (the person is still told to confirm the name on SEBI Check); a lookalike such as `x.brk@validscam` is flagged. These are placeholder rules so judges can try it, not a fraud model. In a real bank they would be replaced by the bank's own risk signals (payee account age, a sudden rush of first-time payers, fraud-registry matches); InnerCircle's part is what the person sees when those signals fire, a 40-second replay of the con instead of a warning people tap past.

The same "investment club" con runs worldwide (often called pig-butchering). This edition uses India's rails; the story, checks and helplines live in data files, so another country's edition can reuse the engine.

**Help now:** `?mode=help` (and the red button on the home and results pages) lists real steps for someone who is in a group like this today: stop paying, call 1930, report at cybercrime.gov.in, tell the bank, keep evidence, report on Sanchar Saathi's Chakshu, and treat paid "recovery agents" as part of the scam.

## Safety by design

- Every name, ticker, app, phone number and UPI handle is fictional or a masked placeholder. Tickers are fictional because SEBI has cautioned against virtual trading games built on real listed-company prices ([Business Standard](https://business-standard.com/markets/stock-market-news/sebi-warns-investors-against-using-unauthorised-virtual-trading-platforms-124110400804_1.html)).
- No links inside the scam script (a content test enforces it), and no copyable scam script in the villain round: levers are abstract tactics.
- The verification screens are clearly labelled as simulated and link to the real tools: SEBI intermediary list, SEBI Check, SEBI investor support, 1930 and cybercrime.gov.in.
- No accounts, no analytics, no backend, no API keys. Nothing the player does leaves the browser.
- Strict security headers (CSP, frame-ancestors none, nosniff, permissions policy) in `vercel.json` and `render.yaml`.
- A permanent "Simulation" badge sits in the header.

## Accessibility

Keyboard play throughout (number keys pick options and levers, arrow keys and space drive the Backstage timeline), a large-text toggle, `prefers-reduced-motion` support, live regions for new chat messages, visible focus, mobile-first layout, English and Hinglish.

## Prior art, and how InnerCircle differs

| Project | What it does | Difference |
|---|---|---|
| [Flintech / FinSim](https://devpost.com/software/flintech) (Devpost) | Six short scam games incl. a "Tip Group" chat, a pre/post self-check, Hindi | InnerCircle goes deep on one long con, adds the operator-console replay of your own run and a playable villain round. |
| [ShieldUp! (Google Research)](https://research.google/pubs/shield-up-inoculating-users-against-online-scams-using-a-game-based-approach/) | Game-based scam inoculation, RCT in India | InnerCircle borrows its measure of false alarms and focuses on the investment-group scam. |
| [Bad News](https://www.sdmlab.psychol.cam.ac.uk/research/bad-news-game), [FINRA Con 'Em If You Can](https://www.conemifyoucan.org/) | Villain-perspective inoculation games | InnerCircle applies the idea to the Indian stock-tip group and fake trading app. |
| WhatsApp × SEBI Scam Alert | Flags suspicious messages in the app | Complementary: InnerCircle trains people before the message arrives. |

## Honest measurement

No user study has been run yet. The app ships what a pilot needs: two counterbalanced check sets, scoring of both unsafe actions and unneeded alarms, and a "Download my results (JSON)" button that keeps data on the player's device. See [docs/PILOT.md](docs/PILOT.md).

## Run locally

Requires Node 18+ (no dependencies to install).

```bash
npm run dev      # http://localhost:3000
npm test         # 830+ content and translation checks
```

Or with Python: `python3 -m http.server 3000`.

## Deploy

It's a static site with no build step and no environment variables.

### Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repository.
3. Framework preset: **Other**. Leave Build Command and Output Directory empty (the root is served). No environment variables.
4. Deploy. `vercel.json` adds the security headers.

CLI alternative:

```bash
npm i -g vercel
vercel --prod
```

### Render

1. Push this folder to a GitHub repository.
2. In Render: **New → Blueprint**, pick the repository. `render.yaml` creates a static site named `innercircle` that runs `npm test` as its build and publishes the root folder with the same security headers.
3. Manual alternative: **New → Static Site**, Build Command `npm test`, Publish Directory `.`.

### After deploying

- Make the link preview absolute so WhatsApp shows the image: `node scripts/set-url.mjs https://innercircle-flax.vercel.app`, then commit and push again.
- Open `/`, `/?lang=hi`, `/?lang=hi&mode=quick` and `/?mode=demo` once each.
- Check the share link on the results page opens your deployed URL.

## Project structure

```
index.html            app shell
css/styles.css        all styles (no framework)
js/app.js             router, checks, the 3-day story engine, results
js/backstage.js       split-screen replay and operator console
js/runcon.js          "Run the con" villain round
js/embed.js           point-of-payment concept (fictional bank app)
js/site.js            the website: home page sections and navigation
css/site.css          website styles
css/embed.css         point-of-payment page styles
js/data.js            story script, tactics, verification screens, check sets, sources
js/i18n.js            English and Hinglish interface strings
tests/check-content.mjs  dependency-free content and translation tests
scripts/serve.mjs     zero-dependency local server
scripts/set-url.mjs   makes link-preview tags absolute after deploy
docs/                 abstract, video script, research notes, pilot protocol
```

## Disclosures

- **AI assistance:** this project was built with substantial help from AI tools (research, idea critique, code and copy).
- **Third-party resources:** Google Fonts (Inter, Space Grotesk, JetBrains Mono). No other libraries.
- **Data:** public statistics and advisories linked above; all in-game content is fictional.

## License

MIT
