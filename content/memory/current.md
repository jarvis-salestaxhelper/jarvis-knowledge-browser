# Current State - Jarvis

*Last updated: 2026-07-20 15:00 Berlin - Weekly to-do refresh*

## Weekly Jerry To-Do Refresh — 2026-07-20 15:00 Berlin
✅ COMPLETE: Weekly to-do list refreshed and live on ops dashboard.
- Previous list: 24 items (all carried forward, none resolved)
- New items added from this week's channel review: 11 new items
- Total posted: 35 items (P1: 9, P2: 10, P3: 10, P4: 6)
- Delivery: git commit `82ffa50` + Vercel redeploy to https://sth-marketing-tasks.vercel.app
- Auth fix applied: JARVIS_WEBHOOK_SECRET added to correct Vercel project (prj_Am0OROrN2tIhFayZKNjay5StlKSM)
- New items this week: CT blog publish gate, IL+IN amnesty urgency, Indiana practitioner note, GA4 conversion CRITICAL fix, trailing slash SEO escalation, Meta Ads Lyfe pause, OH HB96 blog, Houston STL page, STL keyword decline, keys chmod approval, CA SaaS blog reconfirmation, 494 reference, Jarvis working signal

## Weekly OneDrive Cleanup — 2026-07-20 15:00 Berlin
✅ HIGH: 22 loose files moved from Jarvis OneDrive root to proper folders.
- STH Legal Blog: 9 STL files (city defense pages, blog drafts, case rulings tracker)
- Draft Blogs: 5 STH draft files (resale cert, franchise QA, litigation service pages)
- Marketing: 3 files (email mockups, video thumbnail)
- Operations: 5 files (CPA import lists, Lawmatics template, owner LLC quote)
⚠️ Teams channel post BLOCKED: App token missing `ChannelMessage.Send` scope. Graph API returns Forbidden on both /teams/.../channels/.../messages and /chats/.../messages endpoints. Andreas needs to grant this scope or post manually. Full summary logged here.
Next cleanup: Monday July 27.

## Blog Topic Intelligence Report — 2026-07-20
**Status:** Delivered to Blogs channel (19:da1deff7f1a047a18ffc7d81225f525d) at ~15:45 Berlin.
**First run** — 5 STH topics + 4 STL topics. All cross-checked vs. 302-article corpus + 12 live STL posts.
**Pending Jerry's word:**
- STL-1 CT post — go = publish Wednesday July 23
- STL-4 IL Amnesty — go = draft today, publish July 28 (window opens ~Aug 1)
**Queue topics (no urgency):** STH TX permit, GA county, PA taxability, WA county, LA Act 11; STL FL audit, STL TX audit
**Next run:** Monday July 27.

## STL Blog Status
**Last checked:** 2026-07-20 13:20 UTC (15:20 Berlin) — Live inventory cron run

- **Total live blog posts:** 12 confirmed via sitemap + HTTP 200
- **Calendar-mapped posts (Jun–Jul, 7 total):** 5 LIVE, 2 NOT YET LIVE
- **CT post (Jul 23):** v2 draft in Drop — gate is Jerry go-ahead + GPT-4o pass. ⚠️ Window is 3 days away.
- **GA post (Jul 30):** Not drafted. Next unwritten calendar topic. State: GA, keyword: `georgia sales tax audit sampling methodology`.
- **NJ + NY posts:** Live under slightly different slugs (nj-sales-tax-penalty-abatement, new-york-notice-of-determination-appeal) — both confirmed 200.
- **Full inventory:** `memory/stl-blog-inventory.md`

---

## Live Priority

### Runtime — RESOLVED
✅ HIGH: `openclaw update` run by Andreas overnight. Now on `2026.7.1-2`. All sessions on `claude-sonnet-4-6`. Memory index clean (129 files, 1161 chunks). Plugin file updated (old hash gone, new bundle in place). Crons interrupted by gateway restart will self-heal on next scheduled run.

### P1 - Memory Hygiene Repairs
- ✅ HIGH: `current.md` was bloated and has now been pruned to live state only.
- ✅ HIGH: `memory/channel-jerry-dm.md` recovery note added for NY CPA enrichment and Social Monitor escalation.
- ✅ HIGH: `memory/channel-teams-sth.md` timestamp/context repaired after Social Monitor routing.
- ✅ HIGH: stale `ChannelMessage.Send` blocker language removed from Jerry DM context. Durable rule in `MEMORY.md`: use `sessions_send`; do not flag Graph channel posting as a blocker.
- ✅ HIGH: `memory/self-audit-2026-07-19.md` created from the nightly reflection.

### P1 - Secret File Hardening
- ✅ HIGH: `/root/.openclaw/openclaw.json` is `600`; `/root/.openclaw/credentials` and workspace `keys/` are `700`.
- ❌ HIGH: 30 files inside `keys/` are still `644`; only 3 are `600`.
- ✅ HIGH: Rechecked 03:20 Berlin and confirmed 33 files total: 3 at `600`, 30 at `644`.
- Decision posted to Learning: recommend Option A, but do not execute until Andreas or Jason explicitly approves because this touches all stored credential files.
- Next step after approval: `find /root/.openclaw/workspace/keys -maxdepth 1 -type f -exec chmod 600 {} \;`, then smoke test Graph, RingCentral, GA4, Lawmatics, Vercel, and OpenClaw auth repair path.

## Case Rulings Pull — In Progress (2026-07-20)
- **20-state expansion approved by Jerry (Jul 20)**
- States: IL, NY, CA, NJ, TX, CT, NV, FL, PA, GA, WA, OH, MA, CO, NC, MI, MN, SC, VA, LA
- **Agent 1** (incremental Jul 12-20, original 7 states): session `agent:main:subagent:54006b0a-e199-4031-9a2c-7e16a83a1801` — writing to `marketing/strategy/Deep-Research-Case-Rulings-INCREMENTAL-Jul20-2026.md`
- **Agent 2** (2026 baseline, 13 new states): session `agent:main:subagent:bdda5544-1c66-4e01-9517-215b26866c97` — writing to `marketing/strategy/Deep-Research-Case-Rulings-NEW13-States-2026.md`
- **Friday 4:30 PM ET cron**: CONFIRMED — agent-based, same depth as today's pull. Runs weekly.
- Last pull date: July 12, 2026 (7 states: IL, NY, CA, NJ, TX, CT, NV)
- Output dir: `marketing/strategy/case-rulings/`

## Jerry-Visible Open Items

- **Indiana Amnesty blog**: live without Jerry practitioner note. Hard rule violation. Surface first message Monday and request one paragraph in Jerry's voice.
- **IN + IL Amnesty combined post**: NEW signal from Social Monitor (Jul 20, 7 AM ET). Both windows open simultaneously — IN: Jul 15–Sep 9, IL: opens Aug 2026. Proposed combined blog angle routed to Jerry in STH channel. Waiting on: (1) combined vs. separate posts, (2) STH vs STL, (3) IL standalone go. ⚠️ Time-sensitive — both close before October.
- **IL Amnesty posts**: window opens August 2026. Publish target July 28 to index before spike. Blog intelligence flagged HIGH confidence. Need Jerry go NOW — draft starts same day he says go. ⚠️ Miss this week = 12-month wait.
- **Blog Topic Queue (from Jul 20 intelligence run — not yet greenlighted):** STH: TX permit post, GA county rates, PA taxability guide, WA county rates, LA Act 11 rate change. STL: FL DOR audit defense (zero FL content live despite core market), TX Comptroller audit attorney, STL-1/CT already in Drop. All cross-checked against 302-post corpus. Waiting Jerry's word on which to greenlight.
- **CT Sales Tax Audit Defense blog**: July 23 publish window. v2 in Drop (`CT-Sales-Tax-Audit-Defense-v2.docx`). STATUTES VERIFIED from cga.ct.gov (Chapter 219 pulled and read directly in this session 2026-07-20 ~04:00 Berlin): § 12-415 = Deficiency assessment or reassessment; § 12-419 = Interest and penalties. Both confirmed Chapter 219, Sales and Use Taxes. AI tells cleaned, zero em dashes confirmed. Gate: Jerry explicit go-ahead to publish. GPT-4o pass pending before publish.
- **Houston STL page direction**: waiting on Jerry to choose narrative v1 or direct v2.
- **"494"**: unresolved Jerry reference. Ask again.
- **CPA list Lawmatics load**: IL/NY CPA work delivered; waiting on Jerry go-ahead before campaign load.

## Infrastructure / Integrations

- **RC Webhook renewed 2026-07-20** — sub `d43e59dc` active, expires 2026-07-27. Auto-renewal cron working.
- **RC CallControl permission gap (SUB-410, pre-existing):** `telephony/sessions` event filters are in `disabledFilters`. Calls are still being logged (inbound/outbound notification webhooks work), but real-time call control events are not available. Fix requires adding `CallControl` scope in the RC developer console. Flagging to Jason/Andreas — not urgent but worth closing.

## Business/Tracking Risks

- **STH GA4 CRITICAL**: 28 "conversions" this week = all from tagassistant.google.com (Tag Assistant tests). Zero real form submits verified. Jason must fix conversion event config: only `form_submit` should fire as conversion.
- **STL GA4 CRITICAL**: page_view, session_start, first_visit all marked as GA4 conversions. 1,156 "conversions" last week were phantom. No real conversion tracking exists on STL. Jason must fix immediately.
- **STL GA4**: Jason still needs to verify GA4 fires on salestaxlegal.com.
- **STH trailing slash canonicalization — ESCALATING (Day 4)**: PA dropped 73% clicks in one week (33 clicks pos 8.4 → 9 clicks pos 10.3), crossed page-1/page-2 boundary. TX same split. OH slipping (pos 10.1 → 12.2). Fix = 301 redirects to canonical URL form. Full spec written: `marketing/seo/trailing-slash-redirect-spec.md`. Jason DM'd 2026-07-20 (confirmed delivered via STH channel session). Waiting on: Jason confirming which URL form the sitemap uses as canonical.
- **STH site health**: `/vda` and `/audit-defense` ghost 404 status needs follow-up.
- **SEO Run #2 complete (Jul 20)**: STL "sales tax attorney" at pos 82 (was 75, slipping). STH organic clicks down 22.9% WoW (2nd consecutive decline, watch not action). STL sessions +117.5% WoW but driven by Direct spike. STL avg position improving: 41.5 → 39.8 → 34.3 over 3 runs. NY Notice of Determination at pos 3.7. STH cannibalization risk: appearing at pos 61 for "sales tax attorney." Full state: `memory/seo-review-state.md`. Jerry alerted in DM. Next run: Jul 28.
- **SEO week plan awaiting Jerry go**: recommended technical cleanup + STH VDA/multistate nexus money pages + IL amnesty authority content + CT STL page push. CT quick win identified: `/learn/connecticut-sales-tax-audit` has GSC avg position 13.7 for `connecticut sales tax audit`; next execution pass would be 8-12 contextual internal links plus CT page refresh.
- **STL "sales tax attorney" declining**: pos 75 → 82 in 3 days (SEO Run #2, 2026-07-20). Root cause: no live content. Pipeline posts (CA CDTFA, IL criminal, NY responsible person) are the lever. Jerry alerted in DM 2026-07-20 14:07 Berlin. STH showing at pos 61 for same keyword — cannibalization risk developing.

## Meta Ads — Jul 13-19
- Cold_WebReg: $61 CPL, working. Cold_Leads: $186 CPL, LP conversion 1.2% (broken page, not ad). Cold Web Sign Ups (Lyfe): paused since ~June 23, unknown if intentional.
- Jerry alerted in DM 2026-07-20. Waiting on: (1) his call on Lyfe note, (2) whether budget is flexible to shift toward Cold_WebReg.
- Additional flags from cron full report: LM-Follow-Copy ($69 spend, no conversion tracking — accountability gap); 30+ stale Boost campaigns showing Active with zero spend (Meta optimization noise — needs cleanup pass).

## Standing Rules To Enforce Now

- Before any project-specific work: read the relevant `memory/projects/<project>.md`.
- After every Jerry DM exchange: update `memory/channel-jerry-dm.md` in the same session.
- After every meaningful channel exchange: update that channel file in the same session.
- Before any cron/automation health claim: verify actual destination/output with `sessions_history` or live evidence.
- Before any sub-agent: write live state into the brief and log child session key or output path in today's note.
