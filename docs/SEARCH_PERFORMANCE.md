# Search performance log

Weekly review, newest entry at the top. **As of 2026-09-21 this tracks FOUR channels** — the pages
that lose on Google are winning on Bing and in AI answers, so Google alone tells half the story.

**The four channels to pull and cover each week:**
1. **Google (GSC)** — Performance → Search results, last 3 months, all tabs → xlsx. The impressions/
   clicks/position spine. Include the Page 1 roster (below).
2. **Vercel Web Analytics** — Top Pages / Countries / Referrers / Events CSVs + the dashboard totals.
   Real human traffic + engagement (form_submits) + referral mix. Discount bots (watch pageviews-vs-
   visitors divergence, esp. Japan/PL/BR high-pageview crawlers).
3. **Bing-index (Bing Webmaster Tools)** — Search Performance + Page Traffic + Keyword reports. Bing
   ranks pages Google buries (birth-card page 1 on Bing vs page 8 on Google). NOTE: "Bing clicks"
   counts only bing.com; DDG + Ecosia run on Bing's index and show as their own referrers in Vercel —
   so Bing-index reach = DDG + Ecosia + Bing combined (~half of search traffic now).
4. **AI citations (BWT AI Performance report)** — AI Performance Overview + AI Page Stats. How often
   answer engines (Copilot, ChatGPT via Bing) cite the site. AI cites the pages Google buries (blog
   explainers, birth-card, card pages). Citations ≠ clicks; it's a visibility/authority signal. Watch
   whether it grows AND whether chatgpt.com-style referrals grow with it.

Each week: drop the exports in ~/Downloads → diff against the last entry → add a new one covering all
four. Not every channel needs a fresh export every week, but the entry should note what moved in each.
**End every weekly entry with an "Optimization paths / to explore" section** — a short prioritized list
of what to act on (and what to merely watch/investigate), drawn from that week's data. Keep it concrete
and ranked by expected value; it's the "so what do we do" that turns the numbers into moves.
**Also run the conversion funnel each week:** `env $(grep -hE '^(DATABASE_URL|STRIPE_LIVE_SECRET_KEY)=' .env
.env.local | xargs) node scripts/weekly-funnel.mjs --since YYYY-MM-DD --until YYYY-MM-DD --chart-visitors N`
(N = that week's `/chart` visitor count from Vercel Top Pages). It prints the real **reached /chart → clicked Buy
→ paid** funnel from the DB + live Stripe (owner/test excluded); report it in the Conversions section. The live
Stripe key lives only in the gitignored `.env.local`.

**Always report % to Mediavine Journey** (threshold: 1,000 sessions / 30 days). Estimate from the
rolling ~30-day Vercel visitor count, discounted for bots (Vercel visitor ≈ session, cookieless).
Mediavine counts its own bot-filtered sessions, so report a raw and a bot-adjusted number and treat as
±. **Track the % as a traffic-health proxy ONLY, never a revenue goal — see the resolved question below.**

> **RESOLVED 2026-10-02 — is Mediavine worth it? NO.** Name Report (baby-names, a *normal* ad niche —
> not a woo problem, correcting the earlier framing) earns **$0.63 RPM / $3.54 a month on 5,619
> sessions**, because high-bounce lookup content earns ~nothing on display ads regardless of topic, and
> TA is the same content shape. The revenue model (docs/REVENUE_MODEL.md) confirms ads are a rounding
> error in every scenario (~0.8% of revenue even in the $470k optimistic case). And on a conversion-
> driven site, display ads would likely cannibalize more chart/sub conversion than they earn — net
> negative. The money is charts + subscription (the subscription at scale). Don't pursue Mediavine.

**Read the dates, not the label.** The export always says "Last 3 months" but the site has only
been indexed since early July 2026, so the real window is much shorter. Use the Chart tab's first
and last row as the true window.

**Don't over-read small numbers.** At current volume a single impression moves an average
position by tens of places. A metric is only worth acting on if it holds for two weeks or shows
up across several pages at once.

**Include a "Page 1 roster" each week** — the pages averaging position ≤ 10 in the window, grouped
by page type. It's the clearest running picture of what's actually ranking. To regenerate from an
export: filter the Pages tab to `position <= 10`, sort ascending. Two standing caveats to repeat
in the read: (1) these are *averages over the queries a page appeared for*, mostly on 1–2
impressions, so only the higher-impression rows are trustworthy; (2) "page 1" ≠ "where clicks come
from" — a page can rank just off page 1 yet out-earn everything on it by showing for far more
searches (see `/month/2026-08`).

---

## ⏰ Next-review reminders

- **✅ DONE 2026-11-23 — `/gift` submitted to GSC + Bing.** Tali confirmed. Watch for it entering the
  index / first impressions in the next review or two.
- **🧪 Year value-taste — first full week read (Dec 14) was WEAK + inconclusive.** Shipped Dec 4. Two weeks:
  Dec 7 (partial) 47 saw-$15 → 2; Dec 14 (full) 33 → **0**. Combined ~80 → 2 (~2.5%), no visible lift. BUT Dec 14
  was a 0-sale week for *everything*, so it's not a clean verdict. **Re-judge after another full week (Dec 21).**
  If still ~2% with normal sales elsewhere, move to the next value lever (tighten the free 12-month wheel, then price).
- **🚨 DEPLOY MISS CAUGHT Dec 14 — the chart-funnel CTAs (5c42750) sat unpushed for ~4 days.** Last turn's `git
  push` didn't go through; local `main` was 2 ahead of origin. Production kept routing birth-card CTAs to the
  `/tarot-birth-chart` explainer the whole time. **Pushed during the Dec 14 review.** Lesson: after a push,
  verify `origin/main` actually advanced (or curl a production marker) — don't assume the push ran.
- **🧪 FIRST REAL READ DUE Dec 21 — chart-funnel CTAs (5c42750), now actually live.** The Dec 7 "verdict" (chart
  converts 65%→38%→80%, just starved of traffic) stands, but the FIX — routing birth-card/birthday traffic into
  /chart via direct CTAs + the calculator-reveal button — only went live Dec 14. Dec 21 is its first true read:
  does `/chart` visitor count rise (was 14–20) and do chart sales follow?
- **👀 WATCH — SEO internal-link + FAQ changes are now LIVE** (deployed ~Nov 23). `/tarot-birth-card` keeps
  climbing (pos 24.9 → 16.8 → **15.7**); "tarot birth card" head term 60 → 42.9 → **38.3**. Compounding; keep watching.
- **🤖 Bot filtering — lower priority now.** The Windows wave receded on its own this week (Windows 1,103 → 483);
  Singapore datacenter traffic persists (242). Still worth a filtered view, but it's self-correcting for now.
- **Bigger exploration raised 2026-11-16:** a **birthday-anchored year reading** (your year runs from your
  birthday, so it's always 12 fresh months ahead — fixes the "stale mid-calendar-year" problem) paired with
  the **gift angle** as a birthday-gift product. Gift plumbing already exists (chart + year reading both mint
  a share-link; buyer sends it; `/gift/[token]` redeems). The work is reframing + surfacing, not new mechanics.
  Needs a proper product spike + Tali-authored reading copy; not a quick build. (Gains urgency given the
  $15 year reading's 0-conversion at peak season — a birthday-anchored framing may convert where calendar-year doesn't.)

---

## EXPERIMENT: Instagram Reels stop 2026-10-29 — what (if anything) were they doing?

Standing marker, not a weekly entry. Tali is cancelling the **$80/mo HeyCatch Reels tool on
2026-10-29** (unclear ROI; can't justify the cost regardless). Clean natural experiment: watch what
changes after the Reels stop. This is a SEPARATE account from the site's own `@heycatch/sdk`
analytics (instrumentation-client.ts + lib/serverAnalytics.ts), which stays — but confirm post-cutoff
that the SDK still reports (if it breaks, the two were linked after all; remove the SDK then). We don't
use HeyCatch in this review anyway (Vercel + GSC + BWT + DB/Stripe), so the experiment isn't blinded.

**Read it through the right lens.** Reels drive AWARENESS, not clicks. IG referrals are already
~0–2 visits/wk (see any weekly entry), so the referral line will NOT move and is not the test. The
Reels-sensitive signals are:
- **Branded search** ("tarot almanac" / "the tarot almanac") in GSC — the cleanest tell: someone sees
  a Reel, later Googles the name.
- **Direct traffic** (Vercel) — IG's in-app browser strips the referrer, so its clicks land in direct.
- **Overall visitor level** + **mobile %** (Vercel).
- **Engagement events + sales** (DB/Stripe), lagged.

**Pre-cutoff baseline (Reels ACTIVE), frozen 2026-10-23:**
- Branded search: **3 clicks / 119 impr over the full 3-mo window** ("tarot almanac" 2cl/55im pos 8.1;
  "the tarot almanac" 1cl/64im pos 11.0) = **0% of 916 clicks.** Near-zero and flat.
- Weekly visitors: Oct 5–12 ≈ 335, Oct 12–19 = 454 (Vercel). Mobile ~70%.
- Social referrals: IG 1–2/wk, FB ~10/wk, Threads 0.
- Sales: 2 ever (Sep 15 chart, Oct 22 own-chart), neither attributable to IG.

**The honest prior: expect little to change.** Branded search is already negligible AND flat while the
Reels have been running, which is itself weak evidence they built little brand recall that sticks. If
the Reels were working, branded search should have been climbing. Base case is a near-flat read after Oct 29.

**Confounder to respect:** organic SEO is still ramping (GSC clicks rising WoW). A steady total after
Oct 29 could mean "Reels did nothing" OR "SEO backfilled a Reels-propped number." Read every signal as a
change in TREND vs. the SEO curve, not an absolute level, and give it 2–3 weeks of lag. Revisit
deliberately in the ~Nov 16 and ~Nov 23 reviews.

> **FIRST CLEAN READ (2026-11-09) — no effect, as predicted.** The first full post-Reels week (Nov 2–9)
> grew on every axis: traffic +20% to a new high, Google clicks +44%, and **branded search rose 7 → 10**
> with the Reels off. Nothing dropped. The Reels were not driving traffic, awareness, or branded search;
> the $80/mo cut costs nothing measurable. One more week (~Nov 16) to fully confirm, but the result is clear.

---

## Reference: ad-revenue path (Mediavine) — added 2026-08-06

Strategic context, not a weekly entry. Rationale: paid acquisition failed on conversion (see the
post-mortem) and getting anyone to pay for a $12 chart is a long road, so display ads are a
game-plan *supplement*. Mediavine is the chosen "quality" network. Verified 2026-08-06 against
Mediavine's own pages.

**The thresholds changed Jan 2026.** The old flat 50,000-sessions entry bar is retired. New shape:
- **Journey by Mediavine** (the on-ramp, and it *is* Mediavine, not a lesser network): **1,000
  sessions / 30 days**, no revenue minimum, 70% rev share, runs on the Grow plugin.
- **Official** (full ad management): auto-upgrade once the site earns **$5,000 in ad revenue over a
  trailing 12 months**. Higher tiers (Select/Signature/Premiere) are revenue bands far above us.

**Track SESSIONS, not impressions.** Mediavine counts sessions (≈ visitors, ~20–30% below
pageviews) — that's the Vercel "visitors" number, NOT GSC clicks or impressions. The chain is
impressions → clicks (organic CTR ~1.3%) → sessions. So the weekly number to watch against the
1,000 target comes from Vercel Web Analytics, once the paid-traffic residue clears and it reads
true organic.

**Where we stand (2026-08):** roughly ~150–300 organic sessions/mo (hard to pin — the Vercel 315
visitors/3mo was ad-inflated). Call it ~15–25% of the way to Journey entry.

**The 50k wall didn't vanish, it moved.** At an estimated ~$10 blended RPM, the $5,000/12-mo
auto-upgrade needs ~40,000 sessions/mo. Rough revenue ladder (all ±wide, see RPM caveat):

| Milestone | Sessions/mo | ~Monthly ad $ |
|---|---|---|
| Journey entry | 1,000 | ~$10 |
| — | 5,000 | ~$50 |
| Meaningful | 20,000 | ~$200 |
| Official upgrade ($5k/yr) | ~40,000 | ~$400 |

So: entering Journey (1,000 sessions) is a real 2027 milestone; ads producing *meaningful* money
(hundreds/mo) needs tens of thousands of sessions = 2028+ on the current organic curve. Long-game
supplement, not a near-term revenue fix.

**RPM reality (the real constraint):** no tarot-specific RPM data exists in the by-niche datasets
— the niche is too small to appear, which itself signals thin advertiser demand. Proxies: finance
$15–40+, health/wellness $10–28, gaming/entertainment $2–7. Tarot/spiritual most likely ~$5–15
blended, brand-safety-discounted. **Geo drags it lower:** non-US/UK/CA/AU traffic earns 50–80%
less, and our traffic is only ~47% US (big India/Indonesia/Mexico slices). Blended RPM likely sits
low in that range.

**Content policy: no ban found; risk is RPM softness, not rejection.** Mediavine placing advertiser
ads on a tarot site is a different transaction from ad networks (Teads/LinkedIn) banning tarot
*service ads* — the latter is what blocked us on Google Ads and doesn't apply here. Mediavine's
stated bar is original/audience-first content + brand-safe human traffic + good Google AdSense
standing, and our human-authored, non-generated content is exactly their stated preference — a real
approval edge as they fight AI filler. **OPEN / to verify:** couldn't read the Journey prohibited-
content list directly (page 403'd); confirm with Mediavine in writing that tarot/divination content
is in bounds before building around this.

**What to do now:** nothing to act on — it's a sessions game and we're early. Start noting the
weekly organic **sessions** figure (from Vercel) alongside impressions, tracking toward 1,000.

---

## 2026-12-14 (window: GSC Sep 13–Dec 12 / Dec 7–14 Vercel) — ZERO sales on a quiet, softer week; AND a deploy miss: the chart-funnel CTAs never shipped

Two findings, one of them on us. (1) **0 sales** — 0 signups, 0 Stripe sessions even started — after the 4-sale week.
Traffic softened (real humans ~−9%, funnel volume down more), so it reads as a quiet mid-December week, not a
breakage: nothing touching checkout changed, and the same code sold days ago. (2) **The chart-funnel CTAs
(commit 5c42750) were never pushed** — local `main` was 2 ahead of origin. So production still routes every
birth-card CTA to the `/tarot-birth-chart` explainer; **this week is NOT a read of that experiment — it never
started.** (Pushed as part of this review.) The year value-taste (85de4c0) *did* ship Dec 4, so that one is a
real, if weak, read.

### ⭐ The two experiment reads
- **Year value-taste (live since Dec 4), first full week:** finder **46** → saw $15 **33** → bought **0**.
  Two weeks combined: ~80 price-seers → 2 buyers (~2.5%). **No lift visible yet.** But n is tiny and this was a
  0-sale week for *everything*, so it's inconclusive, not a failure. The `/personal-year-card/sample` page drew
  8 visitors (people using the taste's "read the whole sample" link), so the mechanism is being used.
- **Chart-funnel CTAs: NOT DEPLOYED.** chart_buy_cta_viewed 7 is the OLD routing. Real first read is next week,
  now that 5c42750 is live. (/chart 14 → saw $12 7 → bought 0 this week, on the old paths.)

### 1. Google (GSC) — window ends Dec 12 (healthy, still climbing)
- Cumulative **3,228 cl / 107,220 impr** (was 2,924 / 95,301). Last 7 (Dec 6–12): **351 cl / 13,749 impr** vs
  prev **380 / 12,939** — clicks −8%, impr +6%, **position improved** (Dec 11–12 at pos 10.6 / 10.9, best yet).
- `/personal-year-card` **102 cl / pos 8.4** (was 76 / 8.69) — still climbing. 2027 blog **117 cl / pos 8.56**.
  `/birthday` 193 cl / pos 5.98. `/tarot-birth-card` **pos 16.07** (was 15.63) — plateaued/slightly slipped.
- So Google is fine. No manual-action or indexing signal of trouble here; the 0 sales is a demand/volume story,
  not a search-visibility one.

### 2. Vercel — Dec 7–14 (−30% PV headline = bots + a real ~9% human dip)
- Headline **1,024 visitors (−17%), 1,910 pv (−30%), bounce 80%.** Real humans **≈ 553** (iOS 351 + Android 154
  + Mac 48) vs ~608 — down ~9%, driven by **Android 207 → 154**; iOS flat, US 359 flat. Bots steady (SG 267 + CN 66).
- **Funnel volume down across the board:** year finder 63 → **46**, saw-$15 47 → **33**, chart CTA 13 → **7**,
  birth-card finder 21 → **12**. Fewer people in the funnels, then 0 of them converted.
- Referrers: Google 363, Bing-index (DDG 50 + Ecosia 17 + Bing 13) = **80**, **chatgpt.com 6** (up from 2),
  facebook 3. **No checkout.stripe.com referral** — consistent with 0 sales.
- Top pages: `/personal-year-card` 58 (#1), `/birthday` 36, `/tarot-birth-card` 31, `/tarot` 30, `/chart` 14,
  `/personal-year-card/sample` 8, `/draw` 3 (still barely discovered).

### 3. Bing-index (BWT)
- Last 7 (Dec 6–12): **~14 clicks / ~349 impr** (was 15 / 271). Flat. Referrals 80/wk (was 90).

### 4. AI citations (BWT)
- Last 7 (Dec 6–12): **~267 total, ~38/day** (was ~50) — softer, but Dec 8–9 spiked (68, 75 / 11–18 pages).
  chatgpt.com referral up to 6. Still healthy; the week's dip tracks the general traffic softening.

### Mediavine Journey: health proxy only (resolved NO)
~553 real humans/wk, still over the 1,000/30-day bar. Not pursuing.

### Conversions: ZERO (the dog that didn't bark)
From DB + live Stripe (owner/test excluded). **Dec 7–14: 0 signups → 0 paid → $0.** No Stripe session even
started. Almost certainly demand/volume (funnel traffic down, mid-Dec lull) rather than a broken path — nothing
touching checkout deployed, and the same code sold through Dec 7. **To rule breakage fully out, next step is a
live buy-path smoke test.** All-time real paid unchanged at **11** (7 charts + 1 sub + 3 year readings).

### Baseline to beat next week
Google last-7: 351 cl / 13,749 impr (cum 3,228 / 107,220), pos improving (~10.9). Real humans ~553. Bing-index
80 referrals. AI ~38/day. All-time paid 11. **Year funnel:** finder 46 → saw-$15 33 → 0. **Chart funnel (now
deployed):** /chart 14 → saw-$12 7 → 0 (old routing — next week is the real first read of 5c42750).

### Optimization paths / to explore
Ranked by expected value:
1. **Confirm the push stuck and the chart CTAs are live** (done this review) — then next week is the first true
   read of whether routing birth-card traffic into /chart lifts chart conversion.
2. **Smoke-test the live buy path** (chart + year checkout → Stripe page, no payment) to 100% rule out that the
   0-sale week is a broken button, not just soft demand. Cheap insurance given the stakes.
3. **Don't over-read one 0-sale week.** Sales have run 1–2–2–4–0; a zero after a four is regression to a low-
   volume mean on a holiday-adjacent week, not a trend. Re-judge the value-taste after another full week.
4. **Watch the Android dip** (207 → 154) — if it persists it's a real audience change; one week is noise.
5. Google and indexing are healthy; no SEO action needed this week.

---

## 2026-12-07 (window: GSC Sep 6–Dec 5 / Nov 30–Dec 7 Vercel) — BEST SALES WEEK EVER (4 paid), and the chart funnel's first read flips the diagnosis: chart converts fine, it's STARVED of traffic

The week both funnels are finally instrumented — and they tell **opposite** stories. The year reading has
plenty of traffic and leaks at **value**; the chart converts beautifully and is starved of **traffic**. Two
different problems, two different fixes. Also: **4 paid this week** ($54) — 2 charts + 2 year readings — the
best week yet, and the mobile sticky bar completed its first sale.

### ⭐ The two funnels side by side — the week's most useful read
- **YEAR reading:** finder **63** → saw $15 **47 (75%)** → bought **2** (~4.3% of price-seers, up from 1.7%).
  Still value-limited. BUT the value-taste experiment only went live **Dec 4** (3 of 7 days), so this is NOT a
  clean read — next week is. The 2 sales can't be credited to the taste yet.
- **CHART (first read ever):** /chart **20** → saw $12 `chart_buy_cta_viewed` **13 (65%)** → clicked Buy **5
  (~38% of price-seers)** → paid **4 (80% of starts)**. **Verdict: the chart's leak is NOT visibility (65%
  reach the price) and NOT value (38%→80% convert) — it's TOP-OF-FUNNEL VOLUME.** Only 20 people reached /chart
  vs 63 for the year finder. The chart is a healthy machine fed too little.
- **So:** year reading = fix value (taste shipped, read it next week); chart = feed it traffic. The natural
  feeders are already high-traffic: `/tarot-birth-card` (38 Vercel visitors), `/birthday` (60), `/tarot-birth-chart`
  (21). If the chart converts at 38%→80% once seen, routing birthday/birth-card readers toward /chart is high-EV.

### 1. Google (GSC) — window ends Dec 5
- Cumulative **2,924 cl / 95,301 impr** (was 2,567 / 81,152). Last 7 (Nov 29–Dec 5): **380 cl / 12,939 impr** vs
  prev **349 / 13,452** — clicks **+9%**, impr −4%, position holding ~12, CTR up (2.6–3.1%/day).
- **Year-card cluster still climbing:** 2027 blog **113 cl / pos 8.46** (was 88 / 8.3); `/personal-year-card`
  **76 cl / pos 8.69** (was 48 / 9.4) — clicks up, page 1 held. New calculator-intent queries ranking:
  "tarot year card calculator 2026" 7 cl / pos 7.52, "tarot card of the year 2027" 5 cl / pos 8.88. The hub's
  seasonal metadata targeting is working.
- **`/tarot-birth-card` plateaued: pos 15.63** (was 15.7, 16.8, 24.9). The post-deploy climb paused this week —
  watch whether it resumes or has found its ceiling at ~15.
- `/birthday` hub 182 cl / pos 5.84, still the click engine. "tarot birth chart" head term unchanged (11 cl /
  pos 8.26 — the settled-dead CTR query; don't touch).

### 2. Vercel — Nov 30–Dec 7 (−8% headline is bot churn; real humans flat-to-up again)
- Headline **1,123 visitors (−8%), 2,492 pv (−1%), bounce 77%.** Bot distortion persists: **Singapore 264 + China
  81 = 345** datacenter visitors; Windows back up to 444. **Real humans ≈ iOS 353 + Android 207 + Mac 48 ≈ 608**
  (was ~580) — up. Desktop/mobile near-even (563 / 543).
- Referrers (clean): **Google 406** (was 370), Bing-index **DDG 58 + Ecosia 20 + Bing 12 = 90** (was 83),
  **checkout.stripe.com 3** (the sales), **chatgpt.com 2** (AI referral back). US 359 is the real base.
- Top pages: `/personal-year-card` **79** (still #1, off its 110 peak), 2027 blog 61, `/birthday` 60, `/` 44,
  `/tarot-birth-card` 38, `/tarot` 35. A delivered reading got viewed in-period
  (`/personal-year-card/reading/cmx…` 2) — delivery pipeline confirmed working.
- Events: personal_year_card finder **63/120**, **year_buy_cta_viewed 47**, birth_card_finder 21,
  **chart_buy_cta_viewed 13** (NEW — first read), bearing_finder 8, personal_month_card 6.
- Year-picker intent: **2027 chosen 59×**, 2026 18×, 2025 6×, 2028 1× — 76% pick next year. The seasonal
  default-year logic is landing people on the right year.
- `/draw` just shipped: 1 visitor. No data yet — entry points only went live this week.

### 3. Bing-index (BWT)
- Last 7 (Nov 29–Dec 5): **~15 clicks / ~271 impr** (was 17 / 350) — slightly soft. Referrals 90/wk (was 83).

### 4. AI citations (BWT)
- Last 7: **~50/day, flat-high** (Nov 28–Dec 4 ≈ 365). **Dec 1 peaked 78 cites / 15 cited pages.** (Dec 5 = 8 is
  a partial-day export, ignore.) Still the quiet authority engine; chatgpt.com referral reappeared in Vercel.

### Mediavine Journey: health proxy only (resolved NO)
~608 real humans/wk, comfortably over 1,000/30-day on real traffic. Not pursuing.

### Conversions: 4 PAID — best week ever ($54)
From DB + live Stripe (owner/test excluded). **Nov 30–Dec 7: 3 signups → 4 paid.** 2× $12 own-chart (one
**chart_sticky** — the mobile sticky bar's FIRST completed sale; one **chart_paywall**), 2× $15 year reading
(both clean, no abandonment). 1 gift-chart checkout started → abandoned. No new subscription. **All-time real
paid now 11** (7 one-off charts + 1 subscription + 3 year readings).

### Baseline to beat next week
Google last-7: 380 cl / 12,939 impr (cum 2,924 / 95,301). Real humans ~608. Bing-index 90 referrals / 15 BWT
clicks. AI ~50/day. All-time paid 11. **Year funnel:** finder 63 → saw-$15 47 → bought 2. **Chart funnel:**
/chart 20 → saw-$12 13 → clicked 5 → paid 4. 2027 blog pos 8.46, `/personal-year-card` pos 8.69,
`/tarot-birth-card` pos 15.63. **Watch:** first CLEAN read of the year value-taste (full week live); does the
chart keep converting; does `/tarot-birth-card` resume climbing.

### Optimization paths / to explore
Ranked by expected value:
1. **Feed the chart funnel — it converts, it just starves.** 20 → 13 saw → 5 clicked → 4 paid is a healthy
   machine. The highest-EV move isn't fixing the chart, it's routing the birthday/birth-card traffic (which
   already dwarfs it) toward /chart. Audit internal links from `/tarot-birth-card`, `/birthday`, `/tarot-birth-chart`
   into the chart. This is the clearest "do something" of the week.
2. **Read the year value-taste next week (first clean week).** Don't touch it until Dec 14's numbers. If
   price-seers→buyers lifts above ~4%, it worked; if flat, the next lever is tightening the free 12-month wheel.
3. **Ride year-card season — still the engine.** Page-1 Google, 76% pick 2027, 2 year sales. ~3–5 weeks runway
   (people plan through Dec/Jan).
4. **Watch `/tarot-birth-card`** — climb paused at pos ~15.6; see if it resumes or ceiling'd.
5. Leave "tarot birth chart" CTR alone (settled dead).

---

## 2026-11-30 (window: GSC Aug 30–Nov 28 / Nov 23–30 Vercel) — FIRST YEAR-READING SALE, and the instrumentation says its leak is VALUE not visibility; bot wave receded

Two big things. (1) The $15 year reading sold for the first time ever, and the `year_buy_cta_viewed`
instrumentation (shipped Nov 25) immediately told us WHY it was stuck: it's not that people don't see the
price — 73% of finder users reach the $15 CTA — it's that seeing $15 they don't buy. A value/price problem,
not a visibility one. (2) The headline Vercel −36% is the bot wave LEAVING, not a real drop; real humans are flat-to-up.

### ⭐ The year-reading instrumentation (first read) — the week's most useful number
- personal_year_card finder: **81 uses** → **year_buy_cta_viewed: 59** (73% of finder users scroll to and see the
  $15 ask) → **1 bought**. So only ~1.7% of people who SEE the $15 price buy it.
- **Verdict: the leak is value/price, not visibility.** Most people reach the ask; they decline it. The fix is the
  value equation (the free 12-month wheel may give away too much, the $15 value isn't vivid enough, or the price),
  NOT surfacing the CTA. Caveat: price-seers n=59 is solid; buyers n=1 is not — hold for more weeks before acting.

### 1. Google (GSC) — window ends ~Nov 28
- Cumulative: clicks **2,567** (was 2,237), impr **81,152** (was 68,543). Last 7 (Nov 22–28): **349 / 13,452** vs
  prev 7 **329 / 13,185** — clicks +6%, impr flat-high. Steady climb.
- **Year-card season still accelerating:** `/blog/2027-tarot-year-card` **88 cl / 4,478 impr / pos 8.3** (was
  56 / 2,725 — clicks +57%); `/personal-year-card` jumped to **pos 9.4** (was 12.5), 48 cl / 2,018 impr — now PAGE 1.
- **`/tarot-birth-card` keeps climbing post-deploy: pos 15.7** (was 16.8, was 24.9 three weeks ago), 4,592 impr, 27 cl.
  The internal-link deploy (~Nov 23) is compounding. "tarot birth card" head term pos **38.3** (was 42.9, was 60).
- `/birthday` hub 163 cl / pos 5.9. Birthday detail agg **1,838 cl / 37,734 impr / 363 pages** = still ~78% of all clicks.
- `/tarot-birth-chart` steady pos 11.6. "tarot birth card calculator" pos 13.3, 712 impr (holding page 2, clicks 2→4).

### Query hold resolved: "tarot birth chart" CTR is permanently stuck
- **11 cl / 1,135 impr / CTR 1.0% / pos 8.3 — identical for THREE weeks.** The Nov-10 title change is conclusively
  dead for CTR. Stop touching the snippet; this page needs position movement (authority/time), not copy tweaks.

### 2. Vercel — Nov 23–30 (the −36% is bots LEAVING, not a real drop)
- Headline **1,095 visitors (−36%), 2,265 pv (−16%), bounce 77%** — but **Windows crashed 1,103 → 483** (the bot
  wave receded). **Real humans ≈ mobile 524 (iOS 330 + Android 199, UP from 480) + Mac 53 ≈ ~580, flat-to-up.**
  Singapore datacenter still present (242). So real traffic held/grew; the top line fell only because bots left.
- Referrers (clean): **Google 370** (was 337), Bing-index **DDG 45 + Ecosia 20 + Bing 18 = 83** (was 71),
  **checkout.stripe.com 3** (the sales), instagram 1, tiktok 1. No chatgpt/gemini this week.
- Top pages: `/personal-year-card` **110** (nearly tripled — the runaway #1), 2027 blog 56, `/birthday` 42, and a
  wall of `/personal-year-card/[card]` detail pages (justice 19, moon 18, strength 15…). Year-card season owns the site.
- Events: personal_year_card finder **81** (was 32 — more than doubled), **year_buy_cta_viewed 59** (new),
  birth_card_finder 16, personal_month_card 10, birthday_reveal 9.

### 3. Bing-index (BWT)
- Last 7 (Nov 22–28): **~17 clicks / ~350 impr** (was 15 / 286). Referrals 83/wk (was 71). Still climbing slowly.

### 4. AI citations (BWT)
- Last 7: **~348 citations / ~50 a day** (flat vs ~352). Nov 25 peaked at **90 cites / 19 cited pages**. Flat-high.

### Mediavine Journey: health proxy only (resolved NO)
Cleaner this week (bots receded) but SG remains. ~580 real humans/wk, flat, comfortably over the 1,000/30-day bar
on real traffic. Not pursuing.

### Conversions: TWO sales, including the first year reading
From DB + live Stripe. **Nov 23–30: 2 signups → 2 paid.** One $12 own-chart (**chart_paywall** — the paywall box's
3rd chart sale; sticky bar still 0 completed), and the **FIRST $15 year-ahead reading EVER** (clean, no abandonment).
reached /chart 19 → clicked Buy 2 → paid 2. No new subscription (Kelly still the only sub). **All-time real paid now 7**
(5 one-off charts + 1 subscription + 1 year reading).

### Reels experiment — closed (no change; see prior entry)

### Baseline to beat next week
Google last-7: 349 cl / 13,452 impr (cumulative 2,567 / 81,152). Real humans ~580. Bing-index 83 / 17 BWT clicks.
AI ~50/day. All-time paid 7. Year funnel: finder 81 → saw-$15 59 → bought 1. `/tarot-birth-card` pos 15.7,
`/personal-year-card` pos 9.4, 2027 blog pos 8.3. **Watch:** chart_buy_cta_viewed (first read Dec 7); a 2nd year-reading
sale (is the first repeatable?); does `/tarot-birth-card` keep climbing.

### Optimization paths / to explore
Ranked by expected value:
1. **Year reading is a VALUE problem — act on that, not visibility.** 73% see $15, ~2% buy. When there's volume to
   justify a test, the levers are: tighten the free 12-month wheel (it may be satisfying the curiosity that would
   otherwise convert), make the $15 value vivid (what you actually get), or test price. Do NOT spend effort surfacing
   the CTA — people already reach it.
2. **Ride year-card season — it's the engine and it's now converting.** `/personal-year-card` page 1, 2027 blog 88
   clicks, finder 81, and it produced the first $15 sale. ~4–6 more weeks of runway (people plan 2027 through Dec/Jan).
3. **Watch the chart instrumentation (Dec 7 first read)** — then we'll know if the $12 chart's leak is visibility or
   price, the same way we now know the year reading's.
4. **Let `/tarot-birth-card` keep compounding** (pos 15.7 and climbing post-deploy); no new action, just watch.
5. CTR on "tarot birth chart" is settled dead — stop tuning it.

---

## 2026-11-23 (window: GSC Aug 23–Nov 21 / Nov 16–23 Vercel) — year-card season PEAKS on Google, but the $15 reading still converts zero; bot wave persists

The clean signal (Google + AI) is strongly up; the two things to act on are both conversion, not traffic.
Year-card season is landing hard in search, yet the product that season should sell (the $15 year reading)
has still never sold. And the Vercel bot wave from last week repeated and grew, so read the top line off
mobile + GSC again.

### 1. Google (GSC) — window ends ~Nov 21 (the clean, bot-filtered signal)
- Cumulative: clicks **2,237** (was 1,927), impr **68,543** (was 56,054) — still climbing hard.
- Last 7 (Nov 15–21): **329 cl / 13,185 impr** vs prev 7 **305 / 10,312**. Clicks +8%, impr **+28%** (long-tail
  surging with year-card season).
- **Year-card cluster is the breakout:** `/blog/2027-tarot-year-card` **56 cl / 2,725 impr / pos 8.1** (was
  34 / 1,577 / 7.9 — clicks +65%); `/personal-year-card` jumped to **pos 12.5** (was 16.7), 32 cl / 1,251 impr.
- **`/tarot-birth-card` moving on its own, pre-deploy: pos 16.8** (was 24.9), impressions **doubled to 4,150**,
  21 cl. The internal-link work committed this session isn't live yet, so this is organic momentum — the
  deploy should accelerate it, not take credit for it.
- **`/birthday` hub 154 cl / 10,773 impr / pos 6.0** (was 131 / 9,159 / 6.3). Birthday detail pages agg
  **1,683 cl / 33,706 impr / 363 pages**. Birthday system = **~82% of all clicks** (1,837 of 2,237). Still the engine.
- `/personal-month-card` 27 cl / pos 7.7 (up from 8.5). `/tarot-birth-chart` steady 26 cl / pos 11.6.

### Query holds (the Nov-10 experiment reads, now ~2 weeks indexed)
- **"tarot birth chart": CTR still 1.0% at pos 8.3.** The Nov-10 title change did NOT move CTR after two weeks.
  **That lever is spent — CTR isn't the unlock, position is.** Stop tuning the snippet; work the position.
- **"tarot birth card calculator": pos 13.1, 676 impr** (was pos 30.7, 98 impr) — the calculator query SURGED,
  now page 2, first 2 clicks. The winnable near-term term (page has the calculator; internal links now committed).
- "tarot birth card" head term pos 42.9 (was 60.4) — creeping up, still page 4–5, 0 clicks (contested incumbents).
- Angle queries: couldn't isolate cleanly in this export; FAQ-schema read still inconclusive, carry it.

### 2. Vercel — Nov 16–23 (bot-inflated AGAIN; discount the totals)
- Headline **1,656 visitors (+9%), 2,555 pv (−1%), bounce 87%** — but **Windows 1,103** (was 789) and
  **Singapore 272** (272 visitors / 284 pv ≈ 1 pv each = datacenter) are the bot signature, bigger than last week.
- **Real humans ≈ mobile 480 (iOS 319 + Android 166) + Mac 48 ≈ ~530–600**, roughly flat vs last week's ~620.
  The +9% is bots, not growth.
- Referrers (clean/human): **Google 337** (was 328), Bing-index **DDG 41 + Ecosia 15 + Bing 15 = 71** (was 62),
  Pinterest 4, Brave 1, Yahoo 1, FB 1. **No chatgpt/gemini referral this week** (last week had 1 gemini).
- Top pages (visitors): `/personal-year-card` **41** (top page — season), `/` 36, `/birthday` 36,
  `/blog/2027-tarot-year-card` 33, `/tarot` 31, `/tarot-birth-card` 31, `/chart` 21, `/tarot-birth-chart` 20.
- Events: personal_year_card finder **32** (was 34 — flat, still #1), **birth_card_finder 21 (was 7 — tripled)**,
  personal_month_card 8, birthday_reveal 5, bearing_finder 4. No lookup_someone this week.

### 3. Bing-index (BWT)
- Last 7: **15 clicks / 286 impr** (was 7 / 279) — clicks **doubled**, impressions steady. Referral side
  (DDG+Ecosia+Bing) 71/wk, up from 62. Slow, real improvement.

### 4. AI citations (BWT)
- Last 7 (Nov 15–21): **~352 citations / ~50 a day** (was ~272 / ~39), **+29%**. Nov 18 peaked at **80 cites /
  14 cited pages**. Growing, but still no AI *referrals* in Vercel — citations are an authority signal, not traffic.

### Mediavine Journey: health proxy only (resolved NO)
Raw 30-day count is bot-inflated again, so the % isn't meaningful. On ~550–600 real humans/wk the trend is roughly
flat, comfortably above the 1,000/30-day bar on real traffic. Not pursuing (ads ≈ $3.54/mo on comparable traffic).

### Conversions: reverted to ZERO paid (and the year reading still has never sold)
From DB + live Stripe. **Nov 16–23: 2 signups → 0 paid** (chart 0 · subs 0 · year 0 · gift 0). One own-chart Buy
click, from **chart_sticky** (the mobile sticky bar — so that placement IS generating clicks), abandoned at Stripe
(session expired). No 2nd subscription. **The $15 year reading is still 0 sales ever**, and this was PEAK year-card
season (finder 32, `/personal-year-card` pos 12.5, 2027 blog 56 clicks). Demand is unmistakably there; the
conversion step is the leak. All-time real paid still **5** (4 one-off charts + 1 subscription).

### Reels experiment — SECOND clean week, CLOSED
Reels have been off since Oct 29. Second full post-Reels week grew again (traffic +9%, Google clicks +8%, AI
citations +29%); nothing dropped. **Confirmed: the $80/mo Reels tool was doing nothing measurable. Experiment closed.**

### Baseline to beat next week
Google last-7: 329 cl / 13,185 impr (cumulative 2,237 / 68,543). Real humans ~550–600 (ignore the 1,656 Vercel figure).
Bing-index 71 referrals / 15 BWT clicks. AI ~50/day. All-time paid 5. `/tarot-birth-card` pos 16.8, "tarot birth
card calculator" pos 13.1, `/personal-year-card` pos 12.5, `/blog/2027-tarot-year-card` pos 8.1.

### Optimization paths / to explore
Ranked by expected value:
1. **Instrument + fix the $15 year-reading funnel — the clearest gap on the site.** Season peaked, demand is
   proven (finder 32, page pos 12.5), and it still converts zero. Instrument `/personal-year-card` → buy step;
   find the drop. This is the active "do," not a watch.
2. **Push the committed SEO work + submit `/gift` to GSC/Bing.** Birth-card is already climbing (pos 24.9→16.8);
   the internal-link/FAQ deploy should compound it. `/gift` still unsubmitted.
3. **Chase "tarot birth card calculator" to page 1** — it jumped to pos 13.1 with 676 impr, clear calculator
   intent, the page already is a calculator. Internal links (now committed) plus surfacing "calculator" language.
4. **Set up bot filtering** (or always read mobile+GSC). The Windows/SG datacenter wave is now a recurring fixture.
5. **Explore the birthday-anchored year reading** (see reminder) — the calendar-year $15 reading's zero-conversion
   at peak season is itself evidence the framing may be the problem, not just the funnel.

---

## 2026-11-16 (window: GSC Aug 15–Nov 14 / Nov 9–16 Vercel) — FIRST SUBSCRIPTION; and the "+78%" is a bot wave, not growth

Two headlines, one real and one fake. The real one: **the first subscription ever** (Kelly, $7/mo, Nov 15 —
confirmed active, already made 5 charts). The fake one: Vercel shows **1,299 visitors (+78%)**, but that is a
**bot wave, not real traffic** — desktop 850 outran mobile 441 for the first time ever, Windows alone was 789
(normally ~90–130), bounce jumped to **86% (+18%)**, and the geo table is full of tells (KR 10 visitors / 333
pageviews = 33 pv each, plus sudden BR 71 / VN 34 / EC 31 / CO 30 / VE 20). **Real human traffic (mobile ~441)
is flat vs last week's 449.** GSC (which Google bot-filters) agrees: clicks ~flat. So read this week off GSC +
the subscription, and discount the Vercel top line entirely.

### 1. Google (GSC) — window Aug 15–Nov 14 (the clean, bot-filtered signal)
- Cumulative: clicks **1,927** (was 1,626), impr **56,054** (was 46,085) — still climbing hard.
- The week held: last 7 (Nov 8–14) **305 clicks / 10,312 impr / pos 8.1**, vs prev 7 319 / 8,502 / 6.5.
  Clicks ~flat (−4%), impr +21%, position eased 6.5 → 8.1 (more long-tail impr; money pages still rose).
- **`/birthday` still exploding: 131 clicks / 9,159 impr / pos 6.3** (was 95 / 6,917 / 7.0). The engine.
- **`/personal-year-card` jumped: pos 16.7** (was 23.4), 26 clicks / 877 impr — year-card season landing
  on the hub now, not just the blog. **`/blog/2027-tarot-year-card`: 34 clicks / 1,577 impr / pos 7.9**
  (was 20 / 860) — the +2,132% impression alert is real and converting to clicks.
- **"tarot birth chart" query: 1,011 impr, but CTR still 1.0% at pos 8.3.** The Nov-10 title/CTR change has
  only ~4 indexed days, so no read yet — watch next week. Impressions keep growing (881 → 1,011).
- Angle queries: 57 / 222 impr / **0 clicks**. FAQ schema (Nov 10) also too recent. Still the pending watch.

### 2. Vercel — Nov 9–16 (bot-inflated; discount the totals)
- Headline **1,299 visitors (+78%), 2,248 pageviews, bounce 86% (+18%)** — but **desktop 850 / Windows 789**
  with 86% bounce is the bot signature. **Real humans ~mobile 441 (flat) + ~180 real desktop ≈ ~620.**
- Referrers (these look human/clean): **Google 328**, Bing-index (DDG 38 + Ecosia 20 + Bing 4) = **62**,
  Pinterest 4, **gemini.google.com 1 (first Gemini referral!)**, t.co 1, Facebook 1. No chatgpt.com.
- **Year-card season is real in the events:** personal_year_card finder **34** (was 17 — doubled, the runaway
  top event), personal_month_card 8, birthday_reveal 9, birth_card_finder 7. New event: **lookup_someone 1**
  (a subscriber making a chart for someone — fits Kelly's 5 charts).

### 3. Bing-index (BWT)
- DDG 38 + Ecosia 20 + Bing 4 = **62/wk** (was 77). Down a bit. BWT search report: last 7 **7 clicks / 279 impr**
  (was 12 / 299) — clicks soft, impressions steady.

### 4. AI citations (BWT)
- Last 7 (Nov 8–14) **~272 citations (~39/day)**, down from ~394 (**−31%**) — the early-Nov spike receded to a
  still-healthy baseline. First **gemini.google.com** referral appeared in Vercel, a new AI surface.

### Mediavine Journey: unreadable this week (bot wave)
The raw 30-day count is inflated by the desktop/Windows bot flood, so the % isn't meaningful. On the
bot-adjusted ~620 real humans this week, the real trend is roughly flat at ~155–165%. Not pursuing anyway.

### Conversions: THE FIRST SUBSCRIPTION
From the DB + live Stripe. **Nov 9–16: 1 subscription started → paid (zero abandonment).** Kelly, $7/mo, renews
Dec 15, account created and subscribed within ~2 minutes, already **5 charts in their library** (the giftable-
charts benefit, used immediately). Verified end-to-end: webhook set `subscriptionStatus = active`, all gates
open. **This is the recurring-revenue product converting for the first time** — a bigger milestone than the $12
charts. All-time real paid now **5** (4 one-off charts + 1 subscription); subscription sessions all-time: 2
started → 1 paid (the other expired Sep 23). No chart buy-clicks this week (the one conversion was the sub).

### Baseline to beat next week
Google last-7: 305 clicks / 10,312 impr / pos 8.1 (cumulative 56,054 / 1,927). Real humans ~620 (ignore the
1,299 Vercel figure). Bing-index 62. AI ~39/day. Branded 12 cl / 247 im. All-time paid 5 (4 charts + 1 sub).
**Watch:** does the bot wave persist or clear (if it persists, set a filter view); does the "tarot birth chart"
CTR move off 1.0% now the new title is indexed; do the angle queries finally click (FAQ schema); and does a
second subscription follow.

### Optimization paths / to explore
Ranked by expected value:
1. **Nurture the first subscriber toward the behavior that retains.** Kelly made 5 charts in a day — that's the
   retention-predicting pattern. Nothing to build, but it validates that the subscription value prop (charts for
   people you love) is what converts and sticks. Keep that front-and-center in the paywall copy.
2. **Ride year-card season — it's peaking NOW and reaching the hub.** `/personal-year-card` jumped to pos 16.7,
   the finder doubled to 34, the 2027 blog is at 34 clicks. The callout + CTA work shipped; let it run and read
   whether any year-reading ($15) sale finally lands (still 0 ever).
3. **Watch, don't re-touch, the birth-chart + angle changes.** The Nov-10 title/CTR and FAQ-schema changes have
   <1 week of indexed data. Give them two full weeks before judging. "tarot birth chart" is still 1,011 impr / 1%.
4. **Decide on bot filtering.** If the Windows/desktop wave repeats next week, it's worth a filtered Vercel view
   (or at least always reading real traffic off mobile + GSC) so the weekly numbers stay honest.

To explore (watch, don't act): the **gemini.google.com** referral (new AI surface opening?); whether the bot
wave is a one-off scrape or recurring; and the SG/BR/VN surge (some real season, mostly bots this week).

---

## 2026-11-09 (window: GSC Aug 8–Nov 7 / Nov 2–9 Vercel) — breakout week: best Google yet, two sales, and the Reels stop changed nothing

The biggest week of the build, and the clean post-Reels read landed: **everything grew with the Reels off.**
New traffic high (~644 visitors, +20%), the **best Google week by far** (319 clicks, +44%; position 6.5),
`/birthday` exploding, **two $12 sales** (both via the bottom paywall), and the year-card season visibly
turning on. Branded search *rose* after the Reels stopped, which closes the experiment about where the honest
prior said it would. AI citations also hit a new high (~57/day, +30%).

### 1. Google (GSC) — window Aug 8–Nov 7 (GSC lags ~2 days)
- Cumulative: clicks **1,626** (was 1,314), impr **46,085** (was 38,184) — a huge step.
- **Best week yet: last 7 (Nov 1–7) 319 clicks / 8,502 impr / avg pos 6.5**, vs prev 7 221 / 6,661 / 8.7.
  Clicks **+44%**, impr +28%, position improved another 2+ spots to its best ever.
- **`/birthday` is exploding: 95 clicks / 6,917 impr / pos 6.5** (was 64 / 4,979 / 7.0). The long-tail engine
  is carrying the whole site now.
- **`/blog/2027-tarot-year-card`: 20 clicks / 860 impr / pos 7.5** — the 2027 blog is now a top performer
  (seasonal + the Oct cross-links), and 28 Vercel visits. Year-card season is turning on.
- `/tarot-birth-chart`: 25 clicks / 2,367 impr / pos 11.7 (was 18 / 2,005 / 12.5), climbing. `/personal-year-card`
  pos 23.4 (was 25.1). `/tarot-birth-card` pos 29.3 (was 35.1). All the money pages moved up.
- Angle queries: **51 / 173 impr / 0 clicks** — still zero after ~3 weeks of the Oct-19 anchors. The link
  lever is now firmly due (see paths).

### 2. Vercel — Nov 2–9
- **~644 visitors (+20%)**, ~1,401 pageviews (+26%). Mobile 449 (**70%**), iOS 327 / Android 128.
  Real humans ~570 (SI 3/55, VN 1/7, RU 4/13 are high-pageview crawlers).
- Referrers: **Google 337** (up from 291), Bing-index (DDG 35 + Ecosia 25 + Bing 17) = **77** (was 66),
  Facebook 3, Instagram 2, Pinterest 1, Brave 1. No chatgpt.com (3 weeks).
- Countries: US 242, GB 72, SG 66 (still bounce-heavy), AU 33, CA 32, **PH 27** (climbing).
- **Year-card season in the events:** personal_year_card finder **17** (was 9, the top event now),
  birthday_reveal 11, birth_card_finder 10, bearing_finder 9, personal_month_card 9. Plus the time-travel
  selectors: year **2027 picked 13×**, Dec-2026 month 4× — people are looking ahead.
- `/chart` visits **doubled to 24** (was 11) — plausibly the `/tarot` closing CTA (shipped Nov 2) feeding it.

### 3. Bing-index (BWT / DDG + Ecosia + Bing)
- DDG 35 + Ecosia 25 + Bing 17 = **77/wk** (was 66). Up with everything. BWT's own search report: last 7
  **14 clicks / 283 impr** (was 17 / 217) — Bing indexing more pages, clicks roughly flat at this volume.

### 4. AI citations (BWT)
- **Strongest week yet: last 7 (Oct 31–Nov 6) ~396 citations (~57/day)**, up from ~305 (**+30%**), Nov 3 & 5
  peaked 76. The #1 grounding query **"tarot card reading by date of birth" grew to 66 citations** (was 45) —
  plausibly the Oct-19 metadata/FAQ tuning for that exact phrase landing. "birth chart tarot card" also now
  appears (12 cites, 31% share). Still no chatgpt.com click-through (3 weeks).

### Mediavine Journey: ~170% (health only)
Rolling 30-day ≈ **~1,950 raw / ~1,700 human → ~170% of the 1,000 door.** New high with the traffic.
Not pursuing (resolved 2026-10-02).

### Conversions: two sales, both through the paywall
From the DB + live Stripe. **Nov 2–9: reached /chart 24 → clicked Buy 2 (8%) → paid 2 (100% of started).**
Two $12 own-chart sales (incl. penny@…, Nov 5), both **started → paid with zero abandonment**, and the
attribution finally reads: **both via `chart_paywall` (the bottom paywall), 0 via the mobile sticky bar.**
That's now **3 sales in ~3 weeks** (Oct 22 + these 2), plural-per-week for the first time — conversion is
genuinely picking up alongside the traffic.
- **Caveat that matters:** the sticky bar is mobile-only, so a desktop sale *must* read as paywall. We can't
  see device from the funnel, so "2/2 paywall" doesn't yet prove the sticky bar is unused on mobile — it could
  be desktop buyers. Stamping device alongside the placement tag would resolve this (offered, not yet built).

### Reels experiment — FIRST CLEAN READ (Reels stopped Oct 29): no effect
Nov 2–9 is the first full post-Reels week. **Everything grew:** traffic +20% (new high), Google +44%, and
**branded search rose 7 → 10 clicks / 208 impr** with the Reels off. Exactly the honest prior: the Reels were
not driving traffic, awareness, or branded search. The $80/mo cut costs nothing measurable. One more week
confirms it fully, but the result is already clear. (Baseline in the experiment marker above.)

### Baseline to beat next week
Google last-7: 319 clicks / 8,502 impr / pos 6.5 (cumulative 46,085 impr / 1,626 clicks). Vercel ~644
(real ~570). Bing-index 77. AI ~57/day. Journey ~170%. Branded 10 cl / 208 im. 3 sales all-time, 2 this week (both paywall).
**Watch:** does the sale rate hold (is conversion really turning?); does the year-card season keep climbing;
does `/chart` stay elevated (the `/tarot` CTA working?); and confirm the Reels null result.

### Optimization paths / to explore
Ranked by expected value:
1. **Wire the angle internal-links — the trigger is now firmly met.** 3 weeks of the Oct-19 anchors, still
   173 impr / 0 clicks at pos 40–80. Do it: a few internal links from the matching `/birthday` and
   `/tarot/[card]` pages using the angle phrasing, plus FAQ-style markup on the "Yes or no" angle. This is
   the one ripe content "do."
2. **Ride the year-card season hard — it's turning on NOW.** `/blog/2027-tarot-year-card` pos 7.5 / 20 clicks,
   year-card finder the top event (17), 2027 picked 13×. The 2027 work is live; make sure every seasonal
   surface points at the calculator and the 2027 blog. Highest-tailwind product right now. **(Submit the Dec
   `/month/2026-12` page to GSC/Bing — The Fool — while here.)**
3. **Keep protecting `/birthday` (pos 6.5, 95 clicks, exploding).** It is the whole organic story; keep its
   internal links tight and don't disrupt it.
4. **Resolve the sticky-vs-paywall question: stamp device on the placement tag.** Cheap, and it turns the
   ambiguous "paywall" attribution into a real answer about whether the mobile bar helps.
5. **Watch conversion for a third data point.** 2 sales this week is real but small; one more good week tells
   us the funnel genuinely turned rather than caught a seasonal updraft.

To explore (watch, don't act): the **SG 66 / SI-crawler** noise; whether the `/tarot` CTA is what doubled
`/chart`; and re-pull the AI export next week to confirm that channel held.

---

## 2026-11-02 (window: GSC Aug 1–Oct 31 / Oct 26–Nov 2 Vercel) — new traffic high, Google position recovered; funnel reverted to zero

Big week almost everywhere except the till. Traffic hit a **new high (538 visitors, +24%)**, Google
**average position recovered 11.9 → 8.7** (the long-tail-drag reversed), `/birthday` surged, AI jumped
+20%, and engagement with the free finders spiked. The one sour note: the funnel went back to **0 buy-clicks**,
so last week's sale reads as a one-off rather than a new baseline. This window also **straddles the Reels
stop (Oct 29)** — Reels ran 3 of the 7 days, so the clean post-Reels read is next week; notably, traffic
*rose* as the Reels wound down, a first weak hint they weren't the driver.

### 1. Google (GSC) — window Aug 1–Oct 31 (GSC lags ~2 days)
- Cumulative: clicks **1,314** (was 1,101), impr **38,184** (was 32,086) — another big step.
- The week was strong: last 7 (Oct 25–31) **221 clicks / 6,661 impr / avg pos 8.7**, vs prev 7 189 / 5,406
  / 11.9. Clicks +17%, impr +23%, and **position recovered a full 3+ spots** — the slip from the angle
  long-tail reversed as `/birthday` and the money pages climbed.
- **`/birthday` surging: 64 clicks / 4,979 impr / pos 7.0** (was 47 / 3,810 / 7.7). The engine, accelerating.
- **`/tarot-birth-chart`: 18 clicks / 2,005 impr / pos 12.5** (was 15 / 1,637 / 12.8). Query "tarot birth
  chart" **pos 8.7 / 6 clicks / 709 impr** (was 9.1 / 4 / 603) — improving, solidly page 1 now.
- `/personal-year-card` **pos 25.1** (was 26.6) — still climbing into year-card season. `/tarot-birth-card`
  **pos 35.1** (was 45.0), improving but still Google-shy (the AI darling, §4).
- Angle queries: **49 / 162 impr / 0 clicks** (was 57 / 180 / 0) — fluctuating, still indexing, still no
  clicks. The Oct-19 anchors/jump-nav have now had ~2 weeks; see paths below.

### 2. Vercel — Oct 26–Nov 2
- **538 visitors (+24%)**, 1,112 pageviews (+28%), bounce **70% (flat)**. Mobile 384 (**71%**),
  iOS 273 / Android 120. Real humans ~470 (BG 4/35, RO 10/46, MC 1/14, RU 1/14 are high-pageview crawlers).
- Referrers: **Google 291** (big jump from 179), Bing-index (DDG 36 + Ecosia 16 + Bing 14) = **66** (was 57),
  Facebook 4, Instagram 2, Pinterest 1. **No chatgpt.com referral again** (2 weeks now).
- Countries: US 173, **SG 62** (still climbing, but 1.0 pv/visitor = bounce traffic, low engagement — watch),
  GB 57, CA 21, DE 19. Seasonal: `/month/2026-11` (November) 10 visits.
- **Engagement spiked:** birth_card_finder **16** (was 10), personal_year_card 9, personal_month_card 8,
  bearing_finder **6** (was 1), birthday_reveal 6. All finders up — but see conversions.

### 3. Bing-index (BWT / DDG + Ecosia + Bing)
- DDG 36 + Ecosia 16 + Bing 14 = **66/wk** (was 57). Up with everything.

### 4. AI citations (BWT)
- Last 7 days (Oct 25–31) **~308 citations (~44/day)**, up from ~256 (**+20%**), Oct 27 peaked **82**.
  Strongest AI week yet. Still no chatgpt.com click-through, so it stays a visibility signal.

### Mediavine Journey: ~155% (health only)
Rolling 30-day ≈ **~1,800 raw / ~1,550 human → ~155% of the 1,000 door.** Back up with the traffic high.
Not pursuing (resolved 2026-10-02).

### Conversions: reverted to zero
From the DB + live Stripe via `scripts/weekly-funnel.mjs`. **Oct 26–Nov 2: reached /chart 11 → clicked Buy 0
(0%) → paid 0.** 1 signup (no purchase). So last week's clean sale was a one-off, not a step-change — the
upstream leak (/chart visitors don't click Buy) is back in full. The **engagement spike didn't convert**:
16 birth-card finders, 9 year-card, 8 month-card, all free, none bought. That's the core tension now — the
free tools are satisfying, the paid step isn't being taken.
- Year funnel: `/personal-year-card` 13 → calculator 9 → 0. `/chart` 11 → 0.
- Nothing to attribute yet (0 sales); the `location` tag (sticky vs paywall) still waits on the next sale.

### Baseline to beat next week
Google last-7: 221 clicks / 6,661 impr / pos 8.7 (cumulative 38,184 impr / 1,314 clicks). Vercel 538
(real ~470). Bing-index 66. AI ~44/day. Journey ~155%. Branded search 7 clicks / 175 impr (Reels still
partly on). **Watch:** the **first clean post-Reels week** (branded + direct vs the SEO curve); whether
any buy-click returns; whether the huge finder engagement ever converts; and the SG bounce traffic.

### Optimization paths / to explore
Ranked by expected value:
1. **The angle-link trigger has arrived — act or give it one more week.** The Oct-19 anchors/jump-nav have
   had ~2 weeks and the angle queries are still 162 impr / 0 clicks at pos 40–80. The teed-up lever is a few
   internal links from the matching `/birthday` and `/tarot/[card]` pages using the angle phrasing, plus
   FAQ-style markup on the "Yes or no" angle. GSC only has ~12 indexed days of the anchors, so one more week
   fully de-risks it, but this is the next real "do."
2. **Keep feeding `/birthday` (pos 7.0, surging).** The compounding winner, now accelerating. Protect its
   internal links; it's carrying the whole organic story.
3. **Investigate the engagement→purchase gap (the real wall).** Finders are way up (16 birth-card uses) and
   buy-clicks are zero. Worth a hard look at whether the free finders over-satisfy, or the jump from a free
   finder to the $12 chart is too abrupt. Don't act blind; instrument the finder→/chart→Buy path first.
4. **Year-card season is live and climbing (pos 25.1).** Let the shipped 2027 work read out; don't pile on.
5. **Reels experiment: next week is the first clean read.** Branded (7/175) + direct vs the SEO curve.
   Traffic rising as Reels wound down is the early tell; confirm it.

To explore (watch, don't act): the **SG 62** bounce traffic (1 pv/visitor — a link circulating, or a
single-page bot?); whether the **`/tarot` CTA** (shipped Nov 2) lifts `/chart` visits from card-browsers;
and the **chatgpt.com referral** staying quiet two weeks running.

---

## 2026-10-26 (window: GSC Jul 25–Oct 24 / Oct 19–26 Vercel) — traffic dipped, but the funnel finally closed a sale

Traffic gave back last week's bounce (390 visitors, −20%), settling into the post-spike band rather
than collapsing. But under the softer top line, the things we actually care about moved the right way:
**the conversion funnel closed its first clean sale of the whole build** (the Oct 22 $12 chart, started →
paid with zero abandonment), GSC cumulative kept climbing hard (1,101 clicks / 32,086 impr), and
`/birthday` pushed further up page 1. A down-traffic week that was a good week. This is also the **last
full week with the Reels running** (they stop Oct 29) — baseline is frozen in the experiment marker above.

### 1. Google (GSC) — window Jul 25–Oct 24 (GSC lags ~2 days)
- Cumulative: clicks **1,101** (was 916), impr **32,086** (was 26,860) — another big step up.
- The week itself eased: last 7 (Oct 18–24) **189 clicks / 5,406 impr / avg pos 11.9**, vs prev 7
  176→**199 / 5,431 / 10.0**. Clicks −5%, impr flat, position slipped another ~2 spots.
- **Position slip 10.0 → 11.9 is still composition, not decay.** The contextual-angle queries keep
  accumulating: **57 queries / 180 impr / 0 clicks** (was 55 / 132 / 0), still pos 40–80, brand new.
  More low-position long-tail = lower *average*, more surface. The money pages went the other way (below).
- **`/birthday` hub still climbing: 47 clicks / 3,810 impr / pos 7.7** (was 38 / 2,895 / 8.6). The engine,
  ranking better and showing for far more every week.
- **`/tarot-birth-chart`: 15 clicks / 1,637 impr / pos 12.8** (was 15 / 1,431 / 12.2) — more impressions,
  a hair lower. Query "tarot birth chart" steady **pos 9.1** (4 clicks / 603 impr) — holds page 1.
- `/personal-year-card` **pos 26.6** (was 29.3) — inching up, year-card season. `/tarot-birth-card`
  still Google-buried (pos 45) but the AI darling (§4).

### 2. Vercel — Oct 19–26
- **390 visitors (−20%)**, 802 pageviews (−15%), bounce **70% (flat)**. Mobile 281 (**72%**),
  iOS 203 / Android 78. Real humans ~350 (AL 5/30, BG 2/28 are high-pageview crawlers).
- Referrers: **Google 179** (down from 219), Bing-index (DDG 32 + Ecosia 15 + Bing 10) = **57**,
  Facebook 3, Instagram 2, Pinterest 1. **No chatgpt.com referral this week** (was 1).
- Countries: US 106, **SG 41** and **AU 32** both spiked (watch — SG especially), GB 40, DE 15.
- Top page was **`/tarot` (card index), 43 visitors** — yet it's pos 66 on Google, so that traffic is
  internal/direct, not search. Engagement: birth_card_finder **10** (up), personal_year_card 6,
  birthday_reveal 5 (up), bearing_finder 1.

### 3. Bing-index (BWT / DDG + Ecosia + Bing)
- DDG 32 + Ecosia 15 + Bing 10 = **57/wk** (was 60). Flat, steady ~half-of-search channel.

### 4. AI citations (BWT)
- Last 7 days (Oct 18–24) **~256 citations (~37/day)**, vs ~248 prior — holding strong, slightly up.
  Oct 20 peaked 64. No chatgpt.com click-through this week, so it stays a visibility signal for now.

### Mediavine Journey: ~135% (health only)
Rolling 30-day ≈ **~1,570 raw / ~1,350 human → ~135% of the 1,000 door.** Easing with traffic from
~150%, still comfortably over. Not pursuing (resolved 2026-10-02).

### Conversions: the funnel finally worked
From the DB + live Stripe via `scripts/weekly-funnel.mjs`. **Oct 19–26: reached /chart 6 → clicked Buy 1
(17% of /chart) → paid 1 (100% of started).** The Oct 22 $12 own-chart sale, **started → paid with zero
abandonment** — the first clean close of the whole build, and the best funnel week we've recorded (last
week was 10 → 0 → 0). Placement reads "unknown": the sale predated the `location` field (shipped Oct 22),
so it's unattributable to sticky-bar vs paywall — **the next sale is the first that'll tell us which closed it.**
All-time real: 3 paid (Sep 15, Oct 22, and the earlier one) across the full history.
- Year funnel: `/personal-year-card` 15 → calculator event 6 → 0.
- **Can't yet credit the sticky bar** (Oct 19) for this: n=1, no placement tag, and the buyer's path is
  invisible. But it's the first own-chart close on a page where the prior attempt (Oct 7) expired, which
  is the direction we were aiming. Watch the clicked-Buy → paid rate hold.

### Baseline to beat next week
Google last-7: 189 clicks / 5,406 impr / pos 11.9 (cumulative 32,086 impr / 1,101 clicks). Vercel 390
(real ~350). Bing-index 57. AI ~37/day. Journey ~135%. Branded search 6 clicks / 153 impr (up from 3/119
— tracked for the Reels experiment). **Watch:** does the clicked-Buy → paid rate hold or was Oct 22 a
one-off; do the 57 angle queries start to *click*; does `/tarot-birth-chart` crack page 1; and — from Oct 29 —
what the Reels-stop does to branded search / direct (see the experiment marker).

### Optimization paths / to explore
Ranked by expected value:
1. **Protect and repeat the one thing that worked: the chart→Buy close.** We finally have a clean sale
   and now have placement tracking live. Don't touch the sticky bar; just let the next 2–3 sales attribute
   themselves (sticky vs paywall) so we learn which placement converts before changing anything.
2. **Keep feeding `/birthday` (the proven engine).** 47 clicks, pos 7.7, 3,810 impr and still climbing.
   It carries the chart CTA and now the "tarot birth chart" anchor link. This is the compounding winner;
   keep the internal links pointing into and out of it tight.
3. **The angle content is 180 impr and 0 clicks — give it a nudge.** It's indexing (57 queries) but stuck
   at pos 40–80. The Oct-19 anchors/jump-nav are too new to have worked; give them 2 weeks, then if still
   zero-click, the lever is a few internal links from the matching `/birthday` and card pages using the
   angle phrasing, or FAQ-style markup on the "Yes or no" angle.
4. **Year-card season is live and the page is inching up (29→26.6).** The 2027 cross-links + calculator
   default shipped; let them ride through the Nov–Jan peak and read the result, don't pile on more yet.
5. **Watch the Reels experiment (passive).** From Oct 29, branded search + direct are the tells. Baseline
   frozen (branded 6/153). Expect little change per the honest prior; the value is confirming it.

To explore (watch, don't act): the **SG 41 / AU 32** spike (real audience or crawler burst?); whether
**`/tarot`'s** 43 internal visits can be pointed at the paid chart (it's a high-traffic hub that currently
converts to nothing); and the **chatgpt.com referral** going quiet this week (one-off or did we lose an AI surface?).

---

## 2026-10-19 (window: GSC Jul 18–Oct 17 / Oct 12–19 Vercel) — recovery week; the new card-angle content starts showing in Google

Traffic bounced back (+22% WoW) and every channel ticked up with it, reversing last week's dip —
we're now clearly above the pre-spike baseline, not just recovered to it. The headline-looking
"bad" number — Google average position slipping 6.8 → 10.0 — is actually the **content strategy
working**: 55 brand-new "[card] yes or no / as how someone sees you" queries appeared this week
(132 impressions, 0 clicks, mostly pos 42–81), the contextual-angle pages shipped Oct 14 starting
to index. They drag the *average* position down precisely because they add a pile of fresh
low-position long-tail impressions — more surface area, not lost rank on the pages that matter.
First-ever **chatgpt.com referral click** landed too. Conversions still the sore spot: 10 `/chart`
visitors, 0 clicked Buy.

### 1. Google (GSC) — window Jul 18–Oct 17 (GSC lags ~2 days)
- Cumulative: clicks **916** (was 717), impr **26,860** (was 21,487) — both up strongly.
- The week itself **recovered**: last 7 (Oct 11–17) **199 clicks / 5,431 impr / avg pos 10.0**,
  vs prev 7 (Oct 4–10) 176 / 4,830 / 6.8. Clicks +13%, impr +12%.
- **Position slip 6.8 → 10.0 is the new content, not decay.** 55 contextual-angle queries now
  register (`9 of wands yes or no` pos 71.6, `the hermit yes or no` pos 81.3, `the devil as how
  someone sees you` pos 50, `2 of cups as a person` pos 48, …) — 132 impr, 0 clicks yet, brand new
  at pos 42–81. They pull the average down while *adding* impressions. Path #3 is indexing on schedule.
- **`/birthday` hub jumped: 38 clicks / 2,895 impr / pos 8.6** (was 24 / 2,014 / 10.49). Still the
  engine, and now ranking a full point better.
- **`/tarot-birth-chart`: 15 clicks / 1,431 impr / pos 12.2** (was 13 / 1,174 / 11.64) — more
  clicks and impr, page still just off page 1. Query "tarot birth chart" **pos 9.1** (was 9.33),
  578 impr — holds page 1 on the query itself.
- Year card: `/personal-year-card` 10 clicks / 394 impr / **pos 29.3** (was 31.6). Query "tarot card
  of the year calculator" **pos 28.4** — basically flat vs last week's 28.86; the early climb
  **stalled**. `/blog/2027-tarot-year-card` 8 clicks / pos 7.9 (seasonal, holding page 1).
- `/tarot-birth-card` still Google-buried (3 clicks / 985 impr / pos 48.6) — but it's the AI darling (§4).

### 2. Vercel — Oct 12–19
- **454 visitors (+22%)**, 897 pageviews (+16%), bounce **70% (−2%)**. Mobile 319 (**70%**),
  iOS 214 / Android 108. Real humans ~410 (ID 6/34, MX 4/29, BR 5/27 are high-pageview crawlers; visitors look clean).
- Referrers: **Google 219 (+31%)**, Bing-index (DDG 28 + Ecosia 21 + Bing 11) = **60**, Facebook 10,
  Instagram 2, **chatgpt.com 1 (first AI-driven click)**, Pinterest 1, theempresstarot.blog 1.
- Countries: US 141, **GB 57** (UK still over-indexing), SG 35, AU 17, CA 13, IT 13, DE 11.
- Engagement recovered with traffic: birth_card_finder **9** (was 5), personal_year_card **8** (was 5),
  birthday_reveal 4 (was 1), personal_month_card 4, bearing_finder 2 (was 1).

### 3. Bing-index (BWT / DDG + Ecosia + Bing)
- DDG 28 + Ecosia 21 + Bing 11 = **60/wk** (was 49). Up with the rest; steady ~half-of-search channel.

### 4. AI citations (BWT)
- Last 7 days **~248 citations (~35/day)**, up from ~191 (**+30%**), peaked **66 on Oct 16**. And the
  first **chatgpt.com referral** click in Vercel — the thing we've been watching for: citations
  beginning to convert into actual visits, not just visibility.

### Mediavine Journey: ~150% (health only)
Rolling 30-day ≈ **~1,750 raw / ~1,500 human → ~150% of the 1,000 door.** Comfortably over, trending
back up after last week's dip. Not pursuing (resolved 2026-10-02) — traffic-health proxy only.

### Conversions: the real four-step funnel
Pulled from the DB + live Stripe via `scripts/weekly-funnel.mjs` (owner/test excluded). **Oct 12–19:
reached /chart 10 → clicked Buy 0 (0% of /chart) → paid 0.** DB: 0 real signups, 0 paid (chart/subs/
year/gift all 0). Stripe: 0 real checkout sessions started. So despite the traffic recovery and
engagement bounce, **zero buy-intent this week** — last week had 1 click-to-Buy (which expired at
Stripe); this week none even clicked. All-time real unchanged: 3 checkout starts → 1 paid (Sep-15 chart).
- Page-view funnel context: landing `/tarot-birth-chart` 9 → `/chart` 10 (chart ≥ landing again — the
  birthday/bearing/card CTAs feed `/chart` from multiple entries). Year funnel `/personal-year-card`
  16 → calculator event 8 → 0.
- **The leak is confirmed upstream and unchanged:** the problem isn't Stripe this week, it's that
  `/chart` visitors don't click Buy at all. Content and traffic are growing; the generator→Buy step is
  the flat line. (n still tiny — don't over-read a single 0-click week, but the pattern holds across weeks.)

### Baseline to beat next week
Google last-7: 199 clicks / 5,431 impr / pos 10.0 (cumulative 26,860 impr / 916 clicks). Vercel 454
(real ~410). Bing-index 60. AI ~35/day (248/wk). Journey ~150%. **Watch:** do the 55 new angle queries
start *climbing* from pos 40–80 (and eventually click); does `/tarot-birth-chart` finally crack page 1;
does the year-card query resume climbing or stay stalled at ~28; does the chatgpt.com referral repeat;
and does **any** buy-click return.

### Optimization paths / to explore
Ranked by expected value:
1. **The angle content is indexing — now help it climb (cheapest compounding win).** 55 "[card] yes or
   no" / "as a person" queries appeared this week at pos 42–81 on their own. Internal-link them to each
   other and from the matching `/tarot/[card]` and `/birthday` pages so they consolidate topical signal;
   make sure each angle is a real on-page heading (not buried). This is the lever with proven, already-
   measured demand and the most headroom.
2. **Fix the `/chart` → Buy step (the one flat line).** Traffic and engagement are up; buy-clicks are
   0. Before adding more top-of-funnel, instrument *why* nobody clicks Buy — is the preview satisfying
   the curiosity for free, is the price reveal mistimed, is the button below the fold on mobile (70% of
   users)? One concrete test: make the paywall/CTA visible without scrolling on mobile and restate the
   $12 value at the moment the chart renders. This is the single highest-leverage conversion fix.
3. **Push `/tarot-birth-chart` onto page 1 (commercial priority, unchanged).** pos 12.2, query pos 9.1.
   Keep adding "tarot birth chart" anchor-text internal links from the high-traffic `/birthday` pages
   (now 2,895 impr — the biggest referrer surface we control).
4. **Year-card season: the climb stalled — decide whether to invest.** "calculator" query flat at ~28
   two weeks running; it's peak season (Oct–Dec) and the paid year reading is live. Either push it hard
   now (dedicated "2027 tarot year card calculator" content + hard cross-links to the 2027 blog that
   *is* on page 1) or consciously let it ride. Don't leave it half-optimized.
5. **Lean further into AI (the channel that's actually accelerating).** +30% citations and the first
   click-through. The birth-card page dominates AI while Google buries it — keep reinforcing "tarot
   reading by date of birth" phrasing; AI is turning into real visits now.

To explore (watch, don't act): whether the **UK over-performs** structurally (GB 57 visitors, pos
better than US — still unexplained); whether **SG 35** is real audience or crawler; and whether the new
angle pages ever **click** or stay citation/impression-only — revisit in 2–3 weeks once they've had time to move.

---

## 2026-10-12 (window: last 3 mo GSC / Oct 5–12 Vercel) — the spike receded; down week on every channel

The late-September surge normalized. Traffic, Google clicks, and AI citations are all down
~25–40% WoW, settling to a new baseline that's still well above pre-Sep-8. Average position
slipped about a spot as the recrawl boost faded. We also shipped a lot (funnel + content), but
it's too early and too thin a week to read any of it. Data note: the Vercel-dashboard
"SearchPerformanceOverview" CSV was a broken partial (~20 impr/day — impossible against 167
Google visits); the xlsx is authoritative and reconciles (GSC last-7 176 clicks ≈ Vercel 167).

### 1. Google (GSC) — last 3 months, Web text
- Cumulative: impr **21,487** (was 16,971), clicks **717** (was 541), mobile position **6.38**
  (was 6.63 — cumulative still improving).
- But the week itself is **down**: last 7 days (Oct 4–10) **176 clicks / 4,830 impr / avg pos 6.8**,
  vs prev 7 (Sep 27–Oct 3) 307 clicks / 6,479 impr / pos 5.8. Daily clicks fell from the 46–59 peak
  to 14–34. The spike is receding to a higher baseline, not collapsing.
- **`/tarot-birth-chart` steady at the page-1 edge: 13 clicks / 1,174 impr / pos 11.64.** Query
  "tarot birth chart" **pos 9.33** (was 9.48), impr 495 (up from 431) — on page 1 now.
- **`/birthday` hub is the top organic page: 24 clicks / 2,014 impr / pos 10.49** — the long-tail is
  the engine (and now carries the new chart CTA button).
- Year card: `/personal-year-card` still buried (pos 31.6), but query "tarot card of the year
  calculator" **pos 28.86 (was 37.6)** — possible early lift from the Oct-8 title/2027 optimization,
  but only ~2 days of data. WATCH.

### 2. Vercel
- **335 visitors (−38% on the dashboard; −27% vs last week's 459)**, 706 pageviews (−35%), bounce 72%.
  Mobile 78% (260). Real humans ~290.
- Referrers: Google 167, Bing-index (DDG 28 + Ecosia 16 + Bing 5) = **49**, Facebook 10, Instagram 1.
- Countries: US 116, **GB 44** (UK still unusually strong), AU 17, DE 16.
- Engagement fell with traffic: birth_card_finder **5** (was 12), personal_year_card 5, bearing_finder
  **1** (was 5), birthday_reveal 1.

### 3. Bing-index (BWT / DDG + Ecosia)
- DDG 28 + Ecosia 16 + Bing 5 ≈ **49/wk** (was ~60). Steady channel, down with everything else.

### 4. AI citations (BWT)
- Last 7 days **~191 citations (~27/day)**, 4–10 cited pages/day. Down from ~254 prev-7 (−25%) but
  holding as an established channel.

### Mediavine Journey: ~145% (health only)
Rolling 30-day ≈ **~1,700 raw / ~1,450 human → ~145% of the 1,000 door.** Down from the peak, still
comfortably over. Not pursuing (resolved 2026-10-02).

### Conversions: the real four-step funnel (new)
Now pulled from the DB + live Stripe via `scripts/weekly-funnel.mjs` (owner/test excluded), not guessed from
referrers. **Oct 5–12: reached /chart 7 → clicked Buy 1 (14% of /chart) → paid 0.** That one checkout was a
real own-chart start that **expired at Stripe without paying** — the first buy-intent we've ever been able to
see. All-time real: 3 checkout starts → 1 paid (the Sep-15 chart); the other two abandoned at Stripe (a Sep-23
subscription attempt that got as far as entering an email, and this week's own-chart that bounced before even
entering one). So the funnel breaks in **two** places: most /chart visitors never click Buy, and of the few who
do, a real share bail on the Stripe page. See the Stripe-abandonment dig below.

Page-view note: `/chart` held at 7 while the landing fell to 10, so
landing→chart reads ~70% vs the old ~⅓ — likely the new birthday/bearing CTA buttons now feeding `/chart`
(tiny-n, don't over-read, and `/chart` has always had multiple entry points). Year funnel:
`/personal-year-card` 7 → calculator 5 → 0. **Caveat that matters:**
every funnel + content change shipped Oct 7–12, into a *down-traffic* week — far too early and thin to
read. The real test is the next few weeks as traffic stabilizes.

### Stripe-abandonment dig (n=2, directional)
The two real abandons show two patterns: Sep-23 subscription got as far as **entering an email** then stopped at
payment; Oct-7 chart **bounced before entering an email**. Checkout config review (app/chart/checkoutActions.ts,
app/personal-year-card/checkoutActions.ts): sessions use Stripe defaults, so **Stripe Link is on** — the "save my
info / phone number" step that hides the card fields until you dismiss it. I hit that friction firsthand in both
test purchases, on an 84%-mobile audience. There's also an `InAppBrowserNotice` because Stripe Checkout is
unreliable in app webviews (no Apple/Google Pay, flaky return trip), and Instagram is a traffic source, which fits
the Oct-7 instant bounce.
I first guessed "turn Link off," but the Stripe Dashboard reversed it: **Link is 100% of completed payments (last
30 days) and those buyers check out 3× faster.** So Link is the path that actually *converts* here, not the villain.
Do NOT turn it off. Revised read: the abandons are more likely **in-app-browser breakage** (the Oct-7 no-email
instant bounce fits an Instagram webview, where Link/Apple Pay don't work) plus the **higher bar of a subscription**
(the Sep-23 one), on tiny volume. Focus instead on the bigger leak **upstream** — only ~14% of /chart visitors
click Buy — and strengthen the in-app-browser nudge (helps IG buyers finish) without touching Link. Leave checkout
alone and watch the clicked-Buy → paid rate; revisit (e.g. embedded checkout) only if abandons pile up at real volume.

### Shipped since the last entry (why none of it should show yet)
Funnel: guest checkout (chart **and** year reading, both test-verified), obvious button CTAs on the
birthday and bearing pages, two testimonials, on-brand Month/Day/Year picker. Content: birth-card
how-to + soul-card sections + FAQs, year-card 2026/2027 title/lede/FAQ, card contextual-angle scaffold
+ The Chariot full rewrite. Pending on your side: Request Indexing for `/tarot-birth-card`,
`/personal-year-card`, `/tarot/chariot` (GSC + Bing).

### Baseline to beat next week
Google last-7: 176 clicks / 4,830 impr / pos 6.8 (cumulative 21,487 impr / 717 clicks / mobile pos
6.38). Vercel 335 (real ~290). Bing-index ~49. AI ~27/day. Journey ~145%. **Watch:** does traffic
stabilize above pre-spike, does `/tarot-birth-chart` crack page 1, does the year-card query keep
climbing, and does **any** conversion finally appear.

### Optimization paths / to explore
Ranked by expected value:
1. **Ride the year-card season now (most time-sensitive).** "tarot card of the year calculator" is
   climbing (37.6→28.9) and the 2027 blog ranks pos 7.61 — Oct–Dec is exactly when people seek year-
   ahead readings, and guest checkout + 2027 copy just shipped. Cross-link `/blog/2027-tarot-year-card`
   ↔ `/personal-year-card` hard, make sure "2027 tarot year card" is covered, and point the year-card
   calculator result at the paid reading clearly. This is the one paid product with a live seasonal tailwind.
2. **Push `/tarot-birth-chart` onto page 1 (commercial priority).** Stuck at pos 11.64; the query "tarot
   birth chart" is pos 9.33. It's the revenue page. Add internal links to it with "tarot birth chart"
   anchor text from the highest-traffic pages (birthday pages, card pages, bearing pages), and keep its
   on-page tight. Best ROI ranking target on the site.
3. **Author more contextual card angles.** Proven demand (ranks #5 for "[card] how someone sees you"
   with no content). Do the highest-value cards first (Majors + Cups; yes/no + how-someone-sees-you
   angles). The Chariot is the template; this is the biggest content-headroom lever.
4. **Lean into "tarot reading by date of birth" (AI's #1 grounding query).** AI is the growing channel
   and the birth-card page already dominates it. Reinforce that phrasing on the birth-card/chart pages.
   Low effort, aligned with existing authority.
5. **Reinforce the chart-CTA signal.** `/chart` held up this week (landing→chart ~70%) — if the new
   birthday/bearing buttons are feeding it, consider the same CTA on other entry points (card pages,
   `/today`). Cheap to test.

To explore (investigate, not act yet): why the **UK over-performs** (GB pos 9.6 vs US 17.4 — Discover?
a UK-skewed ranking win?); whether the birth-card page's heavy **AI citations** convert to any traffic/
sales or stay citation-only; and, once there's a non-trivial traffic week, **where the funnel actually
breaks** (needs the form_submit / HeyCatch step data, not just page views).

---

## 2026-10-07 — FUNNEL BASELINE (chart funnel) + conversion changes shipped

Anchored baseline for the chart funnel, captured before the Oct-7 changes can take effect, so
later weeks have a clean before. Source: Vercel Top Pages + Top Events, three complete weeks.
Live dashboard (pinned): https://claude.ai/artifact/9EM1eiEnAf86zjmoRbc2eF — feed it each week
with Top Pages + Top Events + whether there was a purchase; it republishes to the same link.

| Step | Sep 13–19 | Sep 20–26 | Sep 27–Oct 3 |
|---|---|---|---|
| `/tarot-birth-chart` (landing) | 6 | 15 | 16 |
| `/chart` (preview/generator) | 2 | 5 | 5 |
| Purchases | 1 (Sep 17) | 0 | 0 |
| Landing → chart | 33% | 33% | 31% |
| Chart → purchase | 50% | 0% | 0% |
| — context — | | | |
| Free-tool uses (finders) | 32 | 21 | 32 |
| Sign-ins | 2 | 4 | 1 |
| `/tarot-birth-chart/sample` | 1 | 2 | 3 |

**The read:** landing traffic grew (6→15→16) but both leak points held flat — only ~⅓ of landing
visitors reach `/chart`, and ~0% of those buy. The one sale (Sep 17) predates any fix, off 2 chart
visits. ~450 visitors/wk since produced zero sales → the bottleneck is the funnel, not traffic.

**Shipped 2026-10-07 (all live on prod), each aimed at one of those two steps:**
- Chart→purchase: no-auth value-first preview (see your chart before any wall), guest checkout for
  the $12 own-chart (account created after payment), obvious button CTAs, the rare-pattern callout,
  two testimonials (hero accuracy quote + paywall clarity quote), on-brand Month/Day/Year picker
  (replacing a native date input that broke in mobile webviews), Stripe/privacy reassurance lines.
- Landing→chart: outcome-led hero subhead, scannable value-prop grid, button CTAs through the page.

**Watch next weeks:** does **landing→chart rise above ~⅓** and does **chart→purchase lift off 0**.
Caveats: `/chart` also reachable from nav/account (landing→chart is a proxy); checkout-intent step
(form_submits) not in these exports; small-n weeks are noisy. Oct 4–7 export was partial/truncated
(no chart pages) — excluded; pull a full Mon–Sun week next time.

---

## 2026-10-06 (window: Jul 4–Oct 3, 92 days) — the spike held a full week; clicks doubled

The Sep-28 jump wasn't a flash — it's a sustained new plateau, and it pushed everything up a tier.

### 1. Google (GSC)
- Cumulative: impr **16,971**, clicks **541** (was 380 four days ago, 223 two weeks ago — **more than
  doubled**), CTR ~3.2%, page-1 **506**, mobile position **6.63** (was 8.66) — top of page 1 on average.
- Daily rate held high all week: ~850–1,200 impr/day, **46–59 clicks/day**, avg position 4.6–6.6. This
  is a durable ~10× step above the pre-Sep-8 baseline, now a full week old. (Oct 3's drop to 21 clicks
  is recency lag; it'll revise up.)
- **`/tarot-birth-chart` (the $12 product page) keeps climbing: pos 42 → 21 → 14 → 12**, now 873 impr
  and **10 clicks.** The revenue page is the one gaining real search visibility — the most important
  commercial signal. `/tarot-birth-card` (free calculator) also climbed, pos 64 → 55.
- **`/month/2026-11` opened** (5 impr, pos 11) — November is now current+1, so the page with Tali's
  authored "The World" reading is live and indexable, right on schedule. The mechanism worked end to end.
- Birthday long-tail converting at page 1: hub 1,300 impr/16 clicks, plus a dozen individual dates at
  6 clicks each. `/month/2026-09` still the top single page (20 clicks).

### 2. Vercel
- **459 visitors (+19% WoW)** — the spike HELD for a second week (461 → 459), not a one-week flash.
  Mobile 84%. Real humans ~390 (lighter bot inflation than some weeks). Engagement up: **birth_card_finder
  14 uses** (was 7), birthday_reveal 6.
- Referrers: Google 271, DDG 43 + Ecosia 11 + Bing 6 = 60 Bing-index. Google dominant now.
- **Great Britain sustained high (78 visitors, ~matching US's 119)** — unusual; a UK ranking win or
  Discover pickup. Worth watching whether it holds.

### 3. Bing-index (BWT)
- bing.com still tiny (~17–27 impr/day, 0–2 clicks). Real reach is the ~60 DDG+Ecosia visitors. Steady.

### 4. AI citations (BWT AI)
- Sep 30–Oct 4: 56, 52, 28, 27, 17 — settled down from the late-Sep peak (58) to a steady ~20–55/day.
  Holding as a channel, not still climbing. Fine; it's established now.

### Mediavine Journey: ~crossed the threshold — but it's just a health marker now
Rolling 30-day sessions ≈ ~1,400 raw / ~1,150 human → **~115% of the 1,000 door.** So you're effectively
Journey-eligible. Per the 2026-10-02 resolution, we're **not pursuing it** (ads = rounding error + would
net-negative a conversion site). Logged only as traffic-health: the site is now at real-traffic scale.

### The honest watch: traffic doubled, conversions didn't follow (yet)
Two things point the same direction and I won't paper over them:
- **No visible `checkout.stripe.com` return for ~2–3 weeks**, while traffic doubled. One sale remains the
  total. The `birth_card_finder` calculator gets used (14×) but visitors aren't converting to a purchase.
- This is exactly the conversion question from 10-02: traffic is finally at scale, so **this is when the
  conversion rate gets exposed.** Caveats — the Stripe-referrer proxy can miss sales, and the big traffic
  is only days old, so it's early. But if another week or two of ~450 visitors produces no sale, the
  bottleneck is the funnel, not traffic, and that's where to dig (price, the preview, the CTA).

### Baseline to beat next week
Google: impr 16,971 · clicks 541 · CTR ~3.2% · 506 page-1 · mobile pos 6.63. Vercel ~459 (real ~390).
Bing-index ~60/wk. AI ~20–55/day. Journey ~115% (health only). **Watch above all: does any conversion
follow the traffic** — a sale, a subscription — and does `/tarot-birth-chart` reach page 1.

---

## 2026-09-28 (window: Jul 4–Sep 25, 84 days) — first four-channel week; a Sep-24 cross-channel jump

First review on the four-channel structure. Headline: **another expansion around Sep 24 that shows up
in Google, Bing, AND AI citations at once** — likely October-ahead demand ramping as September closes,
possibly a crawl event too (can't cleanly separate).

### 1. Google (GSC)
- Cumulative: impr **9,784**, clicks **223 (+61)**, CTR 2.33%, page-1 **461** (+33), mobile pos **8.66**.
- Sep 24 was a daily record: 649 impr, 21 clicks, pos 7.8. Daily rate stepped up ~230 → ~330/day.
- **Birth-card hub finally moved: pos 72.9 → 64.2.** First real budge on the stubborn head-term page
  after weeks flat — the internal link (Sep 7) recrawled + general authority. Still page 7, not page 1;
  don't overclaim, but it's no longer stuck.
- **`/tarot-birth-chart` (the $12 product landing) is climbing fast: pos ~42 → 20.9**, 236 impr, 5
  clicks. The revenue page is doing better on Google than the free birth-*card* page. Watch it.
- `/month/2026-10` holding page 1 (pos 8.58, 5 clicks) ahead of October; `/month/2026-09` still top
  earner (20 clicks). `/vs/raka` page 1 (pos 6.1).

### 2. Vercel (traffic + engagement)
- **271 visitors (+62%)**, 686 pageviews, bounce 68% — but **bot-inflated** (Mac 29 visitors → 197
  pageviews = 6.8 pv/visitor; IN 12/61; FI 1/18). Real humans ~210–230, still a real jump.
- Referrers: **Google surged to 119** (was 39). Bing-index (DDG 26 + Ecosia 16 + Bing 3 = 45) vs
  Google 119 — Google pulled ahead this week (was ~even). Homepage 46 (brand/direct growing).
- Engagement solid (20 form_submits; birth_card_finder 7, personal_year_card 8, birthday_reveal 6).
- **No `checkout.stripe.com` this week** (last week had 2). One week, neutral — just noting no visible sale.
- **Mediavine Journey: ~60–65%** (rolling 30-day ≈ 750 sessions raw → ~75%, ~600–650 bot-adjusted, of
  1,000). Rising fast — ~4–8 weeks to the door at this trajectory. But see the open worth-it question
  in the header: Name Report's poor ad performance may mean the door isn't worth walking through yet.

### 3. Bing-index (BWT search)
- bing.com itself still tiny: ~12–31 impr/day, **0 clicks** (first-ever 2 clicks on Sep 24). Positions
  stay good (pos 1–10). The real Bing reach is the ~45 DDG+Ecosia visitors in Vercel — bing.com's own
  numbers under-represent it, as expected.

### 4. AI citations (BWT AI) — fastest-growing channel
- Daily citations Sep 18–25: **7 → 26 → 11 → 29 → 33 → 16 → 58 → 57**, across up to **12 cited pages**.
  Roughly 8× in a week. Sep 24 peak (58) coincides with the Google jump.
- Still the standing caveats: citations ≠ clicks; it's visibility/authority. But it's climbing fast and
  the `chatgpt.com` referrals earlier suggest some convert. This is a real emerging channel now.

### Watch / still-stuck
- **`/today` crawl-trap: 5 weeks post-fix, total still rising (39 → 88 → 108), no visible thinning.**
  The noindex IS served on old dates (verified 08-24); Google just rarely recrawls low-priority old
  `/today` pages, so it hasn't "seen" the noindex to drop them. Likely fine but genuinely slow. If it
  matters, the real check is GSC URL-inspection on a specific >365-day date, not the total count.
- **Bearing pages still barely surfacing** (7 in GSC, 9 impr, 0 clicks) despite the index requests —
  slow to land. Positions are good when they do show; just not many yet.

### Baseline to beat next week
Google: impr 9,784 · clicks 223 · CTR 2.33% · 461 page-1 · mobile pos 8.66. Vercel ~271 (real ~215).
Bing-index ~45/wk. AI citations ~57/day and climbing. Watch: `/month/2026-11` opening ~Oct 1 with the
reading live, the birth-card hub continuing to climb, `/tarot-birth-chart` reaching page 1, and whether
the AI-citation ramp holds.

---

## 2026-09-21 (window: Jul 4–Sep 19, 78 days) — bump settled to a new baseline; /vs/ index requests paid off

| cumulative | | vs last week |
|---|---|---|
| Impressions | 7,717 | +1,062 |
| Clicks | 162 | +26 |
| CTR | 2.15% | ~flat |
| Page 1 (pos ≤ 10) | 428 | +20 |
| Mobile position | 9.23 | tightening (was 9.56) |

**The Sep-8 bump is a durable new baseline, not a spike.** Daily impressions settled at ~200–260
(Sep 15–19: 191, 197, 184, 217, 261) — down from the 293–412 peak but ~2× the pre-bump ~60–115/day.
It held for two full weeks. This is the real level now.

### Wins

- **`/month/2026-10` crossed onto page 1: pos 8.58** (was 10.1), 64 impr, 5 clicks — ranking ahead of
  October demand, exactly what the +1 indexing reminder is for. The month machine is working on its own.
- **The `/vs/` index requests paid off fast.** Requested ~Sep 17; four days later `/vs/raka` is
  **pos 5.81 (page 1)** on 26 impr and `/vs/labyrinthos` is pos 11.8 on 20 impr — from absent-in-GSC
  to ranking in under a week. Validates the manual-index call; competitor-comparison pages are a good,
  high-intent surface. Watch them build.
- **Bearing index push is starting.** Of the manually-requested `/bearing/[slug]` pages, a few have
  surfaced (`fool` p3, `wheel-of-fortune` p4, `world` p4, `lovers` p6, `magician` p10) — 1 impr each,
  early, but at **strong positions.** The signal is positive: when the bearing pages get indexed they
  rank well (low competition on "[Major] bearing"). Keep requesting the rest / let the crawl catch up.

### Still stuck / watch

- **Birth-card hub: pos 72.9, 0 clicks, two weeks after the internal-link change (Sep 7).** No
  movement. Impressions keep growing (496 → 515) but position is flat on page 8. Honest read: the
  internal link was correct and harmless, but it can't move a head term that's walled by competition
  and domain authority. This is an authority problem, not a linking one. Don't expect the link to fix
  it; it's a slow grind that rides overall site authority.
- **`/today` crawl-trap fix — total count is the wrong metric.** Indexed `/today` went 39 → 72 → 79 →
  88, i.e. *rising*, which looks like the noindex isn't working. But the total conflates recent dates
  (which *should* index) with far-past ones (which should drop). Recent-date indexing is outpacing
  old-date dropping. **To actually confirm the fix works, check in GSC whether specific >365-day dates
  (e.g. `/today/2025-11-27`) are being dropped** — the total count can't tell us. Four weeks post-fix,
  still unconfirmed either way.

### Vercel: cleaner week, social referrers emerging

7-day: **158 visitors (−13%), 433 pageviews (−33%).** Pageviews fell much more than visitors → **fewer
bots this week** (no Japan-crawler spike), so this count is cleaner; real humans ~130–140. Engagement
strong (31 form_submits). **New referrers worth noting:** Threads (5), Instagram (1), ChatGPT (3),
Facebook (6) — social and LLM channels starting to trickle. `checkout.stripe.com` again (2) — more
checkout activity. DDG 25 + Ecosia 10 + Bing 3 = 38 Bing-index vs Google 39, still ~even.

### Bing Webmaster Tools live (~48h after signup) — corrects the Sep-14 "buried on Bing" retraction

First BWT data (Sep 18–19) reverses what the 09-14 entry concluded. **`/tarot-birth-card` ranks
pos 7.7 on Bing (page 1)** vs pos 73 on Google. The whole Bing keyword list sits pos 1–10 (e.g.
"tarot birth card" pos 9, "tarot birth chart" pos 8, "tarot card of the year calculator" pos 5). So
the birth-card gap is **Google-specific** — Bing ranks the page fairly; it's a content-is-fine,
Google-authority-wall situation, not a both-engines problem. My Sep-14 manual SERP check was degraded
and I trusted it over the signal; BWT is authoritative and the original "ranks on Bing" hypothesis was
correct. Corrected the 09-14 note in place.

- **The "0 Bing clicks" is misleading.** BWT counts only bing.com (~17 impr/day, tiny). But DDG (25)
  + Ecosia (10) run on Bing's *index* and sent ~35 visitors this week — Bing-index-driven traffic that
  no single report attributes to "Bing." The page-1 Bing ranking likely feeds a chunk of the
  birth-card page's real traffic via DDG/Ecosia.
- **Bing-index (DDG+Ecosia+Bing ≈ 38) ≈ Google (39) as referrers this week** — non-Google is now ~half
  the search traffic. Watch this.
- **AI citations (BWT AI report, Sep 18–19):** 7 → 26 citations. Top cited pages: `/blog/how-tarot-
  numerology-works` (13), `/tarot-birth-card` (9), `/tarot/two-of-cups` (5), `/` (4). **AI cites the
  pages Google buries** — the blog explainers and card/birth-card pages. Reframes the blog: low-ROI for
  search clicks, but the #1 AI-citation asset (accuracy > voice for that use). All 2-day, tiny —
  directional. Start tracking as its own line once a week+ accrues.

### Baseline to beat next week

Cumulative: impressions 7,717 · clicks 162 · CTR 2.15% · 428 on page 1 · mobile pos 9.23. Watch:
`/vs/` pages climbing, more bearing pages surfacing, `/month/2026-11` opening ~Oct 1 with the reading
live, confirming the `/today` fix drops old dates, and the Bing/AI-citation channels building.

---

## 2026-09-17 — MILESTONE: first organic sale; the corner turned

Not a full weekly review (GSC only advanced 2 days since the 09-14 entry). Recording the milestone.

**First organic sale.** Someone found the site through search — no ad paying for them — and paid.
`checkout.stripe.com` shows in the Vercel referrers and a saved chart was reached. One sale isn't a
revenue model, but it's the first proof the whole chain works on its own traffic: stranger → search →
page → wallet. This is the thing that was in question at the low point; it survived contact with reality.

**The Sep-8 crawl-bump held and grew** (it didn't evaporate, as the crawl-stats predicted): page-1
pages 392 → **408**, mobile position **9.56** (page one), cumulative clicks **136**, CTR ~2%. Daily
impressions stayed elevated all week (~260–345/day).

**Where it stands at ~10.5 weeks post-index (indexed Jul 4):** 0 → 136 clicks, 0 → 408 page-1 pages,
mobile to page one, ~40% to Mediavine Journey, first organic sale. Fast for the age. **The honest
frame: be excited about the slope, not the size** — absolute numbers are still modest, ~319 of the 408
page-1 pages are the broad-shallow birthday long-tail, and the commercial head term (birth-card) is
still page 8. Trajectory is the story.

**Open threads:** `/month/2026-10` climbing (pos 10.1, 5 clicks); `/month/2026-11` reading live and
gated until Oct 1; birth-card internal link (Sep 7) not yet recrawled (hub flat ~73); `/today`
crawl-trap still not thinned (79 indexed — long noindex lag).

---

## 2026-09-14 (window: Jul 4–Sep 12, 71 days) — page-1 count doubles; a ranking-expansion event

| cumulative | | vs last week |
|---|---|---|
| Impressions | 5,945 | +1,830 |
| Clicks | 131 | +47 |
| CTR | 2.2% | +0.2pt |
| **Page 1 (pos ≤ 10)** | **392** | **+228** |
| Mobile position | **9.74** | crossed under 10 (page-1 avg) |

### A step-change around Sep 8–9

Daily impressions jumped from ~60–115 to **218–412** overnight (Sep 8: 218, Sep 9: 412, Sep 10: 370)
and haven't come back down. Clicks spiked with it (Sep 9–11: 12, 10, 11/day). **Page-1 pages more
than doubled, 164 → 392 — almost all birthday** (`/birthday/*` on page 1: 115 → 310). ~200 birthday
pages that were sitting at pos 11–20 crossed onto page 1 at once.

**What caused it — CONFIRMED via GSC Crawl Stats (added 2026-09-14):** a recrawl-then-reindex event.
Daily crawl requests spiked **Sep 4: 137 → Sep 5: 429 → Sep 6: 443** against a ~15–20/day baseline —
~1,000 pages in three days, the **biggest crawl event since launch** (Jul 3 discovery was ~9,800;
nothing since came close). The rankings jumped Sep 8–9, a normal 2–4 day lag after the crawl. 92% of
crawls were **"Refresh"** (re-crawling *known* pages, not discovery) — i.e. Google re-evaluated the
already-known birthday/`today` backlog and ranked ~200 of them. Because it's indexing-driven, expect
it to **hold**, not evaporate like an algo wobble.

**Trigger — partial attribution:** Tali resubmitted the homepage to GSC "last week," and wondered if
that caused it. Verdict: her instinct that *a recrawl happened* is confirmed. But a single homepage
resubmit usually triggers a small targeted recrawl, not a ~1,000-page site-wide sweep — that scale
looks like Google independently deciding to deep-crawl the site (a trust/authority threshold), with
the resubmit at most a nudge. Can't cleanly separate the two. Either way the milestone is real: Google
is now investing serious crawl budget in the site. (Not the crawl-trap fix — that noindexes old
`/today`, but `/today` indexing *grew* 39 → 72, so the fix isn't what drove this.)

### Watch items — resolved and pending

- **`/month/2026-10` climbing on schedule:** pos 18 → **11**, 27 impr, 5 clicks. The reminder-indexed
  page is maturing exactly as the +1 cadence predicts. `/month/2026-09` held (pos 10.75, 208 impr,
  19 clicks) — still the top single earner.
- **Birth-card hub: pos 73.7 → 72.2, still page 8, still 0 clicks.** The internal-link change shipped
  Sep 7 (232074c) — too early to read; Google has to recrawl 132 birthday pages and re-weigh the hub,
  which is weeks out. Impressions grew (423 → 458). Keep watching. *But note the reframe below.*
- **Crawl-trap fix: NOT yet reflected.** `/today` indexed count went 39 → 72, not down; old 2025
  dates (`/today/2025-02-05`, `/today/2025-11-27`) still indexed and getting hits. Recrawl lag plus
  the broad expansion is masking any thinning. Still pending; watch over coming weeks.

### The birth-card page: converts well; buried on BOTH engines (Bing hypothesis retracted)

> **SUPERSEDED 2026-09-21 — this "buried on Bing too" retraction was WRONG.** Bing Webmaster Tools
> data (live 09-18/19) shows `/tarot-birth-card` at **pos 7.7 on Bing (page 1)** while Google buries
> it at pos 73. The Sep-14 live-SERP check below was degraded/unreliable; BWT is authoritative. The
> original hypothesis (ranks better on Bing) was right. See the 2026-09-21 entry.


Vercel shows `/tarot-birth-card` was the **#1 page (31 visitors)** and its calculator, `birth_card_finder`,
was the **#1 event (17 uses)** — 55% of visitors on that page ran the calculator. So the page *works
and converts*; it just can't crack page 8 on the head term.

**Correction to last week's guess:** I hypothesized it "probably ranks on Bing" because DDG (32) +
Ecosia (19) rival Google as referrers. **Checked it 2026-09-14 on live Bing SERPs — it does not.**
"tarot birth card" on Bing returns the same incumbents as Google (Tarot.com, Labyrinthos, fulltarot,
arcanacalculator); "september 2026 tarot" returns big astrology sites (Astrology.com, YourTango). The
site isn't on Bing page 1 for either. So the birth-card gap is a **both-engines authority/competition
problem**, not a Google-specific quirk. The DDG/Ecosia traffic is real but it's the same long-tail
distribution (specific birthday/card queries), not a Bing head-term advantage.

**The genuinely useful takeaway:** Bing-index engines (DDG 32 + Ecosia 19 + Bing 8 = **59**) now
*outweigh* Google (44) as this week's search referrers. That's a real blind spot — we track GSC but
have no Bing data. **Set up Bing Webmaster Tools** (free, ~2 min via "Import from Google Search
Console") to see which pages/queries drive the majority-non-Google search traffic. Not to confirm a
ranking (retracted), but because Bing's index is now the bigger search channel and we're flying blind
on it.

### Vercel: 171 visitors but a heavy bot week; real engagement strong

7-day: **171 (+53%), 625 pageviews.** Bot-inflated again — **Japan: 6 visitors / 155 pageviews** (26
pv/visitor, pure crawler). Real humans ~145. But engagement is genuinely strong: **37 calculator/form
events** (birth_card_finder 17, personal_year_card 11, birthday_reveal 4). Privacy search engines
(DDG 32, Ecosia 19) rival Google (44) as referrers now. `/vs/labyrinthos` and `/vs/raka` comparison
pages live; `/pricing` appeared.

**Mediavine / Journey:** trend strongly up (weekly visitors ~35 → 56 → 101 → 171 over five weeks) but
increasingly bot-contaminated and volatile. Rough human run-rate → **~30% to Journey, climbing** —
but don't over-anchor on one spiky, bot-heavy week; Mediavine counts clean sessions.

### Baseline to beat next week

Cumulative: impressions 5,945 · clicks 131 · CTR 2.2% · **392 on page 1** · mobile pos 9.7 · ~30% to
Journey. Watch: whether the Sep-8 expansion holds or was a spike, `/month/2026-10` toward page 1,
birth-card hub after the link recrawl, `/today` count finally dropping, and setting up Bing Webmaster
Tools (Bing-index engines are now the majority search referrer — a real blind spot).

---

## 2026-09-07 (window: Jul 4–Sep 5, 64 days) — CTR crosses 2%; the +1 reminder cadence proves out

| cumulative | | vs last week |
|---|---|---|
| Impressions | 4,115 | +635 |
| Clicks | 84 | +23 |
| **CTR** | **2.0%** | first time ≥ 2% |
| Page 1 (pos ≤ 10) | 164 | +12 |
| Mobile position | 10.7 | ~page-1 average |

### Impressions normalized down, quality up — the healthy trade

Early September flipped shape: daily impressions fell to ~62–89 (from ~120–155 late Aug) but
**positions jumped to ~9–23 (from ~40–51) and clicks surged** — ~20 clicks in Sep 1–5 alone, CTR
6–8% on several days. The late-August impression highs were mostly low-position (pos ~50, page 5)
impressions that never converted; September's fewer impressions are far higher quality. Net: clicks
accelerating, CTR crossed 2% cumulative for the first time.

### `/month/2026-10` surfaced via the Sept-1 reminder — the cadence works on its own

Last week's open question ("does the +1 reminder cadence work on time?") is answered: **yes.** The
Sept-1 routine fired, `/month/2026-10` got indexed, and it's already earning — **8 impr, 4 clicks,
pos 18.25** (50% CTR, early). Second month running the index→rank→click loop worked, and this time
**automatically**, no manual request. **This resolves the two-months-ahead question from last week:**
the +1 cadence, run on time by the reminder, gets the page in and converting — so the +2 indexability
hedge isn't needed. Don't build it. Just let the reminder run.

### `/month/2026-09` held as the current month — didn't fade

The other open question: does the September page fade once September arrives? **No — it grew.**
208 impr, **19 clicks** (23% of all site clicks), pos 10.75, up from 150 impr / 16 clicks. Month
pages earn both the ahead-of-time bulge *and* the during-the-month demand. The engine is durable,
not just a pre-month spike.

### Secondary engine: personal-month-card firing

With September here, `/personal-month-card/*` lit up: hierophant 3c, lovers 3c, magician 2c,
chariot 2c, plus fool/emperor/tower/empress single clicks — ~13 clicks across the cluster. The
funnel shipped 2026-07-22 is now a real monthly contributor alongside the month pages.

### Crawl-trap fix: still pre-recrawl

`/today` still shows **39 indexed pages, now including 2025 dates** (`/today/2025-07-17`,
`/today/2025-08-02`) that are out-of-window and noindexed post-fix but not yet recrawled/dropped
(one, `/today/2026-04-21`, still took a click at pos 3). Deployed Aug 24, so ~2 weeks in — Google
recrawl lag, exactly as expected. No thinning visible yet; keep watching over the next few weeks.

### Vercel: headline up, but a heavy bot week — read the human number

7-day: **101 visitors (+60%), 413 pageviews (+89%), bounce 55% (−5%, improving).** But **pageviews
grew far faster than visitors again** (4.1 pv/visitor, up from 2.4) — bots are back heavy. The tells:
Poland 2 visitors / **52 pageviews**, Brazil 5 / 48, Spain 1 / 20 — datacenter-crawler ratios. So
real human traffic is well below 101, call it **~70–85** — still up from ~50 last week, but don't
take 101 at face value.
- **Engagement genuinely up:** 19 form_submits (was 5) = 19% of visitors used a calculator. Real.
- **New referral sources:** Facebook (2) and **ChatGPT (1)** — first sign of an LLM answer-engine
  sending traffic. Tiny, but worth watching as a channel. DuckDuckGo strong again (16).
- **`/month/2026-10` drew 6 real visitors** (16 pageviews) — the new month page landing in Vercel
  too, confirming the reminder loop end-to-end.
- **New page spotted:** `/vs/labyrinthos` (3 visitors) — a competitor-comparison page went live.
  Worth tracking whether the `/vs/` play earns rankings.

**Mediavine/Journey:** human ~70–85/wk → ~300/mo *if it holds and net of bots* → **~22–25%**, rising.
Bot-inflated, so anchor on the human subset (Mediavine filters bots anyway). Call it ~22% and up.

### Baseline to beat next week

Cumulative: impressions 4,115 · clicks 84 · CTR 2.0% · 164 on page 1 · ~22% to Journey. Watch:
`/month/2026-10` climbing from pos 18 as October demand ramps, `/month/2026-09` through mid-September,
whether the bot surge persists (may warrant the Vercel Firewall conversation), and the first sign of
`/today` old pages dropping out of the index.

---

## 2026-08-31 (window: Jul 4–Aug 29, 57 days) — new highs held; /month/2026-09 runs away

| cumulative | | vs last week |
|---|---|---|
| Impressions | 3,480 | +878 |
| Clicks | 61 | +17 |
| CTR | 1.75% | ~flat |
| Page 1 (pos ≤ 10) | 152 | +13 |
| Mobile position | 11.4 | inching toward page 1 |

**The new-high daily rate held** — that was last week's main watch item. Aug 23–29 ran ~878 impr
(~125/day), sustaining the 100–155/day set Aug 18. No post-spike collapse. (Aug 27–29 show 0 clicks
on 114–155 impr — recency lag; those will revise up.)

### `/month/2026-09` is the runaway engine

**pos 8.93, 150 impr, 16 clicks — 26% of the site's entire click total on one page.** Up from last
week's 66 impr / 10 clicks. This is the seasonal ahead-of-time demand for September peaking right as
September arrives (today is Aug 31). It's the clearest proof yet: get a month page indexed and onto
page 1 before its month, and it prints. `/month/2026-10` isn't showing yet — the Sept-1 reminder
fires *tomorrow* to request its indexing, right on cadence.

### Vercel: spike settled higher than baseline; bots quieter

Clean 7-day: **56 visitors (−25% from last week's 70 spike)** — but that's the spike settling, and it
landed **above the ~35/wk pre-spike baseline**, so net up. Pageviews 136 (2.4 pv/visitor, down from
2.9): **the `/today/` crawler quieted** (that route is 2 visitors / 2 pageviews this week, was 4/22),
so this count is cleaner. 3-month total 495. Bing referrals jumped to 8 (was 2–9). US 20, then CA/PH.

**Mediavine / Journey:** recent run-rate ~200–230/mo → **~20% to Journey's 1,000, rising** (was ~18%).

### Crawl-trap fix — deployed green, recrawl lag as expected

Confirmed via `vercel ls`: the Aug 24 fix is live (production Ready). But GSC still shows **38
`/today/[date]` pages indexed**, including out-of-window ones like `/today/2025-08-02` (5 impr) — one
even took a click (`/today/2026-04-21`, pos 3). That's expected: `noindex` only takes effect once
Google recrawls each page, which is weeks, not days. The fix is working as designed; the index will
thin over the coming weeks. Keep watching the `/today` count trend down.

### Unchanged threads

- Birth-card: hub `/tarot-birth-card` is slowly climbing (pos 82 → 75 over three weeks, now 375 impr),
  blog 77.6 — still both page-8, still parallel, thread stays closed.
- Generic `/tarot/*` absent from page 1 (nine-of-wands 158 impr pos 83; five-of-cups a new 106-impr
  cluster at pos 86). But note `/tarot/[slug]` cards pulled **19 Vercel visitors** this week — people
  *browse* cards even though the pages don't rank. Product value without SEO value; fine as-is.

### Baseline to beat next week

Cumulative: impressions 3,480 · clicks 61 · CTR 1.75% · 152 on page 1 · ~20% to Journey. Watch:
`/month/2026-10` surfacing after the Sept-1 reminder, whether Sept demand keeps `/month/2026-09`
climbing or it fades post-month, and the `/today` indexed count starting to drop.

---

## 2026-08-24 (window: Jul 4–Aug 22, 50 days) — soft week reversed; /month/2026-09 breaks out

| cumulative | | vs last week |
|---|---|---|
| Impressions | 2,602 | +700 |
| Clicks | 44 | +19 |
| CTR | 1.7% | +0.4pt |
| Page 1 (pos ≤ 10) | 139 | +19 |
| Mobile CTR | 3.1% | climbing (was ~2.5%) |

**The "soft week" was the August lull, and it fully reversed.** Last week I said one down week wasn't
a verdict — hold before reacting. Correct call: the marginal week snapped back hard.

| Marginal week | Impressions | Clicks |
|---|---|---|
| Aug 9–15 (the dip) | ~358 (~51/day) | 3 |
| Aug 16–22 | ~747 (~107/day) | 19 |

Aug 18–22 ran 100–138 impr/day — **new highs, above the July peak.** The lull was `/month/2026-08`
decaying late-month plus summer; new demand more than replaced it.

### The headline: `/month/2026-09` broke out — the reminder/early-index play worked

Requested indexing 2026-08-17. One week later it's the **#1 click-earner on the whole site:
pos 6.38, 66 impr, 10 clicks, ~15% CTR** — past `/month/2026-08` (6 clicks). This is direct proof of
the standing lesson: **month pages are the golden organic product**, because the query
("september 2026 tarot") is an exact match to the page, so page-1 rank converts at 15% instead of
1–2%. It also validates the monthly indexing reminder — the payoff landed inside a week. Keep feeding
that pipeline; the Sept-1 routine (→ `/month/2026-10`) is the next one.

### Reconciling the scary Vercel dashboard: −35% is the ads clearing, NOT decline

Vercel's 30-day view shows **visitors 176 (−35%), pageviews 415 (−43%), bounce 66% (+5%)** — alarming
at a glance, and the exact opposite of the GSC story (organic at new highs). They don't conflict: the
Vercel comparison baseline is the *prior* 30 days, which still had **paid ad traffic**. So the drop is
the ad scaffolding coming down (as the post-mortem predicted), not organic falling. Organic search is
up. Don't read the −35% as a problem; it's the residue finishing its clear-out.

**And a chunk of even that 176 is bots.** Confirmed signatures this window: SG 13 visitors (up from 5),
DE 9 visitors → 48 pageviews (5.3 pv/visitor) and FR 7 → 30 (bot-like ratios), plus a **sequential
crawl of `/today/2006-04-07…21` and `/today/2026-04-07…21`** date URLs — a classic bot walking pages
in order. So true human organic is below 176. Search referrers (the real signal): google 43, ddg 28
(DuckDuckGo is a genuine chunk now), bing 9, ecosia 4, yahoo 3, Pinterest 2 (boards showing up).

### Mediavine / Journey tracker

Clean 7-day Vercel pull (Aug 17–24): **70 visitors (+89%)**, 203 pageviews (+269%), bounce 61%.
- Anchor number: last 30 days = 176 visitors → **~18% to Journey's 1,000/mo.** Rising.
- This week's 70/wk pace, if sustained, annualizes to ~300/mo (~30%) — but it's one strong week,
  ~2× the recent ~35/wk baseline, driven by the `/month/2026-09` spike. Don't rebaseline on it yet.
- **Pageviews +269% vs visitors +89% is the bot tell** — 2.9 pv/visitor (was ~1.5). The `/today/`
  crawler (see below) inflates pageviews, so discount engagement metrics accordingly.

### Crawl-trap fix shipped (2026-08-24) — `/today/[date]` unbounded indexable past

The bot pattern (`/today/2006-04-*`, `/today/2026-04-*` sequential walks) led to a real SEO bug.
Verified on the live site: past `/today/[date]` pages were **indexable with no lower bound** — even
`/today/1900-01-01` returned 200 + indexable — and the Earlier/Later stepper links every adjacent
day, so a crawler (or Googlebot) could walk day-by-day into an unbounded indexable past. Classic
crawl trap; a plausible contributor to `/today` sitting in "discovered – not indexed" (per the
2026-07 GSC state). The sitemap already capped at a 365-day window, but the noindex gate didn't —
they disagreed.

**Fix:** added `INDEXABLE_DATE_DAYS_BACK` + `isIndexableDate()` to `lib/today.ts` as the single
source of truth; `app/today/[date]` now noindexes dates outside the trailing 365-day window (matching
the sitemap, which now imports the same constant so they can't drift). **Access is unchanged** — old
dates still render 200 for time-travellers; only indexability changed. Verified: tsc clean; unit test
confirms today/yesterday/now-364 indexable, now-365/1900/future noindex. Watch GSC `/today` coverage
over the next few weeks to see if crawl budget frees up.

### Also moving

- `/blog/2027-tarot-year-card` holds pos 8.1 (40 impr, 3 clicks) — timely content keeps earning; the
  early-publish bet (ran it in August for the Nov–Jan spike) is looking right.
- `/personal-month-card/*` funnel: hierophant 3c, chariot 2c, lovers/fool 1c each — second funnel
  compounding.
- `/tarot-birth-chart` still climbing organically: pos 50 (47 impr, 2 clicks) — the ex-ad landing page
  building its own free stream.
- Generic `/tarot/*` still absent from page 1 (nine-of-wands cluster 154 impr at pos 83). Unchanged.

### Baseline to beat next week

Cumulative: impressions 2,602 · clicks 44 · CTR 1.7% · 139 on page 1. Watch: does the Aug-18+ new-high
daily rate (100–138/day) hold into September, `/month/2026-10` after the Sept-1 reminder, and a clean
Vercel weekly for the sessions tracker.

---

## 2026-08-17 (window: Jul 4–Aug 15, 43 days) — first soft week on the margin

| cumulative | | vs last week |
|---|---|---|
| Impressions | ~1,900 | +400 |
| Clicks | 25 | +3 |
| CTR | ~1.3% | ~flat |
| Page 1 (pos ≤ 10) | 120 | +6 |
| **Organic sessions (Vercel)** | **~28 / 7 days ≈ ~120/mo** | down from ~160/mo |

**Read the margin, not the cumulative.** The trailing-window totals keep rising, but the *new week*
(Aug 9–15) softened on both metrics:

| Marginal week | Impressions | Clicks |
|---|---|---|
| Aug 2–8 | ~570 (~81/day) | 10 |
| Aug 9–15 | ~358 (~51/day) | 3 |

That's the first genuinely down week since indexing began. Honest read: **volume is receding, not
just plateauing.** Most likely a mix of (1) mid-August seasonality (summer lull), (2) `/month/2026-08`
decaying as its month ends — it's the top earner and August demand fades late-month, (3) small-site
volatility. GSC also under-reports the last 1–2 days, so Aug 14–15 will revise up somewhat and soften
the drop — but the direction is down regardless.

**Structure kept improving through the volume dip**, same as last week but starker: page-1 count
114 → 120, mobile position 14.5 → 13.6, `/blog/2027-tarot-year-card` holding pos 8.3. So pages are
still climbing and multiplying inside a shrinking impression pool. The question next week answers:
is Aug 9–15 seasonal (recovers in September) or the early shape of a lower ceiling? One soft week on
a 6-week-old site isn't a verdict — don't overreact — but it's the first data point that isn't up.

### Notable

- **`/tarot-birth-chart` is quietly earning organically** — pos 57 → 48, 30 impr, 2 clicks. The page
  ads pointed at is slowly picking up organic traction on its own. Worth remembering when the
  conversion-path work eventually happens: it'll have a small warm organic stream by then.
- **`/month/2026-08` still the top earner** (6 clicks, 102 impr) even while decaying — confirms the
  month pages are the workhorse, and the late-month fade is why watching the September handoff matters.
- **Timely content holds:** `/blog/2027-tarot-year-card` steady at pos 8.3 (27 impr, 2 clicks). The
  lesson from last week stands — dated/seasonal content is the fastest ranker.

### `/month/2026-09` — cause found: indexing was never requested

Flagged two weeks running for not appearing. Verified 2026-08-17 that the page is live (200), in the
sitemap, and linked from the `/month` hub — but the actual cause was simpler: **indexing had never
been requested for it in Search Console.** Requested manually 2026-08-17. Expect it to get crawled
and start appearing within a few days to ~2 weeks (if September demand has started).

**Recurring lesson — index month pages EARLY.** `/month/2026-08` became the top earner precisely
because it was indexed in time to catch July's ahead-of-time "August 2026 tarot" searches. Month
pages are seasonal and time-sensitive: the "next month" page should be index-requested ~4–6 weeks
ahead so it's live in the index before the ahead-of-time demand arrives. Requesting 2026-09 only on
Aug 17 likely means it misses some of the early September-ahead demand. Standing action: each month,
request indexing on the following month's `/month/[ym]` page well ahead of time.

### Unchanged

Birth-card thread stays closed (hub 78.4, blog 77.8 — tied, parallel, no divergence). Generic
`/tarot/*` still absent from page 1 (nine-of-wands 150 impr at pos 83; `/tarot` index 126 impr, one
fluke click at pos 87).

### Sessions also softened — but it's noise-level

Vercel Aug 10–17: ~28 visitors (US 54%, Singapore 5 the notable one) ≈ **~120 sessions/mo, down from
~160** → ~12% to Journey's 1,000 (was ~16%). Both datasets dipped together, which points to the same
August-lull cause. But at 28-vs-37 visitors, a 9-visitor swing is inside the noise band at this
scale — don't read it as a trend on its own; read it as "GSC and Vercel both soft, consistent with
summer." `/month/2026-09` already drew 2 direct visitors here before indexing — it'll pick up once
crawled. Search referrals split ddg 5 / google 3 / bing 2 / ecosia 2 (DuckDuckGo edged Google — tiny
numbers, just noting).

### Baseline to beat next week

Cumulative: impressions ~1,900 · clicks 25 · 120 on page 1 · organic ~120 sessions/mo (~12% to
Journey). **The real watch: does the margin recover after August** (both GSC ~51/day and Vercel ~28
visitors dipped), and does `/month/2026-09` surface now that indexing was requested 2026-08-17.

---

## 2026-08-10 (window: Jul 4–Aug 8, 36 days) — first clean organic week

| | | vs last week |
|---|---|---|
| Impressions | ~1,500 | +540 |
| **Clicks** | **22** | **+10** |
| CTR | ~1.5% | +0.25pt |
| Page 1 (pos ≤ 10) | **114** | +36 |
| **Organic sessions (Vercel, clean)** | **~37 / 7 days ≈ ~160/mo** | first true read |

### Two engines, now cleanly separated

**Ads residue cleared, exactly as the post-mortem predicted.** Vercel fell from 315 visitors/3mo
(ad-inflated) to **~37 visitors in the Aug 3–10 week** — pure organic + direct. That's the real
baseline: **~160 sessions/month.** Not a regression; the paid scaffolding came down on schedule.
- Search referrals: google 11, duckduckgo 6, yahoo 1. Rest direct.
- **Geo got healthier: US is now 61%** (was 47% with ads). Organic traffic skews US, which is
  better for eventual RPM — the ads had been buying the low-value geo share.

**Mediavine Journey tracker:** ~160 sessions/mo ÷ 1,000 target = **~16% of the way to the door.**
Matches the reference-section estimate. This is the number to grow; it's the one that matters for
the ad-revenue path.

### The ramp has plateaued — reality is tracking the *conservative* curve

Daily impressions have flattened: Aug 2–8 ran ~570 (~81/day) vs the prior week's ~596. August is
pacing ~2,500 for the month — **below the conservative projection (3,000)**, not the realistic one.
The explosive discovery ramp is over; we're in slow-compounding territory now. (GSC under-reports
the last 1–2 days, so Aug 7–8 may revise up a little, but the flattening is real.)

**But the maturation signals are the good kind**, and they're why clicks (22) outgrew impressions:
page-1 count 78 → 114, CTR rising, recent-day positions improving (Aug 7–8 hit pos 22–32). Pages
are climbing *within* a flat impression pool — quality over quantity, which is the healthier way to
grow at this stage.

### Best new signal: timely content ranks fast AND brings sessions

`/blog/2027-tarot-year-card` went live and immediately hit **pos 8.2 (25 impr, 2 clicks)** — and was
the **#1 Vercel page (10 visitors)**. Timely/seasonal content ("tarot august 2026" ranks pos 8 too)
is the fastest path to both rankings and sessions, and it's exactly the kind of content that gives
people a reason to *return* (ties to the pay-to-keep thread). Worth leaning into: dated, "what's
coming" content beats evergreen card meanings for this site.

### Page 1 roster (pos ≤ 10) — 114 pages (was 78)

Composition: **74 birthday · 16 today · 10 personal-year · 6 personal-month · 3 blog · 1 bearing ·
4 other.** Trustworthy rows (≥ 5 impr) worth naming: `/birthday/october-29` 7.4 (22i, click) ·
`/blog/2027-tarot-year-card` 8.2 (25i, 2 clicks) · `/birthday/august-17` 5.4 (17i, click) ·
`/personal-month-card/hierophant` 7.0 (9i, 2 clicks) · `/birthday/december-20` 7.9 (13i) ·
`/personal-month-card/magician` 5.7 (10i) · `/birthday/february-27` 5.8 (11i) · `/birthday/october-31`
6.5 (11i). Generic `/tarot/*` still absent from page 1 (nine-of-wands cluster pulls 148 impr but
sits pos 83).

### Unchanged threads

- **Birth-card split stays closed.** Hub `/tarot-birth-card` 82.0, blog 77.8 — still parallel,
  still both weak on the head term, no divergence. Correctly a non-bug.
- **`/month/2026-09` still hasn't appeared.** The seasonal Sept climb I flagged for "watch this
  week" hasn't started; `/month/2026-08` is the only month page with volume and it's slipping
  (11.9 → 12.6) as August matures. Keep watching — Sept should surface as searches shift.

### Baseline to beat next week

Impressions ~1,500 · clicks 22 · CTR ~1.5% · 114 on page 1 · **organic ~160 sessions/mo (~16% to
Journey)**. Milestones: `/month/2026-09` appearing, sessions trend (is ~160 the floor or does it
climb?), and whether the impression plateau breaks or holds.

---

## 2026-08-03 (window: Jul 4–Aug 1, 29 days)

| | | vs last week |
|---|---|---|
| Impressions | 957 | +628 (nearly 3×) |
| **Clicks** | **12** | **+7** |
| CTR | 1.25% | ~flat (clicks scaling with impressions) |
| Avg position | ~58 blended | noisy; daily 39–65 |
| Indexed pages appearing | 136 | +65 |
| Queries appearing | (not re-counted) | — |

Daily impressions crossed 100/day (Jul 30: 105, Jul 31: 100). The site is being crawled and
surfaced far more; this is the authority-building phase showing up as impression growth.

### The 12 clicks — now diversifying

| Page | Clicks | Impr | Pos |
|---|---|---|---|
| `/month/2026-08` | 5 | 85 | 11.9 |
| `/personal-month-card/hierophant` | 2 | 4 | 10.8 |
| `/personal-month-card/chariot` | 1 | 10 | 13.5 |
| `/personal-month-card/lovers` | 1 | 2 | 6.0 |
| `/birthday/august-17` | 1 | 10 | 4.8 |
| `/birthday/november-7` | 1 | 5 | 6.4 |
| `/tarot` (index) | 1 | 66 | 85.7 |

Clicks spread across **7 distinct pages** this week (was 2). Milestone hit: clicks on a third,
fourth, fifth distinct page. `/month/2026-08` is still the leader but now only 5 of 12.

**The `/personal-month-card/*` funnel is earning** — 4 clicks this week (hierophant, chariot,
lovers) from a funnel shipped 2026-07-22. That's the second proprietary funnel (after birthday/
month) to start converting. The lone `/tarot` click at pos 85.7 is a fluke (some long-tail query
where it surfaced high once), not the generic index starting to rank.

### Birth-card split — VERDICT: retitle did not separate them; closing the thread

This is the clean-enough read I deferred twice. The retitle didn't work, and the data explains why.

| | 07-20 | 07-27 | 08-03 |
|---|---|---|---|
| `/tarot-birth-card` (hub) | 30 impr / 82.4 | 68 / 81.7 | 125 / 83.1 |
| `/blog/tarot-birth-card` | 11 impr / 87.2 | 32 / 81.2 | 66 / 82.5 |

Both pages keep gaining impressions in lockstep and both sit flat at ~82–83, still tied, still on
the same cluster. The retitle moved nothing.

**Why, and why I'm now recommending against the escalation I pre-committed to:** I said if they
were still tied today I'd pull the blog's H1 or canonical them together. I don't think either is
right, because the diagnosis changed. You can't *title* a page off a term when its whole body is
about that term — the blog post is 1,259 words about birth cards, so Google ranks it on "tarot
birth card" regardless of the title tag. And the deeper point: **neither page is anywhere near
ranking** (both page 8–9), so they aren't suppressing each other — they're both just weak on a
competitive head term until the site has more authority. Cannibalization was the wrong frame.

**Decision: stop treating this as a bug.** Keep the retitle (it's marginally better-targeted, no
harm). Don't touch the blog H1 — it would cost authored voice for zero evidence of gain. Leave the
canonical alone — the blog earns its keep for /blog readers and internal linking. Revisit only if
the two ever *diverge* (one climbing while the other holds flat), which would be actual
suppression. Parallel flatness is not. This thread is closed.

### Page 1 roster (avg pos ≤ 10) — 78 pages (was 35)

More than doubled. Composition: **50 birthday · 8 personal-year · 5 personal-month · 15 other.**

Trustworthy rows (≥ 3 impr): `/bearing` 3.3 · `/birthday/february-25` 5.9 (7) · `/february-26`
5.8 (6) · `/february-27` 6.6 (5) · `/june-22` 5.7 · `/september-17` 7.7 (7) · `/january-26` 7.3 ·
`/august-29` 7.7 · `/july-21` 8.8 (4) · `/december-20` 9.1 (9) · `/july-25` 9.3 (7) · `/august-1`
9.6 (7) · `/april-25` 9.3 · `/april-14` 9.7 · `/july-31` 9.8 (4) · `/october-7` 6.3 (4) ·
`/personal-month-card` 6.7 · `/personal-month-card/magician` 8.0 · `/blog` 7.5. The remaining ~59
are 1–2 impressions — directional, and mostly a wave of new birthday dates being crawled.

The generic `/tarot/*` card pages remain **absent from page 1** (all pos 66–95). The whole page-1
roster is still proprietary pages. Thesis holds, and it's compounding — page-1 count 35 → 78 in a
week.

### Watch

- **Mobile pos 15.9 vs desktop 70.1 — fourth straight week.** Fully durable now. Desktop carries
  592 of 925 impressions (the generic `/tarot/*` pages Google shows there) but ranks in the 70s;
  mobile carries the proprietary pages and ranks ~16. Structural, not a lever.
- **`/month/2026-08` still just off page 1** (11.9) yet still the top earner. `/month/2026-09`
  hasn't appeared yet — watch for it now that it's August.

### Paid campaign post-mortem (Google Ads → birth-chart/card, ~May–Jul 2026, now OFF)

Recorded 2026-08-03 from Vercel Web Analytics (window May 3–Aug 3), so the SEO context isn't lost.
**Ads ran and were switched off for not hitting the metrics to continue.** What the data shows:

- **The traffic was paid, not organic.** 315 visitors / 161 google.com referrals over the window,
  with 225 of them landing on `/tarot-birth-chart` (119) and `/tarot-birth-card` (106) — the two
  Google Ads landing pages. Both rank **pos 66–83 organically** (Google page 7–8), so they can't
  have earned that traffic from search. It was ad spend.
- **The failure was downstream conversion, not clicks.** Top-of-funnel worked: 24% of visitors
  fired a `form_submit` (calculator use). But the funnel collapsed at the free→paid step —
  ~225 paid landings produced **1 visible return from `checkout.stripe.com`**. Steps in between:
  `/sign-in` 42, `/chart` 31, `/me` 17. The campaign bought engaged calculator users who took the
  free card and left without buying the $12 chart.
  - *Measurement caveat:* "1" counts visitors who returned via a Stripe referrer; a few completed
    checkouts could land without that referrer. The order of magnitude (near-zero paid conversion)
    is not in doubt, but don't treat 1 as an exact purchase count.
- **Possible contributing factor: broad geo.** US was 47%, but India / Indonesia / Mexico / Brazil
  / Vietnam were large slices — low-monetizing geos for a USD product. If targeting wasn't tight,
  some spend bought clicks that were never going to check out.

**Diagnosis:** a conversion/offer problem, not a traffic problem. The `/tarot-birth-chart` landing
page hands over the free value and doesn't convert to the paid product.

**Implications carried forward:**
1. **Expect Vercel traffic to fall toward the organic baseline** (~12 clicks/wk) now that the ad
   scaffolding is down. When the birth-chart/card pages drop out of the Vercel top list, that's the
   paid residue clearing, not a regression.
2. **Don't re-run paid until the `/tarot-birth-chart` free→$12 conversion path is fixed** — same
   leak would repeat. (Landing-page conversion diagnosis deferred, not done.)
3. **Validates the organic long-tail as the acquisition engine.** Paid didn't pay for itself at
   this conversion rate; free traffic we own is the right thing to keep compounding. Fixing the
   conversion path also serves every organic visitor who lands on the same page later.

### Baseline to beat next week

Impressions 957 · clicks 12 · CTR 1.25% · ~58 blended · 136 pages · 78 on page 1.
Next milestones: first proprietary page to *hold* page 1 at real impression volume, `/month/2026-09`
appearing, and the first double-digit-CTR page at >10 impressions.

**Organic learning applied this week:** none actionable — continue course. Standing lens going
forward: **chase impression volume, not position.** Month pages at pos ~12 out-earn birthday pages
at pos 5 because they show for more searches; don't over-invest in nudging already-high, low-volume
pages higher.

---

## 2026-07-27 (window: Jul 4–25, 22 days)

> Export label changed to "Last 28 days" (was "Last 3 months"). Same true window —
> the Chart tab still starts Jul 4 (first indexed day). Just Google's default label.

| | | vs last week |
|---|---|---|
| Impressions | 329 | +174 (more than doubled; +7 days but daily rate also ~2×'d) |
| **Clicks** | **5** | **+4** |
| CTR | 1.52% | +0.87pt |
| Avg position | ~55 blended | noisier — daily swings 14 → 60 on query mix |
| Indexed pages appearing | 71 | +26 |
| Queries appearing | 100 | +39 |

Daily impressions are climbing fast: 22/day (Jul 19–20) → 45 (Jul 23) → 50 (Jul 25).
Clicks landed Jul 20, 21, 22, 23, 25.

### The 5 clicks

| Page | Clicks | Impr | Pos | CTR |
|---|---|---|---|---|
| `/month/2026-08` | 4 | 51 | 12.7 | 7.8% |
| `/personal-month-card/hierophant` | 1 | 2 | 16.0 | 50% |

Both clicks come from the same place: **proprietary pages at page-1 positions.** `/month/2026-08`
is the workhorse (4 of 5 clicks) and confirms the seasonal next-month pattern — people search the
month ahead. `/month/2026-09` is the one to watch as August starts. The `/personal-month-card/*`
funnel (shipped 2026-07-22) produced its first click at 50% CTR; small sample, but it's live and
converting. **Desktop also converted for the first time** (2 of the 5 clicks were desktop, vs 0
ever before).

### Birth-card split — verdict: inconclusive, leaning "didn't separate them"

This was the week the retitle was supposed to show. What actually happened:

| | last week | this week |
|---|---|---|
| `/tarot-birth-card` (hub) | 30 impr, pos 82.4 | 68 impr, pos 81.7 |
| `/blog/tarot-birth-card` | 11 impr, pos 87.2 | 32 impr, pos 81.2 |

The blog **climbed** (87 → 81) and tripled its impressions, and the two pages are now essentially
**tied at position 81, both still surfacing on "tarot birth card" (12 impr this week).** That is
not the separation the retitle was going for — the goal was to move the blog *off* the head term
onto method queries, and instead it rose *on* the head term to meet the hub.

**But I can't call it a failure yet, for two honest reasons:**
1. **The window blends pre- and post-retitle days.** The change deployed Jul 20; this window is
   Jul 4–25, so ~16 of 22 days are pre-change. The blended position tells us little. The first
   *clean* read is next week (a window that's mostly/entirely post-Jul-20).
2. **This export is query-level, not query×page.** I can see "tarot birth card" got 12 impressions
   but not which page served them. To truly verify the split I'd need the GSC UI: filter to the
   query "tarot birth card", look at the Pages tab, and see whether the blog still appears there.
   Worth doing by hand in Search Console this week.

**Decision:** hold one more week for a clean window. If the two are still tied at ~81 both on the
head term on 2026-08-03, escalate to the next lever already teed up — change the blog post's
visible H1 off "What Is Your Tarot Birth Card?" (currently still the head term), or consolidate
the two with a canonical. Don't touch it before then; the site is gaining authority site-wide and
both pages rising together may just be that, not mutual suppression.

### Page 1 roster (avg pos ≤ 10) — 35 pages

Trustworthy rows (≥ 3 impressions) in **bold**; the rest are 1–2 impressions, so directional.

**Birthday cards — 20 (the engine of page-1 presence)**
`february-25` 5.3 (4 impr) · `july-2` 4.5 · `september-24` 5.0 · `september-17` 6.0 ·
`december-20` 6.5 · `october-7` 2.0 · `october-31` 7.0 · `march-26` 8.0 · `november-7` 8.0 ·
`april-25` 8.0 · `january-25` 8.0 · `october-11` 8.0 · `january-26` 8.5 · **`july-21` 8.8 (4)** ·
`april-3` 9.0 · **`july-25` 9.3 (7 — most-tested on the list)** · **`august-1` 9.3 (3)** ·
`july-31` 9.5 · `august-27` 10.0 · `december-16` 10.0

**Personal year / month cards — 7**
`personal-year-card/`: `emperor` 9.0 · `strength` 9.0 · `devil` 9.5 · `empress` 9.5 · `death` 10.0
· `fool` 10.0 — `personal-month-card/fool` 9.0

**Core brand & structural — 8**
**`/bearing` 3.3 (3)** · `/bearing/world` 4.0 · `/` (home) 3.0 · `/blog` 7.5 ·
`/today/2026-02-26` 2.0 · `/today/2026-07-07` 5.0 · `/tarot/six-of-swords` 3.0 (fluke, off-target
query) · `/privacy` 1.0 (fluke)

**Just off page 1 (10–13) worth watching:** `/month/2026-08` **12.7 but 51 impr + 4 clicks —
out-earns the whole list above**; `personal-year-card/justice` 10.5, `/high-priestess` 11.0,
`/sun` 12.0; `birthday/april-14` 10.5, `august-28` 11.0.

The generic `/tarot/*` card pages are **absent** — all sit pos 66–100. Page 1 is entirely
proprietary pages (birthday / bearing / personal-year / month), which is the whole SEO thesis
holding: win the pages nobody else has, don't fight incumbents on card meanings.

### Movers

- **Proprietary long-tail keeps widening and ranking.** New this week at strong positions:
  `/privacy` (pos 1 — incidental), `/birthday/october-7` (2), homepage `/` (3), `/bearing/world`
  (4), plus a wave of new `/personal-year-card/*` (devil, empress, emperor, death, fool, lovers)
  and `/personal-month-card/*` (fool, hierophant) pages, nearly all pos 9–16. The 2026-07-13
  orphan rescue + the year/month-card funnels are compounding.
- **Commercial birth-card cluster deepening**: "tarot birth card calculator" now 8 impr at pos 65
  (up from pos 81), "tarot calculator", "birth card calculator", "what is my tarot card", "birth
  arcana". Good for the hub — this is its intent.
- **`/tarot` index still stuck** at pos 87 (33 impr) on generic "all tarot cards" / "tarot cards
  list" queries. Same multi-year fight; still not worth optimizing for. Its job stays internal
  linking + calculator conversion.

### Watch

- **Mobile pos 16.5 vs desktop 69.5 held a THIRD week** (now 116 vs 209 impr). This is durable,
  so treat it as a structural fact, not noise: desktop gets more impressions because Google shows
  the poorly-ranking generic `/tarot/*` pages more there, while the well-ranking
  birthday/month/personal pages skew mobile. Both convert now. Not a device lever to pull, just
  the shape of the page mix.

### Baseline to beat next week

Impressions 329 · clicks 5 · CTR 1.5% · avg position ~55 blended · 71 pages · 100 queries.
Next milestones: the clean birth-card split read, first click on a *third* distinct page, and
`/month/2026-09` beginning its climb.

---

## 2026-07-22 (window: Jul 4–20, 17 days)

| | | vs last week |
|---|---|---|
| Impressions | 155 | +44 (two new days) |
| **Clicks** | **1** | **+1 — first ever** |
| CTR | 0.65% | first non-zero |
| Avg position | ~44 | improving (Jul 19–20 daily pos 42–48, vs 44–61 the week before) |
| Indexed pages appearing | 45 | +6 |
| Queries appearing | 61 | +6 |

### The first click

**Jul 20 · `/month/2026-08` · position 8.77 · mobile · Australia · CTR 7.7%** (1 click / 13 impr).

This is the thesis from last week landing exactly where predicted. The click came from the
"already at pos 3–12" band, on a proprietary page nobody else has. `/month/2026-08` climbed
14.3 → 8.8 week-over-week and converted the moment it reached page 1. First clicks come from
proprietary pages at page-1 positions, not from the generic `/tarot/*` fight. Keep pushing that
band.

Daily impressions are also rising: ~12–15/day the first two weeks, now 22/day on Jul 19–20.

### Movers

- **`/month/2026-08`** — pos 14.3 → 8.8, impr 3 → 13. The click page. Next-month page is the
  seasonal winner (people searching August ahead of time); worth remembering the pattern rolls
  forward — `/month/2026-09` should be the one to watch late August.
- **`/tarot-birth-card`** — impr 16 → 30 (nearly doubled), pos ~82 flat. Google is surfacing the
  hub much more on the birth-card cluster. Position hasn't moved yet, but impression share is
  the leading indicator and it's growing.
- **New commercial-intent queries** appearing: "tarot birth card calculator" (4 impr, pos 81),
  "tarot birth card meaning" (3), "tarot card calculator", "arcana birth chart", "birth card
  calculator astrology". The calculator/commercial cluster is widening — good for the hub.
- **Birthday cluster keeps expanding**: april-3, july-31, january-25, august-27 newly appearing,
  all pos 8–13. The 2026-07-13 orphan rescue continues to pay out.

### Birth-card split — too early to read

`/blog/tarot-birth-card` is unchanged from last week to the decimal (11 impr, pos 87.18), and
both it and the hub still show on "tarot birth card". The retitle deployed right at the edge of
this window (2026-07-20), so GSC hasn't reflected it yet. **Verdict deferred to next week.** What
to look for on 2026-07-29: the blog's impressions shifting onto method queries (Personality/Soul,
Mary Greer) and off the bare head term, while the hub holds it.

### Watch

- **Mobile pos 20.8 vs desktop 74.2** held a second week, now on 55 mobile impressions (was 33).
  Still most likely page/query mix — the well-ranking birthday/month/personal-year pages skew
  mobile, the generic `/tarot/*` pages skew desktop — not a device advantage per se. But it has
  held twice now, so it's a real skew worth naming, even if the cause is mix.
- **blog-09 (`/blog/life-path-number-tarot`)** shipped this week but isn't in GSC yet (brand new,
  not crawled). Nothing to read; just noting it's live so next week's new-page appearance is
  expected, not a surprise.

### Baseline to beat next week

Impressions 155 · clicks 1 · CTR 0.65% · avg position ~44 · 45 pages · 61 queries.
Next milestones: second click, first click on a *different* page, and the birth-card split verdict.

---

## 2026-07-20 (window: Jul 4–18, 15 days)

| | |
|---|---|
| Impressions | 111 |
| Clicks | 0 |
| Avg position | ~45 |
| Indexed pages appearing | 39 |
| Queries appearing | 55 |

### Read

Zero clicks is not a quality signal at this stage. Average position is 45+, and essentially
nothing below page 3 receives clicks regardless of how good the page is. The signal worth
reading this week is **which pages Google chose to rank, and where**.

Rankings are sharply bimodal, and the split maps exactly onto page type:

| Ranking well (pos 3–27) | Ranking nowhere (pos 73–95) |
|---|---|
| `/today/2026-02-26` — 2 | `/tarot/page-of-cups` — 73 |
| `/birthday/february-25` — 3 | `/tarot-birth-card` — 80 |
| `/bearing` — 4 | `/tarot/ten-of-swords` — 82 |
| `/birthday/january-26` — 8.5 | `/blog/tarot-birth-card` — 87 |
| `/personal-year-card/justice` — 10.5 | `/tarot` — 89 |
| `/month/2026-08` — 14 | `/tarot/six-of-wands` — 93 |
| `/birthday` — 27.7 | `/tarot/three-of-swords` — 95 |

Everything proprietary ranks. Everything generic doesn't. The `/tarot/*` card pages are
competing with Biddy Tarot and Labyrinthos on terms like "page of cups reversed" — a
multi-year fight. `/birthday/*` and `/personal-year-card/*` rank top-10 immediately because
nobody else has those pages. This validates the 2026-07-13 internal-linking overhaul: the
rescued orphan pages are the ones producing the good positions.

Top queries are all birth-card cluster ("tarot birth card" 4 impr, "birth tarot card" 3,
"birth cards" 2, "my tarot card" 2) plus incidental card-name traffic.

### Checked and cleared

- **Apex/www split.** `https://tarotalmanac.com/tarot/six-of-wands` appears as a separate row
  from the www pages. Verified: apex returns a clean 308 to www and the canonical tag points to
  www. Legacy GSC attribution, not a live leak.
- **`/me` indexed.** Shows 1 impression at pos 20. Verified `robots: { index: false }` is set in
  `app/me/page.tsx`. Normal deindex lag.
- **Mobile pos 18.5 vs desktop 75.7.** Almost certainly query mix on a 33-impression sample,
  not a mobile advantage. Do not act on this until it holds at volume.

### Action taken

- **Fixed birth-card cannibalization.** `/tarot-birth-card` (16 impr, pos 80) and
  `/blog/tarot-birth-card` (11 impr, pos 87) were both indexed and both opening their titles on
  the head term "tarot birth card", splitting signal on the site's #1 query. The page bodies are
  genuinely different — the blog is a 1,259-word authored method comparison, not a thin
  duplicate — so no redirect. Retitled the blog's `seoTitle`/`metaDescription` in `lib/blog.ts`
  to own the method-comparison intent (Personality/Soul, Mary Greer, "why is my card
  different"); the hub keeps the head term and the calculator intent.

### Open / next

- **Watch the split.** By 2026-07-27, `/tarot-birth-card` should hold or improve on "tarot birth
  card" while `/blog/tarot-birth-card` starts appearing on method queries instead. If both are
  still stuck in the 80s on the same query, the fix wasn't enough and the blog needs to lose the
  term from its H1 too.
- **Blog H1 still collides.** The post's visible title is "What Is Your Tarot Birth Card?", which
  is still the head term. Left alone — titles are voice, Tali's call. Worth changing if the
  metadata fix alone doesn't separate them.
- **Stop optimizing `/tarot/*` for generic card queries.** Their job is internal-link equity and
  converting visitors who arrive via the calculator, not ranking for "8 of cups."
- **Push the pages already at pos 3–12.** `/birthday/*` especially — several dates already top-10
  and it's the stated highest-ROI target. These are one nudge from page-1 clicks, which is where
  the first real click data will come from.

### Baseline to beat next week

Impressions 111 · clicks 0 · avg position ~45 · 39 pages · 55 queries.
First click is the milestone to watch for.
