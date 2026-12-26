# Devpost submission draft

**Before you submit:** replace the YOUR-… links under "How to evaluate it", and rewrite the AI line under Disclosures in your own words so it describes your role accurately.

Edit freely. Fields follow the Global FinTech Innovation Challenge 2026 submission list: name and short description, the problem, the solution and approach, a way to evaluate it, and disclosures.

## Project name
InnerCircle

## Tagline (short description)
Survive a stock-tip scam, then run one: a 6-minute simulation that shows India's biggest cyber-fraud from both sides of the phone.

## The problem
Indians lost ₹22,495 crore to cyber fraud in 2025, and about three of every four rupees went to investment fraud (MHA data reported by ThePrint). The most common pattern is an invitation-only "VIP stock tips" group on WhatsApp or Telegram: free tips and staged wins, cheering members who are often bots, a private-link trading app that shows rising balances, a small withdrawal that works, a big "allotment" push, and finally a "profit tax" you must pay before you can withdraw. SEBI warns about these groups and apps, and WhatsApp now flags some suspicious messages. But warnings are easy to skim, and the scam works on people who have never seen it happen to them.

## Our solution
InnerCircle lets you live through the con safely in about six minutes:

1. **Gut check (60 s):** four real-format messages, two scams and two genuine ones, answered Genuine / Not sure / Scam and scored for both believed scams and unneeded alarms, plus two "which tactic is this?" items. Round two shows the answer after each message.
2. **Survive (3 in-game days):** join the fictional "Kuber Wealth Circle" with ₹1,00,000 of simulated savings and one goal: end with the most money. Every decision offers a verification step modelled on a real tool (SEBI's intermediary list, SEBI Check for @valid UPI handles, SEBI's verified-app label, the 1930 helpline). One trap teaches that a real registration number doesn't mean the person messaging you is that adviser.
3. **Backstage:** flip the phone. Your own chat replays beside the operator console: the script stage, the bot farm firing, the field where the operator typed your app balance, and the exact message that hooked you. Every message is tagged with its tactic.
4. **Run the con:** sit at the console against a scripted lead, "Asha aunty, 62". Pull levers, watch her trust meter, and learn that one check on SEBI's site beats every lever.
5. **Results:** what the app showed vs what you sent vs what came back, before/after scores, the checks that would have stopped it, real helplines, and a WhatsApp share card with a 3-minute Hinglish mode for parents.

## Why it's fintech
RBI has proposed a one-hour hold on UPI and IMPS transfers above ₹10,000 (discussion paper, April 2026). A hold needs a screen that actually changes minds; InnerCircle's 40-second replay is built to be that screen, and a pilot would measure the share of paused payments that get cancelled versus a plain-text warning.

The same "investment club" con runs worldwide (often called pig-butchering); this edition uses India's rails, and the story, checks and helplines live in data files so another country's edition can reuse the engine.

It teaches people the checks SEBI built and the facts that decide whether money can be stopped: SEBI-validated @valid UPI handles and SEBI Check, SEBI's Verified label for registered brokers' apps, mule accounts that rotate every few days, and fake app balances that live on a scammer's server. The app includes a working concept of this (?mode=embed): a fictional bank app where you can edit a payment to a new UPI ID. A first payment to a handle that is not SEBI-validated is paused when it is above ₹5,000 or the note uses investment or scam words; the app shows which signs fired and offers a 40-second replay of how the con usually unfolds. Handles in the SEBI-validated format from a recognised bank are not paused, and lookalike @valid handles are flagged. These are simple rules to show the idea, not a fraud model. A "Help now" page gives real steps for anyone already in such a group: 1930, cybercrime.gov.in, their bank, evidence, and no "recovery fees".

## How it's built
A static, dependency-free web app (HTML, CSS, vanilla JavaScript modules). One event timeline drives both the chat and the operator console. Content lives in data files with English and Hinglish versions and is checked by 830+ automated content tests. No accounts, no backend, no API keys and no tracking; strict security headers are configured for Vercel and Render.

## Safety and honesty
All names, tickers, apps and UPI handles are fictional or masked; tickers are fictional because SEBI cautions against games built on real share prices. The console is labelled as a reconstruction based on public research (Check Point, on a similar scam outside India) and SEBI's advisory. No user study has been run yet; the app includes counterbalanced check sets and a local-only results export so a pilot can be run without collecting data on a server.

## Prior art
Flintech/FinSim (short scam games with a "Tip Group" chat), the ShieldUp! trial (Google Research), Bad News and FINRA's Con 'Em If You Can. InnerCircle's difference is depth on one long con, the replay of your own run from the operator's console, and a playable villain round.

## How to evaluate it
Quickest path (about 2 minutes):
1. Open the auto-play demo link below. It plays a typical member's choices, reaches Backstage (the chat replayed beside the scammer's console) in about 15 seconds, and ends on the results.
2. Open the point-of-payment link, press Continue to see the pause, then change the note to "rent" and the amount to 2000 to see it go through.
3. For the full experience (about 6 minutes), open the live demo and press Start.

- Live demo: https://innercircle-flax.vercel.app (full run about 6 minutes)
- One-minute auto-played run for judges: https://innercircle-flax.vercel.app/?mode=demo
- Hinglish parent mode: https://innercircle-flax.vercel.app/?lang=hi&mode=quick
- Point-of-payment concept: https://innercircle-flax.vercel.app/?mode=embed
- Repository: https://github.com/Ratnesh-101/innercircle
- Video: https://YOUR-VIDEO-LINK

## Built with
HTML, CSS, JavaScript (ES modules, no frameworks or libraries), Node.js for the dev server and tests, Vercel or Render for static hosting.

## What's next
A pilot with 30 students and parents using the built-in export, more scam variants (digital arrest, task scams) on the same engine, and regional-language versions.

## Disclosures
- Pre-existing work: none. The project was started and built during the submission period.
- AI assistance: I used an AI assistant substantially for research, idea critique, code and copywriting. I chose the problem and the final design, reviewed and tested the app, and I take responsibility for every claim in it.
- Third-party resources: Google Fonts; public statistics and advisories cited in the README.
