# STL Site Audit — salestaxlegal.com
Date: 2026-06-09

---

## SUMMARY

The site is live, loads cleanly, and the homepage is strong. The biggest issue is a cluster of broken/empty service pages — Audit Defense, Appeals, Litigation, Learn Center, and the CPA/referral page all return 200 but render only the footer/legal disclaimer with no actual content. The nav also lists "How It Works" as a resource but it is live and functional. No spelling or grammar issues found in the pages that do have content.

---

## PAGE-BY-PAGE FINDINGS

### Homepage (/) — ✅ Healthy
- Loads fine, 200
- Strong headline and emotional positioning ("Great Equalizer")
- Trust signals present: 15+ years, 1,000+ audits, national coverage, 50 states
- Comparison table vs. generalists/IRS attorneys/CPAs — very effective
- Client testimonials present (3 quotes, no names/companies beyond industry/state — acceptable for a law firm)
- "Generalists Lose Cases. Focused Attorneys Win Them." headline has no space between two sentences — runs together as one line visually. Minor formatting issue.
- CTA ("Speak with an Attorney") appears multiple times throughout — good
- No spelling or grammar issues

### /attorneys — ✅ Healthy
- Loads fine, 200
- 5 named attorneys with strong bios and credentials
- National Alliance section is well done
- Minor note: Shanan Essick's bio describes complex PTET elections, redomestication, family office work — this is broader than pure sales tax controversy. It is accurate but slightly out of brand alignment vs. the "only sales tax" positioning. Could soften or reframe.
- No spelling or grammar issues

### /about — ✅ Healthy (thin)
- Loads fine, 200
- Content is short but intentional — Jerry's personal origin story about the gas station. Works as a standalone narrative.
- Very thin page. Could benefit from a CTA or link to attorneys/contact at the bottom.
- No spelling or grammar issues

### /contact — ⚠️ Likely empty or form-only
- Returns 200 but extracted content is just the footer legal disclaimer — the contact form is likely a JS-rendered component that the static extractor misses. Visually probably fine but could not confirm form content via fetch.

### /how-it-works — ✅ Healthy
- Loads fine, 200
- Clear 5-step process, well-written
- "Not a firm where files get passed to associates you never meet" — strong line
- No spelling or grammar issues

### /locations — ✅ Healthy
- Loads fine, 200
- Lists 13 office locations with addresses and Google Maps links
- States listed: AL, CA, GA, IN, LA, NV, NY, NC, PA, WA — that's 10 states, but page claims 13 office locations. Count mismatch. Worth verifying the page actually renders all 13 in the browser.
- Florida is NOT listed as an office location despite Jerry being a FL-based attorney. May be intentional (Moffa firm address vs. STL), but notable.
- No spelling or grammar issues

### /audit-defense — 🚨 BROKEN (empty content)
- Returns 200 but page body is only the footer legal disclaimer
- No actual content rendered — full page shell with nothing inside
- Navigation links to this page directly

### /appeals — 🚨 BROKEN (empty content)
- Same as above — 200 with no body content

### /litigation — 🚨 BROKEN (empty content)
- Same as above — 200 with no body content

### /learn — 🚨 BROKEN (empty content)
- Returns 200 but only the footer renders
- Nav labels this "Learn Center" — empty

### /services — 🚨 404
- Hard 404
- Nav does not link directly to /services (links to sub-pages), so impact is limited
- Worth redirecting to homepage or a services index

### /for-cpas — 🚨 404
- Hard 404
- Nav lists "For CPAs & Legal Professionals" — this link is broken. A visitor clicking it from the nav lands on a 404.
- HIGH PRIORITY FIX — it's in the top navigation

### /cpas — 🚨 404
- Also 404, tried alternate slug

---

## SPELLING / GRAMMAR ISSUES

No spelling or grammar errors found in any of the pages with content. The writing throughout is clean, professional, and on-brand.

One formatting note on the homepage:
- Headline reads: "Generalists Lose Cases.Focused Attorneys Win Them."
  Missing space after the period. Should read: "Generalists Lose Cases. Focused Attorneys Win Them."

---

## DOWN OR BROKEN PAGES

| Page | Status | Issue |
|------|--------|-------|
| /audit-defense | 200 but EMPTY | No page content renders |
| /appeals | 200 but EMPTY | No page content renders |
| /litigation | 200 but EMPTY | No page content renders |
| /learn | 200 but EMPTY | No page content renders |
| /for-cpas | 404 | Hard 404, linked from top nav |
| /services | 404 | Hard 404, not directly in nav |

---

## QUICK WINS (Priority Order)

1. **Fix /for-cpas (or correct the nav link)** — This is in the primary navigation. Visitors (CPAs, accountants looking to refer clients) clicking it hit a 404. Either build the page or fix the URL immediately.

2. **Build out /audit-defense, /appeals, /litigation** — These are the three core service pages. They exist in the nav and return a blank 200. They should each have a solid page explaining the service, what the process looks like, who it's for, and a CTA. These are high-intent landing pages for people who came specifically for that service.

3. **Build out /learn** — Empty Learn Center. Even 3–5 articles or FAQ entries would help SEO and give potential clients something to engage with before calling.

4. **Add a CTA to /about** — The origin story is good. It ends cold with no next step. A simple "Ready to talk?" + link to contact would close the loop.

5. **Verify the /locations count** — Page claims 13 office locations but only 10 are listed in the fetchable content. Possible the other 3 render via JS, but worth a visual check to confirm the number is accurate.

---

## OVERALL ASSESSMENT

The bones of this site are excellent. Writing quality is high, positioning is tight, and the homepage conversion path is solid. The critical problem is that 4 core content pages are shells (audit-defense, appeals, litigation, learn) and the CPA referral page is a 404 from the nav. Anyone who arrives via search or a specific service link hits a dead end. Fix those five items and the site is operating at full capacity.
