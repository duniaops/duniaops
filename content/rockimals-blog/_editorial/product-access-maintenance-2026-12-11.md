# Product access maintenance — 11 December 2026

**Later owner authorization,11 December:** Commit, push and deployment of this maintenance are now authorized. [The release decision](product-access-maintenance-release-2026-12-11.md) supersedes the preparation-only delivery status below. Topic19 remains draft; actual deployment verification is reported after push.

**Result: local editorial/product blocker resolved; Git delivery and deployment pending.** After the Friday read-only check identified a new product release, the owner asked to complete the missing work in this chat. That later request authorizes this manual preparation; it does not change future Friday runs into writing runs or authorize committing, pushing or deployment now.

## Scope and authoritative evidence

Six existing topics × eight locales = **48 maintained published-source files**: getting started, free vs Plus, parent controls, unlocking stories, Earth Shield and offline use. Topic 19 adds **eight maintained draft sources**, not a new publication. The eight-language landing catalog, its generated English fallback and the eight-language support page were also corrected because linked public help repeated the same obsolete entitlements.

The [current bounded product reference](product-reference-2026-12-11.json) records public iOS **1.5.9**, released **8 December 2026 at 22:03:27Z**, as confirmed by a fresh Apple lookup and [App Store page](https://apps.apple.com/gb/app/rockimals-kids-space-stories/id6792505608?l=en-GB). A fresh HTTP200 read of [Google Play](https://play.google.com/store/apps/details?id=com.duniaops.rockimals&hl=en_GB&gl=GB) describes the same access model. Its installed Android version is not independently established; no iOS version/build is assigned to Android.

- Up to **three free story chapters**; opened/previously earned chapters can be reread. No claim that earlier earned rights disappear. Removed the old ten-chapter allowance and daily-three-new-free-chapters wording.
- Free games run for **three days from the first game**, not a renewing daily three-minute allowance. No automatic paid conversion. Appropriate paid access is needed afterwards.
- One selected free narrated chapter from the free chapters, per installation across narration languages. No extra free chapter per language or independent ten-chapter audio/read allowance. EN/TR/DE/FR/ES/JA narration; KO/zh-Hans English listening option.
- Monthly/yearly Plus covers the original forty chapters, available narration, launch games/discovery missions and journal extras while active. It is not a promise of every future separately sold pack.
- Full Access is a one-time purchase covering current/future Rockimals content and separately sold packs as released, without subscription renewal. Actual store terms apply; no regional price or introductory-offer guarantee is fixed in the articles.
- All plans retain chapter progression: finish the current chapter and meet the same animal on Radar on a later eligible day. Neither a daily new story nor a particular visitor is guaranteed.
- Eligible first chapters may be watched as animations or read by turning pages. Saved pictures/audio do not establish offline movie playback. No all-chapters-animation, offline-video or story-ending claim was added.

The App Store description and committed application localization at **2a736d9** were compared. Full Access names follow the app: Full Access / Tam Erişim / フルアクセス / 전체 이용권 / 完整使用权 / Accès intégral / Vollzugang / Acceso completo. Divergent German/Chinese store wording was normalized to those app terms. The application checkout, its dirty files, native tests/capture state, services and account settings were untouched. Public sources establish availability; development source is not treated as a live release proof.

## Editorial and history boundaries

Original `published`, `draft`, slug, cover path and accepted art were preserved in all 56 sources. Existing articles use common maintenance `updated: 2026-12-11T10:15:10Z` and `reviewedAppVersion: 1.5.9`. Topic 19 retains **draft:true** and both **2099-01-01T10:00:00Z** placeholders. Its cover, labels, scientific explanation and fictional numerical examples were retained; only its product-version note and review metadata changed.

Previous product snapshots and screen-flow checks remain historical. No new native screenshot, physical-device, independent native-speaker, classroom or independent privacy audit was performed. Existing store/Radar/reader/meet screenshots were retained; their source record identifies iOS 1.5.0. They do not display the superseded ten-chapter or daily-three-minute offer. Their presence does not assert a newly captured 1.5.9 interface. Author-reviewed localized wording and relevant phone views have no identified critical factual/translation issue.

The parent-controls privacy text now also acknowledges diagnostics linked to the user in the current App Store developer disclosure; it does not present Apple’s label as an independent audit. Earlier expressly dated iOS 1.5.0 technical history is not recast as a new device test. The landing headline no longer promises a new story every day.

## Completed verification

- **Node 24.24.0**, repository `npm test`: **67 tests, 0 failures; 491 public files**, full build/route/sitemap/internal links pass. Final log: `/tmp/rockimals-159-maintenance-final-test2.log`.
- The first build correctly rejected stale `products/rockimals.html`. Running the repository’s `node scripts/build-rockimals-landing.mjs --write-source` regenerated it from the locale source; the subsequent complete tests passed. No check was weakened or bypassed.
- Source parser: **112 sources; 13 publishable topics / 104 articles**. Eight candidate drafts excluded. The private draft generator produced all eight noindex previews.
- Playwright CLI, independent ephemeral Chromium Pixel7 touch profiles: **72 pages × 320/390/430 CSS px = 216 unique phone-emulation checks**. All 56 blog pages plus eight landing and eight support pages passed language, visible localized access copy and horizontal-overflow checks. Relevant article images loaded. Three labels, both unit conversions, noindex and keyboard/touch language switching passed in the eight new drafts. After final wording polish, 72 affected cases were rerun and replaced their earlier results. These are emulated phones, not physical devices.
- **189 unique link targets HTTP200** and all inspected local heading anchors present. Eight initial local extensionless privacy paths returned404 because the preview helper did not yet emulate Netlify’s `.html` routing; the helper was corrected and those same paths retested. Repository production-route tests already passed. Initial link evidence is retained alongside the final result; no product URL was removed to hide a failure.
- Existing isolated future build was rerun with in-memory-only topic 19 publication fields at **14 December 10:00Z**: **14 topics / 112 articles**. Eight self-canonicals, eight hreflang plus x-default, two same-locale related posts, indexes and sitemap passed, without 2099/noindex in simulated production. Actual Markdown stays draft.
- `git diff --check`, all 56 preserved-state comparisons, eight refreshed source hashes and unchanged cover SHA256 passed. Shared UI scripts/styles, tests, corporate articles and application repository were not edited.

Private working evidence is ignored in `.rockimals-blog-preview/product-access-maintenance-2026-12-11/`: final browser matrix, 72 screenshots, link results (including initial routing diagnostic), logs and source/state comparisons. The separate future simulation remains under the earlier asteroid-speed review evidence folder. None of this means the new maintenance is already live.

## Delivery and Monday gate

The Friday product-review blocker is resolved **locally**. These changed sources and records still need authorized commit/push to verified origin/main; a dirty local checkout is not ready for the Monday automation’s clean-tree gate. No commit/push/deploy occurred during this work. The owner’s existing no-deploy instruction remains in force now. Do not call the live website updated from local previews.

Keep topic 19 draft until the **14 December 2026 Monday 10:00 Europe/London conditional run**. Recheck current stores/versions, clean synchronized main, weekly quota, hashes, previews, tests and final live routes then. The unchanged automation may publish only after those gates pass; do not silently skip this candidate or create a second queue/automation.
