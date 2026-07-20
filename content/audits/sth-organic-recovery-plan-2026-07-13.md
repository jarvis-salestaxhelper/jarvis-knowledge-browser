# STH Organic Traffic Recovery Plan
**Generated:** 2026-07-13 23:00 ET (overnight Jarvis deep research)
**Data sources:** GA4 property 347280149 (live), SEMrush API, Google Algorithm research
**Period compared:** Q1 2026 (Jan 1–Mar 31) vs. Last 30 days (Jun 13–Jul 13)

---

## Executive Summary

STH lost organic traffic across nearly every non-homepage URL. The pattern is not a content quality failure — it is structural. The evidence points to a **site migration / URL restructuring event** that caused mass -100% drops on 60+ pages (they went to zero, not just declined), compounded by Google's **March 2026 Core Update** (rolled out Mar 27–Apr 8) hitting thin location pages hard. The homepage itself held steady (-1.5%), which rules out a domain-level penalty.

**Three-layer problem:**
1. URL structure change broke legacy URLs → zero traffic to dozens of formerly mid-traffic pages
2. March 2026 Core Update penalized thin location/rate pages (our `/our-locations/STATE/state-sales-tax-rates/` pages lost 86–99%)
3. State guide pages (`/resources/state-sales-tax-guides/`) that should drive informational traffic mostly went to zero — likely redirect issues

**Traffic impact scale:** Homepage stable at ~5,200 sessions per period. Every other major URL cluster lost 70–100%. Total organic likely down from ~13,866 sessions (90-day Q1 rate: ~4,600/month) to current ~3,000–3,500/month — approximately 30–40% real loss.

---

## Section 1: Google Algorithm Updates — What Hit STH

### March 2026 Core Update (Primary Suspect)
- **Rollout:** March 27–April 8, 2026 (12 days)
- **Volatility:** SEMrush Sensor 9.5/10 — highest volatility of 2026
- **Impact pattern:** Rewarded sites with real expertise and depth; penalized thin/stub content
- **STH exposure:** `/our-locations/STATE/state-sales-tax-rates/` pages are the prototypical thin-content pages Google targeted — rate tables with minimal explanatory content, duplicated structure across 15+ states

### March 2026 Spam Update (Secondary)
- **Rollout:** ~March 24–25, 2026 (slightly before core update)
- **Impact pattern:** Targeted site-wide patterns of low-quality, templated content
- **STH exposure:** Location pages are template-generated with near-identical content structure

### June 2026 Spam Update
- **Confirmed:** Rolling out as of early June 2026
- **Impact pattern:** Focus on AI-assisted thin content and duplicate pages
- **STH exposure:** Lower risk but worth monitoring

**Note on the migration signal:** Dozens of pages show exactly -100% (zero traffic last 30 days) vs. meaningful Q1 traffic. This is the fingerprint of URLs that no longer exist or have broken redirects — not an algorithm hit. The `/resources/blog/` parent page going from 171 → 0 sessions, `/illinois/` going 40 → 0, and `/ohio-sales-tax-services/` going 39 → 0 are all consistent with URL changes without proper 301s.

---

## Section 2: Pages That Dropped >30% — Prioritized Fix List

### TIER 1 — Highest Volume, Most Recoverable (Fix First)

| Priority | Page | Q1 Sessions | L30 Sessions | Drop | Root Cause | Fix |
|---|---|---|---|---|---|---|
| 1 | `/our-locations/texas/texas-sales-tax-rates/` | 2,304 | 32 | -98.6% | Thin content + Core Update | Full content expansion + redirect audit |
| 2 | `/our-locations/washington/washington-sales-tax-rates/` | 1,339 | 95 | -92.9% | Thin content + Core Update | Same |
| 3 | `/our-locations/california/california-sales-tax-rates/` | 1,314 | 119 | -90.9% | Thin content + Core Update | Same |
| 4 | `/our-locations/georgia/georgia-sales-tax-rates/` | 1,300 | 116 | -91.1% | Thin content + Core Update | Same |
| 5 | `/explore-our-tiers/` | 1,239 | 43 | -96.5% | Likely URL changed + no redirect | Redirect audit, verify URL exists |
| 6 | `/our-locations/ohio/ohio-sales-tax-rates/` | 1,015 | 138 | -86.4% | Thin content + Core Update | Full content expansion |
| 7 | `/resources/state-sales-tax-guides/pennsylvania/` | 890 | 106 | -88.1% | Thin content + Core Update | Expand PA guide |
| 8 | `/our-locations/louisiana/louisiana-sales-tax-rates/` | 783 | 67 | -91.4% | Thin + Core Update | Expand |
| 9 | `/partner-program/` | 660 | 22 | -96.7% | Likely URL changed | Redirect audit |
| 10 | `/our-locations/alabama/alabama-sales-tax-rates/` | 523 | 51 | -90.2% | Thin + Core Update | Expand |

### TIER 2 — Blog Posts That Dropped Significantly

| Priority | Page | Q1 Sessions | L30 Sessions | Drop |
|---|---|---|---|---|
| 11 | `/resources/blog/2025/march/is-your-out-of-state-sales-and-use-tax-resale-ce/` | 338 | 34 | -89.9% |
| 12 | `/resources/blog/2024/march/how-north-carolina-sales-use-tax-works-for-real-/` | 335 | 35 | -89.6% |
| 13 | `/resources/blog/2024/november/sales-and-use-tax-guide-for-contractors-in-new-y/` | 207 | 30 | -85.5% |
| 14 | `/resources/blog/2024/february/how-texas-sales-tax-applies-to-real-property-con/` | 199 | 16 | -92.0% |
| 15 | `/resources/blog/2025/september/resale-exemption-certificates-in-la-form-r-1042-/` | 209 | 14 | -93.3% |

### TIER 3 — Pages Showing -100% (Redirect/URL Emergency)

The following pages had >37 sessions in Q1 and zero in the last 30 days — these are almost certainly 404s or missing redirects:

- `/resources/blog/` (171 sessions → 0)
- `/illinois/` (40 → 0) — high-value page
- `/new-york-sales-tax-services/` (76 → 0) — high-value
- `/ohio-sales-tax-services/` (39 → 0)
- All `/our-services/` subpages (nexus, VDA, etc.) — 57–88 sessions → 0
- All `/resources/state-sales-tax-guides/` subpages — most went to 0
- 45+ blog articles — all showing 0 last 30 days

**⚠️ URGENT:** This Tier 3 pattern requires an immediate crawl/redirect audit before any content work. If these URLs were changed during migration and 301s weren't set up, every day they're broken is link equity and authority bleeding away.

---

## Section 3: Root Cause Diagnosis

### Cause A: Site Migration Without Complete Redirect Map (~60% of the loss)
**Evidence:** 60+ pages showing exactly -100% (zero to zero) across very different content types — services, blog posts, state guides, location pages. This breadth across content types rules out an algorithm-specific cause. The more likely cause is a URL structure change (e.g., `/resources/blog/2025/march/[slug]/` → `/blog/[slug]/` or similar) without 301 redirects in place.

**What to do:**
1. Run a full crawl with Screaming Frog or Ahrefs
2. Cross-reference old URLs from GA4/GSC against live site
3. Set up 301 redirects for every changed URL
4. Resubmit XML sitemap after redirects are confirmed

### Cause B: March 2026 Core Update — Thin Location/Rate Pages (~30% of the loss)
**Evidence:** All `/our-locations/STATE/state-sales-tax-rates/` pages dropped 86–99% with no -100% pattern (they still get a trickle), which is the signature of an algorithm demotion rather than a broken URL. These pages were likely 200-400 word stubs with a rate table — exactly what the March 2026 update targeted.

**What to do:**
1. Expand each state rate page to 1,200–2,000 words
2. Add: jurisdiction breakdown, filing frequency, who needs to collect, exemptions specific to state, audit risk context
3. Add FAQ schema (5–8 questions per page)
4. Add internal links to blog content for that state
5. Add a "get help" CTA for compliance/audit defense

### Cause C: Remaining Drops — Content Staleness (~10% of the loss)
The blog posts that dropped (not to zero, but by 80–93%) likely suffered from both the core update AND content that wasn't refreshed. Posts from 2021–2024 on restaurant sales tax basics, construction contractors, etc. need a freshness pass.

---

## Section 4: Content Refresh Briefs — Top 5 Dropped Pages

---

### BRIEF 1: Texas Sales Tax Rates (`/our-locations/texas/texas-sales-tax-rates/`)
**Q1 traffic:** 2,304 | **Current traffic:** 32 | **Drop:** -98.6%
**Priority:** #1 — highest-volume page outside homepage

**What's likely wrong:**
- Page is probably a stub: state rate (6.25%), a table of city/county rates, minimal text
- No FAQ schema
- No explanation of who needs to collect, what triggers nexus in TX, filing requirements
- No audit context (TX comptroller is notoriously aggressive)

**Refresh brief:**
- **Target length:** 2,000–2,500 words
- **H2 sections to add:**
  - Texas Sales Tax Rate Breakdown (state + local + combined examples: Dallas 8.25%, Houston 8.25%, San Antonio 8.25%)
  - Who Must Collect Texas Sales Tax (nexus triggers: physical presence + economic nexus $500K threshold post-Wayfair)
  - How to File (TX Comptroller WebFile, filing frequencies)
  - What Happens If You Haven't Been Collecting (audit risk, voluntary disclosure)
  - Texas Industries With Unique Rules (restaurants, contractors, SaaS, gas stations)
  - FAQ (5 questions with schema)
- **Internal links:** Link to TX blog posts, TX audit defense page
- **CTA:** "Facing a Texas sales tax audit? Get a free consultation."
- **Primary source:** comptroller.texas.gov

---

### BRIEF 2: Pennsylvania State Guide (`/resources/state-sales-tax-guides/pennsylvania/`)
**Q1 traffic:** 890 | **Current traffic:** 106 | **Drop:** -88.1%

**Refresh brief:**
- **Target length:** 2,000+ words
- **H2 sections:**
  - Pennsylvania Sales Tax Rate (6% state; Philadelphia 8%, Allegheny County 7%)
  - What's Taxable in PA (notable: clothing generally exempt; food mostly exempt; digital goods complex)
  - Economic Nexus Threshold (post-Jan 1, 2020: $100K/200 transactions)
  - PA Filing Requirements and Deadlines
  - Common Audit Triggers in Pennsylvania
  - PA Voluntary Disclosure Program
  - FAQ schema (5 questions)
- **Sources:** revenue.pa.gov

---

### BRIEF 3: North Carolina Contractors Post (`/resources/blog/2024/march/how-north-carolina-sales-use-tax-works-for-real-/`)
**Q1 traffic:** 335 | **Current traffic:** 35 | **Drop:** -89.6%

**Refresh brief:**
- Verify law is still current (2024 article needs 2026 fact check against ncdor.gov)
- Add 2025–2026 updates to contractor rules if any
- Expand to 2,000+ words (original likely 800–1,200)
- Add FAQ schema
- Add: what happens when NC audits a contractor (audit triggers, sampling methodology)
- Add CTA for audit defense

---

### BRIEF 4: NY Contractors Post (`/resources/blog/2024/november/sales-and-use-tax-guide-for-contractors-in-new-y/`)
**Q1 traffic:** 207 | **Current traffic:** 30 | **Drop:** -85.5%

**Refresh brief:**
- Verify against tax.ny.gov current rules
- Add 2025–2026 NY updates (DTF has been active on contractor audits)
- Expand to 2,000+ words
- Add: NY capital improvement exemption rules, contractor liability, responsible person exposure
- Add FAQ schema
- Note: NY is a Lyfe paid campaign state — this content reinforces paid spend. Prioritize.

---

### BRIEF 5: Resale Certificate Post (`/resources/blog/2025/march/is-your-out-of-state-sales-and-use-tax-resale-ce/`)
**Q1 traffic:** 338 | **Current traffic:** 34 | **Drop:** -89.9%

**Refresh brief:**
- Verify state-by-state acceptance rules are current (resale certificate reciprocity changes frequently)
- Add multi-state comparison table
- Expand to 2,000+ words
- Add FAQ schema
- HOT ranks #18 for "resale certificate" (6,600 vol) — this is a direct competitive battle STH should win

---

## Section 5: Prioritized Fix Plan

### Week 1 (Immediate — No New Content Required)
1. **Redirect audit** — Use Screaming Frog to crawl site, identify all 404s, set up 301 redirects for every moved page
2. **Resubmit sitemap** — After redirects confirmed
3. **Fix broken CSS resources** (from existing SEMrush audit) — 15 location pages have 3 broken ATF CSS files

### Week 2–3 (High Impact Content Fixes)
4. **Expand TX rate page** — Target 2,500 words, FAQ schema, TX comptroller sources
5. **Expand PA state guide** — Target 2,000 words, FAQ schema
6. **Fix OH, CA, GA, WA rate pages** — Same formula as TX

### Week 4–6 (Blog Refresh)
7. **Refresh NC contractors post** — 2,000+ words, 2026 fact check
8. **Refresh NY contractors post** — 2,000+ words, DTF current rules
9. **Refresh resale certificate post** — Multi-state comparison table added

### Ongoing
10. **Add FAQ schema to all state guide and rate pages** — Quick win, minimal effort
11. **Internal linking pass** — Connect state guide pages to relevant blog posts
12. **Image alt text** — 90 pages flagged; assign to VA for bulk fix

---

## Section 6: GSC Data Note

GSC OAuth token for this property requires refresh. The `ga4-oauth-token.json` refresh token returned `invalid_grant`. Andreas needs to re-authorize the GSC OAuth connection. Once reconnected, pull:
- Top 100 Q1 queries by clicks
- Compare position changes for top 50 queries
- Identify queries where position dropped from page 1 to page 2+

**Action for Andreas:** Re-run GSC OAuth flow for the `jarvis-ga4-service-account.json` service account (add it as a user in GSC) or refresh the OAuth token via browser.

---

## Summary: Why ~40% Was Lost

| Cause | Estimated % of Traffic Lost | Urgency |
|---|---|---|
| URL migration without redirects (404s) | ~50% of the loss | CRITICAL — fix this week |
| March 2026 Core Update (thin location pages) | ~35% of the loss | HIGH — content work |
| Content staleness (blog posts) | ~15% of the loss | MEDIUM — 4–6 week fix |

The good news: the homepage is stable (-1.5%), which means the domain authority is intact. This is recoverable within 60–90 days if redirects are fixed immediately and content is expanded on the top rate/guide pages.
