# Organic Growth Week 08 — First Proof and Handover Checklist

**Status:** Production, manual delivery and carried coverage closed. CACHE28 28/28 completed 18 December. Stored W08 Google observations retain their 11 December dates. Current follow-up calendar in 020.
**Type:** Proof Page / Linkable Resource
**Priority:** P1
**Scheduled:** 26 October–1 November 2026
**Primary publications:** First approved case study or clearly labelled first-party engineering proof, and an ungated `Software Project Handover Checklist`.
**Depends on:** Week 02 proof inventory, relevant live service pages and evidence/permission

## Outcome

Complete core production with credible proof and a useful resource that supports rescue and application-support buyers.

## Weekly Deliverables

- [x] Select one case with sufficient evidence and documented publication permission. P01 selected; Ibrahim approved the anonymised account for publication on 29 October. No individual role title is claimed or disclosed.
- [x] Write context, constraints, problem, actions, decisions, business outcome and verified evidence as an anonymised local review draft; no metrics or client/partner identifiers included.
- [x] Write and implement the handover checklist as an ungated local web-resource review draft; no email capture or download gate.
- [x] Add draft links from Project Rescue and Application Support services and the two relevant buyer articles.
- [x] Add commercial next steps without turning the checklist into an email gate.
- [x] Prepare voluntary, non-incentivised review-request language for Week 12 (draft below; not sent).

## Working Schedule

### Monday — evidence and resource briefs

- Create the proof evidence/permission matrix and choose client case versus explicitly labelled first-party proof.
- Freeze checklist audience, sections, destination URL and CTA.

### Tuesday — write

- Gather approved facts and write the full proof narrative.
- Write the complete checklist with ownership, access, repositories, infrastructure, data, security, observability, runbooks and vendor handover.

### Wednesday — implement and link

- Build both assets, metadata, visuals and reciprocal service/article links.
- Remove confidential detail and separate verified metrics from estimates.

### Thursday — approve and publish

- Obtain final factual/client approval where applicable.
- Run site validation and publish only the approved version.

### Friday — close

- Verify both live assets, metadata, CTA, links and mobile/desktop behaviour.
- Record Search Console states and 7/14/28-day observation dates.
- Update Completion Record, Day-60 checklist and master tracker.

## Acceptance Criteria

- [x] Proof type and ownership are explicit: selected prior partner-led engineering experience, not a direct DuniaOps client case, endorsement or testimonial; no individual role title is claimed.
- [x] Ibrahim approved publication of the anonymised account on 29 October. No client/partner name, logo, quote, identifying detail or sensitive metric is included.
- [x] Proof draft explains the business problem, staged decisions, production handover and evidenced qualitative outcome.
- [x] Checklist draft is specific, useful, ungated and connected to rescue/support services.
- [x] `npm test` and `git diff --check` pass; the site build validates 324 public files, routes, JSON-LD, navigation and internal links.
- [x] Responsive visual smoke review: desktop evidence 2 November; 390×844 and 320×740 mobile checks passed 4 November, with scope and diagram-label caveat recorded below. This is a bounded layout check, not accessibility certification.
- [x] Keyboard/assistive-technology review: keyboard focus and skip-link behaviour passed on 2 November; Ibrahim explicitly confirmed actual VoiceOver completion and requested closure on 10 November. DONE from the owner’s confirmation, not static tests or an independently observed agent run. Browser/screen-reader versions and item-by-item results were not supplied; see the dated closure below.
- [x] Live production evidence recorded: Netlify deploy `6ae35aaf6ef383d164041aec`, ready/published 29 October 2026 14:39:59 UTC (14:39:59 GMT); both canonical URLs return HTTP 200 and are present in the HTTP 200 sitemap.
- [x] Search Console URL states captured 9 Nov: both pages indexed, with invalid Breadcrumbs in the morning snapshot; the correction is now live, while Google report reprocessing remains NOT VERIFIED.
- [ ] Conversion delivery remains NOT VERIFIED; no enquiry is inferred from indexing or a form test.

## Completion Record

Record proof/checklist paths and URLs, permission-evidence location, validation, commit/deploy, live/index state, cohort dates, review-request draft and blockers.

### Tuesday implementation and release-gate record — 27 October 2026

- **W08-A source / route:** `work/fragmented-application-estate-modernisation.html` → `/work/fragmented-application-estate-modernisation`. Owner and factual approver: Ibrahim Uylas. Revised and approved 29 October 2026. Change annotation: `W08 proof/resource publication`. The public copy keeps the work anonymised and does not state an individual role title.
- **Proof treatment:** anonymised account of a prior partner-led engagement; it is not represented as a DuniaOps client case, endorsement or testimonial. The draft describes the fragmented estate, staged portal/module modernisation, service separation, production completion/handover and qualitative acceptance/performance evidence. No numerical result is claimed.
- **W08-B source / route:** `resources/software-project-handover-checklist.html` → `/resources/software-project-handover-checklist`. Ungated, printable checklist; no email capture. Owner/content approver: Ibrahim Uylas. Approved for publication 29 October 2026. Change annotation: `W08 proof/resource publication`.
- **Internal links:** Project Rescue service → proof and checklist; Application Support service → checklist; Project Rescue and support-takeover buyer articles → checklist. Both pages link to relevant commercial next steps. Repository-native internal-link validation passed in `npm test`.
- **Sources:** [NCSC cloud platform security guidance](https://www.ncsc.gov.uk/collection/cloud/using-cloud-services-securely/using-a-cloud-platform-securely); [ICO contracts and data-sharing guidance](https://ico.org.uk/for-organisations/advice-and-services/audits/data-protection-audit-framework/toolkits/accountability/contracts-and-data-sharing/). They support general security/data-processing prompts only; the checklist is not legal advice.
- **Release/verification state:** Ibrahim approved the anonymised copy and checklist on 29 October. No individual role title is stated. Netlify production deploy `6ae35aaf6ef383d164041aec` is ready and published at 14:39:59 UTC / 14:39:59 GMT. Both live URLs returned HTTP 200, matched their canonical URLs, had no `noindex`, and appeared in the HTTP 200 sitemap. Automated repository validation passed. The revised pages passed desktop visual and keyboard skip-link checks on 2 November; mobile and VoiceOver/screen-reader runtime remain NOT VERIFIED, owned by Ibrahim for 4 November. Search Console URL state and conversion remain NOT VERIFIED. For each asset, 7/14/28-day observations are due 5 November / 12 November / 26 November.
- **Voluntary review-request draft (not sent):** “If you found the work useful and feel comfortable sharing an honest review, you can leave one here. There is no incentive, and feedback—positive or critical—will not affect our work together.”
- **Owner/date for remaining verification:** Ibrahim Uylas, 4 November for mobile and VoiceOver/screen-reader checks; 5, 12 and 26 November for each asset's 7/14/28-day evidence. Search Console and conversion observations remain pending; update this Completion Record and Spec 019 after each check.

### Visual revision record — 29 October 2026

- **W08-A image:** added `assets/work/fragmented-application-estate-modernisation-1200x630.jpg` as the unique Open Graph/Twitter card. Kept the existing labelled inline SVG diagram in the page body. The live page and image both return HTTP 200; canonical and social image metadata were verified.
- **W08-B image:** added `assets/resources/software-project-handover-checklist-1200x630.jpg` as an accessible on-page preview and unique Open Graph/Twitter card. The live page and image both return HTTP 200; canonical and social image metadata were verified.
- **Owner/approver:** Ibrahim Uylas / Ibrahim Uylas. **Change annotation:** `W08 visual refresh`; commit `5a0b0b9`; production deploy `6ae35d1d91090e885022637f`, published 29 October 2026 14:50:21 GMT.
- The 7/14/28-day observation dates remain 5 November / 12 November / 26 November, measured from first production availability. Search Console indexing and conversion remain NOT VERIFIED. The 2 November keyboard check passed; mobile rendering and VoiceOver/screen-reader runtime remain due 4 November.

### Friday close and carry-over review — 30 October 2026

- **Primary publications:** W08-A proof page and W08-B handover checklist are both DONE. Approved anonymised copy and ungated resource are live; both live URLs, their canonical/social metadata, image URLs and sitemap entries were checked in the 29 October release records and remain available. Weekly two-primary-asset cap respected; no companion article or extra asset is planned.
- **Weekly deliverables:** all six are DONE: evidence/permission and anonymisation; proof narrative; checklist; service/article links; commercial next steps; voluntary review-request draft (not sent).
- **Acceptance criteria:** proof type/ownership, copy approval, narrative evidence boundaries, checklist usefulness, `npm test`, deployment/HTTP/canonical/sitemap and change annotation are DONE. Desktop/390 px checks predate the 29 October visual revision, so current responsive image rendering and manual keyboard/assistive-technology interaction are NOT VERIFIED; Ibrahim owns both checks. Search Console URL state and attributed conversion are NOT VERIFIED and are scheduled, not yet due.
- **Measurement schedule:** first-production date 29 October 2026 14:39:59 GMT. W08-A and W08-B 7-day checks: 5 November; 14-day: 12 November; 28-day: 26 November. Ibrahim owns the Search Console page-level read and matching weekly Completion Record/master-tracker update on each date. Do not claim indexed status or an enquiry before evidence exists.
- **Completion/carry-over decision:** no W08 content, approval, publication or deployment task remains. Two manual presentation/accessibility checks are explicitly owned by Ibrahim for 30 October; the three dated Search Console checks are future observations. Master tracker and asset register reconciled 30 October. Change annotation: `W08 Friday close and carry-over review`.

### Monday evidence and resource brief — 26 October 2026

**Owner / default factual approver:** Ibrahim Uylas. No client, intermediary, contact or publisher has been approached. This is a local planning record only; production publication and deployment still require explicit approval at the release gate.

#### W08-A proof evidence and permission matrix

| Candidate | Evidence already documented | Safe public treatment | Excluded unless separately evidenced and approved | Gate / decision |
|---|---|---|---|---|
| P01 — fragmented enterprise application estate | Multiple portals were consolidated behind one user entry point using staged micro-frontend adoption; selected modules were modernised while necessary legacy applications remained; backend capabilities were progressively separated. The production solution was completed and handed over; customer acceptance and performance measurement confirmed improvement. | Selected for the first proof. A local noindex review draft describes it only as experience from an earlier partner-led engagement, with client and delivery-partner names withheld. Proposed title: “Consolidating a fragmented application estate through staged modernisation”. Proposed route: `/work/fragmented-application-estate-modernisation`. | Client/intermediary names, logos, quotations, exact metric values, dates, scale, industry/geography combinations or technical detail that could identify either organisation. Do not call it a DuniaOps client case, testimonial or endorsement. | Before public release, Ibrahim confirms his exact role, no contract/confidentiality restriction is breached, and the anonymised detail combination cannot identify the client or intermediary. Then approve the composed copy. |
| P02 — booking allocation workflow | A mixed legacy CRM, spreadsheets, email and phone workflow was consolidated into a purpose-built allocation system; completed, released to production and handed over; improvements accepted and demonstrated through performance measurement. | Retain as a later proof candidate; not selected for this week's first proof. | Customer/intermediary identity, KPI definitions or values, operating scale and workflow details that could identify the organisation. | No further action in W08 unless P01 fails the confidentiality check; any substitution needs a recorded decision and owner review. |

The evidence supports qualitative statements only; the existence of performance measurement does not authorise a number, percentage, benchmark or time period. The disclosure must remain “Selected experience brought to DuniaOps from earlier partner-led engagements” or equivalent. Existing About/Project Rescue blocks do not by themselves approve an expanded standalone proof page.

#### W08-B resource brief freeze

- **Audience:** business owner, product/operations lead or CTO preparing to change software development or support provider.
- **Intent:** secure control and reduce continuity, access, data and operational risk before handover; distinct from the Rescue service's stalled-project recovery and Support service's ongoing maintenance.
- **Format / route:** useful web page first at `/resources/software-project-handover-checklist`; ungated, no email capture and no downloadable version in this first release.
- **Sections:** ownership/IP questions; repositories and history; build/release; cloud accounts and DNS; data/backups; secrets/access rotation; integrations; monitoring/incidents; runbooks/support; people/knowledge; mobile-store/payment/vendor ownership; first-week takeover checks.
- **Next step:** after the checklist, route stalled/fragile projects to Project Rescue Assessment and broadly stable inherited applications to Support Takeover Review.
- **Sources:** NCSC secure-development/access guidance; ICO material only for personal-data controller/processor transitions. No legal advice or universal contract wording.
- **Owner / approver:** Ibrahim Uylas / Ibrahim Uylas. Brief frozen 26 October; at that time, content and implementation were local noindex review drafts. This historical state was superseded by the approved production release recorded above.

#### Monday carry-over reconciliation

- **W07 first GSC observation:** Search Console Web, exact page filters, 19–25 October, captured 26 October; each report last updated 2.5 hours before capture. Rescue article: 1 impression, 0 clicks, 0% CTR, average position 59; DevOps article: 5, 0, 0%, position 29.6; DevOps service: 39, 0, 0%, position 63.2. These small early counts do not establish impact. Owner Ibrahim Uylas; change annotation `c145541` / Netlify deploy `6ad600380c53a989007003c6`; revision date 19 October; source/live mappings are in the 19 October Completion Record above. Next comparisons: 2 November / 16 November. The asset-register dates have been corrected to the actual revision date.
- **W05 14-day observation:** `content/blog/bespoke-software-development-cost-uk.md` → `https://www.duniaops.com/blog/bespoke-software-development-cost-uk`; first production availability 9 October 2026 16:39 BST; exact Web window 10–23 October; captured 26 October, report last updated 2.5 hours before capture: 0 impressions, 0 clicks, 0% CTR, no average-position data. URL Inspection says `Discovered – currently not indexed`; sitemap and homepage are listed, crawl N/A. The 19 October live test said indexable; no fresh live test or indexing request was made. Owner Ibrahim Uylas; 28-day comparison due 6 November. This zero-signal observation does not justify rewriting or another indexing request.
- **W06:** the 14-day GSC cohort was captured 27 October for 14–27 October, last updated 4 hours earlier: AI service 112 impressions / 0 clicks / position 68.4; decision article 164 / 0 / 78.7; both 0% CTR. The 28-day cohort is due 10 November. Conversion remains NOT VERIFIED; no synthetic AI form submission was made.
- Master tracker and measurement ledger were reconciled on 26 October. The separate Rockimals working-tree changes are unrelated and untouched.

### Revised visual and keyboard smoke review — 2 November 2026

- **W08-A:** `work/fragmented-application-estate-modernisation.html` → `https://www.duniaops.com/work/fragmented-application-estate-modernisation`; first live 29 October 2026 14:39:59 GMT; revision `W08 visual refresh`, commit `5a0b0b9`, deploy `6ae35d1d91090e885022637f`; owner Ibrahim Uylas. Desktop review confirms the labelled architecture diagram renders legibly with its explanatory note and the primary/related-help CTAs visible in the layout. Tab focus reaches the skip-to-main-content link; the accessibility tree exposes the labelled diagram text, page headings and navigation.
- **W08-B:** `resources/software-project-handover-checklist.html` → `https://www.duniaops.com/resources/software-project-handover-checklist`; same first-live and revision/deploy metadata; owner Ibrahim Uylas. Desktop review confirms the revised checklist illustration loads and displays with its explanatory caption, followed by the printable checklist. Tab focus reaches the skip link and activating it moves to `#main-content`; the accessibility tree exposes descriptive image alt text, headings, checklist controls and print action.
- **Remaining checks:** mobile-size rendering and screen-reader runtime (VoiceOver) remain NOT VERIFIED; no mobile viewport or screen-reader session was available during this check. Ibrahim owns both checks by 4 November. Search Console URL state on 2 November says both URLs are unknown to Google; they were only four days live, their public canonical URLs are present in sitemap, and the first performance cohort remains due 5 November. No indexing request or form submission was made.

### Continuation reconciliation — 2 November 2026

- Fresh read-only Netlify deploy metadata confirms first publication `2026-10-29T14:39:59.902Z` and visual revision `2026-10-29T14:50:21.568Z`, both ready. London was GMT, so the local clock conversions above are corrected to 14:39:59 / 14:50:21 GMT. Actual dates, source paths, approvals and 5/12/26 November observation dates are unchanged.
- No new mobile or screen-reader runtime check occurred in this continuation. Ibrahim still owns both by 4 November; record viewport/device/browser, actual VoiceOver/screen-reader setup, tested interaction and outcome before closing the criteria. Desktop/keyboard evidence is the earlier 2 November observation. Conversion remains NOT VERIFIED.
- A single replacement read-only heartbeat was registered after user approval; it includes 4 November manual checks and 5/12/26 November observations. Spec 018 distinguishes the first full daily GSC ranges (30 Oct–5/12/26 Nov) from due dates and gives delayed-data retries. Reminder creation does not close these checks. Apply actual results to Specs 011/012/018/019 and the master tracker together.

### Responsive smoke and screen-reader access attempt — 4 November 2026

- **Scope/source:** production Chrome, browser viewport overrides 390×844 and 320×740. W08-A `work/fragmented-application-estate-modernisation.html` → `https://www.duniaops.com/work/fragmented-application-estate-modernisation`; W08-B `resources/software-project-handover-checklist.html` → `https://www.duniaops.com/resources/software-project-handover-checklist`. First live 29 Oct 14:39:59 GMT, `4134796` / `6ae35aaf6ef383d164041aec`; visual revision `5a0b0b9` / `6ae35d1d91090e885022637f`. Owner Ibrahim Uylas; no page/image/deployment changed.
- **PASS — bounded responsive layout:** screenshots reviewed the phone hero/CTAs, proof diagram and surrounding narrative, checklist illustration/controls and footer. Both pages have `scrollWidth == clientWidth`: 375 at a 390 px viewport and 305 at 320 px, the difference being the vertical scrollbar. No horizontal overflow was observed. Checklist preview loaded successfully (263 px rendered width at 320), labels wrap and controls remain visible. The checklist mobile menu opened with expanded state and closed again. One labelled checkbox was checked, its checked state observed, then restored to unchecked; no form was submitted. The desktop viewport was restored and its 1578×1272 dimensions verified.
- **Visual caveat:** the proof SVG fits the phone width, but fine diagram labels are small and require zoom for detail. Its descriptive image text and surrounding narrative provide the equivalent explanation. This smoke check does not claim every label is legible without zoom or certify WCAG conformance, real-device behaviour or all browser combinations.
- **NOT VERIFIED — actual VoiceOver runtime:** native Chrome app access by bundle ID and display name timed out; direct VoiceOver access also timed out. A browser-sent Command-F5 did not establish a running screen-reader session, and the later app inventory shows VoiceOver not running. Therefore no speech, rotor, focus order or screen-reader announcement test is claimed. Static accessibility trees and successful checkbox interaction do not close this criterion.
- **Manual carry-over / owner/date:** Ibrahim, 5 Nov before Day-60 disposition. Use actual macOS VoiceOver; confirm skip-link arrival at main content, heading/landmark navigation, meaningful diagram/illustration descriptions, labelled checkbox unchecked/checked announcements, menu expanded/collapsed announcement and service/contact links. Record browser/device/screen-reader version and observed outcome in Specs 011/012/018/019 and master. Apple's [VoiceOver caption-panel instructions](https://support.apple.com/en-gb/guide/voiceover/unac078/mac) describe how to inspect spoken output visually; opening that documentation is not a completed runtime test.
- **Next observations:** W08 7/14/28-day dates remain 5/12/26 Nov, with exact daily ranges/retry rules in Spec 018. Conversion remains NOT VERIFIED. No indexing request, customer contact or production form test occurred.

### Late first observation, indexed state and release dependency — 9 November 2026

- **Fresh evidence:** exact-page GSC Web (text), 30 Oct–5 Nov (seven full daily dates), last update 3h: proof 0 impressions / 0 clicks / no position; checklist 26 / 0 / position 22.7, displayed CTR 0%. Recorded late today; these do not replace the original due date 5 Nov or prove conversion. Next original observations remain 12/26 Nov, with delayed-source retries 13/27 Nov.
- **Indexing/schema:** current URL Inspection now says both pages indexed, but both have invalid Breadcrumbs. GSC explicitly identifies missing `item` on the intermediate `Selected experience` / `Resources` item; successful crawl shown 2 Nov 20:01:06 / 19:54:13 (UI time, timezone not separately exposed). `c76e758` removes those non-page levels, aligns visible Home→page breadcrumbs and adds semantic validation. Source correction date 9 Nov is separate from original first publication 29 Oct 14:39:59 GMT and visual revision 14:50:21 GMT. New correction is **not deployed**; no new production date/deploy is claimed.
- **Local QA:** full `npm test`, XML and links pass, including five semantic breadcrumb cases and 343 public files. Both prepared W08 pages were visually checked at default 1772×1396 desktop, 390×844 and 320×740; client/scroll widths match (375 / 305 mobile), no horizontal overflow. Keyboard skip focus/activation reaches `#main-content`; next Tab lands in main breadcrumb navigation. Existing fine-diagram-label zoom caveat remains. Viewport reset. This is local bounded QA, not post-deploy certification or actual screen-reader speech/rotor testing.
- **User-confirmed manual exception:** Ibrahim replied **“Henüz yapmadım”** to the actual VoiceOver check on 9 Nov. Therefore it is NOT DONE, not a passed static test. Ibrahim owns actual skip-link, heading/landmark, alt text, checkbox checked/unchecked and menu expanded/collapsed announcements with version/outcome evidence by **12 Nov**. Conversion delivery remains NOT VERIFIED; no production test submitted. Deployment decision 9 Nov or explicit carry to 13 Nov, with fresh live/schema verification and D+7/14/28 dates at authorised release. Specs 003/012/013/018/019 updated with these boundaries.

### Approved breadcrumb revision now live — 9 November 2026

- Ibrahim approved production release. W08 proof/checklist source correction `c76e758` is live in ready deploy `6af1a3c6a907e3b18ed97276` at `907b4f7`, **9 Nov 10:43:32.083 GMT**. Fresh live markup is Home→page, positions 1/2; semantic schema, HTTP, canonical, sitemap, robots, desktop/390/320 px and keyboard skip checks pass. Detailed evidence is in Spec 013. The morning GSC report still describes its earlier crawl; Google reprocessing remains NOT VERIFIED. No indexing/validation request was made.
- First publication **29 Oct 14:39:59 GMT**, visual revision **14:50:21 GMT** and original observations **12/26 Nov** remain unchanged. The new technical-revision cohorts are separately **10–16 Nov / 10–23 Nov / 10 Nov–7 Dec**, observed **16 Nov / 23 Nov / 7 Dec** (retry **20 Nov / 27 Nov / 11 Dec** if delayed), owner Ibrahim. Original windows spanning 9 Nov must note the technical revision. Spec 018 has the source/age contract.
- Actual VoiceOver remains **NOT DONE** per Ibrahim's earlier reply; conversion delivery remains **NOT VERIFIED**, owner Ibrahim, **12 Nov**. Live keyboard/DOM evidence does not close real screen-reader announcements. No new private-ledger or performance read occurred during the release, and the full programme is not certified PASS. Specs 003/012/013/018/019 updated together.

### Agent-run VoiceOver access attempt — 10 November 2026

Following Ibrahim's delegation of routine execution, Codex attempted native macOS access to `com.apple.VoiceOver`. The access call timed out; the subsequent application inventory showed **VoiceOver not running**. No real speech, rotor, heading/landmark, alt, checkbox-state or menu announcement session was established, and no version was observed. Therefore actual runtime remains **NOT VERIFIED / access blocked**, not a passed static/browser check. No security/accessibility permissions or settings were changed. Codex retains execution and retries the real check at the existing **12 Nov** checkpoint if access is available; a genuine access intervention will be requested only if it is necessary. Earlier 9 Nov live/keyboard checks remain dated evidence; no new production validation, form submission or deployment is claimed here. Specs 003/012/013/018/019 carry the matching open criterion.

### W08 VoiceOver closure — 10 November 2026

Ibrahim explicitly confirmed “VoiceOver tamamlandi. kapatabiirsin” on 10 November and requested closure. The W08 actual screen-reader criterion is **DONE — owner-confirmed completion**, recorded by Codex; earlier NOT DONE/access-blocked entries remain historical. The confirmation concerns the open W08 proof/checklist review. Browser/device/VoiceOver versions, exact test time and item-by-item announcement results were not supplied and are not invented. No independent agent runtime PASS or full accessibility certification is claimed. The 12 Nov VoiceOver retry is cancelled; the programme automation retains all other scheduled measurements and checks. Conversion delivery and Google enhancement reprocessing remain NOT VERIFIED; W06 remains PARTIAL pending its existing retry. No overall programme/gate PASS, new source read, site edit or deployment is implied. Matching closure is recorded in Specs 003/011/012/013/018/019; documentation consistency and `git diff --check` are the applicable validation.

### Due cohort execution and conversion-path finding — 12 November 2026

Codex executed the Thursday checkpoint in Week 10 optimisation, execution Day 67. Fresh authenticated GSC Web (text), exact canonical pages, daily grain, all countries/devices and no query filter: W06 intended **14 Oct–10 Nov** now has all **28/28 dates** (service **420 impressions / 0 clicks / 0% CTR / position 75.0**; guide **263 / 0 / 0% / 78.7**). Date-coverage observation is DONE, not conversion or SEO success. The 10 Nov partial stays historical.

W08 intended **30 Oct–12 Nov** cannot yet be completed: the date picker rejects 12 Nov with “Date can't be after 2026-11-11”. A separately labelled **30 Oct–11 Nov** capture contains **13/14 intended dates**, PARTIAL: proof **0 impressions / 0 clicks / no meaningful CTR or position**; checklist **30 / 0 / 0% / 22.9**. Freshness is **5h**. Codex repeats the original 30 Oct–12 Nov range **13 Nov**, then **16 Nov** if delayed. Both original windows cross the **9 Nov 10:43:32 GMT** breadcrumb revision; no causal comparison with the seven-day cohort or post-revision-only window. Original first-live **29 Oct 14:39:59 GMT**, visual revision **14:50:21 GMT**, 28-date check **26 Nov** and separate revision **16 Nov / 23 Nov / 7 Dec** remain unchanged. Exact provenance and limits are in Spec 018.

Conversion audit found a concrete W08 attribution defect: live proof/checklist CTAs carry `from=proof` / `from=handover_checklist`, but `js/analytics.js` did not allow either origin, falling back to homepage group `home`. AI uses supported `ai`. The local candidate adds only those two controlled origin values; regression journeys use actual source CTAs through form preparation and consented thank-you queueing, plus an arbitrary-origin rejection/consent guard. Before the fix the regression failed `home !== proof`. This is an attribution defect, not evidence of failed delivery or a lost customer. The correction is **local/review-ready, not deployed**; separate publication approval is required. Real Netlify → notification → GA4 delivery for W06/W08 remains **NOT VERIFIED**; no production form was submitted. Codex carries disposition to **13 Nov**.

VoiceOver remains **DONE by Ibrahim’s 10 Nov confirmation**, with no retry. Fresh private aggregate reconciliation is unchanged and recorded with limitations in 018; no customer identifiers/messages enter Git, no contact or private-account mutation occurred. No GA4 performance refresh or fresh per-URL Google Index/enhancement read was performed; those earlier states remain dated and the scheduled per-URL recheck stays **13 Nov**. No new article, title rewrite, indexing request or deployment. Specs 003/009/011/012/013/018/019 are updated together.

**Prepared candidate and actual validation:** `c4c2318` changes only `js/analytics.js` and `scripts/check-analytics.mjs`; no public deployment. Live `/js/analytics.js` GET at **09:41:50 UTC** returned 200 and was byte-identical to the pre-fix source, confirming both W08 origins are still absent in production. `npm test` **PASS**, including the new three commercial-CTA journeys, unknown-origin/denied-consent guard and five breadcrumb regressions; full build/site check validates **343 public files**, release routes, JSON-LD/navigation and no broken internal links. `node --check` on both changed scripts, `xmllint --noout sitemap.xml feed.xml` and `git diff --check` **PASS**. No visual markup/CSS changed, so no new desktop/mobile or VoiceOver result is claimed. The local regression is not a production form delivery test. Record-only commit and the prepared fix use `[skip netlify]`; separate production approval is still required. Codex owns the 13 Nov W08/per-URL/conversion follow-through; other original/revision/tail dates are preserved.

### Friday delivery close and verification carry-over — 13 November 2026

Fresh 13 Nov W08 Web (text) exact-page/daily charts and Days table display 30 Oct–12 Nov (14 rows): proof 0 impressions/0 clicks/no meaningful CTR or position; checklist 30/0/0%/22.9, freshness 5.5h. Standard 28-day report still ends 10 Nov, so finality remains PARTIAL / NOT VERIFIED, Codex retry 16 Nov. Initial “measurement complete” shorthand is superseded by this source-boundary check. Both W08 inspections remain indexed with one invalid breadcrumb, stored crawls 2 Nov 20:01:06 / 19:54:13; post-fix recrawl NOT VERIFIED. VoiceOver stays owner-confirmed DONE, actual form delivery NOT VERIFIED.

Attribution repair c4c2318 is already live via separate runtime deployment 6af5fb049b3d585fbc4c157c at 12 Nov 17:44:51.507 GMT (9ac4aaf), verified against public/deploy-specific JavaScript; current scheduled deployment is 6af657c4b069b4de6468fc17 at 13 Nov 00:20:35.719 GMT. No new deploy/approval or production submission in this run. Spec 018 holds canonical capture, release, privacy and validation limits; original 29 Oct / 9 Nov / 12 Nov annotations remain distinct.

### Original 14-date coverage closed — 16 November 2026

Fresh GSC exact www canonical page filters, Web/daily/all countries/devices/no query filter, session 09:00–09:28 GMT, freshness 3–3.5h: standard report now ends **14 Nov**, so original **30 Oct–12 Nov** has **14/14 source-covered dates — DONE**. Proof **0 impressions / 0 clicks**, no meaningful rate/rank; checklist **30 / 0 / 0% / position 22.9**. This supersedes only the 13 Nov finality exception; normal source revisions remain possible. Original 29 Oct publication/visual revision and mid-window **9 Nov breadcrumb / 12 Nov origin-tag** annotations remain. Original 28-date range **30 Oct–26 Nov**, observe 26/retry 27 Nov.

Separate first-seven-date 9 Nov revision **10–16 Nov** is **PARTIAL**: actual 10–14 Nov, **5/7**, both W08 pages 0 impressions/0 clicks; Codex retry 20 Nov, do not conflate with the original checklist's 30 impressions. Both fresh stored URL inspections still indexed/one invalid breadcrumb, last crawls proof **2 Nov 20:01:06**, checklist **19:54:13**, smartphone/successful fetch/correct selected canonicals. **Post-fix Google reprocessing NOT VERIFIED, Codex 20 Nov**, no new request.

Seven local pre-submission CTA walks including W08 passed 1280/390 px; actual production delivery remains **NOT VERIFIED**. New cache candidate **85fdaa0** is isolated outside main and not published (014/018); existing live origin-tag repair is not awaiting a second deployment. VoiceOver stays **DONE by Ibrahim's 10 Nov confirmation**, no new runtime certification or retry. Specs 003/012/013/014/018/019 updated together; no new asset, form, message or deployment.

### Approved Week 11 cache follow-through — 16 November 2026

With Ibrahim's specific approval, identical candidate **85fdaa0** was committed on main as **6708100** and published through Netlify Git deploy **6afadff7dd981e0f91a35cd5**, **ready at 16 Nov 10:50:50.905 GMT**. Fresh live audit confirms all 45 analytics-bearing HTML routes use **e12b17600a91** and the delivered script bytes match. Fresh build/site check validates 354 public files; exact-candidate full npm evidence reused, with syntax/XML/diff checks passing. Proof desktop and checklist/AI mobile pre-submission/consent smoke passed. Actual successful form/notification delivery is **NOT VERIFIED**; no test submission, private mutation, Google request or new VoiceOver check.

This is a **separate shared cache revision**, not a new asset, original W08 publication or a re-release of the 9/12 Nov fixes. Full daily cache cohorts **17–23 Nov → 23/retry 27 Nov**, **17–30 Nov → 30 Nov/retry 4 Dec**; its **17 Nov–14 Dec** 28-date cohort lies beyond the existing tail and is retained for **11 Dec handover, Ibrahim owner, proposed 18 Dec follow-up subject to separate continuation**, without extending/duplicating the automation. All older original/revision ranges remain and now annotate 16 Nov when crossed; next outstanding checks **Codex 20 Nov**. Full release/validation/source boundaries in Specs 014/018; current master/asset records updated together.

### Friday revision/Google verification — 20 November 2026

Fresh exact-page GSC Web/daily, standard boundary **18 Nov**, freshness **3.5h**: separate 9 Nov revision **10–16 Nov DONE, 7/7**, both W08 pages **0 impressions/0 clicks/no meaningful rate/rank**. Separate 12 Nov origin-tag intended **13–19 Nov PARTIAL**, actual **13–18 Nov, 6/7**, both 0/0; **Codex retries 13–19 Nov on 23 Nov**. Original 30 Oct–12 Nov coverage remains closed; original **30 Oct–26 Nov → 26/retry 27 Nov** unchanged. Mid-window 9/12/16 Nov annotations are preserved.

Both fresh stored inspections remain indexed/one invalid breadcrumb, smartphone crawls proof **2 Nov 20:01:06**, checklist **2 Nov 19:54:13**, successful/allowed/self-canonical selected. Checklist sitemap field now Temporary processing error; public 14-URL sitemap/canonical audit passes. Post-fix Google reprocessing **NOT VERIFIED, Codex 23 Nov**, no requests. Seven live pre-submission CTA walks at 1280/390 and form visuals 320 px pass, current matching script **ec2b5da81a16** reflects separate Lumo consent localisation (018), not a new W08 publication.

VoiceOver remains **DONE — Ibrahim-confirmed 10 Nov**, not retried. Actual production delivery **NOT VERIFIED**, no test form or notification evidence. Spec 014 has explicit Friday acceptance assessment; 018 canonical reads/limits; 003/019 current tracking. No new asset, source edit or deployment today.


### Monday revision / Google follow-through — 23 November 2026

Origin-tag intended **13–19 Nov now DONE, 7/7**, exact www pages/Web/daily/no query filter, both 0 impressions/0 clicks/no meaningful rate or rank, standard GSC boundary **21 Nov**, morning freshness **4–4.5h**. Technical/link intended **10–23 Nov PARTIAL**, actual **10–21 Nov, 12/14**; cache intended **17–23 Nov PARTIAL**, actual **17–21 Nov, 5/7**; both W08 pages 0/0 in each subset. The intended ranges are unchanged, **Codex retry 27 Nov**. Independent property-level GA4 subsets and limits are in 018; no W08 delivery/lead claim.

Fresh **10:17–10:20** stored Index reads: both still indexed/one invalid Breadcrumbs, successful smartphone crawls **2 Nov 20:01:06 / 19:54:13**, allowed/self-canonical selected. Proof sitemap field now Temporary processing error; checklist sitemap/referrer now lists the corporate sitemap, superseding 20 Nov's field without a new crawl. Overview 13 valid/0 invalid is not a per-URL recrawl. Public sitemap/15-URL audit passes; cause/reprocessing NOT VERIFIED, **Codex 27 Nov**, no request. Source paths, first-live 29 Oct, 9/12/16 Nov annotations remain separate.

Original **30 Oct–26 Nov → 26/retry 27 Nov, then 30 Nov if delayed** remains future. VoiceOver DONE by Ibrahim's 10 Nov confirmation, not reopened. Actual production delivery NOT VERIFIED, no form submitted. Analytics/cache and five breadcrumb regressions freshly PASS; no new visual or full-suite claim. Spec 015 Monday record, 018 canonical evidence and 003/019 updated together; no new asset or deployment.


### Original 28-date checkpoint attempted — 26 November 2026

Codex read at **09:00–09:03 GMT**. Intended **30 Oct–26 Nov** remains fixed, **PARTIAL**: standard GSC through **24 Nov**, freshness **2.5h**, explicit actual **30 Oct–24 Nov (26/28)**; both Days tables show 26 rows. Web/daily/Exact URL/www/all countries/devices/no query filter: proof **0 impressions/0 clicks/no meaningful rate/rank**, checklist **30/0/0%/22.9**. Picker rejects 26 Nov; missing 25/26 Nov are not zeros. Independent GA4 source-medium/All Users/daily/100%/selected generate_lead actual **30 Oct–25 Nov (27/28)** is property-wide context only (44 sessions/28 engaged/0 selected events; Google organic 3/3/0). Full paths, exact URLs, original/revision provenance and limits are in 018.

**Codex repeats the intended 30 Oct–26 Nov range 27 Nov, then 30 Nov if delayed**, using existing runs. Original 29 Oct publication and mid-window 9/12/16/19 Nov changes are annotated, no isolated-impact claim. Both live URLs/200/self-canonical/no noindex/sitemap/current analytics bytes pass fresh GET audit. No new visual/mobile/Index/VoiceOver/full-suite or successful delivery test; VoiceOver owner-confirmed DONE, actual production delivery NOT VERIFIED. 23 Nov Google-state observations remain dated for 27 Nov recheck. No source change, form, request, private read/write, contact or deployment. Current weekly 015 and master/measurement/asset records updated together.

### Friday original/revision/Google observation — 27 November 2026

Fresh GSC standard **25 Nov**, freshness **3.5h**, exact www/Web/daily/all countries/devices/no query filter: original intended **30 Oct–26 Nov**, actual **30 Oct–25 Nov, 27/28 PARTIAL**; proof 0 impressions/clicks/no rank, checklist 30/0/0%/22.9. Origin-tag intended **13–26 Nov**, actual **13–25 Nov, 13/14 PARTIAL**, both 0/0. Daily row counts confirm coverage. **Codex 30 Nov** repeats unchanged intended ranges; missing 26 Nov is not zero. GA4 through 26 Nov covers 28/28 and 14/14 prior calendar dates as unfiltered property context, not W08 conversion or GSC closure; full evidence in 018.

Technical/link **10–23 Nov DONE, 14/14** and cache **17–23 Nov DONE, 7/7**, both W08 pages 0/0. Original 29 Oct and intervening 9/12/16/19 Nov annotations remain distinct. Both stored inspections still indexed/one invalid Breadcrumbs from **2 Nov 20:01:06 / 19:54:13**, successful/allowed/self-canonical selected; now both sitemap processing flags. Submitted sitemap Success/read 23 Nov/51 matches public 51; aggregate 12 valid/0 invalid does not establish per-URL recrawl. Cause/reprocessing NOT VERIFIED, **Codex 30 Nov**, no requests.

Fresh 15-URL audit and analytics/cache/five breadcrumb regressions PASS; no new full npm/visual/mobile/VoiceOver/delivery certificate. VoiceOver stays Ibrahim-confirmed DONE; actual production delivery NOT VERIFIED. Specs 015/018 and master/gate/asset records reconciled; no source, form, private write, message or deployment.


### 27 November — authorised W08 production tests

After explicit user approval, Codex followed each real W08 CTA, added measurement_test=1 at the observed destination, and sent one synthetic test per path. Proof retained 11:53:55.236 GMT, checklist 11:54:10.947 GMT. Both actual thank-you screens and Netlify records are DONE with service rescue, distinct proof/handover_checklist origins, project_enquiry_v2 and test_submission=true. GA4 Realtime received each origin once; the three-route set including AI shows true 3 and rescue 2 / ai 1. Notification receipt remains NOT VERIFIED; complete delivery is PARTIAL, not a blanket PASS. Full path/URL, method, privacy, source/grain and reconciliation evidence is in [018](018-organic-growth-measurement-ledger.md). Codex read-only follow-up 30 Nov; Ibrahim target-mailbox evidence if unavailable, no repeated submissions. No Google/VoiceOver closure, site change or reset of original/revision observation dates.


### 27 November 13:58 GMT — owner-confirmed notification closure

Ibrahim explicitly confirmed that all three controlled-test notifications arrived in the configured info mailbox and requested closure. Notification receipt is **DONE — owner-confirmed**; the AI/proof/checklist end-to-end delivery check is **DONE**, combining this confirmation with Codex's earlier actual acknowledgement, Netlify retention and GA4 receipt. Recording time 13:58 GMT is not an email-arrival timestamp. No independent agent mailbox read is claimed. The earlier NOT VERIFIED/PARTIAL record is superseded within this test scope; see [018](018-organic-growth-measurement-ledger.md) for the final component/evidence matrix. Cancel the 30 Nov notification/access follow-up and do not repeat tests or the receipt question. Keep 30 Nov read-only private reconciliation, synthetic-test exclusion, other programme exceptions and all original/revision/cohort dates. No new account read, private write, source change or deployment in this closure.


### 30 November — W08 original28 and origin14 GSC coverage closed

Fresh exact www/Web/daily/all-country-device/no-query GSC now covers original 30 Oct–26 Nov **28/28** and origin-tag 13–26 Nov **14/14**. Original proof 0 impressions/0 clicks/no rank, checklist **31/0/0%/22.8**; origin proof 0/0/no rank, checklist **1/0/0%/21**. Standard boundary 28 Nov, freshness 3h; Days table/26 Nov row verified. Both partial retries are **DONE**, no repeat. Original 29 Oct and 9/12/16/19 Nov annotations remain distinct. Cache intended 17–30 Nov actual 17–28 GSC **12/14 PARTIAL**, Codex 4 Dec; source-specific GA4 context and caveats in [018](018-organic-growth-measurement-ledger.md). Both stored URL inspections still indexed/one invalid breadcrumb each from 2 Nov smartphone crawls, both sitemap processing flags; post-fix reprocessing NOT VERIFIED, Codex 4 Dec, no request. Three-route delivery and owner-confirmed VoiceOver remain DONE; no repeat test. Live GET/hash and bounded regressions pass, no source/publication/full-suite claim.


### 4 December — final-week source follow-through

Cache intended17–30 Nov now GSC 14/14, DONE: proof 0 impressions/clicks, checklist 4/0/0%/40.8; independent GA4 property-calendar14/14, not page conversion. Fresh stored inspections remain indexed/one invalid Breadcrumbs each from 2 Nov 20:01:06/19:54:13 smartphone crawls; successful/allowed/self canonical, sitemap processing flags. No post-fix recrawl, cause/reprocessing **NOT VERIFIED**, Codex 7/11 Dec. Original29 Oct and 9/12/16/19 Nov changes remain distinct; technical 28/origin 28 tail and cache 28 handover unchanged. Fresh public audit/bounded tests pass; VoiceOver10 Nov and three-route notification27 Nov stay owner-confirmed DONE. No retest/request/source/deploy. See [4 Dec canonical evidence](018-organic-growth-measurement-ledger.md) and [Friday dispositions](016-organic-growth-week-13-day-90-review.md).

### 7 December — verification-tail follow-through

Technical intended10 Nov–7 Dec actual GSC10 Nov–5 Dec 26/28: proof 0 impressions/clicks/no rank, checklist 8/0/0%/34.3. Independent GA4 actual10 Nov–6 Dec 27/28 is property context, not page conversion. Same ranges retry 11 Dec, origin 28 13 Nov–10 Dec read 11 Dec. Stored proof/checklist stillindexed/one invalid Breadcrumbs each from 2 Nov 20:01:06/19:54:13, successful/allowed/selfcanonical. Proof sitemap processing flag; checklist sitemap/referrer now corporate URL without newcrawl. Post-fix reprocessing NOT VERIFIED, Codex 11 Dec. Original/revision clocks unchanged. Owner-confirmed VoiceOver/delivery remainclosed; no new form/request/deploy. See [018](018-organic-growth-measurement-ledger.md) for exact source/capture/filter caveats and [017](017-organic-growth-data-verification-tail.md) for11 Dec execution.

### 11 December — final W08 revision disposition

Technical28 **10 Nov–7 Dec DONE28/28 GSC/GA4**: proof0impressions/clicks; checklist8/0/0%/34.3. Origin28 intended13 Nov–10 Dec remains **PARTIAL GSC27/28** actual13 Nov–9 Dec, proof0/checklist8/0/34.3; missing10 Dec not a measured zero despite requested-range UI placeholder. Independent GA4calendar28/28 is property context53sessions/30engaged/234events/3rawlead, googleorganic4/4/0, not W08conversion. Ibrahim receives unchanged-range GSC retry14 Dec/retry18 Dec; cache28 17 Nov–14 Dec read18 Dec/retry21 Dec.

Stored Google still indexed/invalidBreadcrumbs1 each from2 Nov20:01:06/19:54:13 smartphonecrawls. Allowed/success/selfcanonical, **both sitemap fieldsTemporaryprocessingerror**; checklist7 DecactualURLfield now superseded, discoveryreferrerschangedwithoutnew crawl. Post-fixreprocessing/causeNOTVERIFIED, no Test live/request. Freshpublic eligibility17-pagePASS is separate. Original29 Oct/9 Novtechnical/12 Novorigin/16 Novcache/19 Novcopy clocks distinct. VoiceOver10 Novownerconfirmation and27 Novactualdelivery/notification remainDONE; no retest or follow-up question. Canonical fresh source/filter/finality limits in [018](018-organic-growth-measurement-ledger.md); final deliverable/criterion classifications and owner/date handover in [017](017-organic-growth-data-verification-tail.md). Later reads are not automatically scheduled; current tail ends11 Dec, continuation requires separate authority.

### 14 December — carried origin28 coverage CLOSED under020

Codex's approved020 first session captured unchanged intended **13 November–10 December** GSC **28/28 DONE**, with independently established source boundary12 December/freshness3h. Exact proof0impressions/0clicks/no meaningful rank; checklist8/0/0%/34.3. Fixed chart andDays28 verified,10 December is now inside the complete source boundary. Prior11 December27/28 remains historical, not a measured-zero backfill. GA4 same calendar was already28/28 on11 December and is not reread or converted into page-level leads. **Remove18 December origin retry.** Canonical fresh source and limitations in [018](018-organic-growth-measurement-ledger.md), active execution/calendar in [020](020-rescue-acquisition-follow-up-proposal.md).

Original execution/tail closure and publication/revision clocks stay intact. Other unfinished observations keep their intended ranges; cache28 and new Rescue7/Excel14 are Codex18/retry21 December.0qualifiedorganic and closed-case/no-new-case reconciliation do not imply conversion success or a new reply. No form, manual-screen-reader, production delivery, indexing request or deployment; no closed test reopened.

### 18 December — carried observations completed under 020

CACHE28 17 November–14 December closed in both sources at 28/28. GSC exact-page impressions were proof 0, checklist 11, Custom service 132 and cost guide 0, with zero clicks. The GA4 property calendar showed 52 sessions, 30 engaged sessions and three raw lead events with the existing QA annotation. This read describes the fixed window following the 16 November cache revision. Earlier revision clocks, manual acceptance and original programme closure retain their dated records. [Captured evidence](018-organic-growth-measurement-ledger.md)
