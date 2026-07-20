# Content Gap Findings — STH + STL
**Compiled:** July 9, 2026
**Data sources:** GA4 (90-day), GSC (90-day), SEMrush, STH 302-article corpus review, STL blog inventory

---

## SECTION 1: TRAFFIC BASELINE

### STH (salestaxhelper.com) — 90-Day GA4 Summary

| Channel | Sessions | New Users | Bounce Rate |
|---------|----------|-----------|-------------|
| Organic Search | 14,032 | 11,341 | 42.3% |
| Direct | 7,359 | 6,906 | 81.2% |
| Paid Other | 4,292 | 3,973 | 84.5% |
| Paid Search | 2,554 | 2,350 | 94.0% |
| Referral | 471 | 298 | 54.8% |
| Paid Social | 403 | 391 | 95.3% |
| Organic Social | 205 | 180 | 70.2% |
| **TOTAL** | **~29,573** | **~25,433** | — |

**Key observations:**
- Organic Search is 47% of total sessions — the primary acquisition channel
- Paid Search (94% bounce) and Paid Social (95.3% bounce) have near-zero engagement — landing page or offer mismatch
- Direct traffic (81.2% bounce) suggests a large portion is accidental visits or bookmarks to rate pages, not buyers
- Organic Social is tiny (205 sessions / 90 days = ~2.3/day) — near-zero despite investment
- Zero conversions tracked in GA4 for any page — conversion tracking appears broken or unconfigured

### STH Top Pages by Sessions (90-day)

| Page | Sessions | Notes |
|------|----------|-------|
| Homepage (/) | 10,141 | High but no conversion tracking |
| Ohio sales tax rates | 921 | Rate page — informational, low buyer intent |
| California sales tax rates | 844 | Rate page — informational |
| Georgia sales tax rates | 811 | Rate page — informational |
| Explore our tiers | 772 | **High-value page — pricing/services** |
| Washington sales tax rates | 578 | Rate page — informational |
| PA sales tax guide | 535 | State guide — informational |
| Partner program | 272 | **Referral/CPA page — strategic** |
| Contact us | 233 | **Bottom of funnel — buyer intent** |

**Critical finding:** The top traffic pages are rate lookup pages (commodity queries). The high-value service pages (VDA, Nexus Study, Audit Defense, Consulting) do not appear in top 30. STH is winning clicks on "ohio sales tax by county" and losing on "sales tax voluntary disclosure."

### STH GSC Top Queries (90-day)

Top queries by impressions are all rate/lookup queries:
- "ohio sales tax by county" — 720 imp, 150 clicks, pos 2.4 → **informational only**
- "georgia sales tax rates by county" — 569 imp, pos 2.1
- "california sales tax by county" — 1,269 imp, 35 clicks, pos 5.7 → low CTR, competitive

**High-value service keywords STH is NOT ranking for:**
| Keyword | Volume | STH Position | Gap |
|---------|--------|-------------|-----|
| sales tax attorney | 210/mo | Not ranking | Critical gap |
| sales tax audit defense | 110/mo | Not ranking | Critical gap |
| voluntary disclosure agreement | 880/mo | Not ranking | Critical gap |
| sales tax consulting | 170/mo | Not ranking | Critical gap |
| sales tax nexus | 1,000/mo | Not ranking | Critical gap |
| sales tax compliance | 1,000/mo | Not ranking | Critical gap |
| VDA sales tax | 50/mo | Not ranking | Gap |
| sales tax nexus study | 30/mo | Not ranking | Gap |

---

### STL (salestaxlegal.com) — 90-Day GA4 Summary

| Channel | Sessions | New Users | Bounce Rate | Avg Duration |
|---------|----------|-----------|-------------|-------------|
| Direct | 293 | 184 | 19.5% | 108s |
| Paid Search | 197 | 187 | 0.5% | 55s |
| Organic Search | 85 | 50 | 0.0% | 177s |
| Cross-network | 40 | 40 | 0.0% | 63s |
| **TOTAL** | **~689** | **~488** | — | — |

**Key observations:**
- STL is tiny — 689 total sessions in 90 days vs. STH's 29,573
- Organic Search is only 85 sessions — site has minimal organic footprint
- 0% bounce rate on organic + paid is anomalous — either very engaged visitors or tracking issue
- Contact page: 202 sessions, **709 conversions** — conversion tracking is firing but inflated (page visit = conversion likely)
- Paid Search is driving meaningful new user acquisition (187 new users, 0.5% bounce)

### STL GSC Top Queries

All queries show **positions 35-98** — STL is not ranking in the top 30 for any target keyword:
| Keyword | Volume | STL Position |
|---------|--------|-------------|
| sales tax attorney | 210/mo | 68 |
| sales tax attorney new york | ~30/mo | 45 |
| sales tax audit attorney | ~37 imp | 65 |
| sales tax defense | 9 imp | 35 |
| connecticut sales tax audit | 12 imp | 18.2 |

**Critical finding:** STL is essentially invisible in organic search. The site launched recently with only 9 blog posts. Every high-value keyword is ranking 40-100+.

---

## SECTION 2: CONTENT GAP ANALYSIS

### STH Content Gaps (vs. existing 302 articles)

**What exists:** Heavy coverage of state sales tax rates, restaurant/bar industry guides, audit basics, refund opportunities, CPA survival guides (2019, 2020). Strong on "compliance fundamentals." Good Texas and California clusters.

**What's missing (high-priority gaps):**

| # | Gap Topic | Keyword | Volume | Business Value | Priority |
|---|-----------|---------|--------|----------------|---------|
| 1 | VDA Hub Guide — "How Voluntary Disclosure Works" | voluntary disclosure agreement | 880 | Highest (primary service) | P0 |
| 2 | Nexus Study — "Do I Have Sales Tax Nexus?" diagnostic | sales tax nexus | 1,000 | High (Find It funnel) | P0 |
| 3 | Economic Nexus by State — updated 2026 | economic nexus sales tax | 40 | High (TOFU, leads to nexus study) | P1 |
| 4 | "What is a Sales Tax VDA?" explainer | sales tax vda | 50 | High (MOFU, VDA service) | P1 |
| 5 | Illinois VDA — state-specific guide | illinois voluntary disclosure | 20 | High (IL anchor state) | P1 |
| 6 | New York VDA — state-specific guide | new york voluntary disclosure | 20 | High (NY anchor state) | P1 |
| 7 | California VDA — CDTFA-specific | california voluntary disclosure | 20 | High (CA anchor state) | P1 |
| 8 | Amazon FBA nexus trigger guide | amazon fba sales tax | 50 | High (Priya Kapoor avatar) | P1 |
| 9 | SaaS sales tax nexus guide | saas sales tax nexus | 20 | High (SaaS vertical) | P2 |
| 10 | E-commerce multi-state compliance guide | ecommerce sales tax compliance | 40 | High (broad e-comm audience) | P2 |
| 11 | "CPA's Guide to Client Sales Tax Exposure" | sales tax consulting | 170 | High (CPA referral play) | P2 |
| 12 | Responsible person liability — multi-state | responsible person sales tax | Low tracked | High (MOFU fear) | P2 |
| 13 | Sales tax audit defense guide (STH version) | sales tax audit defense | 110 | High (crossover to STL) | P2 |
| 14 | Marketplace facilitator rules by state | marketplace facilitator sales tax | 30 | Medium | P3 |
| 15 | Remote seller threshold tracker (2026) | remote seller sales tax | 20 | Medium | P3 |
| 16 | New Jersey nexus + VDA guide | new jersey voluntary disclosure | 20 | Medium (NJ anchor) | P3 |
| 17 | Connecticut nexus + compliance | connecticut voluntary disclosure | 20 | Medium (CT priority) | P3 |
| 18 | Georgia nexus + VDA guide | georgia voluntary disclosure | 20 | Medium | P3 |
| 19 | Washington VDA guide (unique WA program) | washington voluntary disclosure | 20 | Medium | P3 |
| 20 | Nevada VDA guide (generous amnesty history) | nevada voluntary disclosure | 20 | Medium | P3 |

**Note on volume:** SEMrush shows low volumes for VDA/disclosure terms because these are high-intent, low-frequency searches. Even 20-50 monthly searches at $25-40 CPC implies high commercial value. One converted VDA client = $5,000-$50,000 in fees.

### STL Content Gaps (vs. 9 existing posts)

STL is essentially starting from scratch. Current coverage: IL (3 posts), CA (1 post), NY (3 posts), NJ (1 post).

**Missing high-priority STL content:**

| # | Gap Topic | Keyword | Volume | Priority |
|---|-----------|---------|--------|---------|
| 1 | Illinois VDA — legal defense angle | illinois voluntary disclosure | 20 | P0 |
| 2 | Illinois IDOR collections + liens | illinois sales tax audit | 70 | P0 |
| 3 | New York DTF collections + warrant | new york sales tax attorney | 20 | P0 |
| 4 | California CDTFA appeals process | california sales tax attorney | 140 | P0 |
| 5 | NJ sales tax penalty abatement | new jersey sales tax attorney | 10 | P1 |
| 6 | CT sales tax audit defense | connecticut sales tax audit | 12 | P1 |
| 7 | Georgia sales tax assessment appeal | georgia voluntary disclosure | 20 | P1 |
| 8 | IL sales tax audit statute of limitations | illinois sales tax audit | 70 | P1 |
| 9 | NY responsible person liability | new york sales tax audit | 30 | P1 |
| 10 | CA CDTFA responsible person | california sales tax audit | 70 | P1 |
| 11 | NJ nexus + audit triggers | NJ | Low | P2 |
| 12 | IL sales tax lien removal | sales tax lien | 10 | P2 |
| 13 | NY sales tax voluntary disclosure (legal) | new york voluntary disclosure | 20 | P2 |
| 14 | CA VDA — legal representation benefits | california voluntary disclosure | 20 | P2 |
| 15 | IL sales tax assessment appeal | illinois sales tax attorney | 110 | P2 |
| 16 | Sales tax audit — personal liability risk | sales tax audit defense | 110 | P2 |
| 17 | NV sales tax audit defense | nevada voluntary disclosure | 20 | P3 |
| 18 | GA sales tax sampling challenge | georgia | Low | P3 |
| 19 | SC sales tax audit defense | SC | Low | P3 |
| 20 | AL sales tax audit defense | AL | Low | P3 |

---

## SECTION 3: COMPETITOR GAP ANALYSIS

### STH vs. Avalara / TaxJar / Numeral

**Avalara strengths:** Dominates software/automation keywords. Owns "sales tax calculator," "sales tax by state," tax rates. Not a competitor for VDA or legal defense.

**TaxJar strengths:** "Amazon FBA" #7 for a 673,000/mo keyword. Strong on e-commerce compliance tools, marketplace facilitator content. Weak on human advisory, VDA, audit defense.

**Numeral:** No domain organic data found — likely thin organic presence.

**STH opportunity vs. Avalara/TaxJar:**
- Neither Avalara nor TaxJar offer VDA services or audit defense — this is STH's exclusive lane
- Neither has human advisory/consulting as a core offer — STH differentiates on access to attorneys + former auditors
- STH should own: VDA content, nexus study content, audit defense (routing to STL), CPA referral content
- Neither produces CPA-facing educational content — wide open lane

### STL vs. floridasalestax.com / Hodgson Russ

**floridasalestax.com (MSD):** Dominates Florida sales tax attorney keywords (#1 "florida sales tax attorney," #1 "florida tax attorney"). Strong rates content. Low relevance to STL since FL is excluded.

**STL opportunity:** No national competitor owns "sales tax audit attorney" + state combos outside FL. The space is fragmented among regional firms. STL's "that's all we do" positioning + national coverage is a white space opportunity that no competitor has fully built content around.

---

## SECTION 4: ORGANIC SEARCH PRIORITY MATRIX

### Top 20 Content Gaps for STH (Ranked by Search Volume × Business Value)

| Rank | Topic | Volume | BV Score* | Funnel Stage |
|------|-------|--------|-----------|-------------|
| 1 | Voluntary Disclosure Agreement — what it is, how it works | 880 | 10/10 | MOFU |
| 2 | Sales tax nexus — do I have it? | 1,000 | 9/10 | TOFU |
| 3 | Sales tax compliance for multi-state businesses | 1,000 | 8/10 | TOFU |
| 4 | Sales tax consulting — when do you need it? | 170 | 9/10 | MOFU |
| 5 | Sales tax audit defense — what it costs to fight | 110 | 8/10 | BOFU |
| 6 | Amazon FBA sellers and sales tax nexus | 50 | 8/10 | TOFU |
| 7 | VDA for SaaS companies | 20 | 9/10 | MOFU |
| 8 | Illinois VDA — how IDOR handles it | 20 | 9/10 | BOFU |
| 9 | New York VDA — DTF amnesty program | 20 | 9/10 | BOFU |
| 10 | California VDA — CDTFA process | 20 | 9/10 | BOFU |
| 11 | CPA guide to client sales tax exposure | 170 | 10/10 | TOFU (CPA channel) |
| 12 | E-commerce multi-state sales tax guide | 40 | 8/10 | TOFU |
| 13 | Sales tax nexus study — what it covers | 30 | 9/10 | MOFU |
| 14 | Responsible person liability for sales tax | Low | 9/10 | MOFU |
| 15 | Marketplace facilitator rules 2026 | 30 | 7/10 | TOFU |
| 16 | New Jersey VDA guide | 20 | 8/10 | BOFU |
| 17 | Georgia nexus + VDA | 20 | 7/10 | BOFU |
| 18 | Washington VDA (international sellers) | 20 | 8/10 | BOFU |
| 19 | Nevada VDA (amnesty history) | 20 | 7/10 | BOFU |
| 20 | Economic nexus state tracker 2026 | 40 | 7/10 | TOFU |

*BV Score = business conversion value based on fee potential and service alignment

### Top 20 Content Gaps for STL (Ranked)

| Rank | Topic | Volume | BV Score | Funnel Stage |
|------|-------|--------|----------|-------------|
| 1 | Illinois VDA — when you need legal counsel | 20 | 10/10 | BOFU |
| 2 | California CDTFA audit defense | 140 | 10/10 | BOFU |
| 3 | Illinois sales tax assessment — your rights | 70 | 9/10 | MOFU |
| 4 | New York DTF collections and warrants | 20 | 9/10 | BOFU |
| 5 | NJ sales tax penalty abatement | 10 | 9/10 | BOFU |
| 6 | CT sales tax audit defense guide | 12 imp | 8/10 | BOFU |
| 7 | GA sales tax assessment appeal | 20 | 8/10 | BOFU |
| 8 | Illinois sales tax statute of limitations | 70 | 8/10 | MOFU |
| 9 | NY responsible person liability | 30 | 9/10 | MOFU |
| 10 | CA CDTFA responsible person | 70 | 9/10 | MOFU |
| 11 | IL IDOR liens and collections | 70 | 9/10 | BOFU |
| 12 | NY VDA — legal representation benefits | 20 | 8/10 | BOFU |
| 13 | CA VDA — when to hire an attorney | 20 | 8/10 | BOFU |
| 14 | IL tax tribunal — what to expect | IL | 8/10 | BOFU |
| 15 | Personal liability for sales tax — all states | Low | 8/10 | MOFU |
| 16 | NV sales tax audit defense | 20 | 7/10 | BOFU |
| 17 | GA sales tax sampling challenge strategy | Low | 7/10 | BOFU |
| 18 | IL sales tax assessment: statute vs. fraud | Low | 8/10 | MOFU |
| 19 | SC sales tax audit — corporate accountability | Low | 7/10 | BOFU |
| 20 | Multi-state sales tax controversy guide | Low | 7/10 | MOFU |

---

## SECTION 5: TECHNICAL SEO GAPS

### STH
- Conversion tracking appears broken — zero conversions recorded across all pages
- Rate pages dominate traffic (good for brand awareness, bad for service conversion)
- Missing VDA hub page — no dedicated /voluntary-disclosure/ or /vda/ landing page
- Missing service-specific landing pages for IL and NY (Lyfe's anchor states)
- Blog content heavily weighted toward restaurants, gas stations, and commodity state guides

### STL
- 6 of 9 live posts not in sitemap — Google cannot index them (Jason: sitemap regeneration needed)
- Zero ranking keywords — all target keywords in positions 40-100
- Schema markup missing: FAQ, LegalService, Author, LocalBusiness
- No VDA content at all — highest-value service completely uncovered
- Missing "for CPAs" content — no CPA referral mechanism on site

---

*Data as of July 9, 2026. Sources: GA4 properties 347280149 (STH) and 539256058 (STL), GSC via service account jarvis-ga4@jarvis-499215.iam.gserviceaccount.com, SEMrush API key on file.*
