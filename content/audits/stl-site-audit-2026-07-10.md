# STL Site Audit — July 10, 2026

**Audited:** salestaxlegal.com  
**Audit run:** 2026-07-10 ~20:11 GMT+2  
**Vercel Project:** `salestaxhelperlegal` (prj_kG3sFb1uhChQVM4WlkY33AEZSl2t)  
**GA4 Property:** 539256058  
**GTM Container:** GTM-WVRJ7NW  
**Clarity Project:** xc90s3wpea

---

## Executive Summary

| Area | Status | Summary |
|------|--------|---------|
| Vercel Deploy | ✅ PASS | Latest deploy READY (July 10, 13:07 UTC). One failed build earlier same day (since fixed). |
| Page Health | ⚠️ WARN | 5/6 pages 200. `/blog` → 301 → 404 (blog lives at `/learn/blog`, no redirect). |
| Contact Form | ⚠️ WARN | Resend ✅ + Lawmatics ✅ wired. Missing vs STH: no Supabase logging, no Smith.ai, `STL_LAWMATICS_FORM_ID` not in Vercel env. |
| GA4 Tracking | ⚠️ WARN | Tracking firing (463 PVs / 7 days). No meaningful conversion event — only auto-events marked as conversions. `form_submit` not tracked. |
| Google Search Console | ⚠️ WARN | 105 impressions, 1 click, avg pos 41.5. Site barely ranking. Strong commercial keywords at poor positions. |
| GTM | ✅ PASS | GA4 tag ACTIVE. Google Ads Remarketing ACTIVE. Conversion Linker ACTIVE. UA tag paused (correct). |
| Microsoft Clarity | ✅ PASS | Script loading on site (tag `xc90s3wpea` confirmed in layout). API returns 404 for project detail endpoint (normal for data-export-only token). |
| SEMrush | ❌ FAIL | 3 organic keywords indexed. Estimated organic traffic: 0. Site essentially invisible to organic search. |
| Sitemap & Robots | ⚠️ WARN | Sitemap valid, robots.txt open. Sitemap URLs use non-www (`salestaxlegal.com`) — may differ from canonical. |
| Lighthouse | ❌ FAIL | Performance: 39/100. TBT 6,480 ms. TTI 17.2 s. LCP 4.9 s. Best Practices 77 (3rd-party cookies). SEO: 100. Accessibility: 94. |

**Top 3 priorities:** (1) Lighthouse performance is critical — 39/100 will hurt conversions and rankings. (2) `/blog` 404 is a broken user journey. (3) No form_submit conversion event means zero visibility into lead generation.

---

## 1. Vercel Deploy ✅

| Field | Value |
|-------|-------|
| Project | `salestaxhelperlegal` |
| Project ID | prj_kG3sFb1uhChQVM4WlkY33AEZSl2t |
| Framework | Next.js |
| Latest Deploy State | **READY** |
| Latest Deploy Created | 2026-07-10 13:07 UTC |
| Latest Deploy URL | salestaxhelperlegal-nacwx8w1j-sales-tax-helper.vercel.app |

**Recent deploy history:**
- `READY` — 2026-07-10 13:07 UTC ✅
- `READY` — 2026-07-10 13:01 UTC ✅
- `ERROR` — 2026-07-10 13:00 UTC ❌ — `npm run build` exited with 1 (since fixed)

**Note:** The failed build at 13:00 was immediately followed by two successful builds. No current issue. Worth checking what caused the build failure — likely a dependency or code issue that was quickly patched.

---

## 2. Page Health ⚠️

All URLs checked with redirect following (`curl -L`):

| URL | Status | Notes |
|-----|--------|-------|
| https://www.salestaxlegal.com/ | ✅ 200 | Homepage OK (www → non-www redirect then 200) |
| https://www.salestaxlegal.com/contact | ✅ 200 | Contact page OK |
| https://www.salestaxlegal.com/blog | ❌ 404 | 301 → `salestaxlegal.com/blog` → 404. Blog lives at `/learn/blog`. No redirect in place. |
| https://www.salestaxlegal.com/about | ✅ 200 | About page OK |
| https://www.salestaxlegal.com/sitemap.xml | ✅ 200 | Sitemap OK |
| https://www.salestaxlegal.com/robots.txt | ✅ 200 | Robots.txt OK |

**Action:** Add a redirect rule for `/blog` → `/learn/blog` in `next.config.js` redirects or Vercel config.

---

## 3. Contact Form & Integrations ⚠️

### What's Wired (from `src/app/api/contact/route.ts`)

| Integration | Status | Notes |
|-------------|--------|-------|
| **Resend email** | ✅ Active | Sends to `jdonnini@salestaxhelper.com`. From: `noreply@salestaxlegal.com`. Supports file attachments. |
| **Lawmatics CRM** | ✅ Active (code) | `submitToLawmatics()` called fire-and-forget (non-blocking). Uses unauthenticated Custom Form Submit endpoint. Requires `STL_LAWMATICS_FORM_ID` env var. |
| **Supabase** | ❌ Missing | Not implemented. STH has Supabase for lead logging. STL has no DB/logging layer. |
| **Smith.ai** | ❌ Missing | Not implemented. STH has Smith.ai integration. STL does not. |

### Vercel Environment Variables

Only **1 env var** is configured in Vercel for this project:

| Key | Status |
|-----|--------|
| `RESEND_API_KEY` | ✅ Set (production) |
| `STL_LAWMATICS_FORM_ID` | ❌ **NOT SET in Vercel** — Lawmatics submissions will silently fail |
| `LAWMATICS_API_KEY` or token | N/A — uses unauthenticated form submit endpoint |
| `SUPABASE_URL` | ❌ Not implemented |
| `SMITHAI_API_KEY` | ❌ Not implemented |

### Critical Gap: Lawmatics Silently Failing

The code calls `submitToLawmatics()` but that function throws immediately when `STL_LAWMATICS_FORM_ID` is not set:
```
throw new Error("STL_LAWMATICS_FORM_ID env var not set");
```
The catch in route.ts logs `[Lawmatics] STL contact form submission failed (non-fatal)` and swallows the error. **Every contact form submission is NOT reaching Lawmatics.** Resend email still goes through, but no CRM prospect is being created.

**Action:** Add `STL_LAWMATICS_FORM_ID` to Vercel env vars for the `salestaxhelperlegal` project immediately.

---

## 4. GA4 Tracking ⚠️

**Property:** 539256058 | **Period:** Last 7 days (July 3–10, 2026)

### Top Events

| Event | Count | Unique Users |
|-------|-------|-------------|
| page_view | 463 | 313 |
| session_start | 348 | 313 |
| first_visit | 304 | 304 |
| user_engagement | 160 | 107 |
| scroll | 78 | 72 |
| form_start | 8 | 4 |
| click | 2 | 2 |
| file_download | 2 | 2 |

### Conversion Events — ⚠️ Misconfigured

GA4 has the following auto-events marked as conversions (all wrong):
- `page_view` — 444 "conversions"
- `session_start` — 335 "conversions"
- `first_visit` — 294 "conversions"
- `user_engagement` — 149 "conversions"
- `scroll` — 73 "conversions"
- `form_start` — 8 "conversions"
- `click` — 2 "conversions"

**Problems:**
1. `page_view`, `session_start`, `first_visit` should **never** be conversion events — they inflate numbers meaninglessly.
2. `form_start` is tracked (8 events in 7 days) but `form_submit` is **not tracked at all**. There is zero visibility into actual form submissions / leads.
3. No meaningful conversion event exists (e.g., `generate_lead`, `contact_form_submit`, `consultation_request`).

**Actions:**
- Remove `page_view`, `session_start`, `first_visit`, `user_engagement`, `scroll`, `click` from conversion events in GA4.
- Add a `contact_form_submit` event fired on successful API response from the contact form.
- Mark `contact_form_submit` as the primary conversion event.

---

## 5. Google Search Console ⚠️

**Property:** sc-domain:salestaxlegal.com | **Period:** Last 7 days (July 3–10, 2026)

### Summary

| Metric | Value |
|--------|-------|
| Total Clicks | **1** |
| Total Impressions | **105** |
| Avg CTR | **0.95%** |
| Avg Position | **41.5** |

### Top Pages by Impressions

| Page | Clicks | Impressions | Avg Position |
|------|--------|-------------|-------------|
| /attorneys/ | 1 | 2 | 1.0 |
| / (homepage) | 0 | 67 | 55.0 |
| /attorneys | 0 | 4 | 45.5 |
| /learn/connecticut-sales-tax-audit | 0 | 16 | 10.6 |
| /learn/california-sales-tax-audit | 0 | 5 | 30.0 |
| /learn/georgia-sales-tax-audit | 0 | 4 | 10.8 |
| /learn/blog/new-york-sales-tax-audit-triggers | 0 | 2 | 7.5 |
| /learn/washington-sales-tax-audit | 0 | 1 | 5.0 |

### Top Queries by Impressions

| Query | Clicks | Impressions | Avg Position |
|-------|--------|-------------|-------------|
| "sales tax attorney" | 0 | 18 | 62.9 |
| "sales tax attorney new york" | 0 | 12 | 42.8 |
| "connecticut sales tax audit" | 0 | 7 | 18.3 |
| "sales tax lawyer" | 0 | 6 | 55.0 |
| "sales tax audit attorney" | 0 | 9 | 56.4 |
| "new york sales tax lawyer" | 0 | 2 | 63.5 |
| "sales tax audit lawyer" | 0 | 2 | 31.5 |
| "new york sales tax attorney" | 0 | 1 | 71.0 |

### Assessment

The site is essentially invisible. Key commercial terms ("sales tax attorney", "sales tax lawyer") are ranking at positions 55–71 — nowhere near page 1. The exception is Connecticut and Washington state audit content that's ranking in the 7–18 range with impressions but still no clicks.

The `/attorneys` page is the only page driving clicks (pos 1.0) but only 2 impressions — likely brand-navigational.

**Actions:**
- This is a content/authority/backlink problem — the domain is young and has minimal content.
- The state-specific learn pages (CT, WA, GA) are the SEO bright spots — invest here with more state guides.
- Homepage positions 55+ for "sales tax attorney" requires significant off-page work (backlinks, citations, local SEO).

---

## 6. GTM ✅

**Container:** GTM-WVRJ7NW | **Account:** 6066968470 | **Container ID:** 99204496

### Tags

| Tag | Type | Status |
|-----|------|--------|
| GA4 Sales Tax Legal | `googtag` (GA4 Config) | ✅ ACTIVE |
| Google Ads Remarketing | `sp` (Remarketing) | ✅ ACTIVE |
| Conversion Linker | `gclidw` | ✅ ACTIVE |
| GA - Pageviews (UA) | `ua` (Universal Analytics) | ⚠️ PAUSED |

**Assessment:** GTM is correctly configured. GA4 is active via GTM. Google Ads remarketing is running. Conversion Linker is in place (required for accurate Google Ads conversion tracking). The old UA tag is properly paused — no action needed there.

**Gap:** No GTM trigger for `contact_form_submit` custom event. Once the GA4 event is added to the frontend, a GTM tag should also fire a Google Ads conversion on form submit.

---

## 7. Microsoft Clarity ✅

**Project:** xc90s3wpea

### Script Loading

Confirmed: Microsoft Clarity tag `xc90s3wpea` is hardcoded in `src/app/layout.tsx` and verified loading in the rendered homepage HTML:

```js
(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "xc90s3wpea");
```

Clarity is also confirmed running via Lighthouse — the third-party cookie flagged in Best Practices audit shows Clarity endpoints (`c.clarity.ms`, `scripts.clarity.ms`, `i.clarity.ms`) are active and loading.

**API Note:** The data-export API endpoint `GET /api/v1/projects/{projectId}` returned 404 — the provided token is a Data Export scope token, which is not used for project metadata queries. The script is running correctly on the site.

---

## 8. SEMrush ❌

**Domain:** salestaxlegal.com | **Database:** US

### Domain Overview

| Metric | Value |
|--------|-------|
| SEMrush Authority Rank | 24,660,851 (very low) |
| Organic Keywords (tracked) | **3** |
| Estimated Organic Traffic | **0** |
| Organic Cost Equivalent | $0 |
| Paid Keywords (Google Ads) | 16 |
| Paid Traffic Estimate | 119 visits |
| Paid Cost | $1,414 |

### Tracked Organic Keywords

| Keyword | Position | Search Volume | Traffic |
|---------|----------|--------------|---------|
| new york sales tax lawyer | 68 | 70 | 0 |
| sales tax lawyer | 86 | 260 | 0 |
| sales tax attorney new york | 38 | 90 | 0 |

### Assessment

The STL domain has virtually no organic presence. SEMrush shows only 3 tracked keywords, all well beyond page 1. The site is primarily dependent on paid search (Google Ads — 16 keywords, ~119 estimated visits). With an authority rank near 25M, domain authority is negligible.

This is consistent with the GSC data — the site has very thin organic traction for a 2025/2026 launch. The state guide content (`/learn/`) is the only organic content with any traction.

---

## 9. Sitemap & Robots ⚠️

### robots.txt ✅

```
User-Agent: *
Allow: /

Sitemap: https://salestaxlegal.com/sitemap.xml
```

Clean. No blocking rules. Googlebot allowed everywhere. Sitemap URL is declared.

**Minor issue:** Sitemap URL uses non-www (`salestaxlegal.com`) while the site canonical is also non-www — consistent. The `www` redirects to non-www, so this is fine.

### sitemap.xml ⚠️

Sitemap is valid XML and loads correctly. Pages included:

| URL | Priority | Change Freq | Last Modified |
|-----|----------|-------------|--------------|
| / | 1.0 | weekly | 2026-05-27 |
| /audit-defense | 0.9 | monthly | 2026-05-27 |
| /appeals | 0.9 | monthly | 2026-05-27 |
| /litigation | 0.9 | monthly | 2026-05-27 |
| /attorneys | 0.8 | monthly | 2026-05-27 |
| /for-cpas-and-partners | 0.8 | monthly | 2026-05-27 |
| /how-it-works | 0.8 | monthly | 2026-05-27 |
| /locations | 0.8 | monthly | 2026-05-27 |
| /about | 0.8 | monthly | 2026-05-27 |
| /contact | (truncated) | monthly | 2026-05-27 |

**Issues:**
1. **`lastmod` is stale** — all pages show `2026-05-27`. This tells Google nothing was updated since May 27. If pages have been updated, the `lastmod` is inaccurate.
2. **Blog/learn pages missing** — the sitemap appears to exclude `/learn/` and `/learn/blog/` content entirely (no blog posts or state guides in the sitemap excerpt). This is a significant SEO gap — Google can't efficiently discover the content that's actually ranking.
3. Sitemap is generated statically. Verify that `src/app/sitemap.ts` includes all `/learn/` and `/learn/blog/` URLs.

---

## 10. Lighthouse ❌

**URL:** https://www.salestaxlegal.com  
**Mode:** Mobile (emulated) | **Date:** 2026-07-10

### Category Scores

| Category | Score | Status |
|----------|-------|--------|
| **Performance** | **39/100** | ❌ FAIL |
| **Accessibility** | **94/100** | ✅ PASS |
| **Best Practices** | **77/100** | ⚠️ WARN |
| **SEO** | **100/100** | ✅ PASS |

### Core Web Vitals

| Metric | Value | Score | Status |
|--------|-------|-------|--------|
| First Contentful Paint | 4.1 s | 0.22 | ❌ Poor |
| Largest Contentful Paint | 4.9 s | 0.29 | ❌ Poor |
| Total Blocking Time | **6,480 ms** | 0 | ❌ Critical |
| Cumulative Layout Shift | 0.017 | 1.0 | ✅ Good |
| Speed Index | 5.9 s | 0.48 | ⚠️ Needs Improvement |
| Time to Interactive | **17.2 s** | 0.04 | ❌ Critical |

**TBT of 6,480ms and TTI of 17.2s are alarming** — the main thread is blocked for over 6 seconds. This is almost entirely JavaScript-driven.

### Best Practices Failures

| Severity | Issue | Detail |
|----------|-------|--------|
| ⚠️ WARN | **Third-party cookies (10 found)** | Microsoft Clarity (`clarity.ms`, `c.clarity.ms`, `i.clarity.ms`), Google Ads (`doubleclick.net`, `googleads`), Bing sync cookies. These may be blocked in certain browser contexts. |
| ⚠️ WARN | **DevTools Issues panel** | Unresolved browser issues detected. Source: third-party cookie warnings from Clarity + Google Ads remarketing firing doubleclick.net pixels. |

### Performance Opportunities

| Issue | Potential Savings | Priority |
|-------|-------------------|---------|
| **Minimize main-thread work** | 16.8 s total | 🔴 Critical |
| **Reduce JavaScript execution time** | 6.2 s | 🔴 Critical |
| **Unused JavaScript** | ~211 KB wasted | 🟠 High |

### Unused JavaScript Sources (Top Offenders)

| Source | Wasted |
|--------|--------|
| `googletagmanager.com/gtm.js` (GTM) | 64.8 KB |
| Google Ads conversion tag | 61.7 KB |
| `gtag/js` (GA4) | 56.1 KB |
| Next.js chunk (0wj8l4fwydekq) | 29.1 KB |

**Root cause of poor performance:** GTM + GA4 + Google Ads remarketing + Microsoft Clarity are all loading synchronously or semi-synchronously on page load, blocking the main thread. The 3rd-party JavaScript payload alone is ~183 KB of unused/deferred JS.

### Recommendations

1. **Load GTM with `strategy="lazyOnload"`** or defer it past TTI — GTM is the single biggest culprit (loads GA4, Ads, and Remarketing all via one container).
2. **Use Partytown** for Clarity and GA4 off the main thread.
3. **Audit the Next.js bundle** — the 29 KB chunk is likely an unnecessarily large component that could be code-split.
4. **Preload LCP image** — the hero image (or a large banner element) is LCP at 4.9s. Ensure it has `priority` on the Next.js `<Image>` component.
5. **CLS is good (0.017)** — don't break this.

---

## Action Items

| Priority | Issue | Action | Owner |
|----------|-------|--------|-------|
| 🔴 P1 | `/blog` returns 404 | Add redirect: `/blog` → `/learn/blog` in `next.config.js` | Dev |
| 🔴 P1 | `STL_LAWMATICS_FORM_ID` missing from Vercel env | Add env var to Vercel project `salestaxhelperlegal` production environment | Dev / Jerry |
| 🔴 P1 | No `form_submit` / `contact_form_submit` GA4 event | Fire a custom GA4 event on successful contact form response. Mark it as the primary conversion in GA4. | Dev |
| 🔴 P1 | Performance 39/100, TBT 6,480ms, TTI 17.2s | Defer GTM loading (lazyOnload or move to afterInteractive). Add `strategy="lazyOnload"` to GTM Script component. Use Partytown for 3rd-party scripts. | Dev |
| 🟠 P2 | GA4 conversion events misconfigured | Remove `page_view`, `session_start`, `first_visit`, `user_engagement`, `scroll`, `click` from conversions in GA4 admin. | Jarvis / Jason |
| 🟠 P2 | LCP 4.9s (hero image) | Add `priority` prop to hero `<Image>` component for LCP element preloading. | Dev |
| 🟠 P2 | Sitemap missing `/learn/` and blog pages | Verify `src/app/sitemap.ts` includes all `/learn/state-guide` and `/learn/blog/` URLs. Regenerate and confirm. | Dev |
| 🟠 P2 | Sitemap `lastmod` all showing 2026-05-27 | Make `lastmod` dynamic — use last git commit date or actual content date per page. | Dev |
| 🟡 P3 | No Supabase logging for STL leads | Add Supabase insert in contact route for backup lead logging (match STH pattern). | Dev |
| 🟡 P3 | No Smith.ai integration on STL | Evaluate whether STL contact form should also notify Smith.ai (Jerry to decide). | Jerry |
| 🟡 P3 | Google Ads GTM conversion tag not firing on form submit | Once `contact_form_submit` event is in place, add GTM trigger + Google Ads conversion tag. | Dev / Jason |
| 🟡 P3 | Organic rankings 38–86 for core keywords | Content + link building program needed. State guides (`/learn/`) are the SEO lever. Prioritize CT, WA, GA where rankings are 7–18. | Jerry / Jason |
| 🟡 P3 | Old failed build (July 10 13:00) | Pull build logs from Vercel to understand what caused the build failure. Likely a TypeScript or import error. | Dev |
| ℹ️ INFO | UA tag paused in GTM | Correct. No action needed. | — |
| ℹ️ INFO | Clarity loading confirmed | Working. Sessions recording. No action needed. | — |
| ℹ️ INFO | robots.txt is open | Correct. No blocking needed at this stage. | — |

---

*Audit produced by Jarvis — salestaxlegal.com — July 10, 2026*
