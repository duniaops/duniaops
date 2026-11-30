# Topic 49 — editorial and preparation review

**27 November 2026, Europe/London — PASS for draft preparation.** Eight localized drafts, the original cover, source/term provenance and private-preview checks are complete. All articles remain drafts. This record does not authorize a commit, push, early publication or deploy during preparation. The 30 November conditional run still needs the runbook's operational checks.

## Editorial review

The authoring agent reviewed the complete EN/TR/JA/KO/zh-Hans/FR/DE/ES texts, metadata, alt text, CTA and links against [the shared brief](classroom-asteroid-discovery-brief.md). This is AI-assisted editorial review, not independent native-speaker approval or classroom testing.

- Every version separates preparation from the five 0–3, 3–7, 7–12, 12–17 and 17–20 minute stages (3 + 4 + 5 + 5 + 3 = 20). It proposes a timetable; no measured classroom duration is claimed.
- Each version includes the same 2/4/6 cm paper-circle model, adult-operated shared-device path, complete no-device path, rotating roles, an explanation and a width-versus-distance exit question. Pointing, drawing and speech are options; no pupil names, photos, accounts, scores or purchase are needed.
- Final wording explicitly orders the circles by pointing, numbering or arrows on the page, with no cutting or moving required. The explanation prompt selects a circle first rather than physically placing it. This clarification was applied in all eight locales.
- Model diameters are teacher-created examples, not live asteroid dimensions or distance scales. Optional app comparisons use displayed estimated diameters and matching units; overlapping ranges, unavailable data or mismatched units return the group to paper. Character art is not treated as measurement. There is no impact experiment, live visitor promise, story spoiler, institutional licensing or curriculum endorsement claim.
- Proper local Radar terms match the eight released 1.5.8 source strings. French nonbreaking punctuation was applied. Japanese, Korean and Chinese retain their own prose and screen terms; Latin-alphabet texts address the teacher consistently. No English fallback article is substituted.
- Local size and offline guide routes were read from the corresponding published source files, not guessed translations. Two related articles resolve in each locale. NASA/JPL support the limited factual statements; the activity sequence is original. Public store descriptions support the optional Radar comparison. Apple lookup returned iOS 1.5.8 released 12 November 2026; no installed Android version is inferred.

## Visual and browser review

- The 1200 × 630 textless JPEG was visually inspected. It is a diagram of paper materials with proportional circle diameters, a pencil and a clock. All eight alt texts describe that diagram. It does not imitate an app screen or invent a character.
- The separate template Radar panels use existing localized **iOS 1.5.0** captures. Each body explicitly labels that example version and notes that the installed UI may differ. Their hashes and the eight term sources are in [the manifest](classroom-asteroid-discovery-assets.json). The general product source review is iOS 1.5.8; these are different kinds of evidence.
- All eight private previews were opened. Each reports its own locale, one H1, a loaded 1200 px cover and `noindex,nofollow`. Localized titles and covers were visually checked; TR/KO reading views were inspected. The draft footer's 2099 date is a safe placeholder, not a real publication schedule.
- **24 phone layouts:** each locale at verified 320, 390 and 430 CSS px, height 844. Every page's document scroll width equals its viewport width. Eight menus opened at 320 px, stayed within the viewport and offered all eight draft languages. TR → JA was activated at 320 × 568 and reached the JA draft.
- Eight contents links reached the correct 7–12 minute heading at its 24 px scroll margin (within 1 px); two related articles and the loaded localized Radar image were reachable at each page bottom. Keyboard operation was exercised; raw touch and physical-device acceptance are not claimed. Temporary device metrics and reduced-motion overrides were cleared after checking.
- The final wording passed another 24-case width check in `final-layout-checks.json`; top layouts are unchanged. Reading screenshots retain the preceding wording iteration. Local evidence: `.rockimals-blog-preview/classroom-review-2026-11-27/` contains `layout-checks.json`, `final-layout-checks.json`, `navigation-checks.json`, `route-checks.json` and per-locale 390 px top/reading/footer images.

## Validation and publication boundary

- `npm run check:rockimals-blog`: PASS, 96 sources / 11 publishable topics.
- `npm run preview:rockimals-blog-drafts`: PASS, eight private draft pages. Their **69 distinct local link/asset targets returned HTTP 200**.
- `npm test`: **PASS, exit 0; 62 tests passed, 0 failed**. Full build retained 11 published topics / 88 article pages and validated 462 public files. Log: `/tmp/rockimals-classroom-2026-11-27-final-npm-test.log`.
- Separate output check confirms this topic is absent from the real public article routes, indexes and sitemap. A publication simulation changed only in-memory copies and wrote only ignored preview output: 12 topics / 96 articles, complete canonical/hreflang/related links in all eight new pages. No real publication fields were opened.
- All eight `draft` fields remain true, and both timestamps remain `2099-01-01T10:00:00Z`. Source and cover hashes below establish the reviewed preparation state.
- This work was prepared on `main` from `487864582be4d91bb84ee6d68c5da6d671b652a7`. No tracked existing file was edited, and no commit, push or deploy was performed. **The new preparation files must be committed and synchronized to a clean main/upstream before the scheduled publisher can pass its clean-tree gate.** This preparation request alone is not treated as an instruction to perform that Git publication now.
- Once that Git prerequisite is met, no critical editorial issue is open. On 30 November recheck same-week publication limits, product/store evidence, previews and tests under the runbook. Independent human/native-speaker, physical-device and classroom review remain unclaimed; they are not silently represented as completed or added as new approval requirements.

## Reviewed draft hashes

| Locale | SHA-256 |
| --- | --- |
| en | `ddda432d68844f8e8633ef0604e05637a3c75eae4117ced6a4045f588175a93c` |
| tr | `5642e2dbde4ba6884b7de0fc08690ec7134aef97dee31281926c43d7fbddaebe` |
| ja | `5287bdfc3ed46cd51a79587802cd88c5eb26f223174e01bdd035928200dc71d4` |
| ko | `e57be7324fd2aa12a0656384f8582abfe6606e5f150d93328cde73b770874aa6` |
| zh-Hans | `9fd9fa1ddfc8e307136bac5e1b74261bb75732f0e252779ade1f49f38255f776` |
| fr | `2ae6703801a0dbf2b1f59836a32a16b5b767f8a6914ceb288be1c151e635f46f` |
| de | `adbbd875b0bff434f4f6e90d235cfe1113fcdefb3b00a67175cd38f693edd85d` |
| es | `ef491227f7133e69472e6142e3dc3a1cd71cd72a1ceddd07eeab2ae7fab14658` |

## Owner instruction — 30 November 2026

The owner explicitly requested committing and pushing this preparation to origin/main, then completing the runbook checks, publishing all eight languages today and verifying the production links. This later instruction supersedes the preparation-only Git/publication restriction above. The reviewed prose, artwork and draft hashes remain unchanged at this preparation checkpoint; publication fields will be opened only in the separate release step after synchronization.

## Production-screen correction — 30 November 2026

The private preview injects a separate Radar panel, while the production article renderer does not. Each article now directly embeds its corresponding existing localized Radar capture before the source list, with a meaningful localized alt identifying iOS 1.5.0 and excluding a live-sky claim. The surrounding version note is retained. This correction makes the promised illustration available in production without changing shared templates. Private previews also retain their optional generic Radar panel. The reviewed hash table above now identifies this final preparation revision; the 27 November screenshot evidence predates the added inline capture. Fresh previews, generated production pages and tests are checked before release. No other prose or cover artwork changed.
