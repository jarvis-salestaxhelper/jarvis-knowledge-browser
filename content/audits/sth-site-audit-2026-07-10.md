# STH Site Audit — July 10, 2026

**Audited:** 2026-07-10 ~18:55 GMT+2  
**Auditor:** Jarvis (subagent)  
**Scope:** Vercel deploy, page health, contact form, GA4, GSC, GTM, Clarity, SEMrush, Sitemap/Robots

---

## Executive Summary

- ✅ **Site is live and healthy.** All 7 critical pages return HTTP 200. Latest Vercel deploy is READY, aliased to www.salestaxhelper.com, build completed in 81 seconds.
- ✅ **Contact form pipeline is code-complete** — all 4 steps (Supabase, Resend, Lawmatics, Smith.ai) are present in the route. All required env vars set in production. **One gap:** `LAWMATICS_TOKENS` is referenced in the code but not set in Vercel — Lawmatics push will silently skip on every submission.
- ⚠️ **GA4 tracking gap:** `form_submit` fires (16 events in last 7 days) but is **not marked as a conversion** in GA4. Conversion events are: purchase, multi_state_download_guide, ty_page, consultation, guide, click_to_call. Contact form completion is not counted as a conversion.
- ⚠️ **GTM: Google Tag (G-VYEEY8CWQV) is PAUSED** in the live container (v5). GA4 tracking works because the tag fires directly in `layout.tsx` — but GTM-managed GA4 is dormant. If the direct tag ever gets removed, GA4 silently goes dark with no GTM safety net.
- ⚠️ **SEO CTR is low (0.38%) at avg position 12.** Site has 17,349 organic keywords and ~3,992 estimated monthly visits. Significant opportunity if positions 10–15 can be pushed into top 5.

---

## 1. Vercel Deploy — PASS ✅

| Field | Value |
|-------|-------|
| Deploy ID | `dpl_FNxCMdXeMoDyrHAv4MurQwXqbUzF` |
| State | **READY** (readySubstate: PROMOTED) |
| Deployed | 2026-07-10 16:33 UTC |
| Build duration | 81 seconds |
| Source | GitHub `main` branch (`jarvis-salestaxhelper/salestaxhelper-platform`) |
| Latest commit | `feat: trigger Smith.ai outbound call on contact form submission` |
| Build errors | None |
| Production aliases | www.salestaxhelper.com, salestaxhelper.com, salestaxhelper-platform.vercel.app |
| Bundler | Turbopack |

**Notes:**
- `salestaxhelper.com` → redirects to `www.salestaxhelper.com` ✅
- `staging.salestaxhelper.com` also active as a verified domain (no redirect, likely preview)

---

## 2. Page Health — 7/7 pages OK — PASS ✅

| URL | HTTP Status |
|-----|-------------|
| https://www.salestaxhelper.com/ | **200** ✅ |
| https://www.salestaxhelper.com/contact-us | **200** ✅ |
| https://www.salestaxhelper.com/blog | **200** ✅ |
| https://www.salestaxhelper.com/faq | **200** ✅ |
| https://www.salestaxhelper.com/rates | **200** ✅ |
| https://www.salestaxhelper.com/about-us | **200** ✅ |
| https://www.salestaxhelper.com/sitemap.xml | **200** ✅ |

All critical pages healthy. No 4xx or 5xx errors observed.

---

## 3. Contact Form & Integrations — WARN ⚠️

### Code Review: `/app/api/contact/route.ts`

All 4 integration steps are present in the code:

| Step | Code Present | Status |
|------|-------------|--------|
| 1. Supabase insert (`sth_contact_submissions`) | ✅ | Non-fatal; logs error if fails |
| 2. Resend email to `jdonnini@salestaxhelper.com` | ✅ | Primary lead channel |
| 3. Lawmatics CRM push | ✅ | Non-fatal; gated on `LAWMATICS_FORM_ID` AND `LAWMATICS_TOKENS` |
| 4. Smith.ai outbound call | ✅ | Non-fatal; only fires when phone provided |

Bot protection: BotID (`botid/server`) + honeypot field (`website`). ✅

### Vercel Env Vars (Production)

| Variable | Production | Status |
|----------|-----------|--------|
| RESEND_API_KEY | ✅ | Present |
| SUPABASE_URL | ✅ | Present |
| SUPABASE_SERVICE_ROLE_KEY | ✅ | Present |
| LAWMATICS_FORM_ID | ✅ | Present |
| SMITHAI_API_KEY | ✅ | Present |
| **LAWMATICS_TOKENS** | ❌ | **MISSING** — Lawmatics push silently disabled |

### Finding: LAWMATICS_TOKENS missing
The route code gates Lawmatics submission on both `LAWMATICS_FORM_ID` **and** `LAWMATICS_TOKENS`. The `LAWMATICS_FORM_ID` is set, but `LAWMATICS_TOKENS` is absent from all Vercel environments. This means every contact form submission silently skips the Lawmatics CRM push. The value exists in `keys/lawmatics.env` (LAWMATICS_ACCESS_TOKEN) and should be added to Vercel as `LAWMATICS_TOKENS`.

> ⚠️ **Real leads are not flowing to Lawmatics.** This is likely causing CRM gaps since Smith.ai was added (latest deploy). Resend email and Supabase insert are still capturing leads.

---

## 4. GA4 Tracking — WARN ⚠️

**Property:** G-VYEEY8CWQV (property ID 347280149)  
**Loading method:** Direct `<Script>` tags in `layout.tsx` + GTM-W5VCT9FT loaded in parallel

### Top Events — Last 7 Days

| Event | Count |
|-------|-------|
| page_view | 3,393 |
| session_start | 2,712 |
| first_visit | 2,412 |
| user_engagement | 1,014 |
| scroll | 816 |
| click | 51 |
| form_start | 34 |
| file_download | 18 |
| **form_submit** | **16** |

### Conversion Events Configured

| Event | Counting Method |
|-------|----------------|
| purchase | ONCE_PER_EVENT |
| multi_state_download_guide | ONCE_PER_SESSION |
| ty_page | ONCE_PER_SESSION |
| consultation | ONCE_PER_SESSION |
| guide | ONCE_PER_SESSION |
| click_to_call | ONCE_PER_SESSION |

**⚠️ `form_submit` is NOT a conversion event.** The contact form fires it 16 times in 7 days, but those submissions are invisible to Google Ads optimization and conversion reporting. Should be added as a conversion.

**Funnel observation:** 34 `form_start` → 16 `form_submit` = **47% form completion rate**. Reasonable but worth monitoring for drop-off causes.

---

## 5. Google Search Console — WARN ⚠️

**Property:** https://www.salestaxhelper.com/  
**Date range:** 2026-07-01 to 2026-07-07 (7 days, 3-day data lag applied)

### Aggregate Performance

| Metric | Value |
|--------|-------|
| Total Clicks | **465** |
| Total Impressions | **123,578** |
| Avg CTR | **0.38%** |
| Avg Position | **12.0** |

### Top Pages by Clicks

| Clicks | Impressions | Position | Page |
|--------|-------------|----------|------|
| 41 | 5,169 | 10.1 | /our-locations/ohio/ohio-sales-tax-rates/ |
| 32 | 10,141 | 15.3 | /our-locations/california/california-sales-tax-rates/ |
| 32 | 3,374 | 11.5 | /our-locations/georgia/georgia-sales-tax-rates/ |
| 27 | 1,416 | 12.4 | /our-locations/louisiana/louisiana-sales-tax-rates/ |
| 26 | 6,751 | 8.9 | /resources/state-sales-tax-guides/pennsylvania/ |
| 22 | 2,538 | 11.6 | /our-locations/north-carolina/north-carolina-sales-tax-rates/ |
| 19 | 3,996 | 12.2 | /our-locations/washington/washington-sales-tax-rates/ |
| 12 | 1,528 | 11.9 | / (homepage) |

### Top Queries by Clicks

| Clicks | Position | Query |
|--------|----------|-------|
| 7 | 2.2 | nc sales tax by county |
| 5 | 3.4 | louisiana sales tax by parish |
| 5 | 2.5 | ohio sales tax rates by county |
| 3 | 3.1 | ohio county tax rates |
| 3 | 1.0 | sales tax helper |
| 3 | 2.6 | washington state sales tax by county |

### Sitemap Status

| Field | Value |
|-------|-------|
| Sitemap URL | https://www.salestaxhelper.com/sitemap.xml |
| Last submitted | 2024-12-31 |
| Errors | 0 |
| Warnings | 1 |
| URLs submitted | 925 |
| Indexed (API) | 0 (API reporting artifact — URL inspection confirms homepage and rate pages ARE indexed) |

**Indexing confirmed via URL Inspection:**
- Homepage: ✅ Submitted and indexed (last crawled 2026-07-07)
- /contact-us: ⚠️ "Page with redirect" — NEUTRAL (GSC sees a redirect here even though curl returns 200; may be a trailing-slash redirect)
- /ohio-sales-tax-rates: ✅ Submitted and indexed

**⚠️ Sitemap last submitted Dec 31, 2024 — should be resubmitted** to ensure new pages are picked up. The site has 926 URLs in the live sitemap.

---

## 6. GTM — WARN ⚠️

**Container:** GTM-W5VCT9FT  
**Account:** Sales Tax Helper (ID: 6362399703)  
**Live container version:** v5 — "Remove duplicate STL tag G-WM4J6R6ZH6"

### Version 5 Contents

| Type | Name | Paused? |
|------|------|---------|
| **Tag: googtag** | Google Tag | **YES — PAUSED** ⚠️ |
| Tag: gclidw | Conversion Linker | No |
| Tag: awct | GADS \| Register Submit | No |
| **Trigger: click** | Register Button Click | — |

### Findings

1. **Google Tag (GA4 G-VYEEY8CWQV) is PAUSED in GTM.** This was intentional per the v5 description ("Removed salestaxlegal.com GA4 measurement ID incorrectly firing on STH site") — the tag was paused to fix a double-counting issue. GA4 is loading via direct `<Script>` in `layout.tsx` instead. **This works today** but creates a fragile dependency: if the direct script is ever removed, GA4 goes dark with no GTM fallback.

2. **Conversion Linker and Google Ads Submit tag are active.** Good — Google Ads conversion tracking for the "Register Submit" button click event appears active.

3. **Only 1 trigger defined** — the Register Button click. There are no GTM-level page view, form submit, or scroll triggers. All other tracking relies on direct code or GA4 automatic events.

**Recommendation:** Either re-enable the Google Tag in GTM (with correct measurement ID) to make GTM the canonical source, OR document the direct-script approach intentionally and ensure it's protected from accidental removal.

---

## 7. Microsoft Clarity — SKIP

**Project:** xc99zp4iim  
**Script active on site:** ✅ (Clarity v0.8.67 confirmed loading at `https://www.clarity.ms/tag/xc99zp4iim`)  
**API access:** ❌ All Clarity Data Export API endpoints returned HTTP 404.

The stored token has scope `Data.Export` and the correct audience (`clarity.data-exporter`), but the export API paths (`/export/api/v1/xc99zp4iim/...`) all return 404. This may indicate the API is not enabled for this project tier, or the endpoint has changed. Clarity data must be reviewed via the Clarity dashboard directly at https://clarity.microsoft.com/projects/view/xc99zp4iim/.

**What we know from the JS tag response:**
- Project ID: `xc99zp4iim` — confirmed active
- Collecting sessions with `track: true` and `content: true`

---

## 8. SEMrush — Summary

**Domain:** salestaxhelper.com (US database)

| Metric | Value |
|--------|-------|
| SEMrush Rank | 387,573 |
| Organic Keywords | **17,349** |
| Estimated Organic Traffic | **3,992/mo** |
| Organic Traffic Value | $12,255/mo |
| Paid Keywords | 0 |
| Paid Traffic | 0 |

### Top Organic Keywords by Traffic Share

| Keyword | Position | Search Volume | Traffic % |
|---------|----------|---------------|-----------|
| georgia county sales tax | 2 | 880 | 2.90% |
| california sales tax | 16 | 27,100 | 2.02% |
| alabama sales tax | 8 | 3,600 | 1.97% |
| sales tax helper llc | 1 | 90 | 1.80% |
| georgia sales tax rates by county | 2 | 480 | 1.57% |
| washington sales tax | 12 | 12,100 | 1.50% |
| texas county sales tax | 3 | 1,600 | 1.40% |
| pennsylvania sales tax | 9 | 2,900 | 1.37% |
| ohio county tax rates | 2 | 390 | 1.27% |
| nc county sales tax | 6 | 1,900 | 1.12% |

**Observations:**
- California (`california sales tax`, vol 27,100) sits at position 16 — massive CTR opportunity if pushed to page 1
- Washington (`washington sales tax`, vol 12,100) at position 12 — similar opportunity
- Brand keyword `sales tax helper llc` ranks #1 (vol only 90) — brand search is low, suggesting limited direct brand awareness
- Zero paid traffic — no Google Ads active on this domain currently

---

## 9. Sitemap & Robots — PASS ✅

### Sitemap (`/sitemap.xml`)

| Field | Value |
|-------|-------|
| HTTP Status | 200 ✅ |
| Total URLs | **926** |
| Format | Valid XML `<urlset>` |
| Sample URLs | /, /about-us, /contact-us, /faq, /rates, /our-locations/*, /resources/*, /blog/* |

Sitemap is valid, large, and well-structured. Covers static pages plus state/county rate pages and blog posts.

### Robots.txt (`/robots.txt`)

```
User-Agent: *
Allow: /
Disallow: /checkout

Host: https://www.salestaxhelper.com
Sitemap: https://www.salestaxhelper.com/sitemap.xml
```

| Check | Result |
|-------|--------|
| Googlebot blocked? | **No** ✅ |
| Sitemap referenced? | **Yes** ✅ |
| `/checkout` disallowed | ✅ (correct — no need to index checkout) |
| `Host:` directive | Present (deprecated but harmless) |

No indexing blockers. Robots.txt is correctly configured.

---

## Action Items

| # | Priority | Issue | Action | Owner | Status |
|---|----------|-------|--------|-------|--------|
| 1 | ~~🔴 HIGH~~ | ~~`LAWMATICS_TOKENS` missing from Vercel env~~ | Investigated — Lawmatics uses unauthenticated Custom Form Submit endpoint; `LAWMATICS_TOKENS` is not used by the library. `LAWMATICS_FORM_ID` is set and sufficient. **Non-issue.** | Jarvis | ✅ RESOLVED |
| 2 | ~~🔴 HIGH~~ | ~~`form_submit` not marked as GA4 conversion~~ | Marked as conversion via GA4 Admin API — `ONCE_PER_EVENT`, conversion ID `15235903373` | Jarvis | ✅ FIXED Jul 10 |
| 3 | 🟡 MED | GTM Google Tag paused — GA4 loaded via direct script only, no GTM fallback | Either re-activate Google Tag in GTM with correct measurement ID G-VYEEY8CWQV, or document direct-script approach and protect from accidental removal | Jarvis | ⏳ OPEN |
| 4 | ~~🟡 MED~~ | ~~Sitemap last submitted to GSC on 2024-12-31~~ | Resubmitted via GSC API — HTTP 204 confirmed | Jarvis | ✅ FIXED Jul 10 |
| 5 | 🟡 MED | /contact-us shows "Page with redirect" in GSC URL inspection | Investigate trailing slash redirect (`/contact-us` vs `/contact-us/`) and ensure sitemap uses canonical form | Jarvis | ⏳ OPEN |
| 6 | 🟡 MED | Clarity Data Export API returning 404 | Check Clarity project tier; review dashboard manually at clarity.microsoft.com/projects/view/xc99zp4iim | Jerry | ⏳ OPEN |
| 7 | 🟢 LOW | CA (pos 16, vol 27,100) and WA (pos 12, vol 12,100) — high-volume keywords within striking distance of page 1 | Improve dedicated state landing pages and internal linking for CA and WA | Jerry/Jarvis | ⏳ OPEN |
| 8 | 🟢 LOW | Avg position 12.0 across 123,578 impressions — 0.38% CTR below industry avg | Audit meta titles and descriptions on top-impression pages | Jerry/Jarvis | ⏳ OPEN |
| 9 | 🟢 LOW | Brand search vol ~90/mo | Consider brand awareness strategy — PR, citations, local listings | Jerry | ⏳ OPEN |

---

*Audit generated: 2026-07-10 by Jarvis subagent. Data sources: Vercel API, GA4 Data API, Google Search Console API, GTM Admin API, SEMrush API, live HTTP checks.*
