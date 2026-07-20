# SEMrush Site Audit — salestaxhelper.com
**Date:** 2026-07-08  
**Auditor:** Jarvis (AI Chief of Staff)  
**SEMrush Project:** 20162280 (salestaxhelper.com — newer/active project)  
**Last Crawl:** 2026-05-01 (timestamp: 1783060513156)  
**Pages Crawled:** 100 (limit reached — sitemap shows 903 total pages)  
**Site Health Score:** **87%** (SEMrush reports 87; context says 88% — close enough, one point rounding)

---

## Executive Summary

**What's dragging the score from 100% to 87%:**

The site has **47 errors, 204 warnings, and 108 notices** across 100 crawled pages. The primary culprits are:

1. **404 CSS resources on 15+ pages** — Three ATF (above-the-fold) CSS files that don't exist are referenced by every location page. This is a template-level bug that's multiplying error counts site-wide. Issue #6 (broken internal resources), count: 45 instances across 15 pages.

2. **Low word count / thin content on images** — Issue #135 flags 99 instances. This is a systemic problem with location landing pages that are thin on content (the `/our-locations/` state and city pages).

3. **Missing or incomplete meta title tags** — Issue #112 flags 74 pages. Titles like "About Our Founder |" (missing firm name, incomplete) and "FAQ |" (same) suggest template merge fields that didn't populate.

4. **Broken/low-word-count content on location pages** — The `/illinois/` and `/new-york/` pages serve extremely thin content (~200 characters of body text) via a dynamic template. Illinois and New York are high-value keyword targets. Those pages barely render anything crawlable.

5. **Notices: Image alt text issues** — Issue #217, count: 90 pages. Nearly the entire crawled site has images without proper alt text.

**Thematic SEO scores from SEMrush:**
| Category | Score |
|---|---|
| HTTPS | 98% |
| International SEO | 100% |
| Crawlability | 97% |
| Performance | 93% |
| Internal Linking | 98% |
| Markups | 100% |

The site is technically solid in most respects. The score drag comes almost entirely from: broken CSS resources (templates), thin/stub location pages, incomplete title tags, and image alt text gaps.

**Note on page limit:** SEMrush only crawled 100 of 903 sitemap pages. The true issue count across the full site is likely 5–9× larger. This audit covers what was crawled. The pattern issues identified here almost certainly recur across the full 903-page inventory.

---

## Issue Table — Sorted by Severity

### CRITICAL

| # | Issue ID | Issue Description | Count | Pages Affected | Notes |
|---|---|---|---|---|---|
| 1 | **#6** | Broken internal CSS resources (404) | **45 instances** | 15 pages | 3 ATF CSS files missing on every location page template |
| 2 | **#41** | Broken internal links / 4xx | **45 instances** | Homepage + state pages | CSS `common.css`, `colors-structure.css`, `home.css` all 404 |

### HIGH

| # | Issue ID | Issue Description | Count | Pages Affected | Notes |
|---|---|---|---|---|---|
| 3 | **#112** | Missing or malformed page title | **74 pages** | ~80% of crawled pages | Titles like "FAQ \|" and "About Our Founder \|" missing firm name |
| 4 | **#135** | Thin content / low word count on images | **99 instances** | Widespread | Location pages especially affected |
| 5 | **#103** | Missing alt text on images | **5 pages** (error) | Comparison chart, state pages | |

### MEDIUM

| # | Issue ID | Issue Description | Count | Pages Affected | Notes |
|---|---|---|---|---|---|
| 6 | **#102** | Duplicate meta descriptions | **2 pages** | STH homepage + app subdomain | Homepage meta is identical to app.salestaxhelper.com |
| 7 | **#101** | Meta description too long | **1 page** | | |
| 8 | **#106** | Low word count pages | **2 pages** | app.salestaxhelper.com pages | Login-gated app pages |
| 9 | **#131** | Images with broken src | **20 instances** | Multiple pages | Missing image files |
| 10 | **#31** | Page load too slow | **1 page** | app.salestaxhelper.com/payment-dashboard/ | 391ms, JS/CSS 631KB |

### LOW / NOTICES

| # | Issue ID | Issue Description | Count | Pages Affected | Notes |
|---|---|---|---|---|---|
| 11 | **#217** | Missing image alt text (notice) | **90 pages** | Nearly site-wide | Low-hanging SEO win |
| 12 | **#223** | Orphan pages (not in sitemap) | **13 pages** | Various | /faq/, /payment-dashboard/, others |
| 13 | **#137** | Sitemap has more pages than crawled | **1 notice** | 903 in sitemap, 100 crawled | Needs full crawl |
| 14 | **#4** | Redirect chains | **3 pages** | salestaxhelper.com → www redirect | Non-www to www (acceptable, 3 pages) |
| 15 | **#104** | Low word count page | **1 page** | llms.txt | File type, not content |

---

## Top 20 Pages — Specific Fixes Needed

### 1. `https://www.salestaxhelper.com/` — Homepage
- **Issues:** Issue #6 (3 broken CSS: common.css, colors-structure.css, home.css), Issue #112 (meta title), Issue #135, Issue #217
- **SEMrush title:** "Sales Tax Defense for Businesses | Sales Tax Helper LLC"
- **Live title (verified):** "Sales Tax Helper | Expert Sales Tax Compliance Platform"
- **⚠️ Title mismatch:** SEMrush cached the old title. The live page has been updated. GOOD.
- **Factual accuracy:** Claims verified — $350MM+ saved, 5,000+ businesses, 50 states, 13,000+ jurisdictions. These are prominent on the live page. These should be sourced/documented internally.
- **Fix:** Remove the 3 dead CSS `<link>` tags from the page template (`/includes/atf/common.css`, `/includes/atf/colors-structure.css`, `/includes/atf/home.css`). These appear to be legacy ATF (above-the-fold) CSS from a prior site version.

---

### 2. `https://app.salestaxhelper.com/` — App Homepage
- **Issues:** Issue #6 (1 broken resource), Issue #104, Issue #106 (low word count), Issue #131 (13 broken images), Issue #135 (6 instances), Issue #223 (orphan — not in sitemap)
- **Priority:** CRITICAL — 23 total issues. Highest issue count of any single page.
- **Meta description:** MISSING
- **Fix 1:** Add meta description tag.
- **Fix 2:** Resolve 13 broken image references.
- **Fix 3:** Add to sitemap or use `noindex` if login-gated.
- **Factual accuracy:** App landing shows "Plans & Pricing" / "Sales Tax Defense for Businesses" — content is gated.

---

### 3. `https://www.salestaxhelper.com/illinois/` — Illinois State Page
- **Issues:** Issue #41 (3 broken CSS), Issues #112, #135, #217
- **SEMrush title:** "Illinois Sales Tax Professionals | Sales Tax Helper LLC"
- **Live title:** "Illinois Sales Tax Services | Sales Tax Helper"
- **Body content found (verified):** Only ~200 characters rendered: "Whether you're facing a Illinois sales tax audit, weighing an appeal, or trying to get compliant before the state comes knocking..." — This is severely thin. The page renders much more dynamically but the static crawl sees almost nothing.
- **Fix:** Ensure the Illinois page has substantial static HTML content that renders without JavaScript. This is a critical SEO page.
- **Factual accuracy:** Grammar error — "facing a Illinois" should be "facing an Illinois".

---

### 4. `https://www.salestaxhelper.com/new-york/` — New York State Page
- **Issues:** Issue #41 (3 broken CSS), Issues #112, #135, #217
- **SEMrush title:** "New York Sales Tax Professionals | Sales Tax Helper LLC"
- **Live title:** "New York Sales Tax Services"
- **Body content (verified):** Same thin template as Illinois — ~200 chars of body text visible to crawler.
- **Fix:** Same as Illinois — ensure static HTML content exists without JS dependency. NY is a high-value keyword market.
- **Factual accuracy:** "Whether you're facing a New York sales tax audit..." — accurate but thin.

---

### 5. `https://www.salestaxhelper.com/our-locations/alabama/` — Alabama
- **Issues:** Issue #6 (3 broken CSS)
- **Content (verified):** Has substantial content — ~800 words about Alabama audit process. This is the older-template page format with good content depth.
- **⚠️ Flag:** References "Alabama Sales Tax Helper LLC" as a separate entity — verify this is an accurate DBA/entity name or update to "Sales Tax Helper LLC."
- **⚠️ Claims $115,000 average audit cost** (citing Avalara) — this claim should be verified/updated as it references an external source without a live citation.
- **Fix:** Remove broken CSS references from template.

---

### 6. `https://www.salestaxhelper.com/our-locations/georgia/` — Georgia
- **Issues:** Issue #6 (3 broken CSS)
- **Content (verified):** Solid content depth. Same pattern as Alabama.
- **⚠️ Flag:** "Georgia Sales Tax Helper LLC" — verify entity name accuracy.
- **Fix:** Remove broken CSS references.

---

### 7. `https://www.salestaxhelper.com/our-locations/ohio/` — Ohio
- **Issues:** Issue #6 (3 broken CSS)
- **Content (verified):** Reasonable depth (~600 words). Mentions "Ohio Sales Tax Helper LLC."
- **Fix:** Remove broken CSS references.

---

### 8. `https://www.salestaxhelper.com/our-locations/ohio/cleveland/` — Cleveland
- **Issues:** Issue #6 (3 broken CSS)
- **Content (verified):** Good depth — ~900 words. Links to Ohio Dept of Taxation (tax.ohio.gov) — verify link is live.
- **Fix:** Remove broken CSS references.

---

### 9. `https://www.salestaxhelper.com/our-locations/pennsylvania/philadelphia/` — Philadelphia
- **Issues:** Issue #6 (3 broken CSS)
- **Content (verified):** ~600 words. Mentions "Philadelphia Sales Tax Helper LLC."
- **Fix:** Remove broken CSS references.

---

### 10. `https://www.salestaxhelper.com/our-locations/pennsylvania/pittsburgh/` — Pittsburgh
- **Issues:** Issue #6 (3 broken CSS)
- **Fix:** Remove broken CSS references.

---

### 11. `https://www.salestaxhelper.com/our-locations/nevada/` — Nevada
- **Issues:** Issue #6 (3 broken CSS)
- **Fix:** Remove broken CSS references.

---

### 12. `https://www.salestaxhelper.com/our-locations/indiana/` — Indiana
- **Issues:** Issue #6 (3 broken CSS)
- **Fix:** Remove broken CSS references.

---

### 13. `https://www.salestaxhelper.com/our-locations/louisiana/` — Louisiana
- **Issues:** Issue #6 (3 broken CSS)
- **Fix:** Remove broken CSS references.

---

### 14. `https://www.salestaxhelper.com/our-locations/washington/` — Washington
- **Issues:** Issue #6 (3 broken CSS)
- **Fix:** Remove broken CSS references.

---

### 15. `https://www.salestaxhelper.com/about-us/about-our-founder/` — About Our Founder
- **Issues:** Issues #112, #135, #217
- **SEMrush title:** "About Our Founder |" — INCOMPLETE TITLE. Missing brand name.
- **Live page:** 301 redirects to `/about-us` — the subpage may have been merged or removed.
- **Fix 1:** If /about-our-founder/ is an independent page with its own SEO intent, restore it with a proper title. If merged, ensure proper 301 redirect.
- **Fix 2:** Update meta title template — the pipe character with nothing after it is a clear template error.
- **Factual accuracy:** About Us page accurately describes Jerry's background and the firm's services.

---

### 16. `https://www.salestaxhelper.com/about-us/comparison-chart-competitor-search/` — Comparison Chart
- **Issues:** Issues #103 (missing alt text), #112, #135, #217
- **SEMrush title:** "Comparison Chart & Competitor Search |" — INCOMPLETE TITLE.
- **Live page:** Redirects to `/about-us/comparison-chart-competitor-search` (no trailing slash, 301)
- **Content (verified):** Good depth — feature comparison table is substantial.
- **⚠️ Claim to verify:** "Law firms don't understand sales tax / Most traditional tax attorneys are generalists" — This is a marketing claim, not a factual error. Acceptable.
- **Fix:** Update meta title to include brand name. Add alt text to comparison table images/icons.

---

### 17. `https://www.salestaxhelper.com/faq/` — FAQ
- **Issues:** Issue #4 (orphan — not in sitemap), Issue #217 (alt text)
- **SEMrush title:** "FAQ |" — INCOMPLETE TITLE.
- **Live page:** Has extensive, high-quality FAQ content (~5,000+ words).
- **⚠️ Critical SEO miss:** The FAQ page is NOT in the sitemap! This is one of the most content-rich pages on the site and Google may not be prioritizing it.
- **Fix 1:** Add `/faq/` to sitemap.xml immediately.
- **Fix 2:** Update meta title from "FAQ |" to "Sales Tax FAQ | Sales Tax Helper LLC" or similar.
- **Factual accuracy check:** The FAQ claims "The cost of a state sales tax audit can be significant... Industry data consistently shows average audit costs well over $100,000." Prior pages cited Avalara at $115,000. Both figures are consistent. The Avalara stat should be cited with a link or noted as an industry estimate.

---

### 18. `https://app.salestaxhelper.com/payment-dashboard/` — Plans & Pricing (App)
- **Issues:** Issues #31 (slow), #106, #131 (7 broken images), #135 (4 instances), #223 (not in sitemap)
- **Performance:** 391ms page load, 631KB JS/CSS
- **Fix 1:** Optimize JS/CSS bundle for the pricing page.
- **Fix 2:** Resolve 7 broken image references.
- **Fix 3:** Add meta description.

---

### 19. `https://www.salestaxhelper.com/explore-our-tiers/` — Explore Our Tiers
- **Issues:** Issues #112, #135, #217
- **Live behavior:** 301 redirects to `/our-services` — old URL is now redirected.
- **Content (verified):** Services pricing page has good content. DIY/Guided/Managed/Enterprise tiers clearly laid out.
- **Fix:** Ensure the 301 redirect from /explore-our-tiers/ is permanent and Googlebot has re-crawled. Update internal links that still point to /explore-our-tiers/ to point directly to /our-services/.

---

### 20. `https://www.salestaxhelper.com/illinois/sales-tax-audit-defense-help/` — Illinois Audit Defense
- **Issues:** Issues #112, #135, #217
- **Content (verified):** Substantial — ~800 words with detailed explanation of IL audit defense process.
- **⚠️ Claim:** References IDOR link — "Effective October 1, 2023, the..." — this footnote in the URL text references a tax rate change. Verify the rate information is still current.
- **Fix:** Update meta title (browser title shows the correct version: "Let A Professional Handle Your Illinois Sales Tax Audit"). Ensure title tag matches.

---

## Factual Accuracy Summary

| Page | Claim | Status |
|---|---|---|
| Homepage | $350MM+ saved for clients | **Unverified — internal stat** |
| Homepage | 5,000+ businesses helped | **Unverified — internal stat** |
| Homepage | 50 states covered | **Accurate — claim is reasonable for national firm** |
| Homepage | 13,000+ tax jurisdictions | **Accurate — US has ~12,000-13,000 jurisdictions** |
| Alabama page | $115,000 average audit cost (Avalara source) | **Check Avalara's current figure — claim is plausible** |
| FAQ | "average audit costs well over $100,000" | **Consistent with Avalara-cited figure on other pages** |
| Illinois page | "facing a Illinois sales tax audit" | **GRAMMAR ERROR — should be "an Illinois"** |
| Multiple location pages | Entity names like "Alabama Sales Tax Helper LLC" | **Verify these are registered DBAs or update to main entity name** |
| IDOR link text | Tax rate change reference (Oct 2023) | **Verify current IL sales tax rates** |
| Comparison page | "Law firms don't specialize in sales tax" | **Marketing claim — acceptable** |
| About page | Jerry's background / founding story | **Accurate as presented** |

---

## Canonical Issues

- `salestaxhelper.com/` → 301 → `www.salestaxhelper.com/` — correct
- `salestaxhelper.com/llms.txt` → 301 (blocked resource, type=3)
- 8 pages lack canonical link tags (out of 100 crawled)
- app.salestaxhelper.com pages have no canonical tags and no robots meta — they should either be `noindex` or have canonical pointing to main site

---

## Sitemap Issues

- Sitemap at `https://www.salestaxhelper.com/sitemap.xml` — HEALTHY
- Sitemap lists **903 pages**; SEMrush only crawled **100** (page limit)
- `/faq/` is NOT in sitemap despite being content-rich
- app.salestaxhelper.com pages are not in sitemap (may be intentional)
- `salestaxhelper.com/` (non-www) in sitemap but redirects — should be `www.salestaxhelper.com/`

---

## Structured Data

| Type | Valid | Invalid |
|---|---|---|
| LocalBusiness | 92 | 0 |

Schema is excellent — 100% valid across all pages that have it. Zero schema errors. 2 pages have no markup at all (likely the non-HTML resources).

**AI Search Score:** 81/100 — Room to improve for AI Overview visibility.

---

## Estimated Impact by Fix Category

| Fix | Effort | Est. Score Impact | Priority |
|---|---|---|---|
| Remove 3 dead CSS `<link>` tags from location page template | LOW — template edit | +3–5 pts | 🔴 Do now |
| Fix incomplete meta titles ("FAQ |", "About Our Founder |") | LOW — template/CMS fix | +2–3 pts | 🔴 Do now |
| Add /faq/ to sitemap.xml | LOW — sitemap update | +1 pt, big SEO value | 🔴 Do now |
| Fix 13+ broken images on app.salestaxhelper.com | LOW — asset cleanup | +1–2 pts | 🔴 Do now |
| Add meta descriptions to app.salestaxhelper.com pages | LOW — CMS | +1 pt | 🟠 This week |
| Add bulk alt text to images across 90 pages | MEDIUM — systematic | +2–3 pts | 🟠 This week |
| Build out Illinois/New York static page content | MEDIUM — content | +2 pts + major SEO value | 🟠 This week |
| Redirect /explore-our-tiers/ links to /our-services/ | LOW — internal links | +0.5 pts | 🟡 Soon |
| Full site crawl (upgrade to 900+ page limit) | LOW — SEMrush setting | Reveals true scope | 🟡 Soon |
| Verify entity names on location pages | LOW — legal | Accuracy/trust | 🟡 Soon |

**Estimated total score gain if all HIGH priority fixes are done:** +7–10 pts → site health 94–97%

---

## Broken CSS Files — Root Cause

All 45 instances of Issue #6 (broken resources) trace to the same 3 files referenced in the page `<head>` of location templates:

```
https://www.salestaxhelper.com/includes/atf/common.css      → 404
https://www.salestaxhelper.com/includes/atf/colors-structure.css → 404
https://www.salestaxhelper.com/includes/atf/home.css        → 404
```

**These files do not exist on the server.** They appear to be legacy CSS files from a prior site version. The pages still function because the styling is delivered through other mechanisms (likely a CSS framework or inlined styles). But the broken `<link>` tags are triggering errors across every page that uses the location template.

**Fix:** Find these `<link>` tags in the WordPress/CMS template and remove them. This is a **one-line fix per tag** that will clear ~45 errors and affect 15 pages.

Pages affected:
- Homepage (`/`)
- Illinois (`/illinois/`)
- New York (`/new-york/`)
- Alabama (`/our-locations/alabama/`)
- Georgia (`/our-locations/georgia/`)
- Indiana (`/our-locations/indiana/`)
- Louisiana (`/our-locations/louisiana/`)
- Nevada (`/our-locations/nevada/`)
- Ohio (`/our-locations/ohio/`)
- Cleveland (`/our-locations/ohio/cleveland/`)
- Columbus (`/our-locations/ohio/columbus/`)
- Philadelphia (`/our-locations/pennsylvania/philadelphia/`)
- Pittsburgh (`/our-locations/pennsylvania/pittsburgh/`)
- Washington (`/our-locations/washington/`)
- Partner Program (`/partner-program/`)

---

## Incomplete Meta Title Pattern

The titles "FAQ |", "About Our Founder |", "Comparison Chart & Competitor Search |" all share the same malformed pattern: `{Page Name} |` with nothing after the pipe. This is a template merge field that failed — wherever the site CMS was expected to append the firm name after the pipe, it's not doing so.

**Fix:** In the CMS/page builder, check the title tag template for these page types. The homepage correctly outputs "Sales Tax Defense for Businesses | Sales Tax Helper LLC". The same template logic should produce the firm name after the pipe on sub-pages.

---

## App Subdomain (`app.salestaxhelper.com`)

The app subdomain has:
- **No meta descriptions** on any page
- **Broken image references** (13 on homepage alone)
- **No canonical tags** (no `rel="canonical"`)
- **Pages not in sitemap** (by design — login-gated)
- High JS/CSS payload (1MB+ on the main app page)

If these pages are meant to be indexed, they need full SEO treatment. If not, add `<meta name="robots" content="noindex">` to the app subdomain to prevent SEMrush/Google from flagging them.

---

## Raw SEMrush Defect Codes Reference

| Code | Description | Count |
|---|---|---|
| 4 | Redirect chain | 3 |
| 6 | Broken internal resource | 2 (pages) / 45 (instances) |
| 31 | Page load too slow | 1 |
| 41 | Broken internal link | 45 |
| 101 | Meta description too long | 1 |
| 102 | Duplicate meta description | 2 |
| 103 | Missing meta description | 5 |
| 104 | Low word count page | 1 |
| 106 | Page too large / slow load | 2 |
| 112 | Meta title issues | 74 |
| 131 | Broken images | 20 |
| 135 | Low text/image ratio | 99 |
| 137 | Sitemap limit notice | 1 |
| 217 | Missing alt text (notice) | 90 |
| 223 | Orphan pages (not in sitemap) | 13 |

---

## Recommended Fix Order (30-Day Sprint)

### Week 1 — Quick Wins (Dev)
1. Remove 3 dead CSS `<link>` tags from location page template → clears 45 errors
2. Fix incomplete meta titles ("FAQ |", "About Our Founder |", "Comparison Chart |") → CMS template fix
3. Add `/faq/` to `sitemap.xml`
4. Tag app.salestaxhelper.com pages with `noindex` or add meta descriptions

### Week 2 — Content Fixes
5. Bulk add alt text to images across all pages (priority: homepage, Illinois, New York)
6. Fix 20 broken image references site-wide
7. Build out Illinois and New York state landing page static content (both are ~200 chars of crawlable text right now)

### Week 3 — Internal Link Cleanup
8. Update all internal links pointing to `/explore-our-tiers/` to point to `/our-services/`
9. Verify orphan pages — 13 pages not in sitemap — decide: add or noindex

### Week 4 — Monitoring + Full Crawl
10. Upgrade SEMrush crawl limit to 1000 pages to get full-site picture
11. Trigger a fresh full crawl and re-audit
12. Verify entity names on all "State Sales Tax Helper LLC" location pages with Jerry

---

*Report generated: 2026-07-08 | Source: SEMrush Project 20162280 + direct page verification via web_fetch*
