# Topic 19 — preparation review, 7 December 2026

**11 December update:** This is a historical preparation record. [The 1.5.9 maintenance review](product-access-maintenance-2026-12-11.md) and [topic 19 revalidation](asteroid-speed-for-kids-review-2026-12-11.md) now govern current product access.

**Result: eight reviewed local drafts; not published or deployed.** Proposed window: **14 December 2026, Monday 10:00 Europe/London**, conditional on the weekly gates. Topic 34 is already this week's one new topic. This record does not claim Git synchronization or an unconditional future release.

## Content and evidence

The [brief](asteroid-speed-for-kids-brief.md) was recorded before the eight drafts. The canonical plan records topic 19 as the next dated continuation after the first thirteen publications; remaining pool IDs do not determine order. Private Search Console evidence supports basic-science visibility but does not establish demand for a speed keyword. No analytics totals or raw store report were added to public content.

NASA asteroid facts, the JPL/CNEOS Earth-close-approach table and JPL's CAD field definitions were checked. `v_rel` is relative to the approach body at closest approach, in km/s; it is not a universal orbital or entry speed. The A/B table is expressly invented: **1 km/s = 3,600 km/h; 2 km/s = 7,200 km/h**. It neither reports real visitors nor predicts constant-speed journeys. Speed alone does not establish impact risk. The paper activity is a conversation model with no age, classroom or learning-outcome guarantee.

Product claims are bounded by current public iOS 1.5.8 and Play descriptions. No installed Android version or development-build feature is inferred. Written units, where available, are distinguished from animation speed. Animal artwork and story fiction are not a scientific speed scale; no story ending, specific future visitor or blanket offline availability is described.

## Language and cover

EN/TR/JA/KO/zh-Hans/FR/DE/ES titles, descriptions, prose, units, localized number grouping, image alt, one-word image labels, CTA and same-locale links were author-reviewed. Common source fields remain `draft: true`, `published` and `updated` = **2099-01-01T10:00:00Z**. AI-assisted drafting/review is not independent native-speaker sign-off. No critical factual or translation issue was identified; independent native-language review remains an optional follow-up, not a completed check.

The [asset record](asteroid-speed-for-kids-assets.json) stores the image-generation prompt, reference/output hashes, 1200 × 630 JPEG details, eight source hashes and localized alt/labels. Three topic-specific paper-cut cards symbolize distance, time and speed. No character, app screenshot, fire/comet tail, impact scene or scientific scale is implied. Playful localized HTML labels reuse the approved existing sticker treatment. All eight cover and table screenshots were visually inspected; the icon/label pairing is legible without cropping. No separate owner approval of this new cover or physical-device acceptance is implied.

## Verification completed

- `npm run check:rockimals-blog`: **112 sources, 13 publishable topic packages**; eight new drafts excluded.
- `npm run preview:rockimals-blog-drafts`: eight private, noindex previews generated.
- Full `npm test`: **65 tests passed, 0 failures; 486 public files validated**, no broken internal links; production remains **13 topics / 104 articles**. Log: `/tmp/rockimals-20261207-final-check.log`.
- Playwright CLI, ephemeral Chromium with touch enabled: **24 pages × 320/390/430 CSS px = 72 checks**. Eight new draft pages plus sixteen narration-maintenance pages; language/H1, loaded images, no horizontal page overflow and table fit passed. The eight new drafts retained noindex, displayed three exact localized labels and passed both numerical conversions. Their eight language menus passed keyboard opening and touch navigation to another draft locale. This is phone emulation, not physical-device testing.
- Read-only GET checks: **112 unique links**, all HTTP 200; local heading anchors present. These are local-build/external-source checks, not a production release check.
- Isolated ignored-folder production simulation at **2026-12-14T10:00:00.000Z** temporarily changes only in-memory draft/publication values: **14 topics / 112 articles**. Each new article passed self-canonical, eight hreflang plus x-default, two same-locale related posts, index/sitemap inclusion and absence of 2099/noindex. Actual sources stay draft and current output excludes the topic.
- `git diff --check` passed. No shared UI code, corporate article, application repository or account setting changed.

Local evidence: `.rockimals-blog-preview/asteroid-speed-for-kids-review-2026-12-07/` contains browser, link and simulation JSON plus 32 screenshots. The initial browser harness waited for an unscrolled lazy preview-only illustration; scrolling it into view fixed the harness wait without a product change. The final completed run has no browser error. Simulation timestamp comparisons use normalized RFC 3339 timestamps, as the content loader does.

## Review links and remaining release work

[Turkish private draft](http://127.0.0.1:8098/.rockimals-blog-preview/drafts/asteroid-speed-for-kids/tr.html) · [English private draft](http://127.0.0.1:8098/.rockimals-blog-preview/drafts/asteroid-speed-for-kids/en.html). The running local server is needed; language menus link all eight drafts.

At preparation sign-off, no commit, push or deploy had occurred. The owner subsequently authorized committing this preparation and maintenance, then pushing to origin/main, with all new sources still draft and no deployment. Use `[skip netlify]` in both commit messages; verify Git and the unchanged production deploy after the push and report the actual result in this chat. Recheck branch/tree, current stores and source/visual hashes, weekly quota, tests and the final production routes at publication time. Do not promise a live article from a local preview or pre-approve later gates.
