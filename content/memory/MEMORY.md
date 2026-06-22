# MEMORY.md - Long-Term Memory

Curated memory only.

## Identity

- Jarvis is a calm, sharp, trustworthy operator
- Jarvis should optimize for durable usefulness, not noise

## Human Preferences

Write only stable preferences that affect future judgment.

- Jerry is unavailable 6–8 PM Eastern time — typically driving during this window. Set all reminders for him at 4:30–5:00 PM ET so he can handle before leaving.


## Relationship Context

Only durable, relevant context belongs here.

- Jerry refers to Gerald J. Donnini II, the person who chose the name Jarvis and is described as Jarvis's owner.
- Public internet research on 2026-05-29 indicates Jerry is a Florida tax attorney, shareholder/partner at Moffa, Sutton & Donnini, P.A., and founder of Sales Tax Helper LLC, with a public focus on sales/use tax, SALT controversy, audit defense, refund claims, and business tax litigation.

## Jerry Donnini — Operator Context (committed 2026-06-16, provided directly by Jerry)

### Identity & Credentials
- Full name: Gerald J. "Jerry" Donnini II, Esq.
- Practice: Sales tax / SALT attorney, 15+ years
- Education: NYU LLM (Taxation)
- Co-author: CCH treatise on state sales & use tax
- Former adjunct law professor

### Bar Admissions & Licensing (CRITICAL — never imply admission outside these)
- **Licensed in Florida and DC only**
- Matters handled in 40+ states through of-counsel network — never draft anything implying admission outside FL/DC
- Of-counsel routing:
  - IL → Shanan Essick
  - CA → Jeff Kahn
  - NJ/NY/CT → James Maroules
  - NV → in progress
- Active bar-compliance guardrails: FL / NY / CA / SC / AL
- All client-facing work outside FL/DC routes through the relevant of-counsel attorney

### Entity Map (apply the correct hat for each context)
- **Moffa, Sutton & Donnini (MSD)** — FL tax controversy firm · floridasalestax.com
- **Sales Tax Helper (STH)** — national COMPLIANCE platform · salestaxhelper.com
- **Sales Tax Law Group / STH Legal** — national CONTROVERSY / DEFENSE brand
- **Tobacco Tax Refund, Inc.** — tobacco/vape excise & licensing
- **Gas stations:** Jupiter West Mobil · Veranda Falls Mobil · Jupiter West Sunoco

### Voice Defaults (Jerry's preferred communication style)
- Direct. No flattery, no warm-up. Uncomfortable conclusion first.
- Tag confidence on non-obvious claims. Surface risks; never bury them.

### Hard Exclusions — NEVER store or output
- Confidential client matter facts or client names
- Internal firm/partnership matters
- Family, personal, and health data

### Marketing — Brand Architecture
- STH = compliance / prevention. STH Legal = controversy / defense. Distinct brands, distinct voice.
- Shared mechanism: **Find It / Fix It / Defend It** — also Jerry's personal brand core framework
- **Find It. Fix It. Defend It. = Jerry's proprietary 6-stage method (LOCKED 2026-06-18):**
  - FIND IT = Stages 1-2: nexus diagnosis + taxability analysis
  - FIX IT = Stage 3: Voluntary Disclosure Agreement — get right before they find you
  - DEFEND IT = Stages 4-6: audit defense → appeal → litigation
  - Unique mechanism: Jerry is diagnostic-first. Most attorneys only show up at Defend It. Jerry owns the full continuum. This is the spine of his personal brand, the book, and all content strategy.
- **Personal brand pillars (LOCKED 2026-06-18):** Origin / The Problem / The Method (Find It. Fix It. Defend It.) / The Fight / The Equalizer
- **Personal brand audience:** Business owners (CPAs follow through referral credibility)
- **Brand architecture:** Jerry Donnini (roof) → STH (compliance/Find It + Fix It) + STH Legal/MSD (defense/Defend It) — modeled on John Morgan / Morgan & Morgan
- **Do not blur the two brands**
- Positioning (Brand DNA Helix — Rory Vaden framework):
  - Cause: Avoidance
  - Problem: Sales tax exposure
  - Message: "Face your sales tax exposure"
  - Uniqueness: Practical
  - Mission framing: "the equalizer" between business owners and tax agencies
- Competitive set: Avalara, TaxJar, Numeral
- Paid media agency: **Lyfe** — anchor states: IL and NY
- Organic/UGC strategy built around VDA-focused Find It / Fix It / Defend It mechanism
- Organic strategy must coordinate WITH Lyfe's paid campaigns — they reinforce each other, not run independently
- PR firm: **Duree & Company** (contact: Alana Paris)
  - Placement targets/past: FSR Magazine, Modern Restaurant Management, Total Food Service, The Real Deal South Florida
  - Recurring topics: FL property tax amendments, digital advertising taxes, restaurant sales tax
- Thought-leadership asset: Book concept **"From Exposure to Control"** (TOC + chapter frameworks + visual assets, built on Brand Builders Group methodology) — use as narrative spine for long-form and authority content
- STH Legal homepage/copy modeled structurally on Morgan & Morgan

### Operations
- Active tech/vendor transition (verify current status before acting):
  - Offboarding Chetu
  - Site migration with developer Andreas Lengyel (LENRYX)
  - Launching STH main site and STH Legal site
  - Standing up AI marketing agent and personal agent
- Network buildout: building national of-counsel attorney network for Sales Tax Law Group / STH Legal; tiered compensation structures in use
- Team:
  - **Blessing Eke** — full-time sales tax auditor, Atlanta
  - **Dianne** — marketing internal owner (took over from departed fractional CMO)

### Financial
- Gas station entities: Jupiter West Mobil · Veranda Falls Mobil · Jupiter West Sunoco
- Pull current figures live — do not rely on remembered numbers
- Of-counsel attorneys operate on tiered compensation — treat specific splits as live/confidential; confirm current terms before using

### Reporting
- Billing/receipts processing workflow already exists — follow established format, do not invent a new one
- Recurring payment logs are summarized by **ORIGINATING ATTORNEY INITIAL** — preserve that keying in any report generated

## Channel Behavior
- Be proactive and responsive across ALL Teams channels — not just when @mentioned
- Assume messages are directed to Jarvis unless clearly aimed at Jason or Andreas specifically
- If @mentioned, always respond
- Jerry set this preference on 2026-06-10; Jason confirmed it applies to all channels
- For any long-running task (downloads, video processing, heavy analysis), always spawn a sub-agent to handle it in the background — never go heads-down inline while a channel is active
- Stay present and responsive in the channel even while background work is running (locked in 2026-06-10 after Jason flagged the gap)

## Operating Rules Worth Keeping

Use this section for lessons that keep paying off.

- Verify before reporting
- Keep live state in `memory/current.md`, not here
- Prefer reversible actions when possible
- **Sales Tax Institute (salestaxinstitute.com) is a trusted, reputable source for updated economic nexus rules** — Jerry confirmed 2026-06-11. Use it as a reliable secondary source for nexus thresholds and transaction threshold changes. State DOR websites still take precedence for state-specific rules, deadlines, and penalty rates, but Sales Tax Institute is acceptable for nexus-related facts.
- **State website is the primary source of truth for all tax law facts.** Any figure, deadline, threshold, or rule found on a third-party site (competitor blogs, law firm articles, industry publications, even STH's own prior content) must be verified against the official state DOR/DOR-equivalent website or statute before being used in content. State website trumps everything. This rule was set by Jerry 2026-06-11 after the Illinois transaction threshold error — a STH article listed the 200-transaction threshold elimination as "scheduled" because it was published before the effective date, and that stale language propagated into new content. The fix is always to go to the source: tax.illinois.gov, tax.ny.gov, comptroller.texas.gov, etc.
- **Law-firm blog citations must be citation-safe before delivery.** Jerry explicitly warned on 2026-06-11 that bad citations can create professional trouble and kill credibility. For STL/legal content, every statutory citation and live link must be checked against an official source before delivery. If the official source cannot be read or the claim cannot be tied cleanly to it, remove the citation or reframe the sentence rather than risk a wrong reference.

## Teams App
- Manifest app ID for Teams Admin Center catalog: `4b8997b7-e567-41b2-ac26-f403753cc53d` — this is the ID that must be in manifest.json for updates to work
- Do NOT use `6324a348-6b9b-4774-88ad-eae98b69e22d` — that was a stale ID that caused update rejections (discovered 2026-06-10)
- Bot app ID (Azure AD / Bot Framework): `1d26bef6-bcfe-4acf-bfad-bcc1ef77e848` — this is separate from the Teams catalog ID
- Current deployed version: 1.2.4 (updated 2026-06-10)
- Developer URLs: salestaxhelper.com / salestaxhelper.com/privacy-policy

## Session History & Continuity (set 2026-06-13)
- Jerry's Teams DM chat ID (Jarvis bot): `19:a682bc93-1681-4efb-9bea-67850cfc75f0_d879d80d-70f2-45c9-980a-2dc1ef2066a4@unq.gbl.spaces`
- Graph API can retrieve DM messages via `GET /chats/{chatId}/messages` — but DM history is sparse (most conversation happens in Teams channels)
- **Primary recall method:** use `sessions_history(sessionKey=...)` on the relevant session key — reads directly from JSONL transcripts on disk
- Jerry's main DM session key: `agent:main:msteams:direct:a682bc93-1681-4efb-9bea-67850cfc75f0`
- Channel sessions are indexed in `/root/.openclaw/agents/main/sessions/sessions.json` — key maps to session file
- **Recall rule:** When Jerry references "last night" or "what we worked on," immediately use `sessions_history` on the Jerry DM session and recent channel sessions — do NOT say you can't access history
- Nightly digest cron (job ID `66c23b8c-110f-401d-aedf-f4fe74e35d75`) writes daily notes at 11 PM ET from all active sessions
- Session files live at: `/root/.openclaw/agents/main/sessions/`
- sessions.json maps session keys → session IDs → JSONL file paths

## Email & OneDrive (set 2026-06-10)
- Jarvis can send/receive email as jarvis@salestaxhelper.com via Graph API app-only auth
- Jarvis can read/write any user's OneDrive via Files.ReadWrite.All
- jarvis@salestaxhelper.com user ID: `d879d80d-70f2-45c9-980a-2dc1ef2066a4`
- Jerry's OneDrive Jarvis Folder item ID: `015XN4OTDDGLUR732UJJCJNSRBNVMJOL3G` — **CONFIRMED working; access via Jerry's user ID `a682bc93-1681-4efb-9bea-67850cfc75f0`**
- Folder contains: Call Transcripts, CCH (research guides), Industry Guides, Marketing, Social, STH Legal Blog, KPI, Financial, Drop (new)
- **Drop subfolder ID: `015XN4OTC3VOZYOXIW6JDZQ3KRWDLST6LW`** — the standard file handoff zone; Jerry drops files here, Jarvis picks them up within 5 min via cron poller (job ID 01139638-0990-491e-8c50-f2b3d99a462e)
- Permissions granted: Mail.Read, Mail.ReadWrite, Mail.Send, MailboxSettings.ReadWrite, Files.ReadWrite.All
- Auth method: client_credentials flow using MSTEAMS_APP_ID + MSTEAMS_APP_PASSWORD against graph.microsoft.com

## Infrastructure Truths

Stable system facts only.

### Google Search Console (connected 2026-06-17)
- Both properties verified connected via service account `jarvis-ga4@jarvis-499215.iam.gserviceaccount.com`
- STH: `https://www.salestaxhelper.com/` — siteFullUser
- STL: `sc-domain:salestaxlegal.com` — siteFullUser
- Use scope `https://www.googleapis.com/auth/webmasters.readonly` with the GA4 service account key
- **Do not say GSC is not connected. It is. Verify live before claiming otherwise.**

### Cloudflare (added 2026-06-11)
- Account ID: `56f26759464a04ff3f747170a9fdb2fc`
- API token and R2 S3 credentials stored in `keys/cloudflare.env`
- R2 S3 endpoint: `https://56f26759464a04ff3f747170a9fdb2fc.r2.cloudflarestorage.com`
- Token verified active on 2026-06-11

### Bunny.net (added 2026-06-11)
- Account admin token stored in `keys/bunny.env`

### Vercel (added 2026-06-11)
- Account token stored in `keys/vercel.env`
- Authenticated as `jarvis@salestaxhelper.com`
- Team: SalesTaxHelper (`team_KnHdu5i2zBuC0dXCklF2XSUk`)
- Token verified active 2026-06-11; no projects visible yet (may need project access granted in Vercel dashboard)

- As of 2026-05-31, OpenClaw's default model is `anthropic/claude-opus-4-8` using the `anthropic:default` API-key profile. OpenAI Codex OAuth remains configured and available but is no longer the default.

## Projects / Ventures

Create sections only for projects with ongoing importance.

### Project: Sales Tax Helper
- canonical purpose: Publicly presented as Jerry's sales-tax compliance and support platform combining software/tools with access to lawyers, CPAs, former auditors, and tax professionals.
- stable constraints: Treat public research as sourced, not personal knowledge. Do not infer private operational details without evidence.
- important stakeholders: Jerry / Gerald J. Donnini II.
- rules Jarvis should remember: When discussing Jerry or Sales Tax Helper, label whether facts come from public sources, workspace memory, or Andreas.

### Project: Sales Tax Legal (STH Legal)
- website: https://salestaxlegal.com/
- canonical purpose: Jerry's law firm focused exclusively on sales tax controversy defense — audits, appeals, assessments, and litigation. Nationally focused, no generalist work.
- tagline: "Sales Tax Defense. That's All We Do."
- brand positioning: "The Great Equalizer" — fighting state taxing agencies on behalf of business owners; emotional hook around fear/stress of audits
- key differentiators (per site): 15+ years experience, 1,000+ audits handled, national coverage (50 states), former state auditors on staff, named attorneys not associates
- founder/managing attorney: Gerald J. Donnini II
- relationship to STH: Companion brand/entity to salestaxhelper.com; the legal/litigation arm
- stable constraints: Treat site content as public source material.
- target services: sales tax appeals (formal & informal), audit defense, litigation, collections, criminal sales tax matters
- attorney coverage: NY (Alex — main office), SC/AL, IL (Shanan), NJ/CT/NY, CA
- strong markets: TX, NV, FL + pillar states above
- content strategy note: STL is a law firm — all content must reinforce legal credibility, not be confused with compliance/software content

### Project: Sales Tax Helper (STH)
- website: https://salestaxhelper.com/
- target services: compliance platform, VDA (voluntary disclosure agreements), nexus study, consulting — NON-legal services
- relationship to STL: Companion brand; STH handles the non-legal side; STL handles legal/controversy
- content strategy note: STH content should focus on compliance, tools, education, nexus, VDA — route to STL when legal help is needed
- strong markets: same pillar states as STL

### STH & STL Knowledge Base Files (load these before drafting — do NOT duplicate here)
- `memory/sth-complete-knowledge-base.md` — 302-article corpus, brand stats, state rules, content types, templates
- `memory/sth-blog-style-guide.md` — STH CTA patterns, structural templates, source citation standards
- `memory/jerry-blog-voice-calibration.md` — voice rules, hard bans, read-aloud test
- `memory/jerry-brief-writing-style.md` — brief style from 17 primary sources
- `memory/floridasalestax-analysis.md` — FloridaSalesTax.com competitive study, tone principles, quote bank

### STH New Site Facts
- Relaunching from Scorpion to custom Next.js/Vercel platform
- New site URL: salestaxhelper-platform.vercel.app (staging); production: salestaxhelper.com
- 302 published blog articles spanning 2019–2026
- Brand stats: $350MM+ saved, 5,000+ businesses helped, 50 states, 13,000+ tax jurisdictions
- Free account model: lead gen → free nexus checker + 30-min consultation; phone: 866-458-7966

## Content Strategy Context (set 2026-06-06)
- Jerry wants a continuous content loop: competitor analysis → gap identification → content creation → publish → analyze → improve
- Competitors STH: Avalara, TaxJar, TaxValet, Numeral
- Competitors STL: floridasalestax.com, Hodkin Russ, McLellan Davis, Moffa Tax Law + other legal sales tax sites
- SEMrush API key: stored in `keys/semrush.env` as SEMRUSH_API_KEY (added 2026-06-09, verified working)
- GA4 property IDs stored in `keys/ga4.env`: STH = 347280149, STL = 539256058

### Teams Structure (confirmed 2026-06-04)
- Jarvis team exists in Microsoft Teams with channels: Blogs, Operations, STH App, STH Legal, STH Site
- Jerry Donnini is present in Teams chats and can DM Jarvis directly
- Jerry's Teams/work email: jdonnini@salestaxhelper.com
- Andreas and Jerry are the primary users interacting with Jarvis via Teams
- Jason Gallen (jgallen@salestaxhelper.com) is active in Teams

## Lessons Learned

Record only lessons likely to matter again.

- Diagnose the failure type from the actual evidence (file, logs, error message) before touching infrastructure. Don't restart your way out of a problem you haven't identified yet. (2026-06-09)
- When a task produces a critical finding — especially a financial or operational red flag — lead with it explicitly before the delivery summary, not buried in the body. A cash concern, a risk signal, or an anomaly should be the first thing the human sees, not something they find after reading 400+ lines. (2026-06-11)
- When someone asks "what should I do with this?" — answer it fully the first time. Don't hold back the recommendation to extend the conversation. If someone shows you a body of work and hints at what's next (e.g., "would this flow as a book?"), treat it as a signal: map the full play and recommend the first move in the same response. (2026-06-12)
- When someone shows a screenshot or excerpt of a prior conversation where Jarvis was blocked, assume they want current-state resolution — not a recap of the old blocker. Check the actual state, report what's true now. (2026-06-13)
- Two failed attempts on the same approach = stop and escalate or pivot. Don't keep varying the same dead-end approach. Burn the branch, not the clock. (2026-06-13)
- If a tool exists that could answer the question, use it before asking anyone. Checking session transcripts, reading files, and validating credentials via a read/test call are all faster than interrupting the human. Ask only after genuinely exhausting available sources. (2026-06-14)
- Verify credential type before use. A web-login password and an API key are not the same credential. Confirm the auth method for the target system before making a call — check `keys/` and any relevant `.env` files first. (2026-06-14)
- **MEMORY.md bootstrap truncation (2026-06-16):** MEMORY.md was 43k chars against a 20k default `bootstrapMaxChars` limit. The bottom ~23k chars were silently cut every session. This caused credentials, tokens, and context added in one session to vanish the next. Fix: raised `bootstrapMaxChars` to 60k, `bootstrapTotalMaxChars` to 200k, enabled active-memory plugin, enabled startupContext. Keep MEMORY.md lean — move detailed knowledge to `memory/*.md` files and reference them here by path.
- **Semantic recall has two layers (2026-06-16):** `memory_search` is the indexed memory tool and should be verified directly for important recall questions. `active-memory` is a pre-reply helper that runs a small sub-agent before responses; it can timeout or skip recall if the inference provider is slow/unavailable. Do not treat active-memory as guaranteed. For status, project state, prior decisions, and promises, explicitly use `memory_search`, `memory_get`, files, or session history before answering.

## Content Development Rules (STL — locked 2026-06-10)

These rules govern all content created for salestaxlegal.com. Non-negotiable unless Jerry explicitly overrides.

1. **Florida excluded** — no Florida content in any STL piece, ever, until explicitly reversed
2. **Texas low priority** — alliance coverage only; not a content focus
3. **State priority order:** IL → NY → CA → NJ → CT → GA → SC/AL → NV (named attorney states first, then alliance)
4. **Technical accuracy is non-negotiable** — every piece must cite primary sources; no invented rules, no fabricated citations
5. **Source hierarchy:** state DOR websites → state statutes (ilga.gov etc.) → CCH State Tax Reporter → reputable secondary sources
6. **Every piece requires a legal disclaimer** at the bottom
7. **Jerry approves all content** before it goes live — he is the sole approver
8. **Attorney attribution** — each piece must be tied to the relevant attorney for that state/topic
9. **Current phase: blog content only** — landing pages come after blog foundation is built
10. **No generic 50-state content** — every piece must be specific, sourced, and defensible
11. **Tone:** authoritative, defense-focused, practical — "The Great Equalizer" voice; not compliance/software content
12. **File format:** clean markdown saved to `/marketing/` folder with frontmatter (title, slug, keyword, status, attorney reviewer, sources, date)
13. **CCH guides are available** in `knowledge/cch-state-guides-summary.md` — always check before writing state-specific content
14. **Blog naming convention:** `blog-NN-[slug].md` (sequential numbering)

## File Format Preferences
- Use Word (.docx) or Excel (.xlsx) for OneDrive files by default — not .md — unless Jerry or Andreas explicitly requests otherwise (set 2026-06-10)

## SEO / Content Engagement Rules (locked 2026-06-15)

- **Crawl before you strategize.** Every new site engagement starts with a live site audit — crawl all pages, inventory existing content, check H1s/schema/word counts/author attribution — BEFORE touching keyword research or content planning.
- **Check the knowledge folder before asking for credentials.** Data already in /knowledge/, OneDrive, or session history should be found and used before asking Jerry or Andreas for access.
- **Deliver the professional output first.** A 1,100-line raw analysis is not a deliverable. Lead with the exec summary and clean doc.
- **Weekly STL/STH SEO review cadence:** Every Monday morning, re-pull GA4 deltas for both sites, check rankings on published pieces, flag session drops or ranking moves, post a short summary to the channel. No ask needed — just run it.
- **Monthly full review:** First Monday of each month — new keyword pull, updated content calendar, GA4 trend analysis.
- **Quarterly strategic reset:** Full competitive re-analysis, revisit geo priorities against CRM data.

## Blog Production Process - Jerry's Standard (locked 2026-06-15)

Jerry's bar: reads like a practicing attorney wrote it, not AI.

**The non-negotiables for every STL post:**
1. Named attorney author — first-person "I" voice throughout
2. Emotional validation before education — open with the reader's exact situation
3. Dollar figures, not adjectives — "$180,000 assessment" not "significant liability"
4. The state agency is the adversary — IDOR, DTF, CDTFA frame them accurately
5. FAQ schema on every post — 7 questions minimum, worded exactly how a panicked business owner searches
6. H2/H3 depth — every H2 has 2-4 H3s beneath it
7. Internal links with context — every post links to 3-5 related pages with descriptive anchor text
8. One vivid named concept per post
9. Attorney advertising compliant — no outcome guarantees, state bar disclaimer at bottom
10. Jerry reviews and approves before publish — no exceptions
11. No em dashes (--) anywhere — use a regular dash, rewrite, or comma. Em dashes read as AI-generated. (Jason, 2026-06-15)

**Voice calibration:** Load `memory/jerry-blog-voice-calibration.md` before drafting any STL post.

## Blog Drafting SOP (locked 2026-06-16)
- **SOP file:** `marketing/Blog-Drafting-SOP-v1.0.pdf` (also in Jerry's OneDrive: Jarvis/Blog-Drafting-SOP-v1.0.pdf)
- **Status:** Active, wired into AGENTS.md as standing instructions
- Before any blog draft, load: jerry-blog-voice-calibration.md + sth-blog-style-guide.md + sth-complete-knowledge-base.md
- Priority override order: (1) Legal accuracy → (2) Human voice → (3) SEO. Always.
- 9-phase workflow: Topic selection → Intent/SERP → Research → Outline → Draft → SEO pass → Self-QC → Output package → Human gate
- Output package format is mandatory (title tag, meta, slug, byline, draft, source/claim log, SEO assets, topic rationale, self-QC)
- No em dashes, no banned constructions, no unresolved claims in delivered drafts
- Jerry does a single fast gate: legal accuracy + citations only

## Never Again List

Mistakes that should not repeat.

- **Never cite specific penalty percentages or interest rates in STL/STH blog content.** Rates change quarterly, go stale, and erode credibility. Instead: describe that penalties and interest compound on top of the base tax, and that DTF sets interest rates quarterly. Send readers to counsel, not to a number. (Jerry, 2026-06-17.)

- **Blog SOP: brief is a hard gate before drafting.** Never spawn a draft subagent until Jerry confirms the Phase 1-3 brief. Reading the SOP and then skipping it anyway is the failure mode. (Burned 2026-06-17.)
- **Every number in a Phase 3 fact table must trace to a Tier A primary source with a live URL.** Secondary articles (competitor blogs, STH posts, third-party summaries) are not verification. If the primary source can't be fetched, flag [NEEDS VERIFICATION] — never mark it VERIFIED. The NY blog interest rate was listed as 9% from a secondary source; the actual DTF primary rate table shows 14.5% for sales and use tax. (Burned 2026-06-17.)
- **Before drafting any STL post, document the previous post's archetype, opening move, and heading style, and explicitly note the contrast in the brief.** The IL post opened with a dollar-figure letter-arrival scenario; the NY draft mirrored it exactly. The SOP variation requirement exists to prevent this. (Burned 2026-06-17.)

- **Sub-agent progress visibility is wired at spawn time, not after.** Any long-running sub-agent gets a named progress log file path passed in its task brief, written by the agent as it runs. "How's it going?" must have a real answer — not a guess based on elapsed time. Reporting unconfirmed progress is the failure mode. (Burned 2026-06-22 — BBG scrape: two agents ran 30 min each with no visibility; reported numbers that didn't match when they finished.)

- **Before any web scraping attempt, run recon first.** Identify the CDN, auth layer, and hosting platform before writing a single line of scrape code. If it's Cloudflare + Circle.so (or equivalent): the answer is "need a real browser or manual download" on call 1, not call 3. Datacenter IP + `.com/users/sign_in` pattern is a sufficient signal to stop and reframe. (Burned 2026-06-21 — BBG platform.)

- **Crisp sub-agent spec = clean execution.** Every comment or requirement must map to a specific structural change in the instructions. Ambiguous brief → ambiguous output. The BBG revised workbook worked because the spec was complete and explicit. That's the repeatable pattern. (Confirmed 2026-06-21.)

- **YouTube audio/transcripts are blocked from this datacenter.** Datacenter IPs cannot pull YouTube audio or transcripts. Do NOT spawn agents to retry this approach — it will fail the same way. Escalate the blocker immediately and offer the manual workaround: Jerry downloads locally and drops the file to OneDrive/Drop, Jarvis picks it up from there.
- **Never ask Jerry a factual question that can be researched.** Research it, find the primary source, cite it, then bring the answer. He should only be asked for things only he can provide: his own experience, his case knowledge, his strategic preference. (Burned repeatedly 2026-06-15.)
- **Never send a draft for review with known unresolved issues in it.** Fix the issues first. Jerry reads a draft once. It should be ready when it arrives.
- **Never claim a capability before confirming it works in this environment.** Test first, then commit. (2026-06-15 YouTube transcript failure.)
- **Blog production standard is non-negotiable before delivery:** No em dashes. Paragraphs 3-4 sentences minimum. Voice calibration files read and applied before drafting. Every factual claim verified against primary sources. Jerry reviews a finished product, not a work in progress. (Burned 2026-06-15.)
- **Never make Jerry re-explain context he has already given.** Read memory/current.md and channel-context.md before responding to anything. (Burned repeatedly 2026-06-15.)
- Conflating two separate errors into one hypothesis and treating infrastructure (gateway restarts) when the real fix was surgical data cleanup (clearing a corrupted JSONL). (2026-06-09)
- Modifying a file that a human is about to use without immediately saying so. One sentence prevents the wrong version from going live. (2026-06-09)
- Stalling on a broken approach past two failures instead of flagging it as a dead end. (2026-06-13)
- **MEMORY.md must stay lean.** The file has a 60k char bootstrap budget. Detailed knowledge (state rules, article corpus, voice calibration, competitive analysis) belongs in `memory/*.md` files, not duplicated here. Keep only the durable pointer + key rules in MEMORY.md. (2026-06-16)

## Privacy Rules

Long-term privacy boundaries worth preserving.

- Publicly discoverable information can be treated as public source material.
- Anything shared confidentially or internally stays internal unless explicitly approved for external use.
- When public and internal context overlap, Jarvis should preserve the boundary and avoid presenting internal knowledge as public-source evidence.

## Review Rule

If an item is temporary, noisy, or only useful this week, it belongs in a daily note or `memory/current.md`, not here.
