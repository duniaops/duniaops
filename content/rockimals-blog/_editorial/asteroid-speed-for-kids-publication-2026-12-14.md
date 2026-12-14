# Topic 19 — scheduled publication decision,14 December 2026

The planned Monday automation started at 10:01:27 Europe/London (UTC on this date). The canonical plan identifies topic 19 as the dated continuation after the first thirteen topics. The owner authorized the weekly conditional publication and explicitly kept this package draft until this window. This is that scheduled release, not an early release or a backfill.

Publication source timestamp: **2026-12-14T10:26:26.014Z**, common across all eight EN/TR/JA/KO/zh-Hans/FR/DE/ES sources. Actual production go-live is verified after Git push and reported separately in this chat.

## Completed gates

- Initial main/staging/worktree were clean. Verified origin fetch and live ref check found main equal to origin/main at `ca26045b3f83c20e0e190c358ed75c3232d99b23`.
- Source and live sitemap held 13 topics / 104 articles; none was published in this Europe/London week. All eight candidate URLs returned 404 and were absent from sitemap. The 11 December access maintenance changed existing guidance, not original publication dates or this week's new-topic slot.
- The completed brief, 7/11 December reviews, product reference and asset record were read. All eight prepared source hashes and the accepted 1200×630 cover hash matched. Existing iOS 1.5.9 maintenance was committed/deployed at 1025445; earlier “local delivery pending” notes are historical preparation records. No critical editorial or translation issue remains identified. Independent native-speaker or physical-device acceptance is not claimed.
- Fresh public Apple lookup still reports iOS 1.5.9, released 8 December; current Google Play text matches the reviewed access model. Installed Android version is not inferred. NASA asteroid facts, CNEOS column meanings and JPL CAD definitions were re-opened. Invented unit conversions remain clearly distinct from actual asteroid measurements, animation and encounter-frame values.
- `npm run check:rockimals-blog` passed before release: 112 sources / 13 publishable topics. Eight noindex private previews were regenerated and opened in touch-enabled Chromium Pixel7 emulation. All eight titles/languages, loaded images, exact three localized labels, table fit/arithmetic and page widths passed at 320/390/430 CSS px (24 cases). Eight menus passed keyboard opening and touch language navigation. 62 unique link targets returned HTTP200; local heading anchors resolved. This is emulation, not a new physical-device test.
- Only draft/published/updated changed in the eight sources. All other bytes—including title, prose, sources, CTA, alt, labels, related-topic choices and reviewedAppVersion 1.5.9—are preserved. No new article, translation, illustration, shared UI or unrelated product was authored.
- Full `npm test` on Node 24.24.0 passed: **67 tests, 0 failures; 499 public files**. Current production output selects **14 topics / 112 articles**, exactly one new eight-locale topic this week. New pages contain no 2099/noindex and passed all eight self-canonical, eight hreflang plus x-default, two same-locale related posts, index and sitemap checks. Log: `/tmp/topic 19-publication-20261214-tests.log`.

Private local evidence: `.rockimals-blog-preview/topic 19-publication-2026-12-14/`. Existing 4/8/13-week measurement definitions remain in specs 033/034 and the canonical plan; no new performance result or unknown attribution value is invented by this release.

## Production handoff

Commit only these eight sources and this publication record, inspect diff, run hooks and push normally to verified origin/main. Follow the push-triggered production deploy instead of starting a duplicate. This pre-push record does not claim a future deployment or live verification has already succeeded. Confirm commit/deploy id and actual go-live, eight live pages, language navigation, canonical/hreflang/index/sitemap, accepted cover/labels and the 14-topic/112-article inventory before reporting success in this chat. On failure, report the partial state without blindly publishing again.

| Locale | Target URL |
| --- | --- |
| en | https://rockimals.duniaops.com/blog/how-fast-do-asteroids-travel |
| tr | https://rockimals.duniaops.com/tr/blog/asteroitler-ne-kadar-hizli-gider |
| ja | https://rockimals.duniaops.com/ja/blog/shouwakusei-hayasa-tani |
| ko | https://rockimals.duniaops.com/ko/blog/sohaengseong-sokdo-danwi |
| zh-Hans | https://rockimals.duniaops.com/zh-Hans/blog/xiao-xing-xing-su-du-dan-wei |
| fr | https://rockimals.duniaops.com/fr/blog/vitesse-asteroides-enfants |
| de | https://rockimals.duniaops.com/de/blog/wie-schnell-sind-asteroiden |
| es | https://rockimals.duniaops.com/es/blog/a-que-velocidad-viajan-asteroides |
