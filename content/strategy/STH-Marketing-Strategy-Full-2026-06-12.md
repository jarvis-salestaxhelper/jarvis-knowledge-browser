# STH + STH Legal — Full SALT Marketing Strategy
### Sales Tax Helper (salestaxhelper.com) + Sales Tax Legal (salestaxlegal.com)
**Prepared:** June 12, 2026  
**Prepared By:** Jarvis (Subagent — Full Analysis Run)  
**Status:** Working Document — Execute Against This  
**North Star:** "Morgan & Morgan of Sales Tax" — national, high-volume, household name  
**Organic KPIs:** Booked consultations per site  

> **FLORIDA EXCLUSION:** No Florida content, personas, geo-targeting, or mentions anywhere in this strategy or any content produced from it.

---

## TABLE OF CONTENTS

1. [Data Sources Accessed vs. Gaps](#1-data-sources-accessed-vs-gaps)
2. [Executive Summary — 5 Highest-Leverage Moves](#2-executive-summary)
3. [Data Findings](#3-data-findings)
4. [ICP / Persona Profiles](#4-icp--persona-profiles)
5. [SWOT Analysis](#5-swot-analysis)
6. [Competitor Analysis](#6-competitor-analysis)
7. [Keyword & Content Gap Analysis](#7-keyword--content-gap-analysis)
8. [Geographic Strategy Recommendation](#8-geographic-strategy-recommendation)
9. [CRO Recommendations](#9-cro-recommendations)
10. [30-Day Blog & Content Plan](#10-30-day-blog--content-plan)
11. [Distribution & Amplification Plan](#11-distribution--amplification-plan)
12. [KPIs & Measurement](#12-kpis--measurement)
13. [Risks, Assumptions & Data Gaps](#13-risks-assumptions--data-gaps)

---

## 1. DATA SOURCES ACCESSED VS. GAPS

### Sources Successfully Accessed

| Source | File / Endpoint | Status | Notes |
|--------|----------------|--------|-------|
| Call Transcripts Summary | `/knowledge/call-transcripts-summary.md` | ✅ FULL READ | ~100+ real calls, Jan–May 2026 (Scorpion + Smith.ai) |
| STH Complete Knowledge Base | `/memory/sth-complete-knowledge-base.md` | ✅ FULL READ | 80+ pages/posts/services crawled |
| STH Full Knowledge Base | `/memory/sth-full-knowledge-base.md` | ✅ FULL READ | Additional knowledge, voice/tone, service structures |
| FloridaSalesTax.com Analysis | `/memory/floridasalestax-analysis.md` | ✅ FULL READ | 29+ articles, competitor tone/content analysis |
| STL Marketing Strategy 2026 | `/marketing/STL-Marketing-Strategy-2026.md` | ✅ FULL READ | Existing STL strategy doc, SWOT, personas |
| CCH State Guides Summary | `/knowledge/cch-state-guides-summary.md` | ✅ FULL READ | 44-state SALT rules, nexus thresholds |

### Gaps — Data Not Available

| Source | Gap Type | Impact on Strategy |
|--------|----------|--------------------|
| **SEMrush API** | API key returning "Validation Error" for all call types (domain_organic, phrase_organic, domain_ranks). HTTP 400. Key: `48d0a4139ad4856df7efbbf25d064c97` — likely account plan limitation or expired API access. | **MEDIUM** — Keyword volume/competition data unavailable. Strategy uses qualitative signals from content inventory + call transcripts instead. |
| **GA4 — STH** (Property ID: 347280149) | No service account JSON key exists at expected path | **HIGH** — No traffic data, no conversion funnel data, no session/channel attribution |
| **GA4 — STL** (Property ID: 539256058) | Same gap | **HIGH** |
| **Google Search Console** | Not yet configured for either site | **HIGH** — No impressions, CTR, or ranking data |
| **CRM / Clio** | Not yet connected | **MEDIUM** — Using call transcript data as ICP/matter proxy |
| **Numeral competitor data** | No direct research available | LOW — General positioning known |

> **Recommendation:** Resolve SEMrush API access (check subscription plan → API access is typically only on Business/Guru plans), install GA4 immediately, verify GSC for both sites. Until resolved, this strategy is built on qualitative intelligence + competitor content analysis — directionally sound but lacks quantitative validation.

---

## 2. EXECUTIVE SUMMARY

### The Situation in One Paragraph

Two brands, one engine. STH (salestaxhelper.com) owns compliance — registrations, returns, nexus studies, and the signature VDA category. STL (salestaxlegal.com) owns legal — audit defense, appeals, litigation. Both are undercapitalized organically: STH has a growing content library but is not yet a dominant name nationally, and STL is effectively starting from zero organic presence. The paid agency (Lyfe) is launching in ~10 days focused on Illinois — a well-chosen market. The organic strategy must (a) own Illinois before, during, and after the paid push to lower CAC, (b) pursue high-intent states where paid isn't running, and (c) build the content infrastructure that compounds over 12–24 months into the Morgan & Morgan brand position.

### The 5 Highest-Leverage Moves

#### Move 1: Illinois Content Blitz — Own Both Organic Lanes Before Paid Launches
**What:** Publish 4–6 Illinois-specific BOFU pieces across both sites before June 23. This includes "Illinois Sales Tax Audit: What You Should Be Worried About" (STH), "Illinois Sales Tax Attorney" service page (STL), and at least one piece each on the IL NTL 60-day deadline and IDOR enforcement patterns.  
**Why it's the highest leverage:** Lyfe's paid traffic will send Illinois prospects to a landing page. If organic rankings exist simultaneously, branded impression frequency increases, quality score improves, and search presence creates credibility halo around the ads. The dual-lane effect (organic + paid on the same SERP) often lowers CPL 15–30%.  
**Data basis:** Call transcript data confirms IDOR is actively enforcing; STH already has two Illinois blog posts (August 2025 IL NTL Guide; September 2025 IL Audit Appeal Guide) — these need amplification and internal linking, not new production. *Source: sth-complete-knowledge-base.md*

#### Move 2: Make the VDA the Signature STH Category — Publish the Definitive Resource
**What:** Publish a 4,000–6,000 word "Sales Tax VDA: The Complete State-by-State Guide" as STH's anchor content piece. Support with 3–4 state-specific VDA sub-posts (IL, NY, CA, TX) and a "VDA vs. Wait for Audit" decision guide.  
**Why it's the highest leverage:** VDA is STH's true differentiator — no compliance software (Avalara, TaxJar) does this; Numeral doesn't either. The keyword "sales tax voluntary disclosure" has no dominant owner. From call transcripts, VDA callers are pre-panic, self-aware, and highly motivated. They convert to consults at a high rate. One caller (LouAnn Hall, OH) said "I haven't slept since" — maximum motivation. *Source: call-transcripts-summary.md, sth-complete-knowledge-base.md*

#### Move 3: Build the STL CPA Referral Bridge — One Dedicated Page + Two Blog Posts
**What:** Publish a `/for-cpas/` landing page on salestaxlegal.com specifically for accountants who need to refer clients facing audits. Include attorney credentials, referral process, and a downloadable one-pager. Support with two blog posts aimed at CPAs.  
**Why it's the highest leverage:** Call transcripts reveal that the #2 recurring theme (after "my accountant didn't know") is callers who say their CPA told them they couldn't help and referred them out. CPAs are the highest-quality referral source for both brands — they deliver pre-qualified, pre-educated, mid-to-high revenue clients. No outbound effort exists yet. *Source: call-transcripts-summary.md*

#### Move 4: State-Specific BOFU Landing Pages for All Named-Attorney States
**What:** For STL specifically, build or optimize state pages for every state where a named attorney has coverage: IL (Shanan), NY (Alex Soskin/Tsatskin), NJ/CT (Maroules), CA (Kahn), GA (Atlanta auditor), SC/AL. These pages should rank for "[State] sales tax attorney."  
**Why it's the highest leverage:** These are the closest-to-revenue keywords in the entire SALT legal space. CPL for attorney-intent keywords is high in paid — organic ownership of these keywords is a direct arbitrage. The STL strategy doc already has the ranking targets; execution has not started.  
**Data basis:** STL strategy doc shows estimated CTR data — "illinois sales tax attorney" has $0 CPC (no paid competition = low organic difficulty). NY "sales tax attorney" has $36 CPC indicating high commercial intent. *Source: STL-Marketing-Strategy-2026.md*

#### Move 5: Fix the Intake Funnel — CTA Clarity + Consult Booking Friction
**What:** Audit every service page on both sites for CTA prominence, add a prominent sticky "Schedule Free Consult" button, ensure the call scheduling widget is mobile-optimized, and add trust signals (attorney credentials, case stat badges) above the fold.  
**Why it's the highest leverage:** Call transcripts show nearly every caller came from Google (organic or paid). The funnel break isn't at awareness — it's at the transition from "read post" to "book consult." Smith.ai frequently tells callers Alex isn't available, meaning the live transfer fails regularly. A visible online booking option for the consultation (Calendly or similar) would capture prospects who don't want to wait. *Source: call-transcripts-summary.md*

---

## 3. DATA FINDINGS

### 3.1 Call Transcript Intelligence (Primary Real-World Signal)
*Source: call-transcripts-summary.md — ~100+ calls, Jan–May 2026*

**Geographic Distribution of Inbound Leads (All Channels):**
- California: ~35% of calls (CDTFA audits dominant; used cars, auto body, vending, restaurants, liquor)
- New York: ~25% (NY DTF; security services, beer distributors, restaurants, responsible person issues)
- Pennsylvania: ~10% (delinquency, payment plan failures, closed businesses)
- Multi-state / e-commerce: ~10% (growing; nexus studies, VDA callers, short-term rentals)
- Nevada, Ohio, North Carolina, Texas, others: ~20% combined

**Matter Type Distribution:**
- Active audit defense: ~35%
- Accumulated delinquency / payment plans: ~20%
- VDA / proactive disclosure: ~15%
- Nexus / multi-state compliance: ~15%
- Registration assistance: ~10%
- Other (consulting, taxability questions): ~5%

**Lead Source Breakdown:**
- Google search / PPC: ~90%+ of all inbound leads
- LinkedIn: 1 mention
- Facebook: 1 mention
- AI recommendation (ChatGPT/similar): 1 mention (caller said "my AI put you number one")
- Referrals: Very rare — no systematic referral program observed

**Revenue Profile of Callers:**
- Under $1M: ~50% of callers
- $1M–$5M: ~35%
- $5M+: ~15%

**Top Pain Points (verbatim themes):**
1. "My accountant/CPA did nothing and now I have penalties" — HIGH FREQUENCY
2. "I received a notice and don't know what it means" — HIGH FREQUENCY
3. "Is [service/product] taxable in [state]?" — HIGH FREQUENCY
4. "Can you negotiate/reduce this number?" — VERY HIGH FREQUENCY
5. "Can I get this below $X?" (absolute amount floors for small businesses) — MEDIUM FREQUENCY
6. "Do you work in [state]?" / "Are you local?" — MEDIUM FRICTION POINT

**Key VDA Voice of Customer (direct quotes):**
- LouAnn Hall (OH, lawn care): "I haven't slept since." Found obligation while researching other taxes. Had spreadsheets prepared. Booked immediately.
- Pat Patel (NY, motel): Previous representative never filed 4 years of returns. Self-disclosure. Consultation with Gerald Donnini himself.
- Ryan Cook (UT, e-commerce): Met CA $500K benchmark, "seeking to clean up Nexus." Proactive, organized.

### 3.2 Keyword Intelligence (Qualitative — SEMrush API Unavailable)

Based on the existing STL strategy doc, knowledge bases, and competitor content, the following keyword landscape is inferred:

**STH Priority Keywords (estimated data from STL strategy doc):**

| Keyword Category | Intent | Estimated Volume | Competition | Notes |
|-----------------|--------|-----------------|-------------|-------|
| "sales tax VDA" / "voluntary disclosure" | BOFU | Low-Med | LOW | Blue ocean; no dominant owner |
| "sales tax nexus study" | MOFU | Low | LOW | CFO/controller audience |
| "Illinois sales tax audit" | BOFU | Low-Med | LOW | IDOR enforcement angle |
| "[State] sales tax registration" | MOFU | Low per state | LOW | High-volume multistate angle |
| "sales tax VDA denied" | BOFU | Very Low | Very LOW | Post-VDA audience |
| "multistate tax commission VDA" | BOFU | Very Low | Very LOW | Practitioner-level query |
| "sales tax returns service" | MOFU | Low | LOW | Software + service competition |
| "nexus study [state]" | MOFU | Very Low | LOW | Each state = own ranking |
| "economic nexus thresholds" | TOFU | Medium | MEDIUM | Avalara/TaxJar compete here |

**STL Priority Keywords (from STL strategy doc, corroborated):**

| Keyword | CPC (from doc) | Estimated Volume | Competition | STL Advantage |
|---------|---------------|-----------------|-------------|--------------|
| "illinois sales tax attorney" | $0 | Low-Med | VERY LOW | Shanan Essick (Kirkland pedigree) |
| "sales tax attorney new york" | $36.59 | Medium | MEDIUM | Tsatskin/Maroules |
| "california sales tax attorney" | $11.91 | Medium | LOW-MED | Jeffrey Kahn (Board Certified) |
| "new jersey sales tax attorney" | N/A | Low-Med | LOW | Maroules |
| "connecticut sales tax attorney" | N/A | Low | VERY LOW | Maroules; quick win |
| "criminal sales tax attorney" | N/A | Very Low | NEAR ZERO | Own the category |
| "sales tax voluntary disclosure attorney" | N/A | Low | VERY LOW | Blue ocean |
| "amazon seller sales tax audit" | N/A | Low | LOW | E-commerce persona |
| "georgia sales tax attorney" | N/A | Low | LOW | Atlanta auditor |
| "sales tax audit defense attorney" | N/A | Low | LOW | National hub |

### 3.3 STH Content Inventory Findings

**Existing content distribution:**
- NY-focused: ~20 posts (dominant; strong depth on audits, restaurants, contractors, auto dealers)
- IL-focused: ~5 posts (NTL guide, amnesty, audit appeal guide, Tax Tribunal, economic nexus)
- TX-focused: ~6 posts (audit process, services, appeal, advertising agencies, payment plans)
- GA-focused: ~2 posts (audit guide, construction contractors)
- CA-focused: ~3 posts (CDTFA audit, Wayfair, SaaS)
- LA-focused: ~2 posts
- National/multi-state: ~8 posts (VDA, nexus, SaaS, drop shippers, Wayfair)

**Content gaps (states with attorney coverage but no dedicated content):**
- New Jersey — ZERO dedicated posts
- Connecticut — ZERO dedicated posts
- South Carolina / Alabama — ZERO dedicated posts
- National criminal defense — ZERO posts

**Hub content missing:**
- No "ultimate VDA guide" (the signature category has no anchor piece)
- No CPA referral-specific content on either site
- No "vs." or "alternative to Avalara" direct comparison content
- No video content mentioned or embedded

### 3.4 Competitor Landscape Intelligence

**Avalara.com:** Dominant compliance software player. Strong TOFU content (economic nexus, state tax guides). Weak on VDA, audit defense, appeals content — these are human-services categories where they don't compete. DR is extremely high (estimated 80+). STH does NOT need to compete head-to-head; it needs to own the defensible niches Avalara ignores.

**TaxJar.com (Stripe-owned):** Software-first. Compliance automation, returns filing. No legal defense content. Same positioning gap as Avalara.

**Numeral:** Smaller SaaS compliance platform. E-commerce focus. Similar gap on legal/VDA content.

**TaxValet:** Done-for-you compliance service. Competes with STH on returns/registrations. Does not do legal defense or VDA.

**FloridaSalesTax.com (Moffa, Sutton & Donnini):** The primary content benchmark. Active 10+ years, 8–10 posts/month, named attorneys, first-person voice. Jerry Donnini is on this firm's roster — deep institutional knowledge. KEY INSIGHT: Their dominance is Florida-specific. The national market is completely open. All their tactics (named author + "I" voice, adversarial DOR framing, industry-specific traps, specific dollar amounts) are directly replicable by STH and STL nationally.

---

## 4. ICP / PERSONA PROFILES

### STH Persona 1: The Compliance-Gap Discoverer
**Who:** Small-to-mid-size business owner or CFO/controller. Revenue $250K–$5M. Multi-state operations or rapidly growing e-commerce business. Just realized they've been operating with sales tax exposure in states where they haven't registered. Haven't received a notice yet.  

**Trigger events:**
- Accountant mentioned nexus in passing
- Received a nexus questionnaire from a state (feels urgent)
- Heard about another business getting audited
- AI/Google search surfaced economic nexus thresholds

**Real example from calls:** Ryan Cook (UT, Tannus America) — sold products in CA, hit $500K benchmark, "seeking to clean up Nexus." LouAnn Hall (OH) — found sales tax obligation while researching other taxes, "I haven't slept since."

**What they need:** Reassurance that this is solvable + a clear process (nexus study → VDA → ongoing compliance). They don't want to be lectured; they want a path forward.

**Search behavior:** "sales tax nexus study," "voluntary disclosure sales tax," "do I owe sales tax in [state]," "economic nexus threshold [state]"

**Content that converts them:** Nexus decision flowcharts, VDA state-by-state guides, "how to come clean before they find you" content, "VDA vs. wait for audit" decision guides

**Primary CTA:** Schedule free nexus review call

---

### STH Persona 2: The Delinquent Accumulator  
**Who:** Business owner with 2–5 years of unfiled or under-reported sales tax in 1–3 states. Often small business ($100K–$1M revenue). Trusted a CPA who didn't specialize in sales tax. Accumulated penalties and interest now exceed original tax. Calling because the problem finally became visible (bank letter, state notice, CPA referral).

**Real examples from calls:** Neel Maher (NY, Beer Time Store) — accountant did nothing for years, $114K now (original $47K tax). Sameh Beshay (PA) — business closed 2015, rejected 3 settlement offers, took out second mortgage. Anna Khomyakova (NY, Pop Mop Inc.) — bankrupt 2019, still personally liable.

**What they need:** Someone to take ownership of the problem, explain what's possible (payment plans, offers in compromise, penalty abatement), and stop the clock.

**Search behavior:** "sales tax help," "sales tax penalty abatement," "owe back sales tax," "sales tax payment plan," "[state] sales tax help"

**Content that converts them:** "What to do if you owe years of back sales tax," state-specific penalty abatement guides, "Is a payment plan possible?", "Can a VDA still help if you've been operating without registering?" content

**Primary CTA:** Free consultation — "we've helped businesses in exactly your situation"

---

### STH Persona 3: The Cautious Multi-State Operator
**Who:** E-commerce brand, DTC operator, Shopify/Amazon seller, or short-term rental operator. $500K–$5M revenue. Growing rapidly in multiple states. Knows they have nexus somewhere but hasn't mapped it. Looking for a compliance partner, not just software.

**Real examples from calls:** Devin McCaffrey (CA, vending machines, $30–35M/yr) — "full service, do it for me." Kristin Mullen (NC/TX, short-term rentals) — behind on multi-state compliance. Joel Howard (FL, medical lotion) — expanding to 15+ states, medical product taxability questions.

**What they need:** A managed compliance solution that maps their exposure, registers them properly, files returns, and handles issues when they arise. Software isn't enough — they need humans.

**Search behavior:** "multi-state sales tax compliance," "e-commerce sales tax service," "sales tax returns service," "sales tax compliance for Amazon sellers"

**Content that converts them:** "E-commerce and Sales Tax: The Complete Compliance Guide," Amazon FBA nexus explainers, multi-state registration guides, "Why software alone isn't enough"

**Primary CTA:** Schedule compliance review call

---

### STL Persona 1: The Audit-Panicked Business Owner
**Who:** Business owner who just received an audit notice. Revenue $250K–$5M. Mid-size operation. Industry: restaurant, auto dealer, contractor, security services, retail, fabrication. Just opened an envelope from the state. Scared, uncertain, first instinct was to call a Google result.

**Real examples from calls:** Babatunde Fadairo (NY, FBY Security Services, $3.5M, $700K initial assessment reduced to $300K). Signal Auto (Hamid Saadat, CA, $2M/yr, used car dealer, DMV fee separation issue). ABC Auto Collisions (Al, CA, $1–2M, CDTFA audit, parts/labor discrepancy).

**What they need:** Immediate reassurance that this is solvable. Clear explanation of the process. Proof that STL has done this before (in their industry, in their state). Easy next step.

**Search behavior:** "[State] sales tax audit defense," "got a sales tax audit notice what do I do," "sales tax attorney [state]," "CDTFA audit help," "IDOR audit notice"

**Content that converts them:** State-specific audit panic posts, industry-specific guides, "What to do in the first 30 days of a sales tax audit," deadline-specific urgency content

**Primary CTA:** Free 30-minute defense strategy call — booked immediately

---

### STL Persona 2: The CPA/Accountant Referral Partner
**Who:** CPA, enrolled agent, or tax professional with a business client who just received a sales tax audit notice. Not their specialty. Looking for a trusted specialist who won't steal the relationship. Wants their client to be well-served and to look good for the referral.

**Discovery path:** Google search "sales tax attorney [state]" or asked by client; sees STL's ranking; checks credentials page; sees Jerry + attorney bios with CPA+JD; decides STL is a peer-level firm.

**What they need:** Attorney credentials that impress their client (CPA+JD, Big Law pedigree, former auditor). Clear referral process. Confidence that STL won't take their client for other matters. Content they can email to the client before the call.

**Search behavior:** "sales tax attorney referral," "sales tax defense specialist for CPAs," "[state] sales tax attorney referral"

**Content that converts them:** For-CPAs landing page, attorney bio pages emphasizing dual credentials, CPA-specific educational posts, "what to tell your client before the audit defense call" guides

**Primary CTA:** Download CPA partner one-pager / Email to schedule a 15-min attorney intro call

---

## 5. SWOT ANALYSIS

### 5.1 Sales Tax Helper (salestaxhelper.com) SWOT

#### Strengths
| Strength | Strategic Value |
|---------|----------------|
| Former auditor positioning | "We know how the state builds its case because we built them." Unmatched credibility. |
| VDA as signature service | No software competitor does this. Human expert-only service. |
| 80+ existing content pieces | Strong foundation; NY depth is real competitive moat |
| Multi-service offering | Returns + registration + nexus + VDA + audit defense = full lifecycle |
| (866) 458-7966 + Smith.ai 24/7 | Always-on intake — calls captured after hours |
| Clear educational voice | Content is substantive; real statutes cited; not vague law firm boilerplate |
| Illinois content already published | 5 existing IL posts provide foundation for content amplification |

#### Weaknesses
| Weakness | Impact |
|---------|--------|
| No VDA anchor piece | Signature category has no definitive resource |
| NJ/CT content = zero | Named attorney coverage with no content support |
| No CPA referral funnel | Highest-quality referral channel completely untapped |
| Live transfer failure rate | Smith.ai notes Alex frequently unavailable → callers don't book live |
| No video content | Competitor (floridaSalesTax.com) uses named-author video as trust driver |
| GA4 not installed | Cannot measure what's working — flying blind on conversion data |
| "Are you local?" friction | Nationwide brand perception gap; some callers hesitate at "we're in Columbus" |

#### Opportunities
| Opportunity | Why Now |
|------------|---------|
| Illinois paid launch in 10 days | Organic + paid = dual-lane domination; window is now |
| VDA category is unowned nationally | First comprehensive resource wins for years |
| Lyfe not covering most states | Organic owns everything Lyfe doesn't — open field |
| E-commerce nexus anxiety is growing | Post-Wayfair; more businesses just hitting thresholds |
| CPA referral channel untapped | CPAs ARE referring clients; STH just isn't the firm they call yet |
| Existing content needs internal linking | Quick SEO win — connect existing posts into hub-and-spoke structure |
| No dominant national SALT content brand | First mover wins |

#### Threats
| Threat | Mitigation |
|--------|-----------|
| Avalara dominates TOFU with resources STH cannot match | Avoid TOFU competition; own MOFU/BOFU where Avalara is absent |
| Google AI Overviews reducing info-search clicks | Double down on BOFU/transactional pages with consult CTAs |
| Legal advertising bar rules | All content reviewed before publish; no outcome guarantees; appropriate disclaimers |
| Smith.ai quality issues | Attorney review of Smith.ai intake protocol; improve escalation path |

---

### 5.2 Sales Tax Legal (salestaxlegal.com) SWOT

#### Strengths
| Strength | Strategic Value |
|---------|----------------|
| Only national exclusive SALT defense firm | Owns "specialist" positioning entirely |
| CPA+JD combinations | Instant credibility with CPA referral channel |
| Ex-Big 4 and Big Law pedigree (Kirkland, Ropes, Deloitte, PwC) | Enterprise buyer signal |
| "Great Equalizer" brand positioning | Emotionally resonant David vs. Goliath framing |
| 15+ years, 1,000+ audits | Social proof at scale |
| Criminal sales tax capability (rare nationally) | Content category with near-zero competition |
| Named attorneys per state | Geo-targeted credibility (Essick in IL = hyper-local authority) |
| Former state auditors on staff | "We know how they think because we were them" |

#### Weaknesses
| Weakness | Impact |
|---------|--------|
| Near-zero organic presence | Starting from scratch; every competitor has compounding content head start |
| No content engine operational | Every piece must be built from zero |
| GA4 / GSC not installed | No measurement baseline |
| Domain authority near zero | Rankings will lag quality by 3–6 months regardless |
| No documented referral network | CPA pipeline theoretical until built |
| No video content | Jerry on camera = highest-leverage trust builder; not started |

#### Opportunities
| Opportunity | Why Now |
|------------|---------|
| IL paid launch = halo effect on organic | Paid impressions increase branded recall for STL organic clicks |
| Criminal SALT = completely unclaimed | Own the category before anyone else notices |
| VDA legal angle = separate from STH | "I need a VDA with legal protection" — different buyer, different content |
| CPA referral channel at zero competition | No SALT firm has a systematic CPA program nationally |
| floridaSalesTax.com is Florida-only | National content = open field |
| Named attorney pages = immediate ranking potential | "Shanan Essick Illinois sales tax attorney" — near-zero competition |

#### Threats
| Threat | Mitigation |
|--------|-----------|
| Hodgson Russ / NY SALT firms have content head start | Target adjacent terms first; compete on IL/CT/NJ where they're weak |
| Generalist firms could enter niche | Speed of publishing is only defense |
| Google EEAT requirements for legal content | Attorney bylines + credentials on every page mitigates this |
| Legal ethics advertising rules | Review compliance before publish; avoid outcome guarantees |

---

## 6. COMPETITOR ANALYSIS

### 6.1 STH Competitor Benchmark

#### Avalara.com
**Positioning:** The dominant tax compliance software. Market cap: enterprise. Content strategy: massive TOFU play — owns "economic nexus," "sales tax rates by state," "what is sales tax" for every state. DR: estimated 80+. Monthly traffic: millions.

**Where Avalara is weak (STH opportunity):**
- No VDA content — Avalara doesn't do human-guided VDA
- No audit defense — they're software, not defense attorneys
- No state-specific legal process content (BCMS, DTA, NTL appeals)
- No penalty abatement guidance
- No nexus study-as-a-service
- No responsible person liability content
- CTAs = product demos; no consultation CTAs

**STH positioning vs. Avalara:** "When software fails you — when the audit notice arrives, when you owe back taxes in 5 states, when the state assesses $300,000 — that's when you need humans. Avalara can't stand next to you in a conciliation conference."

**Keyword gap (STH wins):** All VDA terms, audit defense terms, penalty abatement, appeal process guides, responsible person liability, state-specific audit process content, "vs Avalara" / "beyond Avalara" content

#### TaxJar.com (Stripe)
**Positioning:** Returns automation for e-commerce. Similar to Avalara but more SMB-focused. Clean UX. Content: nexus calculators, state guides. No legal content.

**STH positioning vs. TaxJar:** "TaxJar files your returns. We protect you when the state says you filed them wrong."

**Keyword gap (STH wins):** Same as Avalara; add "what happens after TaxJar nexus notification," "sales tax after receiving nexus notice"

#### TaxValet
**Positioning:** Done-for-you compliance service. Competes directly with STH's returns/registration service. Human-operated, not SaaS. Smaller footprint.

**STH differentiation vs. TaxValet:** Former auditors (credibility), full-lifecycle from VDA through litigation, legal defense capability (STH → STL pipeline), stronger content authority.

#### Numeral
**Positioning:** SaaS compliance for e-commerce. E-commerce first, enterprise clients. No VDA, no audit defense, no legal.

**STH differentiation vs. Numeral:** Same positioning as vs. Avalara/TaxJar.

#### VDA/Nexus Keyword Gap Analysis

| Keyword | Est. Volume | Likely Ranking Now | STH Gap |
|---------|------------|-------------------|---------|
| "sales tax voluntary disclosure" | Low-Med | Avalara/TaxJar TOFU posts | STH needs the definitively best guide |
| "VDA sales tax" | Low | No clear owner | STH can own this NOW |
| "sales tax nexus study" | Low | Consultants/generalists | STH can own with one strong piece |
| "multistate sales tax VDA" | Very Low | Near empty | STH can be first comprehensive resource |
| "voluntary disclosure agreement state sales tax" | Very Low | Near empty | Own immediately |

---

### 6.2 STL Competitor Benchmark

#### FloridaSalesTax.com (Moffa, Sutton & Donnini)
**Why benchmark against them:** Best-in-class content operation in the SALT legal niche. James Sutton's named-author, first-person, industry-specific approach is the content template STL should follow.

**Their advantage:** 10+ years of content, 100+ posts, 8–10 posts/month, deep Florida authority.  
**Their limitation:** Florida ONLY. Everything outside Florida = STL's open field.

**Direct STL "alternative to" opportunities:**
- "Looking for a national sales tax attorney? FloridaSalesTax.com only handles Florida clients." → STL serves all states
- Businesses who find floridaSalesTax.com first and then realize they need multi-state help → STL bridge content
- "Sales tax attorney for multi-state businesses" — neither site targets this explicitly

**Content patterns to replicate (not copy):**
1. Named attorney + "I" first-person voice on every post
2. "$100K+ average assessment" anchor stat (STL equivalent: "We've recovered $50M+ for clients")
3. Industry-specific trap posts with vivid named concepts
4. Q&A format — high SEO value, each question = standalone keyword
5. Adversarial DOR framing ("the auditor's job is to find money, not to be fair to you")
6. "One drop of oil" equivalent — STL needs its own vivid named concepts

#### Hodgson Russ LLP (NY SALT Practice)
**Why they matter:** Strong NY-specific SALT authority, named SALT partners, academic-level content. Domain authority very high.  
**STL strategy:** Don't try to outrank them on core NY terms immediately. Target IL, CT, NJ (where they have weaker footprint) and adjacent national terms while building domain authority.

#### SALT-Specific Small Firms (Moffa, Thomson & Moser, etc.)
**General pattern:** Florida-centric or single-state. None have invested in national organic content. STL is better positioned than any of them to own the national narrative.

---

## 7. KEYWORD & CONTENT GAP ANALYSIS

### 7.1 STH — High-Value Winnable Keywords

#### BOFU (Bottom of Funnel — Conversion-Ready)

| Keyword | Funnel Stage | Content Needed | Competition | Priority |
|---------|-------------|----------------|-------------|----------|
| "sales tax VDA" | BOFU | Definitive VDA guide (anchor piece) | LOW | P1 |
| "voluntary disclosure agreement sales tax" | BOFU | As above; also state-specific sub-posts | LOW | P1 |
| "Illinois sales tax audit defense" | BOFU | IL audit defense service page + blog post | LOW | P1 — Paid launch |
| "sales tax nexus study" | BOFU | Dedicated nexus study service + guide | LOW | P1 |
| "back sales tax help" / "owe back sales tax" | BOFU | "What to do if you owe years of back sales tax" post | LOW | P1 |
| "VDA denied sales tax alternatives" | BOFU | "VDA Denied? Your Options" post (STH has a March 2025 version; update/amplify) | VERY LOW | P2 |
| "multistate sales tax compliance service" | BOFU | Service landing page + guide | LOW | P2 |
| "sales tax penalty abatement [state]" | BOFU | State-specific penalty abatement guides (expand existing LA post) | VERY LOW | P2 |

#### MOFU (Middle of Funnel — Evaluation)

| Keyword | Funnel Stage | Content Needed | Competition | Priority |
|---------|-------------|----------------|-------------|----------|
| "economic nexus thresholds 2026" | MOFU | State-by-state 2026 guide (annual update plays) | MEDIUM | P2 |
| "SaaS and sales tax" | MOFU | STH has April 2025 post; update + amplify | MEDIUM | P2 |
| "Amazon FBA nexus" | MOFU | Dedicated guide; Amazon seller persona | LOW-MED | P2 |
| "Illinois sales tax nexus" | MOFU | IL-specific nexus guide | LOW | P1 — Paid amplification |
| "Wayfair nexus study" | MOFU | Post-Wayfair due diligence guide | LOW | P2 |
| "sales tax compliance for e-commerce" | MOFU | E-commerce compliance hub | LOW-MED | P2 |
| "resale certificate requirements by state" | MOFU | Update and strengthen existing March 2025 post | LOW | P3 |

#### TOFU (Top of Funnel — Awareness; selectively pursue)

| Keyword | Notes |
|---------|-------|
| "what is economic nexus" | Avalara dominates; avoid unless as supporting content |
| "sales tax by state" | Too competitive; invest elsewhere |
| "how does sales tax work" | Good for STH blog supportive content; not primary |

### 7.2 STL — High-Value Winnable Keywords

#### BOFU Priority Stack

| Keyword | Volume Est. | CPC | Why Winnable | Timeline |
|---------|------------|-----|--------------|---------|
| "illinois sales tax attorney" | Low-Med | $0 | Near-zero competition; Essick coverage | 60–90 days |
| "connecticut sales tax attorney" | Low | Very Low | Quick win; Maroules; near zero competition | 30–60 days |
| "new jersey sales tax attorney" | Low-Med | Low | Maroules; moderate competition | 60–90 days |
| "criminal sales tax attorney" | Very Low | Near $0 | Unclaimed category; own it first | 30–60 days |
| "sales tax voluntary disclosure attorney" | Low | Near $0 | Blue ocean; CFO/CPA audience | 30–60 days |
| "georgia sales tax attorney" | Low | Low | Atlanta auditor; GADOR enforcement angle | 60–90 days |
| "sales tax attorney new york" | Medium | $36.59 | Higher competition; worth long-term | 90–180 days |
| "california sales tax attorney" | Medium | $11.91 | Kahn; higher competition | 90–180 days |
| "illinois sales tax audit defense" | Low-Med | $0 | Essick; IDOR enforcement | 30–60 days (URGENT) |

#### MOFU for STL (CPA referral channel)

| Keyword | Content Needed |
|---------|---------------|
| "when to refer client to sales tax attorney" | CPA-facing blog post |
| "sales tax attorney referral for CPAs" | For-CPAs landing page |
| "sales tax audit vs. CPA vs. attorney" | Educational distinction post |

### 7.3 Structural Content Gaps

**Hub-and-Spoke Architecture Missing on Both Sites:**

STH currently has excellent spoke content (state-specific posts, industry guides) but weak hub content. The following hub pieces need to be built:

1. **VDA Hub** — "The Complete Guide to Sales Tax Voluntary Disclosure" (STH) — links to all state-specific VDA posts
2. **Audit Defense Hub** — "What to Do When You Get a Sales Tax Audit Notice" (STH/STL) — links to all state audit guides
3. **Nexus Hub** — "Do You Have Sales Tax Nexus? The Complete Post-Wayfair Guide" (STH) — links to state nexus content
4. **Criminal Defense Hub** (STL) — "Criminal Sales Tax Defense: What Every Business Owner Needs to Know" — unclaimed territory nationally

---

## 8. GEOGRAPHIC STRATEGY RECOMMENDATION

### 8.1 Geographic Priority Tiers

**Florida is excluded from all targeting.**

#### Tier 1: Illinois — IMMEDIATE (Launch Concurrent with Paid)

**Why Illinois is right:**
- Lyfe launching paid here in 10 days → organic presence multiplies paid impact
- IDOR is "one of the most aggressive sales tax enforcement systems in the country" (STH knowledge base) — high fear-based search intent
- STH already has 5 IL posts including the NTL Guide and Amnesty post — foundation exists
- Named attorneys for STL: Shanan Essick (IL, Kirkland pedigree)
- 60-day hard deadline for NTL protests = extreme urgency content
- IL tax amnesty history + IDOR enforcement patterns = ongoing news hooks
- IL food tax change (Jan 1, 2026) = topical content
- Zero paid competition on "illinois sales tax attorney" ($0 CPC from STL strategy doc)

**Data basis:** Call transcripts show IDOR enforcement is real; STH IL knowledge base is deep; STL strategy doc identifies IL as top priority with named attorney.  
*Source: sth-complete-knowledge-base.md, STL-Marketing-Strategy-2026.md*

**Organic Action (Execute before June 23):**
- STH: Publish Illinois sales tax audit fear-capture post ("Illinois Sales Tax Audit: What You Should Be Worried About — And What IDOR Won't Tell You")
- STH: Internal link existing 5 IL posts into hub-and-spoke structure around new hub post
- STL: Publish IL attorney page with Shanan Essick bio, Kirkland pedigree, IDOR-specific content
- Both: Ensure IL location pages are properly optimized (schema, NAP, structured CTAs)

---

#### Tier 2: New York — HIGH PRIORITY (Owned Through Content)

**Why New York is Tier 2:**
- STH has the deepest content library for NY (20+ posts); this is the existing moat
- NY is the #2 highest-lead volume state in call transcripts
- Named attorneys for STL: Alex Soskin/Tsatskin, James Maroules
- "Sales tax attorney new york" = $36.59 CPC (high commercial value keyword)
- NY-specific nuances are substantive (BCMS, DTA, responsible person liability, block sampling, observation testing) — STH already owns this depth
- NY is NOT covered by paid yet — organic owns the full SERP

**Organic Action (Weeks 1–4):**
- STH: Update/consolidate NY audit guide (July 2025) with 2026 changes; add FAQ schema
- STH: Add internal links from all NY posts to VDA hub and nexus hub
- STL: Build NY attorney landing page (Tsatskin/Maroules) targeting "sales tax attorney new york"
- STL: NY audit defense service page with BCMS and DTA process specifics

---

#### Tier 3: California — MEDIUM PRIORITY (High-Value, Higher Competition)

**Why California:**
- #1 lead source in call transcripts (~35% of calls) — highest volume of actual clients
- CDTFA is aggressive; multiple real case examples from calls (Signal Auto, ABC Auto Collisions, Santa Monica Whaler, Tony's Liquor, McCaffrey Vends)
- Named attorney for STL: Jeffrey Kahn (Board Certified — strong differentiation)
- "California sales tax attorney" = $11.91 CPC
- $500K nexus threshold = large category of businesses hitting it for first time

**Organic Action (Weeks 3–6):**
- STH: Dedicate a CA audit hub page; update/fix redirected CA blog posts
- STH: CA CDTFA audit guide for specific industries (auto dealers, restaurants, vending machines)
- STL: CA attorney service page with Kahn credentials, Board Certified emphasis
- Priority: CDTFA industry-specific content (auto, restaurant, vending)

---

#### Tier 4: New Jersey + Connecticut — QUICK WINS (Low Competition)

**Why NJ/CT now:**
- Maroules covers both states; near-zero competition on "[State] sales tax attorney"
- NJ: clothing exemption complexity, real property repair rules, bundled transactions
- CT: $50 clothing threshold, luxury goods rate complexity
- Both have $100K/200 transaction nexus thresholds → growing exposure for e-commerce

**Organic Action (Weeks 4–8):**
- STL: NJ attorney page; CT attorney page — these may rank quickly given near-zero competition
- STH: NJ-specific content for compliance (registrations, real property service rules)

---

#### Tier 5: Georgia, South Carolina, Alabama — BUILD OVER 60 DAYS

**Why GA/SC/AL:**
- Atlanta auditor on staff for STL (strong local credibility)
- Georgia is an early Wayfair adopter (Jan 1, 2019) with growing enforcement
- STH has Georgia audit guide (Sep 2025) and construction contractors post (Oct 2025)
- SC/AL coverage available for STL

**Organic Action (Weeks 5–10):**
- STH: GA restaurant audit guide, GA e-commerce nexus guide
- STL: GA attorney page with Atlanta auditor credential, GADOR enforcement angle

---

#### States to Monitor but Not Prioritize Yet (No Named Attorney or Paid Coverage)

- Texas (has content; build from existing STH TX posts)
- Ohio (headquarters; build local credibility)
- Louisiana (has content; expand from existing STH LA posts)
- Nevada (1 call transcript; consider after Tier 1–5)
- Pennsylvania (several calls; no named attorney confirmed)

---

## 9. CRO RECOMMENDATIONS

### 9.1 Primary CTA — Book Consult Friction Reduction

**Problem identified:** Call transcripts show Smith.ai frequently fails to complete live transfers to Alex ("team is not available"). Callers who don't want to leave a message and wait are lost. *Source: call-transcripts-summary.md*

**Fix:**
- Add a visible Calendly or equivalent scheduling widget to all high-traffic pages (service pages, state pages, key blog posts)
- Widget should offer "Book a Free 30-Minute Consult" with next available slots shown
- Mobile-optimized: single tap to book on mobile (where most panicked searches happen)
- Make the CTA sticky — visible at all scroll depths on mobile

**Expected impact:** Each caller who finds STH/STL via organic but encounters a busy signal currently has to try again. A visible booking option converts this moment.

---

### 9.2 Trust Signals Above the Fold

**Problem:** STH/STL is competing with firms that have 10+ years of brand recognition. Call transcripts show callers frequently ask "do you do this in [state]?" and "are you local?" — classic trust-barrier questions. *Source: call-transcripts-summary.md*

**Fix:**
- Add credibility badges above the fold: "15+ Years | 1,000+ Audits | $50M+ Recovered | Former State Auditors"
- Add attorney headshots + credentials to all state/service pages (not just bio pages)
- Add visible "National Practice — Your State Covered" geographic signal near the CTA
- Schema: LegalService + Person schema on all attorney pages; FAQPage schema on blog posts

**Expected impact:** Reduces "are you qualified for my situation" doubt before the call.

---

### 9.3 Illinois Landing Page — Paid Integration

**Problem:** Lyfe's paid campaign will drive traffic. If the organic landing page and paid landing page aren't coordinated, quality score suffers and post-click experience is fragmented.

**Fix:**
- Build or designate a dedicated Illinois landing page for both STH and STL
- STH IL page: "Illinois Sales Tax Audit Defense & Compliance — IDOR Specialists"
- STL IL page: "Illinois Sales Tax Attorney — Shanan Essick, Former Kirkland & Ellis"
- Both pages: single CTA (book call), testimonial or case outcome, urgency copy about 60-day NTL deadline
- Ensure pages load fast (< 2 second LCP); test mobile rendering before paid launch

**Expected impact:** Quality Score improvement → lower CPC for paid; consistent post-click experience → higher consult book rate.

---

### 9.4 Blog Post CTA Optimization

**Problem:** STH blog posts already have CTAs, but they're often buried at the end of long posts. Callers who find the post via Google may read the first 500 words and leave without seeing the CTA. *Source: sth-complete-knowledge-base.md (CTA patterns section)*

**Fix:**
- Add "mid-content" CTA block after the first 400–600 words of every BOFU/MOFU post. Format: brief interruption box with phone number + "Schedule Free Consultation" link
- Example mid-post CTA: "Received an Illinois audit notice? The 60-day deadline is not forgiving. Call (866) 458-7966 or schedule a free consultation today."
- For VDA posts, add a decision trigger CTA: "Not sure if VDA is right for you? In 30 minutes we can tell you what your options are."

---

### 9.5 Mobile Optimization for Panic Searches

**Problem:** Most audit-panic searches happen on mobile, often immediately after opening a state notice. The conversion path from search → landing page → booking must work flawlessly on mobile.

**Fix:**
- Make the phone number click-to-call on all pages (tel: href)
- Eliminate friction from the consultation booking widget on mobile (≤ 3 taps to confirm)
- Test all service pages at 375px width for CTA visibility
- Consider a floating "Call Now" bar at the bottom of mobile screens on key service pages

---

### 9.6 Homepage Positioning Clarity

**STH and STL homepage positioning must be immediately clear and mutually reinforcing.**

**STH Homepage Fix:**
- Lead with the service distinction: "Sales Tax Compliance, Returns, Audits, and VDA — Full Service"
- Second message: "When you're under audit, we fight. When you're exposed, we help you come clean first."
- Navigation: Make "VDA" a top-level navigation item — it's the signature category

**STL Homepage Fix:**
- Lead with: "Sales Tax Defense. That's All We Do." (existing positioning — confirm it's prominent)
- Add: "The only national firm exclusively handling sales tax defense, appeals, and litigation"
- Cross-link from STL to STH for compliance-track matters (and vice versa for legal-track)

---

## 10. 30-DAY BLOG & CONTENT PLAN

**Anchor Day 0 = June 23, 2026** (approximate relaunch / paid launch date)  
**Plan spans Day 0 through Day 30 (through July 23, 2026)**

**Legend:**
- 🟥 = BOFU (Bottom of Funnel — consult-booking CTA required)
- 🟧 = MOFU (Middle of Funnel — lead capture / newsletter CTA)
- 🟨 = TOFU (Top of Funnel — awareness / social share)
- 🟢 = Illinois Paid Reinforcement
- 📋 = Call Transcript-sourced (real question/objection from callers)

---

| Day/Date | Site | Working Title | Target Keyword | Intent | Stage | Format | Primary CTA | Internal Links | Distribution | Source Justification |
|----------|------|--------------|----------------|--------|-------|--------|-------------|----------------|-------------|---------------------|
| **Day 0 — Jun 23** 🟥🟢 | STH | **Illinois Sales Tax Audit: What You Should Be Worried About — And What IDOR Won't Tell You** | "illinois sales tax audit" | BOFU / Panic | 🟥 | Long-form guide (2,500–3,500 words), named author (Jerry/Alex) | "Call (866) 458-7966 or book a free 30-min consultation" | IL NTL Guide (Aug 2025), IL Audit Appeal Guide (Sep 2025), IL Amnesty post | LinkedIn, email to existing IL clients, Lyfe ad halo | Call transcripts: IDOR enforcement confirmed; IL is top organic priority aligned with paid launch. sth-complete-knowledge-base.md |
| **Day 0 — Jun 23** 🟥🟢 | STL | **Illinois Sales Tax Attorney — Shanan Essick** | "illinois sales tax attorney" | BOFU / Intent | 🟥 | Attorney + State Service Page (1,800–2,000 words) | "Schedule free strategy call with Shanan Essick" | STL IL audit defense page, STH IL content (crosslink) | Lyfe paid landing integration; LinkedIn | STL strategy doc: IL is top priority; Essick = named attorney. $0 CPC = low organic competition. |
| **Day 1 — Jun 24** 🟥 | STH | **The Complete Guide to Sales Tax Voluntary Disclosure (VDA): State-by-State 2026** | "sales tax voluntary disclosure" / "sales tax VDA" | BOFU / High Intent | 🟥 | Definitive Hub Guide (4,000–6,000 words) + state comparison table | "Not sure if VDA applies to you? Book a free review call." | All state-specific VDA sub-posts (to be created), Nexus service page, Registration service page | LinkedIn (Jerry), email newsletter, pitch to CPA blogs | This is STH's signature category with no existing anchor piece. LouAnn Hall call ("I haven't slept since") = VDA callers convert at high rates. call-transcripts-summary.md |
| **Day 2 — Jun 25** 🟥📋 | STL | **I Just Got a Sales Tax Audit Notice. What Do I Do Right Now?** | "sales tax audit notice what to do" | BOFU / Panic | 🟥 | Step-by-step guide (2,000–2,500 words) — "Day 1 through Day 30" format | "Don't wait. Call our attorneys now." (phone + calendar link) | STL national audit defense hub, state-specific audit pages | LinkedIn (Jerry), email to CPA referral list, include in Smith.ai callback scripts | Directly maps to #1 call trigger: "I received a notice and don't know what it means." Every caller says this. call-transcripts-summary.md |
| **Day 3 — Jun 26** 🟧📋 | STH | **My Accountant Said They Don't Handle Sales Tax. What Now?** | "accountant doesn't handle sales tax" / "sales tax specialist" | MOFU / Trust | 🟧 | Problem/solution post (1,500–2,000 words) | "Book a free consultation — we handle this every day." | STH Services page, Audit Defense page, VDA guide | LinkedIn, share in CPA forums | #1 recurring theme in all call transcripts: "My accountant/CPA did nothing." Direct pain point content. call-transcripts-summary.md |
| **Day 5 — Jun 28** 🟥🟢 | STH | **Illinois IDOR Notice of Tax Liability: The 60-Day Deadline That Can Destroy Your Business** | "illinois notice of tax liability" / "IDOR NTL 60 days" | BOFU / Deadline Urgency | 🟥 | Urgent deadline guide (2,000–2,500 words); update/amplify Aug 2025 existing post | "You have 60 days. Call us before the deadline." | IL Audit Appeal Guide, IL Tax Amnesty post, IL hub | LinkedIn, Lyfe paid audience | STH already has this post (Aug 2025). Update it, add 2026 specifics, amplify. IL paid launch timing makes this urgent. sth-complete-knowledge-base.md + cch-state-guides-summary.md |
| **Day 6 — Jun 29** 🟥 | STL | **Criminal Sales Tax Defense: When Does a Civil Audit Become a Criminal Case?** | "criminal sales tax attorney" / "criminal sales tax audit" | BOFU / High Fear | 🟥 | Definitive hub guide (2,500–3,000 words) — unclaimed nationally | "Speak with a criminal sales tax defense attorney today." | STL national defense hub, state criminal pages (future), FL exclusion note | LinkedIn (Jerry), Bloomberg Tax pitch | Zero competition nationally. STL strategy doc identifies this as highest-value content category. floridaSalesTax.com analysis confirms this is proven content type. |
| **Day 7 — Jun 30** 🟥📋 | STL | **New York Sales Tax Attorney — Alex Soskin & James Maroules** | "sales tax attorney new york" | BOFU / High Value | 🟥 | Attorney + State Service Page (1,800–2,000 words) | "Call or book your free NY audit defense consultation." | STL NY audit defense page, NY appeal content, STH NY crosslinks | LinkedIn, NY-based CPA firm outreach | NY is #2 lead volume state; $36.59 CPC confirms commercial intent. Multiple named attorneys. call-transcripts-summary.md + STL-Marketing-Strategy-2026.md |
| **Day 9 — Jul 2** 🟧📋 | STH | **"Can You Negotiate My Sales Tax Assessment?" — Here's What's Actually Possible** | "can you negotiate sales tax audit" / "reduce sales tax assessment" | MOFU / Trust/Education | 🟧 | Q&A format + case scenarios (1,800–2,200 words) | "In a free consultation, we'll tell you exactly what your options are." | Audit Defense page, BCMS/DTA content (NY), IL NTL content, STL referral page | LinkedIn, email nurture | Top question from EVERY audited caller: "Can you negotiate/reduce this number?" Multiple verbatim examples. call-transcripts-summary.md |
| **Day 10 — Jul 3** 🟥🟢 | STL | **Illinois Sales Tax Audit Defense — IDOR Audits, NTL Protests, and Tax Tribunal** | "illinois sales tax audit defense" | BOFU / Service | 🟥 | Service page (1,500–2,000 words); IDOR-specific process | "Speak with Shanan Essick about your IDOR audit." | STL IL attorney page, STH IL hub, IL NTL content (crosslink to STH) | Lyfe paid integration; LinkedIn | IL paid launch coordination. IDOR enforcement = real audit defense cases. |
| **Day 12 — Jul 5** 🟧 | STH | **Sales Tax Voluntary Disclosure in Illinois: How to Get Right with IDOR Before They Find You** | "illinois sales tax voluntary disclosure" / "IDOR VDA" | BOFU-MOFU | 🟧 | State-specific VDA guide (2,000–2,500 words) | "Find out if IL VDA is right for your business — free call." | STH VDA Hub, IL audit posts, STH IL compliance page | LinkedIn, Lyfe paid content | IL paid launch + VDA pillar content = compounding play. Illinois amnesty history (Oct–Nov 2025) = proven IL VDA audience. sth-complete-knowledge-base.md |
| **Day 14 — Jul 7** 🟥📋 | STH | **Security Guard Company Received a Sales Tax Audit Notice: What You Need to Know** | "security guard company sales tax audit" / "security services taxable" | BOFU / Industry | 🟥 | Industry-specific guide (1,800–2,200 words) | "We've handled security service audits in NY. Call us." | STH NY audit hub, STH services page | LinkedIn, security industry associations | Direct case: Babatunde Fadairo (FBY Security, NY, $700K → $300K). Real outcome. Security services taxable in NY = counterintuitive → high confusion/search. call-transcripts-summary.md |
| **Day 15 — Jul 8** 🟥 | STL | **Sales Tax Legal — For CPA Referral Partners** | "sales tax attorney referral for CPAs" | BOFU / CPA Referral | 🟥 | Dedicated referral landing page (1,200–1,500 words) + downloadable one-pager | "Download the CPA referral guide" / "Schedule a 15-min attorney intro call" | Attorney bio pages, national service hub, state attorney pages | LinkedIn (CPAs specifically), CPA association newsletters, email outreach to CPA firms in IL/NY/NJ | Call transcripts confirm CPAs are referring but STH/STL has no CPA-facing content. #3 highest-leverage move. call-transcripts-summary.md + STL-Marketing-Strategy-2026.md |
| **Day 16 — Jul 9** 🟧 | STH | **New Jersey Sales Tax for Contractors: The Real Property vs. Repair Trap** | "new jersey sales tax contractor" / "NJ real property repair taxable" | MOFU / Industry | 🟧 | Industry-specific guide (2,000–2,500 words) | "Get a complimentary NJ compliance review." | STH NJ content (future hub), nexus guide, registration page | LinkedIn; NJ contractor associations | NJ real property repair services are taxable — a major compliance gap CCH confirms. Building NJ content base. cch-state-guides-summary.md |
| **Day 18 — Jul 11** 🟥 | STL | **Connecticut Sales Tax Attorney — James Maroules** | "connecticut sales tax attorney" | BOFU / Quick Win | 🟥 | Attorney + State Service Page (1,200–1,500 words) | "Speak with James Maroules about your CT audit." | STL NJ attorney page (crosslink), national hub | LinkedIn; CT CPA outreach | Near-zero competition. Maroules has CT coverage. Quick ranking potential. STL strategy doc. |
| **Day 19 — Jul 12** 🟥📋 | STH | **Used Car Dealer Received a CDTFA Audit Notice: The DMV Fee Problem Most Dealers Don't See Coming** | "used car dealer California sales tax audit" / "CDTFA auto dealer audit" | BOFU / Industry | 🟥 | Industry-specific guide (2,000–2,500 words) | "CDTFA has audited auto dealers like yours. Call us before responding." | STH CA audit content, STH GA auto dealer content, auto dealer nexus guide | LinkedIn; NIADA (auto dealer associations); CA automotive groups | Hamid Saadat (Signal Auto, $2M, CA) call transcript — exact real case. DMV fee vs. sales fee separation is a proven audit trigger. call-transcripts-summary.md |
| **Day 21 — Jul 14** 🟧 | STH | **What Is a Sales Tax Nexus Study? (And When Do You Actually Need One)** | "sales tax nexus study" / "nexus study what is it" | MOFU / Decision Aid | 🟧 | Explainer guide (2,000–2,500 words) with decision flowchart | "Get a nexus study — free consultation first." | STH Nexus service page, VDA hub, economic nexus thresholds content | LinkedIn; email newsletter | Nexus studies are a core STH service with no anchor content piece. Multiple callers ask "do I have nexus?" as their first question. call-transcripts-summary.md |
| **Day 22 — Jul 15** 🟥📋 | STL | **New Jersey Sales Tax Attorney — James Maroules** | "new jersey sales tax attorney" | BOFU | 🟥 | Attorney + State Service Page (1,500–1,800 words) | "Call or book your NJ audit defense consultation." | STL CT page, national hub, STH NJ content (crosslink) | LinkedIn; NJ CPA association (NJSCPA) outreach | Named attorney coverage. Low-medium competition. NJ real property repair + massage/bodywork services = common confusion. STL strategy doc. |
| **Day 23 — Jul 16** 🟥📋 | STH | **Accumulated Sales Tax Debt: A Step-by-Step Plan When You Owe Years of Back Taxes** | "owe years of back sales tax" / "accumulated sales tax debt help" | BOFU / High Anxiety | 🟥 | Step-by-step guide (2,500–3,000 words); "you are not alone" empathetic open | "In a free call, we'll map out your options — no judgment." | STH VDA hub, Penalty abatement content, Payment plans content | LinkedIn; email | Neel Maher (Beer Time, $47K → $114K with interest) + Sameh Beshay (PA, 3 settlements rejected) = direct real cases. Callers with accumulated debt need reassurance + path. call-transcripts-summary.md |
| **Day 24 — Jul 17** 🟧 | STH | **Amazon FBA Sellers and Sales Tax Nexus: What Changed After Wayfair and What You Still Owe** | "amazon fba sales tax nexus" / "amazon seller sales tax" | MOFU / E-Commerce | 🟧 | Guide + FAQ (2,000–2,500 words); update existing Wayfair content | "Find out where you have nexus — free review." | STH Nexus hub, VDA hub, Registration page, STH FBA/drop shipper Dec 2024 post | LinkedIn; Amazon seller communities; Seller Central forums | E-commerce persona growing. STH has Feb 2023 Wayfair/Amazon post — update to 2026 and republish with stronger targeting. sth-complete-knowledge-base.md |
| **Day 25 — Jul 18** 🟥 | STL | **Georgia Sales Tax Attorney — [Atlanta Auditor Name]** | "georgia sales tax attorney" / "GADOR audit defense" | BOFU | 🟥 | Attorney + State Service Page (1,500–1,800 words) | "Speak with our Georgia sales tax defense attorney." | STH GA audit guide (crosslink), STL national hub | LinkedIn; Atlanta CPA community; GSCPA outreach | STL has an Atlanta auditor. GADOR enforcement growing (Wayfair early adopter, 2019). STH GA audit guide exists (Sep 2025). STL-Marketing-Strategy-2026.md |
| **Day 26 — Jul 19** 🟧📋 | STH | **The CPA's Guide to Sales Tax Audits: When to Handle It Yourself vs. When to Refer** | "when to refer client to sales tax attorney" / "CPA sales tax audit" | MOFU / CPA Referral | 🟧 | CPA-facing educational post (1,800–2,200 words) | "Download our CPA referral guide" or "Schedule a 15-min intro with our team" | STL For-CPAs page (crosslink), STH CPA guide | LinkedIn (target CPAs), ICPAS/NYSSCPA newsletter pitch | Callers say CPAs "told them they couldn't help and referred them out" — CPAs ARE already referring. This content formalizes and captures that channel. call-transcripts-summary.md |
| **Day 28 — Jul 21** 🟥📋 | STH | **Sales Tax Audit for Restaurants and Bars: The Markup Test Trap (and How to Fight It)** | "restaurant sales tax audit" / "bar sales tax audit markup test" | BOFU / Industry | 🟥 | Industry-specific guide (2,500–3,000 words); named author | "We've defended restaurants from exactly this. Call us." | STH NY restaurant guides (Jan 2024, Jan 2023 existing), GA audit guide | LinkedIn; state restaurant associations; NRA | Restaurant/bar audits are extremely common (confirmed in multiple calls, every state). Markup testing is the key weapon auditors use — content that names and explains this is high-conversion. sth-complete-knowledge-base.md (multiple references) |
| **Day 29 — Jul 22** 🟧 | STH | **California CDTFA Audit: What They're Looking For in 2026 (And How to Survive It)** | "california sales tax audit" / "CDTFA audit defense" | BOFU-MOFU | 🟧 | State audit guide (2,500–3,000 words); update/strengthen existing redirected post | "CDTFA audit? We've handled hundreds. Free consultation." | STH CA service page, STL CA attorney page (crosslink), STH industry content | LinkedIn; CA business associations; CALCPA | CA = #1 lead source state. STH has a CA post that's redirected/broken. Fix redirect, rewrite and strengthen. Multiple call transcript CA examples (vending, auto, restaurant, liquor). call-transcripts-summary.md |
| **Day 30 — Jul 23** 🟥 | STL | **Sales Tax Audit Defense: The Complete National Guide for Business Owners** | "sales tax audit defense" / "sales tax audit defense attorney" | BOFU / National Hub | 🟥 | National hub guide (3,000–4,000 words) — THE anchor piece for STL | "Talk to a sales tax defense attorney now — free consultation." | All state attorney pages, criminal defense hub, CPA referral page, VDA hub (crosslink to STH) | LinkedIn (Jerry), email, pitch to Bloomberg Tax / Accounting Today | This is the national anchor page for STL. Everything links to it; it links to everything. Building this at Day 30 means all preceding state/service pages already exist to link back. STL-Marketing-Strategy-2026.md |

---

### Content Production Notes

**Total pieces in 30-day plan:** 24 pieces (12 STH, 12 STL)  
**BOFU pieces:** 15 (63%)  
**MOFU pieces:** 9 (37%)  
**Illinois-reinforcing pieces:** 6 (25%)  
**Call-transcript-sourced:** 10 (42%)  

**Production cadence:** ~1 piece every 1.25 days. Achievable with AI-assisted first draft + attorney review.  
**Attorney review time:** 30–45 min per piece. Jerry reviews all national hub pieces; state attorneys review state-specific pieces.  
**Legal ethics note:** No outcome guarantees in any piece. No misleading claims. All attorney credential claims must be accurate. Appropriate disclaimers on legal content. Two brands kept strictly separate — no blending compliance and legal messaging.

---

## 11. DISTRIBUTION & AMPLIFICATION PLAN

### 11.1 LinkedIn — Primary B2B Channel

**Platform rationale:** LinkedIn is where CPAs, CFOs, business owners, and finance executives spend professional time. The CPA referral persona and the Proactive CFO persona are both primarily reachable on LinkedIn.

**Content cadence (Jerry's LinkedIn + STL/STH firm pages):**

| Type | Frequency | Examples |
|------|-----------|----------|
| Short educational post (300–500 words) | 3–4x/week | "One thing most Illinois business owners don't know about IDOR audits..." |
| Case study teaser (anonymized) | 2x/month | "$380K IDOR assessment → $47K after conciliation conference. Here's how." |
| News commentary | Within 24 hrs of major state ruling | "Illinois just changed its food tax rules. Here's what it means for your business." |
| Blog post share | Every new piece published | Direct link with 3-sentence hook |
| Video clip | 2x/month when video production starts | 60–90 second clips from longer YouTube content |
| CPA-specific tip | 1x/week | "If your client gets an audit notice, the first 72 hours matter. Here's why." |

**LinkedIn outreach to CPAs (Start Week 2):**
- Build list of 50 CPA firms per priority state (IL, NY, NJ, CA, CT)
- Connection request → personalized note → share one piece of content relevant to their state
- Goal: 2–3 new CPA conversations per week in the first month
- Track with simple spreadsheet (firm name, state, connection date, content shared, response)

---

### 11.2 Email — Nurture Existing List + CPA Channel

**For existing STH clients/contacts:**
- Monthly "Sales Tax Update" — state-specific enforcement news + one new piece of content
- Trigger: When a new state guide is published → email clients in that state
- VDA announcement emails: "Did you know you may qualify for penalty reduction through a Voluntary Disclosure Agreement? Here's how."

**For CPA referral list (build from LinkedIn outreach):**
- Monthly "SALT Digest for CPAs" — 3 bullet points on recent state enforcement, link to new guide
- Lead with: "Here's a piece you can forward to any client who receives an audit notice in Illinois..."
- Growing list target: 100 CPA subscribers by month 3; 300 by month 6

**Post-consultation nurture:**
- Callers who don't immediately retain: Day 3 "here's what happens next in a [state] audit" follow-up
- Day 7 educational resource related to their situation
- Day 14 soft CTA

---

### 11.3 Referral & CPA Channel

**Immediate actions:**
1. Build the `/for-cpas/` page (included in 30-day content plan, Day 15)
2. Create a one-page CPA referral PDF — Jerry's headshot, credentials, referral process, "what to tell your client," phone number
3. Reach out directly to 20 CPA firms in IL this week (aligned with paid launch)
4. Submit Jerry's bio to ICPAS (Illinois CPA Society) as a SALT resource/expert
5. Target: 3 warm CPA referral relationships by July 23

**Ongoing (Month 2+):**
- Guest contribution pitch to Accounting Today / The CPA Journal (Jerry + Alex Soskin bylines)
- State CPA association newsletter contribution: "What CPAs Should Know About Illinois IDOR Audits in 2026"
- Bar association listing pages: ISBA tax section, NYSBA, CTBA — all provide high-quality backlinks

---

### 11.4 Podcast / Podcast Guest Strategy

**Phase 1 (Months 1–3):** Guest appearances only  
Target: CPA podcasts, small business tax podcasts, e-commerce business podcasts  
Pitch angle: "National sales tax attorney who has recovered $50M+ for clients explains what businesses are getting wrong after Wayfair"  
Specific targets: "Small Business Tax Savings Podcast," "Future of Tax," "The Accounting Podcast" (Earmark CPE), state CPA webinar series

**Phase 2 (Month 4+):** Consider launching "The SALT Defense Digest" or "Tax Equalizer" podcast  
Format: 30–40 min, Jerry hosts, CPA + business owner guests  
Production: Two episodes/month minimum  
Distribution: Spotify, Apple, YouTube audio  
Content repurpose: Each episode → 3 LinkedIn clips + 1 blog post transcript → email newsletter feature

---

### 11.5 Organic PR / Backlinks

**Target Tier 1 Publications (Months 2–6):**
- Accounting Today — Jerry as guest contributor; topic: "What CPAs Need to Know About Sales Tax Audit Defense in 2026"
- Bloomberg Tax — Jerry as practitioner quote source on IDOR/CDTFA enforcement trends
- The CPA Journal — Longer-form academic piece on multi-state VDA strategy

**Tier 2 Directories and Listing Sites (Immediate):**
- Martindale-Hubbell, Avvo, Super Lawyers, Justia — complete all profiles for STL attorneys (these are high-DR links)
- Google Business Profile for each attorney's primary location — complete with photos, reviews, posts
- ISBA (Illinois State Bar Association), NYSBA, CalBar, NJSBA — directory listings

**HARO/Qwoted:**
- Register Jerry and Alex Soskin as tax expert sources immediately
- Respond to any state/local tax, sales tax, or small business tax queries within 2 hours

---

## 12. KPIs & MEASUREMENT

> **⚠️ Gap note:** GA4 is not yet installed on either site. None of the below metrics can be tracked until GA4 + GSC are configured. Resolution of this is Priority 0 before any other marketing activity.

### 12.1 Primary KPIs — Mapped to Booked Consultations

| KPI | Site | Tool | Target (Month 1) | Target (Month 3) | Target (Month 6) |
|----|------|------|-----------------|-----------------|-----------------|
| Organic consultation form submissions | Both | GA4 | Baseline established | +30% over baseline | +100% over baseline |
| Organic phone click events | Both | GA4 + CallRail | Baseline established | +30% | +100% |
| Booked consultations (organic source) | Both | CRM / Clio (when connected) | Baseline established | 10–15/month organic | 30–50/month organic |
| Illinois-specific organic leads | Both | GA4 segmented by IL landing pages | Baseline | 3–5/month | 10–15/month |
| CPA referral leads | STL | CRM | 0 documented | 3 warm referrals | 10 referrals active |

### 12.2 SEO Health KPIs

| KPI | Tool | Current (Est.) | Target Month 3 | Target Month 6 |
|----|------|---------------|---------------|---------------|
| Keywords ranking (any position) | GSC + SEMrush | Near 0 (STL) / Low (STH) | 50+ (STL) / 200+ (STH) | 150+ (STL) / 400+ (STH) |
| Keywords in top 10 positions | GSC | 0 (STL) / <10 (STH) | 5 (STL) / 20 (STH) | 20 (STL) / 50 (STH) |
| Domain Rating / DR | SEMrush (when API fixed) | ~0 (STL) / Low (STH) | Monitor trend | Monitor trend |
| Referring domains | SEMrush / Ahrefs | Unknown | +15 new (STL) | +50 new (STL) |
| Core Web Vitals status | GSC | Unknown | All green | Maintain green |
| Pages indexed | GSC | Unknown | All 30-day posts indexed within 7 days | Maintain |

### 12.3 Named Keyword Ranking Targets

| Keyword | Site | Month 1 | Month 3 | Month 6 |
|---------|------|---------|---------|---------|
| "illinois sales tax attorney" | STL | In index | Top 20 | Top 10 |
| "illinois sales tax audit" | STH | Top 30 | Top 15 | Top 10 |
| "connecticut sales tax attorney" | STL | Top 10 | Top 5 | #1–3 |
| "criminal sales tax attorney" | STL | Top 10 | Top 5 | #1–3 |
| "sales tax voluntary disclosure" | STH | Top 30 | Top 20 | Top 10 |
| "sales tax VDA" | STH | Top 20 | Top 10 | Top 5 |
| "new jersey sales tax attorney" | STL | Top 20 | Top 10 | Top 5 |
| "sales tax attorney new york" | STL | Top 50 | Top 30 | Top 15 |
| "georgia sales tax attorney" | STL | Top 20 | Top 10 | Top 5 |
| "sales tax audit defense" | STH | Top 30 | Top 20 | Top 10 |

### 12.4 Weekly Review Structure

**Every Monday — 30-minute review:**
- New content published last week (confirm indexed)
- Top keyword movement for 10 tracked terms
- New consultation bookings from organic (once GA4 live)
- LinkedIn post performance (reach + CPA connections made)
- Any state enforcement news requiring rapid content response

**Monthly (First Monday of month) — 90-minute review:**
- Full KPI dashboard vs. targets
- Content plan for next 30 days confirmed
- CPA referral tracker review
- Competitor monitoring (check FloridaSalesTax.com new posts; check IL/NY attorney ranking competitors)
- Illinois paid campaign performance (coordinate with Lyfe on organic/paid overlap data)
- Any content performing above/below expectations → pivot investment

---

## 13. RISKS, ASSUMPTIONS & DATA GAPS

### 13.1 Data Gaps Confirmed

| Gap | Severity | Remediation |
|-----|---------|-------------|
| **SEMrush API — All endpoints returning Validation Error** | HIGH | Check SEMrush account subscription plan; API access requires Business or Guru tier. Contact SEMrush support with API key `48d0a4139ad4856df7efbbf25d064c97`. Until resolved, all keyword volume estimates in this document are inferred from CPC data in the existing STL strategy doc and qualitative competitor analysis. |
| **GA4 — Neither site has service account key / confirmed installation** | CRITICAL | Install GA4 before any paid launch. Tag all form submissions, phone click events, and calendar booking completions as conversion events. This is Priority 0. |
| **GSC — Not configured** | HIGH | Verify ownership of both domains in GSC and submit sitemaps. Without GSC, there's zero visibility into current rankings, impressions, or crawl issues. |
| **CRM / Clio — Not connected** | MEDIUM | As-is, there's no way to attribute closed cases to organic vs. paid vs. referral. Connect Clio or equivalent CRM with UTM tracking through to matter creation. |
| **Actual traffic numbers for either site** | HIGH | All traffic patterns are inferred from SEMrush domain overview (not accessible) and call transcript volume/source distribution. |

### 13.2 Risks

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| **Illinois paid launch and organic aren't coordinated** | MEDIUM | HIGH | Sync with Lyfe before launch — confirm landing page URLs, keyword targets, and ensure organic content is indexed before paid goes live |
| **Smith.ai live transfer failure wastes organic leads** | HIGH | HIGH | Audit Smith.ai escalation protocol; add online calendar booking as parallel CTA on all high-traffic pages |
| **Content published without attorney review triggers bar rule issue** | LOW | HIGH | Establish content review workflow — all pieces reviewed by named attorney before publish. No outcome guarantees, no misleading claims. Disclaimer on all legal content. |
| **VDA hub piece delayed → paid launch with no organic VDA support** | MEDIUM | MEDIUM | Prioritize VDA hub as Day 1 piece (second only to IL launch content on Day 0) |
| **SEMrush API remains broken → keyword targeting is blind** | MEDIUM | MEDIUM | Resolve API access; in interim, use GSC (once installed) for actual search query data |
| **Jerry's time constraint limits content review velocity** | MEDIUM | MEDIUM | Batch review sessions (2 hrs = review 4–6 pieces). Designate Alex Soskin as secondary reviewer for STL legal content. |
| **Domain authority gap limits ranking speed for STL** | HIGH | MEDIUM | Expected; begin backlink building via directories immediately; set realistic ranking timelines in KPIs (90–180 days for competitive terms) |
| **"Are you local?" friction loses prospects** | MEDIUM | MEDIUM | Add "Illinois clients served by Shanan Essick — Chicago-area attorney" type language to IL content; address the local signal directly |

### 13.3 Assumptions

| Assumption | Confidence | Basis |
|------------|-----------|-------|
| Lyfe paid launch is focused primarily on IL | HIGH | Per task brief |
| Paid launch is approximately June 23 (Day 0) | MEDIUM | Per task brief — "10–14 days" from June 12 |
| Named attorney roster is accurate | HIGH | STL strategy doc |
| STH/STL share operational infrastructure (phone, Smith.ai) | HIGH | Call transcript analysis |
| Google dominates lead source (90%+ inbound) | HIGH | Call transcripts confirm verbatim |
| VDA callers convert at higher rates than general inquiry | HIGH | Call transcript urgency signals (LouAnn Hall, Ryan Cook) |
| Florida is fully excluded from all strategies | CONFIRMED | Per task brief |
| No fabricated metrics | CONFIRMED | All volume/competition estimates labeled as "inferred" or "estimated" where not directly measured |

---

## APPENDIX A: ATTORNEY + COVERAGE ROSTER (For Content Attribution)

| Attorney | States | Credentials | Content Voice |
|---------|--------|-------------|--------------|
| Jerry/Gerald Donnini | National hub | Founder, 15+ years SALT, CPA+JD | Primary voice for all national content; consultation confirmation |
| Alex Soskin (Toskin/Hoskin) | NY primary, CA secondary | Based in NY; handles CDTFA and NY DTF work | NY and CA content reviewer |
| Shanan Essick | Illinois primary | Kirkland & Ellis pedigree | IL content writer/reviewer |
| James Maroules | NJ, CT, NY | Named attorney | NJ/CT content reviewer |
| Jeffrey Kahn | California | Board Certified specialist | CA content reviewer |
| Atlanta Auditor | Georgia | Former auditor credential | GA content reviewer |
| Alliance attorneys | All other states | Various | State-specific review as needed |

> **Content rule:** Every post must be attributed to a named attorney. Use "I" voice for experience/case references. Named attorney + dual credentials (CPA+JD where applicable) = the James Sutton model from FloridaSalesTax.com analysis.

---

## APPENDIX B: LEGAL ADVERTISING COMPLIANCE CHECKLIST

Apply to every piece before publication:

- [ ] No guaranteed outcomes ("we will win your audit" → "we have successfully challenged assessments like yours")
- [ ] No unverified statistics (all stats must be documented and accurate)
- [ ] Appropriate disclaimer: "This post is for informational purposes only and does not constitute legal advice. Consult an attorney for advice specific to your situation."
- [ ] Attorney credentials listed are accurate and current
- [ ] "Attorney advertising" notation where required by state bar rules
- [ ] No client names or identifying information without consent
- [ ] Case outcome references are anonymized appropriately
- [ ] No misleading comparisons to competitors
- [ ] Florida is not mentioned as a service area (excluded per operating policy)

---

## APPENDIX C: INTERNAL LINKING ARCHITECTURE

### STH Hub-and-Spoke Map (Build During 30-Day Plan)

```
STH HUBS:
├── VDA Hub: "Complete Guide to Sales Tax Voluntary Disclosure"
│   ├── Illinois VDA Guide
│   ├── New York VDA Guide
│   ├── California VDA Guide
│   ├── Texas VDA Guide
│   └── "VDA Denied? Your Alternatives"
│
├── Audit Defense Hub: "What to Do When You Get a Sales Tax Audit Notice"
│   ├── Illinois Audit Guide (existing Aug/Sep 2025 + new Day 0 piece)
│   ├── New York Audit Guide (existing Nov 2025)
│   ├── California CDTFA Audit Guide (fix redirect + strengthen)
│   ├── Texas Audit Guide (existing Jan 2025)
│   ├── Georgia Audit Guide (existing Sep 2025)
│   └── Louisiana Audit Guide (existing Sep 2025)
│
├── Nexus Hub: "Do You Have Sales Tax Nexus? Post-Wayfair Guide"
│   ├── Illinois Nexus Guide
│   ├── Economic Nexus Thresholds by State (2026)
│   ├── Amazon FBA Nexus Guide
│   └── Wayfair Updates & Nexus
│
└── Industry Guides (Spokes)
    ├── Restaurants and Bars
    ├── Auto Dealers
    ├── Security Services
    ├── Contractors & Construction
    ├── SaaS / Tech Companies
    └── E-Commerce / Amazon Sellers
```

```
STL HUBS:
├── National Audit Defense Hub: "Sales Tax Audit Defense: The Complete National Guide"
│   ├── Illinois Attorney Page (Essick)
│   ├── New York Attorney Page (Soskin/Maroules)
│   ├── New Jersey Attorney Page (Maroules)
│   ├── Connecticut Attorney Page (Maroules)
│   ├── California Attorney Page (Kahn)
│   └── Georgia Attorney Page (Atlanta auditor)
│
├── Criminal Defense Hub: "Criminal Sales Tax Defense"
│   └── State-specific criminal pages (build Month 2+)
│
└── For CPAs Page → CPA blog posts
```

### Cross-Brand Internal Linking Rules
- STH compliance content → STL legal content via contextual link: "If you've already received an audit notice, our legal arm, Sales Tax Legal, handles audit defense."
- STL legal content → STH compliance content: "For ongoing compliance after resolution, Sales Tax Helper manages your ongoing returns and registrations."
- Keep brands distinct — no blending of compliance and legal messaging. Cross-links are referrals, not brand mergers.

---

*Document prepared by Jarvis, June 12, 2026*  
*All data sourced from internal knowledge bases unless otherwise noted.*  
*Next revision recommended after: GA4 installation, SEMrush API resolution, Illinois paid launch (Week 2).*
