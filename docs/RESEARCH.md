# Research, ideas and critic rounds

Prepared Dec 25, 2026. Scores are estimates from independent AI critic agents, not judges.

## The hackathon (checked Dec 25, 2026)

- **Global FinTech Innovation Challenge 2026** by Global Innovation League on Devpost: <https://global-fintech-2026.devpost.com/>
- Submissions close **Dec 26, 2026, 11:45 PM PST = Dec 27, 1:15 PM IST**. Judging Dec 27–29, winners Dec 30 ([schedule](https://global-fintech-2026.devpost.com/details/dates)).
- Students only, ages 13+, solo or team (no size limit stated), all countries with standard exceptions ([rules](https://global-fintech-2026.devpost.com/rules)).
- Judging criteria, no weights published: Creativity & Innovation, Execution & Functionality, Practical Impact & Relevance, Presentation & Clarity. "Technical complexity alone does not determine project quality."
- Required: name and short description, the problem, the solution and approach, at least one way to evaluate (screenshots, prototype, video, link, repo or results), and disclosure of significant pre-existing work, AI assistance and third-party resources. Video, repo and deployed app are optional but encouraged.
- AI-assisted development is allowed with disclosure. New projects and meaningful improvements of existing ones are allowed. Substantially identical duplicate submissions are prohibited. The rules don't address projects entered in other hackathons, so this entry is a distinct project from "Unsaid".
- Use public, simulated or authorised financial data; no private financial information or secrets.
- Prizes are non-cash (certificates, CodeCrafters VIP, credits). There is a separate **Most Secure Build** prize decided by the ArgosX leaderboard, which is one reason the app ships strict security headers and no backend.

## Evidence for the problem

- ₹22,495 crore lost to cyber fraud in 2025; investment fraud about 76% of losses, 35% of cases (MHA data, [ThePrint, Feb 2026](https://theprint.in/india/cybercrime-saw-24-spike-in-2025-indians-lost-rs-22495-crore-mainly-in-investment-scams/2859930)).
- Digital arrest scams: ₹1,935.51 crore lost in 2024 ([Inc42, Rajya Sabha reply](https://inc42.com/buzz/indians-lost-inr-1935-cr-to-digital-arrest-scams-in-2024-govt)).
- SEBI's seven-stage fake trading app explainer ([SEBI investor site](https://investor.sebi.gov.in/pdf/Fake%20trading%20app%20scam%20Landscape.pdf)); SEBI warning on invitation-only WhatsApp groups ([Business Today, Oct 2026](https://www.businesstoday.in/personal-finance/story/sebi-warns-investors-against-fake-stock-tips-on-invitation-only-whatsapp-groups-563162-2026-10-22)); stages and astroturfing described in [Open magazine](https://openthemagazine.com/business/the-profits-are-fake-is-the-crowd-too-inside-whatsapp-stock-tip-scams).
- Group scam with ~90 members, many of them apparently centrally controlled or automated, and a fake app whose balances were set on the server ([Check Point](https://blog.checkpoint.com/mobile/the-truman-show-scam-trapped-in-an-ai-generated-reality/)).
- SEBI's @valid UPI handles and SEBI Check ([Business Standard](https://www.business-standard.com/finance/personal-finance/pay-safe-invest-smart-sebi-s-new-valid-upi-handles-protect-your-money-125100200130_1.html)); SEBI "Verified" label for registered brokers' apps on Google Play, March 2026 ([5paisa summary](https://www.5paisa.com/news/sebi-launches-verified-app-label-initiative-to-curb-fake-investment-apps)).
- Students recruited as mule-account holders ([Punekar News](https://www.punekarnews.in/cybercrooks-target-pune-colleges-to-recruit-students-for-mule-bank-accounts-police-probe-reveals/)).
- Inoculation evidence: ShieldUp! RCT (Google Research), ~3,000 people in India, gains held at 21 days, temporary distrust of genuine offers that faded ([Google Research](https://research.google/pubs/shield-up-inoculating-users-against-online-scams-using-a-game-based-approach/), [arXiv](https://arxiv.org/abs/2503.12341)).
- WhatsApp × SEBI Scam Alert, Dec 8, 2026 ([Moneylife](https://www.moneylife.in/article/sebi-meta-launch-whatsapp-scam-alert-to-warn-users-about-suspicious-messages/82390.html)).

## Eight ideas (scored 1–10 on the four criteria, equal weight)

| # | Idea | User | C | E | I | P | Avg | Result |
|---|---|---|---|---|---|---|---|---|
| 1 | InnerCircle: live through a WhatsApp stock-tip scam | Young investors, parents | 8 | 8 | 9 | 9 | 8.5 | Kept, won |
| 2 | Tip Autopsy: backtest a finfluencer's tip and check SEBI registration | Finfluencer followers | 7 | 6 | 7 | 7 | 6.75 | Kept, killed by critic |
| 3 | Generic scam chat sparring | Anyone | 4 | 8 | 7 | 7 | 6.5 | Dropped: ShieldUp and others exist |
| 4 | My Real Inflation: personal CPI from MOSPI data | Salaried, students | 7 | 7 | 6 | 8 | 7.0 | Kept, killed by critic |
| 5 | Gig Buffer: safe-to-spend for irregular income | Gig workers | 6 | 8 | 7 | 6 | 6.75 | Dropped |
| 6 | Mule Check: spot "rent your bank account" offers | Students | 7 | 7 | 7 | 6 | 6.75 | Dropped |
| 7 | First Salary Decoder: CTC to in-hand | Freshers | 4 | 8 | 6 | 6 | 6.0 | Dropped: generic |
| 8 | Loan App X-ray: RBI app directory plus true APR | Borrowers | 7 | 6 | 8 | 7 | 7.0 | Dropped: too close to "Unsaid" |

## Critic rounds (each a fresh agent that saw only the ideas and the criteria)

| Round | Average | Main findings | What changed |
|---|---|---|---|
| 1 (3 ideas) | 78 / 61 / 61 | Tip Autopsy: SEBI's PaRRVA already verifies claims, data relies on scrapers. My Real Inflation: a calculator already exists. InnerCircle close to Flintech/FinSim. | Killed 2 ideas. Added measured pre/post with genuine items, a legitimate branch, tactic tags, share link. |
| 2 | 76 | Pre/post is not new (FinSim). Operator-console replay of your own run is the real novelty. Parents won't sit through 7 days. | Cut to 4 days, made Backstage the headline, added parent mode and safety features. |
| 3 | 80 | Backstage is watching, not doing. Drop the LLM persona. Label the Check Point source correctly. | Added the playable "Run the con" round, the registered-name trap, dropped the LLM. |
| 4 | 81 (85 if cut) | Scope too big for one person. Cite Con 'Em If You Can. | Cut to 3 days, ~22 messages, 5 bots, smaller checks. |
| 5 | 78 | Players expect a scam, so choices are predictable. Cut the message checker. | Added a money goal (end with the most money), a withdrawal that really works, and dropped the checker. |

**Strongest objection still standing:** players know it's a simulation, so the pre/post gains measure test-taking more than real resistance. The money goal, the working ₹1,000 withdrawal and false-alarm scoring reduce this but don't remove it. Only a field pilot can answer it.

**Cheapest day-1 test that could prove it wrong:** show Days 1–2 as a plain chat titled only "Wealth Circle" to 3–5 people (one parent-age) and ask "what do you do?" at each decision. If everyone leaves before the first deposit, Survive has no tension. If nobody can name the check that would have caught it afterwards, the debrief isn't teaching.

## App critic rounds (each a fresh agent that saw only the running app, README, abstract and criteria)

| Round | Average | Main faults found | Fixed |
|---|---|---|---|
| A1 | 83.25 | Key press crashed the villain reveal; Hinglish toggle did nothing mid-game; "Verify" always scored full marks; quiz/lever tactic mismatch; cramped play layout; phone Backstage; header at 320px | All |
| A2 | 86 | Number keys reached decisions behind the Sources modal; ghost run looked like the player's; half-English Hinglish modals; before/after shown as a red drop | All, plus a 20-second judge demo mode |
| A3 | 87.5 | No link-preview image; split screen lost on phone; leaving on Day 1 was a trivial "win"; "next" button above the replay | All (PNG preview, Chat/Console toggle, result badges) |
| A4 | 88 | Money rows didn't add up as labelled; round-2 score drop unexplained; "is this fintech?"; no pilot data | All but pilot data (needs real users), plus a "Help now" page |
| A5 | 86.5 | Fintech link was only claimed, not shown; results page overloaded; round-2 note wrong about set order; ShieldUp! credited loosely; villain round didn't say which move failed | All: point-of-payment concept (`?mode=embed`), simpler results, corrected note, Google Research citation, "worst move" line |
| A6 | 81.5 (stricter judge) | Results export dropped the main score; Backstage "money held" ignored the ₹1,000 withdrawal and lost the reported status; bank concept overclaimed (fixed signals, "Backstage engine"); phone Backstage hid the newest line; English left in the Hinglish console; a few loose source summaries | All: full export, net money and sticky status, editable bank demo with three visible rules, phone fit, translated console labels, corrected wording |
| A7 | 83 | Parent mode showed a "ghost" run that looked like the player's; bank rules were note-driven and paused a validated handle; stale story state after the group was deleted; villain-round trust change unexplained; one source detail (campaign language) unconfirmed | All: ghost explained and labelled, rules rebuilt around unvalidated first payments, end-of-story states, event shown separately, wording dropped |
| A8 | 83.75 | Bank demo misread amounts like 4,999.99; "first payment" could never be false; Backstage lead card showed checks before they happened; desktop timeline controls below the fold | All: strict amount parsing with its own error, saved payees, console derived from the timeline step, "auto-playing" hint |
| A9 | 83 | Lookalike `@valid` handles were cleared; villain round reset money already sent to ₹0 when Asha left; replay balance didn't scale with the amount; copy that ignored the player's choices | All: recognised-suffix list and lookalike warning, late-exit message keeps the money, scaled replay, Day 3 brief and results labels follow choices |

## Not verified

- Whether SEBI Check is fully live today (its page showed a pre-launch notice in a cached copy; news reports say it launched in Oct 2025).
- Whether ShieldUp! covered investment scams specifically.
- The fictional names were searched for exact matches ("Kuber Wealth Circle", "NovaGain Pro") with none found, but a collision can't be ruled out entirely.

## Website redesign and devil's-advocate rounds (Dec 26)

Three frontend agents worked in parallel on separate files: the website (home page sections and navigation), the game screens, and the bank concept page. Then three devil's-advocate judges (fintech practitioner, product designer, experienced Devpost judge) scored the running site, twice.

| Round | Fintech judge | Design judge | Overall judge | Main faults | Fixed |
|---|---|---|---|---|---|
| D1 | 80.5 | 82 | 81 | Results said "paid anyway" after checks that weren't followed by payment; demo dead end after Backstage; Back left the site; bank rules overclaimed; story too fast; stray folder | All |
| D2 | 81 | 83.25 | 82.5 | Operator log hidden at laptop sizes; decisions lost when rotating a tablet; ghost story broken when leaving at the IPO step; check answers guessable from order; bank rules wording; RBI's proposed one-hour hold not mentioned | All, plus the demo now ends on the results |

Not done (larger changes the judges suggested): randomised story per run, scripted scammer rebuttals after a check, a second country edition, a real pilot.
