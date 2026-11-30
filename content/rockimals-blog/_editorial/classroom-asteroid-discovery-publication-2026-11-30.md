# Topic 49 — publication decision, 30 November 2026

The owner explicitly requested committing/pushing the prepared topic, completing checks and publishing all eight languages today. This authorizes the manual release after the scheduled morning check stopped at the uncommitted-preparation gate. The publication timestamp is **2026-11-30T18:26:31Z**, Europe/London (UTC on this date).

## Preparation checkpoint and release gates

- Preparation committed as `a672bb51193346188492e4817f08af3a9b869a22` and pushed to origin/main. The preparation commit includes `[skip netlify]`; it retained all drafts and did not start an unnecessary production deploy. Clean local main and fetched origin/main were equal before publication fields were opened. Previous base: `51a8316cfe3938ba7ebfabeed19e78f53795b3f9`.
- Candidate 49 is the oldest open topic in the source queue. The live sitemap and manifest had 11 topic packages / 88 article pages. The live datePublished values for all 11 English articles matched their sources; no Rockimals topic was published in the London week beginning 30 November. This candidate was absent from the live sitemap before release.
- The [review](classroom-asteroid-discovery-review-2026-11-27.md), [brief](classroom-asteroid-discovery-brief.md) and [manifest](classroom-asteroid-discovery-assets.json) define the original timed activity and honest review scope. The 8 language texts, cover, 8 released term sources and 8 screenshot hashes were checked. No new native-speaker, physical-device or classroom acceptance is claimed.
- Current public App Store/Google Play and NASA/JPL sources were reopened. Apple's lookup returned iOS 1.5.8, released 12 November; no installed Android version is inferred. The article uses a complete paper route and optional Radar size/unit comparison, with no live visitor, story-unlocking, purchase or curriculum-approval promise.
- A production-render gap was corrected in preparation: each source now directly embeds its own localized iOS 1.5.0 Radar capture, with localized alt and an explicit version/live-sky limitation. Production gets exactly one screenshot; the optional extra contextual panel belongs to private previews. No shared renderer, CSS or another topic changed.
- Private previews rebuilt/opened in eight languages; fresh 24 cases at 320/390/430 CSS px passed with no overflow and loaded inline captures. TR inline image visually inspected. All 69 distinct local link/asset targets returned HTTP 200. Prior AI-assisted editorial and keyboard-navigation evidence remains in the review; temporary emulation was cleared.
- Preparation `npm test` passed before the checkpoint. After only draft/published/updated fields changed in the eight sources, `npm test` passed again: **exit 0; 62 tests passed, 0 failed; 12 topics / 96 article pages; 470 public files validated**. Publication log: `/tmp/classroom-20261130-publication-test.log`.
- Separate generated-output assertions checked one new eight-locale package this week, the common timestamp, each self-canonical, eight hreflang plus x-default, two same-locale related articles, index cards, sitemap entries and exactly one localized inline Radar image per production page. No 2099 placeholders or noindex remain in these production pages.

## Production targets and final verification

Git CD and live HTTP verification follow this commit. This record does not claim those future results in advance. The final response must identify the publication commit, actual production deploy and live results, or report any partial outcome. Do not create a duplicate deploy when the normal push starts Git CD.

| Locale | Production URL |
| --- | --- |
| de | https://rockimals.duniaops.com/de/blog/20-minuten-asteroiden-unterricht |
| en | https://rockimals.duniaops.com/blog/20-minute-asteroid-classroom-activity |
| es | https://rockimals.duniaops.com/es/blog/actividad-asteroides-aula-20-minutos |
| fr | https://rockimals.duniaops.com/fr/blog/activite-asteroides-classe-20-minutes |
| ja | https://rockimals.duniaops.com/ja/blog/kyoshitsu-20pun-shouwakusei-katsudou |
| ko | https://rockimals.duniaops.com/ko/blog/gyosil-20bun-sohaengseong-hwaldong |
| tr | https://rockimals.duniaops.com/tr/blog/sinifta-20-dakikalik-asteroit-kesfi |
| zh-Hans | https://rockimals.duniaops.com/zh-Hans/blog/ketang-20-fenzhong-xiaoxingxing-huodong |

## Measurement handoff

Use [033 conversion measurement](../../../specs/033-rockimals-blog-conversion-measurement.md) and [034 weekly readiness](../../../specs/034-rockimals-blog-weekly-publishing-readiness.md) for the programme's 4/8/13-week checks. Topic-age 4/8/13-week dates from this publication are 2026-12-28, 2027-01-25, 2027-03-01. Teacher-intent searches, related-guide visits and store CTA clicks are the intended observations where available. No Search Console/store-attribution results were accessed here; unknown metrics stay unknown rather than zero. No extra automation is created; retain the existing weekly cadence.
