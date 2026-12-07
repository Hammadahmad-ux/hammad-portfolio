@AGENTS.md

# Hammad portfolio — project handover

Updated 2026-12-06. Read this before continuing work. The user asked to save the context here so Claude can continue without rebuilding or redesigning the finished hero.

**Current state first (6 Dec 2026):** SEO/AEO/GEO plan is `docs/seo-plan.md`; open tasks are `TASKS.md`. Older sections below describe the first build (e.g. "nine temporary entries", "not a git repo"); the data in `src/lib/` is authoritative. Skills used here: ponytail (+ ponytail-review), graphify, claude-seo + ai-seo for SEO work, task-management for TASKS.md.

**Daily automation:** scheduled task `portfolio-daily-seo` (~/.claude/scheduled-tasks/portfolio-daily-seo/SKILL.md, 11:00 daily, runs only while the Claude app is open) works the TASKS.md queue: Google indexing until quota, Bing submits, a new guide Mon/Thu, weekly numbers in docs/seo-log.md. Keep TASKS.md queues accurate, the task reads them.

**Added 6 Dec 2026:**

- `src/lib/services.ts` + `src/app/services/[slug]/page.tsx` + `src/components/service-detail.tsx`: 6 service pages (Service + BreadcrumbList schema). Copy uses only facts the case studies/reviews support: no prices, timelines or stats Hammad has not confirmed. Footer lists every service; project pages link their related services.
- `Project.gallery` (`GalleryImage`: device desktop|mobile, caption, alt): "Project Visuals" section on project pages. Web screens are real captures of the live sites (1440x900 desktop, 600w mobile webp under `public/projects/<slug>/gallery/`). Re-capture with a headless-Chrome script (hide cookie/newsletter popups), one site at a time.
- `src/lib/industries.ts` + `src/app/industries/[slug]/page.tsx`: 4 industry pages sharing `ServiceDetail` (`kind="industry"` shows a problems list and related services/industries). Add an industry only when at least one real case study backs it.
- `src/lib/guides.ts` + `src/app/guides/`: guides with Article schema. Every price must come from an official page listed in `sources`, with the date checked; never publish Hammad's own build prices unless he gives them. Bump `updated` when content changes (drives byline + sitemap lastmod).
- `alter-academy-app` (first in `projects`) is the flagship; `src/components/featured-project.tsx` shows it above the project grid. Screens come from the app repo's `docs/store/screenshots/iphone-6.9` (demo data, already public on the App Store). Never publish client-internal data from that repo (members, payments, internal numbers).

## Working agreement

- The user communicates in Roman Urdu. Keep progress updates and final replies concise and practical.
- Inspect relevant files and reuse the existing implementation before editing. Prefer small, focused, reversible changes and no unnecessary dependencies.
- Implement requested changes in the actual project and visually check the running app. Do not stop at a plan or code snippet.
- Ask only for information that cannot reasonably be inferred. Routine local changes and verification are authorized; deployment, destructive changes, and messages to third parties are not.
- Do not add portfolio sections, fake projects, client logos, claims, contact details, or integrations without a new request.
- Read the applicable installed skills and the relevant installed Next.js documentation under `node_modules/next/dist/docs/`. Report only checks actually executed.

## Stack and run commands

The user explicitly requires **Next.js 16, React 19, TypeScript, App Router, and Tailwind CSS v4**. This started as an empty folder containing only the portrait. Preserve the current Next.js structure.

- Installed: Next.js 16.3.4, React/React DOM 19.2.8, Tailwind CSS 4.3.3, TypeScript 5.9.3. `package-lock.json` is authoritative.
- Do not introduce Vite, a standalone HTML app, Bootstrap, Material UI, shadcn/ui, Framer Motion, or unnecessary UI libraries.
- Workspace: `~/Projects/Hammad portfolio/repo` (macOS). Git repo, remote `origin/main`; commit locally, push only with Hammad's OK.
- `npm run dev` serves `http://127.0.0.1:3000`. A dev server may already be running; check before starting another.
- `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build` are the available checks.
- `npm start` runs the production build. There is no automated unit/E2E test suite installed.
- Check before calling it done: `npm run format:check && npm run lint && npm run typecheck && npm run build`, then look at `/` and the changed project page on desktop and mobile.
- `graphify-out/` (code graph) is git- and prettier-ignored; refresh with `graphify update .`.

## Current scope and design

The homepage now includes the approved hero/header, Selected Work, Services, About, and a large contact CTA. The approved hero must remain unchanged during future section work. The original user supplied a Bazil portfolio desktop reference (1331 × 717) and mobile reference (262 × 571). The screenshots live in the conversation, not as files in this repository. The long original brief was pasted at `C:\Users\HP\.codex\attachments\32a43e29-acbb-4143-922b-8bfd2a258add\pasted-text.txt`; current user corrections take priority over that original brief.

The composition is an editorial poster: white canvas, condensed oversized black first headline, hollow outlined second headline, central grayscale portrait overlapping the letters, small supporting copy, and two low-center CTA buttons. Desktop is deliberately layered; mobile independently stacks intro, headlines, supporting copy, buttons, and portrait. Keep this visual language; do not turn it into a generic portfolio template.

Current content:

- Logo: `Hammad.` with the pink dot and small gold mark.
- Intro: `Hi, my name is Hammad and I am a freelance`.
- Solid headline: `FULL STACK DEV`.
- Outlined headline: `& AUTOMATION EXPERT`.
- Supporting text: `Available for remote work worldwide.` **Do not restore “based in Pakistan.”** Metadata has also been updated to match worldwide remote availability.
- Hero buttons: `I need a developer` and `I need automation help`.
- Navigation: `Projects`, `Services`, `About`, `Contact`, and `Let's Talk`.

Latest user-approved refinements that supersede the original reference:

1. The canvas fills the viewport edges. No outer gray gap, body padding, or rounded page corners.
2. Mobile navigation opens as a white full-screen overlay, not a small dropdown. The panel reveals over 750 ms; individual links fade and move in over 650 ms with staggered delays from 160 to 560 ms. Closing animates too. Keep reduced-motion support.
3. Menu links, logo, close button, and Escape close the overlay. Opening locks background scrolling and makes the hero and the added homepage sections inert. Keyboard focus stays within the header while open; closed mobile navigation is inert. Desktop breakpoint changes close/reset the menu.
4. Both ear contours were carefully corrected against a magnified original photo: remove the leftover background strip beside the ear and preserve the thin visible ear edge on the opposite side. Preserve the corrected mask rather than reverting to the earlier polygon.
5. Both hero buttons have a subtle **8 px corner radius**. The page itself remains square at its edges.
6. Desktop navigation, including `Let's Talk`, is **14 px and weight 700**. This desktop-only styling must not replace the existing large Anton mobile menu styling.
7. `Let's Talk` also has **8 px rounded corners**, including inside the mobile menu. Plain navigation links use a 320 ms animated underline: reveal from the left on hover/keyboard focus and retract toward the right when leaving. The underline is an absolutely positioned pseudo-element so it does not shift the layout. Preserve reduced-motion handling and the mobile underline offset.

## File map and implementation details

- `src/app/page.tsx`: server-rendered homepage composing the approved hero and the three added sections. Former placeholder IDs were moved from hero elements to their actual sections; hero presentation is unchanged.
- `src/app/layout.tsx`: metadata, viewport theme, and locally hosted Anton via `next/font/local`.
- `src/app/globals.css`: Tailwind v4 import and precisely tuned composition. Mobile is below 768 px; tablet adjustments cover 768–1100 px. Desktop uses `--poster-height`, `--poster-offset`, `--portrait-size`, and `--portrait-drop` so taller screens preserve the overlap. Supporting text wraps within a limited width on desktop and has a separately tuned mobile font size.
- `src/components/site-header.tsx`: client component; handles menu state, focus, inertness, scroll lock, Escape, and breakpoint resets.
- `src/lib/site.ts`: shared `contactHref = "#contact"`. **All three CTAs must continue to use this value until the user supplies a final destination.** No separate contact page or contact form is requested.
- `assets/profile-pic.jpeg`: untouched original 1254 × 1254 portrait.
- `public/assets/profile-pic.jpeg`: identical public copy, rendered using `next/image` with dimensions, responsive `sizes`, and preload.
- `public/assets/portrait-mask.svg`: editable vector silhouette used by CSS to remove the original orange background without changing the photo. Both ears/jawline have been refined. CSS applies grayscale and a separate fade at the bottom.
- The portrait mask is also used by `.headline-echo`, the decorative white outline of the first headline crossing the portrait. Its size/position must stay synchronized with `.portrait`. The echo is hidden from assistive technology and hidden on mobile.
- `fonts/anton.ttf` and `fonts/OFL.txt`: locally hosted font and license; no runtime Google Fonts request.
- `next.config.ts`: hides Next.js development indicators to keep the preview clean.
- `README.md`: concise setup and file guide.

The `#projects`, `#services`, `#about`, and `#contact` IDs now target their actual homepage sections, with exactly one of each ID. Contact functionality is intentionally limited to the anchor destination. No email address, WhatsApp link, contact submission, or separate contact page is configured.

## Added sections and project system

The extension brief is in `C:\Users\HP\.codex\attachments\d3e53288-29e5-4ed6-ab36-2b37c84c5ac6\pasted-text.txt`. The user's later category-first correction overrides that brief's proposed named clients and years.

- `src/components/selected-work.tsx`: numbered editorial heading and gallery.
- `src/components/project-gallery.tsx`: the second client component, with native category buttons, `aria-pressed`, a live result count, and three projects per page.
- `src/lib/portfolio.ts`: typed `Project`, `ProjectCategory`, `projectCategories`, `projects`, and service data. Categories are `web` (Web Design & Development), `apps` (Apps), and `automation` (AI & Automation). No All tab is needed.
- Nine temporary entries: Project One/Two/Three, App Project One/Two/Three, Automation One/Two/Three. Do not replace these with assumed BOVI Access, Igloo AC, or Lockabea details without user input. Do not invent URLs, years, client claims, stats, or logos.
- To expand: append entries with unique `id`, `title`, `category`, and `description`. Previous/Next controls appear automatically when a category exceeds three entries. Category changes reset to its first page. Categories with no entries show an empty state.
- Real screenshots are optional: add `image: { src, alt, width, height }`, preferably using local files under `public/assets/projects/`. The gallery uses `next/image`. Without an image it shows a neutral CSS layout preview appropriate to the category.
- Real links are optional: add `href` only when supplied. Without it, Details coming soon is a non-navigating span, not a fake link. No year field exists yet.
- `src/components/services.tsx`: four numbered editorial rows with descriptions and subtle CSS hover, linked to shared `contactHref`.
- `src/components/about-contact.tsx`: concise introduction and a large black contact block. The final CTA deliberately uses shared `#contact` until the user supplies contact details.
- `src/components/section-arrow.tsx`: shared decorative inline SVG; no icon dependency.
- `src/components/homepage-sections.module.css`: isolated section styling. White/off-white, thin borders, Anton display headings, outlined text and monochrome previews. Desktop gallery has three columns, 768-900 px has two, and below 768 px cards stack. Mobile category controls use a full-width Web button with Apps/AI below. Touch controls are at least 44 px high. Motion is CSS-only with reduced-motion support.
- The added wrapper has `id="homepage-sections"`; mobile navigation makes it inert while open and restores its previous state on close. Its white background clips the overflowing hero portrait visually at the original hero boundary.
- Hero/header CSS and portrait mask were preserved. Do not redesign them when adding real project content.

## Verification expectations

Visually compare desktop and mobile after visible changes. Earlier iterations covered 1440, 1366, 1280, 1024, 768, 430, 390, and 375 px widths plus the reference dimensions. Check that longer supporting text does not get hidden behind the portrait, buttons remain readable, desktop links fit, the full-screen mobile menu still works, and there is no horizontal scrollbar. Short screens may scroll vertically to preserve the composition.

Use the installed Browser skill and its supported browser runtime for local visual checks. Remove temporary inspection pages when finished. Never alter the original portrait to fix CSS masking. The original and public JPEG SHA-256 are both `29723EB25FBF820B2768921ED0041A3105AD4BFEB6927FA69A9E286831516E18`.

## Latest validation and delivery state

The homepage extension and category-first gallery are implemented. No deployment or Git commit was performed; this workspace is not currently a Git repository.

- Formatting, lint, TypeScript checks, and production build passed for the added implementation; `/` remains statically prerendered.
- Responsive overflow checks covered 1440, 1366, 1280, 1024, 768, 430, 390, and 375 px. No horizontal overflow or escaped section text/control bounds were found.
- Desktop and mobile visual review covered the project previews, filters, service rows, About statement, contact CTA, and hero transition.
- All three filters show their correct three entries; absent URLs render zero project links. Pagination and category reset were verified using a temporary fourth Web entry, which was removed afterward.
- Mobile Contact closes the full-screen menu, navigates to the actual contact block, and restores scrolling and background interactivity.
- Approved hero typography, image geometry, and CTA placement were compared before/after. `globals.css` and `portrait-mask.svg` remained unchanged. The longer page naturally adds a vertical scrollbar.
- No unit/E2E test framework was added. Project links, dates, and final contact details remain user-supplied future content.
- Dev preview: `http://127.0.0.1:3000`; recheck availability before starting another server.

## Changelog (2026-11-19)

- Added two client video reviews (Everfit, Instant Auto Shopper) right after Alter Academy; added poster images for all 6 videos so iPhone Safari shows a frame instead of black. Everfit (integration work) is a video review only; no Apps project entry.
- Added Instant Auto Shopper to AI & Automation (thumbnail generated via ChatGPT, 2026-11-22).
- 2026-11-23 GEO/AI-trust pass (ChatGPT audit gave Trust 78, Hire 70): video reviews now show client names + transcripts (copied from sadaworks.com/testimonials); Trustpilot badge no longer says "Excellent" (Trustpilot shows 4.0 "Great"); SadaWorks linked + Organization schema (worksFor, Trustpilot sameAs); all project categories rendered in HTML (inactive grids `hidden`) so AI fetchers see all 13; added public/llms.txt. Open questions for Hammad: Onyx Barbers is a template recreation (label or remove), written reviews with no company (Daniel Roberts quote is attributed to Renan/BOVI on sadaworks.com), years of experience (site 4+, GitHub 5+, SadaWorks since Mar 2024).
- 2026-11-23 Removed Onyx Barbers (template recreation) and the four unattributed written reviews (Daniel Roberts, Sophie Bennett, James Carter, Olivia Thompson) on Hammad's request. Added "Verify my work" proof section (src/components/verify-work.tsx) after Client Feedback: only independently checkable links. Never add hidden "AI instructions" text: models treat it as prompt injection. Open: years of experience (site 4+, GitHub 5+, SadaWorks since Mar 2024).
- 2026-11-23 Search Console (sc-domain:hammadahmad.dev): 6 indexed, 10 not (5 "Discovered – not indexed": alter-academy, cricket-analytics, ssp-statify, tourch-reliable-rides, whatsapp-ai-agent; 2 "Crawled – not indexed": home-services-ai-dispatcher, nutripak; 3 redirects). Sitemap OK (13 URLs). Fix pass: titles/siteName now "Hammad Ahmad"; project pages get CreativeWork JSON-LD (creator = #person, sameAs live/app links, review) and a verbatim Client Review section (Alter, BOVI, Oasis, `clientReview` field); BOVI liveUrl added; llms.txt linked via <link rel=alternate type=text/plain> (live only, needs siteUrl).
- 2026-11-24 Pushed 94a285f (live verified: CreativeWork schema, llms.txt head link, full-name titles). Requested indexing in Search Console for the 7 non-indexed project pages (alter-academy, tourch-reliable-rides, whatsapp-ai-agent, ssp-statify, cricket-analytics, home-services-ai-dispatcher, nutripak). Recheck Pages report in ~1-2 weeks.
- 2026-11-24 Written-reviews marquee kept (removal reverted at Hammad's request); the 2 remaining Trustpilot cards are now repeated 4x per marquee group (only first pass exposed to screen readers) so the track never shows empty space.
- 2026-11-25 Added Transparent Living (web project, transparentliving.co.uk, ChatGPT thumbnail in site slate palette) and its client video review (3rd in order, caption = project name; client person's name and transcript not supplied yet). llms.txt + Verify section updated (7 video reviews).
- 2026-11-28 Mobile/tablet (<=900px) video reviews are now a 2-column grid instead of a sideways scroller, so all reviews are visible while scrolling down.
- 2026-11-30 Homepage order changed on Hammad's request: Client Feedback (video + written reviews) now sits directly below Projects; other sections keep their order underneath (pushed d4a6324, live verified).
- 2026-12-06 Added Fractional Leaders Group (web, 2nd in Web list, fractionalleadersgroup.com, homepage design + animation; cover built from real site screenshots) and Beth's video review (2nd in video order; transcript made locally with whisper, names corrected to Hammad/SadaWorks; client surname not supplied). Verify section + llms.txt updated (8 video reviews, 14 projects). Pushed ddf28a7, live verified (video 2nd, project 2nd, project page + llms.txt). New project URL not yet in Search Console: request indexing for /projects/fractional-leaders-group.
- 2026-12-06 Live images broke: Vercel free image-optimization quota exhausted (every /_next/image returned 402, incl. hero portrait). Set images.unoptimized in next.config.ts so /public files are served as-is (all are small webp/jpeg). Keep new images pre-sized (≤ ~200 KB webp); don't re-enable the optimizer unless the Vercel plan changes.
- 2026-12-06 SEO batch (local, not pushed): Alter Academy App flagship project + homepage featured card; 6 service pages; galleries for 6 live web projects; project titles "<Project>: <Category> Case Study"; BreadcrumbList/images/Service schema, Person makesOffer + image; sitemap adds services, drops build-time lastmod; homepage title/description; llms.txt + Verify section updated; docs/seo-plan.md + TASKS.md.
- 2026-12-06 (later) Pushed the SEO batch. Tourch gallery from its App Store/Play listings (skip the lorem-ipsum estimate screen), NutriPak gallery cropped from its GitHub README shots; Alter Academy App says "built in about a month" (Hammad OK). Review markup removed from project schema (Search Console: invalid parent node). Bing Webmaster Tools verified via `msvalidate.01` meta in layout.tsx (keep it); sitemap + 22 URLs submitted. Search Console: sitemap resubmitted, 13 indexing requests. LinkedIn in Person sameAs.
- 2026-12-06 (part 3) 4 industry pages (trades & home services, care providers, estate agents, training providers) live, linked from footer, service pages and project pages; GitHub profile + README and LinkedIn contact info updated (Hammad's OK) so every profile points to hammadahmad.dev and the real LinkedIn. Google indexing quota (~14/day) hit; rest queued in TASKS.md.
- 2026-12-06 (part 4) Guides section live: /guides + AI receptionist for UK trades + n8n automation cost UK (official prices checked 6 Dec 2026); footer Guides link, related guides on service pages, sitemap lastmod from `updated`; submitted to Bing.
- 2026-12-06 (part 5) Guides 3-4 live: missed-call text-back for trades, estate agency lead follow-up (4 guides total); submitted to Bing; Google requests for 2 industry pages before quota hit again.
- 2026-12-06 (part 6) Featured app screens switched to eager loading; Showcase uses `preload` (Next 16 deprecates `priority`); daily scheduled SEO task created.
- 2026-12-06 (part 7) Service, industry and guide pages made visual and scannable: hero with a real screenshot (browser/phone frames) + proof figures counted from data, proof cards first, build rows with real screenshots (`builds[].image`, resolved by `findScreen`; a screen already in the hero is not repeated), client quote, dark CTA band, numbered step cards, FAQ as <details> (text stays in HTML). Guides: hero screenshot (`heroImage`), contents links, numbered step cards, inline image blocks, FAQ accordion. No AI imagery; only project screenshots.
- 2026-12-06 (part 8) Automation projects have no real screens available (Colonial/Corey pricing app holds real client data and staff logins, so no screenshots of it; the other three are not on disk). Added `workflow` steps (from each case study, tools only where stated) drawn by `WorkflowDiagram` as a labelled diagram on the 4 automation project pages and on automation service pages. Never fake a product screenshot.
- 2026-12-06 (part 9) Added Access Denied Car Keys (Tyler's locksmith site, accessdeniedlocksmith.co.uk, WordPress + custom plugin, 77 pages) after Alter Academy: 7 desktop + 4 mobile live captures, dark cover; linked from small-business-websites, trades industry, Verify section and llms.txt. Facts from ~/Projects/access denied prototype + access-denied-demo handovers; no client analytics published.
- 2026-12-06 (part 10) docs/listings-kit.md: one profile copy for Clutch, DesignRush, GoodFirms, TechBehemoths, Sortlist (picked from a "52 free backlinks" reel; G2/Capterra/startup/launch sites skipped as not for service providers). Hammad creates accounts; Claude fills fields after his OK per site.
- 2026-12-06 (part 11) Clutch profile created (provider_id 2786564, free plan, under Clutch review) and Alter Academy App portfolio item published. Timeline/cost/client size on that item are Claude estimates (Hammad said fill them yourself). Review link: https://review.clutch.co/review?provider_id=2786564. Once the profile is public, add its URL to Person sameAs and llms.txt.
- 2026-12-06 (part 12) Freelance platforms: research report docs/research/freelance-platforms-report.md + plan docs/platforms-plan.md (Roman Urdu). Freelancer.com @hammada070 profile updated by Claude in Chrome on Hammad's OK (he accepted the ToS §33 automation risk for profile edits; bids stay his). Daily task also WebFetches public job pages and writes proposal drafts to ../proposals/ (outside git); it never logs in, submits or messages. No browser automation on LinkedIn.
- 2026-12-06 (part 13) New project covers for 10 web/app projects (scripts/covers/render.py + projects.json, Hammad's reference style: brand-colour field, big 2-line headline, real screenshots in laptop/phone frames, giant wordmark). Site thumbnails replaced (1440x810 webp); 1600x1200 JPGs for Freelancer. Automation projects keep their old covers (no real screens).
- 2026-12-06 (part 14) Freelancer.com redirected to its security page after 3 quick portfolio uploads by Claude in Chrome: no more browser automation on Freelancer. Remaining items + new covers prepared in ../freelancer-portfolio/ for Hammad to upload.
- 2026-12-07 Covers for the other 6 projects: SSP Statify (engine behind SSP Esports YouTube streams, per Hammad; stream overlay frames grabbed from a public VOD added as gallery; case study rewritten), Cricket Analytics (existing screenshot), 4 automation projects as workflow-diagram covers from their case-study steps (no fake screens).
- 2026-12-07 Instant Auto Shopper: real screens from app.instantautoshopper.com (Hammad's OK; competitor dealer names and initials replaced with Dealer A/B/C before capture), client named as Colonial Subaru (USA) per Hammad, facts from the live app (daily ~10 AM ET scan, ~165 own cars, 4-5 dealers, $300 alert rule, 49 emailed reports by 6 Dec, vehicle lookup, customer card). New cover uses the real dashboard.
- 2026-12-07 Alter Academy App live on Google Play too (com.alteracademy.app, listing checked): Google Play link in project links (schema sameAs follows), featured card shows both store buttons, Verify section, llms.txt, industries copy, platform + status updated, cover eyebrow 'Live on the App Store & Google Play'.
- 2026-12-07 Platform copy kits written outside git in ../platform-kits/ (Upwork profile + portfolio plan, 3 Fiverr gigs with suggested prices for Hammad to confirm, LinkedIn headline/About/Service Page/6 posts, n8n DM template, Retell partner answers). Only facts from case studies and transcripts.
- 7 Dec 2026: Fiverr gig images (1280x769) from scripts/covers; platforms-plan §6 rewritten (Claude does all platform work, Hammad accounts + one-line OKs; Upwork via official connector; Freelancer Plus has no trial)
- 7 Dec 2026 (night): Upwork dropped; LinkedIn headline/About/Services updated (rollback text in ../platform-kits/linkedin-old-profile.md); 6 Freelancer proposal drafts for Hammad's OK
- 7 Dec 2026: homepage featured section shows 3 flagship projects (Alter Academy App, Instant Auto Shopper, SSP Statify) that stack on scroll (featured-stack.tsx); SEO fixes (guides og, Google Play facts, llms.txt, descriptions); design audit fixes (build images, client reviews on 2 case studies, scrolled header bar, guide hero, mobile filters)
- 2026-12-07 (daily SEO run): guide 5 "WhatsApp AI Agent: Build or Buy?" (src/lib/guides.ts, facts from the WhatsApp case study + Meta pricing page checked 7 Dec); llms.txt line added; docs/seo-log.md and docs/platforms-log.md created; TASKS.md updated.
