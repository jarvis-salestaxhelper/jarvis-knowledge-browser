# Full Evidence-Based Marketing Plan
## Sales Tax Helper (STH) + Sales Tax Legal (STL)
**Date:** June 15, 2026  
**Prepared by:** Jarvis  
**Status:** Working Document — Execute Against This  
**North Star STH:** Dominate the VDA space. Beat Avalara/TaxJar/Numeral on expert-led judgment work. Own nexus + compliance for businesses that can't afford set-it-and-forget-it.  
**North Star STL:** "Morgan & Morgan of sales tax" — national audit defense brand, high-volume intake.  

> **FLORIDA EXCLUSION — NON-NEGOTIABLE:** No Florida content, personas, geo-targeting, campaigns, or mentions anywhere. This rule applies to every section of this plan.

---

## TABLE OF CONTENTS

1. [Data Access Inventory](#1-data-access-inventory)
2. [GA4 Findings](#2-ga4-findings)
3. [Keyword & Competitive Analysis](#3-keyword--competitive-analysis)
4. [ICP / Persona Profiles](#4-icp--persona-profiles)
5. [SWOT Analysis](#5-swot-analysis)
6. [Geographic Strategy Recommendation](#6-geographic-strategy-recommendation)
7. [CRO Recommendations](#7-cro-recommendations)
8. [30-Day Content Plan](#8-30-day-content-plan)
9. [Distribution & Amplification](#9-distribution--amplification)
10. [KPIs & Measurement](#10-kpis--measurement)
11. [What's Missing / Next Data Requests](#11-whats-missing--next-data-requests)

---

## 1. DATA ACCESS INVENTORY

### What Was Successfully Pulled

| Source | File | Status | What It Contains |
|--------|------|--------|-----------------|
| **GA4 — STH** | `content/ga4_raw_data.json` | ✅ FULL | 90-day traffic: channels, top 20 pages, top 15 states, device split, monthly trend, conversion data |
| **GA4 — STL** | `content/ga4_raw_data.json` | ✅ FULL | Same structure — 96 sessions total, two months of data |
| **DataForSEO Keyword Research** | `content/dataforseo-keyword-research-2026-06-14.json` + `content/keyword-research-summary-2026-06-14.md` | ✅ FULL | keyword_ideas + keyword_suggestions for 14 blog topics; volume, CPC, competition data |
| **SEMrush Competitive Data** | `content/semrush_raw.json` | ✅ FULL | STH domain rank, top 20 organic keywords + positions; STL domain rank; Avalara, TaxJar, FloridaSalesTax, Hodgson Russ data; keyword gap analysis |
| **Existing Content Calendar** | `marketing/content-calendar-integrated-jun-jul-2026.md` | ✅ FULL | 7-week calendar (June 16 – Aug 1), all three channels |
| **STH Marketing Strategy** | `marketing/STH-Marketing-Strategy-Full-2026-06-12.md` | ✅ FULL | Full prior strategy with personas, SWOT, competitor analysis, content plan |
| **STL Marketing Strategy** | `marketing/STL-Marketing-Strategy-2026.md` | ✅ FULL | Full STL strategy with personas, keyword targets, content plan, 24-month vision |
| **STH Knowledge Base** | `memory/sth-complete-knowledge-base.md` | ✅ Available | 80+ pages/posts/services crawled |
| **CRM/Clio Matter Data** | Task brief / KPI data | ✅ PARTIAL | April 2026 matter types, retainer amounts, key states; Dec 2025 / Jan 2026 revenue snapshot; AR summary |

### What's Missing — Be Honest

| Source | Gap | Impact |
|--------|-----|--------|
| **Clio API — full access** | OAuth pending. No programmatic access to: lead source by matter, conversion rate from organic, win rate by state, time-to-close by channel, case values by intake source | **HIGH** — we cannot calculate organic CAC or organic-to-close conversion rate. The "referral is #1 source" hypothesis cannot be confirmed with data. |
| **Google Search Console** | Not connected to either site | **HIGH** — no impression data, no CTR, no actual ranking positions at scale. SEMrush ranking data is a snapshot; GSC is continuous and definitive. |
| **CallRail / Call Tracking** | Not configured | **HIGH** — cannot attribute phone calls to organic vs. paid vs. direct. Organic session counts exist but we don't know how many resulted in a call. |
| **GA4 — Conversion Events** | Zero conversions tracked on both sites | **CRITICAL** — confirmed in GA4 data. Every device shows `"conversions": "0"`. No form submissions, phone clicks, or consult bookings are being measured. |
| **Lyfe Campaign Data** | No access to Lyfe's targeting, bid structure, or current performance | **MEDIUM** — can coordinate organic with the launch date (~June 23, IL) but cannot see cost-per-click, quality scores, or conversion data from paid. |
| **Historical Revenue by Channel** | KPI spreadsheet data is a snapshot. No attribution back to channel (organic vs. referral vs. paid). | **MEDIUM** — limits ability to calculate organic ROI. |
| **Google Business Profile** | Status unknown for both brands | **MEDIUM** — local search visibility is unconfirmed. |

**Bottom line:** The data we have is solid enough to build a directionally correct plan. GA4 shows us who is coming and where from. SEMrush shows us where we rank and where competitors rank. DataForSEO shows us the keyword economics. CRM data shows us what matters are actually coming in. The missing pieces (GSC, CallRail, Clio API) will tighten the loop and let us calculate true cost-per-case from organic. Until then, we run on directional confidence — and we instrument everything now so the data exists in 60 days.

---

## 2. GA4 FINDINGS

### 2.1 STH — Full Analysis

**Data period:** ~90 days ending June 2026. Source: `content/ga4_raw_data.json`.

#### Channel Performance

| Channel | Sessions | Bounce Rate | Avg Duration | Notes |
|---------|----------|-------------|--------------|-------|
| Organic Search | 16,120 | 42.1% | 2:19 | **The engine.** Low bounce, solid duration — organic visitors are reading. |
| Direct | 6,909 | 79.6% | 1:01 | High bounce + short duration = branded/returning traffic not finding what they need fast enough, OR bots/navigational. |
| Paid Other | 2,360 | 81.2% | 1:29 | Likely display/retargeting. High bounce but OK duration — some are engaging. |
| Paid Search | 2,324 | 94.7% | 0:19 | **Red flag.** 95% bounce rate and 19 seconds is catastrophic. Something is wrong with landing page / ad targeting alignment. |
| Referral | 552 | 50.4% | 3:21 | **Best audience quality on the site.** Lowest bounce rate, highest duration. Referral traffic reads deeply. This is the CPA referral channel signal. |
| Paid Social | 400 | 94.8% | 0:08 | Essentially zero engagement. Eight-second average duration means most left before the page fully loaded. |
| Organic Social | 260 | 73.8% | 0:42 | Moderate bounce, low duration — social visitors are casual. |

**Total sessions (90 days): ~29,057**

**Key insight on Paid Search:** 94.7% bounce and 19-second avg duration on 2,324 paid sessions means the firm paid for ~2,200 wasted clicks. This is a landing page problem, an ad-to-page relevance problem, or both. Before any paid budget increases, this must be diagnosed and fixed.

**Key insight on Referral:** 552 referral sessions at 50.4% bounce and 3:21 avg duration is dramatically better quality than every paid channel. These are people who were sent to the site by someone who vouched for it — exactly the CPA referral model. **Every effort to grow the referral channel will compound.** Source: `ga4_raw_data.json`.

#### Top 20 Pages — What They Tell Us

| Page | Sessions | Avg Duration | What This Means |
|------|----------|-------------|-----------------|
| `/` (Homepage) | 7,733 | 1:06 | 7,733 visits to the homepage but only 66 seconds — they're looking for something specific and not immediately finding it. CTA clarity issue. |
| `/our-locations/california/california-sales-tax-rates/` | 1,177 | 1:07 | Rate-lookup traffic. CA is the #1 rate page. These people want a number, not a consultation. Low conversion intent. |
| `/our-locations/ohio/ohio-sales-tax-rates/` | 1,146 | 1:29 | Same — rate lookup, Ohio. Ohio is STH's home state but this is informational traffic. |
| `/our-locations/georgia/georgia-sales-tax-rates/` | 1,077 | 1:23 | Rate lookup, GA. #2 state for rates traffic. |
| `/explore-our-tiers/` | 934 | 1:09 | **This is money-page traffic.** 934 people looked at the service tiers. Short duration = not enough information to convert OR pricing friction. This page needs improvement. |
| `/our-locations/washington/washington-sales-tax-rates/` | 859 | 1:37 | Rate lookup, WA. |
| `/resources/state-sales-tax-guides/pennsylvania/` | 649 | 2:01 | PA state guide — longer duration = more substantive engagement. Guide format > rate table. |
| `/our-locations/louisiana/louisiana-sales-tax-rates/` | 553 | 1:48 | Rate lookup, LA. |
| `/our-locations/texas/texas-sales-tax-rates/` | 451 | 1:32 | Rate lookup, TX. |
| `/our-locations/alabama/alabama-sales-tax-rates/` | 439 | 1:48 | Rate lookup, AL. |
| `/our-locations/north-carolina/north-carolina-sales-tax-rates/` | 396 | 1:08 | Rate lookup, NC. |
| `/about-us/comparison-chart-competitor-search/` | 367 | 0:42 | Competitor comparison page. 42 seconds — people landed here and left fast. This page isn't working. |
| `/partner-program/` | 280 | 0:20 | **20 seconds average is brutal.** Partner program page is not resonating. Either wrong audience finding it or the page isn't communicating value. |
| `/contact-us/` | 263 | 1:09 | Contact page views — but remember: 0 conversions tracked. People are visiting this page and either calling (not tracked) or leaving. |
| `/resources/blog/2024/march/how-north-carolina-sales-use-tax-works-for-real-/` | 244 | 3:22 | **Best blog engagement on the list.** 3:22 average duration = genuine reading. This NC blog is working. The pattern: state-specific + "for real" practical content = engagement. |
| `/new-york/sales-tax-rates/` | 243 | 1:17 | NY rate lookup. |
| `/resources/state-sales-tax-guides/texas/` | 236 | 2:45 | TX state guide — similar to PA, guide format keeps people longer. |
| `/resources/blog/2025/march/is-your-out-of-state-sales-and-use-tax-resale-ce/` | 230 | 2:55 | Resale certificate blog — 2:55 duration = strong engagement. Practical compliance content works. |
| `/our-locations/nevada/nevada-sales-tax-rates/` | 194 | 1:19 | Rate lookup, NV. |
| `/our-locations/pennsylvania/pennsylvania-sales-tax-rates/` | 194 | 1:32 | Rate lookup, PA. |

**Pattern: The rate-lookup pages (1,177 CA, 1,146 OH, 1,077 GA, 859 WA, etc.) are generating a lot of sessions but these are TOFU informational visitors looking up a number.** They are not buying intent. The real opportunity is converting these visitors — they found STH via a rate search; STH should be capturing them with a compliance CTA on those pages.

**The highest-engagement content is:** Practical, state-specific, "how it actually works" guides. The NC blog (3:22), TX guide (2:45), resale certificate post (2:55), PA guide (2:01) all perform well. Write more of this.

**The broken pages are:** /partner-program/ (20 seconds), competitor comparison (42 seconds), paid search landing pages (19 seconds). These need CRO attention before any paid budget scales.

Source: `ga4_raw_data.json`.

#### Geographic Distribution

| State | Sessions | Users | Notes |
|-------|----------|-------|-------|
| New York | 4,211 | 3,486 | **#1 by far.** Consistent with STH's deep NY content library (20+ posts). NY is the organic moat. |
| California | 2,492 | 2,195 | #2. CA is also the #1 lead source from call transcripts (~35% of calls). Organic + intent align. |
| Virginia | 2,184 | 2,112 | #3. Surprising — no obvious content focus on VA. Could be rate-lookup traffic or proximity to DC-area businesses. |
| Texas | 2,022 | 1,764 | #4. Strong TX content base (6 posts). |
| Ohio | 1,735 | 1,588 | #5. Home state. |
| Georgia | 1,295 | 1,127 | #6. Strong state page traffic (GA rate page = #3 most-visited). |
| Washington | 1,192 | 1,024 | #7. WA rate page is #6 most-visited. |
| Florida | 1,050 | 809 | **Excluded from targeting per standing rule.** Traffic exists but no content or campaigns target this. |
| Pennsylvania | 855 | 748 | #9. PA guide + rate page both in top 20. |
| Illinois | 809 | 702 | #10. Significant ahead of paid campaign launch (June 23). Organic IL traffic already exists — amplify it. |
| North Carolina | 766 | 617 | #11. NC blog is the best-performing content by duration. |
| New Jersey | 562 | 511 | #12. NJ has zero dedicated compliance content — this traffic is coming despite the gap. |
| Alabama | 494 | 414 | #13. |
| Louisiana | 471 | 380 | #14. |

Source: `ga4_raw_data.json`.

#### Monthly Trend

| Month | Sessions | Users | Change |
|-------|----------|-------|--------|
| Dec 2025 | 4,476 | 3,961 | Baseline |
| Jan 2026 | 10,501 | 9,238 | +135% — strong jump at new year |
| Feb 2026 | 11,548 | 10,236 | +10% — growth continues |
| Mar 2026 | 12,521 | 10,893 | **Peak** — +8%, highest month in the period |
| Apr 2026 | 9,230 | 7,976 | -26% — notable drop |
| May 2026 | 9,217 | 7,962 | Flat vs. April |
| Jun 2026 | 4,830 | 4,277 | Partial month — tracking to roughly same as May when complete |

**Trend interpretation:** STH grew strongly Jan–Mar 2026 and then lost ~26% of traffic in April. This could be seasonal (tax season passes), algorithmic (Google update), or content stagnation (publishing slowed). The plateau since April at ~9,200 sessions/month needs to be reversed with new BOFU/MOFU content.

Source: `ga4_raw_data.json`.

#### Device Split

| Device | Sessions | Conversions |
|--------|----------|-------------|
| Desktop | 18,270 | 0 |
| Mobile | 10,925 | 0 |
| Tablet | 414 | 0 |

**Mobile is 37% of sessions.** For panic searches — a business owner gets an audit notice, Googles it immediately from their phone — mobile optimization is critical. The CTA, phone number, and booking widget must all work flawlessly at 375px.

#### The Critical Problem: Zero Conversions

Every single device shows `"conversions": "0"`. This means one of two things:
1. GA4 conversion events are not configured (most likely)
2. Nobody is converting (impossible given call transcript data showing 100+ calls)

The answer is #1. The firm is getting calls — the call transcripts prove it. But GA4 has no event tracking for form submissions, phone click-to-calls, or consultation bookings. This is the single most important fix before any paid budget scales.

**You cannot optimize what you cannot measure. Fix tracking first.**

---

### 2.2 STL — Full Analysis

**Data period:** May–June 2026 only. Source: `content/ga4_raw_data.json`.

#### Channel Performance

| Channel | Sessions | Bounce Rate | Avg Duration |
|---------|----------|-------------|--------------|
| Direct | 96 | 55.2% | 1:33 |

That's it. One channel, 96 sessions total across two months. STL has essentially zero organic traffic. All 96 sessions are "Direct" — meaning people who typed the URL directly, came from a bookmark, or arrived from a non-attributed source. This is almost entirely internal team, vendors, and existing contacts checking the site.

**What this tells us about STL visitors:**
- They already know the brand exists
- The 55.2% bounce rate and 1:33 avg duration suggests the people who are landing here are at least somewhat engaged
- The /attorneys page (127-second avg duration) and /learn page (209 seconds) are actually being read
- The /contact page has 9 sessions — people are looking for how to reach the firm
- The blog exists (`/learn/blog/illinois-sales-tax-audit-what-you-should-be-worried-about`) but has only 3 sessions in this period

**The geographic data is nearly meaningless at 96 sessions.** FL (28), NY (23), and international locations (Bicol, Masovian Voivodeship, Brandenburg) appear — the international entries are likely bots or VPN traffic. Do not read strategy into 96 sessions of near-random data.

**Monthly trend:**
- May 2026: 51 sessions
- June 2026 (partial): 45 sessions

**STL is a blank slate. Every ranking it earns will be net new. Every piece of content published is from a standing start.**

Source: `ga4_raw_data.json`.

---

## 3. KEYWORD & COMPETITIVE ANALYSIS

### 3.1 STH Current Rankings — Where We Stand

From `content/semrush_raw.json` (pulled June 10, 2026):

**STH domain stats:**
- SEMrush rank: 361,573 globally
- Organic keywords: 16,660
- Estimated organic traffic: 4,266/month (SEMrush estimate; GA4 shows higher — likely SEMrush undercount)
- Paid keywords: 10

**What STH actually ranks for (top keywords by traffic):**

| Keyword | Position | Volume/mo | CPC | What This Means |
|---------|----------|-----------|-----|-----------------|
| georgia county sales tax | 2 | 1,000 | $2.49 | Strong rate-lookup ranking |
| alabama sales tax | 9 | 3,600 | $2.45 | In top 10 for a meaningful term |
| georgia sales tax rates by county | 2 | 480 | $2.39 | Rate-lookup dominance in GA |
| washington sales tax by county | 2 | 720 | $2.45 | WA rate rankings |
| texas county sales tax | 3 | 1,600 | $1.71 | TX rate rankings |
| sales tax helper llc | 1 | 70 | $11.08 | Branded — owns its own name |
| pennsylvania sales tax | 9 | 2,900 | $1.80 | Near top 10 for PA |
| nc county sales tax | 6 | 1,900 | $1.57 | NC rate data |
| state of ohio sales tax | 8 | 1,900 | $1.26 | OH near top 10 |

**The diagnosis:** STH ranks primarily for geographic rate-lookup terms — "county sales tax," "sales tax rates," "[state] sales tax." These generate traffic (GA4 confirms it) but they are TOFU informational queries with low commercial intent. **STH is ranking for the wrong keywords.** The valuable keywords — audit, VDA, nexus, compliance service — are largely absent from the ranking profile.

Source: `content/semrush_raw.json`.

---

### 3.2 STL Current Rankings — Near Zero

From `content/semrush_raw.json`:

**STL domain stats:**
- SEMrush rank: 33,086,767 globally (essentially unranked)
- Organic keywords: **1**
- Estimated organic traffic: **0**

**The one keyword STL ranks for:**

| Keyword | Position | Volume/mo | CPC |
|---------|----------|-----------|-----|
| sales tax lawyer | 86 | 260 | $29.38 |

Position 86. Page 9 of Google. Zero traffic from it. But $29.38 CPC on 260 searches/month means the people searching "sales tax lawyer" are highly commercial — they're ready to pay someone. **STL needs to crack the top 10 for this keyword alone and it generates real leads.**

Source: `content/semrush_raw.json`.

---

### 3.3 Competitive Keyword Gap — STH vs. Avalara

From `content/semrush_raw.json`. Avalara: DR ~2,797 rank globally, 378,682 organic keywords, 891,113 estimated monthly organic traffic.

**Where Avalara outranks STH and STH should compete:**

| Keyword | Avalara Position | STH Position | Volume/mo | CPC | Gap Priority |
|---------|-----------------|-------------|-----------|-----|-------------|
| sales tax compliance | ~ranked | Not ranked | 2,900 | $7.55 | HIGH |
| sales and use tax | ~ranked | Not ranked | 3,600 | $7.55 | HIGH |
| sales tax nexus | ~ranked | Not ranked | 1,000 | $5.76 | HIGH |
| sales tax registration | ~ranked | Not ranked | 5,400 | $3.10 | HIGH |
| sales tax filing service | ~ranked | Not ranked | 720 | $14.56 | HIGH |
| sales tax nexus by state | ~ranked | Not ranked | 480 | $12.25 | HIGH |
| economic nexus | ~ranked | Not ranked | 880 | $2.99 | MEDIUM |
| california sales tax | 7 | Not ranked | 27,100 | $2.19 | HIGH (long-term) |
| nj sales tax | 4 | Not ranked | 22,200 | $2.13 | HIGH |

**What Avalara does NOT rank for that STH should own:**
- "sales tax VDA" / "voluntary disclosure agreement sales tax" — Avalara is software, they don't do VDA
- "sales tax audit defense" — Avalara doesn't defend audits
- "sales tax audit attorney/lawyer" — not their business
- "sales tax penalty abatement" — not their service
- State-specific audit process guides

**This is the moat.** Don't fight Avalara on calculators and rate tables. Fight them on the human-judgment services they cannot provide. Source: `content/semrush_raw.json`.

---

### 3.4 STH vs. TaxJar

TaxJar: rank 36,837 globally, 43,281 organic keywords, 56,925 est. monthly traffic. Stripe-owned.

**High-value terms TaxJar ranks for that STH should target:**

| Keyword | TaxJar Position | STH Position | Volume/mo | CPC | Notes |
|---------|----------------|-------------|-----------|-----|-------|
| sales tax audit defense | ~ranked | Not ranked | 110 | $18.35 | HIGH — direct service term |
| sales tax nexus by state | ~ranked | Not ranked | 480 | $12.25 | HIGH |
| seller's permit | ~ranked | Not ranked | 5,400 | $3.10 | HIGH — compliance service entry point |
| state tax audit | ~ranked | Not ranked | 260 | $8.59 | HIGH |
| sales and use tax | ~ranked | Not ranked | 3,600 | $7.55 | HIGH |

Source: `content/semrush_raw.json`.

---

### 3.5 Keyword Opportunity Table — STH Top Targets

Based on DataForSEO (`content/keyword-research-summary-2026-06-14.md`) + SEMrush (`content/semrush_raw.json`):

| Keyword | Volume/mo | CPC | Competition | Funnel Stage | Current STH Rank | Priority |
|---------|-----------|-----|-------------|-------------|-----------------|----------|
| sales tax nexus | 1,000 | $5.76 | 0.55 | MOFU | Not ranked | P1 |
| sales tax and nexus | 880 | $30.03 | Med | BOFU | Not ranked | P1 |
| nexus for sales tax | 880 | $30.03 | Med | BOFU | Not ranked | P1 |
| sales tax nexus by state | 480 | $12.25 | 0.56 | MOFU | Not ranked | P1 |
| voluntary disclosure agreement sales tax | 90 | $21.86 | Low | BOFU | Not ranked | P1 |
| sales tax audit | 210 | $21.68 | Low | BOFU | Not ranked | P1 |
| sales tax audit attorney | 90 | $12.25 | Med | BOFU | Not ranked | P1 |
| sales tax audit lawyer | 90 | $17.72 | High | BOFU | Not ranked | P1 |
| sales tax audit defense | 110 | $18.35 | 0.68 | BOFU | Not ranked | P1 |
| sales tax filing service | 720 | $14.56 | Low | MOFU | Not ranked | P2 |
| sales tax registration | 5,400 | $3.10 | 0.36 | MOFU | Not ranked | P2 |
| seller's permit | 5,400 | $3.10 | 0.36 | MOFU | Not ranked | P2 |
| california sales tax audit | 20 | $25.31 | Med | BOFU | Not ranked | P1 |
| texas sales tax audit | 40 | $96.75 | Low | BOFU | Not ranked | P1 |
| illinois sales tax | 12,100 | $3.29 | Low | TOFU-MOFU | Not ranked | P2 |
| sales and use tax | 3,600 | $7.55 | 0.14 | MOFU | Not ranked | P2 |

**The $30 CPC nexus cluster is the crown jewel.** "Sales tax and nexus" and "nexus for sales tax" both carry $30 CPCs — that's what competitors are paying per click for this traffic. When STH ranks organically for these terms, each click is worth $30 in equivalent paid value.

Source: DataForSEO `keyword-research-summary-2026-06-14.md`; SEMrush `semrush_raw.json`.

---

### 3.6 Keyword Opportunity Table — STL Top Targets

| Keyword | Volume/mo | CPC | Competition | Funnel Stage | Current STL Rank | Priority |
|---------|-----------|-----|-------------|-------------|-----------------|----------|
| sales tax lawyer | 260 | $29.38 | 0.51 | BOFU | 86 | P1 — move from 86 to top 10 |
| tax debt lawyer | 1,300 | $31.26 | 0.26 | BOFU | Not ranked | P1 |
| sales tax audit defense | 110 | $18.35 | 0.68 | BOFU | Not ranked | P1 |
| new york tax attorney | 1,900 | $16.66 | 0.32 | BOFU | Not ranked | P1 |
| tax attorney near me | 14,800 | $13.76 | 0.61 | BOFU | Not ranked | Long-term |
| florida sales tax attorney | 90 | $50.49 | 0.62 | BOFU | Not ranked | **EXCLUDED — FL rule** |
| criminal sales tax attorney | ~<100 | Near $0 | Near zero | BOFU | Not ranked | P1 — own this category |
| illinois sales tax attorney | Low-Med | ~$0 | Very low | BOFU | Not ranked | P1 |
| connecticut sales tax attorney | Low | Low | Very low | BOFU | Not ranked | P1 — quick win |
| new jersey sales tax attorney | Low-Med | Low | Low | BOFU | Not ranked | P1 |
| california sales tax attorney | Med | $11.91 | Low | BOFU | Not ranked | P2 |
| sales tax voluntary disclosure attorney | Low | ~$0 | Very low | BOFU | Not ranked | P1 |
| sales tax audit defense attorney | Low | Low | Low | BOFU | Not ranked | P1 |
| georgia sales tax attorney | Low | Low | Low | BOFU | Not ranked | P2 |

Source: STL strategy doc + SEMrush `semrush_raw.json` + DataForSEO `keyword-research-summary-2026-06-14.md`.

---

### 3.7 The VDA Content Opportunity — Why This Is the Moat

From DataForSEO: "voluntary disclosure agreement sales tax" = $21.86 CPC, 90 searches/month.  
From SEMrush: Neither Avalara nor TaxJar ranks for this term.  
From call transcripts: VDA callers self-select as high-motivation (LouAnn Hall: "I haven't slept since") and convert at high rates.

**Why VDA is the moat:**
1. Software cannot do VDA — Avalara and TaxJar file returns; they don't negotiate VDA agreements with states. This category is permanently off-limits to them.
2. The $21.86 CPC means competitors are paying for this traffic in paid search. STH should own it organically.
3. VDA callers are pre-audit. They found the problem themselves and want to fix it proactively. These are the cleanest leads in the practice — no emergency triage, no frantic panic, just a business owner who wants to do the right thing and needs a guide.
4. VDA content compounds: state-specific VDA guides (NY, IL, CA, TX, AZ) all feed the hub. Each state guide ranks independently. One hub piece + 10 state spokes = a content cluster that is very hard to displace.
5. No current dominant owner of "sales tax VDA" content at scale. First comprehensive resource wins for 3-5 years.

Source: `keyword-research-summary-2026-06-14.md`; `STH-Marketing-Strategy-Full-2026-06-12.md`.

---

### 3.8 Geographic Keyword Opportunity

| State Keyword Category | Example Term | Volume/mo | CPC | STH Opportunity | STL Opportunity |
|-----------------------|--------------|-----------|-----|----------------|----------------|
| Illinois compliance | illinois sales tax | 12,100 | $3.29 | P2 (blog + guide) | N/A |
| Illinois audit | illinois sales tax audit | ~<100 | Low | P1 (blog before paid launch) | P1 (Essick page) |
| NY attorney | sales tax attorney new york | ~Med | $36.59 | N/A | P1 |
| CA audit | california sales tax audit | 20 | $25.31 | P1 | P1 (Kahn page) |
| TX audit | texas sales tax audit | 40 | $96.75 | P1 | P2 |
| Nexus (national) | sales tax nexus | 880–1,000 | $5.76–$30.03 | P1 | Secondary |
| Restaurant (NY/VA) | restaurant sales tax nyc | 320 | Low | P2 | N/A |

Source: DataForSEO `keyword-research-summary-2026-06-14.md`; SEMrush `semrush_raw.json`.

---

## 4. ICP / PERSONA PROFILES

*Derived from actual matter data (task brief) and GA4 traffic patterns. Not assumptions.*

### 4.1 STL ICP — Based on April 2026 Matter Data

From the task brief, April 2026 new matters included:
- $3k NY audit (Alex Tsatskin)
- $6.5k IL audit (Shanan Essick)  
- $4.5k AZ VDA (Allison Mims)
- $4k KY VDA (Allison Mims)
- $66k multi-state VDA — Saratoga Holdings (multi-state)
- $4k NY collections (Alex Tsatskin)
- $3k consulting

**What the data says:**
- **Matter range:** $3k–$66k. Most common range: $3k–$7k. The outlier (Saratoga Holdings at $66k) represents a multi-state enterprise deal that is likely 10x the work but 10x the value.
- **Matter types in April:** Audit defense (2), VDA (3 + Saratoga), collections (1), consulting (1). VDA is the plurality.
- **States:** NY (2 matters), IL (1), AZ (1), KY (1), multi-state (1). Key insight: while GA4 shows VA as #3 in organic traffic, no April matters came from VA. Geographic traffic ≠ geographic revenue.
- **Lead source for April matters:** The CRM data doesn't break this out, but given GA4 shows near-zero organic traffic for STL, these matters almost certainly came from referral (Jerry's network, CPA referrals), direct outreach, or STH cross-referral.
- **Full-year revenue snapshot:** Dec 2025 ~$118k, Jan 2026 ~$64k (January dip is normal — Q4 bookings close before year-end). ~$70k+ in outstanding AR across ~18 matters.

**STL Persona — "The Panicked Audit Notice Recipient"**

Who they are: Small-to-mid business owner. Revenue $250k–$5M. Restaurant, auto dealer, security services, contractor, retailer. Just received a notice from the state revenue department. Never dealt with this before. Scared. First instinct: Google the problem.

How they found you (inferred, not confirmed): NOT organic search (zero organic traffic). Almost certainly referral from a CPA, word of mouth, or STH cross-referral. Once organic content is built, this shifts.

What they want: Someone to take the wheel immediately. Reassurance that the number on the letter is not the final number. A clear next step. Proof you've done this before.

Retainer expectation: $3k–$7k for single-state audit. $10k–$66k+ for multi-state, complex, or large assessment matters.

The trigger: The certified mail envelope. The state notice. The CPA saying "this is beyond my expertise."

---

**STL Persona — "The Proactive Exposure Discoverer"**

Who they are: CFO, controller, or owner of a growing business ($1M–$25M revenue). Multi-state operations or rapid e-commerce growth. Found out they have nexus in states where they haven't filed. Not under audit yet. Knows they're exposed. Wants to clean this up before the state finds them.

How they found you: VDA content, nexus content, referral from CPA, or STH cross-referral for legal guidance on the VDA process.

What they want: A clear process (nexus analysis → VDA filing → resolution). Confirmation that this approach is better than waiting. Confidence that the exposure number is manageable.

Retainer expectation: $4.5k–$66k+ depending on number of states and exposure. Saratoga Holdings ($66k multi-state VDA) is the archetype at the high end.

---

### 4.2 STH ICP — Inferred from GA4 and Compliance Service Types

From GA4: Top content = rate-lookup pages (CA, OH, GA, WA) + state guides (PA, TX) + compliance blogs (NC, resale certificate). Top states: NY (4,211 sessions), CA (2,492), VA (2,184), TX (2,022), OH (1,735).

**STH Persona — "The Rate-Lookup Visitor" (TOFU — High Volume, Low Convert Now)**

Who they are: Business owner, accountant, or employee who needs to know the sales tax rate for a transaction. Found STH via a state rate search. Not in crisis mode. Information need, not service need.

Volume: This is the majority of STH's traffic. Rate pages are the top 5–6 content slots.

Conversion path: These visitors won't book a consult from a rate page. But they can be captured with a soft CTA: "Need to know if you're collecting the right rate? Get a free compliance checkup."

Strategy: Don't ignore them — convert them into newsletter subscribers or soft leads. Rate pages should have a secondary CTA for the Equalizer Brief email list.

---

**STH Persona — "The Compliance-Gap Discoverer" (MOFU — High Value)**

Who they are: Business owner or CFO who just discovered they have sales tax exposure in states where they haven't registered. Triggered by: CPA mention, nexus questionnaire from state, another business getting audited, economic nexus threshold research.

Real example from call transcripts: LouAnn Hall (OH, lawn care) — "I haven't slept since." Found obligation while researching other taxes. Ryan Cook (UT, Tannus America) — hit CA $500k benchmark, "seeking to clean up Nexus." Source: `STH-Marketing-Strategy-Full-2026-06-12.md` (call transcript intelligence section).

What they need: Nexus analysis → VDA guidance → ongoing compliance enrollment. STH is the full-service solution.

Search behavior: "sales tax nexus study," "voluntary disclosure sales tax," "do I owe sales tax in [state]," "economic nexus threshold [state]"

Retainer expectation: VDA fees ($4k–$66k per the April matter data) + ongoing compliance subscription.

---

**STH Persona — "The Accumulated Delinquent" (BOFU — Moderate Volume, High Urgency)**

Who they are: Business owner with 2–5 years of unfiled or under-reported sales tax. CPA didn't handle it. Penalties and interest are piling up. A notice or letter finally forced action.

Real example: Neel Maher (NY, Beer Time Store) — accountant did nothing for years, $47k tax became $114k with penalties. Sameh Beshay (PA) — business closed 2015, still personally liable. Source: `STH-Marketing-Strategy-Full-2026-06-12.md`.

Search behavior: "sales tax help," "owe back sales tax," "sales tax payment plan," "sales tax penalty abatement"

What they need: Immediate reassurance + a path forward (payment plans, penalty abatement, VDA if not yet discovered by state).

---

## 5. SWOT ANALYSIS

### 5.1 STH SWOT

#### Strengths
| Strength | Why It Matters |
|---------|----------------|
| Former auditor positioning | "I know how they build the case because I built them." No software competitor can say this. |
| 16,660 organic keywords already indexed | Real SEO foundation. Not starting from zero. Growth is achievable from here. |
| VDA as a differentiated service category | Software doesn't do VDA. This is a permanent moat if STH owns the content. |
| Strong NY content depth (20+ posts) | NY is #1 traffic state (4,211 sessions). The depth is paying off organically. |
| Referral channel is the best-quality traffic | 552 sessions at 3:21 avg duration, 50% bounce rate — this audience converts. The referral engine just needs to be systematized. |
| Rate-page traffic base | 5,000+ sessions/month on rate pages = existing audience to convert upward. |

#### Weaknesses
| Weakness | Specifics |
|---------|-----------|
| Zero conversions tracked in GA4 | 29,057 sessions in 90 days, zero conversions measured. Optimization is impossible without this. |
| Ranking profile is rate lookups, not services | STH ranks for "[state] county sales tax" not "sales tax audit attorney" or "sales tax VDA." Misaligned with revenue. |
| Paid Search performance is catastrophic | 94.7% bounce rate on paid clicks is money burning. $946/month adwords spend at 19-second avg duration = near-total waste. |
| April traffic drop and plateau | Traffic peaked in March 2026 (12,521 sessions) and dropped 26% to ~9,200 and has not recovered. |
| No VDA anchor content | The signature service has no hub piece. Multiple state-specific posts exist but no definitive guide to link them. |
| NJ/CT content = zero | Despite NJ having 562 organic sessions (without dedicated content), no NJ compliance posts exist. |

#### Opportunities
| Opportunity | Source |
|------------|--------|
| Illinois paid launch (June 23) — organic content can double-cover the SERP | GA4 shows 809 IL sessions already; Lyfe paid adds more |
| $30 CPC nexus keyword cluster is unowned | DataForSEO shows nobody dominates "sales tax and nexus" organically at this level |
| VDA category is a true blue ocean at national scale | SEMrush confirms neither Avalara nor TaxJar ranks for VDA terms |
| Rate-page visitors can be converted to compliance leads | 5,000+ TOFU sessions/month can be funneled into newsletter + consultation CTAs |
| CPA referral systematization | Jacob Dean (MH Financial CPA) is a live working example — there are thousands like him |

#### Threats
| Threat | Mitigation |
|--------|-----------|
| Avalara's content scale (891k organic traffic, 378k keywords) at TOFU | Don't compete at TOFU. Own MOFU/BOFU where Avalara doesn't play. |
| Google AI Overviews eating TOFU clicks | BOFU/transactional pages with clear CTAs are largely AI-Overview-resistant |
| April traffic plateau becoming a decline | Accelerate content publishing; target BOFU not just informational terms |
| Paid Search is currently burning money (94.7% bounce) | Fix landing pages and conversion tracking before scaling paid |

---

### 5.2 STL SWOT

#### Strengths
| Strength | Why It Matters |
|---------|----------------|
| Only national exclusive SALT defense firm | No competitor can make this claim. This is the entire brand in one sentence. |
| CPA+JD combinations across key attorneys | CPAs trust other CPAs. Jerry's CPA credential opens the referral channel doors that pure JD firms can't access. |
| Ex-Kirkland & Ellis (Essick), ex-Deloitte/PwC, former state auditors | Enterprise-level pedigree. Signals to CFOs and large businesses that STL can handle complex, high-stakes matters. |
| April matter data shows the model works | Real matters coming in ($3k–$66k), real states, real cases. The intake channel works; organic will add to it. |
| Criminal SALT capability | Zero other firms have built content around criminal sales tax defense nationally. This category is STL's to own. |
| "Great Equalizer" brand narrative | Emotionally resonant. Gives a business owner who feels powerless a reason to believe. |

#### Weaknesses
| Weakness | Specifics |
|---------|-----------|
| 1 organic keyword at position 86 | Near-zero organic footprint. Starting from scratch with no compound interest from past content. |
| Zero conversion tracking | Same problem as STH — GA4 shows 0 conversions on 96 sessions. |
| No content engine operating | Every piece must be built from zero. The content calendar exists but publication has barely started. |
| IL blog post (3 sessions) confirms slow start | The IL audit blog exists but has 3 sessions. No internal linking, no promotion, not indexed well. |

#### Opportunities
| Opportunity | Source |
|------------|--------|
| "sales tax lawyer" at position 86 | $29.38 CPC, 260 searches/month. Move this one keyword to top 10 = meaningful leads. | 
| Criminal SALT content is 100% unowned | SEMrush shows zero strong competitors. First mover wins for years. |
| Connecticut + NJ attorney pages = quick wins | Low competition, Maroules has coverage, publish and rank within 60-90 days |
| Illinois paid campaign (June 23) creates halo | Organic + paid on IL SERP simultaneously = brand frequency × credibility |
| CPA referral page missing everywhere | No major SALT defense firm has a dedicated CPA referral landing page. STL should be first. |
| $50+ CPC keywords in FL (excluded) signal the broader legal market pays high CPCs | FL is excluded, but CA ($25 CPC), NY ($36 CPC), TX ($96 CPC for "texas sales tax audit") confirm the paid CPC market is real and organic equivalents are worth owning |

#### Threats
| Threat | Mitigation |
|--------|-----------|
| Domain authority near zero (rank 33M) | Rankings take 6–12 months regardless of content quality. Manage expectations. Start publishing now. |
| FloridaSalesTax.com (rank 649,953) has domain head start | They are FL-only. Everything national = open field for STL. |
| Hodgson Russ (rank 170,852) has NY SALT authority | Target adjacent terms (IL, CT, NJ) first; compete on NY at 12+ months |
| Generalist firms could wake up to the niche | Speed is the only defense. Publish fast. |

---

## 6. GEOGRAPHIC STRATEGY RECOMMENDATION

**Florida excluded entirely.** No content, no targeting, no mentions.

### Tier 1: Illinois — Execute Now (Before June 23)

**Why Illinois is first:**
- Lyfe paid campaign launches approximately June 23 in Illinois. Organic content published before launch creates a dual-lane SERP presence — paid and organic both showing for IL terms simultaneously. This is not a coincidence opportunity. This is a force multiplier.
- GA4 shows 809 STH sessions already coming from Illinois despite no dedicated IL campaign. The organic interest exists.
- STH already has 5 Illinois posts (NTL guide, amnesty, audit appeal guide, Tax Tribunal, economic nexus). These need internal linking + amplification, not new production from scratch.
- STL attorney Shanan Essick (IL, ex-Kirkland & Ellis) is named for IL. Named attorney = credibility + EEAT signal for Google.
- IDOR is one of the most aggressive enforcement agencies in the country. High fear-based search intent.
- "illinois sales tax attorney" has near-$0 CPC in paid search — meaning organic is available with minimal paid competition to fight through.

**Organic actions (before June 23):**
- STH: Publish IL audit guide (the "IDOR won't tell you" angle) — this is Week 1 of the calendar
- STH: Internal link all 5 existing IL posts into a hub structure
- STL: Publish Shanan Essick IL attorney page if not live
- Both: Ensure IL pages load fast, are mobile-optimized, and have a visible CTA

Source: GA4 data showing 809 IL sessions; content calendar; STL strategy doc; DataForSEO showing IL terms; CRM data showing April IL matter ($6.5k Shanan audit).

---

### Tier 2: New York — Protect the Moat + Expand STL

**Why NY is Tier 2:**
- NY is STH's strongest organic state by far (4,211 sessions — nearly double CA at 2,492). The content moat is real.
- NY is also the #1 source of STL matters in April data (2 of the 7 April matters).
- "Sales tax attorney new york" = $36.59 CPC — the highest commercial-intent legal keyword we have data for in a non-FL non-excluded state.
- STL has two named NY attorneys (Alex Tsatskin, James Maroules). Build the NY attorney page.
- The NY organic moat should be reinforced with internal linking, not expanded with more posts at this stage. The posts exist. Make them work together.

**Actions:**
- STH: Link all 20+ NY posts to a new NY hub page; add VDA CTA to all NY audit posts
- STL: Build NY attorney service page (Tsatskin + Maroules), targeting "sales tax attorney new york"
- Both: Cross-link NY content between STH and STL with clear pathway ("compliance vs. defense" framing)

Source: GA4 top states; April CRM data; SEMrush showing $36.59 CPC for NY attorney term.

---

### Tier 3: California — High Value, Invest in BOFU

**Why CA is Tier 3:**
- CA is #2 for STH organic sessions (2,492) and the #1 lead source from call transcripts (~35% of all calls per STH strategy doc).
- "California sales tax audit" = $25.31 CPC (SEMrush). Low volume (20/month) but maximum commercial intent.
- Jeffrey Kahn is board-certified in CA — that credential differentiates STL from generalist firms.
- CDTFA is active and specific industries (auto dealers, restaurants, vending) have recurring audit patterns confirmed in call transcripts.

**Actions:**
- STH: CA rate page (1,177 sessions) needs a compliance CTA — these visitors are not rate-shopping, they're doing compliance work
- STH: CA CDTFA audit guide (industry-specific: auto dealers, restaurants, vending)
- STL: Jeffrey Kahn CA attorney page with board-certified emphasis
- Both: CA CDTFA audit content (July 2 in existing calendar)

Source: GA4 top states + top pages; call transcripts; DataForSEO; SEMrush.

---

### Tier 4: New Jersey — Quick Organic Win

**Why NJ now:**
- NJ has 562 STH sessions despite zero dedicated NJ compliance content. This traffic is arriving from general sales tax searches. Imagine what NJ-specific content would do.
- "New jersey sales tax attorney" has low competition. James Maroules has NJ coverage.
- NJ has specific compliance traps (real property services taxable, clothing exemption nuances) that make for high-engagement content.
- Quick win: NJ + CT are the easiest new state rankings available to STL given Maroules coverage and near-zero competition.

**Actions:**
- STH: NJ contractor compliance post (real property repair trap)
- STL: NJ attorney page (Maroules)
- STL: CT attorney page (Maroules) — same timeline, quick win

Source: GA4 (562 NJ sessions with no content); SEMrush keyword gap; STL strategy doc.

---

### Tier 5: Georgia, Texas, Ohio — Strengthen What Exists

**Why Tier 5:**
- GA: #6 in STH traffic (1,295 sessions), strong rate page performance. STL has Atlanta auditor contact. GADOR is early Wayfair adopter (2019). Build GA attorney page + industry content.
- TX: #4 in STH sessions (2,022), 6 existing blog posts, "texas sales tax audit" = $96.75 CPC (DataForSEO). Extraordinary CPC signal. No Lyfe campaign planned here — organic owns it.
- OH: STH home state, #5 in sessions (1,735). OH rate page is #2 most visited (1,146 sessions). Use OH as a content testing ground given home-state familiarity.

---

### Organic vs. Paid Coordination

| State | Organic Status | Paid Status | Strategy |
|-------|---------------|-------------|---------|
| Illinois | Tier 1 — publish before June 23 | Lyfe launching ~June 23 | Double-lane: organic content live before paid starts |
| New York | Tier 2 — existing moat, reinforce | No paid planned | Organic only — protect rankings, build STL page |
| California | Tier 3 — build BOFU content | No paid planned | Organic builds credibility; paid can layer in Q3 |
| New Jersey | Tier 4 — quick wins | No paid planned | Pure organic play |
| Texas | Tier 5 — existing content | No paid planned | Strengthen existing posts; $96.75 CPC signal justifies organic investment |

---

## 7. CRO RECOMMENDATIONS

### 7.1 Fix #1 (Do This This Week): Instrument GA4 Conversions

GA4 shows 0 conversions on 29,057 sessions for STH and 96 sessions for STL. This is not a traffic problem. This is a measurement problem.

**The firm is getting calls.** The April CRM data proves it — 7 new matters, several in the $3k–$66k range. These calls are coming from somewhere. Without conversion tracking, you cannot know which pages drive consults, which channels deliver paying clients, or where to invest next.

**What to instrument:**
1. Form submission event: `form_submit` on every contact form on both sites
2. Phone click event: `phone_click` on every `tel:` link (especially on mobile)
3. Calendly/booking widget: pass completion event back to GA4 as `consultation_booked`
4. Thank-you page: if there's a confirmation page after form submission, configure it as a GA4 conversion destination
5. Scroll depth: 75% scroll on key service pages = engagement signal

**This is a 2-hour technical task. It is the single highest-leverage action in this entire plan.**

Source: GA4 data showing `"conversions": "0"` on all devices for both sites.

---

### 7.2 STH Homepage — 7,733 Sessions, 66-Second Avg Duration

7,733 people visited the STH homepage in 90 days. They stayed 66 seconds on average and left. That is the most visited page on the site and the fastest exit after a brief scan.

**The problem:** The homepage is not immediately answering "what do you do and why should I call you?"

**Fixes:**
- H1 must declare the service value in 10 words or fewer: *"Sales Tax Compliance, Audits, and VDA — Done Right"* or similar
- Three-column service preview above the fold: Compliance | Audit Defense | VDA
- Phone number prominent and clickable in the header (not just in the footer)
- Add trust badges above the fold: "15+ Years | 1,000+ Audits | Former State Auditors"
- Primary CTA: "Schedule Free Consultation" — visible without scrolling on both desktop and mobile
- VDA must be a top-level navigation item, not buried — it's the signature differentiator

---

### 7.3 Rate-Lookup Pages — Converting TOFU Traffic

The CA rate page (1,177 sessions), OH rate page (1,146), GA rate page (1,077), and WA rate page (859) are generating substantial traffic from people who need to know a tax rate. They are not necessarily looking for a service.

But some percentage of them should be. A business owner checking CA rates is often doing so because they just realized they need to collect CA tax — which means they may need to register, which means they might have nexus issues.

**Fixes:**
- Add a mid-page contextual CTA after the rate table: *"If you're looking up rates because you just started selling in [State], you may need to register for a sales tax permit. Not sure where to start? Get a free compliance review."*
- On rate pages for states with active enforcement (CA, IL, NY), add a sidebar or banner: *"CDTFA / IDOR / NYSDTF audit? Our attorneys defend businesses like yours."* Link to STL.
- Add the Equalizer Brief email capture at the bottom of rate pages — low commitment, grows the nurture list.

At 5,000+ TOFU sessions per month on rate pages, even a 0.5% email capture rate = 25 new newsletter subscribers per month. At a 2% consult booking rate from the newsletter, that's additional consulting opportunities monthly.

---

### 7.4 STH /explore-our-tiers/ Page — 934 Sessions, 69 Seconds

934 people looked at the pricing/tiers page and left in 69 seconds. This is the money page — the closest thing to a bottom-of-funnel service evaluation page on the site.

**The problem:** 69 seconds is not enough time to understand three service tiers and commit to a call. Either the tiers aren't clear, or the next step isn't obvious.

**Fixes:**
- Each tier needs: name, who it's for (one sentence), what's included (3 bullets max), price or price range, and a single CTA button
- Add a "Which tier is right for you?" link to a 3-question quiz or decision guide — keeps people on-site longer and helps them self-identify
- Add social proof within each tier: "Used by e-commerce sellers with multi-state exposure" or "Chosen by restaurant owners in NY and CA"
- Make the contact CTA persistent — if someone scrolls past all three tiers and hasn't clicked, show a "Still unsure? Let us help you figure out what you need — free 15-min call" floating offer

---

### 7.5 STL Homepage — 31-Second Avg Duration

STL homepage: 81 sessions, 31-second average duration. People are landing and leaving in 30 seconds. The page is not communicating fast enough.

For STL, the homepage job is simple: tell visitors you are the national sales tax defense specialists, show them the attorney credentials, and give them an immediate next step.

**Fixes:**
- H1: "Sales Tax Defense. That's All We Do." — this is the positioning statement, make it the headline
- Second line: "The only national firm exclusively handling sales tax audits, appeals, and litigation."
- Attorney photos and credentials above the fold (not just in the /attorneys section)
- Trust stats: "1,000+ Audits Defended | $50M+ Recovered | 15+ Years | Former State Auditors"
- CTA: "Schedule Your Free Defense Strategy Call" — visible immediately
- Phone number in header, click-to-call on mobile
- State coverage: visual map or list of 10+ states covered — answers "do you work in my state?" before they have to ask

---

### 7.6 The Zero-Conversion Fix: Consultation Booking Widget

The call transcripts show the live transfer failure problem — Smith.ai tells callers that Alex isn't available, calls drop. This is a real problem.

The fix that catches calls that don't convert live: add a **Calendly or equivalent online booking widget** to all key pages.

- Label it: "Schedule Free 30-Min Strategy Call"
- Show real availability: next 3 available slots visible without clicking
- One-tap booking on mobile
- Confirmation email automated: includes what to bring, what to expect
- Place this widget on: every service page, every state page, every BOFU blog post (in the middle and at the end), and STL homepage

**Sticky CTA on mobile:** A bottom bar on mobile with phone number + book button. Visible at all scroll depths. This is the single most important mobile conversion improvement.

Source: GA4 showing 10,925 STH mobile sessions with 0 conversions; call transcripts showing live transfer failures.

---

## 8. 30-DAY CONTENT PLAN

**Day 0 = June 16, 2026** (existing calendar anchor date)  
**BOFU first.** Every week should have at least one BOFU piece that explicitly CTA's to a consult booking.

**Legend:**
- 🔴 BOFU — conversion CTA required
- 🟡 MOFU — lead capture / newsletter CTA
- 🔵 TOFU — awareness / SEO foundation
- ⚡ IL priority (aligned with June 23 paid launch)

---

| Day | Date | Site | Working Title | Target Keyword | Search Intent | Stage | Format | Primary CTA | Internal Links | Distribution | Source Justification |
|-----|------|------|--------------|----------------|---------------|-------|--------|-------------|----------------|-------------|---------------------|
| 1 | Jun 16 | STH | **What Triggers a New York Sales Tax Audit — and How to Stay Off the List** | new york sales tax audit triggers | BOFU / Panic prevention | 🔴 | Long-form blog (2,500 words), named author | "Already triggered? Call (866) 458-7966 or book a free consultation" | Existing NY audit guide (Nov 2025), NY responsible person post, STL NY attorney page (when live) | LinkedIn (Jerry personal), STH LinkedIn company page, STH email list | GA4: NY is #1 state (4,211 sessions). STH has NY content depth but needs BOFU anchor post. SEMrush confirms "sales tax audit attorney" = $12.25 CPC. |
| 3 | Jun 18 | STL | **Surviving an Illinois IDOR Sales Tax Audit: Step-by-Step Defense Guide** | illinois IDOR sales tax audit defense | BOFU / Audit defense | 🔴 ⚡ | Long-form blog (2,500 words), Shanan Essick byline | "Call Shanan Essick at Sales Tax Legal. Free strategy session." | STL IL attorney page, STH IL audit hub (when live), IL NTL guide (crosslink to STH) | LinkedIn (Shanan + Jerry), Lyfe paid pre-launch coordination, CPA outreach email | Lyfe paid launches June 23. IL organic before paid = dual-lane. DataForSEO confirms IL audit = high CPC market. April CRM: $6.5k IL audit matter. |
| 5 | Jun 20 | Jerry | **Equalizer Brief #1 — "The First Letter"** | N/A (email) | Brand narrative | 🔴 | Email newsletter, 3 paragraphs | "If you've received a notice: salestaxlegal.com. First call is free." | STL homepage | Email list (existing + new sign-ups) | Content calendar spec; BBG framework; emotional hook = audit notice arrival moment. |
| 8 | Jun 23 | STH | **Illinois Sales Tax Audit: What the IDOR Is Looking For in 2026** | illinois sales tax audit 2026 | BOFU / IL launch day | 🔴 ⚡ | Long-form blog (2,500–3,500 words) + IDOR-specific tactics | "Need IDOR audit defense? See Sales Tax Legal." | Existing 5 IL posts (all link to this hub), STL IL attorney page | LinkedIn, Lyfe paid halo, email to IL-based existing contacts | **DAY OF LYFE PAID LAUNCH.** This is the organic piece that covers the SERP while paid runs. GA4: 809 IL sessions already. This doubles coverage. |
| 8 | Jun 23 | STL | **Illinois Sales Tax Attorney — Shanan Essick, Former Kirkland & Ellis** | illinois sales tax attorney | BOFU / Attorney/state page | 🔴 ⚡ | Service page (1,800–2,000 words) + Essick bio + IDOR process | "Schedule free strategy call with Shanan Essick" | STL IL audit defense page, STH IL hub (crosslink), IL NTL guide | Lyfe paid landing page integration; LinkedIn | IL attorney page must be live by June 23 for paid quality score benefit. $0 CPC for "illinois sales tax attorney" = low organic competition. |
| 9 | Jun 24 | STH | **The Complete Guide to Sales Tax Voluntary Disclosure (VDA): State-by-State 2026** | voluntary disclosure agreement sales tax / sales tax VDA | BOFU / Signature category | 🔴 | Definitive hub guide (4,000–6,000 words) + state comparison table | "Not sure if VDA applies? Book a free 30-min review." | All state VDA sub-posts (future), Nexus service page, Registration page, STL crosslink for legal VDA | LinkedIn (Jerry — major launch post), email newsletter (lead with this), pitch to CPA publications as guest post | VDA = STH's #1 differentiator. DataForSEO: "voluntary disclosure agreement sales tax" = $21.86 CPC, 90 sv/mo. No competitor owns this nationally. LouAnn Hall ("I haven't slept since") = VDA callers are highest-intent leads. This piece is the cornerstone. |
| 10 | Jun 25 | STL | **New York Sales Tax Appeals: The 90-Day Deadline That Can Kill Your Case** | new york sales tax appeal deadline | BOFU / Urgency/deadline | 🔴 | Blog (2,000 words), Alex Tsatskin byline, deadline-driven urgency | "Don't let the appeal window close. Call now." | STL NY attorney page, NY audit defense page, STH NY audit crosslink | LinkedIn (Alex + Jerry), NY CPA firm outreach | Content calendar spec. NY is #2 STL matter state (April CRM). "Sales tax attorney new york" = $36.59 CPC confirms commercial intent. |
| 12 | Jun 27 | Equalizer | **Equalizer Brief #2 — "You're Fighting the Wrong Stage"** | N/A (email) | Brand narrative | 🔴 | Email | "Going through an audit? Call before preliminary findings close." | STL homepage | Email list | Content calendar spec; BBG framework; preliminary findings insight = highest-value tactical advice. |
| 15 | Jun 30 | STH | **Economic Nexus in California: The $500K Threshold Every Out-of-State Seller Must Know** | sales tax nexus / california economic nexus threshold | MOFU / Nexus awareness | 🟡 | Long-form blog (2,500 words) | "Check your CA nexus exposure — free consultation." | STH CA content, VDA hub, Registration page | LinkedIn, email newsletter | DataForSEO: "sales tax and nexus" = $30.03 CPC, 880 sv/mo. CA rate page (1,177 sessions) confirms CA audience is live. Pivot from "california economic nexus threshold" (no volume) to "sales tax nexus" cluster ($30 CPC). |
| 17 | Jul 2 | STL | **California CDTFA Audit: What to Do in the First 72 Hours** | california CDTFA audit notice response | BOFU / CA audit defense | 🔴 | Blog (2,000 words), Jeffrey Kahn byline | "Jeffrey Kahn is Board Certified in CA. Schedule your CDTFA defense call." | STL CA attorney page, STH CA audit guide (crosslink) | LinkedIn (Jeffrey Kahn), CA CPA outreach (CalCPA) | DataForSEO: "california sales tax audit" = $25.31 CPC. CA is #2 organic state for STH and #1 lead volume state from call transcripts. Kahn's Board Certified status is the differentiator. |
| 19 | Jul 4 | Equalizer | **Skip — holiday. Resume July 11.** | — | — | — | — | — | — | Content calendar spec. |
| 22 | Jul 7 | STH | **VDA in Texas: How to Come Clean Before the State Comes Knocking** | texas voluntary disclosure agreement | BOFU / TX VDA | 🔴 | Blog (2,000 words) | "STH has guided TX VDA filings. Free review call." | STH TX audit guide, VDA hub, TX economic nexus content | LinkedIn, email | DataForSEO: "texas voluntary disclosure agreement" in cluster; "texas sales tax audit" = $96.75 CPC (highest CPC discovered for any state audit term). TX is #4 STH state (2,022 sessions). |
| 24 | Jul 9 | STL | **Responsible Person Liability in Illinois: When the Business Can't Pay, They Come for You** | illinois responsible person liability sales tax | BOFU / High-stakes personal liability | 🔴 | Blog (2,000 words), Shanan Essick byline | "Personal liability from an IL audit? Call Shanan Essick immediately." | STL IL attorney page, IL audit defense page, STH IL content | LinkedIn, IL CPA outreach (ICPAS) | Content calendar spec. Responsible person liability = highest-urgency topic for IL business owners. Essick in IL = credibility. |
| 26 | Jul 11 | Equalizer | **Equalizer Brief #3 — "The 3 Mistakes"** | N/A (email) | Education | 🟡 | Email | "Book a free consultation before you make #3." | STL and STH homepages | Email list | Content calendar spec; "3 mistakes" framework is the most shareable content type. CPAs will forward this. |
| 29 | Jul 14 | STH | **Multi-State Nexus: How One Amazon Seller Got Hit by 6 States at Once** | sales tax nexus / multi-state sales tax nexus exposure | MOFU / E-commerce nexus | 🟡 | Long-form blog (2,500 words) with case example | "Find out where you have nexus — free review call." | STH nexus service page, VDA hub, STH e-commerce content | LinkedIn, Amazon seller communities | DataForSEO: nexus cluster = $26–$30 CPC. Pivot primary keyword to "sales tax nexus" cluster (880 sv/mo at $30 CPC) from "multi-state sales tax nexus exposure" (unmeasured). E-commerce persona growing post-Wayfair. |
| 31 | Jul 16 | STL | **New Jersey Sales Tax Penalty Abatement: How to Fight Back Against Excessive Assessments** | new jersey sales tax penalty abatement | BOFU / NJ defense | 🔴 | Blog (2,000 words), Maroules byline | "NJ assessment too high? Call James Maroules." | STL NJ attorney page (if live), STH NJ content (crosslink) | LinkedIn, NJSCPA outreach | DataForSEO confirms NJ penalty abatement = niche but defensible. GA4: 562 NJ STH sessions with zero dedicated NJ content. |
| 33 | Jul 18 | Equalizer | **Equalizer Brief #4 — "Which Side Are You On?"** | N/A (email) | Brand narrative | 🔴 | Email | "Free consultation. No obligation." | STL homepage | Email list | Content calendar spec; Equalizer origin story = highest-engagement personal brand content. |
| 36 | Jul 21 | STH | **Restaurant Sales Tax: What Most Owners Get Wrong About Taxable vs. Exempt Sales** | restaurant sales tax compliance | MOFU / Industry-specific | 🟡 | Blog (2,000 words) | "Compliance audit for your restaurant — free consultation." | STH NY restaurant content, STH compliance services page | LinkedIn, Restaurant associations (NRA), NY hospitality groups | DataForSEO: "restaurant sales tax nyc" = 320 sv/mo. NY restaurant content is proven (existing NC blog = 3:22 avg duration confirms industry-specific content performs). |
| 38 | Jul 23 | STL | **Connecticut Sales Tax Audit Defense: What DRS Auditors Look for in Retail Businesses** | connecticut sales tax audit defense retail | BOFU / CT audit defense | 🔴 | Blog (2,000 words), Maroules byline | "Speak with James Maroules about your CT audit — free call." | STL CT attorney page (when live), STL NJ crosslink, STH CT content (if any) | LinkedIn, CTCPA outreach | Low competition for CT attorney/defense terms. Maroules coverage. Quick ranking potential. |
| 40 | Jul 25 | Equalizer | **Equalizer Brief #5 — "Rights You Didn't Know You Had"** | N/A (email) | Education | 🟡 | Email | "One resource: your Taxpayer Bill of Rights. We'll explain what it means." | STL homepage | Email list | Content calendar spec; taxpayer rights = highest-value tactical education for business owners who feel powerless. |
| 43 | Jul 28 | STH | **California Sales Tax Audits Are Up in 2026 — CDTFA's New Enforcement Priorities** | california sales tax audit 2026 CDTFA | BOFU / CA audit fear capture | 🔴 | Blog (2,500 words) | "CDTFA audit? Don't respond without reading this first." | STH CA rate page (crosslink), STH CA CDTFA guide, STL CA attorney (crosslink) | LinkedIn, CalCPA outreach | DataForSEO: "california sales tax audit" = $25.31 CPC. GA4: 1,177 CA rate page sessions + CA is STH #2 organic state. Two CA pieces in July 2 + July 28 = cluster authority. |
| 45 | Jul 30 | STL | **Georgia Sales Tax Audit Sampling: How the Method Used Can Make or Break Your Case** | georgia sales tax audit sampling methodology | BOFU / GA technical defense | 🔴 | Blog (2,000 words), Atlanta auditor byline | "Georgia audit? Our former GADOR auditor handles STL defense." | STL GA attorney page (when live), STH GA audit guide (crosslink) | LinkedIn, GSCPA outreach | GA is #6 STH state (1,295 sessions). STL has Atlanta auditor contact. Former auditor = "I know how they sample because I did it." Ultra-niche, zero competition. |
| 47 | Aug 1 | Equalizer | **Equalizer Brief #6 — "The Danger Zone"** | N/A (email) | Framework | 🟡 | Email | "Free 30-min STH risk review." | STH homepage | Email list | Content calendar spec; 2x2 framework (Trigger Likelihood × Defense Readiness) = shareable, memorable. |

---

### Content Priority Stack Summary

**If you can only do three things in the first 30 days, do these:**

1. **June 16 — STH IL blog** + **June 23 — STL IL attorney page**: These two pieces, published before the Lyfe paid launch, create the dual-lane SERP presence for the most important campaign of the next 30 days.

2. **June 24 — STH VDA Hub Guide**: The definitive 4,000–6,000 word guide to sales tax VDA. This is STH's signature category and the organic moat no software competitor can invade. Publish once, rank for years.

3. **Both sites: GA4 conversion tracking**: Not content — technical. But without it, everything else you're doing is unoptimizable.

---

## 9. DISTRIBUTION & AMPLIFICATION

### 9.1 LinkedIn — Jerry Personal Brand + Company Pages

**Jerry's personal LinkedIn** is the highest-leverage distribution channel for both brands. An attorney with credibility posting authentic, educational SALT content will be shared by CPAs, forwarded to CFO networks, and indexed by Google.

**Content framework:**
- 3 posts per week on Jerry's profile
- Format rotation: personal story → counterintuitive insight → practical framework → Equalizer origin → case lesson (anonymized)
- Never lead with a pitch. The content earns the click to the blog or the consultation request.
- Every post links to the week's blog post when there's a natural fit (not forced every time)
- The Equalizer Brief (Friday email) gets announced on LinkedIn Monday with the subject line as the hook

**STH + STL company pages:**
- Repurpose Jerry's posts and blog announcements
- 1 post per week on each company page is enough at this stage
- Add attorney-authored posts from Essick (IL), Kahn (CA), Maroules (NJ/CT) — their posts reach their professional networks

**CPA targeting:**
- LinkedIn posts should use hashtags and language that surfaces to CPAs: #saltax #salestax #taxplanning #cpa #accountant
- Tag CPAs like Jacob Dean (MH Financial) when sharing relevant content — with permission

Source: Content calendar spec; CRM data showing Jacob Dean as live CPA referral example.

---

### 9.2 CPA Referral Channel — Systematize the Jacob Dean Model

**Jacob Dean (MH Financial CPA, jake@mhfinancialcpa.com, (478) 278-4287) is a live CPA referral relationship.** He met with Jerry on June 11, 2026. He is interested in referring sales tax clients.

This is the template. There are thousands of CPAs in the priority states who have clients facing sales tax issues and don't have a specialist to call.

**How to systematize:**
1. **Build the referral landing page first** (STL `/for-cpas/`): credentials that make CPAs proud to refer, referral process, downloadable one-pager ("What to Tell Your Client Before the Call")
2. **Target 200 CPAs in IL, NY, NJ, CA, CT**: build the list from state CPA association directories
3. **Email sequence (3 touches)**:
   - Touch 1: Introduce STL + send the CPA referral guide
   - Touch 2: Share most relevant recent blog post for their state (e.g., "The IL IDOR audit post — thought this might be useful for your IL clients")
   - Touch 3: Invite for a 15-min "meet the attorneys" call
4. **Goal:** 2–3 new CPA referral relationships per month in priority states
5. **Track:** Every matter that originates from a CPA referral gets recorded in Clio with the referral source — this builds the data to prove the ROI of the program

**Jacob Dean's current status:** Awaiting Jerry's direction on follow-up email and referral structure. This should be sent this week.

Source: `memory/current.md` — CPA outreach section documenting Jacob Dean; call transcripts confirming CPA as existing referral channel.

---

### 9.3 The Equalizer Brief Email Cadence

**Weekly email, every Friday** (skip holidays). 3-minute read. Jerry's voice. One insight + one CTA.

**Format:**
- Subject line: the hook. One sentence. No "Newsletter" in the subject.
- Opening: a scene or situation (the certified mail envelope, the phone call from the CPA, the audit notice)
- Middle: one insight the reader didn't know (preliminary findings window, taxpayer rights, sampling methodology challenge, VDA vs. wait comparison)
- Close: one action item
- CTA: soft CTA to STL (consultation) or STH (compliance review) — reader chooses their path

**Build the list from:**
- Rate-page visitors who sign up via email capture box (add this to rate pages — see CRO section)
- Blog post opt-ins
- CPA outreach responses
- Existing clients
- Event attendees

**Goal:** 500 subscribers by October 2026. At a 2% consult conversion from email, that's 10 consultations per send.

---

### 9.4 PR — SALT-Adjacent Publications

**Tier 1 targets:**
- **Accounting Today**: CPA readership. Jerry is already positioned as a peer via CPA+JD credential. Guest column on "What CPAs Should Know About Sales Tax Audit Defense" — this runs once and generates backlinks + CPA audience awareness for months.
- **The CPA Journal**: More academic tone. Long-form piece on multi-state VDA strategy or criminal SALT trends.
- **Bloomberg Tax**: High credibility. Hard to get in but the link is worth significant domain authority. Pitch criminal SALT content — genuinely underreported topic in tax press.

**Tier 2 targets:**
- State CPA association newsletters: NYSSCPA (NY), ICPAS (IL), CalCPA (CA), NJSCPA (NJ)
- State bar association sections: NYSBA Tax Section, ISBA Tax Section
- HARO / Qwoted: Register Jerry as a SALT expert source. Journalists covering tax news will call.

**Pitch angle that works:** "Criminal Sales Tax Defense: The Enforcement Trend Tax Professionals Need to Know." This is genuinely underreported and STL has unique expertise. Bloomberg Tax would run this.

---

### 9.5 Podcast — Jerry as Guest

**Don't build a podcast yet.** Jerry doesn't have the bandwidth at launch. Instead, pitch Jerry as a guest on existing podcasts.

**Target shows:**
- **Accounting-focused podcasts**: "The Accounting Podcast" (Cloud Accounting Podcast), "The CPA Podcast," state CPA association shows
- **Small business podcasts**: "How I Built This" equivalents, Vistage speaker pipeline
- **Tax specialty podcasts**: "Tax Rep Network," "Federal Tax Updates"

**Pitch angle:** "The only attorney who only does sales tax defense — and why that matters for your clients"

**Goal:** 2 podcast appearances before end of Q3 2026. Each appearance = one backlink from the show notes + exposure to a pre-built CPA or business owner audience.

**The podcast STL owns (Q4 2026):** Once the content foundation is built (Months 1–6), launch "The Equalizer" or "Sales Tax Defense" podcast. 30-min episodes. Jerry hosts. CPA guests + anonymized case breakdowns.

---

## 10. KPIS & MEASUREMENT

### 10.1 North Star Metrics

| Site | North Star KPI | Current Baseline | 30-Day Target | 90-Day Target |
|------|---------------|-----------------|---------------|---------------|
| STH | Booked consults per week (organic-attributed) | 0 (unmeasured — GA4 not configured) | 1–2/week after conversion tracking installed | 3–5/week |
| STL | Booked consults per week | 0 (unmeasured) | 1/week | 2–3/week |

**Note:** These targets are directional. We cannot set precise targets from organic until GA4 conversions are instrumented. The 30-day target assumes conversion tracking is live by June 22.

---

### 10.2 Supporting KPIs

| Metric | Tool | STH Baseline | STL Baseline | 90-Day Target |
|--------|------|-------------|-------------|---------------|
| Monthly organic sessions | GA4 | 9,200 (May) | ~25 (organic est.) | STH: 11,000+ / STL: 500+ |
| GA4 conversions tracked | GA4 | 0 | 0 | STH: 20+/month / STL: 5+/month |
| Keywords on page 1 | SEMrush / GSC | STH: dominant for rate terms; 0 for service terms | STL: 0 | STH: 10+ service terms / STL: 5+ |
| Organic conversion rate | GA4 | Unmeasurable | Unmeasurable | Target 1–2% of organic sessions to a conversion event |
| Phone click events | GA4 (after instrumentation) | 0 tracked | 0 tracked | STH: 50+/month / STL: 10+/month |
| Email list size (Equalizer Brief) | Email platform | Unknown | Unknown | 200 subscribers by Aug 31 |
| CPA referral relationships (active) | CRM | 1 (Jacob Dean) | 1 (Jacob Dean) | 5+ |
| Ranking for target keywords | SEMrush / GSC | See baseline in Section 3 | STL: only "sales tax lawyer" at 86 | See targets below |

---

### 10.3 Keyword Ranking Targets

| Keyword | Site | Current Rank | 60-Day Target | 90-Day Target | 180-Day Target |
|---------|------|-------------|---------------|---------------|----------------|
| illinois sales tax audit | STH | Not ranked | Top 20 | Top 10 | Top 5 |
| illinois sales tax attorney | STL | Not ranked | Top 30 | Top 15 | Top 5 |
| sales tax VDA / voluntary disclosure agreement sales tax | STH | Not ranked | Top 30 | Top 15 | Top 10 |
| sales tax nexus | STH | Not ranked | Top 30 | Top 20 | Top 10 |
| california sales tax audit | STH + STL | Not ranked | Top 30 | Top 20 | Top 10 |
| connecticut sales tax attorney | STL | Not ranked | Top 15 | Top 5 | #1–3 |
| new jersey sales tax attorney | STL | Not ranked | Top 20 | Top 10 | Top 5 |
| criminal sales tax attorney | STL | Not ranked | Top 10 | Top 5 | #1–3 |
| sales tax lawyer | STL | Position 86 | Position 50 | Position 30 | Top 10 |
| sales tax audit defense | STH + STL | Not ranked | Top 30 | Top 20 | Top 10 |

---

### 10.4 Revenue-Referenced Targets

From CRM data: April 2026 new matters totaled approximately $91k ($3k + $6.5k + $4.5k + $4k + $66k + $4k + $3k = ~$91k new retainers signed in a single month). At $118k/Dec and $64k/Jan, the pattern suggests $60k–$120k/month is the current revenue range with most matters in the $3k–$7k range + occasional large multi-state cases.

**The organic content play changes the math when:**
- Organic starts generating 1–2 booked consults/week per site
- CPA referral program adds 2–3 qualified referrals/month
- Email list nurture converts at even 1% per send to a consultation

At $5,000 average retainer and 2 booked consults/week per site = $10,000/week in new retainer value attributable to organic + content. That's $40,000/month in incremental revenue from a $5,000/month content investment. This is the economic case. Track it when conversions are instrumented.

---

### 10.5 Review Cadence

| Cadence | What to Review |
|---------|---------------|
| **Weekly** | New content published? GA4 conversion events firing? Paid Search bounce rate (fix if still 94%)? Lyfe campaign performance (IL)? |
| **Monthly** | Full GA4 channel report. Organic session trend vs. prior month. Keyword ranking movement on top 20 targets. Booked consults attributed to organic. Email list growth. CPA referral pipeline. |
| **Quarterly** | Full competitive analysis. Content gap review. SWOT update. Budget allocation review. Paid vs. organic CAC comparison. |

---

## 11. WHAT'S MISSING / NEXT DATA REQUESTS

### 11.1 Clio API Full Access

**What it enables:** Lead source by matter (was this client from organic, referral, paid?). Conversion rate from organic sessions to filed matters. Win rate by state. Average time-to-close by intake channel. Case value by lead source.

**Why it matters:** Without this, we cannot calculate true organic CAC. We know roughly 100+ calls came in per the transcript data, but we don't know how many converted to matters, at what value, from which channel.

**Status:** OAuth pending. This is a non-blocking dependency — build the content engine now, connect Clio when available, and layer in the attribution data retroactively.

---

### 11.2 Google Search Console — Both Sites

**What it enables:** Exact queries that triggered impressions. Click-through rates by page and keyword. Actual ranking positions (more accurate than SEMrush at scale). Crawl error detection. Core Web Vitals monitoring.

**Why it matters:** SEMrush gives us a snapshot of rankings on specific keywords. GSC gives us continuous, comprehensive data on every query Google has associated with both sites. It also shows us how many people saw our result vs. clicked — CTR is a key optimization lever.

**Status:** Not connected. This is a Week 1 setup task. 15 minutes to verify domain ownership and submit sitemaps.

---

### 11.3 CallRail or Equivalent Call Tracking

**What it enables:** Phone calls attributed to organic, paid, direct, or referral. Call recordings for voice-of-customer analysis (exact words people use when they call = exact keywords to target in content).

**Why it matters:** The existing call transcript data (100+ calls from Jan–May 2026) is gold — but it's historical and not attributed to channels. CallRail gives you real-time, channel-attributed call data going forward. Call recordings give you the authentic language business owners use when they first articulate their problem — which is better keyword research than any tool.

**Cost:** ~$50–100/month. Trivial compared to the value of knowing which content drives phone calls.

---

### 11.4 GA4 Conversion Events (Reiterated — This Is #1)

Install GA4 conversion tracking this week. Every other metric in this plan is sharper once conversions are tracked. This is not a nice-to-have. It is the precondition for all optimization.

---

### 11.5 SEMrush / Ahrefs Continuous Access

**Current status:** SEMrush data was pulled as a snapshot (`semrush_raw.json` pulled June 10, 2026). This is useful for one point in time. Continuous access to a ranking tracker is needed to measure keyword movement over time.

**Minimum viable tool:** SEMrush Guru ($229/month) or Ahrefs Standard ($199/month). Either gives continuous ranking tracking, backlink monitoring, and competitor alerts.

---

### 11.6 What One Piece of Data Would Change This Plan Most

**Answer: Clio API with lead source attribution.**

Right now the plan is built on the hypothesis that referral is the primary intake channel for STL (supported by near-zero organic traffic and real matters in April). If Clio API showed that 30% of April matters came from organic search that we're not seeing in GA4 (possible if conversion events aren't firing), the urgency of organic investment would increase. If it showed 95% from direct/referral, the CPA referral systematization becomes even more important relative to organic SEO.

The plan is directionally correct with the data we have. Clio API makes it precise.

---

## APPENDIX A: ATTORNEY CONTENT ASSIGNMENT MATRIX

| Attorney | States | Credential | Content Role |
|---------|--------|-----------|-------------|
| Jerry (Gerald Donnini) | National, multi-state | CPA+JD, Managing Partner, Former Auditor | Review all national pages; byline VDA hub, criminal hub; Jerry LinkedIn voice |
| Alex Tsatskin | NY | JD | NY attorney page; NY audit defense posts; NY appeal content |
| Allison Mims | AZ, Multi-state | JD | AZ VDA content (April matter); multi-state VDA content |
| Shanan Essick | IL | JD, ex-Kirkland & Ellis | IL attorney page; IL audit defense posts; IL responsible person content |
| James Maroules | NJ, CT, NY | JD | NJ attorney page; CT attorney page; NJ/CT defense posts |
| Jeffrey Kahn | CA | JD, Board Certified | CA attorney page; CDTFA audit posts |
| SC/AL Attorney | SC, AL | JD | SC/AL attorney pages (Tier 5 build) |
| Atlanta Auditor | GA | Former GADOR Auditor | GA audit defense posts; GA attorney page |

**Content Rule:** Every published piece must carry a named attorney byline. "I" voice where the attorney has relevant experience. Named credential in author bio. No anonymous firm content on either site.

---

## APPENDIX B: INTERNAL LINKING ARCHITECTURE

### STH Hub-and-Spoke (Build During 30-Day Plan)

```
STH HUBS:
├── VDA Hub: "Complete Guide to Sales Tax VDA — State-by-State 2026" (June 24)
│   ├── Illinois VDA Guide
│   ├── New York VDA Guide
│   ├── California VDA Guide
│   └── Texas VDA Guide (July 7)
│
├── Audit Hub: "What to Do When You Get a Sales Tax Audit Notice"
│   ├── Illinois Audit Guide (June 16 + June 23)
│   ├── New York Audit Guide (existing Nov 2025)
│   ├── California CDTFA Audit Guide (July 28)
│   └── Texas Audit Guide (existing)
│
└── Nexus Hub: "Sales Tax Nexus: Post-Wayfair Guide"
    ├── California Economic Nexus (June 30)
    └── Multi-State Nexus (July 14)
```

### STL Hub-and-Spoke

```
STL HUBS:
├── National Defense Hub: "Sales Tax Audit Defense: The Complete National Guide"
│   ├── Illinois Attorney Page — Essick (June 23)
│   ├── New York Attorney Page — Tsatskin/Maroules
│   ├── California Attorney Page — Kahn
│   ├── New Jersey Attorney Page — Maroules
│   └── Connecticut Attorney Page — Maroules
│
└── Criminal Defense Hub: "Criminal Sales Tax Defense" (build in July)
    └── State criminal pages (Q3)
```

### Cross-Brand Link Rules
- Every STH audit/defense post ends with: *"Already received an audit notice? Our legal team at Sales Tax Legal handles defense. Free strategy call."* → Link to STL
- Every STL post that touches compliance → *"For ongoing compliance after resolution, Sales Tax Helper manages registrations, returns, and nexus studies."* → Link to STH
- Keep brand voices distinct. Cross-links are referrals, not mergers.

---

## APPENDIX C: FLORIDA EXCLUSION COMPLIANCE

This applies to every piece of content, every campaign parameter, every keyword list, and every distribution action from this plan.

- No Florida geographic targeting in any paid campaign
- No Florida-specific blog posts or landing pages on either site
- No Florida attorney or matter mentions in any public content
- No Florida in the Equalizer Brief distribution
- If a Florida business owner finds STH/STL via organic search, they can call — we simply do not proactively target them

---

*Plan prepared by Jarvis | June 15, 2026*  
*All data cited to source files. No invented numbers.*  
*Next revision recommended after: GA4 conversions instrumented; GSC connected; Clio API OAuth resolved; Illinois paid campaign (Lyfe) first-week performance data available.*

---

## ADDENDUM: KPI & FINANCIAL DATA — June 15, 2026
**Source files:** `knowledge/kpi-dashboard-2026.csv`, `knowledge/financial-summary.md`  
**Added after initial plan draft.** This addendum updates Sections 1, 4, 10, and adds a new Section 12 on business context.

---

## 12. BUSINESS CONTEXT — WHAT THE FINANCIAL DATA ACTUALLY SAYS

*This section is not in the original plan outline. It is added because the financial data contains signals that directly affect marketing strategy and urgency. Read this before executing anything.*

### 12.1 Two KPI Systems, Two Different Pictures

There are two intake tracking systems producing different numbers. Understanding which is which matters.

**System A — Simple KPI CSV** (`kpi-dashboard-2026.csv`):  
This appears to track a narrower/different definition of leads — possibly only a subset of Scorpion/Lawmatics intake, or only STH-specific leads excluding STL. Numbers: Dec=47, Jan=73, Feb=59, Mar=60, Apr=61, May=33.

**System B — Owner's Dashboard** (`financial-summary.md`, KPI_Owners_Dashboard_May_2026.xlsx):  
This is the comprehensive firm dashboard. Numbers are substantially larger: Jan=104, Feb=95, Mar=92, Apr=119, May=116. Goal = 125/month. New matters opened: Jan=50, Feb=24, Mar=59, Apr=56, May=57. Clients retained: Jan=47, Feb=19, Mar=61, Apr=58, May=52. Goal = 50/month.

**For marketing strategy purposes, the Owner's Dashboard is the authoritative number.** The firm is generating 92–119 leads/month and retaining 47–61 clients/month — broadly on target with the 125 lead / 50 client goals. February 2026 was an anomalous low (19 retained clients) that does not reflect a trend.

**The May "lead drop to 33" in the brief is from System A**, not the Owner's Dashboard. System A may be measuring something specific (perhaps Scorpion-only STH leads) that did drop in May. The broader firm intake is holding.

Source: `knowledge/kpi-dashboard-2026.csv` (System A); `knowledge/financial-summary.md` §6 (System B).

---

### 12.2 Revenue — Full Picture

| Month | Cash Received | Revenue Billed | Chargeable Time | Billing Realization | Net Income |
|-------|-------------|---------------|----------------|---------------------|------------|
| Dec 2025 | $118,284 | $130,650 | — | — | $27,883 |
| Jan 2026 | $63,959 | $112,709 | $167,773 | 60.2% | ($60,471) |
| Feb 2026 | $102,554 | $118,299 | $128,786 | 45.5% | $10,458 |
| Mar 2026 | $62,766 | $16,260 | $144,773 | **9.5%** 🚨 | ($43,813) |
| Apr 2026 | $141,285 | $107,993 | $147,473 | 59.5% | ($2,191) |
| May 2026 | $67,888 | $29,631 | $150,905 | **19.6%** 🚨 | N/A |
| **Full Year 2025** | **$932,151** | — | — | — | **$48,974** |

Source: `knowledge/financial-summary.md` §§1, 2, 7.

**What these numbers mean for marketing:**

1. **March and May 2026 billing realization (9.5% and 19.6%) are not marketing problems.** The firm billed $144k in chargeable time in March and only invoiced $16k of it. That is an operational/billing process failure — attorneys worked but invoices were not sent. No amount of marketing fixes a billing bottleneck. Before increasing lead flow, this must be diagnosed and fixed. If the firm cannot convert chargeable time to invoices, more leads create more unbilled backlog.

2. **The $146.7k Unbilled/Draft pipeline (May 2026)** represents real money sitting in Clio that hasn't been invoiced. Collecting this is faster and cheaper than acquiring new clients. AR recovery should run parallel to any marketing investment.

3. **Full Year 2025 was barely profitable** ($48,974 net on $932k revenue = 5.3% net margin). 2026 YTD through April shows ($96,018) net loss. The firm is spending ahead of revenue — payroll jumped from $17–18k/month (early 2025) to $60–73k/month (late 2025/early 2026). Revenue growth must accelerate or expense structure must adjust.

4. **Cash declined from $177k (Dec 2025) to $77k (Apr 2026) — a 56% drop in 4 months.** At current expense rates (~$100–130k/month) and current revenue (~$68–141k/month with high variance), cash runway is tight. Marketing ROI must be measured in weeks, not quarters.

5. **The $6.5M in client savings (Jan–May 2026)** is an extraordinary and underused marketing asset. $674k saved in January, $2.44M in February, $1.2M in March, $161k in April, $2.03M in May. This is the core value proposition. It should be on the homepage, in every pitch, in every CPA outreach email, in every Equalizer Brief. It is not currently prominently featured anywhere in the content calendar.

Source: `knowledge/financial-summary.md` §§2, 7, 11.

---

### 12.3 Revenue by State — What's Actually Billing

From 2026 monthly consulting revenue by QuickBooks class:

| State/Class | Jan 2026 | Feb 2026 | Mar 2026 | Apr 2026 | Pattern |
|-------------|---------|---------|---------|---------|--------|
| Multi-State | $9,750 | $8,000 | — | **$66,000** | Highest-value single deals |
| NY | $3,000 | $5,500 | $22,000 | $4,120 | Consistent every month |
| IL | $5,500 | — | — | $6,500 | Active but not every month |
| CA | — | $3,500 | $3,000 | $3,000 | Growing |
| PA | $4,000 | — | $13,341 | — | Sporadic but high-value |
| NV | $3,000 | — | $10,500 | — | Sporadic |
| KY | $2,750 | — | — | $4,000 | New market |
| **Unclassified** | $32,567 | **$109,559** | $6,806 | $41,328 | ⚠️ Large unclassified amounts |

Source: `knowledge/financial-summary.md` §3.

**Key insight:** Multi-state engagements are the highest single-deal revenue events ($66k in April = a third of the month's revenue from one matter). The content and ICP strategy must account for the CFO/multi-state operator who is not in crisis but needs coordinated VDA or nexus analysis across multiple states. This persona generates the largest fees.

**The large "Unclassified" bucket** ($32k in Jan, $109k in Feb, $41k in Apr) suggests a significant portion of matter revenue is not being tagged to states in QuickBooks. This is an operational data quality issue — fixing it would reveal which states are actually driving the most revenue, which directly informs content and geographic prioritization.

**Geographic content priority confirmation:** NY appears every month. CA is growing ($3k+ per month since Feb). Multi-state deals are the jackpot. IL is active. This aligns exactly with the Tier 1–3 geographic strategy in Section 6.

---

### 12.4 Attorney Productivity — Billable Hours

| Attorney | Jan 2026 | Feb 2026 | Mar 2026 | Apr 2026 | May 2026 | 5-Month Total | Content Role |
|---------|---------|---------|---------|---------|---------|------------|-------------|
| Aleksandr Tsatskin | $92,750 | $57,396 | $32,493 | $28,011 | $33,575 | $244,225 | NY content reviewer |
| Steven Pinales | $23,725 | $34,183 | $37,950 | $38,748 | $36,850 | $171,455 | Content reviewer TBD |
| Allison Mims | $0 | $34,444 | $28,795 | $37,310 | $41,895 | $142,444 | AZ/multi-state content |
| Gerald Donnini | $28,622 | $16,188 | $7,399 | $22,313 | $10,563 | $85,084 | National content, VDA hub |
| Blessing Eke | $14,839 | $9,243 | $14,254 | $12,758 | $20,869 | $71,962 | Support |
| John Fraioli | $7,838 | $4,056 | $8,408 | $8,334 | $7,154 | $35,789 | Support |

Source: `knowledge/financial-summary.md` §8; `knowledge/kpi-dashboard-2026.csv`.

**Content assignment implications:**
- **Jerry's billable hours are low and declining** (Jan: $28.6k → Mar: $7.4k → May: $10.6k). His time is increasingly going to business development, management, and strategy — not casework. This makes sense and means content review/approval cannot be a bottleneck. The 2-hour/month estimate for Jerry's content involvement is realistic but must be structured.
- **Tsatskin is the top revenue producer** — his time is most valuable for casework. NY content review should be efficient (structured brief + quick approve), not open-ended.
- **Allison Mims** started February and immediately hit $34–42k/month in billable hours — she's a strong performer. Her multi-state and AZ expertise is directly relevant to the highest-value VDA content.
- **Steven Pinales** is consistent and growing. His practice area should be confirmed for content assignments.

---

### 12.5 The Lead Data — Reconciled

Using the Owner's Dashboard (the authoritative system):

| Month | Leads | New Matters | Qualified | Retained | Lead→Matter % | Lead→Retained % |
|-------|-------|------------|-----------|----------|--------------|----------------|
| Jan 2026 | 104 | 50 | 66 | 47 | 48% | 45% |
| Feb 2026 | 95 | 24 | 38 | 19 | 25% | 20% |
| Mar 2026 | 92 | 59 | 109* | 61 | 64% | 66% |
| Apr 2026 | 119 | 56 | 78 | 58 | 47% | 49% |
| May 2026 | 116 | 57 | 68 | 52 | 49% | 45% |
| **Goal** | **125** | **55** | **80** | **50** | — | — |

*March qualified leads (109) exceeding lead count (92) likely reflects prior-month pipeline conversions.

Source: `knowledge/financial-summary.md` §6.

**What this tells the marketing plan:**

1. **The lead-to-retained conversion rate is 20–66%, averaging ~45%.** This is a high close rate for any professional services firm. The intake process works when operational. The February anomaly (20% close rate, 19 retained) appears to be an operational issue (staffing? billing bottleneck?) not a lead quality issue.

2. **Leads are not the bottleneck right now.** The firm is generating 92–119 leads/month against a 125 goal. It is not at a desperate lead shortage. The bottleneck is: (a) billing realization — converting work to invoices, and (b) collection — converting invoices to cash. Marketing accelerates intake, but intake is already reasonably healthy.

3. **However:** if System A's May figure (33 leads) reflects Scorpion/STH-specific leads that genuinely dropped, that is a specific channel problem worth diagnosing. STH May traffic (GA4: 9,217 sessions) did not drop, so if Scorpion leads dropped, the issue may be in the paid campaign performance or lead quality on the STH-specific side. Monitor this.

4. **The goal is 125 leads/month.** The organic content plan, CPA referral channel, and Lyfe paid campaign are all designed to push toward and past this goal, particularly as STL organic and the VDA content compound over 6–12 months.

---

### 12.6 The $6.5M Client Savings Asset — Use It Everywhere

From January through May 2026, this firm saved clients a cumulative **$6,528,990** in tax liabilities they would otherwise have owed.

| Month | Client Savings |
|-------|---------------|
| Jan 2026 | $674,622 |
| Feb 2026 | $2,444,251 |
| Mar 2026 | $1,216,111 |
| Apr 2026 | $161,812 |
| May 2026 | $2,032,194 |
| **YTD Total** | **$6,528,990** |

Source: `knowledge/financial-summary.md` §6 (Settlements Saved).

**This is the most powerful marketing proof point in the entire plan and it is not currently used in any content or CTA.**

Specific applications:
- STL homepage: *"We've saved our clients $6.5M in tax liabilities in 2026 alone."*
- Every Equalizer Brief: include a running "Savings Tracker" number
- CPA referral outreach: *"Our clients have had $6.5M in assessments reduced or eliminated this year — your clients deserve the same result."*
- LinkedIn posts: monthly "This month we helped clients reduce their tax bills by $X" posts
- The February ($2.44M) and May ($2.03M) months are individually extraordinary — each is a content story

**Legal disclaimer required:** State that outcomes vary, past results do not guarantee future results, and figures are aggregate across all clients. But the number is real and it is the single most compelling proof of value the firm has.

---

### 12.7 STH Platform — Early but Growing

| Month | New Platform Users | Completed Profiles |
|-------|-------------------|-------------------|
| Jan 2026 | 23 | 4 |
| Feb 2026 | 22 | 1 |
| Mar 2026 | 30 | 3 |

Source: `knowledge/kpi-dashboard-2026.csv`.

**The platform is gaining users but completion rates are low** — 1–4 completed profiles per month out of 22–30 signups. Most users create an account and don't finish onboarding. This is a product UX issue (not a marketing issue) but it limits platform-generated revenue.

**For marketing:** The "23–30 new users/month" number is a baseline for platform growth. The content plan should include at least one CTA pathway per month that drives to platform signup (particularly the nexus and rate-lookup audiences from STH's existing traffic). Even at current low completion rates, every completed account is a compliance revenue opportunity.

---

### 12.8 What This Changes in the Marketing Plan

The KPI and financial data confirms the organic content strategy but shifts three priorities:

**Priority Shifts:**

1. **The billing realization problem (March 9.5%, May 19.6%) is an operational red flag that marketing cannot fix.** Before Jerry invests more in lead generation, the billing workflow must be audited. The firm is working ~$150k/month in chargeable time and collecting a fraction of it in some months. This is the cash drain, not insufficient leads.

2. **The $6.5M savings number must be in every marketing touchpoint starting immediately.** This is not incremental — it's the number that stops a CPA scrolling LinkedIn and makes a CFO believe this firm is worth calling. It needs to be on the STL homepage, in the Equalizer Brief, in CPA outreach emails, and in Jerry's LinkedIn bio.

3. **The unclassified QuickBooks revenue ($109k in Feb, $41k in Apr) should be cleaned up.** If large multi-state matters are going unclassified, the geographic revenue data that should be driving content prioritization is incomplete. Until it's clean, rely on call transcripts and GA4 for geographic weighting.

**What does NOT change:**
- The geographic tier (IL > NY > CA > NJ/CT > GA/TX/OH) is confirmed by revenue data (NY every month, CA growing, Multi-state as the jackpot)
- The VDA hub guide priority is confirmed (multi-state and proactive VDA = highest-value deals)
- The CPA referral channel investment is confirmed (45% lead-to-retained rate means quality referrals are extremely valuable)
- The IL content blitz before June 23 remains the most time-sensitive action
- GA4 conversion tracking remains the #1 technical fix

---

### 12.9 Updated KPI Targets (Incorporating Financial Data)

Replaces the target table in Section 10.2:

| Metric | Tool | Current (May 2026) | 30-Day Target | 90-Day Target | Notes |
|--------|------|-------------------|---------------|---------------|-------|
| Monthly leads (firm-wide) | Owner's Dashboard | 116 | 120+ | 125 (goal) | Already close; organic + CPA referral close the gap |
| New matters opened | Clio | 57 | 55–60 | 60+ | On target; Feb anomaly was operational |
| Clients retained | Clio | 52 | 55 | 60+ | On target |
| **Booked consults/week (organic-attributed)** | GA4 (after instrumentation) | **0 measured** | 2–3/week | 5–7/week | **North star — requires GA4 fix first** |
| Organic sessions — STH | GA4 | 9,217 | 10,500+ | 13,000+ | Recovering April plateau |
| Organic sessions — STL | GA4 | ~25 est. | 300+ | 1,000+ | Starting from zero |
| Billing realization rate | Clio | 19.6% (May) | 40%+ | 55%+ | Operational fix needed; target industry std. 60–70% |
| Unbilled/Draft pipeline | Clio | $146,700 | Reduce to <$100k | <$80k | Collections priority |
| GA4 conversions tracked | GA4 | 0 | 20+/month | 50+/month | Requires instrumentation |
| CPA referral relationships | CRM | 1 (Jacob Dean) | 5 | 15+ | Systematize now |
| $6.5M savings — promoted in content | — | 0 touches | Every touchpoint | Embedded in brand voice | Add immediately |
| Platform new users — STH | Platform | ~30/month | 35/month | 50/month | Content CTAs drive signups |
| Revenue received — firm | Cash | $67,888 (May) | $90k+ | $120k+ | Requires billing fix + lead growth |

Source: `knowledge/kpi-dashboard-2026.csv`; `knowledge/financial-summary.md` §§2, 6, 7, 8.

---

### 12.10 Updated ICP Addendum — Revenue-Calibrated

The financial data adds precision to the personas defined in Section 4:

**STL Persona 1 — "The Panicked Audit Notice Recipient"**  
Revenue contribution: Consistent every month across NY, CA, IL, PA. Typical retainer: $3k–$22k for single-state matters. These clients are the volume base — 44–53 sales tax matters/month retained in 2026.

**STL Persona 2 — "The Multi-State/VDA Client"**  
Revenue contribution: The $66k April multi-state VDA (Saratoga Holdings) plus the $9.75k January multi-state matter. These are individual outliers but drive disproportionate revenue. Multi-state clients are ~1–3 matters per month but represent 25–50% of some months' revenue. **This persona should receive disproportionate content investment relative to their count.** One multi-state VDA client justifies the entire VDA hub content production cost.

**STH Platform User**  
Revenue contribution: Minimal today (~$57–$736/month in subscription income). But the 23–30 new users/month represent a growing pipeline. The platform is infrastructure investment; the content calendar should build CTAs that feed it.

Source: `knowledge/financial-summary.md` §§3, 6.

---

*Addendum prepared by Jarvis | June 15, 2026*  
*Sources: `knowledge/kpi-dashboard-2026.csv`, `knowledge/financial-summary.md`*  
*These data points supersede any estimates or projections made in the original plan sections above.*
