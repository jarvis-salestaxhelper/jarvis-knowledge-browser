# Sales Tax Legal — Site Structural Issues
**Prepared by:** Jarvis  
**Date:** June 15, 2026  
**Based on:** Live site audit of salestaxlegal.com  

These are the technical and on-page issues suppressing STL's rankings regardless of content volume. Fix these before or in parallel with publishing new content — content on a broken foundation does not compound.

---

## Issue 1: Every Service Page Is Missing an H1 Tag
**Pages affected:** /audit-defense · /appeals · /litigation · /for-cpas-and-partners  
**Severity:** Critical

These are the four highest-value pages on the site — the ones that should rank for "sales tax audit defense attorney," "sales tax appeal attorney," and "sales tax litigation." None of them have an H1 tag. Google uses the H1 as the primary on-page signal for what a page is about. Without it, these pages are nearly invisible to search engines for their target terms.

**Fix:** Add a keyword-targeted H1 to each service page. Examples:
- /audit-defense → `<h1>Sales Tax Audit Defense Attorneys</h1>`
- /appeals → `<h1>Sales Tax Appeal Attorneys</h1>`
- /litigation → `<h1>Sales Tax Litigation Attorneys</h1>`
- /for-cpas-and-partners → `<h1>CPA and Attorney Referral Partners</h1>`

**Effort:** 30 minutes of dev time.

---

## Issue 2: State Guides Have No Attorney Attribution
**Pages affected:** All 8 state audit guides (IL, NY, CA, TX, GA, PA, OH, WA)  
**Severity:** High

Every state guide is published without a named attorney author. Google's E-E-A-T standards (Experience, Expertise, Authoritativeness, Trust) for legal/financial content explicitly reward named, credentialed authors. An anonymous legal guide from a law firm ranks below the same content published with a named attorney byline. This is particularly important post-2024 Helpful Content updates.

Additionally, attorney attribution builds conversion trust — a business owner reading the New York guide is more likely to call if they see "Written by Alex Tsatskin, CPA, MBA, Esq. — New York Sales Tax Defense" than if the page has no author.

**Fix:** Add attorney byline + short bio (2–3 sentences) to each state guide, matched to the attorney who covers that state. Update the Article schema to include `author` markup with the attorney's name and credentials.

**Attorney-to-state mapping:**
- IL → Shanan Essick
- NY → Alex Tsatskin
- CA → Jeffrey Kahn (Board Certified)
- TX → Gerald Donnini / alliance coverage
- GA → Atlanta auditor (former GADOR)
- PA, OH, WA → Gerald Donnini or Alex Tsatskin
- NJ, CT → James Maroules (once guides are built)

---

## Issue 3: State Guides Are Structurally Flat — No H3s
**Pages affected:** All 8 state audit guides  
**Severity:** High

Every state guide uses the same 6 H2 sections with no H3 subsections beneath them. A 2,400-word page with 6 H2s and 0 H3s looks flat to Google — it signals surface coverage rather than authoritative depth. Competing legal content that uses layered H2/H3 structure consistently outranks flat pages at the same word count.

Example of what's missing on the IL guide:  
Under H2 "High-Risk Areas in Illinois" there should be H3s like:  
- Cash-Intensive Businesses and POS Sampling  
- Exemption Certificate Failures  
- Use Tax on Out-of-State Purchases  
- Restaurant and Food Service Audits  

**Fix:** Add 2–4 H3 subsections under each H2 across all state guides. This also creates natural anchor points for FAQ schema and increases topical signal density.

---

## Issue 4: No FAQ Schema on Any Page
**Pages affected:** All state guides, all service pages  
**Severity:** Medium-High

FAQ schema (structured data markup) tells Google to show expandable question-answer blocks directly in search results — occupying significantly more SERP real estate and pushing competitors' listings down. For legal defense queries ("how long does an illinois sales tax audit take," "what happens if I ignore a sales tax audit"), FAQ schema is one of the fastest ways to gain visibility.

The site currently has Article and LegalService schema on learn pages, but no FAQPage schema anywhere.

**Fix:** Add 5–7 FAQ entries with FAQPage schema to each state guide and each service page. Questions should mirror the exact phrasing prospects use (pulled from call transcripts and keyword research).

---

## Issue 5: Service Pages Have No Schema Markup
**Pages affected:** /audit-defense · /appeals · /litigation · /for-cpas-and-partners  
**Severity:** Medium

The learn pages have LegalService + Article schema. The service pages — the ones that should be driving inbound calls — have zero schema markup. No LegalService, no Attorney, no LocalBusiness.

**Fix:** Add LegalService schema to all service pages with `serviceType`, `areaServed` (each attorney's licensed states), `provider` (named attorney), and `telephone`.

---

## Issue 6: Homepage Missing H1 and Two Critical Conversion Elements
**Severity:** Medium-High

**H1 missing:** The homepage has no H1 tag — same issue as the service pages. The title tag reads "Sales Tax Legal | Audit Defense by Former State Auditors" but there's no H1 in the page body for Google to confirm the topic.

**Missing: "Free Consultation" CTA.** The homepage has no explicit free consultation offer. For a high-intent legal service, this is a conversion leak — a prospect landing on the homepage has no clear next step other than the nav.

**Missing: $6.5M client savings stat.** The firm saved clients $6.5M in tax liabilities in the first 5 months of 2026 alone (source: internal KPI data). This number is not on the homepage. It should be. A business owner looking at a $200K assessment decides whether to hire STL in seconds — a concrete outcome stat does more conversion work than any copy.

**Fix:**
- Add H1: "Sales Tax Audit Defense. That's All We Do."
- Add savings stat prominently: "$6.5M in client savings in 2026 alone"
- Add CTA button: "Get a Free Strategy Call" → /contact

---

## Issue 7: No State Guides for Attorney-Covered States
**Severity:** Medium (content gap, not technical)

STL has guides for 8 states. Attorney coverage exists for 5 additional states with zero content:
- New Jersey (James Maroules) — 562 STH organic sessions/month, zero STL content
- Connecticut (James Maroules) — near-zero competition for CT defense terms
- Nevada (Alex Tsatskin) — April CRM shows active NV audit matter
- South Carolina / Alabama (SC/AL attorney)

These are rankable states with named attorney coverage. A Connecticut audit defense guide with Maroules' name on it can reach page 1 in 60–90 days — low competition, clear attorney authority signal.

---

## Priority Order

| # | Fix | Effort | Impact | Do By |
|---|-----|--------|--------|-------|
| 1 | Add H1 to all 4 service pages | 30 min dev | Critical | This week |
| 2 | Add attorney bylines to all state guides | 2 hrs | High | This week |
| 3 | Add FAQ schema to state guides | 3 hrs | High | This week |
| 4 | Add H3 structure to state guides | 4 hrs | High | This week |
| 5 | Add H1 + $6.5M stat + CTA to homepage | 1 hr dev | High | This week |
| 6 | Add schema to service pages | 2 hrs dev | Medium | Next week |
| 7 | Build NJ + CT state guides | 2 days content | Medium | Next 2 weeks |

---

*All issues identified via live site audit on June 15, 2026. Technical fixes require dev access to the Next.js codebase.*
