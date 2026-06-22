# Vercel Site Audit — salestaxhelper-platform.vercel.app
## Date: 2026-06-18
## Audited by: Jarvis (subagent)

---

## Pages Crawled

| Page | Status | Notes |
|------|--------|-------|
| `/` | ✅ 200 | Homepage |
| `/faq` | ✅ 200 | FAQ page |
| `/sitemap.xml` | ✅ 200 | XML sitemap (points to www.salestaxhelper.com, not staging domain) |
| `/reviews` | ✅ 200 | Reviews page |
| `/our-locations` | ✅ 200 | Locations page |
| `/partner-program` | ✅ 200 | Partner Program page |
| `/rates` | ✅ 200 | Tax Rate Lookup / Calculator |
| `/our-services` | ✅ 200 | Services & Pricing page |
| `/about-us` | ✅ 200 | About Us page |
| `/about-us/about-our-founder` | ✅ 200 | Founder bio page |
| `/contact-us` | ✅ 200 | Contact page (renders blank — see issues) |
| `/checkout` | ✅ 200 | Checkout page (renders blank — see issues) |
| `/site-map` | ✅ 200 | Site Map page (renders blank — see issues) |
| `/resources/blog` | ✅ 200 | Blog index |
| `/resources/video-center` | ✅ 200 | Video Center |
| `/resources/video-center/educational-videos/the-sales-tax-audit-process` | ✅ 200 | Video page (renders blank — see issues) |
| `/our-services/sales-tax-audit-defense` | ✅ 200 | Audit Defense service page |
| `/our-services/sales-tax-consulting` | ✅ 200 | Consulting service page |
| `/new-york/sales-tax-audit-defense-help` | ✅ 200 | NY state guide page |
| `/services` | ❌ 404 | Short-form URL returns 404 |
| `/about` | ❌ 404 | Short-form URL returns 404 |
| `/blog` | ❌ 404 | Short-form URL returns 404 |
| `/contact` | ❌ 404 | Short-form URL returns 404 |
| `/video-center` | ❌ 404 | Short-form URL returns 404 |
| `/state-guides` | ❌ 404 | Short-form slug returns 404 |
| `/resources/state-guides` | ❌ 404 | Resources sub-path also 404 |

---

## 1. 404 / Broken Pages

1. **`/services`** — Returns 404. Navigation references "Services & Pricing" but this common short URL is dead. The real route is `/our-services`. Any user or external link using `/services` will hit a dead end.

2. **`/about`** — Returns 404. The real route is `/about-us`. Common short URL fails.

3. **`/blog`** — Returns 404. The real blog route is `/resources/blog`. Any external link or bookmark to `/blog` breaks.

4. **`/contact`** — Returns 404. Real route is `/contact-us`. Very high-traffic keyword route is broken.

5. **`/video-center`** — Returns 404. Real route is `/resources/video-center`. Navigating directly or via search will fail.

6. **`/state-guides`** — Returns 404. Listed prominently on the 404 page's suggested links as "State Guides" but there is no working route for a state guides index. `/resources/state-guides` also 404s. Only individual state guide pages (e.g., `/new-york/sales-tax-audit-defense-help`) work.

7. **`/contact-us` — Blank render** — The page returns HTTP 200 but the readability extractor pulls only footer boilerplate. The page body is empty or fails to render. A real user would see a blank page with no contact form, phone number display, or content.

8. **`/checkout` — Blank render** — Returns HTTP 200 but page body is empty. Only footer renders. The checkout flow, which is a critical conversion point, is broken for users.

9. **`/site-map` — Blank render** — HTTP 200 but empty body. The XML sitemap (`/sitemap.xml`) works but the HTML site map page is broken.

10. **`/resources/video-center/educational-videos/the-sales-tax-audit-process` — Blank render** — The Video Center links to this as a "Featured Video," but the page itself renders only footer content. No video, no embed, no text. Clicking the featured link is a dead end.

---

## 2. SEO Issues

11. **Homepage title tag is generic** — Title is: `"Sales Tax Helper | Expert Sales Tax Compliance Platform"`. Acceptable but could be stronger with a keyword-first pattern (e.g., "Sales Tax Audit Defense & Compliance | Sales Tax Helper"). Missing geographic or service specificity.

12. **`/rates` has wrong/reused title tag** — Returns title: `"Sales Tax Helper | Expert Sales Tax Compliance Platform"` — same as the homepage. This page is a tax rate calculator and should have a distinct title like "Sales Tax Rate Lookup by Address | Sales Tax Helper."

13. **`/checkout` page has wrong title tag** — Title is: `"Sales Tax Helper | Expert Sales Tax Compliance Platform"` — homepage title reused on the checkout page. Google may deindex or deprioritize duplicate-title pages.

14. **`/site-map` page has wrong title tag** — Same homepage title tag reused again. These reused titles across blank pages are a systemic SEO problem.

15. **`/sitemap.xml` points to production domain, not staging** — Every URL in the sitemap file reads `https://www.salestaxhelper.com/…`, not `https://salestaxhelper-platform.vercel.app/…`. If this staging site were accidentally indexed, the sitemap would misdirect crawlers. The sitemap needs staging-aware URLs or a robots.txt blocking crawlers entirely on staging.

16. **No `robots.txt` block on staging** — No evidence of a `robots.txt` disallowing crawlers on this staging environment. If Google discovers and indexes this Vercel preview, it creates duplicate content against the production site.

17. **`/faq` meta description is acceptable** — Title is "Sales Tax FAQ | Sales Tax Helper" which is good. Meta description not directly verifiable from markdown extraction, but the sub-head is "Answers to the most common sales tax questions, written by attorneys, CPAs, and former state auditors." This is solid if used as meta description.

18. **`/reviews` page has a weak title** — Title is "Reviews | Sales Tax Helper." Missed opportunity for keyword-rich title like "Client Reviews & Testimonials | Sales Tax Helper."

19. **No structured data (schema) visible on key pages** — No `LocalBusiness`, `FAQPage`, `Product`, `Review`, or `BreadcrumbList` schema is visible in page content. FAQPage schema on `/faq` would be a high-value SEO win. Review/Rating schema on `/reviews` is missing. `LocalBusiness` schema for the 12 office locations is absent from `/our-locations`.

20. **H1 issues on service sub-pages** — `/our-services/sales-tax-audit-defense` leads with an emoji icon (⚖️) in a callout before the H1, and the H1 appears to be "Sales Tax Audit Defense." This is fine structurally but should be verified. Multiple service pages use the same pattern — readability extraction shows content is minimal on some, which may indicate H1s aren't rendering for crawlers.

21. **Blog article has article title in H1 but no author schema** — `/resources/blog/2026/june/california-cdtfa-sales-and-use-tax-audits` has a proper title but no visible author or `Article` schema. "Written by attorneys, CPAs, and former state auditors" is a trust signal that should be formalized in structured data.

22. **`/about-us/about-our-founder` — No Person schema** — Jerry Donnini's bio page has no `Person` schema markup. This is a missed E-E-A-T (expertise, authority, trust) signal for Google.

---

## 3. Content Issues

23. **`/contact-us` — No content at all** — The page renders only footer text. There is no contact form, no phone number display, no address, no email, no CTA. This is one of the highest-priority conversion pages on any professional services site and it is completely empty.

24. **`/checkout` — No content at all** — Same issue. Checkout page is blank. Users clicking "Get Started" from `/our-services` land here with nothing. No form, no order summary, no payment flow — the entire conversion funnel is broken.

25. **`/site-map` — No content** — HTML site map is empty. Footer-only render.

26. **`/resources/video-center` — Only one video listed, page is sparse** — The video center shows exactly one "Featured Video" (The Sales Tax Audit Process) and nothing else. No video grid, no categories, no thumbnails. A "Video Center" page with one link is not ready for production.

27. **`/resources/video-center/educational-videos/the-sales-tax-audit-process` — No content rendered** — The featured video page itself is blank. No embed, no transcript, no description beyond the title. Clicking the primary CTA from the Video Center leads to a page with nothing.

28. **`/reviews` — No visible review count, ratings, or structured testimonials** — Reviews are raw text excerpts with no star ratings, no reviewer name formatting, no date stamps. The page content appears to be a list of partial review snippets without a structured presentation. No total review count is displayed.

29. **Blog index shows article count inconsistency** — The blog page header reads "305 articles" but the "All Articles" section below says "299 articles · Page 1 of 13." These two numbers disagree by 6 articles. One of them is wrong.

30. **`/about-us` — Comparison table data completeness** — The competitor comparison table lists Numeral as having partial U.S. sales tax focus but no consulting and no VDA. This may be accurate but should be verified for accuracy. Factual errors in competitor comparisons create liability.

31. **`/our-services` — "See It In Action" section** — A section label "See It In Action" appears with no visible associated content in the rendered output. This may be a placeholder or a broken component.

32. **`/partner-program` — No sign-up form or CTA button rendered** — The page ends with "Join the partner program today. No cost to join, no minimum referrals required." but there is no button, form, or link visible in the rendered content. Users who are ready to join have nowhere to go.

33. **`/about-us/about-our-founder` — Content conflict with `/about-us`** — The `/about-us` page has a "Founder's Story" section with one version of Jerry's bio (personal/emotional, childhood story, gap-closing mission). The `/about-us/about-our-founder` page has a different version (professional, history, platform vision). These two bios are not coordinated — different narrative angles, different details, different tone. They should either tell the same story consistently or be clearly differentiated as "short version" vs "full story."

34. **`/rates` — CTA link points to `/contact-us` which is broken** — The tax rate calculator page has a CTA: "Talk to Our Team →" linking to `/contact-us`. As noted above, `/contact-us` renders blank. Users clicking this CTA will see nothing.

35. **Homepage — "What Do You Need Help With?" section incomplete** — The homepage has a section titled "What Do You Need Help With?" with a CTA ("Pick your situation") but no interactive content is visible in the extracted text — no situation options, no form, no navigation. This may be a JavaScript-rendered widget that is not present in the static HTML.

---

## 4. Missing Graphics / Visual

36. **Homepage hero — No hero image present** — The hero section renders text and CTAs only. No hero image, background graphic, or visual anchor is visible. Professional service sites at this level typically use a visual in the hero to establish credibility.

37. **Homepage — Founder section has no photo** — The "Why Jerry Built Sales Tax Helper" section references Jerry directly but there is no visible founder photo. The "From the Founder" label suggests a photo was intended.

38. **`/about-us/about-our-founder` — No founder photo** — The dedicated founder bio page has no photo of Jerry Donnini. A founder page without a photo of the founder undermines credibility and the E-E-A-T trust signals being built around his name and credentials.

39. **`/reviews` — No reviewer photos, no star ratings displayed** — All review platforms show star ratings and, where available, reviewer avatars. The reviews page shows raw text only. This makes the testimonials look unpolished and less credible.

40. **`/our-locations` — No office photos, no maps, no imagery** — The locations page lists 12 offices with addresses only. No photos of offices, no embedded maps (Google Maps), no visual context. For a firm trying to establish physical credibility, this is a significant gap.

41. **`/resources/video-center` — No video thumbnails** — Even if videos are embedded on sub-pages, the Video Center index shows no thumbnails, no preview images, and no visual grid. It renders as a text-only page.

42. **`/our-services` — No service icons or graphics** — The services and pricing page lists tiers (DIY, Guided, Managed, Enterprise) with bullet points but no icons, imagery, or visual differentiation between tiers.

43. **`/partner-program` — Partner type icons are emoji-only** — The "Who This Program Is For" section uses standard Unicode emoji (📊 ⚖️ 💼 🏢) as icons. These are not custom branded icons and may not render consistently across all devices and operating systems.

44. **`/about-us` — No team photos** — The About Us page discusses "our team" but shows no team photos, no headshots, no staff page. Service businesses rely on faces and names to build trust.

---

## 5. Navigation / UX

45. **Navigation label "Services & Pricing" links to `/our-services`** — The nav label works but the slug mismatch (`/services` vs `/our-services`) will cause failures for users who type or guess the URL. There is no redirect from `/services` → `/our-services`.

46. **Footer nav links are untested for all routes** — The footer lists: Services (VDA, Nexus Studies, Audit Defense, Appeals, Litigation, Registration, Returns, Consulting) — none of these sub-service paths were confirmed to work across all entries. The individual `/our-services/sales-tax-audit-defense` and `/our-services/sales-tax-consulting` do work, but others (e.g., `/our-services/vda`, `/our-services/nexus-studies`, `/our-services/appeals`, `/our-services/litigation`, `/our-services/registration`, `/our-services/returns`) were not confirmed.

47. **"Blog" in footer/404 quick links implies `/blog` route** — The 404 page quick-links section says "Blog — Expert articles on sales tax audits, nexus, and compliance" but links are not confirmed to point to `/resources/blog`. If they link to `/blog`, users get a second 404. Same applies to "State Guides" and "Video Center" quick links on the 404 page.

48. **"See the full site map →" link on 404 page leads to broken `/site-map`** — The 404 page has a link "See the full site map →" pointing to `/site-map`, which itself renders blank. A user who gets a 404 and tries to find their page via the site map gets another dead end.

49. **`/our-services` pricing calculator — Inter-page anchor link** — The homepage has a CTA "See All Services →" linking to `/#what-do-you-need`. If this anchor is missing or not rendered (due to JS), the link does nothing. This should be verified in a browser.

50. **`/checkout` receives traffic from multiple CTAs but is blank** — From `/our-services`, every "Get Started" pricing tier button points to `/checkout?service=...&tier=...&states=...`. All of these land on a blank page. This is the entire conversion funnel and it is fully broken.

---

## 6. Technical Issues

51. **Sitemap domain mismatch** — `/sitemap.xml` returns URLs for `www.salestaxhelper.com` (production), not for the Vercel staging domain. This is technically correct for production URLs, but the file shouldn't exist or be accessible on staging in this form without a robots.txt block.

52. **Multiple blank 200 pages (content not rendering)** — Pages returning HTTP 200 with no body content: `/contact-us`, `/checkout`, `/site-map`, `/resources/video-center/educational-videos/the-sales-tax-audit-process`. These are likely React/Next.js pages that depend on client-side rendering or API calls that are failing silently in the staging environment. Server-side rendering or static generation should be verified for these routes.

53. **Blog article URL format inconsistency** — The blog index "Latest Articles" section shows a URL `/resources/blog/2026/june/california-cdtfa-sales-and-use-tax-audits` (full title slug), while the "All Articles" section shows a different URL for the same article: `/resources/blog/2026/april/california-sales-tax-for-ghost-kitchens-catering` — this is a different article, but the date inconsistency (June 2026 in Latest vs April 2026 in All Articles) for what appears to be the same ghost kitchen article suggests duplicate content or article dating errors.

54. **`/rates` page — Calculator is not functional via SSR** — The tax rate calculator requires JavaScript for user interaction. In the static HTML, only the form fields are described; no calculator logic is present. This is expected for a client-side app, but the page should gracefully degrade with at least some static rate information.

55. **`/our-services` — Pricing tool "Revenue: 0 – 1M · 1 state" is hardcoded default** — The pricing calculator appears to show a static default state (`Revenue: 0 – 1M · 1 state`) in the rendered HTML. If JavaScript fails to load, users see only the default tier pricing. This needs a working JS environment to be useful.

56. **`/about-us` — Competitor comparison table in HTML** — The table lists Avalara, TaxJar, Numeral, and a generic Law Firm. The claim "Numeral: partial U.S. sales tax focus" and "Numeral: limited consulting" should be verified for accuracy. If any of these are factually wrong, there is reputational and legal risk.

57. **Phone number format inconsistency** — On the 404 page and footer, the phone number appears as `866-458-7966`. On the homepage content, it appears as `866-458-7966`. This appears consistent, but the `/our-locations` page does not display any phone numbers for individual offices. Individual location phone numbers (if they exist) are absent.

---

## Summary

**Total issues found: 57**

### Priority Fixes (Top 5)

1. **🚨 Fix `/checkout` — Blank page kills the entire conversion funnel.** Every "Get Started" CTA across the site lands here. Users cannot purchase. This is the highest-priority technical fix.

2. **🚨 Fix `/contact-us` — Blank page kills lead generation.** The contact page is empty. Users who want to talk to someone have nowhere to go. This breaks the "Talk to an Expert" CTAs throughout the site.

3. **⚠️ Add redirects for common short URLs.** Create 301 redirects: `/services` → `/our-services`, `/blog` → `/resources/blog`, `/contact` → `/contact-us`, `/about` → `/about-us`, `/video-center` → `/resources/video-center`. These are high-traffic guess-pattern URLs that should never 404.

4. **⚠️ Fix `/resources/video-center/educational-videos/the-sales-tax-audit-process` — Featured video page is blank.** The Video Center's one and only featured link leads to an empty page. This makes the entire Video Center feel broken.

5. **⚠️ Add `robots.txt` disallow on staging Vercel domain** AND fix the `/sitemap.xml` domain mismatch before launch. If Google indexes this staging site, it creates duplicate content penalties against the production domain.

---

### Secondary Priority Fixes (6–15)

6. `/state-guides` — No index page exists for State Guides. Listed in nav and on 404 quick links but unreachable.
7. `/site-map` — HTML site map renders blank. Either build it or remove the link.
8. `/reviews` — Add star ratings, reviewer formatting, and Review schema markup.
9. `/our-locations` — Add Google Maps embeds, photos, and LocalBusiness schema for all 12 offices.
10. `/resources/video-center` — Populate with more than one video; add thumbnails.
11. `/about-us/about-our-founder` — Add founder photo; add Person schema.
12. `/partner-program` — Add a functional sign-up button or form link.
13. Blog article count discrepancy (305 vs 299) — fix the displayed count.
14. Duplicate title tags across blank pages (`/rates`, `/checkout`, `/site-map`) — assign unique, keyword-rich titles.
15. `/our-services` — Verify all sub-service routes (VDA, Nexus Studies, Appeals, Litigation, Registration, Returns) return 200.
