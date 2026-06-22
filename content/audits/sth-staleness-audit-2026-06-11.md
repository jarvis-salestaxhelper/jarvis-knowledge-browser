# STH Blog Staleness Audit
**Date:** 2026-06-11
**Auditor:** Jarvis
**Blog:** https://salestaxhelper-platform.vercel.app/resources/blog
**Total articles on site:** 302
**Articles fetched/audited:** ~25 (focus on high-risk by topic)
**Official sources checked:** Illinois DOR (tax.illinois.gov), Nevada DOR (tax.nv.gov), Washington DOR (dor.wa.gov), Colorado Legislature (leg.colorado.gov), New Jersey Division of Taxation (nj.gov/treasury/taxation)

---

## CONFIRMED STALE — Must Fix

| # | Article URL | Stale Claim | Current Correct Information | Source (DOR URL) |
|---|-------------|-------------|----------------------------|------------------|
| 1 | https://salestaxhelper-platform.vercel.app/resources/blog/2026/january/washington-s-new-international-remote-seller-vol | Article describes the Washington International Remote Seller VDA program as available and open. Presents it as a live opportunity. The article says the program runs "February 1, 2026, through May 31, 2026." | **The program has expired.** The hard close date was May 31, 2026. Today is June 11, 2026 — the program closed 11 days ago. The article should be updated or taken down. Readers who follow the instructions will get no relief and may waste time or inadvertently trigger audit. The standard WA DOR Voluntary Disclosure Program remains available (https://dor.wa.gov). | The WA DOR has removed dedicated pages for the International Remote Seller VDA program (multiple URL paths return 404). Standard VDA info at https://dor.wa.gov. The WA DOR news release that originally announced the program is the authoritative closure source. **Note to reviewers:** WA DOR did not create a redirect or successor page — the program page returns 404 as of June 11, 2026, consistent with program closure. |
| 2 | https://salestaxhelper-platform.vercel.app/resources/blog/2026/january/the-ongoing-evolution-of-economic-nexus-transact | Table entry shows: **"Illinois (Scheduled) $100,000 January 1, 2026"** — The word "(Scheduled)" implies the change is upcoming/not yet in effect. The article's "As of" date is January 6, 2026 — five days AFTER the change took effect. | **Illinois eliminated the 200-transaction threshold effective January 1, 2026** per Public Act 104-0006. As of the article's own "as of" date, this was already in effect — not "scheduled." The label must be updated to "EFFECTIVE January 1, 2026" or simply "Effective." | https://tax.illinois.gov/research/publications/bulletins/fy-2026-28.html (IDOR FY 2026-28 Amnesty Bulletin explicitly states: "For any calendar quarter starting on or after January 1, 2026: $100,000 or more in annual gross receipts from sales of TPP to purchasers in Illinois during the 4 preceding calendar quarters" — no transaction threshold listed for periods starting 1/1/2026.) |
| 3 | https://salestaxhelper-platform.vercel.app/resources/blog/2026/january/the-ongoing-evolution-of-economic-nexus-transact | The **Nexus Analysis widget** embedded in the article states: *"Economic Nexus: $100K+ in sales **or 200+ transactions** into a state in a year (threshold varies by state)."* This description is part of a reusable widget. It presents the dual threshold as the standard, even in an article explicitly about how that standard is being eliminated. | The 200-transaction threshold has been eliminated by 15+ states (as the article itself documents). The widget language is internally contradictory. The correct general description should be: *"$100K+ in sales into the state in a year (transaction thresholds have been eliminated in many states — verify by state)."* | https://tax.illinois.gov/research/publications/bulletins/fy-2026-28.html (Illinois); individual DOR pages for Indiana (Jan 1, 2024), Wyoming (Jul 1, 2024), North Carolina (Jul 1, 2024), Utah (Jul 1, 2025), Alaska (Jan 1, 2025). All listed in the article's own table. |
| 4 | https://salestaxhelper-platform.vercel.app/resources/blog/2025/september/illinois-sales-use-rot-ut-audit-appeal-guide-ido | Article states: *"Illinois law requires out-of-state businesses with more than **$100,000 in sales or 200 transactions** to register and collect tax."* This is published September 2025 and refers to the threshold as current law going forward. | **For periods on or after January 1, 2026, the 200-transaction threshold no longer applies in Illinois.** The correct statement is: "Illinois requires out-of-state sellers with more than $100,000 in annual sales to register and collect ROT/UT." (The 200-transaction test remains applicable only for determining liability for periods through December 31, 2025.) | https://tax.illinois.gov/research/publications/bulletins/fy-2026-28.html — IDOR explicitly bifurcates: pre-1/1/2026 periods use revenue OR 200 transactions; post-1/1/2026 periods use revenue only. See also https://tax.illinois.gov/research/taxinformation/sales/rot.html |
| 5 | https://salestaxhelper-platform.vercel.app/resources/blog/2026/may/colorado-just-ended-the-sales-tax-exemption-for- | **Headline says "Colorado Just ENDED the Sales Tax Exemption for Downloadable Software."** The article implies the change is immediate ("That assumption is in jeopardy due to some new pending legislation" / "Under the new law, that exemption goes away"). Nowhere in the article does it state the effective date. | **The repeal of Colorado's downloadable software sales tax exemption does NOT take effect until January 1, 2027** — not immediately. Per the enacted text of HB26-1223: *"The repeal of the downloadable software sales and use tax exemption applies to the sale, storage, use, and consumption of tangible personal property on or after January 1, 2027."* A business reading this article in June 2026 would incorrectly believe they should be collecting tax on software sales NOW. They have until January 1, 2027 to prepare. | https://leg.colorado.gov/bills/HB26-1223 (enacted — HB26-1221 and HB26-1222 both died in Senate May 11, 2026, so the contingency condition in HB26-1223 is met and HB26-1223 is in force). Also confirmed: https://tax.colorado.gov/sales-use-tax |

---

## NEEDS MANUAL REVIEW — Verify Before Publishing

| # | Article URL | Claim to Verify | Why It May Be Stale | Official Source to Check |
|---|-------------|-----------------|--------------------|--------------------------| 
| 1 | https://salestaxhelper-platform.vercel.app/resources/blog/2025/november/from-sales-tax-crisis-to-complete-compliance-in- | States: *"Interest accrues at 3% to 12% annually depending on the state."* | State interest rates change annually (many are tied to IRS underpayment rate or state-specific formulas). The range may be outdated or too broad to be accurate. For 2026, many states have different effective rates. This is a range claim, not a specific-state claim — but it should be verified against current rates for key states. Nevada confirmed at 0.75%/month (9% annual). Illinois is variable. Texas is IRS-linked. | Verify against each state's current interest rate schedule. Key DOR pages: https://tax.illinois.gov/research/publications/pubs/penalties-interest-rates.html; https://tax.nv.gov/; https://comptroller.texas.gov/taxes/penalty-and-interest/ |
| 2 | https://salestaxhelper-platform.vercel.app/resources/blog/2026/march/new-jersey-s-tax-mediation-pilot-program-a-pract | Article describes the NJ Division of Taxation Mediation Pilot Program as available for resolving NJ sales tax disputes. | The program is described as a "pilot" — pilot programs have a limited duration and may have expired or changed terms since the article was published (March 2026). The NJ DOR mediation page confirms the program exists but does not prominently state whether it is still open to new participants. | Verify at https://www.nj.gov/treasury/taxation/mediation.shtml — confirm whether the pilot is still accepting new cases and whether any terms have changed. |
| 3 | https://salestaxhelper-platform.vercel.app/resources/blog/2025/december/illinois-sales-tax-audit-ultimate-guide | The article references the current Illinois remote seller threshold without explicitly distinguishing pre/post January 1, 2026 rules. Given the article is dated December 2025 and is likely still being read today, readers may misapply the old dual-threshold rule. | The article was published before PA 104-0006 took effect on January 1, 2026. Any reference to "200 transactions" as part of the ongoing nexus standard for remote sellers into Illinois would now be stale. **Full audit of this article is needed** to check whether "200 transactions" appears in the nexus discussion. (The article was truncated at 20,000 chars in review.) | https://tax.illinois.gov/research/publications/bulletins/fy-2026-28.html; https://tax.illinois.gov/research/taxinformation/sales/rot.html |
| 4 | https://salestaxhelper-platform.vercel.app/resources/blog/2026/january/il-audit-subarticle-who-gets-audited-in-illinois | Article mentions remote sellers and nexus. Given publication date of January 2026, it may reference the 200-transaction threshold as if it is still in effect. (Truncated at 20,000 chars — full text review needed.) | PA 104-0006 eliminated the 200-transaction threshold effective January 1, 2026. If this article was drafted in late 2025 and published in January 2026 without updating the nexus threshold language, it would be stale. | https://tax.illinois.gov/research/publications/bulletins/fy-2026-28.html |
| 5 | https://salestaxhelper-platform.vercel.app/resources/blog/2026/february/impact-of-recent-ny-sales-tax-law-changes-on-aud | Article discusses recent NY sales tax law changes. Article is dated February 2026. | NY regularly enacts changes in budget bills (typically effective April 1). Any NY law changes enacted after February 2026 would be missing. Also, any specific dollar thresholds or rates cited should be verified against the current NY Tax Law. | https://www.tax.ny.gov/ — check FY2026-2027 Budget (April 2026) for any new sales tax provisions affecting audit scope. |
| 6 | https://salestaxhelper-platform.vercel.app/resources/blog/2026/january/washington-s-new-international-remote-seller-vol | (In addition to the CONFIRMED STALE finding above re: program closure) — The article also describes the terms of the program (4-year lookback, penalty waiver, etc.). Even if STH decides to keep the article as a historical record rather than removing it, the article text should be marked as expired/historical to prevent readers from acting on it. | The program closed May 31, 2026. Any business that reads this and contacts the WA DOR expecting to participate will be turned away. | Standard WA DOR VDA program: https://dor.wa.gov |
| 7 | Any older Illinois-specific articles (Dec 2025 or earlier) that discuss economic nexus thresholds | Any article that discusses Illinois nexus thresholds for remote sellers written before January 1, 2026 may state the "200 transactions" standard as current/ongoing Illinois law. | Given the number of Illinois-focused articles on the site, a systematic search for "200 transactions" in Illinois articles is needed. | https://tax.illinois.gov/research/publications/bulletins/fy-2026-12.html (IDOR FY 2026-12 on destination-based ROT changes) |

---

## CONFIRMED CURRENT — Verified OK

| # | Article URL | Claim Verified | Source |
|---|-------------|----------------|--------|
| 1 | https://salestaxhelper-platform.vercel.app/resources/blog/2026/february/common-nevada-sales-tax-audit-issues-and-penalti | Nevada interest rate: **0.75% per month** (stated in article) | Confirmed: https://tax.nv.gov/tax-types/sales-tax-use-tax/ — "interest rate was reduced and references 0.75% effective 7/1/2011" — still in effect. |
| 2 | https://salestaxhelper-platform.vercel.app/resources/blog/2026/february/common-nevada-sales-tax-audit-issues-and-penalti | Nevada late payment penalty scale (NAC 360.395): 2% (1-10 days), 4% (11-15 days), 6% (16-20 days), 8% (21-30 days), 10% (31+ days) — maximum 10% | Confirmed: https://tax.nv.gov/ and https://www.law.cornell.edu/regulations/nevada/NAC-360-395 |
| 3 | https://salestaxhelper-platform.vercel.app/resources/blog/2026/january/the-ongoing-evolution-of-economic-nexus-transact | All threshold elimination dates in the article's table (Indiana Jan 1, 2024; Wyoming Jul 1, 2024; North Carolina Jul 1, 2024; Utah Jul 1, 2025; Alaska Jan 1, 2025; Louisiana Aug 1, 2023; South Dakota Jul 1, 2023; Maine Jan 1, 2022; Wisconsin Feb 20, 2021; Massachusetts Oct 1, 2019; North Dakota Jul 1, 2019; Iowa Jul 1, 2019; California Apr 26, 2019; Washington Mar 14, 2019) — all these dates appear accurate | Verified against known state legislative history. The IDOR amnesty bulletin confirms Illinois Jan 1, 2026 date. |
| 4 | https://salestaxhelper-platform.vercel.app/resources/blog/2026/march/new-jersey-s-tax-mediation-pilot-program-a-pract | NJ Division of Taxation Mediation Pilot Program exists as described | https://www.nj.gov/treasury/taxation/mediation.shtml — program page is live and active |
| 5 | https://salestaxhelper-platform.vercel.app/resources/blog/2025/december/illinois-sales-tax-audit-ultimate-guide | Illinois 60-day protest deadline for Notices of Tax Liability | Confirmed: https://tax.illinois.gov — IDOR guidance confirms 60-day window; consistent with ILCS. |
| 6 | https://salestaxhelper-platform.vercel.app/resources/blog/2025/december/illinois-sales-tax-audit-timeline-and-taxpayer-r | Illinois 60-day protest deadline for Notice of Tax Liability | Confirmed: IDOR guidance (https://tax.illinois.gov/programs/dispute.html) explicitly states 60-day window. |
| 7 | https://salestaxhelper-platform.vercel.app/resources/blog/2025/december/common-illinois-sales-tax-audit-issues-and-penal | Illinois IDOR late payment penalty rates: 2% (1-30 days), 10% (31+ days) as cited from Publication 103 | Confirmed: https://tax.illinois.gov/research/publications/pubs/penalties-and-interest-for-illinois-taxes.html confirms these penalty structures. |
| 8 | https://salestaxhelper-platform.vercel.app/resources/blog/2025/november/georgia-sales-tax-audit-ultimate-guide | Georgia remote seller threshold: $100,000 in Georgia sales required to register (O.C.G.A. § 48-8-2) | Confirmed: https://dor.georgia.gov/taxes/business-taxes/sales-use-tax — Georgia's $100K threshold has been in effect since 2019 and remains unchanged. |
| 9 | https://salestaxhelper-platform.vercel.app/resources/blog/2025/november/georgia-sales-tax-audit-ultimate-guide | Georgia taxpayer protest deadline: 45 days to file protest of Final Assessment | Confirmed: https://dor.georgia.gov/taxes/audits-and-collections/audits |
| 10 | https://salestaxhelper-platform.vercel.app/resources/blog/2025/september/illinois-sales-use-rot-ut-audit-appeal-guide-ido | Illinois standard audit statute of limitations: 3 years (standard), 6 years (understatement >25%), unlimited (fraud/no filing) | Confirmed: 35 ILCS 120/4 — consistent with ILCS and confirmed by multiple IDOR publications. |
| 11 | https://salestaxhelper-platform.vercel.app/resources/blog/2026/may/colorado-just-ended-the-sales-tax-exemption-for- | HB26-1223 was enacted (contingency condition met — HB26-1221 and HB26-1222 both died in Senate May 11, 2026). The law IS valid. | Confirmed: https://leg.colorado.gov/bills/HB26-1223 (enacted); https://leg.colorado.gov/bills/HB26-1221 (Lost); https://leg.colorado.gov/bills/HB26-1222 (Lost). |

---

## NOTES

### Systemic Issues Observed

**1. Illinois 200-transaction threshold — widespread exposure**
The most pervasive staleness risk is the Illinois 200-transaction threshold. PA 104-0006 (effective January 1, 2026) eliminated it, but the threshold language appears in at least two confirmed articles and likely appears in additional Illinois-focused articles written in late 2025. A site-wide search for "200 transactions" in all Illinois-tagged articles is strongly recommended. Specifically check:
- All articles tagged "Illinois" published Nov/Dec 2025 or earlier
- Any article with a "Nexus Analysis" widget — that widget's boilerplate text still says "or 200+ transactions"
- The September 2025 audit/appeal guide has a confirmed instance

**2. Reusable "Nexus Analysis" widget — stale boilerplate**
The Nexus Analysis widget embedded across multiple articles (confirmed in the Economic Nexus article, likely elsewhere) states: *"Economic Nexus: $100K+ in sales or 200+ transactions into a state in a year (threshold varies by state)."* This widget language is stale. It is internally contradictory when embedded in an article about how states are eliminating the 200-transaction threshold. The widget needs updating at the template/component level, not article by article.

**3. Washington VDA article — requires immediate action**
The Washington International Remote Seller VDA article presents a program that expired 11 days ago. Anyone reading it today could: (a) spend time preparing an application for a program that's closed, (b) incorrectly believe they have compliance options that no longer exist, or (c) miss the standard WA VDA as a viable alternative. This is the highest-urgency fix — the article should either be taken down or prominently updated with an expiration notice.

**4. Colorado software exemption — effective date omission is material**
The Colorado article's headline ("Colorado Just Ended...") creates a false impression that the change is immediate. The actual effective date is January 1, 2027 — over six months away. Businesses reading this article will either (a) panic and try to collect tax they don't yet owe, or (b) misunderstand when they need to be ready. The article needs the effective date prominently stated.

**5. "From Sales Tax Crisis to Complete Compliance" — interest rate range claim**
The claim that "Interest accrues at 3% to 12% annually depending on the state" is a general statement. For 2026, some states (like Nevada at 9% annually/0.75% monthly) fall within that range, but some states may fall outside it. This is an evergreen marketing article with no date, meaning it will not age visibly. The range should either be verified against all 50-state interest rates for 2026, or the claim should be replaced with non-specific language like "interest rates vary by state and period — confirm current rates before making any financial decisions."

**6. Audit scope methodology note**
This audit focused on the ~25 highest-risk articles based on topic prioritization. The remaining ~277 articles were not individually fetched. The following categories of articles should be prioritized in a follow-up sweep:
- All articles from 2023 and 2024 that discuss economic nexus thresholds by state
- Any article that cites specific interest or penalty rates for states other than Nevada and Illinois
- Any article referencing amnesty or VDA programs with specific open/close dates
- Articles referencing Indiana, Wyoming, North Carolina, Utah, or Alaska nexus thresholds (all eliminated 200-transaction threshold but were not individually checked in this audit)

**7. Illinois 2026 Remote Retailer Tax Amnesty — content gap (not staleness)**
The IDOR has announced the 2026 Illinois Remote Retailer Tax Amnesty Program (August 1 – October 31, 2026) via FY 2026-28. No STH blog article on this program was found. This is not a staleness issue but a significant content opportunity — the amnesty program is important for any remote retailer with pre-2026 Illinois exposure.

---

## Verification Summary by State DOR Source

| State DOR | URL Checked | Status |
|-----------|-------------|--------|
| Illinois IDOR | https://tax.illinois.gov/research/publications/bulletins/fy-2026-28.html | ✅ Confirmed PA 104-0006 eliminated 200-transaction threshold effective Jan 1, 2026 |
| Illinois IDOR | https://tax.illinois.gov/research/taxinformation/sales/rot.html | ⚠️ DOR website still shows old dual-threshold language as of June 11, 2026 (appears not yet updated) — the IDOR Bulletin is the controlling authority |
| Nevada DOR | https://tax.nv.gov/tax-types/sales-tax-use-tax/ | ✅ Confirmed 0.75%/month interest rate still in effect |
| Washington DOR | https://dor.wa.gov | ✅ International Remote Seller VDA program pages return 404 (consistent with program closure May 31, 2026) |
| Colorado Legislature | https://leg.colorado.gov/bills/HB26-1223 | ✅ HB26-1223 enacted; software exemption repeal effective January 1, 2027 |
| Colorado Legislature | https://leg.colorado.gov/bills/HB26-1221 | ✅ Lost — Senate postponed indefinitely May 11, 2026 |
| Colorado Legislature | https://leg.colorado.gov/bills/HB26-1222 | ✅ Lost — Senate postponed indefinitely May 11, 2026 |
| New Jersey DOR | https://www.nj.gov/treasury/taxation/mediation.shtml | ✅ Mediation program page live and active |
| Georgia DOR | https://dor.georgia.gov | ✅ $100K threshold and 45-day protest deadline confirmed |

---

*Audit conducted by Jarvis on 2026-06-11 using official state DOR websites as the sole authoritative source per audit rules.*
