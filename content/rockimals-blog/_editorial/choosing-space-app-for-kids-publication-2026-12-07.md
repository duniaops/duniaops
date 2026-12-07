# Topic 34 — scheduled publication decision, 7 December 2026

The Monday automation started at 10:04:30 Europe/London. The weekly runbook authorizes publishing one ready topic after its gates pass; the owner also said to continue during this run. The 4 December preparation-only push retained all drafts and skipped deployment. This is the later scheduled release, not a backfill or a second publication in the same week.

Publication timestamp: **2026-12-07T10:09:52.355Z**, Europe/London (UTC on this date). The actual production go-live and deploy verification follow the Git push and must be reported separately.

## Readiness evidence

- Initial main, staging and working tree were clean. After verified-origin fetch, main and origin/main were equal at `6e3bece6b8f9f2c6c1d9239fea74b14b53fd8f68`. Preparation commits are `9d5e725` (localized labels and centered blog download bar) and `875f648` (eight drafts, cover and review).
- Topic 34 is the oldest open item in the single source queue. Before release the source manifest and live sitemap had 12 topics / 96 blog articles, with no new blog topic this London week. The sitemap's 7 December lastmods were the separate daily Today pages, not new blog posts. Candidate URLs were absent.
- The [brief](choosing-space-app-for-kids-brief.md), [review and owner visual approval](choosing-space-app-for-kids-review-2026-12-04.md) and [artwork/source manifest](choosing-space-app-for-kids-assets.json) were read. All eight prepared article hashes matched before publication fields changed. The approved 1200 × 630 cover and playful localized overlay labels were retained. No new prose, translations, illustration, common UI, corporate blog or account setting changed.
- Fresh App Store lookup still returned iOS 1.5.8, released 12 November. Eight text languages, six narration languages and the KO/zh-Hans English listening option remain supported by the public description. Google Play and all seven primary source URLs returned HTTP 200. The privacy policy still carried 3 November 2026 and diagnostic processing. No installed Android version or independent audit is inferred.
- `npm run check:rockimals-blog` passed before publication: 104 sources / 12 publishable topics. Eight private noindex previews were rebuilt and opened in touch-enabled Chromium at 390 CSS pixels. Titles/languages, loaded cover and alt, three localized labels, seven table rows, two same-locale related links, both store targets and all eight keyboard language menus passed. Existing 320/390/430 author review is in the preparation record. No independent native-speaker or physical-device acceptance is claimed.
- Only draft/published/updated changed in the eight sources; all share the timestamp above. Full `npm test` passed: **65 tests, 0 failures; 13 topics / 104 articles; 485 public files**, with no broken internal links. Log: `/tmp/topic34-release-npm-test.log`.
- Separate production-output checks passed for all eight: self-canonical, eight hreflang plus x-default, index and sitemap inclusion, two same-locale related articles, localized image labels and approved cover. No 2099 date or noindex remains in the published pages. Exactly one new eight-locale topic is selected this week.

## Production targets and verification handoff

Git CD and live HTTP checks follow this atomic publication commit. This record does not claim their future success in advance. Follow the push-triggered deploy without creating a duplicate. Report the actual publication commit, production deploy id/time and all live verification results in this chat; on failure report the partial state rather than blindly republishing.

| Locale | Production URL |
| --- | --- |
| en | https://rockimals.duniaops.com/blog/choosing-space-app-for-kids |
| tr | https://rockimals.duniaops.com/tr/blog/cocuklar-icin-uzay-uygulamasi-secme |
| ja | https://rockimals.duniaops.com/ja/blog/kodomo-uchu-app-erabikata |
| ko | https://rockimals.duniaops.com/ko/blog/ai-ujoo-aep-goreugi |
| zh-Hans | https://rockimals.duniaops.com/zh-Hans/blog/ru-he-xuan-ze-er-tong-tai-kong-ying-yong |
| fr | https://rockimals.duniaops.com/fr/blog/choisir-application-espace-enfant |
| de | https://rockimals.duniaops.com/de/blog/weltraum-app-fuer-kinder-auswaehlen |
| es | https://rockimals.duniaops.com/es/blog/elegir-app-espacio-para-ninos |

## Measurement handoff

Retain [033 conversion measurement](../../../specs/033-rockimals-blog-conversion-measurement.md) and [034 weekly readiness](../../../specs/034-rockimals-blog-weekly-publishing-readiness.md) for the programme's 4/8/13-week reviews. This completes the original queue's thirteenth topic; do not invent a programme performance result from publication counts. Topic-age 4/8/13-week dates are 4 January, 1 February and 8 March 2027. Selection-intent queries, guide visits and store CTA activity are the intended observations where available. No Search Console or store-attribution metrics were accessed in this run; unknown is not zero. Keep the existing weekly cadence; no extra automation is created.
