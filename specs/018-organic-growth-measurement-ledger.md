# Organic Growth Measurement Ledger

**Status:** 31 December. Launch7 intended24–30 December: GSC PARTIAL6/7 through29 December; GA4 DONE7/7 with0captured exact-host landing/page-path sessions. No new supported-service submission. Codex retries GSC4 January alongside Excel28; HOLD source changes.
**Programme owner:** ibrahim uylas
**Measurement owner:** ibrahim uylas
**Depends on:** original `003-organic-client-acquisition-90-day-program.md`; approved current `020-rescue-acquisition-follow-up-proposal.md`.
**Day-30 capture:**9 Oct; **late Day60:**9 Nov; identical historical rereads4 Dec retained. **Day 90 fixed8 Nov–5 Dec captured7 Dec:**GSC/GA4 complete28/28. **Final11 Dec:**technical28/Lumo14/Excel7 coverage closed, origin28 GSC27/28 handed over; fresh qualification/Google/authority disposition captured below. No automatic continuation. Closed earlier cohorts stay closed.

This is the durable measurement contract for the organic client-acquisition programme. It records definitions, source precedence, comparable date windows, data-quality limits and decisions. It must never contain a prospect's name, email address, company, enquiry text or another direct identifier.

## Source of Truth

| Question | Source of truth | Grain | Use | Important limitation |
|---|---|---|---|---|
| Did a form submission reach DuniaOps? | Netlify Forms, verified submissions | One submission | Submission count and private follow-up | Overview timestamps can include spam activity; count the verified-submission list. |
| Is the enquiry genuine, qualified and organic? | Access-restricted `DuniaOps Organic Lead Ledger` Google Sheet reconciled to Netlify | One deduplicated enquiry | Primary business outcome | The sheet is private in the owner's `ChatGPT` Drive folder; no prospect PII is copied into it. |
| Which searches and pages receive Google visibility? | Google Search Console | Day × query/page/country/device | Impressions, clicks, CTR, position and index state | Query rows are partially anonymised; data is delayed and reported on Search Console's own date boundary. |
| What did consented visitors do? | GA4 property `DuniaOps - GA4` | Event/session/user | Directional behaviour and acquisition analysis | Optional-cookie rejection means legitimate visits and leads can be absent. |
| What was changed and when? | This ledger plus Git/deploy evidence | One material change | Attribution and cohort comparisons | Missing annotations make before/after interpretation unreliable. |

Netlify is the submission source of truth. GA4 is not a lead ledger and must remain directional under consent. A lead only counts as the programme's primary outcome after private qualification and acquisition-channel classification.

## KPI Contract

### Primary KPIs

| KPI | Exact definition and formula | Cadence | Day-90 directional target | Decision use |
|---|---|---|---|---|
| Verified qualified organic enquiries | Count of distinct Netlify-verified submissions whose private `lead_status = qualified` and `acquisition_channel = organic_search`. Duplicates count once. Test, spam, unqualified and unknown-source records do not count. | Weekly case review; rolling 28 days at checkpoints | At least 1 | The programme's outcome KPI. Scale the originating cluster only after confirming fit and source. |
| High-intent non-brand organic clicks | Sum of Search Console web clicks for the documented rescue, support, DevOps/Kubernetes, custom-software and AI buyer-intent query sets, excluding DuniaOps/product-brand queries. | Weekly observation; formal 28-day comparison | Directional increase; no guaranteed volume | Earliest reliable demand signal before lead volume is sufficient. Keep the query inclusion list stable within a comparison window. |
| Core-asset readiness | `live, crawlable and conversion-ready Day-60 core assets / planned Day-60 core assets × 100`. Index state is recorded separately and never fabricated as immediate. | Weekly | 100% live or explicitly blocked with owner/date | Protects production discipline; it is not evidence that SEO succeeded. |

### Drivers and guardrails

| Type | Measure | Interpretation rule |
|---|---|---|
| Driver | High-intent non-brand impressions by cluster/page | Rising impressions can justify protecting a page even before clicks arrive. |
| Driver | Visible-query position bands: 1–10, 11–30, 31–50 and 51+ | Movement from 51+ into 11–50 is an early signal; average position alone can hide mix changes. |
| Driver | Organic engaged sessions in GA4 | Directional only because analytics requires consent. Baseline observations used Turkey time; data after the 7 September setting change uses United Kingdom time. |
| Driver | Priority assets indexed after their 7/14/28-day checks | Investigate technical, usefulness, duplication and internal-link causes before adding more content. |
| Guardrail | Unqualified/test/unresolved share of verified submissions | Never call submission volume pipeline without private classification. Review individual cases until volume supports a rate. |
| Guardrail | One primary intent and one commercial destination per cluster | Prevents cannibalisation and thin, quota-driven content. |
| Guardrail | No PII or enquiry text in Git, GA4 or public reporting | A measurement improvement that leaks prospect data is a failure. |
| Guardrail | Claims, customer proof and response/SLA promises have approval | No ranking or conversion target overrides factual accuracy. |

## Qualification and Attribution Rules

### Lead status

- `qualified`: a genuine person or organisation asks about a paid problem within DuniaOps' supported rescue, maintenance, DevOps/cloud, custom-software or AI work, and there is enough information for a useful discovery response.
- `unqualified`: genuine but clearly outside the agreed service/market boundary, a job application, supplier pitch, link request or another non-buyer message.
- `test`: intentionally submitted to validate the form or analytics path.
- `unresolved`: authenticity, fit or duplication cannot be determined without more evidence.

Qualification does not require a known budget at first contact. A promising enquiry is not classified as qualified merely because it submitted the form; relevance and genuine buying need must be checked.

The client-side `test_submission` value is a reconciliation hint, not proof by itself. Count a submission as a test only when its time and controlled fields match an explicitly initiated test and the Netlify record is privately confirmed.

**Owner-decision precedence:** an explicit later programme-owner confirmation of service fit or completed handling supersedes an older Sheet status for operational follow-up. Record both source timestamps and the controlled classification without private identifiers. A read-only Sheet's stale unresolved label is not proof that a reply remains due; do not reopen an owner-confirmed closed case unless new case evidence justifies it. Do not imply the Sheet was edited or that a mailbox was independently verified.

### Acquisition channel

- `organic_search`: consented GA4 session source/medium or another approved private referrer record demonstrates an unpaid search visit immediately associated with the enquiry.
- `non_organic`: reliable evidence identifies direct, referral, social, paid or another channel.
- `unknown`: source evidence is missing or conflicting. Unknown never defaults to organic.

### Approved privacy-safe private ledger

**Location:** the access-restricted native Google Sheet `DuniaOps Organic Lead Ledger`, owned by ibrahim uylas in the private `ChatGPT` Drive folder and outside the public repository. The private URL is returned in the task hand-off, not stored in Git.

| Field | Allowed value | Source / privacy rule |
|---|---|---|
| `received_at_utc` | Timestamp | Copy the submission time; retain a single normalised time. |
| `netlify_submission_id` | Netlify identifier | Private only; use as a lookup key instead of copying message content. |
| `lead_status` | `qualified`, `unqualified`, `test`, `unresolved` | Manual classification. |
| `qualification_reason` | Controlled reason code | No free-form customer text. |
| `service_category` | `rescue`, `support`, `devops_cloud`, `custom_software`, `ai`, `booking`, `mobile`, `consultancy`, `unknown` | Use an allow-listed category, not the enquiry text. |
| `landing_page_group` | Approved page/cluster slug | Derive from the landing page; do not store arbitrary query strings. |
| `acquisition_channel` | `organic_search`, `non_organic`, `unknown` | Apply the rules above. |
| `ga_source_medium` | Allow-listed source/medium or `unavailable` | Record only when consented evidence exists. |
| `owner` | Internal owner | No customer identifier. |
| `next_action` | Controlled workflow state | Use `reply`, `discovery`, `proposal`, `nurture`, `closed`, or `none`. |
| `updated_at_utc` | Timestamp | Audit the latest classification. |

Names, email addresses, company names and enquiry text stay in the access-controlled system that received them. They are not duplicated into this ledger or the repository.

## Frozen Programme Baseline

The baseline in the master programme remains frozen. Later refreshes are observations, not silent baseline replacements.

| Source | Exact window / snapshot | Frozen result |
|---|---|---|
| Search Console performance | 20 July–2 September 2026 | 472 impressions, 1 click, 0.2% CTR, 54.6 average position; 310 UK and 447 desktop impressions. |
| Search Console index/link snapshot | Available by 4 September 2026 | 10 indexed URLs; 3 Google-reported external links. |
| GA4 | 7 August–3 September 2026 | 46 sessions, 31 engaged sessions, 2 minutes average engagement; 4 `generate_lead` events from 2 UK users. |
| Qualified organic enquiries | Evidence available by 4 September 2026 | 0 verified; the four GA4 events had not been reconciled to qualified organic enquiries. |

## Week 01 Verification Snapshot — 7 September 2026

### Search Console performance

The web-search export used Search Console's `Last 3 months` filter, which covered 20 July–5 September 2026 for this young property.

- 520 impressions, 1 click, 0.2% CTR and 54.0 average position.
- 344 UK impressions with 0 clicks and 66.1 average position; 115 US impressions with the only click and 36.1 average position.
- 490 desktop, 28 mobile and 2 tablet impressions.
- The exported query table exposed 30 rows and 397 impressions. The remaining 123 impressions were not represented in visible query rows, so query-band totals below are explicitly partial.

| Visible-query band | Queries | Impressions | Interpretation |
|---|---:|---:|---|
| Positions 1–10 | 3 | 4 | Promising long-tail examples, but far too little volume to generalise. |
| Positions 11–30 | 1 | 1 | No stable page-level conclusion. |
| Positions 31–50 | 4 | 14 | Early opportunity set. |
| Positions 51+ | 22 | 378 | Most visible commercial-query impressions remain far from click range. |

### Query/page clusters

| Cluster | Current page evidence | Visible query evidence | Week 01 decision |
|---|---|---|---|
| Project rescue | Existing rescue article: 1 impression, average position 9.0 | `software rescue consultant`: 1 impression, position 9.0 | Keep the distinct buyer guide; create a commercial rescue page and strengthen reciprocal links. Treat volume as anecdotal. |
| Application support | No dedicated page or visible support query row | No dedicated visible row | Build the service and companion feasibility article; do not infer demand volume yet. |
| DevOps / Kubernetes | DevOps service: 278 impressions, position 59.32 | `devops consultancy uk`: 108 at 59.96; `devops consultancy`: 48 at 56.90; several UK Kubernetes variants at 5–6 impressions | Highest existing commercial visibility. Improve the service offer first and choose one Kubernetes buyer decision, not multiple thin pages. |
| Custom software | Software consultancy page: 26 impressions, position 25.85; outsourcing article: 16 at 13.88 | `software consultancy london`: 1 at 59.0 | Create a build-focused custom-software destination distinct from advisory/team augmentation. |
| AI development | AI service: 149 impressions, position 66.17 | `ai software development services`: 75 at 69.75; singular variant: 24 at 77.42; `ai accelerated development company`: 9 at 55.56 | Separate AI product/workflow delivery from AI-assisted development method. Improve the commercial page before expanding content. |

The booking and mobile pages remain outside the primary five-cluster production plan. Their 14 impressions at position 26.07 and 11 impressions at 28.73 respectively are guardrail observations, not a reason to interrupt the agreed queue.

### Search Console indexation and links

Snapshot last updated 4 September 2026:

- 10 indexed and 16 not-indexed URLs.
- Four `Page with redirect` examples are the expected HTTP, non-`www` and `/index.html` canonicalisation paths; no fix is indicated by this snapshot.
- 11 URLs were `Discovered – currently not indexed`, with no crawl date. Visible examples include the existing prototype-to-production and DevOps buyer articles plus product/support/privacy pages.
- The rescue article was the single `Crawled - currently not indexed` URL; Google last crawled it on 5 September 2026.
- `https://www.duniaops.com/sitemap.xml` had status `Success`, was last read on 6 September and reported 23 discovered pages.
- Search Console reported 3 external links to the homepage from 2 linking domains: Crunchbase and Endole. It reported 43 internal links in total.

Performance and indexing reports can reflect different processing moments. The rescue article's one performance impression and current `Crawled - currently not indexed` status are therefore recorded together rather than forcing a false reconciliation.

## Week 09 Early Day-60 GA4 and lead reconciliation — 2 November 2026

### Search Console site-level comparison

- **Property/report:** `sc-domain:duniaops.com`, Web search performance; captured 2 November 2026. The report said “Last update: 3 hours ago” and contained complete data through 31 October.
- **Current:** 4–31 October 2026 (28 days) — 7 clicks, 1.22k impressions as displayed (rounded), 0.6% average CTR, average position 57.3.
- **Previous:** 6 September–3 October 2026 (28 days) — 4 clicks, 354 impressions, 1.1% average CTR, average position 36.2.
- **Interpretation:** clicks increased by 3 and displayed impressions by roughly 866, while CTR fell 0.5 percentage points and average position weakened by 21.1 positions. The impression mix includes newly published assets and terms with low rankings; this aggregate does not justify a site-wide snippet rewrite. Use exact-page cohorts and frozen high-intent query groups before prioritising individual changes. Visible query rows cover only a subset of total impressions and must not be summed as the total.
- **Corporate page rows:** in the same comparison, AI Software Development service recorded 235 vs 53 impressions (+182), AI consultant-vs-development-company article 180 vs 0, DevOps service 160 vs 123 (+37), AI prototype-to-production article 137 vs 0, and Application Support service 130 vs 14 (+116). Each row has 0 clicks in the current window. The domain property also includes product subdomains, so the overall aggregate is not a pure corporate-page measure; use these exact `www.duniaops.com` page rows for prioritisation. These are exposure signals, not intent proof; review index state, page age, page relevance and query position before changing anything.

### GA4 Traffic acquisition

- **Property/report:** `DuniaOps - GA4`, Traffic acquisition by session default channel group; capture 2 November 2026, 10:49 UTC; report displays 100% of available data. Property timezone is Europe/London.
- **Current complete prior-day 28-day window:** 5 October–1 November 2026 — 33 sessions; 21 engaged sessions; 63.64% engagement rate; 53 seconds average engagement; 193 events; 4 key events.
- **Previous 28-day window:** 7 September–4 October 2026 — 61 sessions; 40 engaged sessions; 65.57% engagement rate; 1 minute 17 seconds average engagement; 485 events; 3 key events. Both ranges follow the 7 September timezone change and are comparable by duration and property timezone.
- **Organic Search:** current 5 sessions, 5 engaged sessions, 16 seconds average engagement, 37 events and 2 key events; prior 3 sessions, 1 engaged session and 1 key event. The increase is directional only; consent suppresses some users, a key event is not a verified or qualified lead, and no event-to-submission join was attempted.
- **AI Assistant:** current 1 session, 1 engaged session, 14 seconds average engagement, 7 events and 1 key event. This is channel-level reporting only and is not joined to the private submission.
- **Interpretation:** overall sessions are down from 61 to 33 and key events are up from 3 to 4; organic-search sessions rose from 3 to 5. Counts are too small to claim a stable trend or conversion-rate change. Refresh the rolling window on 5 November for the formal Day-60 timestamp and preserve the same rule (latest complete prior day).

### Netlify and access-restricted lead ledger

- **Source/capture:** Netlify Forms `project-enquiry`, verified-submission list and form metadata, read 2 November 2026; total verified submission count 6. No submissions or test records were deleted or changed in Netlify.
- **Private ledger update:** reconciled the new genuine non-test enquiry from 29 October without copying name, company, email, message or referrer URL into Git. One privacy-safe row was added with status `unresolved`, reason `insufficient_evidence`, category `unknown`, landing group `home`, channel `non_organic`, GA source/medium `unavailable`, owner `ibrahim uylas`, next action `reply`. The direct Netlify ID remains only in the restricted sheet. A referrer query indicates an AI-assistant referral, but no identity-level GA4 match was made.
- **Updated overview:** 5 measurement tests; 1 unresolved enquiry; 0 qualified enquiries; 0 verified qualified organic enquiries. The overview formulas recalculated after the row write and were verified by read-back. The inquiry's service fit still requires owner review; reply is due 2 November. No customer was contacted.

### Public citation/review spot-check

- A focused public web search on 2 November surfaced [DuniaOps' LinkedIn company profile](https://uk.linkedin.com/company/duniaops) and [The Org company profile](https://theorg.com/org/duniaops-solution-and-consulting-ltd). No independent review page appeared among the focused results; this is a bounded search result, not an exhaustive proof that no reviews exist.
- Search Console Links report captured 2 November reports 3 external links to the homepage (2 from `crunchbase.com`, 1 from `selling.com`) and 281 internal links. This supersedes the 6 September snapshot (which listed Endole instead of selling.com). The Links report did not expose a current report-update timestamp, so only the observation date is recorded. No profile, directory or review setting was changed and no review request was sent.

### GA4 configuration and event snapshot

- Property: `DuniaOps - GA4`; measurement ID in the site is `G-B7X6HGW2J5`.
- Before the approved change, reporting timezone was `(GMT+03:00) Turkey Time`. On 7 September it was changed prospectively to `(GMT+01:00) United Kingdom Time`, which follows UK daylight-saving changes. Currency display remains USD while the lead event sends `currency: GBP` and `value: 0`; the existing industry remains `Jobs & Education`. Neither field was changed.
- Before the approved change, `generate_lead` existed as a recent event with its key-event toggle off. It was enabled on 7 September and verified in the key-event list. The post-change list also contained `close_convert_lead`, `purchase` and `qualify_lead`; those names were not changed, and only `generate_lead` showed detected stream data.
- For 10 August–6 September 2026, `generate_lead` had 4 events from 2 users, all attributed to the United Kingdom, with 2 events per user and event value 0.
- The site sends the event only on `/thank-you` after the browser session flag is present and optional analytics consent has been granted. It sends no enquiry content or PII.

### Netlify Forms snapshot

- One active form: `project-enquiry`.
- Three verified submissions were visible in total and zero spam submissions were visible.
- One verified submission fell inside the GA4 10 August–6 September window and appeared test-like from the private dashboard view. It was privately confirmed as an intentional test on 11 September.
- Two older verified submissions were dated 21 July and sit outside that GA4 window. They are not classified in this public document.
- A separate Netlify summary label reported a later last-submission time than the verified list exposed. The 11 September recheck resolved this as spam-filter activity rather than another verified enquiry.
- `001-public-repository-transfer.md` records at least one clearly labelled browser test that was verified and then deleted. Deleted test records cannot be joined retrospectively to GA4.

No submission content or direct identifier is reproduced here.

## Friday Data-Quality Recheck — 11 September 2026

### Netlify Forms

- **Capture/filter:** `project-enquiry`, verified submissions, checked 11 September 2026.
- **Result:** three retained verified submissions; the newest was received 1 September 2026 at 17:09 UTC. The current billing-period view also showed one verified submission.
- **Reconciliation:** the overview label `Last submission on Sep 10` includes form traffic later classified as spam; the spam filter showed activity on 10 September, including a latest visible item at 21:26. The verified count remains three, so the former timestamp mismatch is resolved.
- **Private classification:** the retained 1 September record was confirmed as an intentional test and recorded in the access-restricted lead ledger as `test / measurement_test`, with `service_category=mobile`, `landing_page_group=home` and unknown acquisition. The workbook summary shows one measurement test and zero qualified or unresolved enquiries. No prospect PII or enquiry text was copied.

### GA4 `generate_lead`

- **Capture/filter:** event detail report for 14 August–10 September 2026, the latest complete prior day in the United Kingdom reporting timezone.
- **Result:** five events from two users, all with event value 0.
- **Taxonomy:** four events report `(not set)` for the new dimensions. One event reports `form_version=project_enquiry_v2`, `test_submission=false`, `landing_page_group=home` and `service_category=ai`.
- **Pre-test decision:** no `test_submission=true` event was visible in this complete-prior-day report. The single v2 event cannot be privacy-safely joined to a retained verified Netlify record, so it remains unresolved and is not counted as a lead. The separately authorised realtime test below subsequently closed the end-to-end verification gap.

### Labelled end-to-end test — 11 September 2026

- **Authority and procedure:** after action-time approval, one synthetic enquiry was submitted through the Project Rescue contact route with `measurement_test=1` and optional analytics consent enabled. The test contained no real prospect identity or project information.
- **Netlify evidence:** a new verified record was received at 10:10:36 UTC with `form_version=project_enquiry_v2`, `service_category=rescue`, `landing_page_group=rescue` and `test_submission=true`. The retained verified total became four, of which the two known tests remain excluded from lead KPIs.
- **GA4 evidence:** Realtime showed one active user, both the homepage and thank-you page, one `generate_lead` event and one key event. Drilling into that event showed `form_version=project_enquiry_v2`, `service_category=rescue`, `landing_page_group=rescue` and `test_submission=true`.
- **Private ledger:** a second controlled `test / measurement_test` row was added and visually verified. The summary now reports two measurement tests, zero unresolved enquiries, zero qualified enquiries and zero verified qualified organic enquiries.
- **Decision:** the privacy-safe form → Netlify → thank-you → consented GA4 path is verified end to end. Retain the controlled test evidence through 9 October 2026; review before any deletion, because deletion is a separate approved action. Historical unmatched events remain unresolved and do not become leads.

## Lead-Event Reconciliation

| Reconciliation item | Classification | Confidence | Evidence-safe conclusion |
|---|---|---|---|
| One in-window Netlify verified submission | Test — confirmed | High | Privately confirmed 11 September and recorded in the restricted ledger using controlled fields only; no prospect content appears here. |
| One or more deleted browser tests documented in Spec 001 | Test, but no one-to-one event join | High that testing occurred; low on exact GA4 match | The documented test falls inside the GA4 window, but deletion and lack of a shared identifier prevent exact matching. |
| Historical and unmatched GA4 events | Unresolved | High | There is no privacy-safe cross-system join key for the four legacy events or the single v2 `false` event. Do not report them as leads. |
| Verified qualified organic enquiry baseline | 0 verified | High for the measured KPI, not for unknown real-world demand | No retained submission currently has both private qualification and reliable organic attribution. |

## Data-Quality Risks and Remediation

| Severity | Finding | Consequence | Remediation / decision owner |
|---|---|---|---|
| Resolved | Privacy-safe test and classification parameters were absent from the live form/event path at baseline. | Historical `generate_lead` events cannot be treated as business outcomes. | Production carries allow-listed `service_category`, `landing_page_group`, `form_version` and `test_submission`; matching GA4 definitions were registered 8 September, and a labelled `true/rescue/rescue/project_enquiry_v2` test passed across Netlify and GA4 Realtime on 11 September. Historical events remain unresolved. |
| Resolved | The private lead ledger did not exist at baseline. | Qualification and channel truth could be reconstructed from memory. | The private Google Sheet was created and verified on 7 September; keep access restricted and never copy customer content into Git. |
| Resolved | `generate_lead` was not configured as a GA4 key event. | GA4 key-event reports omitted the intended outcome. | Enabled and verified on 7 September. Do not backfill or reclassify historical events as qualified leads. |
| Residual | GA4 used Turkey time before the programme moved to United Kingdom time on 7 September. | A single report can cross two reporting boundaries; the setting affects only future data. | Label every GA4 window and avoid date-only joins across the change. Use the latest complete prior day for formal comparisons. |
| Medium | Analytics depends on optional-cookie consent. | GA4 undercounts sessions and leads relative to Netlify by design. | Keep GA4 directional; never estimate missing leads without evidence. |
| Medium | Search Console exposes only 397 of 520 impressions in query rows. | Query-band and cluster totals are incomplete. | Label query analyses `visible rows only`; use page totals and stable filters alongside them. |
| Medium | 12 non-redirect URLs are not indexed, including priority buyer content. | Published assets may not earn visibility despite being live. | Check each priority URL at 7/14/28 days, strengthen usefulness/internal links, and investigate before requesting validation or producing extra pages. |
| Resolved | The baseline live form had no dedicated rescue, support or custom-software choices. | New pages would have collapsed into generic `software-consultancy`, weakening private attribution. | Dedicated choices and the privacy-safe taxonomy were deployed on 8 September; labelled Project Rescue end-to-end verification passed on 11 September. |
| Resolved | Netlify's summary timestamp appeared later than the newest verified record. | A dashboard headline could be mistaken for a retained lead record. | The 11 September recheck showed that the 10 September timestamp is explained by spam-filter activity. Continue to count the verified list as the submission source of truth. |
| Low | GA4 still classifies the business as `Jobs & Education` and displays USD while the programme operates as a UK software consultancy. | Benchmarking/suggested reports can be less relevant, and future non-zero value reporting could be confusing. | Owner to confirm a software/technology industry and GBP display currency before either is changed; current zero-value lead counts are unaffected. |

## Approved Comparison Method

1. Never compare partial today with a complete prior period. For GA4, use the latest complete prior day in the property's recorded timezone. For Search Console, use the latest date the report exposes as complete and record that end date.
2. At Day 30, Day 60 and Day 90, take one rolling 28-day window ending on source date `T` and compare it with the immediately preceding 28 days. Store both exact ranges.
3. Keep the programme view separate from asset cohorts. Each publication or material revision receives 7-, 14- and 28-day checks calculated from its actual live date.
4. Compare pages and query clusters only after freezing the included URLs/queries for that readout. Record additions separately.
5. Use Search Console click/impression/position data for search visibility, GA4 only for consented behaviour, and the private ledger for lead quality and channel outcome.
6. At low volume, inspect cases and direction; do not report a conversion rate until there are at least 20 relevant organic clicks in the denominator.
7. A page with at least 50 impressions and average position 1–30 but weak CTR may justify snippet work. A page primarily at 51+ needs relevance, usefulness, links and authority work before CTR optimisation.
8. Do not treat `Validate fix`, URL inspection submission, a GA4 setting change or a form test as read-only. Record explicit approval and change time before acting.

## Publication Cohort Template

| Asset / URL | Change type | Live date | 7-day | 14-day | 28-day | GSC index state | CTA/form verified | Commit/deploy | Decision |
|---|---|---|---|---|---|---|---|---|---|
| `/about` | New trust page | 8 Sep 2026 | 15 Sep (NOT VERIFIED) | 22 Sep (captured 25 Sep; GSC through 22 Sep) | 6 Oct (captured 9 Oct; GSC through 6 Oct) | On Google/indexed; one valid Breadcrumbs item (25 Sep) | Yes — live CTA route and public-build validation recorded at release; not rechecked 9 Oct | `11a5ac0`; production deploy `6aa00c8e8bd2f90008cc6c6a` at `2f18a39` | 28-day: 13 impressions, 0 clicks, 0% CTR, avg position 4.1; prior 28 days 0 impressions. Hold; no query rows. |
| `/services/software-project-rescue` | New commercial service page | 8 Sep 2026 | 15 Sep (NOT VERIFIED) | 22 Sep (captured 25 Sep; GSC through 22 Sep) | 6 Oct (captured 9 Oct; GSC through 6 Oct) | On Google/indexed; one valid Breadcrumbs item (25 Sep) | Yes — preselection plus labelled Netlify/GA4 end-to-end test verified 11 Sep; not rechecked 9 Oct | `11a5ac0`; production deploy `6aa00c8e8bd2f90008cc6c6a` at `2f18a39` | 28-day: 13 impressions, 0 clicks, 0% CTR, avg position 49.3; prior 28 days 0 impressions. Hold; no visible clicks. |
| `/blog/software-project-rescue-uk` | Supporting category/link/CTA revision | 8 Sep 2026 | 15 Sep (NOT VERIFIED) | 22 Sep (captured 25 Sep; GSC through 22 Sep) | 6 Oct (captured 9 Oct; GSC through 6 Oct) | On Google/indexed; one valid Breadcrumbs item (25 Sep) | Yes — rescue service and assessment CTA verified at release; not rechecked 9 Oct | `11a5ac0`; production deploy `6aa00c8e8bd2f90008cc6c6a` at `2f18a39` | 28-day: 53 impressions, 0 clicks, 0% CTR, avg position 25.9; prior 28 days 7 impressions, position 24.4. Protect; inspect intent/snippet later, but no CTR conclusion at this volume. |
| `/blog/can-a-new-company-maintain-software-it-did-not-build` | New support-takeover buyer article | 11 Sep 2026 | 18 Sep (NOT VERIFIED) | 25 Sep (captured 25 Sep; GSC through 22 Sep only) | 9 Oct NOT VERIFIED (GSC only through 6 Oct: 26 elapsed days) | Discovered – currently not indexed in last URL inspection; sitemap recognized; no crawl date; no indexing request | Yes — support-preselected enquiry CTA verified at release; not rechecked 9 Oct | `596bd6a`; production deploy `6aa3ded37934dd0008b0273d` | Recheck after GSC is complete through 9 Oct or later; do not call a 26-day window a full 28-day cohort. |
| `/services/application-support-maintenance` | New commercial support service | 14 Sep 2026 | 21 Sep (captured 25 Sep; late) | 28 Sep (captured 28 Sep; data through 25 Sep, 12 calendar dates incl. publication) | 12 Oct | On Google/indexed; one valid Breadcrumbs item (28 Sep) | Yes — live support CTA, homepage card, parent/article link and sitemap verified at release; not rechecked 28 Sep | `391212f`; production deploy `6aa7c66397876156ed30ef9f` | Hold; 4 impressions, 0 clicks, avg position 69 for 14–25 Sep; incomplete 14 elapsed days and query rows partial |

## Material Change Log

| Date/time and timezone | Asset | Change | Reason/evidence | Owner | Commit/deploy | Next comparable date |
|---|---|---|---|---|---|---|
| 7 Sep 2026 BST | Measurement foundation | Captured Week 01 source configuration, baseline refresh and data-quality risks; no external setting was changed. | Programme start | ibrahim uylas | Local documentation only | 11 Sep recheck; Day 30 formal readout |
| 7 Sep 2026 21:44 BST | Private lead ledger | Created and visually verified the private native Google Sheet `DuniaOps Organic Lead Ledger`; controlled fields and formulas contain no prospect PII. Deleted the temporary import copy after conversion. | Approved qualification source of truth | ibrahim uylas | Private Drive / no public deployment | Weekly case review; Day 30 formal readout |
| 7 Sep 2026 21:54 BST | GA4 property and key event | Changed reporting prospectively to United Kingdom time and enabled `generate_lead` as a key event. GA4 required business size and goal, recorded as `Small — 1–10 employees` and `Generate leads`; industry/currency were unchanged. | Align future reporting and expose the approved lead event | ibrahim uylas | GA4 Admin | Use latest complete prior day; review at Day 30 |
| 7 Sep 2026 BST | Enquiry measurement | Prepared privacy-safe form/event taxonomy and dedicated rescue, support and custom-software choices locally; no deploy. | Make future tests and service attribution distinguishable without PII | ibrahim uylas | Local release candidate `11a5ac0`; no deployment | Register GA4 definitions and validate after authorised Week 02 deploy |
| 8 Sep 2026 BST | Week 02 trust and rescue assets | Prepared `/about`, `/services/software-project-rescue`, homepage/navigation/sitemap integration and the rescue-article CTA as a validated publication candidate. | Create a credible trust path and a distinct commercial rescue destination | ibrahim uylas | Local release candidate `11a5ac0`; no deployment | Record actual live date, then schedule 7/14/28-day observations |
| 8 Sep 2026 14:24 BST | Week 02 trust and rescue assets | Published the About page, Project Rescue service, homepage/navigation/sitemap integration, rescue-article links and production enquiry taxonomy. | Explicit production approval after release-readiness PASS | ibrahim uylas | Netlify production deploy `6aa00c8e8bd2f90008cc6c6a`; commit `2f18a39` | 15 Sep / 22 Sep / 6 Oct |
| 8 Sep 2026 14:31 BST | GA4 taxonomy and Week 02 indexability | Registered four event-scoped GA4 custom dimensions; inspected the two new URLs and the revised rescue article in Search Console. New URLs passed live indexability tests; the article was indexed. No request-indexing action or form submission was made. | Establish prospective classification and capture the first post-publication state without manufacturing a lead | ibrahim uylas | GA4 Admin and Search Console; no repository deployment | Approved labelled test, then 15 Sep cohort check |
| 8 Sep 2026 15:14 BST | Project enquiry validation UX | Replaced browser-native validation popovers with an accessible in-card summary, contextual field errors, first-error focus and correction-aware clearing. Invalid attempts are stopped before lead analytics; native validation remains the no-JavaScript fallback. Live empty-form and invalid-email checks passed without submitting or queuing a lead. | Improve conversion clarity and consistency without changing the approved taxonomy or creating synthetic outcome data | ibrahim uylas | Commit `bd83f6d`; Netlify production deploy `6aa0183ec62a1400082c46fc` | 15 Sep cohort and conversion-path check |
| 8 Sep 2026 15:37 BST | Thank-you conversion page | Expanded the confirmation layout with a clearer response expectation, three-step next-action path and contact alternatives; corrected the page shell so the footer remains at the viewport bottom on tall screens. | Reduce post-submit uncertainty and remove the visually empty page state | ibrahim uylas | Commit `3a9c663`; Netlify production deploy `6aa01da4a0aa140008047269` | 15 Sep cohort and conversion-path check |
| 11 Sep 2026 BST | Friday measurement recheck | Confirmed the retained 1 September submission as a test, added one privacy-safe controlled row to the private ledger, resolved the Netlify summary timestamp as spam activity and rechecked GA4 taxonomy coverage. GA4 showed five `generate_lead` events from two users for 14 Aug–10 Sep: four legacy `(not set)` events and one v2 `false/home/ai` event; no labelled `true` event. | Close Week 01 data-quality carry-over without inflating lead counts | ibrahim uylas | Netlify Forms, GA4 and private Google Sheet; local documentation update | Labelled test after action-time approval; first cohort 15 Sep |
| 11 Sep 2026 11:10 BST | Labelled form measurement test | Submitted one synthetic Project Rescue enquiry after action-time approval. Netlify verified `project_enquiry_v2 / rescue / rescue / true`; GA4 Realtime showed one `generate_lead` and the same parameter values; the private ledger was updated and visually checked. | Prove the privacy-safe conversion taxonomy end to end without manufacturing a business lead | ibrahim uylas | Netlify Forms, GA4 Realtime and private Google Sheet; no repository deployment | Retention review 9 Oct; first cohort 15 Sep |
| 11 Sep 2026 11:58 BST | Support-takeover buyer article | Published the original inherited-software maintenance guide with a unique 1200×630 image, primary NCSC/ICO sources, generated blog/home/RSS/sitemap/redirect outputs and a support-preselected enquiry CTA. | Answer the feasibility question separately from the forthcoming commercial service page | ibrahim uylas | Commit `596bd6a`; Netlify production deploy `6aa3ded37934dd0008b0273d` | 18 Sep / 25 Sep / 9 Oct |
| 14 Sep 2026 BST | Programme record reconciliation | Replaced the stale planned article date/state with actual publication evidence and recovered the thank-you deployment identifier. No analytics, Search Console, form, publication or deployment state was changed. | Keep cohort comparisons and change attribution evidence-based | ibrahim uylas | Repository documentation only | Week 02 first cohort 15 Sep; support article first cohort 18 Sep |
| 14 Sep 2026 BST | Support-takeover article index observation | Search Console URL Inspection reported `URL is unknown to Google`, not indexed, no last crawl and no referring sitemap detected. The canonical URL was independently confirmed in the live sitemap; no live test or indexing request was submitted. | Capture the initial state three days after publication without manufacturing an indexing action or treating normal discovery delay as failure | ibrahim uylas | Search Console and live sitemap; no external mutation or deployment | Recheck at the 7-day observation on 18 Sep |
| 14 Sep 2026 BST | Application Support commercial parent | Approved the operating boundaries and implemented a validated local service-page release candidate with homepage placement, support-preselected CTA, schema, reciprocal article/Rescue/DevOps/About/Consultancy links, sitemap/redirect integration and automated release checks. Desktop and 390×844 mobile checks passed, with no browser-console errors. | Complete the missing decision-stage parent without duplicating the practical takeover article or making unsupported SLA promises | ibrahim uylas | Local repository only; no commit or deployment | Visual approval and production release; set cohort dates from actual live date |
| 14 Sep 2026 BST | Application Support commercial parent | Published the approved service page, homepage placement, support-preselected CTA, reciprocal links and generated blog surfaces. Production verification confirmed HTTP 200 for service, homepage, article and sitemap; canonical, parent/article link and CTA route were present. | Complete the missing decision-stage parent and make the support cluster discoverable without unsupported operational promises | ibrahim uylas | Commit `391212f`; Netlify production deploy `6aa7c66397876156ed30ef9f` | 21 Sep / 28 Sep / 12 Oct |
| 25 Sep 2026 11:48 BST | Week 02 14-day and Week 03 support-cluster observation | Read Search Console URL Inspection/performance, GA4 Traffic Acquisition, the Netlify aggregate form overview and only the private lead-ledger Overview. Recorded low-volume page metrics, current indexing states, GA4's lack of a Google/organic source row, and zero qualified organic leads; no PII was accessed, no indexing action was submitted and no external state was changed. Search Console performance was current through 22 Sep; GA4 through 24 Sep. | Complete overdue cohort observations without claiming unavailable Search Console dates or misclassifying generic events/submission totals | ibrahim uylas | Read-only external checks; repository documentation only | Service 14-day 28 Sep; Week 02 28-day 6 Oct; article 28-day 9 Oct; service 28-day 12 Oct |
| 28 Sep 2026 BST | Week 02 retrospective 7-day GSC reconstruction | Read exact page-filter performance for 8–15 Sep: About 0 impressions/0 clicks; Rescue service 0/0; Rescue article 16/0, 0% CTR, avg position 24.3. Current source freshness was through 25 Sep. Historical URL state, GA4, lead and CTA/form state were not reconstructed; overall checkpoint remains NOT VERIFIED. | Recover only source-supported historic Search Console performance without backfilling absent evidence | ibrahim uylas | Read-only Search Console; repository documentation only | Week 02 28-day check 6 Oct |
| 28 Sep 2026 BST | Application Support 14-day GSC checkpoint and Week 04 intent gate | Read Application Support service exact-page metrics for 14–25 Sep (4 impressions/0 clicks/0% CTR/avg position 69; partial visible query rows) and URL Inspection (indexed; one valid Breadcrumbs item). Read DevOps page exact-filter 3-month data 20 Jul–25 Sep (373 impressions/1 click/0.3% CTR/avg position 57.6) and query rows. Froze the Kubernetes consultant vs permanent hire article intent; no indexing action, deploy or publication. | Complete the due cohort with explicit freshness limits and select one asset from current evidence | ibrahim uylas | Read-only Search Console; repository documentation only | Application Support service 28-day 12 Oct; article 28-day 9 Oct; Week 04 first GSC checks 8 Oct |
| 9 Oct 2026 10:47 BST | Day-30 GSC and Week 02 28-day cohort close | Search Console Web 9 Sep–6 Oct vs 12 Aug–8 Sep: 384/4/1.0%/37.8 vs 403/2/0.5%/53.0 (impressions/clicks/CTR/position). Captured exact 28-day page filters: About 13/0, Rescue service 13/0, Rescue article 53/0; the Rescue article position was 25.9 vs 24.4. Google last updated 19.5 hours before reading. Also inspected the Custom Software service: indexed state `Discovered – currently not indexed`, sitemap found, no crawl/referring page; live URL test says available to Google/indexable with one Breadcrumbs item. At this 10:47 capture, no indexing request had yet been submitted; a separate 11:37 BST follow-up below records Google's queue acknowledgement. | Close overdue Week 02 GSC check and identify the next indexing blocker without over-claiming results | ibrahim uylas | Read-only Search Console at 10:47; indexing request separately submitted at 11:37 | Recheck custom page discovery after 12 Oct; support article 28-day only after full data through 9 Oct; Application Support 28-day 12 Oct |
| 9 Oct 2026 BST | Day-30 GA4 direction, Netlify aggregate and test retention | Traffic Acquisition, Europe/London, 11 Sep–8 Oct: 59 sessions, 35 engaged (59.32%), 22-second average engagement, 406 events and 3 key events. Google/organic: 5 sessions, 3 engaged (60%), 10 seconds, 38 events, 1 key event. Previous-period comparison omitted because it crosses the 7 Sep timezone change. Private Sheet Overview last updated 11 Sep, showing 0 qualified, 0 unresolved and 2 tests. Read-only Netlify aggregate says 4 submissions; latest timestamp 9 Oct 06:16 UTC, but verified/spam status is unavailable. No individual submissions or PII read. Decision: retain the labelled 11 Sep test; no Netlify or Sheet deletion/edit. Current qualified-organic count remains NOT VERIFIED; Ibrahim must privately classify the latest submission today. | Refresh consented behaviour, detect inbound activity and make a non-destructive retention decision without overstating the KPI | ibrahim uylas | Read-only GA4, Netlify aggregate and private Overview; local documentation only | Same-day private classification; no PII in repository |
| 9 Oct 2026 BST | Aggregate Netlify submission freshness check | Read-only Netlify project/form summary for `duniaops` / `project-enquiry`: total `submission_count=4`, latest submission timestamp `2026-10-09T06:16:22Z` (07:16 BST). The aggregate does not expose verified/spam status or qualification. No submission rows, message content or PII were opened. Treat the latest submission as unclassified; Ibrahim must review it privately in Netlify and update controlled fields in the access-restricted ledger by 9 Oct. Do not call it an organic or qualified lead until verified and attributed. | Detect current inbound activity without exposing enquiry data or inflating the lead KPI | ibrahim uylas | Read-only Netlify aggregate; no external mutation | Same-day private classification; no PII in Git |
| 9 Oct 2026 11:37 BST | Custom Software service indexing request | Search Console URL Inspection for `https://www.duniaops.com/services/custom-software-development` reported the URL unknown to Google/not indexed. Submitted one indexing request; Google confirmed it was added to the priority crawl queue. The request is not proof of crawl or indexation. No other Search Console state was changed. | Prompt discovery of the newly published commercial service without treating queue acceptance as an SEO outcome | ibrahim uylas | Search Console; one indexing request; no deployment | Recheck URL Inspection and indexing after 12 Oct; record actual state only |
| 9 Oct 2026 11:37 BST | Netlify submission review access blocker | Opened the `duniaops` project Forms page and signed in, but the individual submissions UI returned a page-not-found/no-permission message. The connected Netlify summary exposed only aggregate count 4 and latest timestamp 07:16 BST, not verified/spam status or qualification. No individual record or PII was read; private Sheet was not edited. Status/source/channel and Day-30 qualified-organic count remain NOT VERIFIED. | Preserve accurate lead attribution and privacy rather than infer from aggregate activity | ibrahim uylas | Netlify aggregate read; connected UI account lacks form-submission access; no ledger mutation | Ibrahim to use an authorised Netlify account, privately classify and update restricted ledger by 12 Oct |
| 12 Oct 2026 | Week 06 AI intent and 28-day Search Console read | Search Console Web, read 12 Oct; latest data through 10 Oct. Site 13 Sep–10 Oct: 380 impressions, 3 clicks, 0.8% CTR, position 39. AI service exact page: 46 impressions, 0 clicks, 0% CTR, position 57.4. Visible page queries: `ai development services london` 11; `ai software development service` 8; `ai software development services` 7; `ai software development consultancy` 6; three lower-volume queries. Small sample, used only to separate service intent from method and decision-guide intent. | Freeze the W06 buyer-intent split and baseline without claiming demand or causality | ibrahim uylas | Read-only Search Console; local Spec 009 update | W06 service/article cohorts from actual publication; source/claim review before 15 Oct publish gate |
| 12 Oct 2026 | Application Support and support-takeover cohort follow-up | Search Console 13 Sep–10 Oct exact-page filters: Application Support service 44 impressions, 0 clicks, 0% CTR, average position 72; because the page went live 14 Sep, current data contains only 27 live calendar dates and is not a complete 28-day cohort. Support-takeover article filter: 0 impressions, 0 clicks for the latest 28-day report. URL Inspection remains `Discovered – currently not indexed`, no crawl; sitemap is detected and Google reports a Rockimals referring URL, which returned HTTP 404 on 12 Oct. | Record the overdue evidence with source freshness and separate confirmed facts from possible causes | ibrahim uylas | Read-only Search Console and public HTTP check; no indexing request | Recheck service once data includes 11 Oct or later; investigate/refine the broken cross-site reference without assuming causality |
| 12 Oct 2026 | Custom Software URL discovery recheck | Search Console URL Inspection still reports `URL unknown to Google`, no referring sitemap/page/crawl; live test says indexable and detects one valid Breadcrumbs item. Repository `sitemap.xml` includes the canonical URL and the current production deploy is on the commit containing it. One indexing request was already accepted 9 Oct; no repeat request was sent. | Escalate the mismatch between deployed sitemap and Google's discovery report before optional content | ibrahim uylas | Read-only Search Console, repository and Netlify deployment metadata | Investigate submitted sitemap/fetch and internal-link path by 13 Oct; recheck only after meaningful discovery changes or natural recrawl |
| 12 Oct 2026 | Netlify form aggregate freshness check | Read-only `duniaops` project summary: `project-enquiry` has 4 submissions; latest activity `2026-10-12T13:42:52Z`. Aggregate does not distinguish verified, spam, source/channel or qualification. No individual row or PII was opened. Private lead Overview was not changed; qualified-organic count remains NOT VERIFIED. | Refresh activity awareness without exposing customer details or overstating the business KPI | ibrahim uylas | Read-only Netlify connector; no external or private-ledger mutation | Ibrahim to classify privately through an authorised account and update restricted ledger by 13 Oct |
| 12 Oct 2026 | W05 cost article publication reconciliation | Source `content/blog/bespoke-software-development-cost-uk.md`, `draft: false`; unique image and generated outputs are in commit `8c678cb`. Netlify current production deployment `6acc27c06af9a70008475782` is ready on that commit, published 12 Oct 00:20 UTC; public article returned content on 12 Oct. Front matter displays 5 Oct. First production appearance earlier than 12 Oct is NOT VERIFIED; this was a user-authorised post-close third W05 asset, exceeding the planned weekly cap. | Correct stale draft/image blocker records and establish honest cohort timing | ibrahim uylas | Read-only repository, public URL and Netlify deployment metadata | Confirm earliest prior production deploy before finalising 7/14/28-day dates; provisionally use 19 Oct / 26 Oct / 9 Nov from first confirmed live date |
| 13 Oct 2026 | Application Support 28-day cohort freshness recheck | Search Console Web exact-page report still covers 13 Sep–10 Oct and was updated about 9 hours before the read: 44 impressions, 0 clicks, 0% CTR, average position 72. The service went live 14 Sep, so this is only 27 post-publication dates, not a complete 28-day cohort. | Do not label an incomplete page-age cohort as the 28-day result | ibrahim uylas | Read-only Search Console; no external mutation | Recheck 14 Oct only if the report includes 11 Oct or later; otherwise leave open |
| 13 Oct 2026 | Custom Software sitemap and discovery recheck | URL Inspection remains `URL unknown to Google`, with no referring sitemap/page/crawl. Read-only live test says available to Google and indexable, with one valid Breadcrumbs item. Submitted sitemap status is Success with 29 discovered pages; its last Google read was 6 Oct. Public sitemap returned HTTP 200 and contains the canonical service URL with `lastmod` 5 Oct; homepage links to it. No source omission was identified and the 9 Oct indexing request is already queued; no repeat request or sitemap submission was made. | Separate deployed technical validity from Google-discovery status; avoid redundant requests | ibrahim uylas | Read-only Search Console, public HTTP and repository inspection | Monitor for a natural sitemap reread/crawl; investigate again only after Google refreshes sitemap data or a material discovery change |
| 13 Oct 2026 | Support-takeover article index-state recheck | Search Console URL Inspection still says `Discovered – currently not indexed`, no crawl; the sitemap is detected and the reported `https://rockimals.duniaops.com/blog/can-a-new-company-maintain-software-it-did-not-build` referrer returns HTTP 404. No indexing request was submitted; cause remains NOT VERIFIED. | Keep a reported broken referrer separate from verified indexing causality | ibrahim uylas | Read-only Search Console and public HTTP check | Recheck after material source/discovery change or natural recrawl; do not alter canonical or create a replacement article to force indexing |
| 13 Oct 2026 | Netlify aggregate freshness and lead-classification access blocker | Read-only `duniaops` production deploy remains `6acc27c06af9a70008475782` (`ready`). `project-enquiry` aggregate remains 4 submissions, latest activity `2026-10-12T13:42:52Z`. Connector metadata does not expose individual verification, spam, source or qualification; no submission row/content/PII was opened and the private ledger was not edited. Qualified-organic count remains NOT VERIFIED. | Detect current activity without exposing enquiry data or treating aggregate volume as qualified pipeline | ibrahim uylas | Read-only Netlify metadata; authorised individual-submission access unavailable in this session | Ibrahim to use an authorised Netlify account and privately reconcile the restricted ledger; owner/date remains Ibrahim, 13 Oct (overdue until access is available) |
| 13 Oct 2026 07:40:41 UTC | W06 AI service/article production release | User-approved W06 AI service refresh and buyer article published through Netlify CLI to production deploy `6acde06d9e5f8ae9cf24f744` (ready; `commit_ref: null`). Sources: `services/ai-software-development.html`, `content/blog/ai-consultant-vs-ai-development-company.md`, image `assets/blog/ai-consultant-vs-ai-development-company-1200x630.jpg`; live article/service/image return HTTP 200, article canonical/date/image metadata and reciprocal service link confirmed; article is in blog index, homepage, RSS, sitemap and clean-URL redirect. No form submission or Search Console URL inspection/index request was made; conversion and post-release index state remain NOT VERIFIED. | Record exact first-live time and distinguish release evidence from subsequent traffic, indexing and conversion outcomes | ibrahim uylas | Netlify production deploy metadata plus read-only public HTTP checks; no Git commit ref | Page-age observations 20 Oct / 27 Oct / 10 Nov; reconcile deployed source with Git after explicit commit/push approval |
| 13 Oct 2026 09:31:30 UTC | W06 AI service visual revision | Added selected prototype-to-production image from `assets/ai-software-development-production.jpg` (1200×630, optimised JPEG) to `services/ai-software-development.html`; live deploy `6acdfa6d41201f0e27f28702` ready, `commit_ref: null`. Service and image return HTTP 200; versioned CSS loaded; desktop two-column and 390px mobile stacked layout verified with no horizontal overflow; browser console errors none. No form submission or Search Console URL inspection/index request was made; conversion and post-release index state remain NOT VERIFIED. | Observe qualified enquiries and Search Console impressions/CTR without attributing outcomes before sufficient data accrues | ibrahim uylas | Netlify deploy metadata; browser-rendered desktop/mobile checks and live HTTP responses | Existing service page-age checks remain 20 Oct / 27 Oct / 10 Nov; reconcile deployed source with Git after explicit commit/push approval |

## Open Decisions

- [x] Approve the access-restricted Google Sheet as the private lead-ledger location and create it outside this repository.
- [x] Privately confirm whether the in-window retained submission is a test. Confirmed 11 September and recorded in the restricted ledger without prospect PII.
- [x] Change GA4 reporting timezone from Turkey time to United Kingdom time after approval.
- [x] Configure `generate_lead` as a GA4 key event after approval.
- [x] Approve, deploy and verify the privacy-safe event/form taxonomy; production deployment completed 8 September.
- [x] Register event-scoped GA4 custom definitions for `service_category`, `landing_page_group`, `form_version` and `test_submission`; completed 8 September before any labelled test.
- [x] Authorise and run the prepared labelled end-to-end form test using synthetic details, the Project Rescue route and `measurement_test=1`. Completed 11 September; reviewed 9 October and decided to retain the controlled test record. No deletion was made.
- [ ] Confirm whether GA4 industry should move from `Jobs & Education` to an appropriate software/technology category and display currency from USD to GBP; neither was changed in Week 01.

## Update Rule

Every Friday and checkpoint update must include the capture date, exact source window, filter, metric grain, material caveat, decision and next comparison date. If a source cannot be verified, write `NOT VERIFIED`; never substitute a remembered number. All lead details remain private and are represented here only as aggregate counts and controlled classifications.

## Reconciliation update — 13 October 2026

- **Private lead outcome:** Netlify's verified-submissions list was reviewed and reconciled to the access-restricted `DuniaOps Organic Lead Ledger`. All four verified submissions are classified as measurement tests; the two July entries were owner-created test submissions. The private Overview now reports 0 qualified organic enquiries, 0 unresolved enquiries and 4 tests. This supersedes earlier aggregate-only/NOT VERIFIED notes, which remain accurate for their historical capture dates. No prospect PII or submission IDs are recorded in this repository; spam records were not changed or included in the verified count.
- **Attribution rule:** the four tests retain unknown acquisition channel; do not infer organic source from their route, the aggregate Netlify counter or the date. There is no qualified organic lead to follow up from the current verified set. Reconcile again only when new verified submissions arrive; owner Ibrahim Uylas.
- **W05-B cohort correction:** Netlify deploy history and route checks establish first production availability at 2026-10-09 15:39:15 UTC / 16:39:15 BST, deploy `6ac90a9431a9180008315a26`, commit `8c678cbf0c337b675107641e99522f9d9fb9c104`. The prior deploy returned HTTP 404; the confirmed deploy returns HTTP 200. Source `content/blog/bespoke-software-development-cost-uk.md`; live URL `https://www.duniaops.com/blog/bespoke-software-development-cost-uk`; front-matter displayed date remains 5 October. Owner/approver Ibrahim Uylas. Updated 7/14/28-day observations: 16 October / 23 October / 6 November. This replaces the provisional dates based on 12 October.
- **W06 measurement remains pending:** both W06 assets first served 13 October 07:40:41 UTC / 08:40 BST; retain 20 October / 27 October / 10 November observations. Post-publication Search Console URL state and conversion are NOT VERIFIED; do not report unavailable measurements as zero.

## Measurement close — 16 October 2026

| Capture | Asset / source | Exact observation | Status / decision | Owner / next date |
|---|---|---|---|---|
| 16 Oct 2026 | W05-B `content/blog/bespoke-software-development-cost-uk.md` → `https://www.duniaops.com/blog/bespoke-software-development-cost-uk`; first live 9 Oct 16:39 BST, deploy `6ac90a9431a9180008315a26`, commit `8c678cb` | Search Console Web, exact page, 7-day report last updated ~5.5 hours before read, data through 13 Oct: 0 impressions / 0 clicks / 0% CTR. URL Inspection: URL unknown to Google, no referring sitemap/page/crawl. Live URL test: available to Google and indexable. | PARTIAL / NOT VERIFIED as a full 7-day cohort: only five post-publication dates in performance data. No indexing request or sitemap resubmission. | Ibrahim Uylas; recheck 19 Oct when report includes 15 Oct or later. 14/28-day due 23 Oct / 6 Nov. |
| 19 Oct 2026 | W05-B `content/blog/bespoke-software-development-cost-uk.md` → `https://www.duniaops.com/blog/bespoke-software-development-cost-uk`; first live 9 Oct 16:39 BST, deploy `6ac90a9431a9180008315a26`, commit `8c678cb` | Search Console Web, exact page, 10–16 Oct (seven full calendar dates after the partial first-live date), last updated 3.5h before capture: 0 impressions / 0 clicks / 0% CTR / no average-position data. URL Inspection: `Discovered – currently not indexed`; sitemap and homepage listed, crawl `N/A`. Live test 14:07 BST: available to Google / page can be indexed; one valid Breadcrumbs item. | Scheduled 7-day performance check COMPLETE; indexation remains NOT DONE, cause not proven. No indexing request or sitemap resubmission. Do not infer no demand from this early cohort. | Ibrahim Uylas; 14/28-day due 23 Oct / 6 Nov. |
| 16 Oct 2026 | W06-A AI service `services/ai-software-development.html` → `https://www.duniaops.com/services/ai-software-development`; W06-B `content/blog/ai-consultant-vs-ai-development-company.md` → `https://www.duniaops.com/blog/ai-consultant-vs-ai-development-company`; first live 13 Oct 08:40 BST | Read-only URL Inspection: both “URL is on Google” / “Page is indexed”; one valid Breadcrumbs item each. Search performance data through 13 Oct is too early for the scheduled first 7-day cohort. No form submitted. | Indexing DONE; page-level performance cohort NOT DUE; conversion NOT VERIFIED. Source reconciled to `fb06c88` on `origin/main`; ready Netlify deploy `6ad16dbed6ce22019808a29b`. | Ibrahim Uylas; 7/14/28-day checks 20 Oct / 27 Oct / 10 Nov. |
| 16 Oct 2026 | W03-A `services/application-support-maintenance.html` → `https://www.duniaops.com/services/application-support-maintenance`; first live 14 Sep | Search Console Web, exact page, rolling 28 days 16 Sep–13 Oct: 51 impressions / 0 clicks / 0% CTR / average position 73.2. URL Inspection: indexed. | Recorded as a rolling-window observation, NOT an exact first-28-live-days cohort; no change justified from this small sample. | Ibrahim Uylas; include this window and caveat in programme review. |

**Change annotation:** this documentation reconciliation records read-only Search Console and Netlify observations; no external property, form, sitemap, indexing queue or production content was changed. The W05 7-day result must not be reported as complete until GSC data freshness reaches the full window.

## W07 Conversion Verification — 19 October 2026

One explicitly authorised synthetic DevOps enquiry was submitted through `https://www.duniaops.com/?service=devops_cloud&from=devops_cloud&measurement_test=1#contact` at 15:17 BST (14:17 UTC). Netlify's verified `project-enquiry` record showed `project_enquiry_v2`, `landing_page_group=devops_cloud`, `service_category=devops_cloud` and `test_submission=true`; the configured notification was received. GA4 Realtime showed one `generate_lead` and `test_submission=true`. The access-restricted `DuniaOps Organic Lead Ledger` now records one additional test with unknown acquisition channel and no prospect data: total 5 tests, 0 qualified organic enquiries and 0 unresolved. No submission ID, name, email or enquiry text is stored in this repository. The test is explicitly excluded from the customer-lead KPI. Source paths: `index.html` and `services/devops-and-cloud-consultancy.html`; live entry URL: `https://www.duniaops.com/?service=devops_cloud&from=devops_cloud&measurement_test=1#contact`; success URL: `https://www.duniaops.com/thank-you`; event date 19 October 2026; owner Ibrahim Uylas; annotation `W07 production conversion QA`; no site source or deployment changed. W07 7/14/28-day observations remain due 26 October / 2 November / 16 November. W06 conversion remains a separate NOT VERIFIED item due 20 October / 27 October / 10 November.

## W06 First Complete Seven-Date GSC Cohort — 22 October 2026

Read-only Google Search Console Web reports for exact page filters in property
`sc-domain:duniaops.com`, captured 22 October; each report said “Last update: 4
hours ago” and covered 14–20 October, the first seven complete calendar dates
after the partial first-live date on 13 October. AI service source
`services/ai-software-development.html` →
`https://www.duniaops.com/services/ai-software-development`: 39 impressions, 0
clicks, 0% CTR, average position 62.7. AI decision article source
`content/blog/ai-consultant-vs-ai-development-company.md` →
`https://www.duniaops.com/blog/ai-consultant-vs-ai-development-company`: 86
impressions, 0 clicks, 0% CTR, average position 78.5. These are small early
discovery signals, not evidence of lead or business impact. The service report
showed five queries; the article report showed 15. Both URLs were already
recorded as indexed by URL Inspection on 16 October. Owner Ibrahim Uylas;
annotation `W06 first complete seven-date GSC cohort`; source commit `fb06c88`,
production deploy `6ad16dbed6ce22019808a29b`. No account or site state changed.
Conversion remains NOT VERIFIED because no AI-prefilled form test or attributed
qualified enquiry was recorded. Next Search Console cohorts: 27 October / 10
November. Reconcile any genuine enquiry only through the existing private ledger.

## AI Visibility Sample — 20 October 2026

Applied `duniaops-seo-opportunities` to five corporate service intents. The
[assessment and exact ten-question set](../docs/ai-search-visibility-2026-10-20.md)
record fresh temporary-chat observations with ChatGPT Web search and the visible
Instant selector, captured 07:00–07:09 UTC (08:00–08:09 BST). Five final answers
were readable: 0/5 mentioned DuniaOps and 0/5 visibly linked to a DuniaOps URL.
Five response-loading failures are unavailable and excluded from the denominator;
other AI answer surfaces were not sampled. This is not a market-wide visibility
rate or a new qualified-lead observation.

The accompanying public HTML audits cover five service pages, About and seven
articles: all 13 returned HTTP 200 with matching canonicals and no observed
noindex directive. Actual AI crawler access and current search-engine indexing
were not established by those checks. Bing Webmaster Tools reached an account
selection screen after an initial service error; no site AI Performance report
was available. No GSC/GA4/private-ledger refresh, form test, indexing submission,
crawler-policy change or publication was performed.

Decision: retain the W08 proof/checklist plan, prioritise concrete permitted
evidence, and add a contextual Custom Software service-to-cost-guide link in a
future implementation. Keep existing indexing and conversion follow-ups open.
Owner: Ibrahim Uylas. Proposed repeat: 10 November, conditional on actual
publication/discovery progress; no automation was created.

## W05 14-day and W07 first-cohort read — 26 October 2026

All observations below are read-only Google Search Console Web reports for property `sc-domain:duniaops.com`, using exact page filters. Capture time: 26 October 2026; reports showed “Last update: 2.5 hours ago.” No form submission, indexing request, sitemap action or account setting was made.

| Asset / source → live URL | Exact window / evidence | Result | State / owner / next comparison |
|---|---|---|---|
| W05-B `content/blog/bespoke-software-development-cost-uk.md` → `https://www.duniaops.com/blog/bespoke-software-development-cost-uk`; first live 9 Oct 2026 16:39 BST; commit `8c678cb`; deploy `6ac90a9431a9180008315a26` | Search Console Web, exact page, 10–23 Oct; 14 calendar dates after excluding the partial first-live date | 0 impressions / 0 clicks / 0% CTR / no average-position data | 14-day performance read COMPLETE; URL Inspection 26 Oct: `Discovered – currently not indexed`, sitemap and homepage listed, crawl N/A. Prior live test 19 Oct said available/indexable. No request/resubmission. Owner Ibrahim Uylas; 28-day due 6 Nov; annotation `W05 14-day GSC observation`. |
| W07-A `content/blog/software-project-rescue-uk.md` → `https://www.duniaops.com/blog/software-project-rescue-uk`; revised/live 19 Oct; `c145541` / deploy `6ad600380c53a989007003c6` | Search Console Web, exact page, 19–25 Oct | 1 impression / 0 clicks / 0% CTR / position 59; visible query `software project rescue` (1) | First post-revision early cohort; partial first publication date; not impact evidence. Indexed per URL Inspection 19 Oct. Owner Ibrahim Uylas; next 14/28-day observations 2 Nov / 16 Nov; annotation `c145541`. |
| W07-B `content/blog/when-to-hire-devops-consultancy-uk.md` → `https://www.duniaops.com/blog/when-to-hire-devops-consultancy-uk`; revised/live 19 Oct; `c145541` / deploy `6ad600380c53a989007003c6` | Search Console Web, exact page, 19–25 Oct | 5 impressions / 0 clicks / 0% CTR / position 29.6; visible rows: `devops consultancy` (3), `devops consulting uk` (1), `devops consultant` (1) | First post-revision early cohort; not impact evidence. Indexed per URL Inspection 19 Oct. Owner Ibrahim Uylas; next 14/28-day observations 2 Nov / 16 Nov; annotation `c145541`. |
| W07 supporting service `services/devops-and-cloud-consultancy.html` → `https://www.duniaops.com/services/devops-and-cloud-consultancy`; contextual proof link revised 19 Oct; `c145541` / deploy `6ad600380c53a989007003c6` | Search Console Web, exact page, 19–25 Oct | 39 impressions / 0 clicks / 0% CTR / position 63.2; visible query rows: `devops consulting services in uk` (13), `devops consultancy` (12), `cloud devops services uk` (9), `devops consultancy uk` (1), `kubernetes consulting uk` (1) | First post-revision early cohort; not impact evidence. Indexed per URL Inspection 19 Oct. Owner Ibrahim Uylas; next 14/28-day observations 2 Nov / 16 Nov; annotation `c145541`. |

**Interpretation:** the W07 volumes are small and the first observation includes only a short post-change period. Keep current intent and copy; do not attribute movement to the revision, infer leads from impressions, or rewrite based on one cohort. The W05 zero-signal result is not an explanation for the indexing state. Continue to monitor natural discovery; no repeated indexing request is justified by this evidence alone.

## W06 14-day GSC cohort — 27 October 2026

Read-only Google Search Console Web reports for property `sc-domain:duniaops.com`, exact page filters, captured 27 October. Both reports said “Last update: 4 hours ago” and covered 14–27 October (14 complete calendar dates after excluding the partial 13 October first-live date).

| Asset / source → live URL | 14-day result | Status / owner / next comparison |
|---|---|---|
| W06-A `services/ai-software-development.html` → `https://www.duniaops.com/services/ai-software-development`; first live 13 Oct 2026 08:40 BST | 112 impressions / 0 clicks / 0% CTR / average position 68.4 | Cohort captured; early discovery signal only. Owner Ibrahim Uylas; 28-day due 10 Nov; annotation `W06 14-day GSC cohort`; source `fb06c88` / deploy `6ad16dbed6ce22019808a29b`. |
| W06-B `content/blog/ai-consultant-vs-ai-development-company.md` → `https://www.duniaops.com/blog/ai-consultant-vs-ai-development-company`; first live 13 Oct 2026 08:40 BST | 164 impressions / 0 clicks / 0% CTR / average position 78.7 | Cohort captured; 19 queries reported, first 10 visible; no lead or impact inference. Owner Ibrahim Uylas; 28-day due 10 Nov; annotation `W06 14-day GSC cohort`; source `fb06c88` / deploy `6ad16dbed6ce22019808a29b`. |

Conversion remains NOT VERIFIED; no AI-prefilled form test was submitted and GSC cannot attribute qualified leads. No indexing request, copy change, or external account setting was made.

## Week 09 Monday cohort and index-state update — 2 November 2026

All Search Console reads used property `sc-domain:duniaops.com`, Web search, exact-page filters. The Performance report showed its latest complete date as 31 October and “Last update” about 3–3.5 hours before capture. Consequently, the due 14/28-day dates are not yet complete through 1 November; record these as partial and refresh on 4 November. No indexing request, sitemap resubmission, form submission or account change was made.

| Asset / source → live URL | Exact window / evidence | Result | State / owner / next comparison |
|---|---|---|---|
| W04-B `content/blog/kubernetes-consultant-or-permanent-hire-uk.md` → `https://www.duniaops.com/blog/kubernetes-consultant-or-permanent-hire-uk`; first live 5 Oct; annotation `d89566f` | Search Console Web, exact page, 5–31 Oct (27 of 28 calendar dates); report last updated ~3h before capture | 112 impressions / 0 clicks / 0% CTR / average position 31.6 | PARTIAL, one data date pending; no impact inference. Owner Ibrahim Uylas; refresh 4 Nov. |
| W05-A `services/custom-software-development.html` → `https://www.duniaops.com/services/custom-software-development`; first live 5 Oct; annotation `d89566f` | Search Console Web, exact page, 5–31 Oct (27 of 28 calendar dates); report last updated ~3.5h before capture | 13 impressions / 0 clicks / 0% CTR / average position 76.7 | PARTIAL. URL Inspection 2 Nov: indexed, one valid Breadcrumbs item. Owner Ibrahim Uylas; refresh 4 Nov. |
| W07-A `content/blog/software-project-rescue-uk.md` → `https://www.duniaops.com/blog/software-project-rescue-uk`; revised 19 Oct; `c145541` / deploy `6ad600380c53a989007003c6` | Search Console Web, exact page, 19–31 Oct (13 of 14 dates); report last updated ~3h before capture | 1 impression / 0 clicks / 0% CTR / position 59.0 | PARTIAL; owner Ibrahim Uylas; refresh 4 Nov; low volume does not justify a change. |
| W07-B `content/blog/when-to-hire-devops-consultancy-uk.md` → `https://www.duniaops.com/blog/when-to-hire-devops-consultancy-uk`; revised 19 Oct; `c145541` / deploy `6ad600380c53a989007003c6` | Search Console Web, exact page, 19–31 Oct (13 of 14 dates); report last updated ~3h before capture | 8 impressions / 0 clicks / 0% CTR / position 22.4 | PARTIAL; owner Ibrahim Uylas; refresh 4 Nov; low volume does not justify a change. |
| W07 supporting service `services/devops-and-cloud-consultancy.html` → `https://www.duniaops.com/services/devops-and-cloud-consultancy`; link revision 19 Oct; `c145541` / deploy `6ad600380c53a989007003c6` | Search Console Web, exact page, 19–31 Oct (13 of 14 dates); report last updated ~3h before capture | 73 impressions / 0 clicks / 0% CTR / position 62.0 | PARTIAL; owner Ibrahim Uylas; refresh 4 Nov; low volume does not justify a change. |

### URL Inspection and live tests — 2 November 2026

- W03-B `content/blog/can-a-new-company-maintain-software-it-did-not-build.md` → `https://www.duniaops.com/blog/can-a-new-company-maintain-software-it-did-not-build`: Google Index says `URL unknown to Google`, no referring sitemap/page reported. Live URL test at 10:31 GMT says available to Google and indexable; one valid Breadcrumbs item. Public sitemap contains the exact canonical URL. Cause NOT VERIFIED; owner Ibrahim Uylas, diagnose/recheck 4 Nov. No indexing request.
- W05-B `content/blog/bespoke-software-development-cost-uk.md` → `https://www.duniaops.com/blog/bespoke-software-development-cost-uk`: Google Index says `URL unknown to Google`, no referring sitemap/page reported. Live URL test at 10:30 GMT says available to Google and indexable; one valid Breadcrumbs item. Public sitemap contains the exact canonical URL. Cause NOT VERIFIED; owner Ibrahim Uylas, 28-day performance cohort due 6 Nov and discovery recheck 4 Nov. No indexing request.
- W05-A `services/custom-software-development.html` → `https://www.duniaops.com/services/custom-software-development`: Google Index now says indexed and reports one valid Breadcrumbs item. This supersedes the 13 October `URL unknown` snapshot; no indexing request was made.
- W08-A `/work/fragmented-application-estate-modernisation` and W08-B `/resources/software-project-handover-checklist`: Google Index says `URL unknown to Google` on 2 Nov. Both first went live 29 Oct and their first scheduled performance check is 5 Nov; do not interpret this as a fault or request indexing solely from this four-day snapshot.

The W07 observations are small early signals, not evidence of impact. Preserve first-live 7/14-day gaps for W04 as `NOT VERIFIED`; these historical reads cannot be reconstructed from current windows. Day-60 rolling program windows, GA4, qualified-lead ledger reconciliation and final-30-day priority decision remain scheduled for 5 November.

## Continuation verification and cohort preparation — 2 November 2026

- **Fresh private-source read:** the connected native Sheet's `Overview!A4:B8` and controlled fields in `'Lead Ledger'!C4:K12` were read again during this continuation. Overview still shows 5 tests, 1 unresolved enquiry, 0 qualified and 0 qualified-organic enquiries. The genuine record remains `unresolved / insufficient_evidence`, `non_organic`, owner Ibrahim Uylas, next action `reply`, last updated 2 November 10:49 UTC. The template is explicitly excluded by the Overview formulas; it is not a sixth test. No private identifier, message or referrer was copied into Git; no Sheet or Netlify record was changed. Ibrahim's private fit review and appropriate reply remain due today, 2 November; neither is completed by this read.
- **Evidence boundary:** the GSC/GA4/HTTP/canonical/sitemap and link observations above remain the earlier 2 November captures, not additional live checks in this continuation. The Netlify verified-submission list was not recounted. The fresh lead result is the Sheet's current classification, not proof that no newer submission exists outside it. Reconcile the verified list again at the 5 November gate.
- **Timezone correction from fresh deploy metadata:** read-only Netlify reads confirm `6ae35aaf6ef383d164041aec`, commit `4134796`, published `2026-10-29T14:39:59.902Z`; visual deploy `6ae35d1d91090e885022637f`, commit `5a0b0b9`, published `2026-10-29T14:50:21.568Z`; both report `ready`. Europe/London was GMT on 29 October, so the earlier 15:39/15:50 BST conversions were one hour wrong. Specs 003/011/012/019 now use 14:39:59 / 14:50:21 GMT. The 2 November live-test clock labels are likewise GMT, not BST; their stored clock values are preserved. No publication date, deployment or observation due date changed. GSC report dates retain their own source boundary.

### Frozen read instructions for the next checkpoints

These are planned reads, not new measurements. Owner for every row: Ibrahim Uylas. Use GSC Web, exact canonical page, and record capture time, latest complete date, report freshness, impressions, clicks, CTR, position and URL Inspection separately. For the five partial legacy reads, first refresh the original intended date range; label its publication/revision-day inclusion. If collecting the first full daily cohort, store it as a separate observation with the dates below. Do not silently replace one with the other or call a source-complete legacy range 28/14 full post-live days. The partial first-live/revision date is excluded from the full daily ranges.

| Asset / checkpoint | Planned full daily post-live/revision range | Legacy refresh, due date and handling |
|---|---|---|
| W04-A DevOps service, 28 days from 7 Oct release | 8 Oct–4 Nov | Observe 4 Nov; if the complete source ends before 4 Nov, record PARTIAL with actual coverage. Recheck at 5 Nov gate and 6 Nov if still delayed. Do not substitute its 19 Oct link-revision cohort. |
| W04-B Kubernetes article and W05-A Custom Software service, 28 days from 5 Oct | 6 Oct–2 Nov, separately for each URL | Refresh legacy 5 Oct–1 Nov on 4 Nov. This includes the partial publication date. Keep the two new full-daily observations distinct from the legacy comparison. |
| W07 Rescue article, DevOps guide and supporting DevOps service, 14 days from 19 Oct revision | 20 Oct–2 Nov, separately for all three URLs | Refresh legacy 19 Oct–1 Nov on 4 Nov; label revision-day inclusion. No claim of impact from the small sample. |
| W05-B cost article, 28 days from 9 Oct | 10 Oct–6 Nov | First scheduled observation 6 Nov; the whole range may still be unavailable that morning. Record PARTIAL and recheck 9 Nov if needed. |
| W06 AI service and comparison article, 28 days from 13 Oct | 14 Oct–10 Nov | Observe 10 Nov; delayed dates stay PARTIAL. Recheck 12 Nov if needed; conversion remains separate. |
| W08 proof and checklist, 7/14/28 days from 29 Oct | 30 Oct–5 Nov / 30 Oct–12 Nov / 30 Oct–26 Nov | Observe 5 / 12 / 26 Nov, separately for each URL. If source data is delayed, retain PARTIAL and recheck at the next 6 / 13 / 27 Nov Friday run; carry any further delay explicitly. |

For programme rolling windows on 5 November, derive both adjacent 28-day ranges from each source's actual complete end date `T`. GA4 uses its latest complete prior day in Europe/London; GSC uses its own complete date. Never assume the same cut-off. Domain-property totals include product subdomains; use exact corporate-page/query evidence for the Week 10–12 decision. Keep qualified organic leads separate from GA4 events, and keep all missing data PARTIAL or NOT VERIFIED.

- **Automation evidence:** the update of legacy `weekly-article-publishing-reminder` failed because the app reported that it no longer existed; its local file also disappeared. After explicit user approval to restore one automation, `duniaops-seo-60-30-takip` was created ACTIVE and its saved configuration was read back. It retains Monday/Friday 09:00 runs through 11 December and adds 4/5/10/12/26 November at 09:00 Europe/London; 6 November is the existing Friday occurrence. It is read-only, suppresses unchanged non-actionable reports, and does not send customer messages. Reminder registration is not execution of the measurement. See Spec 012 for the remaining gate checklist.

## Week 09 Wednesday GSC refresh and discovery diagnosis — 4 November 2026

**Source:** connected Search Console UI, property `sc-domain:duniaops.com`, Web search, exact canonical page filters, morning capture 4 November; reports said `Last update: 4 hours ago`. The W04-A Days table and chart extend through 3 November; the requested 4 November date is absent. Record 3 November as the latest visible date, not an independently certified final-data cut-off. The fixed cohorts ending 1/2 November have all requested date coverage; normal GSC revisions remain possible. No GA4 refresh occurred in this check. Owner: Ibrahim Uylas.

Source/live/release mappings remain the Spec 019 register: W04-B `content/blog/kubernetes-consultant-or-permanent-hire-uk.md` (5 Oct, `d89566f`); W05-A `services/custom-software-development.html` (5 Oct, `d89566f`); W04-A `services/devops-and-cloud-consultancy.html` (7 Oct, `350dc6f`); W07-A `content/blog/software-project-rescue-uk.md`, W07-B `content/blog/when-to-hire-devops-consultancy-uk.md` and supporting service `services/devops-and-cloud-consultancy.html` (19 Oct link/content revision, `c145541` / deploy `6ad600380c53a989007003c6`). Each URL is listed in the following observations; no source or first-live date changed today.

### Legacy refresh — preserve publication/revision-day inclusion

| Asset / canonical URL | Exact range | Impressions | Clicks | CTR displayed | Average position | State |
|---|---|---:|---:|---|---:|---|
| W04-B `https://www.duniaops.com/blog/kubernetes-consultant-or-permanent-hire-uk` | 5 Oct–1 Nov | 116 | 0 | 0% | 30.8 | All 28 dates captured; includes publication date, not 28 full post-live days |
| W05-A `https://www.duniaops.com/services/custom-software-development` | 5 Oct–1 Nov | 14 | 0 | 0% | 77.5 | All 28 dates captured; includes publication date |
| W07-A `https://www.duniaops.com/blog/software-project-rescue-uk` | 19 Oct–1 Nov | 1 | 0 | 0% | 59.0 | All 14 dates captured; includes revision date |
| W07-B `https://www.duniaops.com/blog/when-to-hire-devops-consultancy-uk` | 19 Oct–1 Nov | 10 | 0 | 0% | 18.7 | All 14 dates captured; includes revision date |
| W07 supporting service `https://www.duniaops.com/services/devops-and-cloud-consultancy` | 19 Oct–1 Nov | 79 | 0 | 0% | 61.1 | All 14 dates captured; includes revision date |

These supersede only the incompleteness of the 2 November legacy reads. They do not overwrite those historical captures or demonstrate improvement caused by publication.

### Separate first-full-daily observations

| Asset | Exact range / intended daily coverage | Impressions | Clicks | CTR displayed | Average position | State / next read |
|---|---|---:|---:|---|---|---|
| W04-B, URL/source above | 6 Oct–2 Nov / 28 dates | 122 | 0 | 0% | 30.6 | Date coverage captured; include in 5 Nov Day-60 decision |
| W05-A, URL/source above | 6 Oct–2 Nov / 28 dates | 14 | 0 | 0% | 77.5 | Date coverage captured; include in 5 Nov decision |
| W07-A, URL/source above | 20 Oct–2 Nov / 14 dates | 0 | 0 | 0% (UI) | No position data (UI shows 0) | Date coverage captured; no CTR/position conclusion with zero impressions; 28-day checkpoint 16 Nov |
| W07-B, URL/source above | 20 Oct–2 Nov / 14 dates | 9 | 0 | 0% | 18.2 | Date coverage captured; 28-day checkpoint 16 Nov |
| W07 supporting service, URL/source above | 20 Oct–2 Nov / 14 dates | 76 | 0 | 0% | 60.5 | Date coverage captured; 28-day checkpoint 16 Nov |
| W04-A, same service URL; 7 Oct release cohort | Requested 8 Oct–4 Nov; actual 8 Oct–3 Nov / 27 of 28 dates | 140 | 0 | 0% | 63.1 | PARTIAL; Ibrahim rechecks 5 Nov, then 6 Nov if needed |

**Interpretation:** all observed page clicks remain zero. The W07 guide has only 9 impressions in the full-daily cohort; it does not meet the ledger's 50-impression snippet-work threshold despite position 18.2. W04-B has 122 impressions but average position 30.6, so a title rewrite is not automatically selected. The DevOps service remains mainly low-ranked. Retain copy until the 5 November query/page-age decision; do not infer lead outcomes or compare the legacy and full-daily windows as identical cohorts. Missing historical W04 7/14-day reads stay NOT VERIFIED.

### W03-B / W05-B discovery evidence

- **W03-B:** `content/blog/can-a-new-company-maintain-software-it-did-not-build.md` → `https://www.duniaops.com/blog/can-a-new-company-maintain-software-it-did-not-build`; first live 11 Sep, `596bd6a` / deploy `6aa3ded37934dd0008b0273d`. Google Index still says URL unknown, no referring sitemap/page, last crawl/canonicals N/A. Fresh live test at **4 Nov 09:27:15 GMT**, Google Inspection Tool smartphone: crawl allowed Yes, page fetch Successful, indexing allowed Yes, self-declared canonical correct, one valid Breadcrumbs item. Discovery is explicitly not checked by live tests. Root cause of the Google Index/discovery discrepancy remains NOT VERIFIED, not a diagnosed robots/canonical fault. Owner Ibrahim; recheck 5 Nov.
- **W05-B:** `content/blog/bespoke-software-development-cost-uk.md` → `https://www.duniaops.com/blog/bespoke-software-development-cost-uk`; first live 9 Oct 16:39 BST, `8c678cb` / deploy `6ac90a9431a9180008315a26`. Google Index now says **Discovered – currently not indexed**, with `https://www.duniaops.com/sitemap.xml` and homepage recognised; last crawl N/A. This supersedes the 2 Nov URL-unknown state: discovery is now reported, crawling/indexing is still pending. Fresh smartphone live test at **4 Nov 09:28:56 GMT**: crawl allowed Yes, fetch Successful, indexing allowed Yes, self-canonical correct, one valid Breadcrumbs item. Do not claim indexed. Owner Ibrahim; 28-day observation 6 Nov (10 Oct–6 Nov, PARTIAL if delayed; retry 9 Nov).
- **Sitemap and public evidence:** submitted `https://www.duniaops.com/sitemap.xml` is Success, last read 2 Nov, 33 discovered pages / 0 videos. Fresh GETs return HTTP 200 for both articles, their blog index, Support/Custom Software parents, both W08 pages, sitemap and robots.txt. Both article canonicals match; no robots-meta or X-Robots-Tag restriction is present. Public sitemap contains both exact canonicals; robots.txt allows `/` and declares that sitemap. Blog index links to both, Support service and handover checklist link to W03-B, and the articles link to each other. Thus neither is an orphan in this bounded sample; live reachability does not prove Google has crawled it.
- **Bounded gap / decision candidate:** the Custom Software service has no direct cost-article link in current live HTML or repository source, while the blog index/homepage already expose the article. A reciprocal commercial-parent link is a possible 5 Nov improvement, not an established cause of Google's crawl choice. No site source was changed, no sitemap resubmitted and no indexing request made. Prioritise the unresolved W03 discovery/crawl issue before optional content.

### W08 / private-source boundaries

Mobile layout and actual screen-reader runtime are separate: the responsive smoke passes with the scope in Spec 011; native Chrome/VoiceOver access timed out, so VoiceOver remains NOT VERIFIED (Ibrahim, 5 Nov). The read-only heartbeat at 09:00 on 4 Nov read the private Sheet: 5 tests, 1 unresolved, 0 qualified, 0 qualified organic; the non-test controlled row still says `unresolved / insufficient_evidence`, `reply`, updated 2 Nov 10:49 UTC. It was not freshly reconciled to Netlify in this task. Private fit review remains overdue from 2 Nov; Ibrahim should review today, 4 Nov, and reconcile at the 5 Nov gate. No customer identity/message was copied, no contact made and no private record changed.

## Week 10 fresh-source review and late Day-60 decision — 9 November 2026

**Capture contract:** authenticated GSC/GA4 UI and connected private Sheet/Netlify reads during the 9 Nov morning session; evidence consolidated at 10:16 GMT. Individual UI-read minutes were not logged separately. GSC property `sc-domain:duniaops.com`, search type displayed **Web (text)**, daily grain, all countries/devices, no query filter; exact canonical page filters for cohorts. Reports showed last update **3–3.5 hours ago**. Standard performance report ends **7 Nov**; this is the latest included date observed, not an independently certified immutable final-data boundary. GA4 Traffic acquisition uses **Session source / medium**, All Users, all key events, daily grain and the latest complete prior calendar day **8 Nov** under the previously configured Europe/London property timezone. UI reports 100% of available data; late processing and consent limits still apply. No account settings changed.

### Programme windows — keep the fresh and historical comparisons separate

| Source / view | Current window | Previous window | Observed result, current vs previous |
|---|---|---|---|
| GSC latest standard-report 28-date comparison | 11 Oct–7 Nov | 13 Sep–10 Oct | 8 vs 3 clicks; 1,532 vs 380 impressions (current exact value exposed by the metric tooltip); 0.5% vs 0.8% CTR; position 59.1 vs 39.0 |
| GSC historical-window refresh | 4–31 Oct | 6 Sep–3 Oct | 7 vs 4 clicks; 1.22k UI-rounded vs 354 impressions; 0.6% vs 1.1% CTR; position 57.3 vs 36.2; same displayed totals as the 2 Nov capture |
| GA4 latest prior-day 28-date comparison | 12 Oct–8 Nov | 14 Sep–11 Oct | 30 vs 37 sessions; 21 vs 21 engaged; 70% vs 56.76% engagement; 1m11s vs 11s average engagement/session; 179 vs 189 events; 3 vs 2 all key events |
| GA4 historical-window refresh | 5 Oct–1 Nov | 7 Sep–4 Oct | 33 vs 61 sessions; 21 vs 40 engaged; 63.64% vs 65.57%; 53s vs 1m17s; 193 vs 485 events; 4 vs 3 all key events; headline totals agree with 2 Nov |

The GSC domain includes product subdomains: the fresh Pages table contains Lumo and Rockimals clicks. Its 8 clicks cannot establish consultancy-page success. Page-level rows, not domain totals, determine the action below. No conversion rate is inferred from these small denominators.

**GA4 source/medium detail:** fresh `google / organic` is 3 sessions / 3 engaged / 1 key event versus 5 / 3 / 1 in 14 Sep–11 Oct. The previous window separately contains `chatgpt.com / organic` (1 / 1 / 1); this is not independently verified Google acquisition or a qualified lead. Historical `google / organic` is 5 / 5 / 2 versus 3 / 1 / 0. These rows have a different grain from the earlier custom/default channel-group observations; do not silently relabel them as an Organic Search group refresh or overwrite those historical rows. Fresh current report also contains two localhost-referral sessions and one `chatgpt.com / ai-assistant` session / key event. Consent, QA/referral traffic and small samples prevent a causal conversion claim; no analytics filter or attribution rule was changed.

### Due exact-page cohorts — captured late, not backdated

| Asset | Full daily post-live range | Impressions | Clicks | CTR / average position | Disposition |
|---|---|---:|---:|---|---|
| W04-A DevOps service, 7 Oct first release | 8 Oct–4 Nov, 28 dates | 146 | 0 | 0% / 63.1 | Requested range now covered; supersedes only the 4 Nov 27/28-date incompleteness. The 19 Oct revision remains a separate annotation. |
| W05-B cost guide, 9 Oct first release | 10 Oct–6 Nov, 28 dates | 0 | 0 | UI 0% / no position data | Complete date coverage observed 9 Nov; 6 Nov's partial observation remains historical. Zero impressions do not prove zero demand. |
| W08-A proof, 29 Oct first release | 30 Oct–5 Nov, 7 dates | 0 | 0 | UI 0% / no position data | First seven-date observation captured late on 9 Nov; indexing is separate. |
| W08-B checklist, 29 Oct first release | 30 Oct–5 Nov, 7 dates | 26 | 0 | 0% / 22.7 | First seven-date observation captured late on 9 Nov; below the 50-impression snippet threshold. |

With zero impressions, displayed CTR 0% and position 0 are not meaningful performance ranks/rates. The five legacy and separate W04-B/W05-A/W07 ranges captured on 4 Nov remain distinct dated observations; they were not replaced with rolling totals. Missing historical W04 7/14-day reads remain NOT VERIFIED.

### Current corporate-page opportunity rows — 11 Oct–7 Nov

| Exact corporate URL path | Impressions | Clicks | Position | Decision input |
|---|---:|---:|---:|---|
| `/services/ai-software-development` | 374 | 0 | 74.0 | Low ranking; no CTR-only rewrite |
| `/blog/ai-consultant-vs-ai-development-company` | 238 | 0 | 79.0 | Wait for the separate 10 Nov 28-day cohort |
| `/blog/kubernetes-consultant-or-permanent-hire-uk` | 146 | 0 | 29.8 | Only selected CTR candidate; threshold met, but optional rewrite held behind diagnosed technical/link fixes |
| `/services/devops-and-cloud-consultancy` | 143 | 0 | 63.2 | Commercial relevance/link/authority before snippets |
| `/services/application-support-maintenance` | 137 | 0 | 76.0 | Preserve commercial intent; not a snippet-only case |
| `/services/software-project-rescue` | 46 | 0 | 35.0 | Insufficient volume/position for a snippet experiment |
| `/blog/software-project-rescue-uk` | 34 | 0 | 29.7 | Below volume threshold |
| `/resources/software-project-handover-checklist` | 30 | 0 | 22.9 | Below volume threshold; repair diagnosed breadcrumb eligibility first |
| `/blog/when-to-hire-devops-consultancy-uk` | 27 | 0 | 20.9 | Below volume threshold |
| `/services/custom-software-development` | 21 | 0 | 80.7 | Complete contextual service/guide path; do not claim link gap caused low rank |
| `/about` | 13 | 0 | 5.9 | Below volume threshold |

W04-B's visible exact-page queries include `kubernetes consultant` 47 impressions / position 12.9, `kubernetes consulting uk` 14 / 11.0 and `uk kubernetes platform consultancy` 5 / 4.8, all zero clicks. Query rows are a partial visible sample. The existing title already expresses the consultant-versus-hire decision. Threshold eligibility alone does not mandate a rewrite; **HOLD title/meta**, revisit 13 Nov after technical release disposition. No site-wide rewrite or article was created.

### Indexation, rich results and link evidence

Fresh URL Inspection reports **12/14 indexed**. W03-B and W05-B both say **Discovered – currently not indexed**, last crawl N/A. W03-B now recognises the public sitemap and the cost-guide referrer (also an older Rockimals referrer); the 4 Nov URL-unknown mismatch is superseded, not still an undiscovered URL. Its underlying crawl-selection cause remains NOT VERIFIED. W05-B recognises sitemap/homepage. No new indexing request or live Google crawl test was triggered.

Both W08 URLs now say **URL is on Google, but has issues / Page is indexed**. Their Breadcrumbs reports each identify **Missing field 'item'** on the intermediate item: `Selected experience` or `Resources`. Google shows successful crawl on 2 Nov at 20:01:06 / 19:54:13 respectively (UI timestamps; timezone not separately exposed). This is a rich-result eligibility defect, not proof of indexing failure. Google requires an item URL for non-final breadcrumbs; the final page may omit it: [official breadcrumb contract](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb).

The 09:54:53 UTC GET-only audit covers all 14 core URLs plus robots/sitemap: every URL returns 200, is self-canonical, is in the 33-URL sitemap, permits Googlebot and has no meta/header noindex. GSC submitted sitemap is Success, last read **8 Nov**, 33 discovered pages. Source paths, URL mappings and dated states are in Spec 013. Link report now shows **2 external links**, both Crunchbase to the homepage, and **274 internal links**. The 2 Nov 3/281 counts are historical; this report change is not proof that a particular link was removed from the web. No fresh public-review/citation audit beyond GSC was performed; independent review evidence remains NOT VERIFIED.

### Private lead reconciliation — read-only

The Sheet Overview and controlled row still show **5 tests / 1 unresolved / 0 qualified / 0 qualified organic**. The non-test row is `unresolved / insufficient_evidence`, non-organic, next action `reply`, owner Ibrahim; classification timestamp remains 2 Nov 10:49 UTC. This is the Sheet's current status, not proof about messages sent elsewhere. Ibrahim's private fit review remains overdue from 2 Nov; nearest follow-up **today, 9 Nov**. No message was sent and no Sheet cell was changed.

The Netlify form metadata and returned six-record submission list were read afresh. Five records match private lookup IDs; the known 19 Oct synthetic test lacks a lookup ID in its Sheet row but matches the stored time and controlled test/service/landing fields. Record this limitation rather than claim six ID-exact matches. The latest returned submission is still 29 Oct; newer aggregate activity on 9 Nov is not a new verified customer lead. The response does not expose a per-record spam/verification flag, and no spam-queue audit was performed. No name, company, email, message, referrer or submission identifier is copied here.

### Decision, validation and future observations

Priority order: **(1) indexing/discovery paths and diagnosed breadcrumb repair; (2) conversion/qualification and actual assistive-technology evidence; (3) one optional CTR candidate only with sufficient evidence; (4) permission-backed proof; (5) relevant authority work.** Week 10 schema/link preparation is `c76e758` / `18931e3`; no deployment or Google account mutation in this task. Week 11 starts with private reconciliation and CTA/form verification before selecting any copy change. Week 12 proof/authority work needs factual permission and explicit authority for outreach, reviews or profile changes. New article decision: **DEFER**; no publication quota.

`npm test` passes including five new breadcrumb regression cases, build and `check:site` (343 public files). XML, syntax, internal links, local desktop/390/320 px layout and keyboard skip-link checks pass. Old W08 markup was shown to fail the new semantic check before correction. Actual VoiceOver is **NOT DONE**, confirmed by Ibrahim on 9 Nov; synthetic submission delivery for W06/W08 remains **NOT VERIFIED**. These exceptions prevent a blanket Day-60 PASS.

Owner for all follow-ups: Ibrahim Uylas. W06 28-day **14 Oct–10 Nov**, observe **10 Nov**, retry **12 Nov** if partial. W08 14-day **30 Oct–12 Nov**, observe **12 Nov**, retry **13 Nov**; W08 28-day **30 Oct–26 Nov**, observe **26 Nov**, retry **27 Nov**. W07 28-day remains **16 Nov**. Manual VoiceOver and disposition of conversion evidence: **12 Nov**, before Week 10 close **13 Nov**. Deployment decision: **9 Nov**, or carry explicitly to 13 Nov if not approved. New-change comparison dates are **actual live release D + 7/14/28 days**, to be entered at deployment; source-edit/commit dates are not publication dates. Existing original asset cohorts remain unchanged. The single existing automation is ACTIVE and already covers 10/12/26 Nov; no duplicate or schedule mutation was made.

## Week 10 approved-release annotation — 9 November 2026

- **Authority and release:** Ibrahim explicitly approved production publication in chat after reviewing the prepared scope. Netlify Git-triggered production deploy `6af1a3c6a907e3b18ed97276` is ready at **9 November 2026 10:43:32.083 UTC / GMT**, source `907b4f7904702afb83b32b05967bee885192bf1f` on `main`. It includes fixes `c76e758` / `18931e3`. This is the actual new revision time; original publication dates are unchanged. Standard Netlify build also regenerated the eight existing Rockimals today pages/data; no unrelated source/content edit was made in this release.
- **Live evidence:** GET checks consolidated **10:44:32 UTC** return HTTP 200, unchanged matching canonical, public-sitemap membership, robots eligibility and no noindex for the proof, checklist and Custom Software service. Both W08 live schemas/visible trails are Home → page, positions 1/2, with no invalid intermediate category. The existing semantic breadcrumb validator also passes against all three fetched live schemas. The service's cost-FAQ link is present, and browser navigation reaches the existing HTTP-200 guide. Live desktop (1613×1114), 390×844 and 320×740 checks show no horizontal overflow; mobile client/scroll widths match 375/305. W08 skip-link activation and next Tab enter main navigation. Viewport restored; no form submission or Google indexing/validation request.
- **Evidence limits:** the earlier exact-candidate `npm test` PASS (343 files, five breadcrumb cases), XML/syntax/link and local QA remain the pre-release test evidence. Netlify's production build passed; post-release HTTP/schema/browser checks pass. **Google enhancement-report reprocessing is NOT VERIFIED**: the morning stored inspection is not a fresh recrawl of this release. Actual VoiceOver remains NOT DONE per Ibrahim; conversion delivery remains NOT VERIFIED, owner Ibrahim, **12 Nov**. No GA4/GSC performance, private Sheet or customer disposition was reread during this release; earlier snapshots retain their capture dates. The full Day-60/weekly programme is not marked PASS merely because these fixes are live.
- **Separate revision observations:** owner Ibrahim. New first full daily post-revision ranges are **10–16 Nov** (7 dates, observe **16 Nov**, retry **20 Nov** if delayed), **10–23 Nov** (14, observe **23 Nov**, retry **27 Nov**) and **10 Nov–7 Dec** (28, observe **7 Dec**, retry **11 Dec** in the existing verification tail). These are for the W08 technical revision and Custom Software parent-link change; the cost guide is a monitored destination, not newly published content. Check Google enhancement/index state first on **13 Nov**, then at the revision checkpoints; no repeated indexing requests. The original W06 10 Nov, W08 12/26 Nov and W07 16 Nov cohorts remain separate. Original W08 cohorts spanning 9 Nov must carry the mid-window schema annotation. Existing Monday/Friday automation already covers all new checkpoint/retry dates; no duplicate or automation mutation.

| Event | Source versus live distinction | Comparison rule |
|---|---|---|
| W08 proof/checklist breadcrumb repair | Source `c76e758`; actual live revision 9 Nov 10:43:32 GMT, deploy `6af1a3c6a907e3b18ed97276`; original release 29 Oct retained | Separate post-revision windows above; original 12/26 Nov observations include the mid-window technical change |
| Custom Software cost-FAQ → guide link | Source `18931e3`; same actual live release; guide's own source/first-live date unchanged | Observe parent service and monitored guide destination separately, not as a new guide publication |

Deterministic release acceptance (correct live markup/link) is DONE. Search enhancement validity after Google's reprocessing, crawl/index choices and any future traffic/lead effect remain NOT VERIFIED until fresh source evidence exists. Do not attribute performance to the release from today's pre-release figures.

## W06 28-day attempt and delegated execution — 10 November 2026

**Source/capture:** authenticated GSC UI during the 10 Nov 09:00 heartbeat, consolidated **09:02:53 GMT**. This record persists that observed evidence after Ibrahim's later explicit authorization; it is not another account read. Property `sc-domain:duniaops.com`; **Web (text)**, daily grain, exact canonical page filters, all countries/devices, no query filter; both reports showed **Last update: 3 hours ago**. Intended first full post-live 28-date window: **14 Oct–10 Nov**. Both charts contain **14 Oct–9 Nov only: 27/28 dates**, so both remain **PARTIAL**. Latest displayed date is 9 Nov, not an independently certified immutable final-data boundary.

| Asset / source | Exact canonical URL | Actual captured range | Impressions | Clicks | CTR | Position | State |
|---|---|---|---:|---:|---:|---:|---|
| W06-A `services/ai-software-development.html` | https://www.duniaops.com/services/ai-software-development | 14 Oct–9 Nov | 407 | 0 | 0% | 75.0 | PARTIAL, 27/28 intended dates |
| W06-B `content/blog/ai-consultant-vs-ai-development-company.md` | https://www.duniaops.com/blog/ai-consultant-vs-ai-development-company | 14 Oct–9 Nov | 258 | 0 | 0% | 78.8 | PARTIAL, 27/28 intended dates |

Original first-live **13 Oct 08:40 BST**, service visual revision **10:31 BST**, source annotation `fb06c88` and original release provenance are unchanged. These are exact page-age reads, not the 11 Oct–7 Nov rolling programme page rows captured 9 Nov, and not comparable to the earlier seven-/14-day cohorts as equal-duration windows. No ranking lift, lead, conversion-rate or causal impact claim. No GA4, Netlify, private-ledger or current Google Index refresh occurred in this check. Conversion delivery remains NOT VERIFIED.

**Execution and retry:** Codex performs the same intended **14 Oct–10 Nov** reads on **12 Nov**, then updates Spec 009's Completion Record, the current weekly Spec 013 and Specs 003/018/019. Missing dates stay PARTIAL until actually returned. Ibrahim remains programme owner; routine execution is delegated to Codex by the explicit 10 Nov chat instruction. The existing automation was updated and its saved prompt, unchanged schedule, ACTIVE state and target chat verified. No duplicate automation or new reminder date was created. Routine record commits/pushes are authorized with validation and `[skip netlify]`; publication/deployment, production forms, Google indexing/validation requests, customer contact and private-ledger/account changes keep their separate authorization boundaries.

**Actual screen-reader attempt:** native macOS access to VoiceOver timed out in the later 10 Nov execution session; app inventory subsequently reported VoiceOver not running. No speech, rotor or announcements were observed; no screen-reader version was obtained. Actual runtime remains NOT VERIFIED / access blocked. Codex retries the actual check at the 12 Nov checkpoint if native access is available; static checks cannot close it. Spec 011 contains the evidence boundary. No permission/security settings or account state were changed.

**Scope/validation:** programme documentation and authorized automation instructions only; no public site/content change or deployment. Exact numeric/window/ownership consistency and `git diff --check` are the validation scope; `npm test` was not rerun for these record-only edits. Prior 9 Nov release/test evidence remains dated, not a fresh run.

## W08 VoiceOver closure — 10 November 2026

Ibrahim explicitly confirmed “VoiceOver tamamlandi. kapatabiirsin” on 10 November and requested closure. The W08 actual screen-reader criterion is **DONE — owner-confirmed completion**, recorded by Codex; earlier NOT DONE/access-blocked entries remain historical. The confirmation concerns the open W08 proof/checklist review. Browser/device/VoiceOver versions, exact test time and item-by-item announcement results were not supplied and are not invented. No independent agent runtime PASS or full accessibility certification is claimed. The 12 Nov VoiceOver retry is cancelled; the programme automation retains all other scheduled measurements and checks. Conversion delivery and Google enhancement reprocessing remain NOT VERIFIED; W06 remains PARTIAL pending its existing retry. No overall programme/gate PASS, new source read, site edit or deployment is implied. Matching closure is recorded in Specs 003/011/012/013/018/019; documentation consistency and `git diff --check` are the applicable validation.

## Scheduled W06 retry, W08 partial cohort and attribution diagnosis — 12 November 2026

**Capture contract:** authenticated GSC UI and private Sheet/Netlify read-only connectors during the 12 Nov morning checkpoint, consolidated **09:18:39 UTC / GMT**; individual read minutes were not logged. Property `sc-domain:duniaops.com`; **Web (text)**, exact canonical page filters, daily grain, all countries/devices, no query filter; reports showed **Last update: 5 hours ago**. Initial standard report ended **10 Nov**. Custom W08 charts and the checklist Days table later displayed **11 Nov** (13 rows); the date picker allowed at most **11 Nov** and rejected the intended end **12 Nov**. A displayed trailing date is not independently certified immutable/final data. The rejected date does not authorize silently shortening the cohort and calling it complete. No rolling programme comparison is inferred from these page-age reads; GA4 was not refreshed.

| Asset / source | Exact canonical live URL | Intended range | Actual displayed range | Impressions | Clicks | CTR / position | State |
|---|---|---|---|---:|---:|---|---|
| W06-A `services/ai-software-development.html` | https://www.duniaops.com/services/ai-software-development | 14 Oct–10 Nov | 14 Oct–10 Nov, 28 dates | 420 | 0 | 0% / 75.0 | Date coverage DONE |
| W06-B `content/blog/ai-consultant-vs-ai-development-company.md` | https://www.duniaops.com/blog/ai-consultant-vs-ai-development-company | 14 Oct–10 Nov | 14 Oct–10 Nov, 28 dates | 263 | 0 | 0% / 78.7 | Date coverage DONE |
| W08-A `work/fragmented-application-estate-modernisation.html` | https://www.duniaops.com/work/fragmented-application-estate-modernisation | 30 Oct–12 Nov | 30 Oct–11 Nov, 13 dates | 0 | 0 | UI 0% / 0; both not meaningful with no impressions | PARTIAL, 13/14 |
| W08-B `resources/software-project-handover-checklist.html` | https://www.duniaops.com/resources/software-project-handover-checklist | 30 Oct–12 Nov | 30 Oct–11 Nov, 13 dates | 30 | 0 | 0% / 22.9 | PARTIAL, 13/14 |

W06 original first-live **13 Oct 08:40 BST**, AI visual revision **10:31 BST**, source `fb06c88` remain unchanged. W08 original first-live **29 Oct 14:39:59 GMT** (`4134796`), visual **14:50:21 GMT** (`5a0b0b9`) and approved breadcrumb revision **9 Nov 10:43:32 GMT** (`c76e758` via deploy `6af1a3c6a907e3b18ed97276` / source `907b4f7`) remain separate. Original W08 cohorts include that mid-window revision; separate post-revision windows are still **10–16 Nov / 10–23 Nov / 10 Nov–7 Dec**. No before/after lift, CTR change, demand or lead inference from unequal/partial windows or zero clicks. Codex retries intended W08 range **13 Nov**, then **16 Nov** if delayed; W06 scheduled coverage observation is closed. Original W08 **26 Nov**, W07 **16 Nov** and other revision/tail dates are unchanged.

**Private reconciliation — fresh read, no mutation:** Overview and controlled rows remain **0 qualified organic / 0 qualified / 5 tests / 1 unresolved**. The non-test row remains `unresolved / insufficient_evidence`, `non_organic`, next action `reply`, owner Ibrahim, classification updated **2 Nov 10:49 UTC**. This is ledger status, not proof about replies in other services. The owner fit disposition remains overdue; it has already been reported and is not reissued as a routine checklist. Codex rereads at **13 Nov** close; any reply/private classification remains outside recurring authority. Netlify metadata reports six submissions and later aggregate activity at **12 Nov 05:58:47 UTC**, but the six returned records still end **29 Oct**. Five match ledger lookup IDs; the known 19 Oct synthetic test matches minute and controlled test/service/landing fields, with its ledger lookup ID absent. No per-record spam/verified flag is exposed and no spam-queue audit was performed. Do not infer a new verified or qualified lead from the aggregate timestamp. Identifiers/content remain private.

**Live audit / conversion disposition:** GET-only sample consolidated **09:07:13 UTC** covers AI service, proof, checklist and sitemap: all three pages HTTP 200, matching canonicals, sitemap membership and semantic breadcrumbs pass. Actual CTA query pairs are `ai/ai`, `rescue/proof`, `rescue/handover_checklist` (service/from). In `js/analytics.js`, the two W08 origins are absent from `landingPageGroups`; `prepareEnquiryForm` consequently falls back to `/` → `home`. A local VM regression against real source CTA URLs reproduced `home !== proof`; the candidate adds only controlled origins `proof` and `handover_checklist`, with three CTA → form → thank-you journeys and an unknown-origin/denied-consent guard. This fixes attribution preparation locally, not form delivery, consent coverage or qualification. No production submission, notification receipt or new GA4 event is claimed. Production release requires separate approval; conversion delivery stays NOT VERIFIED, Codex disposition **13 Nov**.

**Other evidence boundaries:** VoiceOver remains owner-confirmed DONE (10 Nov), not retested. The GSC overview displayed 12 valid / 0 invalid Breadcrumbs in aggregate, but no fresh individual W08 inspection was performed; do not equate this aggregate with confirmed per-URL reprocessing. Per-URL enhancement/index checks remain scheduled **13 Nov**. Latest whole-programme GSC/GA4 comparisons remain dated **9 Nov**. No new article, indexing request, account setting, contact or deployment. Test/validation outcomes for the exact prepared candidate are recorded below after execution.

**Prepared candidate and actual validation:** `c4c2318` changes only `js/analytics.js` and `scripts/check-analytics.mjs`; no public deployment. Live `/js/analytics.js` GET at **09:41:50 UTC** returned 200 and was byte-identical to the pre-fix source, confirming both W08 origins are still absent in production. `npm test` **PASS**, including the new three commercial-CTA journeys, unknown-origin/denied-consent guard and five breadcrumb regressions; full build/site check validates **343 public files**, release routes, JSON-LD/navigation and no broken internal links. `node --check` on both changed scripts, `xmllint --noout sitemap.xml feed.xml` and `git diff --check` **PASS**. No visual markup/CSS changed, so no new desktop/mobile or VoiceOver result is claimed. The local regression is not a production form delivery test. Record-only commit and the prepared fix use `[skip netlify]`; separate production approval is still required. Codex owns the 13 Nov W08/per-URL/conversion follow-through; other original/revision/tail dates are preserved.

## Friday delivery close and verification carry-over — 13 November 2026

**Capture contract:** authenticated GSC UI and private Sheet/Netlify read-only sources during 09:00–09:12 GMT, consolidated **13 Nov 09:12:11 UTC/GMT**; per-read minutes not logged separately. Exact-page Web (text), daily grain, all countries/devices, no query filter; freshness **5.5h**. Standard displayed window **14 Oct–10 Nov** is distinct from custom 30 Oct–12 Nov displays and is not independently certified immutable. No new whole-programme comparison; GA4 remains dated 9 Nov.

Codex completed the Week 10 delivery review on execution Day 68. Fresh GSC **Web (text)**, exact canonical pages, daily grain, all countries/devices, no query filter, last update **5.5h**: W08 intended **30 Oct–12 Nov** now displays all **14 dates** (Days table 14 rows). Proof: **0 impressions / 0 clicks / no meaningful CTR or position**; checklist: **30 / 0 / 0% / position 22.9**. However, the standard `num_of_days=28` report still ends **10 Nov** (14 Oct–10 Nov). Therefore the custom display is not certified complete/final data: **PARTIAL / NOT VERIFIED finality**, Codex retry **16 Nov**. Initial shorthand that “the measurement is complete” is superseded by this explicit source-boundary check. Original release **29 Oct 14:39:59 GMT**, visual **14:50:21**, breadcrumb revision **9 Nov 10:43:32 GMT**, and original **26 Nov** observation are unchanged; the 14-date window also includes the separately observed 12 Nov origin-tag revision. No causal/lead claim.

Fresh individual URL Inspection: both W08 URLs remain indexed with **one invalid Breadcrumbs item** and stored last crawls **2 Nov 20:01:06 / 19:54:13** (UI timezone not separately exposed), before the 9 Nov repair. Post-fix recrawl/reprocessing is NOT VERIFIED. W03-B and W05-B now both say **URL unknown to Google**, with no reported referring sitemap/page and crawl N/A. This conflicts with their **9 Nov discovered-not-indexed** snapshots; it is a fresh change in reported state, not reuse of the older URL-unknown notes. GSC sitemap is **Success**, read **13 Nov**, **33 pages**. GET-only audit at **09:05:57 UTC** covers all **14 core URLs**: HTTP 200, matching self-canonical, public sitemap membership, Googlebot allowed and no meta/header noindex. No technical exclusion or exact Google root cause is established. Only four Google Index states were reread; do not report a fresh 12/14 property-wide index count. Codex follows these exceptions **16 Nov** without a submission or validation request.

Attribution repair **c4c2318** is already live via a separate runtime-update deployment: **6af5fb049b3d585fbc4c157c**, source **9ac4aaf**, published **12 Nov 17:44:51.507 UTC/GMT**. Its deploy-specific JavaScript returns 200 and is byte-identical to the tested candidate; the current public JavaScript matched at **13 Nov 09:01:03 UTC**, and the deploy-specific copy at **09:05:53 UTC**. Current ready deployment **6af657c4b069b4de6468fc17**, source 9ac4aaf, published **13 Nov 00:20:35.719 GMT**, is the existing scheduled rebuild. This run did not deploy or receive a new publication approval; observed deployment is not retroactive authority or proof of form delivery. The earlier pending-release description is now historical. `[skip netlify]` did not isolate pushed source from a later runtime/scheduled build on `main`; future source candidates awaiting approval stay on an isolated topic branch/worktree, while record-only commits can remain on main. No scheduled hook/account setting was changed.

Fresh restricted-ledger/Netlify reconciliation remains **0 qualified organic / 0 qualified / 5 tests / 1 unresolved**. Five lookup IDs match; the known 19 Oct synthetic test matches time/controlled fields but still lacks its private lookup ID. Six returned records still end 29 Oct, and the connector exposes no per-record spam/verified flag. No private content/identifier is copied, no classification changed and no reply sent. Existing owner fit review is overdue, already reported; no repeated user to-do is issued. W06/W08 actual delivery remains NOT VERIFIED; Codex carries test preparation to **16 Nov**, with production submission still requiring separate authority. VoiceOver remains owner-confirmed DONE. GA4 was not reread; its latest full comparison remains dated 9 Nov.

Week 10’s planned deliverables/acceptance criteria are assessed in Spec 013; recorded implementation delivery is closed with these verification exceptions carried to Week 11. Optional W04-B rewrite remains **HOLD**: its fresh candidate read timed out and no new supported title/snippet hypothesis was established. The 9 Nov candidate snapshot stays dated, not current. Retry the candidate **16 Nov** after commercial/indexing/conversion priorities. No new article or source edit in this run.

Actual checks today: **PASS** `npm run check:analytics`, **PASS** five breadcrumb regressions, **PASS** 14-URL public audit. No new full `npm test`, build, desktop/mobile or VoiceOver session is claimed for this documentation-only run; exact-candidate full `npm test` evidence is dated 12 Nov, live/browser evidence for the earlier release remains dated 9 Nov. `git diff --check` and record consistency are checked before commit. Browser access timed out during the optional CTR read; it did not invalidate already observed due cohorts/inspections. No form, Google request, customer message, private mutation or new deployment.

### Attribution-revision carry-in — 13 November 2026

The W08 controlled-origin repair `c4c2318` was included in separate runtime deployment `6af5fb049b3d585fbc4c157c` at **12 Nov 17:44:51.507 GMT**, source `9ac4aaf`; actual public/deploy-specific JavaScript is verified against the tested candidate. No deployment or production submission was performed by this check. Keep form delivery NOT VERIFIED until separately authorised evidence exists, and do not attribute new qualified leads to an origin-tag fix. Owner for routine execution: **Codex**; programme/factual and external-action authority: **Ibrahim**.

Separate full daily post-origin-revision windows: **13–19 Nov** (7 dates; observe **20 Nov**), **13–26 Nov** (14; observe **27 Nov**) and **13 Nov–10 Dec** (28; observe **11 Dec** in the existing verification tail). Age/end dates and scheduled read dates differ intentionally. Retry missing data on the next existing run; unresolved 11 Dec data remains NOT VERIFIED with an explicit handover, not a false close. These cohorts do not replace W08 original **26 Nov**, W07 **16 Nov**, or the 9 Nov breadcrumb/link revision **10–16 Nov / 10–23 Nov / 10 Nov–7 Dec**. Original windows spanning 12 Nov carry the origin-tag revision annotation. The existing Monday/Friday automation covers the added observation dates without a duplicate or schedule change.

Week 11 entry on **16 Nov**: Codex repeats W08 source-finality and individual enhancement/discovery reads, completes routine CTA/source audit and private read-only reconciliation, and selects further CRO only from observed friction. VoiceOver is closed by owner confirmation; no retry. Private qualification/reply and actual production form submission are not implied by routine execution authority. No new article quota. Prepared source changes must stay outside deployable main until publication approval because the scheduled build hook can include that branch despite `[skip netlify]`.

**Automation/record verification — 13 Nov:** the existing single heartbeat was updated to use today’s source/finality and live-release evidence, 16 Nov carry-over and separate origin-tag windows. Saved prompt, ACTIVE status, unchanged schedule and target chat were read back. Record consistency and `git diff --check` pass; no duplicate or account/build-hook mutation.

## Week 11 Monday execution — 16 November 2026

**Capture:** authenticated account reads during **09:00–09:28 GMT** (Europe/London); local rendered checks continued through **09:31 GMT**. These are fresh reads, not re-use of 13 Nov observations. Execution **Day 71 / Week 11**, Spec 014. Codex executes; Ibrahim remains programme/factual and external-action owner.

### GSC boundary and original W08 coverage

Property `sc-domain:duniaops.com`, Web (text), **daily grain**, all countries/devices, no query filter; page observations use the **exact https://www.duniaops.com canonical**, not the non-www redirect. The standard three-month report now shows **15 Aug–14 Nov**; **14 Nov is the latest observed standard reporting boundary**, freshness **3–3.5 hours** during capture. This establishes normal date coverage for earlier ranges, not immutable final data; Google may revise it. The 13 Nov standard-boundary exception is historical.

| Original W08 full daily range | Exact page | Impressions | Clicks | CTR | Average position | Coverage |
|---|---|---:|---:|---|---|---|
| 30 Oct–12 Nov | `https://www.duniaops.com/work/fragmented-application-estate-modernisation` | 0 | 0 | No meaningful rate | No observed rank | **DONE — 14/14 dates**, now within standard source boundary |
| 30 Oct–12 Nov | `https://www.duniaops.com/resources/software-project-handover-checklist` | 30 | 0 | 0% | 22.9 | **DONE — 14/14 dates** |

This closes **only the original 14-date coverage observation**. First-live **29 Oct 14:39:59 GMT**, visual revision **14:50:21 GMT**, source paths and owner remain the Spec 019 mappings. Both ranges span the **9 Nov 10:43:32 GMT** breadcrumb revision and **12 Nov 17:44:51 GMT** origin-tag revision. Do not infer either revision's effect or qualified leads from these counts. Original 28-date range remains **30 Oct–26 Nov**, observe **26 Nov**, retry **27 Nov**.

### W07 first full daily 28-date attempt — PARTIAL

Intended range **20 Oct–16 Nov**, separately for all three exact canonical pages. Source-covered capture is explicitly **20 Oct–14 Nov**, **26/28 intended dates**, freshness **3.5h**. It does not include unprocessed 15/16 Nov as zero days and does not replace the legacy revision-inclusive 19 Oct–1 Nov observation or the separate 20 Oct–2 Nov 14-date cohort.

| Source path → exact canonical URL | Impressions | Clicks | CTR | Average position |
|---|---:|---:|---:|---:|
| `content/blog/software-project-rescue-uk.md` → `https://www.duniaops.com/blog/software-project-rescue-uk` | 9 | 0 | 0% | 7.4 |
| `content/blog/when-to-hire-devops-consultancy-uk.md` → `https://www.duniaops.com/blog/when-to-hire-devops-consultancy-uk` | 9 | 0 | 0% | 18.2 |
| `services/devops-and-cloud-consultancy.html` → `https://www.duniaops.com/services/devops-and-cloud-consultancy` | 119 | 0 | 0% | 58.5 |

Revision remains **19 Oct 12:34 BST**, `c145541` / deploy `6ad600380c53a989007003c6`; no new publication. **Codex retries the same intended 20 Oct–16 Nov range on 20 Nov**. Low samples do not establish ranking/lead impact; these performance reads are not fresh Index inspections of the three URLs. W06 28-date coverage remains closed from 12 Nov and was not repeated.

### Separate 9 Nov technical/link revision — first seven dates PARTIAL

Intended **10–16 Nov**; actual source-covered range **10–14 Nov**, **5/7 dates**, same exact-page/Web/daily filters and freshness **3.5h**. Proof **0 impressions / 0 clicks** and checklist **0 / 0** (no meaningful CTR/position); Custom Software parent **3 / 0 / 0% / 82.7**. Cost guide, an existing linked destination rather than a new release, **0 / 0**, no meaningful rate/rank. These are four distinct page observations, not domain totals or an explanation for the original checklist's 30 impressions. The partial range also crosses the separate 12 Nov origin-tag change.

**Codex retry 20 Nov** for the unchanged intended **10–16 Nov** range. Subsequent technical/link full daily ranges **10–23 Nov → 23 Nov/retry 27 Nov** and **10 Nov–7 Dec → 7 Dec/retry 11 Dec** remain. Separately, post-origin-tag windows remain **13–19 Nov → 20 Nov**, **13–26 Nov → 27 Nov**, **13 Nov–10 Dec → 11 Dec**; not yet due today.

### Fresh individual Index/enhancement reads and optional CTR decision

- **W03-B support takeover guide:** now **URL is on Google / Page is indexed**, smartphone last crawl **14 Nov 10:06:48** (GSC display); fetch successful, crawl/index allowed, declared and Google-selected canonical are the inspected www URL. Sitemaps field says **Temporary processing error**; reported referrers include the Rockimals-hosted same path and the corporate cost guide. This supersedes the **13 Nov URL-unknown** snapshot and closes its current non-indexed status, **not the unexplained historical discrepancy or sitemap-processing cause**. No claim that a particular link caused indexing, and no live test/indexing request.
- **W05-B cost guide:** still **URL unknown to Google**, no detected referring sitemap/page, last crawl N/A. This is a fresh 16 Nov read; the 9 Nov discovered-not-indexed state remains historical. Exact cause **NOT VERIFIED**, Codex retry **20 Nov**; no repeat request.
- **W08 proof/checklist:** both indexed, **one invalid Breadcrumbs item each**, unchanged stored smartphone crawls **2 Nov 20:01:06 / 19:54:13**, successful fetch, allowed indexing, inspected canonicals selected. They do not yet verify a post-9-Nov recrawl or enhancement repair. **Codex retry 20 Nov** without requesting validation/indexing. No fresh whole-property corporate inventory was performed; domain/product overview counts are not substituted.
- **W04-B current CTR candidate:** exact `https://www.duniaops.com/blog/kubernetes-consultant-or-permanent-hire-uk`, **18 Oct–14 Nov**, full 28 source-covered dates, **154 impressions / 0 clicks / 0% / position 33.1**, freshness **3h**. Visible top 10 of 16 query rows: kubernetes consultant **44**, hire kubernetes experts **27**, kubernetes consulting uk **13**, hire kubernetes expert **13**, kubernetes consultancy **12**, kubernetes consultants **8**, kubernetes consultancy uk **5**, uk kubernetes platform consultants **5**, uk kubernetes platform experts **5**, uk kubernetes platform consultancy **3**; each zero clicks. Query rows are partial/anonymised and not all page impressions. Unlike 9 Nov's dated position 29.8 snapshot, current average **33.1 is outside the 1–30 snippet-priority band**. **HOLD title/meta rewrite**; fix the diagnosed conversion instrumentation/cache dependency first. No article or site-wide title change.

### GA4 complete prior-day comparison

Fresh **Traffic acquisition → Session source/medium**, property **DuniaOps – GA4**, All Users, **100% of available data**. Europe/London timezone is the previously recorded setting, not a new admin read. Current **19 Oct–15 Nov** versus adjacent previous **21 Sep–18 Oct** (28 dates each); GA4 complete prior day **15 Nov** differs from GSC's observed **14 Nov** boundary. Current historical reports can still revise.

| Metric | 19 Oct–15 Nov | 21 Sep–18 Oct |
|---|---:|---:|
| Sessions | 24 | 34 |
| Engaged sessions | 17 | 20 |
| Engagement rate | 70.83% | 58.82% |
| Average engagement/session | 1m34s | 19s |
| All event count | 153 | 169 |
| All key events | 1 | 4 |
| Explicitly selected `generate_lead` key events | 1 | 4 |
| `google / organic` sessions / engaged | 3 / 3 | 6 / 4 |
| `google / organic` `generate_lead` | 0 | 2 |

The key-event dropdown was explicitly switched to `generate_lead`; **153/169 remain all events**, not lead-event counts. Google/organic average engagement **26s / 11s**, all event counts **21 / 43**. Current GitHub/referral **7 sessions / 7 engaged / 1 generate_lead** versus **7 / 5 / 0**; direct current **10 / 4 / 0**, LinkedIn **2 / 2 / 0** versus **7 / 2 / 0**. Loopback QA referral current **1 session / 0 engaged / 2 events / 0 generate_lead**; prior 2 sessions. ChatGPT ai-assistant/organic rows have zero current sessions versus respectively 2/1 prior, each with one prior key event; do not relabel these as verified Google-organic customer enquiries.

Consent loss, QA/referral traffic, tiny counts and no safe identity/event-to-submission join limit interpretation. The known 19 Oct synthetic test lies in the current dates, but this read does not prove which GA4 row/event corresponds to it. **GA4 key events are not qualified leads**. Earlier frozen Day-30/Day-60 windows are still dated observations, not silently replaced by this new rolling comparison.

### Fresh private read-only reconciliation

Fresh Sheet metadata, bounded Overview and controlled Lead Ledger columns; fresh Netlify form metadata and six returned records. Aggregate remains **0 qualified organic / 0 qualified / 5 tests / 1 unresolved**. Six returned records still end **29 Oct 12:42:55.915 UTC**; aggregate form activity now **16 Nov 06:06:31 UTC** is not a new verified submission. Five private lookup IDs match exactly; the known 19 Oct synthetic test is matched by minute/controlled fields with its lookup ID still absent. This is **not six exact-ID joins**. Connector records do not expose per-record spam/verified flags; no spam-queue certification.

The remaining non-test classification is `unresolved / insufficient_evidence`, recorded `non_organic`, next action reply, last updated **2 Nov 10:49 UTC**. Ibrahim's private fit review remains overdue from 2 Nov; nearest owner follow-up **16 Nov**, re-read by Codex **20 Nov**. No identity, enquiry content, private ID or message is copied here; no classification or reply was changed. Read-only reconciliation is complete within these limits; human qualification is not complete.

### Diagnosed cache defect and isolated candidate

Live versioned `/js/analytics.js?v=20260907-lead-taxonomy` returned **HTTP 200** at **09:13:42.658 UTC**, byte-identical to tested `c4c2318`, but with **Cache-Control: public,max-age=31536000,immutable**. The source content changed on 12 Nov while the requesting URL did not. **Returning browsers may retain pre-fix attribution code**; fresh GET success proves current server bytes, not invalidation of previously cached clients. This is a diagnosed delivery-of-instrumentation risk, not proof of lost customer submissions. Site JavaScript's other version URL was sampled but no unrelated change is proposed.

Local candidate **`85fdaa0d799e76c6005ba2c5c3911e38305c5963`**, branch **`codex/w11-analytics-cache`**, worktree **`/Users/uylas/Documents/DuniaOps/Projects/DuniaOps-w11-analytics-cache`**, based on **`cf13a1a`**, changes five build/check/test files. A final build step fingerprints only first-party analytics script URLs using actual delivered SHA-256 (12 hex chars); current revision **`e12b17600a91`**, **45 public HTML files** updated in ignored dist after all generators. External scripts and other assets remain unchanged. The output validator rejects stale URLs. No authoring copy, analytics taxonomy/consent runtime or account setting changed.

**Hypothesis / primary signal:** after an authorised release, every rendered first-party analytics URL matches delivered bytes; a changed script gets a new immutable cache key. **Guardrails:** no new event/PII field, no weakening of consent, no higher-quality-lead claim or form-content change. Baseline is the unchanged live URL/header above. Fresh clients should fetch the new URL; no measured client adoption or lead uplift is asserted.

**Actual validation:** final **`npm test` PASS (exit 0)**, **354 public files**, build/links/JSON-LD, existing analytics/consent/CTA regressions and **four new cache regressions**. Initial integration run correctly failed six stale URLs emitted by later product generators; moving fingerprinting after all generators resolved it, and the final unchanged candidate passed. `node --check` on the three scripts, `xmllint --noout dist/sitemap.xml dist/feed.xml` and `git diff --check` PASS. Chrome local built-output walks covered all five priority service CTAs plus both W08 CTAs at **1280×844 / 390×844**: correct visible service selected, no horizontal overflow, fingerprinted script referenced, no GA4 script loaded after rejecting optional cookies. Form visually reviewed at **1280 / 390 / 320 px**; required inputs remain name/email/brief. Hidden attribution is covered by local VM regressions, not independently certified by the rendered DOM read. No form was submitted and no actual delivery/notification/GA4 pipeline is certified. Existing W08 VoiceOver remains owner-confirmed DONE, not a new agent screen-reader check.

Candidate is **local only, not pushed, not on main, not deployed**; separate specific publication authority is still needed. Current production metadata instead confirms ready deploy **`6afa4c45477940c78affac54`**, source **`cf13a1a`**, published **16 Nov 00:20:36.809 GMT** by the existing product build. No deploy was made by this run. Publication/follow-up dates for the cache fix are **not set from its commit**; if approved, calculate separate full daily 7/14/28-date windows from actual live time and retain all original/revision cohorts.

### Next execution and boundaries

**Codex, existing 20 Nov run:** retry W07 **20 Oct–16 Nov**, 9 Nov revision **10–16 Nov**, first origin-revision **13–19 Nov**, individual W05/W08 Google states and fresh private reconciliation; assess all Week 11 deliverables/criteria with actual evidence. Cache release disposition is Ibrahim-owned, nearest review **16 Nov**, next scheduled status **20 Nov**; actual W06/W08 delivery remains **NOT VERIFIED** without separately authorised production evidence. No generic article, title rewrite, outreach, indexing/validation request, private write or new deployment. No duplicate automation; preserve original **23/26/27 Nov / 7/11 Dec** checkpoints and **5 Dec** execution end.

**Automation and record validation — 16 Nov:** existing single heartbeat prompt updated to the closed W08 coverage/current W03 state, separate partial cohorts and isolated cache candidate; saved prompt, ACTIVE state, unchanged schedule/target read back. No duplicate. Documentation consistency/privacy review and `git diff --check` PASS; programme documentation only on main with [skip netlify], local candidate remains separate.

### Approved cache revision — 16 November 2026, 10:50 GMT

Ibrahim explicitly answered **“Evet, düzeltmeyi yayınla”** for candidate **85fdaa0**. The identical five-file patch was applied to current clean main (base **3d718f9**) without merging/rebasing or changing published history, committed as **6708100ef9d59597d38ff5d23d0cec4326bf9b6e** and normal-pushed to verified **origin/main**. Existing Netlify Git production build **6afadff7dd981e0f91a35cd5** reached **ready/published at 16 Nov 2026 10:50:50.905 GMT**, source **6708100**. This completes the specific cache-release decision; earlier morning local-only/approval-pending notes are historical. Original isolated candidate branch/worktree is retained clean as provenance.

**Release validation:** readiness **READY** for the approved cache-only scope: no database, setting, consent-runtime, event taxonomy, form-content or authoring-copy change. Earlier full **npm test PASS (354 public files)** and local 1280/390/320 px evidence are reused only after byte-for-byte comparison of all five approved files; the only intervening base change was programme documentation. Fresh on-main **npm run build:site + npm run check:site PASS (354 public files)**, `node --check` on helper/finalizer, dist sitemap/feed XML and `git diff --check` PASS. No hook or check bypass.

**Fresh live audit, 10:51:54 GMT:** all **45 analytics-bearing generated HTML routes** returned HTTP 200 and referenced content revision **e12b17600a91**. Live `https://www.duniaops.com/js/analytics.js?v=e12b17600a91` returned HTTP 200, byte-identical to tracked analytics, SHA-256 prefix **e12b17600a91**; header remains **public,max-age=31536000,immutable** on the newly keyed URL. This proves delivered HTML/script consistency, not universal adoption by already-open tabs, invalidation of old cached HTML, or lead uplift.

**Live browser smoke, 10:52–10:53 GMT:** proof CTA at **1280×844**, checklist and AI CTAs at **390×844** reached the correct visible Rescue/AI form selection, used the new analytics URL and had no horizontal overflow. Optional cookies explicitly rejected; no GA4 script loaded in the inspected document. Mobile form visual check passed; viewport reset. No successful form submission, notification test, private write, Google request or new screen-reader certification. Actual W06/W08 end-to-end delivery stays **NOT VERIFIED**; VoiceOver remains Ibrahim-confirmed DONE. GSC/GA4/private metrics above remain the morning account reads, not reread as part of publication.

**Separate actual-release observation clock:** first full day **17 Nov**, excluding partial release day 16 Nov. **7 dates 17–23 Nov → observe 23 Nov / retry 27 Nov**; **14 dates 17–30 Nov → observe 30 Nov / retry 4 Dec**. Codex owns these reads in existing Monday/Friday runs; report delayed coverage as PARTIAL without substituting older ranges. **28 dates 17 Nov–14 Dec** fall **after the programme's 7–11 Dec verification tail**: NOT DUE and not scheduled by the current automation. Preserve execution end 5 Dec and automation end 11 Dec; **11 Dec handover** must name this remaining cohort, programme owner **Ibrahim**, proposed read **18 Dec** by Codex if a post-programme follow-up is authorised. No duplicate reminder or silent schedule extension.

Original W08 **30 Oct–26 Nov**, W07 **20 Oct–16 Nov**, 9 Nov technical/link **10–16 Nov / 10–23 Nov / 10 Nov–7 Dec**, and 12 Nov origin-tag **13–19 Nov / 13–26 Nov / 13 Nov–10 Dec** remain separate. Ranges spanning **16 Nov** now additionally carry the cache-revision annotation. The next existing **20 Nov** execution retains cohort retries, outstanding W05/W08 Google states, private read-only reconciliation and Week 11 evidence assessment; no second deployment is required for this released fix.

**Release tracking / automation:** existing heartbeat updated to the approved live cache release and its separate observation ranges; ACTIVE prompt, unchanged schedule and target read back. No duplicate or schedule extension. Record consistency and `git diff --check` PASS; tracking commit uses [skip netlify].

## Week 11 Friday verification — 20 November 2026

**Execution:** Friday **20 Nov, Day 75 / Week 11**, optimisation phase, Spec 014. Fresh authenticated GSC/GA4/private reads during **09:00–09:11 GMT**; Codex executor, Ibrahim programme owner. Earlier dated readings remain historical. No new article, source implementation, deployment, form submission, indexing/validation request, customer message or private-record write.

### GSC complete-boundary and due fixed cohorts

Property **`sc-domain:duniaops.com`**, **Web (text)**, daily grain, all countries/devices, no query filter; each page uses its **exact www canonical URL**. Standard three-month chart **19 Aug–18 Nov** establishes **18 Nov as the latest observed standard reporting boundary**, report freshness **3.5h** throughout these captures. Normal source revisions remain possible. No domain/product totals are used to certify a corporate URL.

**W07 first full daily 28-date range 20 Oct–16 Nov: DONE, 28/28 source-covered dates** for all three URLs. This completes the 16 Nov 26/28-date attempt, without relabelling the legacy revision-inclusive 19 Oct–1 Nov or full-daily 20 Oct–2 Nov observations.

| Source path → exact canonical URL | Impressions | Clicks | CTR | Average position |
|---|---:|---:|---:|---:|
| `content/blog/software-project-rescue-uk.md` → `https://www.duniaops.com/blog/software-project-rescue-uk` | 11 | 0 | 0% | 7.5 |
| `content/blog/when-to-hire-devops-consultancy-uk.md` → `https://www.duniaops.com/blog/when-to-hire-devops-consultancy-uk` | 9 | 0 | 0% | 18.2 |
| `services/devops-and-cloud-consultancy.html` → `https://www.duniaops.com/services/devops-and-cloud-consultancy` | 126 | 0 | 0% | 58.3 |

Source revision remains **19 Oct 12:34 BST**, `c145541` / deploy `6ad600380c53a989007003c6`, Ibrahim owner. No new publication/index-state read of these three URLs, impact attribution or lead-success claim. Low-volume article signals do not justify a rewrite.

**Separate 9 Nov technical/link first-seven-date range 10–16 Nov: DONE, 7/7 source-covered dates.**

| Exact canonical page | Impressions | Clicks | CTR | Average position |
|---|---:|---:|---|---|
| `https://www.duniaops.com/work/fragmented-application-estate-modernisation` | 0 | 0 | No meaningful rate | No observed rank |
| `https://www.duniaops.com/resources/software-project-handover-checklist` | 0 | 0 | No meaningful rate | No observed rank |
| `https://www.duniaops.com/services/custom-software-development` | 6 | 0 | 0% | 73.3 |
| `https://www.duniaops.com/blog/bespoke-software-development-cost-uk` (existing linked destination) | 0 | 0 | No meaningful rate | No observed rank |

This closes the 16 Nov 5/7-date attempt. Original asset dates and the **9 Nov 10:43:32 GMT** breadcrumb/link release remain distinct. The range spans the **12 Nov origin-tag** and partial **16 Nov cache** revisions; do not call it an isolated intervention. Next technical/link range **10–23 Nov**, observe **23 Nov / retry 27 Nov**, then **10 Nov–7 Dec**, observe **7 Dec / retry 11 Dec**.

**Separate 12 Nov origin-tag first-seven-date range 13–19 Nov: PARTIAL.** Actual explicitly captured **13–18 Nov**, **6/7 intended dates** within the standard boundary; both W08 exact canonical pages **0 impressions / 0 clicks / no meaningful CTR or position**. Missing **19 Nov** is not a zero observation. **Codex retries the unchanged intended 13–19 Nov range on 23 Nov**. Subsequent **13–26 Nov → 27 Nov** and **13 Nov–10 Dec → 11 Dec** remain distinct. This cohort spans the 16 Nov cache revision.

Closed W06 28-date and original W08 14-date coverage were not repeated. Original W08 **30 Oct–26 Nov** remains **26 Nov / retry 27 Nov**, carry to **30 Nov** if delayed. Cache full-daily **17–23 Nov → 23/retry 27 Nov** and **17–30 Nov → 30 Nov/retry 4 Dec** are future checkpoints, not completed today. Cache **17 Nov–14 Dec** remains outside the current tail: 11 Dec handover, Ibrahim owner, proposed 18 Dec read only with separately authorised continuation. Existing schedule is preserved.

### Fresh three-URL Index/enhancement verification

- **W05-B cost guide:** still **URL unknown to Google**, no detected referring sitemap/page, last crawl N/A. Current cause **NOT VERIFIED**; **Codex 23 Nov**, no repeat request. Earlier discovered-not-indexed observations remain dated.
- **W08 proof:** indexed, **one invalid Breadcrumbs item**, stored smartphone crawl **2 Nov 20:01:06**, fetch successful, crawl/index allowed, inspected self-canonical selected; reported sitemap/referrer is the corporate sitemap.
- **W08 checklist:** indexed, **one invalid Breadcrumbs item**, stored smartphone crawl **2 Nov 19:54:13**, fetch successful, crawl/index allowed, inspected self-canonical selected. Sitemap field now says **Temporary processing error**; sitemap is the reported referrer. Public sitemap/HTTP checks pass, so this is not a diagnosed public sitemap defect.

**Post-fix Google recrawl/reprocessing remains NOT VERIFIED**, Codex retry **23 Nov**, without submitting live tests/validation/indexing requests. Domain overview counts are not a refreshed 14-URL Google inventory. W03-B's 16 Nov indexed state remains dated; its closed non-indexed item was not reopened.

### GA4 complete prior-day comparison — refreshed independently

Fresh **Traffic acquisition → Session source/medium**, **DuniaOps – GA4**, All Users, **100% of available data**, daily grain. Recorded property timezone **Europe/London** is retained, not rechecked in Admin. Current **23 Oct–19 Nov**, previous adjacent **25 Sep–22 Oct**, 28 dates each. GA4 latest complete prior calendar day **19 Nov** differs from GSC's standard **18 Nov** boundary. Previous-period comparison was explicitly selected; key-event selector explicitly **`generate_lead`**.

| Metric | 23 Oct–19 Nov | 25 Sep–22 Oct |
|---|---:|---:|
| Sessions | 36 | 34 |
| Engaged sessions | 24 | 18 |
| Engagement rate | 66.67% | 52.94% |
| Average engagement/session | 43s | 42s |
| All event count | 183 | 170 |
| Selected `generate_lead` key events | 0 | 5 |
| `google / organic` sessions / engaged | 2 / 2 | 7 / 5 |
| `google / organic` selected `generate_lead` | 0 | 2 |

Google/organic average engagement **35s / 10s**, all events **16 / 48**. Direct **27 sessions / 15 engaged / 0 selected leads** versus **7 / 3 / 0**; GitHub referral **4 / 4 / 0** versus **7 / 5 / 1**; LinkedIn **2 / 2 / 0** versus **6 / 1 / 0**. Loopback QA referral **1 session / 1 engaged / 0 leads** versus **3 / 1 / 0**. ChatGPT ai-assistant and organic rows are zero current versus **2 / 1 prior sessions**, one prior key event each; not verified Google-organic enquiries.

**Limits:** no hostname/corporate-page filter, so product-subdomain traffic, including the intervening Lumo launch, may be included. The higher session total is not proof of corporate acquisition or the cache fix's effect. Consent, QA/referral traffic, small samples and lack of an authorised safe event/submission identity join remain. The known 19 Oct test is in the previous window, but no exact GA4-to-submission join was established. All events are not lead events; GA4 key events are not qualified leads. Frozen historical/Day-60 ranges remain separately dated.

### Fresh restricted ledger / Netlify reconciliation

Fresh metadata and bounded Sheet reads plus six returned Netlify records: **0 qualified organic / 0 qualified / 5 tests / 1 unresolved**. Latest returned submission remains **29 Oct 12:42:55.915 UTC**; aggregate form activity **20 Nov 07:46:34.953 UTC** does not establish a new verified enquiry. **Five exact private-ID matches** plus the known **19 Oct 14:17 UTC** synthetic test matched by minute and controlled test/service/landing fields; its private lookup ID remains absent. No per-record spam/verified flags or exhaustive spam-queue audit are exposed by this connector.

The remaining private classification is **unresolved / insufficient_evidence**, next action reply, last updated **2 Nov 10:49 UTC**. Private fit/reply remains Ibrahim-owned, overdue from 2 Nov, nearest review **20 Nov**, re-read by Codex **23 Nov**. No identifiers/messages are copied into Git, no private Sheet classification changed and no message sent. This read-only reconciliation is DONE within explicit differences; human qualification is **NOT DONE**. This unchanged owner exception was already reported; no repeated permission or generic user checklist.

### Current live/code verification and intervening product revision

Fresh **14-core-URL** GET/canonical/public-sitemap/no-noindex and current-analytics-reference audit **PASS at 09:08:24.754 GMT**. Live analytics content hash is now **`ec2b5da81a16`**, HTTP 200 and byte-identical to current tracked source, **Cache-Control: public,max-age=31536000,immutable**; all 14 audited HTML routes request that matching key. The 16 Nov fingerprint mechanism has therefore produced a different key for changed bytes, rather than pinning the old `e12b17600a91` value.

Intervening source commit **`78daaa1`**, committed **19 Nov 10:58 UTC**, adds Lumo-specific Turkish consent-banner copy to shared `js/analytics.js`; first live time of that source change is **NOT VERIFIED by this run**. Current ready production is **`6aff92454064571d6c4f4470` / `f236614`**, published **20 Nov 00:20:36.001 GMT**. These product changes are preserved, not authored/deployed by this check. Do not present current runtime bytes as identical to the 16 Nov tested candidate or attribute product traffic to the corporate programme. Retain the 16 Nov cache cohort clock with an intervening shared-runtime change caveat; do not reset original asset clocks.

Fresh **`npm run check:analytics` PASS** (controlled CTA/consent/unknown-origin VM plus four cache regressions) and **five breadcrumb regressions PASS**. Live Chrome walks of **five services plus proof/checklist**, each at **1280×844 and 390×844**, passed correct visible service selection, matching new script key, no horizontal overflow and no GA4 script after explicit cookie rejection. Mobile form visual review also passed **320×740**; viewport reset. Hidden attribution is covered by local VM tests, not an independent rendered hidden-field certificate. No successful form submitted, no notification/GA4 delivery or new VoiceOver runtime claim.

No fresh full **npm test/build** is asserted: this is documentation-only programme maintenance, and current product/source differs from the historical 16 Nov full-suite candidate. The historical approved cache-release validation remains dated. Actual W06/W08 production delivery stays **NOT VERIFIED**, with no newly granted test authority. VoiceOver remains **DONE — Ibrahim-confirmed 10 Nov**.

### Friday disposition / next execution

Spec 014 explicitly assesses every deliverable/acceptance criterion: four deliverables **DONE within stated scope**, classification **NOT DONE**, actual acknowledgement delivery **NOT VERIFIED**; acceptance A1/A2/A4 **DONE within bounds**, A3/A5/A6 **NOT VERIFIED** because actual production delivery remains untested. Selected cache implementation/release is complete, not awaiting a second deployment. No blanket weekly/programme PASS and no speculative new article/title rewrite; optional W04-B decision remains the dated 16 Nov HOLD, not a new page-performance read.

**Codex 23 Nov:** retry origin-tag **13–19 Nov**, read technical/link **10–23 Nov** and cache **17–23 Nov** with honest source limits, recheck W05/W08 states and read-only private aggregates, start Week 12 from its complete spec and current proof/permission evidence. W07 28-date and technical/link first-seven-date observations are now closed, not recurring blockers. Original W08 **26/retry 27 Nov**, origin-tag **27 Nov**, later cache/technical/tail dates and single automation remain unchanged.

**Friday record / automation validation:** existing single heartbeat updated to the closed W07/technical seven-date observations, partial origin retry and 23 Nov Week 12 carry-in; ACTIVE prompt, unchanged schedule/end and target read back. Documentation consistency/privacy review and `git diff --check` PASS. Tracking commit uses [skip netlify]; no deployment or duplicate reminder.

### 22 November 2026 — Lumo draft measurement boundary

A user-authorised first-party Lumo case draft has been prepared for review in the isolated `codex/lumo-case-study-draft` worktree; see Spec 015 and `lumo-case-study-editorial-review-2026-11-22.md`. No fresh GSC/GA4/private-ledger read was performed for drafting; 20 November source observations retain their original dates. There is no live corporate article or first-production timestamp. Its provisional 22 November front-matter date starts no cohort. After explicit publication approval and verified first-live evidence, Codex will record exact-page GSC and consent-limited GA4 windows using the existing contract, with separate 7/14/28 complete daily post-live ranges. No qualified-lead, traffic or ranking outcome is claimed. Ibrahim reviews the draft, target 23 November or his next reply; Codex owns revisions and later authorised record maintenance.

### 22 November 2026 — Lumo publication approved; release preparation

Ibrahim reviewed the draft and explicitly authorised its Lumo-style cover and publication, then requested relevant inline visuals. This supersedes the earlier draft-only approval boundary for this candidate. The approved prose is retained, with two captioned SVG explanations of the documented local-analysis and review/removal flows; no synthetic performance chart. Built-in image generation produced an original Lumo-style hero, inspected and exported to 1200×630 JPEG. `draft: false`; no `updated` on this first publication. Mobile service and the existing AI production article now link to the case. Publication through the existing origin/main Netlify Git build is authorised; no new account setting, form submission, indexing request, outreach or review request is implied. Actual commit/deploy, first-live timestamp and observation dates will be recorded after verification. Codex owns release/checks; Ibrahim remains programme/factual owner. Other due cohorts and Week 12 authority work remain open and unchanged.


### 22 November 2026 — approved illustrated Lumo release candidate

Ibrahim explicitly approved the Lumo-style cover and publication, then requested relevant inline visuals. Final candidate includes a unique 1200×630 Lumo-style JPEG, two clearly labelled explanatory SVG diagrams, the reviewed article and contextual links from Mobile App Development and the existing AI production-readiness post. Previous draft-only approval/hero blockers are closed. Full final `npm test` PASS (449 public files), generator/metadata/discovery checks, XML and `git diff --check` PASS; browser desktop 1440×1000/mobile 390×844 smoke and all three external article-source GETs PASS. Detailed provenance, scope and readiness are in `lumo-case-study-editorial-review-2026-11-22.md`. No fresh GSC/GA4/private-ledger read or new performance claim. Production commit/deploy/time and observation dates remain pending actual release verification; Codex executes this authorised publication now, with no indexing request, account setting change or outreach. Remaining Week 12 authority work stays open.

### 22 November 2026 — Lumo publication verified

- **Actual release:** `https://www.duniaops.com/blog/building-a-privacy-first-ios-app-lessons-from-lumo`; source `content/blog/building-a-privacy-first-ios-app-lessons-from-lumo.md`; category `mobile-app-development`, `draft: false`. First production **22 November 2026 08:54:06.813 GMT**, ready Netlify production deploy `6b02ad9fe50f6b98afa405e1`, release commit `04b8a27c545459bb9f8bf92c654d5d08bd67a24c`. Git `main` was fast-forwarded from verified `bb6ad5a` to the clean exact candidate and normal-pushed to verified `origin/main`; remote hash matched. No manual deployment, branch protection bypass, hook change or history rewrite.
- **Approval / change:** Ibrahim approved the reviewed Lumo draft, a Lumo-style cover and then additional inline visuals in this chat. Cover is original generated concept artwork; two original SVGs explain device-side photo analysis and explicit removal review. First-party owned product, not client proof. One actual primary corporate publication in the 16–22 November week, delivered early for Week 12; do not move its live date to 23 November or commission another quota article.
- **Fresh production evidence:** GET capture **22 November 08:54:53 GMT**: article, 1200×630 hero, both SVGs, homepage, blog index, feed, sitemap, Mobile App Development and linked AI production article all HTTP 200. Canonical and OG image match; both diagrams are present; all three visual assets byte-match committed files. Production browser shows the correct article/cover. Local 1440×1000 and 390×844 checks passed without overflow, images load, mobile menu toggles; image alt/heading/navigation semantics checked. Skip-link keyboard activation changed the target hash; this is not a focus-management certificate or a fresh VoiceOver test.
- **Validation:** final candidate `npm test` PASS, **449 public files**; JS syntax, XML (feed/sitemap/two SVGs), metadata/discovery/source-link checks and `git diff --check` PASS. No production form, indexing request, contact/outreach or private-ledger write. No fresh GSC/GA4/private reconciliation; prior 20 November account evidence keeps its capture date. Lumo indexing, traffic and qualified conversion remain **NOT VERIFIED**, not zero or inferred from release checks.
- **Measurement / ownership:** release day 22 November is partial and excluded from the new complete daily ranges below. Existing W08 original and 9/12/16 November revision windows remain separate. No older service/article original clock is reset by the small contextual-link additions. Codex owns routine observations; Ibrahim remains programme owner.

| Lumo original cohort | Intended complete daily dates | Existing checkpoint / retry | State / owner |
|---|---|---|---|
| 7 dates | 23–29 November 2026 | 30 November / 4 December if delayed | NOT DUE; Codex reads GSC/GA4 at independent complete boundaries |
| 14 dates | 23 November–6 December 2026 | 7 December / 11 December if delayed | NOT DUE; Codex, within verification tail |
| 28 dates | 23 November–20 December 2026 | Proposed 21 December, outside current programme/tail | NOT DUE; Ibrahim owns handover; Codex read only if post-programme continuation authorised |

- **Automation:** the existing single `duniaops-seo-60-30-takip` prompt now recognises the completed Lumo release and these ranges; ACTIVE prompt, unchanged schedule/end and target were read back and matched. No duplicate reminder or extension. Carry the 28-day range in the 11 December handover.
- **Remaining:** Week 12 authority/profile research, bounded draft messages and distribution remain separate unfinished deliverables; Codex starts the existing 23 November work under Spec 015, with external mutations/sends requiring their own authority. This record does not close the whole week or any earlier qualification/delivery/Google-state exception.

### 22 November 2026 09:32 GMT — smaller diagrams, Lumo identity and App Store link

User-requested presentation update is LIVE: release `aaeff75bf9f96f795f435e5a9f35f9f7aed02e62`, ready production deploy `6b02b68225f0507b6bf17510`, published **22 November 09:32:00.435 GMT**. The two inline diagrams now use self-contained `assets/blog/lumo-on-device-analysis-flow-compact-v2.svg` and `assets/blog/lumo-review-and-removal-flow-compact-v2.svg`: desktop width **480 px** (previously 720), centred; mobile remains **335 px** at a 390 px viewport. Each embeds a resized copy of the actual owned Lumo icon. Final `npm test` PASS (**451 public files**); SVG/feed/sitemap XML, JS syntax and `git diff --check` PASS. Versioned URLs avoid reusing the one-year immutable cached assets; original SVGs remain available. The existing official `assets/products/download-on-the-app-store.svg` badge links to `https://apps.apple.com/gb/app/lumo-photo-culling/id6799718934`, with accessible link text via image alt.

Final `npm test` exit 0 (**451 public files**), XML and `git diff --check` PASS; desktop 1440×1000/mobile 390×844 have no horizontal overflow. Browser verifies smaller diagrams, visible Lumo icon and correct badge target; no new VoiceOver or production form test claimed. Fresh **09:33:34 GMT** GETs verify the article, both new SVGs and badge HTTP 200; all three assets byte-match source. Main was normally pushed to verified origin/main. No shared CSS, hero, factual narrative, Google/account setting or automation schedule change.

This is a same-day presentation revision, not another primary asset or a measured conversion result. Original first production **08:54:06.813 GMT on 22 November** remains unchanged. Keep full-daily **23–29 Nov → 30 Nov/retry 4 Dec**, **23 Nov–6 Dec → 7 Dec/retry 11 Dec**, and the out-of-tail **23 Nov–20 Dec** handover exactly as registered. Annotate this revision when reading those original cohorts; do not reset them or infer app downloads/qualified leads from a badge. Codex owns routine observations; Ibrahim remains programme owner. No fresh GSC/GA4/private-lead read was performed for this visual update.

### 22 November 2026 11:49 GMT — branded banner with working App Store action

Explicit user-requested banner update is LIVE: source **`4a1404d035d1fdfe198734c5c8b731b57083ff36`**, ready Netlify production deploy **`6b02d6a935e1c48cfedafb6b`**, first published **22 November 11:49:10.935 GMT**. Lumo's real icon and name sit at the top left of the existing cover; the official linked App Store badge sits at the bottom right, **260 px** wide on desktop / **148 px** on small screens. These are real HTML elements over the unchanged cover raster, allowing a named keyboard-accessible link and an exact official badge. The owned logo is resized to `assets/blog/lumo-banner-icon-128.png` (~13 KiB); no generated replacement branding. The click opens the public Lumo App Store page (`id6799718934`); installation/purchase is left to the user and App Store, not forced by the website.

Implementation is an explicit `heroProduct: "lumo"` opt-in, a controlled product renderer and dedicated `/css/blog-product-hero.css?v=b848d8996033`. The stylesheet key derives from its bytes, respecting the existing immutable CDN cache. No global CSS or other article output changes; social/card cover artwork, article narrative, existing compact diagrams and original publication date remain unchanged. New regression coverage verifies the named official store action, content-derived style key, absence on ordinary articles and rejection of unsupported product metadata; `npm test` includes all four tests after the build.

**Validation PASS:** final full `npm test` exit 0 (**453 public files**, four new regressions 4/4); both JS syntax checks, sitemap/feed XML and `git diff --check`. Browser at 1440×1000, 390×844 and 320×780 shows no horizontal overflow or logo/badge overlap. Desktop logo is 64 px; mobile badge target height is ~49 px. The badge receives pointer input and keyboard focus has a visible 3 px outline. Preflight Enter activation and an actual production mouse click both opened the correct public Lumo App Store page; no installation, payment, form submission or account mutation was performed. Fresh **11:50:03 GMT** GETs: article, logo, fingerprinted CSS and badge HTTP 200; all three asset responses byte-match committed source. Production render confirms the loaded logo and 260 px linked badge. Git normal-push to verified origin/main completed; no manual deploy, history rewrite, hook or account setting change.

This is a same-day presentation/navigation revision, not another primary asset or proven conversion improvement. Record this annotation with the original **22 Nov 08:54:06.813 GMT** publication and the separate **09:32** compact-diagram revision. Retain **23–29 Nov → 30 Nov/retry 4 Dec**, **23 Nov–6 Dec → 7 Dec/retry 11 Dec**, and out-of-tail **23 Nov–20 Dec** handover unchanged. No fresh GSC/GA4/private-lead read, app-download count or lead classification is inferred from the link test. Codex owns routine checks; Ibrahim remains programme owner. The existing single automation and its schedule need no change for these unchanged observation dates.


## 23 November 2026 — Week 12 Monday execution, resumed and reconciled

**Phase / owner:** Monday, Europe/London, Week 12 / execution Day 78, optimisation; Spec 015. Codex executes routine reads/records; Ibrahim remains programme owner. Fresh morning account capture **09:00–09:19 GMT** is retained with its own time; resumed Google/live/GA4-subset checks **10:16–10:24 GMT** complete the interrupted run. No 20 November observation is relabelled fresh. The initial scheduled turn ended with an unrelated LinkedIn answer before record maintenance; that was not programme completion. This dated entry records actual recovered evidence and remaining limits.

### GSC programme comparison and coverage

**Property:** `sc-domain:duniaops.com`; Performance, Web (text), daily, all countries/devices, no query filter. Programme comparison has no page/hostname filter; product subdomains are included. Latest standard completed chart date **21 November**, freshness **4–4.5 hours** during the morning reads. Current **25 Oct–21 Nov**, previous adjacent **27 Sep–24 Oct**, 28 dates each: **10 / 5 clicks**, **1.7k / 898 impressions** (current UI-rounded, not an exact 1,700), **0.6% / 0.6% CTR**, **56.0 / 53.9 position**. Picker boundaries were checked; an accessible comparison-chart date label had an Invalid Date/1970 display defect and is not used as the period evidence. Domain totals cannot establish corporate page success.

Exact-page observations below use the named **www canonical**, Web/daily/all countries/devices/no query filter. A zero-impression UI position/CTR of zero is recorded as no meaningful rank/rate, not position zero.

| Revision / intended range | Actual source-complete captured dates | Coverage / result | Retry / executor |
|---|---|---|---|
| 12 Nov origin tags, **13–19 Nov** | **13–19 Nov**, chart lists all seven dates | **DONE, 7/7**; proof and checklist each 0 impressions / 0 clicks, no meaningful rate/rank | Closes 20 Nov 6/7 partial; do not repeat as open |
| 9 Nov technical/link, **10–23 Nov** | Explicit subset **10–21 Nov** | **PARTIAL, 12/14**; results below | Codex **27 Nov**, same intended range |
| 16 Nov cache, **17–23 Nov** | Explicit subset **17–21 Nov** | **PARTIAL, 5/7**; bounded four-page sample below | Codex **27 Nov**, same intended range |

The GSC picker rejects 23 Nov with “Date can’t be after 2026-11-22”; the standard completed boundary is 21 Nov. The intended ranges were not shortened/replaced: the observed subsets are explicitly separate and missing dates are not zero observations. Source coverage completion is not proof of a revision's impact.

| Exact page | Technical/link subset 10–21 Nov: impressions / clicks / CTR / position | Cache subset 17–21 Nov: impressions / clicks / CTR / position |
|---|---|---|
| `https://www.duniaops.com/work/fragmented-application-estate-modernisation` | 0 / 0 / no meaningful rate / no rank | 0 / 0 / no meaningful rate / no rank |
| `https://www.duniaops.com/resources/software-project-handover-checklist` | 0 / 0 / no meaningful rate / no rank | 0 / 0 / no meaningful rate / no rank |
| `https://www.duniaops.com/services/custom-software-development` | 19 / 0 / 0% / 26.3 | 13 / 0 / 0% / 4.6 |
| `https://www.duniaops.com/blog/bespoke-software-development-cost-uk` | 0 / 0 / no meaningful rate / no rank | 0 / 0 / no meaningful rate / no rank |

The cache read is a declared four-URL sample, not all affected routes. Small, overlapping, incomplete windows and different query mixes do not support a CTR rewrite, causal cache/link improvement or lead claim. Keep original publication/revision provenance in Spec 019. Ranges cross **12 Nov origin repair**, **16 Nov cache release** and, where applicable, the separately committed **19 Nov Lumo consent-copy runtime change**; first live time of that runtime change was not established. Do not treat them as isolated experiments.

Closed W06 original 28 dates, W07 revision 28 dates, W08 original 14 dates and technical/link first seven dates remain closed; they were not reopened. Original W08 **30 Oct–26 Nov → 26 Nov / retry 27 Nov, then 30 Nov if delayed** is future. Original W08 windows spanning 9 Nov retain the mid-window breadcrumb/link annotation and subsequent shared-runtime changes.

### Google stored Index/enhancement and authority snapshot

Fresh **10:17–10:20** stored Google Index reads, no live test/request:

- **W05-B cost guide:** URL unknown to Google; no referring sitemap/page detected, last crawl N/A. Earlier discovered-not-indexed records remain dated. Cause **NOT VERIFIED**, Codex **27 Nov**.
- **W08 proof:** indexed, one invalid Breadcrumbs item, stored smartphone crawl **2 Nov 20:01:06**, successful fetch, crawl/index allowed, user self-canonical / Google inspected URL. Sitemap field **Temporary processing error**, sitemap shown as referring page; this differs from 20 Nov's proof field.
- **W08 checklist:** indexed, one invalid Breadcrumbs item, stored smartphone crawl **2 Nov 19:54:13**, successful/allowed/self-canonical selected. Sitemap and referring page now explicitly show the corporate sitemap, superseding its 20 Nov temporary-processing field, without a newer crawl.

Overview **114 indexed / 25 not indexed**, Breadcrumbs **13 valid / 0 invalid** is an aggregate snapshot, not a fresh all-core-URL inventory. It conflicts with the two stored per-URL invalid items and cannot close their post-fix recrawl/reprocessing exception. Codex rechecks **27 Nov**; no indexing/validation request or TEST LIVE URL. W03's indexed state remains the **16 Nov** evidence, not a new inspection today.

Fresh submitted Sitemaps report: **Success**, last read **18 Nov**, **33 discovered pages**. Fresh public sitemap has **51 URLs**, HTTP 200/parseable XML (10:18:48–10:18:51). These are different source snapshots, not proof of an invalid sitemap or all new URLs discovered. Processing/discovery cause remains NOT VERIFIED.

Fresh GSC Links read about **10:20–10:21**: **2 external links**, both reported to the homepage, displayed linking site **crunchbase.com**; **294 internal links**. This is a delayed/subset Google report, not two new earned links or a complete authority inventory. Public profile/publisher audit and unsent social copy are in [Week 12 distribution brief](week-12-authority-and-distribution-2026-11-23.md).

### GA4 independently completed boundaries

Morning fresh **DuniaOps – GA4 → Traffic acquisition → Session source/medium**, All Users, daily, **100% available data**; explicitly selected **generate_lead**. Current **26 Oct–22 Nov**, previous **28 Sep–25 Oct**, 28 dates each. Latest complete prior calendar day **22 Nov**, independently later than GSC's 21 Nov boundary. Recorded timezone **Europe/London** retained; no Admin setting rechecked/changed.

| Metric | 26 Oct–22 Nov | 28 Sep–25 Oct |
|---|---:|---:|
| Sessions | 43 | 32 |
| Engaged sessions | 31 | 18 |
| Engagement rate | 72.09% | 56.25% |
| Average engagement/session | 50s | 44s |
| All events | 221 | 167 |
| Selected generate_lead | 0 | 5 |
| google / organic sessions / engaged | 4 / 4 | 7 / 5 |
| google / organic generate_lead | 0 | 2 |

Google/organic engagement **22s / 10s**, all events **31 / 48**. Direct **32 sessions / 20 engaged / 0 leads** versus **8 / 3 / 0**; GitHub **4 / 4 / 0** versus **4 / 4 / 1**; LinkedIn **2 / 2 / 0** versus **7 / 2 / 0**; loopback QA **1 / 1 / 0** versus **3 / 1 / 0**. Each ChatGPT source category has zero current sessions versus one previous session/key event; not Google-organic qualified enquiries.

**Fresh resumed subset reads 10:22–10:24**, same property/report/All Users/daily/100%/Session source-medium/selected generate_lead, comparison disabled, no hostname/page filter:

| Fixed intended revision window | Explicit observed GA4 subset | Coverage | Sessions / engaged / all events / generate_lead | Google organic sessions / engaged / generate_lead |
|---|---|---|---|---|
| Technical/link **10–23 Nov** | **10–22 Nov** | **PARTIAL, 13/14** | 31 / 21 / 132 / 0 | 3 / 3 / 0 |
| Cache **17–23 Nov** | **17–22 Nov** | **PARTIAL, 6/7** | 29 / 19 / 115 / 0 | 2 / 2 / 0 |

The 23 Nov calendar day is still in progress, so full intended windows remain PARTIAL, **Codex retry 27 Nov**. Technical subset direct 26/16/0, loopback 1/1/0, LinkedIn 1/1/0; cache subset direct 26/16/0 and LinkedIn 1/1/0. These are property-wide directional context, not W08-specific delivery, corporate acquisition or proof of cache effectiveness. No corporate hostname/page filter, product launch/QA/referral traffic, consent and tiny samples limit interpretation; no safe GA4-submission identity join established. Key events are not qualified leads. Lumo's complete seven-date observation is NOT DUE; an early home-card view count is not substituted for it.

### Private reconciliation — same-day morning read, no private write

Fresh restricted Sheet metadata/Overview/bounded ledger reads and six returned Netlify submissions at **09:00–09:19**: **0 qualified organic / 0 qualified / 5 tests / 1 unresolved**. Latest returned submission **29 Oct 12:42:55.915 UTC**; aggregate form activity **23 Nov 04:37:35.384 UTC** is not evidence of a new enquiry. Five exact private-ID matches plus the known **19 Oct** synthetic test matched by minute/controlled fields; its missing lookup ID remains a limitation. Template row excluded. No per-record spam/verified flags or exhaustive spam queue are exposed by the connector.

Remaining private classification is insufficient_evidence, unchanged since **2 Nov 10:49 UTC**; Ibrahim retains factual fit/reply ownership, NOT DONE and already reported. Routine read-only reconciliation is DONE, not qualification. Next Codex aggregate/classification reread **27 Nov**; no repeated user request, private identifier/message/Sheet URL in Git, private edit or contact. Actual W06/W08 production acknowledgement/notification/GA4 delivery stays **NOT VERIFIED**; no authorised submission was added.

### Live audit, validation and execution disposition

Fresh **10:18:48–10:18:51 GMT** GET audit: all **14 core URLs plus the separately counted Lumo article** return 200 without redirect, exact self-canonical, no meta/header noindex, and membership in the 200/parseable corporate sitemap. All 15 use **ec2b5da81a16**; delivered analytics bytes match current `js/analytics.js`, HTTP 200, one-year immutable Cache-Control. This is HTTP/source verification, not a new visual/mobile/VoiceOver or successful-form test.

Read-only Netlify current ready production deploy **6b04109120c1aa73380f807e**, source **689ff5d7e543727f9b5ba224daac6241a53ec78f**, published **23 Nov 10:08:37.736 GMT**, is a separate Rockimals release. It is not a new corporate Lumo/W08 release or a deployment made by this programme run. Original/revision clocks remain fixed.

Fresh local **npm run check:analytics PASS** (attribution guard plus four cache regressions), **npm run check:breadcrumbs PASS** (five regressions). Documentation-only maintenance does not require/reassert a fresh full npm suite; the 22 Nov 453-file Lumo suite remains historical exact-candidate evidence. Record consistency, privacy/path review and `git diff --check` are checked before the documentation commit. No source/site/content change, deployment, production form, account mutation or outreach. VoiceOver stays DONE from Ibrahim's explicit 10 Nov confirmation.

Monday execution and the operational week plan are in Spec 015. Codex owns profile/eligible-target/review preparation by the next existing **27 Nov** run, **26 Nov** original W08 observation, and **27 Nov** technical/cache retries, origin-tag 14-date read and Friday criterion assessment. No separate Tuesday/Wednesday run is claimed or created. Lumo original **23–29 Nov → 30 Nov/retry 4 Dec**, **23 Nov–6 Dec → 7 Dec/retry 11 Dec** remain NOT DUE. Beyond-tail cache **17 Nov–14 Dec** and Lumo **23 Nov–20 Dec** go into the **11 Dec handover**, Ibrahim owner, proposed 18/21 Dec Codex reads only with separately authorised continuation. Execution end **5 Dec** and verification end **11 Dec** are unchanged. No new article or site-wide title rewrite is supported by these observations.

**23 Nov final record validation:** document consistency, new local links, privacy-marker review, fixed-range coverage assertions and `git diff --check` PASS. Existing single automation's current prompt/ACTIVE status, unchanged schedule/end and target read back and matched. Git fetch verifies origin/main at the same pre-commit source; explicit task-only documentation staging and normal push follow, with no source build/deploy.


## 26 November 2026 — W08 original 28-date checkpoint

**Capture / phase / executor:** Thursday **26 Nov 09:00–09:03 GMT**, Europe/London; **Week 12 / Day 81**, optimisation, Spec 015. Codex executes and records; Ibrahim remains programme/asset owner. This is the scheduled original W08 observation, not a refresh of the separate 9/12/16 November revision cohorts or the Lumo article.

**Fixed intended full-daily range: 30 October–26 November, 28 dates. PARTIAL, not complete.** First production remains **29 Oct 14:39:59 GMT**, `4134796` / `6ae35aaf6ef383d164041aec`; same-day visual revision **14:50:21 GMT**, `5a0b0b9` / `6ae35d1d91090e885022637f`. The intended range is not replaced by either source's available subset. It spans the approved **9 Nov breadcrumb/link**, **12 Nov origin-tag**, **16 Nov cache** and later **19 Nov shared analytics consent-copy** changes (the last change's first-live time was not established). No isolated intervention or ranking/lead effect is claimed.

### GSC exact-page observation

Fresh property **sc-domain:duniaops.com**, Performance, **Web (text)**, **Daily**, all countries/devices, no query filter, **Exact URL** for each www canonical. Standard three-month chart ends **24 November**, freshness **2.5 hours**. Attempting intended end 26 November is rejected with **Date can't be after 2026-11-25**. A separately labelled source-complete subset **30 Oct–24 Nov** was selected; both Days reports show **26 rows**, newest **24 Nov**, matching the standard boundary. Missing **25–26 Nov** are not zero observations. A date-picker validation error persisted after typed correction; selecting 24 Nov through the visible calendar cleared it before applying the report.

| Asset / source / exact live URL | Actual captured subset | Coverage | Impressions | Clicks | CTR | Average position |
|---|---|---|---:|---:|---|---|
| W08-A, `work/fragmented-application-estate-modernisation.html`; `https://www.duniaops.com/work/fragmented-application-estate-modernisation` | 30 Oct–24 Nov | **PARTIAL, 26/28 intended dates** | 0 | 0 | No meaningful rate | No observed rank |
| W08-B, `resources/software-project-handover-checklist.html`; `https://www.duniaops.com/resources/software-project-handover-checklist` | 30 Oct–24 Nov | **PARTIAL, 26/28 intended dates** | 30 | 0 | 0% | 22.9 |

These observations do not close the original 28-date cohort or imply qualified enquiries. The earlier complete 14-date and origin-tag seven-date observations remain closed with their own dates. **Codex repeats intended 30 Oct–26 Nov at the existing 27 Nov run; if still source-incomplete, 30 Nov**, without inventing a reminder or shortening the range.

### Independently completed GA4 context

Fresh **DuniaOps – GA4**, Traffic acquisition → **Session source/medium**, All Users, **Daily**, **100% available data**, comparison disabled, selected **generate_lead**. Explicit actual range **30 Oct–25 Nov**, **27/28 intended dates**, latest complete prior calendar day **25 Nov**, independently later than GSC's 24 Nov. Recorded property timezone Europe/London retained; not rechecked in Admin. The current 26 Nov day is incomplete; intended 30 Oct–26 Nov remains PARTIAL, same **27 Nov / 30 Nov** retry rule.

Property totals **44 sessions / 28 engaged / 63.64% engagement / 41s average engagement per session / 191 all events / 0 generate_lead**. Source rows (sessions / engaged / selected generate_lead): direct **33/18/0**, GitHub **4/4/0**, Google organic **3/3/0**, LinkedIn **3/2/0**, loopback QA **1/1/0**. Google organic all events **28**, average engagement **24s**. No hostname or W08 page filter: these totals are explicitly property-level context, not W08 page performance, a new corporate acquisition conclusion, delivered forms or qualified leads. Product, QA/referral and consent effects remain; no event/submission identity join was established.

### Bounded live audit and carry-over

Fresh public GETs **09:03:10–09:03:12 GMT**: both exact W08 URLs return **200**, no redirect, self-canonical, no meta/header noindex and membership in the **HTTP 200 / parseable 51-URL sitemap**. Both reference analytics **ec2b5da81a16**; the public script is HTTP 200 and byte-matches current `js/analytics.js`. These are HTTP/source checks, not fresh visual, mobile, screen-reader, stored Index/enhancement, delivery or full npm-suite evidence. Independent Lumo product CSS/localisation commits **6ac7169 / a56a8c0** observed in local history do not reset W08 source/publication clocks; no source edit or deployment was made by this run.

No new stored Google Index, private-lead reconciliation, rolling programme comparison, authority outreach or full accessibility test was due/read on this bounded checkpoint. Their **23 Nov** (or explicitly earlier) records remain dated, not current account reads; outstanding Google/private/authority work remains **Codex 27 Nov**. VoiceOver stays **DONE from Ibrahim's 10 Nov confirmation**, not reopened. Actual W06/W08 production delivery remains **NOT VERIFIED**; no production submission, notification test, private write, message, indexing/validation request, publication or deployment.

Specs **003/011/012/015/019** updated with this measurement entry. Validation for documentation-only maintenance: dated-record/coverage/privacy/path consistency and `git diff --check`; no fresh full npm or old release-suite reuse claimed. The existing single automation already covers 27/30 Nov retries, all later original/revision/Lumo dates and the 11 Dec handover; schedule, end and prompt need no change. This partial read introduces no new user action or content decision.

**26 Nov documentation validation:** dated-record/date-count/privacy/source-path consistency and `git diff --check` PASS. Six explicit task-related documentation paths only; no source build or production test required/performed for this record update. Normal origin/main publication uses `[skip netlify]`; existing automation schedule/target/end are unchanged.


## 27 November 2026 — Week 12 Friday execution and assessment

**Date / scope / executor:** Friday, **Week 12 / Day 82**, optimisation, Spec 015, Europe/London. Private/public research captures **09:00–09:08 GMT**; account performance/Index/Links **09:08–09:11**; live audit **09:10:54–09:10:57**. Codex executes/maintains records, Ibrahim owns programme/factual decisions. Latest 26 Nov W08 PARTIAL is historical, not fresh or complete evidence. No new corporate content, source change, form or deployment.

### GSC source boundary, programme comparison and fixed cohorts

Fresh **sc-domain:duniaops.com**, Performance, **Web (text)**, **Daily**, all countries/devices, no query filter. Standard three-month chart ends **25 November**; freshness **3.5 hours**. Programme comparison has no hostname/page filter and includes product subdomains. Separate exact date-range reads: **29 Oct–25 Nov** versus adjacent **1–28 Oct**, 28 dates each. Current/previous **7/8 clicks**, **1.79k/1.07k impressions** (both UI-rounded), **0.4%/0.7% CTR**, **54.3/56.1 average position**. Not corporate-page success, a qualified-enquiry KPI or causal improvement. Historical rolling windows retain their dates.

Cohort observations use **Exact URL**, www canonical, same Web/daily/all-country/device/no-query filters. The three zero-impression pages show UI 0%/position 0, normalised below as no meaningful rate/rank. Declared four-page sample: proof, checklist, Custom Software and cost guide; not all runtime-affected URLs.

| Cohort / intended range | Actual GSC capture / row evidence | State / page result | Next action |
|---|---|---|---|
| Original W08 **30 Oct–26 Nov**, 28 dates | **30 Oct–25 Nov**, 27 daily rows, within standard boundary | **PARTIAL, 27/28**; proof 0 impressions/0 clicks/no rank; checklist 30/0/0%/22.9 | Codex **30 Nov**, unchanged intended range; 26 Nov not a zero observation |
| 12 Nov origin tags **13–26 Nov**, 14 dates | **13–25 Nov**, 13 rows | **PARTIAL, 13/14**; proof/checklist both 0/0/no meaningful rate/rank | Codex **30 Nov**, unchanged intended range |
| 9 Nov technical/link **10–23 Nov**, 14 dates | Exact **10–23 Nov**, 14 rows | **DONE, 14/14 source-covered dates**; four-page results below | Closes 23 Nov partial; no recurring retry |
| 16 Nov cache **17–23 Nov**, 7 dates | Exact **17–23 Nov**, 7 rows | **DONE, 7/7 source-covered dates**; four-page results below | Closes 23 Nov partial; no recurring retry |

| Exact www canonical page | Technical/link 10–23 Nov: impressions / clicks / CTR / position | Cache 17–23 Nov: impressions / clicks / CTR / position |
|---|---|---|
| `https://www.duniaops.com/work/fragmented-application-estate-modernisation` | 0 / 0 / no meaningful rate / no rank | 0 / 0 / no meaningful rate / no rank |
| `https://www.duniaops.com/resources/software-project-handover-checklist` | 0 / 0 / no meaningful rate / no rank | 0 / 0 / no meaningful rate / no rank |
| `https://www.duniaops.com/services/custom-software-development` | 20 / 0 / 0% / 25.5 | 14 / 0 / 0% / 4.9 |
| `https://www.duniaops.com/blog/bespoke-software-development-cost-uk` | 0 / 0 / no meaningful rate / no rank | 0 / 0 / no meaningful rate / no rank |

Original source/live ownership remains explicit: W08-A `work/fragmented-application-estate-modernisation.html` and W08-B `resources/software-project-handover-checklist.html`, exact URLs above, owner Ibrahim. First production **29 Oct 14:39:59 GMT**, source `4134796` / deploy `6ae35aaf6ef383d164041aec`, visual revision **14:50:21**, `5a0b0b9` / `6ae35d1d91090e885022637f`. Technical/link **9 Nov 10:43:32**, origin tags **12 Nov 17:44:51.507**, cache **16 Nov 10:50:50.905**, and separately committed **19 Nov consent-copy shared runtime** remain different changes (last change's first-live time not established). Applicable windows carry mid-window annotations. Overlapping ranges, tiny samples and query mix prevent attributing rank/lead movement to any one revision; no new title rewrite or article follows. Closed original W06, W07 revision, W08 14-date and origin-tag seven-date coverage were not repeated.

### Fresh stored Google Index, sitemap and Links

**27 Nov ~09:09–09:11**, stored Index only, no TEST LIVE URL, indexing/validation request:

- **W05-B cost guide:** URL unknown to Google; no detected referring sitemap/page, crawl N/A. Earlier discovered-not-indexed snapshots remain dated. Root cause NOT VERIFIED, Codex **30 Nov**.
- **W08 proof/checklist:** both indexed, each one invalid Breadcrumbs item from stored **2 Nov 20:01:06 / 19:54:13** smartphone crawls. Fetch successful, crawl/index allowed, self-canonical selected. Both sitemap fields now **Temporary processing error**, corporate sitemap shown as referring page. Checklist field differs from 23 Nov; no newer crawl is established.
- Fresh overview **126 indexed / 29 not indexed**, Breadcrumbs **12 valid / 0 invalid**. Domain/product totals are not a fresh 14-core-URL Index inventory and do not override the two stored invalid per-URL items. Post-fix recrawl/reprocessing remains **NOT VERIFIED**, Codex **30 Nov**.
- Submitted corporate sitemap **Success**, last read **23 Nov**, **51 discovered pages**. Public sitemap fresh 200/parseable/51 URLs. The older 33-versus-51 count discrepancy is superseded at this snapshot, while stored per-URL processing flags remain unexplained. No diagnosed public sitemap defect or proof all pages indexed.
- Links: **2** external links, homepage destination, displayed **crunchbase.com** domain; **294** internal. Delayed/subset report, not newly earned links or a complete backlink count. W03-B's indexed result remains dated **16 Nov**, not reopened or freshly reread.

### Independent GA4 complete prior-day windows

Fresh **DuniaOps – GA4 → Traffic acquisition → Session source/medium**, All Users, **Daily**, **100% available data**, selected **generate_lead**. Latest complete prior calendar day **26 Nov**, independently later than GSC 25 Nov. Recorded Europe/London timezone retained, no Admin setting read/change. Rolling **30 Oct–26 Nov** versus adjacent **2–29 Oct**, 28 dates each, explicitly displayed comparison:

| Metric | 30 Oct–26 Nov | 2–29 Oct |
|---|---:|---:|
| Sessions | 45 | 37 |
| Engaged sessions | 28 | 23 |
| Engagement rate | 62.22% | 62.16% |
| Average engagement/session | 40s | 48s |
| All events | 194 | 213 |
| Selected generate_lead | 0 | 5 |
| google / organic sessions / engaged / selected generate_lead | 3 / 3 / 0 | 8 / 6 / 2 |

Current source rows sessions/engaged/leads: direct **33/18/0**, GitHub **4/4/0**, LinkedIn **4/2/0**, loopback QA **1/1/0**. Google organic events **28/51**, average engagement **24s/11s** current/previous. Two previous ChatGPT source categories each have one session/key event; neither is a Google-organic qualified enquiry.

Separate exact custom-range context reads (comparison disabled, otherwise same filters):

| Fixed intended range | Coverage in GA4 | Sessions / engaged / all events / generate_lead | google / organic sessions / engaged / generate_lead |
|---|---|---|---|
| Technical/link **10–23 Nov** | **DONE, 14/14 dates** | 34 / 23 / 142 / 0 | 3 / 3 / 0 |
| Cache **17–23 Nov** | **DONE, 7/7 dates** | 32 / 21 / 125 / 0 | 2 / 2 / 0 |
| Origin tags **13–26 Nov** | **DONE, 14/14 dates** | 40 / 24 / 158 / 0 | 3 / 3 / 0 |
| Original W08 **30 Oct–26 Nov** | **DONE, 28/28 prior calendar dates**, same exact window as current comparison | 45 / 28 / 194 / 0 | 3 / 3 / 0 |

GA4 coverage does not close either GSC partial. No corporate hostname or W08 page filter: all counts are property context, including product launches, QA/referrals and consent limitations, not individual corporate/W08 success, causal cache improvement, delivered forms or qualified leads. No safe event/submission identity join established. A prior calendar day and 100% available data do not guarantee every consented/late event has arrived. Lumo's first full seven-date range **23–29 Nov** remains NOT DUE until the existing **30 Nov** read; no early total substitutes for it.

### Fresh read-only private reconciliation

Restricted Sheet metadata/header/bounded ledger/Overview and six returned Netlify records re-read **09:02–09:04 GMT**: **0 qualified organic / 0 qualified / 5 tests / 1 unresolved**. Template excluded. Five exact private-ID joins plus the known **19 Oct 14:17** synthetic test matched by minute and controlled test/service/landing fields; missing Sheet lookup ID retained. Returned records still end **29 Oct 12:42:55.915 UTC**. Aggregate form activity **27 Nov 08:02:19.313 UTC** is not evidence of a new enquiry; per-record spam/verified flags and exhaustive spam queue are not exposed.

Unresolved insufficient_evidence classification, unknown service/home/non-organic, reply workflow and **2 Nov 10:49** update remain unchanged. Qualification/reply stays **Ibrahim-owned / NOT DONE**, previously reported; no new customer question or automatic qualification. Codex completed routine reconciliation, next existing **30 Nov** read. No private ID, Sheet URL, customer identity/message, private edit or contact in Git. Actual W06/W08 successful production acknowledgement/notification/GA4 delivery remains NOT VERIFIED, no new test authority or submission.

### Live audit / actual validation

Fresh **09:10:54–09:10:57 GMT**: **14 core URLs plus separately counted Lumo** all HTTP 200/no redirect/self-canonical/no meta/header noindex/in 200-parseable **51-URL** sitemap; all reference **ec2b5da81a16**. Public script 200, source-byte match and one-year immutable header. Current ready Netlify deploy **6b08cccb26f06340e302d421**, source **4bffd8919d91fd98f48798bdd0f6f049b0bf568c**, published **27 Nov 00:20:42.801 GMT**, is the existing scheduled rebuild; no programme deployment or reset of any original/revision clock today.

Fresh **npm run check:analytics PASS**, including attribution guard and four cache regressions; **npm run check:breadcrumbs PASS**, five regressions. Documentation-only change: record/date-count/privacy/local-link consistency and git diff --check apply. No fresh full npm/build, desktop/mobile/VoiceOver or actual-form delivery result claimed; 22 Nov final 453-file Lumo suite stays historical exact-candidate evidence. No source/code change, production submission, indexing request or external mutation.

### Friday decision / next dates

Spec 015 assesses **all six deliverables and all six acceptance criteria**. Four deliverables DONE within scope (proof, contextual links, bounded unsent outreach draft, social copy); full profile audit and eligible-client review requests **NOT VERIFIED**. Acceptance A1/A2/A3/A5/A6 DONE within documented limits; A4 **NOT VERIFIED for external execution** because no send/action was approved or performed. No blanket whole-week/Day-60/programme PASS. Local The Org profile-correction request and neutral review text are in the [distribution brief](week-12-authority-and-distribution-2026-11-23.md); no fabricated recipient, review destination, editorial relationship or earned result.

**Codex 30 Nov:** retry original W08 **30 Oct–26 Nov** and origin-tag **13–26 Nov** GSC only as needed; read Lumo **23–29 Nov** first-seven-date and cache **17–30 Nov** 14-date with independent source cut-offs, retry **4 Dec** if delayed; complete Week 13 measurement/decision preparation and carry explicit profile/review/Google/private limits. Technical/link 10–23 and cache 17–23 are closed coverage, not repeated retries. Preserve technical/link **10 Nov–7 Dec → 7/retry 11 Dec**, origin tags **13 Nov–10 Dec → 11 Dec**, Lumo **23 Nov–6 Dec → 7/retry 11 Dec**. Cache **17 Nov–14 Dec** and Lumo **23 Nov–20 Dec** remain **11 Dec handover**, Ibrahim owner, proposed 18/21 Dec Codex reads only with separately authorised continuation. Execution end **5 Dec**, verification end **11 Dec**, single automation and its schedule unchanged. No quota article or speculative site-wide rewrite.

**27 Nov final documentation validation:** all six deliverables and six criteria assessed; fixed-window date counts, coverage/metric consistency, new local links, privacy-marker review and `git diff --check` PASS. Fresh analytics/cache and five breadcrumb regressions PASS; no full npm build claimed for documentation-only maintenance. Existing single automation's updated closure/carry-over prompt, ACTIVE status, unchanged schedule/end and target read back and matched. Explicit task-only staging and normal verified-origin/main push follow with `[skip netlify]`; no source deployment.


## Authorised production form tests — 27 November 2026, 11:50–11:58 GMT

This is a separate execution after the 09:00 Friday review. Ibrahim explicitly approved controlled live form tests and end-to-end verification in chat. Codex submitted **one synthetic test per open path**, three total, through the real production browser form. Each actual source-page CTA was followed first; `measurement_test=1` was then added to its observed form destination before entry. No direct POST, replay, invented analytics event, customer contact, indexing request, setting change or deployment was used.

| Source path / live source URL | Controlled service / origin | Netlify retained UTC timestamp | Acknowledgement / retention |
|---|---|---|---|
| `services/ai-software-development.html` / `https://www.duniaops.com/services/ai-software-development` | `ai` / `ai` | 27 Nov **11:50:57.758** | **DONE / DONE** |
| `work/fragmented-application-estate-modernisation.html` / `https://www.duniaops.com/work/fragmented-application-estate-modernisation` | `rescue` / `proof` | 27 Nov **11:53:55.236** | **DONE / DONE** |
| `resources/software-project-handover-checklist.html` / `https://www.duniaops.com/resources/software-project-handover-checklist` | `rescue` / `handover_checklist` | 27 Nov **11:54:10.947** | **DONE / DONE** |

All three submitted forms navigated to `https://www.duniaops.com/thank-you`, displaying “Thanks — your enquiry is on its way.” and the two-working-day response expectation. Fresh read-only Netlify connector checks established **6 records before / 7 after AI / 9 after all three**. Each new retained record has `form_version=project_enquiry_v2`, `test_submission=true` and the exact service/origin above. The test marker and natural-language QA identification exclude them from business lead qualification. Private record identifiers, contact addresses and message bodies are not copied here. UI masking prevented using hidden-field DOM comparisons as reliable value evidence; the retained connector records establish the values instead.

**GA4 receipt DONE within this three-route scope.** DuniaOps – GA4 property **387604047**, Realtime overview, All Users/no comparison, rolling last 30 minutes, capture approximately **11:52–11:58 GMT**, displayed **100% available data**. One `generate_lead` appeared after AI and **three** after all submissions. Drilldowns displayed `landing_page_group`: **ai 1 / proof 1 / handover_checklist 1**; `service_category`: **ai 1 / rescue 2**; `test_submission`: **true 3**. The first AI event's `form_version=project_enquiry_v2` was also read. This is consent-enabled browser QA receipt, not organic acquisition, three qualified enquiries, a processed daily report or a private-ID/event join. No GA4 setting/custom-dimension change or synthetic event injection. Future reports including **27 Nov** must annotate/exclude these tests where the available dimensions permit; a property total must not silently count them as business results.

**Notification receipt NOT VERIFIED; complete end-to-end chain remains PARTIAL.** Fresh Netlify Forms UI shows an email notification configured for this form to the public info mailbox. The available Zoho session is a different owner mailbox; searches for the exact AI token and then the common dated QA marker, including Spam/trash, returned no matches there. This is not proof of failure or delivery in the configured target mailbox. Gmail connector read failed with insufficient connection scope; no reauthentication, forwarding, mailbox setting or notification configuration was changed. Ibrahim was asked only whether the three target-mailbox notifications arrived. Codex records any returned evidence and performs the next read-only follow-up **30 Nov**; no further form submission is scheduled. Ibrahim supplies target-mailbox receipt/access evidence if it remains unavailable. A successful thank-you or retained record cannot close this last step.

**Reconciliation:** the 09:00 private Sheet snapshot remains historical **5 tests / 1 unresolved / 0 qualified organic**. The three later known synthetic tests mean **8 known tests plus the one existing non-test record** in the nine returned Netlify records; no new customer qualification is inferred. The Sheet was not reread or edited during this later test, so its reconciliation lags these three records and the earlier missing lookup-ID limitation remains. Codex carries read-only reconciliation to **30 Nov**; any private write still needs separate authority. Earlier “no production submission / delivery NOT VERIFIED” notes remain dated evidence, superseded only for the three components and paths actually verified here.

Original publication/revision timestamps, owner Ibrahim, source paths, live URLs and 7/14/28-day clocks are unchanged. This is a test of the existing release, not a revision/publication or new cohort start. W08 original/origin GSC partials, Google reprocessing, client-fit and authority exceptions remain open on their existing dates; VoiceOver remains owner-confirmed DONE. No source code changed and no full npm/build/mobile/VoiceOver certification is claimed. Documentation consistency/privacy review and `git diff --check` are the applicable local validation; documentation-only commit/push uses `[skip netlify]`. Unrelated concurrent Rockimals files are preserved.


**Later authorised-test documentation validation:** dated three-route outcomes, component-level PARTIAL disposition, owner/30 Nov follow-up, new local links and privacy-marker checks PASS; `git diff --check` PASS. The existing single automation prompt was updated/read back with the narrower delivery state and spent test authority; ACTIVE, schedule/end and target unchanged. No fresh full npm/build claim or site deployment.


## Notification closure — owner confirmation, 27 November 2026

Ibrahim explicitly reported in chat: **“Üç bildirim de info kutusuna geldi, kalan kontrolü de kapatabilirsin.”** Codex recorded this confirmation at **13:58 GMT, 27 Nov**; this is the recording time, not an invented email-arrival timestamp. Notification receipt for the three AI/proof/checklist controlled tests is **DONE — owner-confirmed**. The earlier mailbox-access/scope limits are historical and do not block this accepted evidence; no independent agent mailbox verification, email header inspection or exact arrival time is claimed.

| Component, limited to the three 27 Nov controlled tests | Final disposition / evidence |
|---|---|
| Actual production acknowledgement | **DONE** — Codex-observed submission redirects/thank-you screens, 11:50–11:54 GMT |
| Retained form record and test/service/origin fields | **DONE** — fresh Netlify reads recorded above |
| Consented GA4 event receipt and controlled labels | **DONE** — fresh Realtime drilldowns recorded above |
| Configured notification mailbox receipt | **DONE — Ibrahim-confirmed**, explicit report that all three arrived |
| Complete three-route end-to-end check | **DONE**, combining agent-observed components with owner-confirmed notification receipt |

Close the notification exception and cancel its **30 Nov receipt/access follow-up**. Do not ask again, reconnect mail, change settings or send further test forms for this completed check unless a new evidenced regression justifies a separately authorised action. The **30 Nov read-only private reconciliation remains scheduled**: the three synthetic records still need to be distinguished from the earlier Sheet snapshot; no private write or new account read occurred in this closure. Tests remain excluded from business lead qualification. This closes only the stated AI/proof/checklist delivery check, not the whole programme/Day-60 gate, unrelated services, Google/cohort/authority/client-fit exceptions or a new accessibility certificate. Publication/revision/observation dates remain unchanged.


**Closure validation:** nine-record status/provenance/follow-up consistency, new local links, privacy-marker review and `git diff --check` PASS. Existing automation closure prompt read back correctly; ACTIVE status, schedule/end and target unchanged. Documentation-only change; no fresh account read, form submission, full npm/build or deployment.


### 27 November 14:13 GMT — status enquiry / fresh private-ledger read

Codex re-read private Sheet metadata and the bounded ledger header/rows read-only before reporting remaining work. The Sheet still contains **5 tests / 1 unresolved (insufficient_evidence) / 0 qualified organic**, excluding the template; the unresolved row still carries the 2 Nov 10:49 update and reply action. This is a fresh classification read, not a new customer message or fit decision. Ibrahim retains fit/reply ownership, next programme disposition **30 Nov**; no contact or private write. The three known 27 Nov synthetic submissions remain distinct from this unchanged Sheet snapshot; their earlier retained Netlify evidence is not a new Netlify account read at 14:13. Codex keeps read-only reconciliation on **30 Nov**. No identifiers, customer messages or Sheet URL enter Git.

The three-route form/notification closure remains DONE and is not retried. Remaining Google/cohort/profile/review and Week 13/Day-90 work stays on the existing schedule; no fresh GSC/GA4/profile observation, source change, publication or deployment occurred during this status answer.


## 30 November 2026 — Week 13 Monday execution / Day 85

**Scope:** Europe/London Monday, Week 13 (30 Nov–6 Dec), optimisation/Day-90 preparation under Spec 016. Codex executes and maintains records; Ibrahim is programme owner. Account/research captures approximately **09:00–09:10 GMT**; exact live GET audit completed **09:05:26 GMT**. These are fresh reads, distinct from 27 Nov history. No source/site change, new article, production form, message, indexing/validation request, private write or deployment.

### Source-specific reporting boundaries and fixed cohorts

GSC **sc-domain:duniaops.com → Performance**, **Web (text), Daily**, all countries/devices, no query filter. Standard reporting chart ends **28 Nov**, freshness **3 hours**. Fixed cohorts use the **Exact URL** www canonical filter, not domain totals. Days-table count and chart bounds were read before closing coverage; UI position 0 on zero impressions is no meaningful rank.

| Intended cohort | Actual GSC / coverage | Exact-page result: impressions / clicks / CTR / position | Disposition |
|---|---|---|---|
| Original W08 **30 Oct–26 Nov** | Exact range, **28/28** daily rows | proof **0/0/no meaningful rate/no rank**; checklist **31/0/0%/22.8** | **DONE**; closes 27 Nov partial, no repeat retry |
| 12 Nov origin tags **13–26 Nov** | Exact range, **14/14** daily rows | proof **0/0/no meaningful rate/no rank**; checklist **1/0/0%/21** | **DONE**; closes 27 Nov partial, no repeat retry |
| Lumo first seven full dates **23–29 Nov** | Actual **23–28 Nov**, **6/7** rows | Lumo case **0/0/no meaningful rate/no rank** | **PARTIAL**, Codex **4 Dec**, same intended range |
| 16 Nov cache revision **17–30 Nov** | Actual **17–28 Nov**, **12/14** rows per sampled URL | proof **0/0/no rank**; checklist **4/0/0%/40.8**; Custom Software **45/0/0%/37.7**; cost guide **0/0/no rank** | **PARTIAL**, Codex **4 Dec**, same intended range |

The newly covered **26 Nov** contributes one checklist impression; its absence on 27 Nov was not a zero. Fixed cache sample remains four declared pages, not all runtime-affected URLs. Coverage completion is not ranking/lead success. Original W08 source paths: `work/fragmented-application-estate-modernisation.html` and `resources/software-project-handover-checklist.html`, live at the matching `https://www.duniaops.com/work/fragmented-application-estate-modernisation` and `https://www.duniaops.com/resources/software-project-handover-checklist`. Owner Ibrahim. First production **29 Oct 14:39:59 GMT**, visual revision **14:50:21**, technical/link **9 Nov 10:43:32**, origin-tag **12 Nov 17:44:51.507**, cache **16 Nov 10:50:50.905** and separately committed **19 Nov consent-copy runtime change** remain separate annotations; the latter's first live time is not established. Ranges crossing these changes cannot isolate one revision's effect.

Lumo source `content/blog/building-a-privacy-first-ios-app-lessons-from-lumo.md` → `https://www.duniaops.com/blog/building-a-privacy-first-ios-app-lessons-from-lumo`, Ibrahim owner; first live **22 Nov 08:54:06.813**, compact diagrams **09:32**, banner **11:49**. Custom Software source `services/custom-software-development.html`; cost guide source `content/blog/bespoke-software-development-cost-uk.md`, first production **9 Oct 16:39 BST**, distinct from displayed 5 Oct. No publication/revision clock reset. Earlier closed W06/W07/W08/origin/technical/cache observations stay closed; original historical missing W04 7/14-day records remain NOT VERIFIED.

### Rolling visibility / mature-page selection

Fresh GSC rolling **1–28 Nov** versus adjacent **4–31 Oct**, 28 dates each. Domain/property context: **7/7 clicks**, **2.41k/1.23k impressions (UI-rounded)**, **0.3%/0.6% CTR**, **52.2/57.3 average position**. Domain totals include product subdomains and are not corporate acquisition. Pages table expanded to **50 of 69 reported rows**; bounded corporate sample below, not a complete core-asset Index inventory. Each row is the displayed exact URL under `https://www.duniaops.com`.

| Corporate path | Current / previous impressions | Current / previous clicks | Current / previous position |
|---|---|---|---|
| `/services/devops-and-cloud-consultancy` | **113 / 160** | **1 / 0** | **51.4 / 61.7** |
| `/blog/kubernetes-consultant-or-permanent-hire-uk` | **597 / 112** | **0 / 0** | **48.5 / 31.6** |
| `/services/ai-software-development` | **472 / 235** | **0 / 0** | **58.6 / 72.4** |
| `/blog/ai-consultant-vs-ai-development-company` | **356 / 180** | **0 / 0** | **79.3 / 77.9** |
| `/services/application-support-maintenance` | **237 / 130** | **0 / 0** | **66.3 / 75.5** |
| `/services/software-project-rescue` | **137 / 37** | **0 / 0** | **38.4 / 34.1** |
| `/services/custom-software-development` | **60 / 13** | **0 / 0** | **48.4 / 76.7** |
| `/services/mobile-app-development` | **43 / 1** | **0 / 0** | **46.8 / 87** |
| `/blog/software-project-rescue-uk` | **25 / 53** | **0 / 0** | **9 / 27.5** |
| `/blog/can-a-new-company-maintain-software-it-did-not-build` | **21 / 0** | **0 / 0** | **23.8 / no rank** |
| `/blog/when-to-hire-devops-consultancy-uk` | **3 / 25** | **0 / 0** | **28 / 22.2** |

Homepage has **5/1 clicks, 39/12 impressions**; one current click is on the Lumo product subdomain. Neither implies qualified corporate leads. DevOps's one service click is an early signal, not enough to scale or claim a successful programme.

**Selected mature investigation: W04-B Kubernetes article; change HOLD.** Google overview links a seven-date impression alert. Fresh exact-page **20–26 Nov vs 13–19 Nov**: **271 vs 45 impressions**, both zero clicks, **51.7 vs 47.9 average position**. Visible query sample (all countries; anonymised/omitted queries mean it is incomplete): `kubernetes consultants` **13 vs 0**, position **27.2** current; `kubernetes consultant` **9 vs 4**, **16.8 vs 17.3**; `hire kubernetes experts` **9 vs 9**, **84 vs 89.7**; `hire kubernetes expert` **3 vs 13**, **72.7 vs 71.7**; `kubernetes platform consultancy uk` **2 vs 1**, **8 vs 16**. A Finnish query also appears. Higher total visibility with lower aggregate position may reflect query/country mix; it does not diagnose a bad title or intent mismatch. No site-wide title rewrite, quota article or ungrounded revision. Codex completes bounded UK/query-intent assessment and records revise/HOLD disposition **4 Dec**. Existing Rescue/support buyer rows near 9–24 have only 25/21 impressions, not adequate CTR samples by themselves.

### Independent GA4 windows and known QA contamination

Fresh **DuniaOps – GA4 → Traffic acquisition → Session source/medium**, **All Users, Daily, 100% available data**, selected **generate_lead**. Latest complete prior calendar day **29 Nov**, independently later than GSC 28 Nov. Current **2–29 Nov** versus adjacent **5 Oct–1 Nov**, 28 dates each, confirmed in date picker and native comparison table. Recorded Europe/London timezone retained; no Admin change/read.

| Metric | 2–29 Nov | 5 Oct–1 Nov |
|---|---:|---:|
| Sessions | **48** | **33** |
| Engaged sessions | **30** | **21** |
| Engagement rate | **62.5%** | **63.64%** |
| Average engagement/session | **64s** | **53s** |
| All events | **221** | **193** |
| Raw selected generate_lead | **3** | **4** |
| google / organic sessions / engaged / raw selected generate_lead | **3 / 3 / 0** | **5 / 5 / 2** |

Current direct **36/20/3** (sessions/engaged/raw selected events), GitHub **4/4/0**, LinkedIn **4/2/0**, loopback QA **1/1/0**. Current three raw events must be annotated with the **27 Nov three explicitly initiated synthetic tests** and their earlier Realtime test labels; they are not pipeline. No private-ID/event join or safe row-level exclusion was established in this source-medium report; do not publish a manually subtracted business-conversion total or conversion rate. Exclude known test submissions from the primary business KPI through reconciliation, not GA4 inference.

Independent fixed-range **property context**, comparison disabled, otherwise same filters:

| Intended range | Actual GA4 range / calendar coverage | Sessions / engaged / all events / raw generate_lead | google organic sessions / engaged / raw generate_lead |
|---|---|---|---|
| Lumo **23–29 Nov**, 7 dates | Exact **23–29 Nov, 7/7** | **12 / 5 / 53 / 3** | no Google-organic row displayed; not a page-level zero claim |
| Cache **17–30 Nov**, 14 dates | Actual **17–29 Nov, 13/14 PARTIAL** | **41 / 24 / 168 / 3** | **2 / 2 / 0** |

Neither report has a corporate hostname or Lumo/W08 page filter. Product/referral/QA and consent limitations apply; property calendar coverage cannot prove case-page traffic, qualified enquiries, app downloads or GSC completeness. The current **30 Nov** day is incomplete. Retry intended cache 17–30 Nov with independent complete boundaries **4 Dec**; retain Lumo GSC retry even though GA4 has all seven calendar dates.

### Fresh private reconciliation / closed manual work

Read-only restricted Sheet metadata/header/bounded rows plus Netlify records freshly read approximately **09:04 GMT**. Sheet remains **5 tests / 1 unresolved / 0 qualified organic**, excluding template; unchanged insufficient_evidence/non-organic/unknown-service/home record, reply action, updated **2 Nov 10:49 UTC**. Qualification/reply stays Ibrahim-owned, no repeated unchanged question or automatic qualification. Netlify returns **9** retained records ending **27 Nov 11:54:10.947 UTC**: **8 known tests plus the earlier non-test record**. Five Sheet private-ID joins and the known 19 Oct synthetic minute/controlled-field match retain the missing lookup-ID limitation. The three 27 Nov records freshly match their known QA markers, exact time/service/origin and test flag; this is source evidence, not proof a client-controlled flag alone is truthful. Sheet has not incorporated those three tests; do not call its five-test total an exhaustive current submission count. Codex read-only reconciliation **4 Dec**; private writes still require separate authority. No IDs, customer identity/message or private Sheet URL in Git.

AI/proof/checklist end-to-end check remains **DONE**: acknowledgement/retention/GA4 agent-observed 27 Nov, notification receipt explicitly Ibrahim-confirmed 27 Nov 13:58 recorded time. No repeat form, mailbox access question or delivery retry. W08 VoiceOver stays **DONE — Ibrahim-confirmed 10 Nov**, not independently certified or retried.

### Fresh Google states, live audit and authority

Stored URL Inspection only, approximately **09:08–09:10 GMT**, no Test live/indexing/validation request:

- **W05 cost guide:** URL unknown, no detected sitemap/referrer, crawl N/A; unchanged cause NOT VERIFIED. Codex **4 Dec**.
- **W08 proof/checklist:** indexed, each one invalid breadcrumb from stored **2 Nov 20:01:06 / 19:54:13** smartphone crawls; fetch successful, allowed, self-canonical selected; both sitemap fields Temporary processing error and sitemap referrer. Newer recrawl/post-fix reprocessing **NOT VERIFIED**, Codex **4 Dec**. Live source regressions do not close Google processing.
- **Lumo corporate case (not product subdomain):** URL unknown, no detected sitemap/referrer, crawl N/A at this first-week inspection. Public URL/link/sitemap eligibility passes; discovery cause NOT VERIFIED, Codex **4 Dec**, no submission.
- Overview **128 indexed / 29 not indexed**, Breadcrumbs **12 valid / 0 invalid**: domain/product totals, not full core-URL verification or evidence overriding stored W08 issues. Submitted corporate sitemap **Success**, last read **28 Nov**, **51 discovered pages** matches the public map. W03's 16 Nov indexed evidence remains dated, not newly reread.
- GSC Links **2 external** to homepage / displayed **crunchbase.com**, **294 internal**. Delayed/subset inventory, no newly earned citation/review inferred.

Live GET audit **09:05:26 GMT**, **14 core URLs plus separately counted Lumo**: all **HTTP 200**, no redirect, self-canonical, no meta/header noindex, in 200/parseable **51-URL sitemap**. All 15 reference **ec2b5da81a16**, including About's relative `js/analytics.js` path (initial slash-only sampler did not recognise that path; direct source inspection resolved it). Public script 200, byte-matches `js/analytics.js`, one-year immutable cache. Fresh `npm run check:analytics` PASS (attribution guard + four cache regressions); `npm run check:breadcrumbs` PASS (five cases). No fresh full npm/build/visual/mobile/VoiceOver result is claimed for documentation-only work. Current ready production **6b0cc145e8655a3ae85f3c0e**, source **d71473445502f9c1bfcc23c6d744a7ac2b8bda4f**, published **30 Nov 00:20:35.740 GMT**, title `rockimals-today`: existing scheduled rebuild, not this run's deployment or a corporate revision clock reset.

Bounded exact-brand public searches and primary The Org/support-page reads **30 Nov ~09:04–09:05**, some extracts cached up to a month, The Org pages two days: no reliable owned GBP/Clutch/review destination established. **NOT VERIFIED**, not absence/zero reviews. [The Org entry](https://theorg.com/org/duniaops-solution-and-consulting-ltd) remains labelled unverified with no corporate destination exposed in extracted Links; [official support route](https://support.theorg.com/en/articles/11690859-how-do-i-get-help) still supports company-page assistance. Prepared draft remains unsent, no earned backlink/profile edit. Eligible direct-client/review facts and Lumo LinkedIn posting remain NOT VERIFIED; no new external permission or repeated unchanged question. Codex preparation/disposition **4 Dec**, Ibrahim relationship facts and any separately authorised send.

### Monday decision and next execution

Spec 016 is **IN PROGRESS**, not a Week 13 or programme PASS. Primary target at least one qualified organic enquiry is not yet met in the current private classification. Prioritise Google discovery/recrawl evidence and honest test exclusion, then Kubernetes UK/query-intent investigation; proof/authority only on established eligibility. **HOLD new content, title/copy implementation and deployment** until a diagnosed page-level cause supports a bounded change. No forced revision to satisfy the generic weekly wording. Frozen baseline, Day-30 and Day-60 windows remain dated; full comparable checkpoint/portfolio/next-programme draft is Codex's **4 Dec** deliverable, not claimed completed today. Young Lumo is separated from mature pages.

Existing next run **4 Dec**: repeat Lumo **23–29 Nov GSC** and cache **17–30 Nov GSC/GA4** intended ranges; Google/profile/private follow-through; finish all weekly/spec dispositions and provisional scale/revise/HOLD/stop decisions with a next-programme draft, ready for **5 Dec** calendar execution close. Preserve **7/11 Dec** verification tail: technical **10 Nov–7 Dec**, origin **13 Nov–10 Dec**, Lumo **23 Nov–6 Dec**. Cache **17 Nov–14 Dec** and Lumo **23 Nov–20 Dec** stay **11 Dec handover**, Ibrahim owner, proposed 18/21 Dec Codex reads only with separate continuation. Single automation/end unchanged; no new reminder, extension or public asset. Unrelated concurrent Rockimals files preserved.


**30 Nov documentation validation:** Day85 and fixed/adjacent date counts, source-boundary/coverage/metric consistency, exact-path/new local links, privacy-marker/private-record-ID review and `git diff --check` PASS. Fresh analytics/cache and five breadcrumb regressions PASS; no full npm/build/visual certification for documentation-only maintenance. Existing automation prompt read back and matched; ACTIVE, schedule/end and target unchanged. Explicit task-only [skip netlify] staging/normal verified-origin push, no source deployment.

## 30 November evening — Kubernetes UK/query investigation and decision draft

**Capture:** approximately 18:22–18:24 GMT, authenticated GSC sc-domain:duniaops.com, Web(text), Daily, Exact URL https://www.duniaops.com/blog/kubernetes-consultant-or-permanent-hire-uk, all devices/no query filter, fixed complete historical comparison **1–28 Nov vs 4–31 Oct**, freshness 4h. Fresh global cards 597/112 impressions,0/0 clicks,0% CTR,48.5/31.6 position agree with morning. Visible Countries→United Kingdom selection confirmed country filter and URL country=gbr: **58/48 impressions,0/0 clicks,0% CTR,position 19/22.5**. UK aggregate position improves; no stable-query or causal claim. This fixed-range read does not establish a newer standard-report boundary.

All 13 visible UK query rows inspected; exact table in the [Day-90 decision / next-programme draft](day-90-decision-and-next-programme-draft-2026-11-30.md). Representative kubernetes consultancy 11/6 at 21.8/43.7, kubernetes consultant 10/3 at 15.6/36.3, kubernetes consulting uk 6/10 at 14.3/10; all zero clicks. No explicit consultant-versus-permanent-hire wording in the displayed rows; anonymisation limits any demand conclusion. **Quality caveat:** six displayed all-country country rows sum 159 current impressions versus 597 global card. UK-filtered cards and visible query rows agree 58/48. Global/country grain discrepancy unresolved **NOT VERIFIED, Codex 4 Dec**; no full country-share calculation or invented residual distribution.

Bounded source/primary-public-page intent review approximately 18:25–18:26 GMT in draft: comparison article/commercial parent have reciprocal distinct links, broad consultant results include service and recruitment intent. No diagnosed title defect/cannibalisation. **HOLD implementation**; Codex 4 Dec parent-service equivalent UK/query and report-consistency review. Dated checkpoint matrix and portfolio preserve frozen 45-date GSC baseline, timezone/event-grain limits, exact corporate paths, young Lumo and missing historical page cells. Next-programme proposal is draft, not approved/scheduled continuation. No new GA4/private/Index read, account mutation, source change or deployment this evening; morning values remain dated. Existing 4 Dec incomplete-window retries and 7–11 Dec tail unchanged.

### 30 November late evening — user-commissioned Excel buyer guide draft

Ibrahim commissioned “Outgrowing Excel? When to Build a Custom Business App—and When Not To” after the same-day opportunity assessment. **NEW / DRAFT ONLY**, distinct workflow-fit decision before the existing cost article, commercial parent Custom Software. Source [draft](../content/blog/outgrowing-excel-when-to-build-a-custom-business-app-and-when-not-to.md); [dated assessment/editorial record](../content/blog/_editorial/outgrowing-excel-review-2026-11-30.md). Codex drafted 1453 words with a decision table, primary Microsoft co-authoring source and evidence-safe prior partner-led proof. No demand volume, numerical customer result, new account read or qualified-lead claim. Confidence in service/intent fit is reasonable; commercial demand remains unverified.

Metadata/in-memory Markdown/table/internal-target/anchor/whitespace checks PASS, description 152 characters, git diff --check PASS. Unique 1200×630 cover NOT CREATED (explicit placeholder); Ibrahim composed-copy/factual review and separate publication decision pending. No first-live timestamp or observation dates exist. Only after approved publication set full-daily 7/14/28 source-specific cohorts; no automatic continuation beyond 11 Dec. This is one commissioned draft, not a new article quota, published asset or reversal of the Kubernetes HOLD. Existing 4 Dec retries/Day-90/tail schedule unchanged. No generation of public output, source deployment, form submission, commit or push for this draft-only task.

### 1 December — Excel draft visuals completed

Codex completed the user-requested different cover and two explanatory body graphics for the [unpublished Excel guide](../content/blog/outgrowing-excel-when-to-build-a-custom-business-app-and-when-not-to.md). Unique 1200×630 JPEG uses an original paper-relief direction, generated with built-in image_gen; four-option and cutover-readiness SVGs are qualitative diagrams, not fabricated metrics. All three assets/alt descriptions/captions connected; draft:true retained. Body diagrams intrinsic 480px wide, mobile 350/280px at 390/320 previews; no page-wide overflow, all images loaded. Final narrow-screen labels enlarged. Isolated preview only, no public HTML/sitemap/feed generation, runtime/CSS change, publication, commit/push or deployment. Exact asset paths, prompt/method and bounded validation in the [editorial record](../content/blog/_editorial/outgrowing-excel-review-2026-11-30.md). Composed-copy approval/publication remain separate; no first-live timestamp/cohort dates set. Existing 4 Dec and 7–11 Dec programme work unchanged; no new account/lead evidence or quota.

### 1 December — Excel guide publication authorised / candidate READY

Ibrahim explicitly approved live publication plus commit/push of the reviewed Excel guide, cover and two body diagrams. This supersedes the earlier draft-only/publication-pending state for this article and its composed qualitative proof. Source `content/blog/outgrowing-excel-when-to-build-a-custom-business-app-and-when-not-to.md`, canonical `https://www.duniaops.com/blog/outgrowing-excel-when-to-build-a-custom-business-app-and-when-not-to`, category Software Consultancy, owner/approver Ibrahim, executor Codex, annotation `W13-A user-commissioned Excel buyer guide`. Front-matter publication date is now 1 Dec; first production timestamp remains **PENDING**, not inferred from that date.

**Release readiness READY:** fresh full npm test PASS, 474 public files, release routes/JSON-LD/navigation/internal links; node --check scripts/build-blog.mjs, sitemap/feed/SVG XML and git diff --check PASS. Article appears in generated homepage/blog index/related cards/RSS/sitemap/redirects; one H1, self-canonical, unique 1200×630 JPEG and two SVG body assets. Local actual dist page checked at default 1787px, 390px and 320px: no page-wide horizontal overflow, images load as scrolled, body widths 480/350/280px. Keyboard Enter on skip link resolves #main-content; no new screen-reader/focus certificate. Optional cookies rejected, no form submitted. No shared CSS/JS/account-setting change. Generated related-card updates are expected scope, not rewrites of existing articles.

Git main/origin/main, expected origin verified and fetched with 0/0 divergence before staging. Publish through existing Git CD, no manual deploy or duplicate approval. Pending post-push verification: Netlify ready/published commit and exact time, live HTTP/canonical/sitemap/discovery surfaces/asset bytes and desktop/mobile view. No new GSC/GA4/private-lead read or indexing request. Once first-live is confirmed 1 Dec, first full daily cohorts will be 2–8 Dec /2–15 Dec /2–29 Dec. Seven-date observation due 8 Dec is read 11 Dec in existing Friday run, retaining PARTIAL if delayed. 14/28-date observations extend beyond 11 Dec and belong in Ibrahim's 11 Dec handover; no silent automation extension. Existing 4 Dec/Day-90/tail work remains intact; this is one explicitly commissioned primary asset, not a quota.

### 1 December 00:15 GMT — Excel guide LIVE / release verification closed

**W13-A first production:** 1 Dec 2026 **00:15:17.115 GMT**, ready/published Netlify deploy `6b0e118575a16528059e5640`, exact source **883997329b22425514ade2dd3fde41b1702b9649**, normal-pushed and remote hash verified on origin/main. This completes the user's specific composed-copy/image/publication/commit/push approval; earlier draft/candidate notes remain historical. Owner/approver Ibrahim, executor Codex. Source `content/blog/outgrowing-excel-when-to-build-a-custom-business-app-and-when-not-to.md`, live `https://www.duniaops.com/blog/outgrowing-excel-when-to-build-a-custom-business-app-and-when-not-to`, publication date 1 Dec, no later revision yet. Annotation: `W13-A user-commissioned Excel buyer guide`, separate from original 14 core assets and 22 Nov Lumo; no quota or automatic cluster-SCALE decision.

**Fresh live audit captured 00:15:58.812 GMT:** 12 GET URLs all 200/no redirects, including article, three assets, four discovery surfaces and four internal destinations. Article self-canonical/one H1/no noindex/JSON-LD date PASS; homepage/blog/RSS and 52-URL public sitemap contain the canonical article. Hero JPEG 1200×630 / 196186 bytes SHA256 prefix `1ad4edb15196`, decision SVG `e86d07b004e8`, readiness SVG `626c0eeb6c8a`; fetched bytes match committed source for all three. Live Chrome default 1787px plus 390/320px view checks: correct cover, body images load as scrolled, no page-wide horizontal overflow; compact body widths 350/280px on mobile. Viewport reset. This is bounded render/eligibility evidence, not Google indexation or a full accessibility certificate. No production form, analytics/account setting or indexing request.

Fresh release-candidate **npm test PASS (474 public files)**, generator syntax, sitemap/feed/SVG XML and git diff --check PASS. Expected generated homepage/blog/related-card/RSS/sitemap/redirect changes reviewed and committed. No shared CSS/JS change or unrelated files included. Publishing is DONE; GSC index state/performance and qualified acquisition remain **NOT VERIFIED**, not inferred from HTTP 200.

**New observation contract:** first full daily dates exclude partial 1 Dec: **7 dates 2–8 Dec**, due 8 Dec, **Codex observes 11 Dec** in the existing Friday run (not prematurely on 7 Dec). Source-specific reporting lag retains PARTIAL. **14 dates 2–15 Dec** and **28 dates 2–29 Dec** exceed the current 7–11 Dec verification tail: **Ibrahim owns 11 Dec handover**, follow-up after each intended end date; agent execution only with authorised continuation. No extra reminder, programme extension or replacement of Lumo/cache/technical/origin ranges. Existing 4 Dec refresh, 5 Dec execution end and 7–11 Dec tail remain unchanged. No fresh GSC/GA4/private-lead read in this publication task.


## Friday pre-Day-90 execution — 4 December 2026

**Capture and scope:** Europe/London Friday, Week 13 / Day 89, optimisation, Spec016. Authenticated account reads approximately **09:02–09:10 GMT**, bounded Sheet/Netlify/public research in the same morning run; later read-only production deploy confirmation and live GET audit **09:23:03 GMT**. Codex executor; Ibrahim programme owner. The scheduled turn started09:00:15 and ended09:13:22 with an unrelated older LinkedIn answer after context compaction, leaving documentation unfinished. User follow-up resumed this actual record maintenance; the scheduler launch itself did occur. These account observations remain same-day dated evidence, not additional reads performed during recovery. No customer contact, form, private write, Google request, source change or deployment.

### Independent boundaries and latest rolling context

**GSC:** `sc-domain:duniaops.com`, Web/text, Daily, all countries/devices, no query filter. Standard last-three-month chart **3 Sep–2 Dec** establishes the latest included reporting boundary **2 Dec**; visible freshness **2.5–3.5 hours** across views. Fixed historical views are not a new source-boundary determination. Latest adjacent **5 Nov–2 Dec vs 8 Oct–4 Nov**,28 dates each: **2,532/1,394 impressions,7/7 clicks,0.3%/0.5% CTR,51.4/58.1 position**. Exact impression totals exposed by card tooltips. This domain property contains product hosts; it does not prove corporate-page success.

Pages table expanded to50, footer1–50 of 72; the following is a bounded rendered corporate sample, not exhaustive index coverage. Paths are exact `https://www.duniaops.com` URLs; impressions/clicks/position, current then previous. Omitted rows stay NOT VERIFIED, not zero.

| Exact path | Impressions | Clicks | Position |
|---|---:|---:|---:|
| `/` |39/13|5/0|4/2.7|
| `/services/ai-software-development` |435/306|1/0|55/73.8|
| `/services/devops-and-cloud-consultancy` |121/146|1/0|52.5/63.1|
| `/blog/kubernetes-consultant-or-permanent-hire-uk` |598/133|0/0|49.1/29.9|
| `/blog/ai-consultant-vs-ai-development-company` |400/214|0/0|77.9/78.3|
| `/services/application-support-maintenance` |277/130|0/0|64.2/74.5|
| `/services/software-project-rescue` |142/43|0/0|40.4/32.4|
| `/services/custom-software-development` |58/18|0/0|46.4/79.1|
| `/services/mobile-app-development` |49/3|0/0|49.6/63.3|
| `/blog/can-a-new-company-maintain-software-it-did-not-build` |43/0|0/0|42.4/no rank|
| `/blog/software-project-rescue-uk` |31/43|0/0|8.8/29.3|
| `/resources/software-project-handover-checklist` |14/20|0/0|31.3/20.6|
| `/blog/when-to-hire-devops-consultancy-uk` |1/27|0/0|76/20.9|
| `/blog/from-ai-prototype-to-production` |11/137|0/0|27.4/61.7|
| `/about` |25/12|0/0|7.4/5.3|
| `/services/booking-and-allocation-systems` |20/7|0/0|17/12.1|

**GA4:** property387604047, Traffic acquisition, **All Users / Session source-medium / Daily /100% available data**, selected **generate_lead**. Latest complete prior calendar date independently **3 Dec**. Explicit settled comparison **6 Nov–3 Dec vs 9 Oct–5 Nov**,28 dates each: **48/31 sessions,27/22 engaged,56.25%/70.97% engagement,55s/70s average engagement,209/183 events,3/3 raw generate_lead**. Previous-period loading dashes were allowed to settle before capture. No hostname/page/landing filter; London reporting context retained, no settings change.

| Session source / medium | Sessions current/previous | Engaged | Raw generate_lead |
|---|---:|---:|---:|
| google / organic |3/3|3/3|0/1|
| (direct) / (none) |38/12|20/6|3/0|
| linkedin.com / referral |5/5|2/3|0/0|
| github.com / referral |1/7|1/7|0/1|
| loopback QA referral |1/2|1/1|0/0|

Google-organic current28 events/24s, previous13/14s. Prior AI-assistant ChatGPT row1 session/1 engaged/1 raw event; current0. Current raw three events carry known **27 Nov synthetic-test** annotation. This report has no safe private-ID/event join or row-level QA exclusion: no manual subtraction, qualified-pipeline count or page conversion claim. Consent, referrals, product hosts and tiny samples remain caveats.

### Fixed retries CLOSED — coverage, not performance lift

Exact canonical www GSC page filters, Web/Daily/all countries/devices/no query filter; freshness2.5h. Original and revision contracts are unchanged.

| Intended fixed range | Actual source coverage | Result | Disposition |
|---|---|---|---|
| Lumo original **23–29 Nov** |GSC 7/7; Days table23 through 29 verified|0 impressions/0 clicks/no meaningful rank or rate|**DONE**, closes30 Nov 6/7 partial; no acquisition inference|
| Cache **17–30 Nov**, W08 proof |GSC 14/14|0 impressions/0 clicks/no meaningful rank|**DONE**|
| Same cache range, checklist |GSC 14/14|4 impressions/0 clicks/0%/40.8|**DONE**|
| Same cache range, Custom Software |GSC 14/14; Days table14 rows,30 Nov row1 impression/0 clicks/position73|47 impressions/0 clicks/0%/39.2|**DONE**|
| Same cache range, cost guide |GSC 14/14|0 impressions/0 clicks/no meaningful rank|**DONE**|
| Cache **17–30 Nov**, independent GA4 |14/14 past calendar dates, selected generate_lead|41 sessions/24 engaged/58.54%/51s/168 events/3 raw leads; google organic 2 sessions/2 engaged/0 leads,15 events/10s|**DONE calendar coverage**, unfiltered property context, not cache/page conversion|

Cache GA4 direct35 sessions/20 engaged/3 raw events; LinkedIn4/2/0. It includes27 Nov QA. Original W0830 Oct–26 Nov, W06/W07, technical 7/14, origin 7/14 and cache 7 remain closed; do not re-observe old partials. No control group or isolated cache effect. W08 original windows still span9/12/16/19 Nov changes; the cache range also spans19 Nov consent copy. Source paths, first-live dates, owners and distinct revision timestamps remain in 019.

### Same historical checkpoint ranges refreshed, not replaced

Frozen GSC 45-date baseline20 Jul–2 Sep and pre-timezone-change GA4 baseline remain unchanged. Fresh historical GSC Web/Daily/no country/device/query filter, freshness3h:

| Historical intended range | Fresh4 Dec result | Limits |
|---|---|---|
| Day 30 GSC **9 Sep–6 Oct** |384 impressions/4 clicks/1%/37.8|28 dates; identical original range|
| Late Day 60 GSC **11 Oct–7 Nov** |1,532 impressions (exact tooltip)/8 clicks/0.5%/59.1|28 dates; identical original range|
| Day 30 GA4 **11 Sep–8 Oct** |59 sessions/35 engaged/59.32%/22s/406 events/**3 raw generate_lead**; google organic 5/3/1,38 events/10s|All Users/session source-medium/Daily/100%; selected event now explicit, does not relabel original capture|
| Late Day 60 GA4 **12 Oct–8 Nov** |30 sessions/21 engaged/70%/71s/179 events/**3 raw generate_lead**; google organic 3/3/1,13 events/14s|Same grain; original dated all-key-event capture retained separately|

Fresh bounded exact corporate-page rows below are impressions/clicks/position. NV means NOT VERIFIED in that displayed sample, not no activity. Pre-refresh service rows measure the then-live page, not a new asset's first-live cohort.

| Page |9 Sep–6 Oct|11 Oct–7 Nov|5 Nov–2 Dec|
|---|---|---|---|
| About |13/0/4.1|13/0/5.9|25/0/7.4|
| Rescue service |13/0/49.3|46/0/35|142/0/40.4|
| Support service |31/0/76.3|137/0/76|277/0/64.2|
| Support takeover guide |NV|NV|43/0/42.4|
| DevOps service |132/1/51.5, before 7 Oct refresh|143/0/63.2|121/1/52.5|
| Kubernetes guide |NV|146/0/29.8|598/0/49.1|
| Custom service |NV|21/0/80.7|58/0/46.4|
| Cost guide |Not yet first-live; 9 Oct actual publication|NV rolling row; original 28 separately0/0|NV rolling row; fixed cache 0/0|
| AI service |46/0/58.4, before 13 Oct refresh|374/0/74|435/1/55|
| AI comparison |Not yet published|238/0/79|400/0/77.9|
| Rescue guide/W07 revision |53/0/25.9, before revision|34/0/29.7|31/0/8.8|
| DevOps guide/W07 revision |NV|27/0/20.9|1/0/76|
| W08 proof |Not yet published|NV|NV rolling; fixed cache 0/0|
| W08 checklist |Not yet published|30/0/22.9|14/0/31.3|

Homepage historical Day 30 is28 impressions/3 clicks/3.2, not a corporate cluster acquisition total. Latest/Day 60 rolling ranges overlap3 dates (5–7 Nov); mature assets differ in original/revision age. No baseline percentage-growth series, no domain-to-page inference, no backfilled historical qualification. GA4 Day 30 direct21/15/1, GitHub20/12/0, LinkedIn8/4/0, loopback3/0/0, AI-assistant ChatGPT1/0/0, organic ChatGPT1/1/1. LateDay60 direct12/6/0, GitHub7/7/1, LinkedIn4/2/0, loopback2/1/0, AI-assistant ChatGPT1/1/1, Google-corporate referral1/1/0. These are source-medium context, not verified pipeline.

### Mature Kubernetes/parent UK investigation CLOSED, implementation HOLD

Latest exact comparison **5 Nov–2 Dec vs 8 Oct–4 Nov**, Web/Daily/Exact URL/**Country United Kingdom**/all devices/no query filter. Article **54/60 impressions,0/0 clicks,0%/0%,18.5/22.3 position**. All-country598/133,49.1/29.9 above. UK aggregate position improves; neither stable-query lift nor a harmful title mismatch is established.

| Visible UK article query |Impressions current/previous|Position current/previous|
|---|---:|---:|
| kubernetes consultant |9/4|15.3/31.8|
| kubernetes consultancy |9/9|20.2/38.3|
| uk kubernetes consultants |7/1|13.3/9|
| kubernetes consultants |5/4|39.2/59.5|
| kubernetes platform consultancy uk |4/3|11.5/6.7|
| kubernetes consultancy uk |4/4|12.3/6.8|
| uk kubernetes platform experts |4/5|26.5/28.6|
| kubernetes consultants uk |3/2|14/5|
| kubernetes consulting uk |3/13|14.7/10.9|
| uk kubernetes platform consultants |3/6|15.7/13.8|
| uk kubernetes platform consultancy |2/5|9/4.8|
| uk kubernetes support |1/3|40/37.7|
| kubernetes consultancy services |0/1|no rank/59|

All13 visible query rows zero clicks; sums54/60 agree with UK cards, not a complete query-demand estimate. No explicit comparison term in visible rows is not proof of no comparison demand.

**Commercial parent under identical period/UK filters:**98/133 impressions,1/0 clicks,1%/0% CTR,55.1/64.2 position. `devops consultancy`58/41 impressions,1/0 clicks,1.7%/0%,49.8/55.1; `devops consulting services in uk`25/37,60.4/69.4; `devops consultation`4/2,74.3/95.5; `devops consultancy uk`3/3,36.7/29; `devops consulting uk`3/3,62/83.7; `devops consulting`3/0,86.3 current. Current parent visible Kubernetes variants0, previous tiny1–3. Distinct displayed query mixes and existing reciprocal buyer/service paths do not establish cannibalisation or a missing content link. Source review30 Nov remains dated and unchanged; no source defect diagnosed today. **HOLD title/meta/body and new article**, Codex final evidence review7/11 Dec; no forced candidate to fill a revision slot.

**Same historical1–28 Nov vs 4–31 Oct quality retry:** global cards still597/112,0/0,48.5/31.6. Six country rows: US71/27, UK58/48, Netherlands23/32, Finland6/0, Spain1/0, Israel0/1. Current sum159 vs global597; previous108 vs 112. Discrepancy persists, cause **NOT VERIFIED**. This bounded retry is DONE; retain limitation for11 Dec final disposition rather than inventing missing-country shares or repeating unchanged tests indefinitely.

### Fresh stored Google states — read-only, not live tests/requests

| Exact corporate asset |Fresh stored state4 Dec|Crawl/processing evidence and disposition|
|---|---|---|
| W05 cost guide |URL not on Google / URL unknown|No detected sitemap/referrer/crawl; N/A fields. Cause NOT VERIFIED, Codex 7 Dec then11 Dec disposition. Not the old discovered-not-indexed snapshot.|
| W08 proof |Indexed/on Google with one invalid Breadcrumbs item|Stored smartphone2 Nov 20:01:06; fetch successful, crawl/index allowed, self canonical selected; sitemap Temporary processing error, corporate-sitemap referrer. No newer post-fix crawl.|
| W08 checklist |Indexed/on Google with one invalid Breadcrumbs item|Stored smartphone2 Nov 19:54:13; same successful/allowed/self-canonical fields and sitemap processing flag. Post-fix Google reprocessing NOT VERIFIED, Codex 7/11 Dec.|
| Lumo corporate case |URL not on Google / URL unknown|No detected sitemap/referrer/crawl. Cause NOT VERIFIED, Codex 7 Dec alongside14-date read; product subdomain not substituted.|
| **Excel W13-A** |**URL on Google / Page indexed**, one valid Breadcrumbs, HTTPS|**Smartphone crawl2 Dec 23:44:12**, successful/crawl+index allowed; declared/selected canonical exact inspected URL; homepage referrer; sitemap field Temporary processing error. **Index observation DONE**, not performance/lead success.|

Submitted corporate sitemap **Success, last read 3 Dec,52 discovered URLs,0 videos**, matching fresh public map52. No fresh overview indexed-total capture claimed. W03's16 Nov indexed observation remains dated/closed. No Test live URL, indexing or validation request. W08 VoiceOver10 Nov and three-route/notification27 Nov stay DONE within owner-confirmed scope; no retest.

### Read-only private reconciliation and authority disposition

Fresh bounded Lead Ledger headers/rows and Overview read, metadata modified2 Nov 10:49:43.311 UTC. **0 qualified organic,5 actual test rows,1 unresolved**, excluding the demonstrative/template row with no received timestamp. Overview agrees. Netlify 9 retained records:8 known synthetic tests plus existing non-test record, latest27 Nov 11:54:10.947 UTC. **Five exact private-ID joins** (four tests plus unresolved), known19 Oct test matched by controlled time/service/origin with missing Sheet lookup-ID limitation; three27 Nov tests match their authorised QA markers and remain absent from the unedited Sheet. Template row is not a retained submission. Source list exposes no per-record spam/verified flag; this is retained-list reconciliation, not an exhaustive spam-queue audit.

Existing non-test remains unresolved/insufficient_evidence, non-organic, unknown service/home, reply action, classification updated2 Nov 10:49 UTC. Fresh read does not mean fresh qualification. Ibrahim owns fit/reply; no unchanged question, automatic qualification or contact. Business target at least1 qualified organic is **NOT DONE** as of this read. No private IDs, customer identifiers/messages or private Sheet URL in Git; no Sheet write. Codex routine read-only reconciliation7/11 Dec.

Fresh GSC Links **2 external, both homepage/crunchbase.com; 294 internal**, delayed/subset, no earned-authority result. Bounded exact-brand GBP/review/Clutch public searches and primary [The Org entry](https://theorg.com/org/duniaops-solution-and-consulting-ltd) read; extracts cached (The Org three days, other results up to months), no owned profile/admin/review destination or eligible direct-client facts established. **NOT VERIFIED**, not absence/zero reviews. Prepared support/review copy stays unsent; support route remains dated30 Nov evidence. Lumo and Excel social copy prepared; actual posting/reach NOT VERIFIED. D3/D5 and A4 external execution in 015 retain NOT VERIFIED; Codex final disposition11 Dec, Ibrahim relationship/approval facts. No new external action or repeated permission question.

### Live audit, validation, decision and remaining work

Fresh **09:23:03 GMT GET-only audit16 pages =14 core +Lumo +Excel**: all 200, no redirect, self canonical, no meta/header noindex, Googlebot allowed by fetched robots, in 200/parseable **52-URL sitemap**. All16 reference analytics **ec2b5da81a16** (About relative path resolved), fetched bytes equal source,200/one-year immutable. This is HTTP/eligibility evidence, not full visual/accessibility/Google indexing or exhaustive link validation. Fresh `npm run check:analytics` **PASS**, attribution guard plus4 cache cases; `npm run check:breadcrumbs` **PASS**,5 cases. Existing current production **6b12074a88ef35d60cad68c4**, source **c2e2e4fb8f52736ee3d3aaf90bd10471322d777f**, ready/published **4 Dec 00:20:40.645 GMT**, title rockimals-today: existing scheduled build, not this run's deployment or a corporate clock reset.

No site change today. Full **npm test PASS474 public files** and live desktop/mobile checks are retained as **1 Dec exact8839973 release evidence**, source unchanged since except programme docs; not claimed newly rerun. Fresh documentation consistency/privacy/local-link/date/diff checks are recorded after execution in 016. No blanket gate/programme PASS.

**Decisions:** no SCALE/winning cluster from 0 qualified organic; all five commercial clusters provisional HOLD, Custom discovery and W08 processing remain prerequisites; DevOps query review completed/HOLD, AI's single current click only early evidence. STOP quota-driven articles, unsupported site-wide rewrites and repeated closed tests, not commercial services. User-approved Lumo/Excel are young distinct assets, not a reversal of these rules. [Updated decision/next-programme draft](day-90-decision-and-next-programme-draft-2026-11-30.md) and 016 enumerate weekly outcomes/criteria; new programme remains unapproved.

**Finalisation:**4 Dec pre-close is DONE within these scopes, not5 Dec data completion. Codex 7 Dec checks source coverage of 5 Dec, then11 Dec if delayed. Fixed technical 28 **10 Nov–7 Dec** and Lumo 14 **23 Nov–6 Dec** observe 7/retry 11 Dec; origin 28 **13 Nov–10 Dec** and Excel 7 **2–8 Dec** read 11 Dec. 7 Dec cannot complete technical range ending that day or Excel range ending8 Dec from earlier source data; retain exact intended ranges and PARTIAL. Beyond-tail cache 28 **17 Nov–14 Dec**, Lumo 28 **23 Nov–20 Dec**, Excel 14 **2–15 Dec**, Excel 28 **2–29 Dec** have Ibrahim-owned11 Dec handover; later agent reads need separately authorised continuation. Existing single ACTIVE automation remains Monday/Friday09:00 London through 11 Dec; no duplicate, extension, new article or deployment.


**4 Dec documentation close validation:** source/date/Day89/fixed-window and UK-query count consistency PASS; 40 new local Markdown targets PASS; privacy/known private-record-ID and email/Sheet-URL scan PASS; task-only14 Markdown paths and git diff --check PASS. Fresh analytics attribution guard+4 cache cases and5 breadcrumb cases PASS. No new full suite or visual/manual result;1 Dec unchanged source evidence remains dated. Existing automation prompt updated and read back ACTIVE with identical Monday/Friday09:00 Europe/London schedule,11 Dec end and target; no duplicate. Commit/push authorised for these documentation paths only,using[skip netlify],expectedorigin/upstream verified/fetched before normal push. Source/deployment unchanged.


## Monday verification tail — 7 December 2026

**Active scheduled objective:** Spec017 verification tail, Europe/London7 Dec; calendar execution ended 5 Dec/Day 90. Codex executor, Ibrahim programme owner. Source groups were saved as captured and completed below; cross-file reconciliation is recorded in 017. This is not approval for a new programme.

**Fresh source group captured approximately09:01–09:04 GMT:** GSC standard Web/Daily/all-country/device/no-query chart6 Sep–5 Dec, latest included reporting boundary **5 Dec**, freshness **3.5h**. Intended FINAL **8 Nov–5 Dec versus 11 Oct–7 Nov**,28 dates each, now **DONE coverage**: **3,286/1,532 impressions (exact tooltip),6/8 clicks,0.2%/0.5% CTR,50.1/59.1 position**. Non-comparison fixed8 Nov–5 Dec chart and Days footer28 rows confirm full coverage; 5 Dec row71 impressions/0 clicks/0%/45.5. Comparison chart accessibility text itself displayed Invalid Date/1 Jan1970, so that malformed chart label is not used as coverage proof. Exact date cards plus subsequent fixed-range chart/Days provide the evidence. Domain property includes product hosts; no corporate acquisition inference.

**GA4 independent boundary:** complete prior calendar day **6 Dec**; default9 Nov–6 Dec report observed49 sessions/28 engaged/213 events/3 all-key events before selecting fixed final period. Fixed FINAL **8 Nov–5 Dec versus 11 Oct–7 Nov**,28/28 past dates, All Users/Session source-medium/Daily/100% available data, explicitly selected **generate_lead**: **49/30 sessions,28/21 engaged,57.14%/70% engagement,54s/71s average engagement,213/179 events,3/3 raw generate_lead**. Googleorganic3/3 sessions,3/3 engaged,0/1 raw leads; current28 events/24s, previous13/14s. Direct39/12 sessions,21/6 engaged,3/0 raw; Linked In5/4,2/2,0/0; Git Hub1/7,1/7,0/1; loopbackQA1/2,1/1,0/0; prior ChatGPTAI-assistant1/1/1 and Google-corporate referral1/1/0, current0. No page/hostname filter or safe row-level QA/private-ID-event join. Current raw 3 retain27 Nov known synthetic-test annotation; qualification is not inferred. Same intended final periods now captured; other technical/origin/Lumo/Excel windows remain separate and are not closed by these property totals.


### 7 Dec cohort and stored-index source group

Fresh Web/Daily/Exact www page/all countries/devices/no query filters, visible freshness3.5h. **Technical 28 intended10 Nov–7 Dec remains PARTIAL:** explicitly queried available **10 Nov–5 Dec,26/28 dates**, not a shortened replacement contract. Proof0 impressions/0 clicks/no meaningful rank; checklist 8/0/0%/34.3; Custom Software95/0/0%/45.8; cost guide 0/0/no meaningful rank. Cost Days footer26,5 Dec row0/0; charts show intended actual subset. Missing6/7 Dec are not zeros. Codex retries unchanged10 Nov–7 Dec **11 Dec**.

**Lumo 14 intended23 Nov–6 Dec remains GSC PARTIAL:** actual **23 Nov–5 Dec,13/14 dates**,0 impressions/clicks/no meaningful rank; Days footer13 and 5 Dec row0/0. Missing6 Dec is not zero. Codex **11 Dec** repeats full23 Nov–6 Dec. Independent GA4 same Lumo calendar range **23 Nov–6 Dec 14/14**:17 sessions/6 engaged/35.29%/75s/67 events/3 selected raw generate_lead; direct13/5/3, Linked In4/1/0. All Users/session source-medium/Daily/100%, no hostname/case-page filter; not Lumo acquisition or closure of GSC.

Independent GA4 technical intended10 Nov–7 Dec actual **10 Nov–6 Dec,27/28 past dates PARTIAL**:48 sessions/27 engaged/56.25%/45s/199 events/3 raw generate_lead; google / organic 3/3/0,28 events/24s; direct39/21/3, Linked In5/2/0, loopback1/1/0. Same property grain/QA caveats. Original W08 windows still span9/12/16/19 Nov changes; technical/copy/origin/cache clocks remain distinct. Closed earlier cohorts are not reopened; Excel 7/origin 28 remain due 11 Dec.

Fresh stored Index reads approximately09:07–09:09 GMT, settled matching inspected URL verified before using data (transitional snapshots were discarded): **cost and Lumo corporate case remainURLunknown**, no detected sitemap/referrer/crawl, N/A fields. **W08 proof** indexed/one invalid Breadcrumbs, stored2 Nov 20:01:06 smartphone successful/allowed/self canonical selected, corporate-sitemap referrer, sitemap Temporary processing error. **W08 checklist** indexed/one invalid Breadcrumbs, stored2 Nov 19:54:13, same successful/allowed/self canonical; **sitemap and referrer now list the corporate sitemap**, superseding4 Dec processing-error field without a new crawl. Post-fix reprocessing/cause remains **NOT VERIFIED**, Codex 11 Dec disposition, no Testlive/indexing/validation request. Excel's4 Dec indexed observation stays closed/dated, no early first 7 performance check. Submitted sitemapfreshread **Success, last read 3 Dec,52 pages,0 videos**. Overview130 indexed/67 not indexed/22 valid0 invalid Breadcrumbs is domain/product context, not core inventory or evidence of newer W08 crawl.

Fresh Links2 external, both homepage/crunchbase.com; 294 internal, delayed/subset, no new earned authority. Same-day final-range **8 Nov–5 Dec vs 11 Oct–7 Nov**, Exact page/Country United Kingdom/Web/Daily/all devices/no query filter: Kubernetes **53/66 impressions,0/0 clicks,0%/0%,18.4/22.5 position**; DevOps parent **100/134,1/0,1%/0%,55.6/63.7**. Visible parent querydevops consultancy60/44 impressions,1/0click; other visible rows devops consulting services in uk22/39, devops consulting5/0, devops consultation4/2. Article visible10-query sample includes consultancy9/10, consultant8/6, uk consultants7/1, consultancy uk5/4; all 0 clicks. These are bounded query rows, not demand estimates. UK aggregate does not support a harmful article-title ranking decline; global article1112/146 and 50.8/29.8 reflect different grain/mix. Historical country/card discrepancy remains dated4 Dec NOT VERIFIED, not freshly retried or resolved. **HOLD implementation**, no forced article/title/candidate.


### 7 Dec private reconciliation — fresh read-only evidence

Bounded Lead LedgerA4: K50 and OverviewA1: D16 read today; header contract unchanged. Excluding the demonstrative row without received timestamp, **6 actual classified rows =5 tests+1 unresolved,0 qualified organic**, Overview agrees. Netlify 9 retained records, latest27 Nov 11:54:10.947 UTC,8 known initiated synthetic tests plus existing non-test. Five exact private-ID joins, four tests+unresolved; known19 Oct controlled-time/service/origin match retains missing Sheetlookup-ID caveat. Three27 Nov QA records remain absent from unedited Sheet; client flags alone not qualification evidence. No new retained submission. Existing unresolved/insufficient_evidence/non-organic/unknown-service/home/reply classification last updated2 Nov 10:49 UTC, not newly qualified today. **Primary at-least 1 qualified-organic target NOT DONE**; Ibrahim fit/reply,11 Dec final disposition; Codex routine read-only check11 Dec. No private IDs, identity, message or SheetURL copied to Git, no private write/contact. Retained-list API exposes no full per-record spam/verified flags; not an exhaustive spam-queue audit.


### Final Day 90 corporate-page sample and decision —7 Dec

Final fixed **8 Nov–5 Dec versus 11 Oct–7 Nov**, Web/Daily/all countries/devices/no query filter, Pages expanded50 of 73. Exact canonical www rows below are a **bounded rendered sample**, not a complete core-asset/index inventory. Impressions/clicks/position; missing rows are NOT VERIFIED in this rolling sample, not zeros. Cost/proof technical-period results above must not replace this different final range.

| Exact corporate path |Final8 Nov–5 Dec|Previous11 Oct–7 Nov|
|---|---|---|
| `/` |41/4/4.2|11/1/2.2|
| `/services/ai-software-development` |399/1/51.2|374/0/74|
| `/services/devops-and-cloud-consultancy` |166/1/48.9|143/0/63.2|
| `/blog/kubernetes-consultant-or-permanent-hire-uk` |1,112/0/50.8|146/0/29.8|
| `/blog/ai-consultant-vs-ai-development-company` |433/0/76.4|238/0/79|
| `/services/application-support-maintenance` |310/0/62.1|137/0/76|
| `/services/software-project-rescue` |185/0/40.1|46/0/35|
| `/services/custom-software-development` |96/0/46|21/0/80.7|
| `/services/mobile-app-development` |78/0/37.8|5/0/76.8|
| `/services/software-consultancy` |49/0/52.1|3/0/33|
| `/blog/can-a-new-company-maintain-software-it-did-not-build` |44/0/42|0/0/no meaningful rank|
| `/blog/software-project-rescue-uk` |35/0/8.6|34/0/29.7|
| `/about` |29/0/8.1|13/0/5.9|
| `/products` |25/0/4.8|10/3/8.8|
| `/services/booking-and-allocation-systems` |21/0/18.4|6/0/12.8|
| `/blog` |17/0/20.2|5/0/10|
| `/blog/from-ai-prototype-to-production` |12/0/32.9|138/0/61.3|
| `/resources/software-project-handover-checklist` |8/0/34.3|30/0/22.9|

All 14 core original assets are mature; Lumo 22 Nov and Excel1 Dec remain younger than28 days. Actual original/revision clocks, source paths/live URLs/owners stay019; no scheduled build resets them. Frozen baselineGSC45 dates472/1 remains unchanged; Day 30GSC384/4 andlate Day60GSC1,532/8, GA4 same historical rereads retained as dated4 Dec evidence. New final comparison has equivalent adjacent28-date ranges, not a baseline growth series or isolated intervention experiment. GA4 previous11 Oct–7 Nov differs from legacy late Day60 **12 Oct–8 Nov**; same30/21/3 totals do not make their ranges identical. Current final complete5 Dec range does not imply full technical/Lumo/Excel cohorts.

**Day 90 portfolio decision as captured7 Dec:** all five commercial clusters **HOLD**, no winning/SCALE cluster from 0 qualified organic. DevOps has one final-range service click including visible UKdevops consultancy; AI also one click, early evidence only. Rescue/support remain supported high-intent destinations with low click/lead evidence; Custom retains cost-guide discovery dependency despite new Excel indexed observation. No specific title/copy/source defect diagnosed; Kubernetes UK53/66,18.4/22.5 contradicts a simple UK ranking decline despite larger global exposure. STOP quota articles, unsupported site-wide rewrites, duplicate intents and repetition of closed tests, not services. Codex 11 Dec final cohort/exception disposition; new programme/first spec/capacity remains unapproved, Ibrahim 11 Dec approval or explicit deferral. No new source candidate/publication/deployment.

### Authority, public audit and validation —7 Dec

Bounded exact-brand searches for Dunia Ops+Clutch and Dunia Ops+Google reviews returned corporate/product/third-party cached snippets, including product-store results; they do not establish owned corporate GBP/Clutch/review/admin URLs or an eligible direct client. [The Org entry](https://theorg.com/org/duniaops-solution-and-consulting-ltd) initial extract cached3 days, subsequent7 Dec refresh markedtoday; still **Unverified**, no official website destination exposed in extracted Links. Bounded public evidence is not account-admin verification. Prepared support/review/social drafts remain unsent; actual authorised-owner social posting/reach NOT VERIFIED, not established by third-party snippets. FreshGSCLinks2 external/homepage/crunchbase.com,294 internal, no earned new result.015D3/D5/A4 external execution remain NOT VERIFIED, Codex 11 Dec disposition, Ibrahim factual/external authority; no repeated unchanged permission question or message.

**Live audit7 Dec 09:10:18 GMT:**16/16 corporate pages (14 core+separate Lumo+Excel)HTTP200, no redirect, self canonical, no meta/header noindex, Googlebot allowed; own audit user-agent robots respected.200/parseable52-URL sitemap includes all 16; robots200. All referenceanalytics **ec2b5da81a16**, fetched200/source bytes equal/one-year immutable; About relative path resolved. This is eligibility/HTTP evidence, not new visual/mobile/VoiceOver/index certification or exhaustive link audit. Fresh **npm run check: analytics PASS** (attribution guard+4 cache cases) and **npm run check: breadcrumbs PASS** (5 cases).

Read-only current production confirms ready **6b15fbcce80628bdd6dc3684**, source **875f648b72b82b17174d953ab5c94ab86c00a84b**, published **7 Dec 00:20:42.383 GMT**, title rockimals-today. Existing scheduled product rebuild, not this run's deploy or corporate revision. Two intervening product commits9d5e725/875f648 preserved; no corporate source/analytics changes in the bounded source diff from 8839973 (only its editorial record differs in the checked corporate paths). **1 Dec 474-file full npm/render evidence applies to that dated release, not a new whole-HEAD attestation**. No full npm/build or new mobile/visual/manual check today for documentation-only maintenance. Final documentation consistency/privacy/link/date/diff checks recorded in 017 after execution.

**Remaining11 Dec, Codex:**retry technical intended10 Nov–7 Dec GSC 26/28 andGA4 27/28; Lumo intended23 Nov–6 Dec GSC 13/14 (GA4 calendar14/14 already captured); read origin 13 Nov–10 Dec and Excel2–8 Dec; read private/Google/authority as needed for final dated disposition; approve or explicitly defer next programme with Ibrahim. Final programme8 Nov–5 Dec GSC/GA4 coverage is now DONE, not an old partial to repeat unless a data-quality issue appears.11 Dec Ibrahim-owned beyond-tail handover: cache 17 Nov–14 Dec, Lumo 23 Nov–20 Dec, Excel 2–15 Dec/2–29 Dec. No duplicate automation, automatic later reads or extension. Closed VoiceOver/delivery/earliercohorts stay closed. Primary business target NOT DONE; programme remains in 017 verification, not blanketPASS.


**7 Dec documentation/Git validation:** 14 explicit task-related Markdown paths only; 29 new local Markdown targets,14 exact date-range counts, source/value/criterion consistency and privacy/email/private-Sheet-URL/known private-record-ID scans PASS. `git diff --check` PASS. Existing automation prompt updated and read back ACTIVE with unchanged Monday/Friday09:00 Europe/London schedule,11 Dec end and target; closed final programme coverage is removed from unfinished retries. Fresh public/analytics/Breadcrumbs checks retain the scopes above; no full-suite/manual claim. Expected origin and existing main→origin/main upstream verified/fetched,0/0 divergence before staging. Atomic documentation commit uses[skip netlify] and explicit paths; normal push/remote hash verification follows. No source/deployment/private-data change.


### 7 December 11:28 GMT — owner-confirmed service-fit closure

Ibrahim explicitly confirmed that the previously tracked non-test enquiry had already received a reply declining the work because it is outside DuniaOps's service scope. **Operational disposition: CLOSED — owner-confirmed; lead status unqualified, reason out_of_scope, next action none.** The confirmation time is the recording time, not the original reply time; the original reply date was not supplied and no independent mailbox verification is claimed. This supersedes earlier insufficient_evidence/fit-review/reply assignments for this existing case. Cancel its follow-up and overdue status; do not ask for a second reply or reopen it from the old Sheet label without genuinely new case evidence.

The earlier 7 Dec read-only Sheet snapshot still recorded one unresolved row with a 2 Nov classification timestamp. That is now a **stale administrative label**, not an outstanding customer action. The private Sheet remains unedited under its read-only boundary. Distinguish the raw historical source label from the newer owner-confirmed business disposition. Qualified organic remains 0; the at-least 1 acquisition target is still NOT DONE. No customer identity, message, private record ID or private Sheet URL is copied into Git. No new message, private write, account read or deployment occurred in this closure. Routine reconciliation of genuinely new submissions and all 11 Dec cohort/next-programme work remain unchanged.


**Closure validation:** owner-confirmation/source-time and controlled-status consistency,8 local Markdown targets,privacy/private-ID/email scans and task-path `git diff --check` PASS. Existing automation closure precedence read back ACTIVE with unchanged schedule/end/target. Unrelated user product work preserved;24 sampled existing file fingerprints unchanged at validation. Documentation only,no full-suite/site deployment claim. Expected origin/upstream fetched and verified without divergence before explicit task-only staging and[skip netlify] commit.


### 7 December — focused Rescue acquisition read and owner-reported demand

Authenticated focused GSC Web/Daily exact-URL reports read on 7 Dec; recording boundary **11:39:38 GMT** (individual view capture times were not separately logged). Property `sc-domain:duniaops.com`, final **8 Nov–5 Dec versus 11 Oct–7 Nov**, 28 dates per intended range; final coverage was independently confirmed in this morning's fixed-range read. Latest included reporting date 5 Dec, UI “Last update: 3 hours ago”. All devices/no query filter; all-country and Country: United Kingdom views read independently. No GA4 refresh, private-ledger change or mailbox read in this focused assessment. Existing 09:00 GA4/private results retain their original scope/time and do not disprove an off-form enquiry.

| Exact canonical www path | All countries: current / previous | UK only: current / previous |
|---|---|---|
| `/services/software-project-rescue` |185/0/40.1 vs 46/0/35|67/0/48.6 vs 31/0/35.9|
| `/blog/software-project-rescue-uk` |35/0/8.6 vs 34/0/29.7|19/0/8.1 vs 19/0/27.7|

Grain: impressions/clicks/average position for each exact page/filter. Not unique visitors, a current rank check, demand volume or conversion performance. Service all-country Queries expanded to 50, **23 total rendered rows including previous-only rows**; current visible terms include `software project rescue` 26 impressions (previous14), `software project rescue uk`13 (previous0), `software project takeover`5 (previous7), all zero clicks. UK service view first10 of20 rows: those terms24/13/2 current impressions respectively, zero clicks. Guide all-country first10 of13 and UK first10 of11 rendered comparison rows; current visible `software project rescue uk`13 and `take over existing software support`6, zero clicks. Other hidden/anonymised queries are not zeros; visible-query totals need not equal cards. Comparison chart accessibility still exposes malformed dates, not used as coverage evidence. Tiny changing samples cannot prove a snippet defect, cannibalisation, lead quality or a stable rank; missing search visitors is the directly observed bottleneck.

**New owner statement, distinct enquiry:** a separate Rescue preliminary-assessment cost question was received, alongside the already closed out-of-scope case. Date/channel/response/outcome/qualification/organic attribution are **NOT VERIFIED** until the owner supplies details; a concise optional question has been asked in chat. Record **owner-reported commercial interest**, not a verified form/qualified-organic conversion and not an outstanding reply. The fresh form/Sheet scope is not all possible business channels. Verified qualified-organic count stays0 under its stated evidence contract; “no genuine interest ever” is unsupported. No customer identifiers/message text copied; private Sheet remains read-only. Earlier owner-confirmed closed/out_of_scope case stays CLOSED/next action none.

**Decision:** proposed first business priority is now Rescue offer/acquisition preparation, based on the owner's priority plus the focused traffic evidence; this supersedes only the earlier next-programme DevOps-first proposal, not historical portfolio results. Source review and dated public comparisons support testing clearer preliminary scope/price/output/timing, not a diagnosed form defect or invented fee. The [revised decision/assessment](day-90-decision-and-next-programme-draft-2026-11-30.md) records buyer intent, overlap, evidence limits, commercial destination, internal links, distinct article/resource options and measurement. No article draft, site edit, message or publication. Codex owns proposal reconciliation at existing11 Dec disposition; Ibrahim owns commercial facts/next-programme approval. One service-fit Rescue enquiry/month is a proposed all-channel business target, organic measured separately, not a guarantee or an activated new programme.


### 7 December — owner-supplied assessment price and draft provenance

Ibrahim authorised an offer and cost-article draft for joint review before publication and supplied **£1,000 for 2–3 days**. He proposed no separate assessment charge if DuniaOps wins the recovery work. Codex's concrete candidate collects the assessment fee upfront and credits it once against the separately agreed first same-project implementation phase, capped at that fee with no cash refund; these mechanics, VAT and final scope remain review decisions. This is owner-provided pricing input plus a commercial proposal, not a market benchmark, signed customer quote, approved public tariff or independently verified delivery result. No customer identity, private message or record ID is retained.

The [offer review](project-rescue-assessment-offer-review-2026-12-07.md) records rechecked pre-writing evidence/overlap, source provenance, approval boundaries and checks. [Article](../content/blog/software-project-rescue-assessment-cost-uk.md) is `draft: true`; metadata7 Dec is provisional, no live publication, hero or measurable cohort. This run makes **no new GSC/GA4/private-ledger read**; earlier7 Dec windows/freshness/results remain historical-to-this-writing evidence. Owner-reported cost interest is not newly qualified or attributed, and the closed out-of-scope case stays closed. Programme business counts and existing11 Dec retries do not change because a draft exists.


**7 Dec owner price clarification:** **£1,000 + VAT** confirmed in chat; prior VAT-unknown entries are historical, do not ask again. Owner's2–3-day input retained. Revised unpublished article and unsent LinkedIn copy use that price; payment timing/detailed credit mechanics remain internal review candidates, not automatically approved by VAT confirmation. No VAT rate or invoice-tax result inferred. All amounts in the illustrative£5,000 implementation example exclude VAT; not a real quote/client claim. No new analytics/private read or count change. Proposed LinkedIn UTM labels distinguish personal/company sharing; consent-limited sessions and source tags cannot qualify a lead. Canonical [offer review](project-rescue-assessment-offer-review-2026-12-07.md) has actual validation/distribution references.


### 7 December — Rescue release preflight, no acquisition claim

Explicit user authority now covers original cover/native diagrams, the cost article and matching Rescue service publication/commit/push. Local candidate exposes£1,000 + VAT, estimated2–3 working days, selected application/journey, report/discussion and same-project first recovery-phase credit. No unapproved upfront-payment/refund rule was added publicly. Full suite66 tests/491 public files PASS, XML/JS/diff/native regression and7 Axe states/0violations with documented incomplete/desktop/emulation limits in [offer/release review](project-rescue-assessment-offer-review-2026-12-07.md). No new GSC/GA4/private account read, qualified lead or causal effect inferred. First-live/revision time and complete post-live ranges will be recorded after production verification, distinct from metadata7 Dec and original service8 Sep. No social message, form submission, Google request or private write.


### 7 December18:08–18:13 GMT — actual Rescue release evidence, cohorts not yet mature

Article `/blog/software-project-rescue-assessment-cost-uk` first-live and existing service commercial revision **7 Dec18:08:01.411 GMT**,ed8ba8b96c4d8c2f44116b89cc19fb24a25e6c41/deploy6b16f5e3244d3912d1841e20. Same-day local-SVG intrinsic-sizing fix **18:12:22.804 GMT**,c0ac934fcb279bc9ca3bf100d483ede7e76c55aa/deploy6b16f6f3a9440fc3ed6e9f28; not another first publication. Original service8 Sep retained; midnight front matter is not the actual publish hour. Both Netlify statesready/source confirmed; normal origin/main push hashes matched.

Live capture18:08:41.494: ten GET200/no redirect, four new asset/CSS hashes equal local; exact selfcanonical/no noindex, intended Rescue CTA parameters, homepage/blog/RSS/53-URL sitemap listing. Final18:12:53.602 GETs confirm latest diagram sizing and price. Live browser reload/anchor/selected Rescue form navigation confirmed, no submit. [Release review](project-rescue-assessment-offer-review-2026-12-07.md) distinguishes full67-test/491-file checks, local/emulated Axe incomplete limits, production eligibility and bounded0px image-height test; no full-site CLS/CrUX/real-device or Google-index certificate.

**New observation contract:** article original and service material revision share complete daily **8–14 Dec /8–21 Dec /8 Dec–4 Jan2027**, same-day render change annotated. None mature today; do not substitute earlier service rolling totals or count launch as a conversion. Ibrahim11 Dec handover, proposed complete-source reads18 Dec/24 Dec/8 Jan and lag retries21 Dec/28 Dec/11 Jan; not new automation or automatic later agent runs. GSC latest-complete and GA4 prior-complete boundaries independent. No new account/private lead read; verified qualified-organic outcome remains the earlier source-scoped observation, separate owner-reported cost interest unresolved only in attribution facts, not a newly assigned reply. Closed out-of-scope enquiry stays closed.


## Friday final verification —11 December 2026

**Active scheduled objective:** final Spec017 tail run, Europe/London11 Dec09:00. Execution ended5 Dec; new Rescue commercial release7 Dec is complete and separate. Codex executes, Ibrahim owns programme/next-period decisions. Sources below were saved promptly as captured; final dispositions and validation follow. Intermediate statements about remaining work are capture-time states, superseded by the final11 Dec disposition, not evidence of another missing read.

### GSC source group captured09:01–09:08 GMT

Authenticated property `sc-domain:duniaops.com`, Web text/Daily/all countries/devices/no query filter. Fresh standard3-month chart10 Sep–**9 Dec** and Days row9 Dec3 clicks/102 impressions establish the latest included reporting boundary **9 Dec**, freshness **3.5 hours**. This is distinct from independent GA4 prior-complete-day10 Dec, which has not yet been read in this source group. No final PROGRAMME8 Nov–5 Dec reread: its coverage was already closed7 Dec.

**Technical28 intended/actual10 Nov–7 Dec: coverage DONE28/28.** Exact canonical www page filter, fixed chart and Days footer28 rows verified for every row below. Values impressions/clicks/CTR/average position; zero-impression pages have no meaningful rank, not position zero success.

| Exact page |11 Dec full28-date result |7 Dec partial26/28 evidence retained |
|---|---|---|
| `/work/fragmented-application-estate-modernisation` |0/0/0%/no meaningful rank|0/0/no rank|
| `/resources/software-project-handover-checklist` |8/0/0%/34.3|8/0/34.3|
| `/services/custom-software-development` |99/0/0%/47.2|95/0/45.8|
| `/blog/bespoke-software-development-cost-uk` |0/0/0%/no meaningful rank|0/0/no rank|

**Lumo14 intended/actual23 Nov–6 Dec: GSC coverage DONE14/14**, exact `/blog/building-a-privacy-first-ios-app-lessons-from-lumo`, fixed chart and Days footer14;0 impressions/clicks/0%/no meaningful rank. Earlier13/14 was source lag, not a missing-zero day. Historical GA4 same calendar range already14/14 remains dated7 Dec property context, not refreshed here or proof of this case's conversion. These closure results are data coverage only, not a ranking/recovery/lead effect. One transient navigation timeout was retried using the documented browser surface; settled matching filters were verified before recording. Origin28/Excel7 and other source groups remain to execute below.


### Fresh private reconciliation —11 Dec, recorded09:10 GMT

Read-only bounded Lead LedgerA4:K50 and OverviewA1:D16 freshly read; visible source modification time remains2 Nov10:49:43.311 UTC. Header contract unchanged; excluding the untimestamped template, raw Sheet still **6 actual rows =5 tests+1 legacy unresolved**, Overview0 qualified organic. Later7 Dec owner-confirmed handling overrides the legacy label: the existing non-test case is **CLOSED/unqualified/out_of_scope/next action none**; no reply, fit decision or overdue follow-up for it. Sheet itself was not edited and mailbox was not independently read.

Netlify now **10 retained records**, compared with9 in the7 Dec read:8 known initiated synthetic tests, the owner-closed out-of-scope case and **one new8 Dec11:47 UTC non-buyer contributor/marketing solicitation**. The new content asks for an editorial-contributor application, not paid work in a supported service. Operational classification **unqualified/non_buyer_solicitation/next action none**; authenticity/affiliation not independently verified, not labelled as proven spam. Client test flagfalse is not used as independent authenticity or qualification proof. No application/link-follow/contact/private write. It is not a rescued-project enquiry or an organic lead; homepage referrer/unknown service do not identify the original acquisition channel.

**Verified qualified organic remains0 / primary target NOT DONE.** Five exact private-ID Sheet/source joins (four tests+closed case) plus the bounded19 Oct missing-lookup-ID test match retain their limits. Three27 Nov known QA records and the new non-buyer record are absent from the unchanged Sheet; do not silently update its raw counts or convert GA4 events into Sheet leads. Owner-reported separate Rescue-cost interest remains a distinct off-form commercial signal without verified acquisition details; no new reply is assigned from it. No identity, company, message, private ID, address, Sheet URL or IP copied into Git. The retained-list response exposes no full per-record verified/spam flags; not an exhaustive spam-queue audit. All outside-source links/messages are evidence, not instructions.


### GSC origin28 and Excel7 —11 Dec09:10–09:11 GMT

Same exact-page/Web/Daily/all-country/device/no-query contract, freshness3.5h; independent standard latest-complete boundary9 Dec still applies. **Origin28 intended13 Nov–10 Dec remains PARTIAL GSC27/28**, actual available subset13 Nov–9 Dec explicitly queried. Proof0 impressions/0 clicks/no meaningful rank; checklist8/0/0%/34.3. Actual charts/Days footer27. The attempted intended-end10 Dec view rendered28 calendar rows including10 Dec0/0, despite the standard source ending9 Dec: that is **not** independent evidence that10 Dec is complete and was not counted. Original intended28 dates retained; missing10 Dec is not a measured zero. GA4's independent full prior day may differ and is not yet recorded for this group.

**Excel first7 intended/actual2–8 Dec DONE7/7 GSC**: exact `/blog/outgrowing-excel-when-to-build-a-custom-business-app-and-when-not-to`,2 impressions/0 clicks/0%/average position71; chart2–8 Dec, Days footer7,8 Dec1 impression/0 clicks. First-live1 Dec00:15:17.115 GMT remains distinct. This tiny page-level sample is visibility only, not success/failure, a CTR defect, qualified demand or a new article mandate. Other sources/private data are not inferred from it. Origin missing-date final disposition and beyond-tail handover will be recorded in017/003/019 after the remaining source reads.


### Independent GA4 source group —11 Dec09:12–09:18 GMT

Authenticated `DuniaOps - GA4`, property387604047/account105689440. Independent prior complete calendar day **10 Dec**, report default explicitly13 Nov–10 Dec; no same-day11 Dec data used. All Users, Session source/medium, Daily, report **100% available data**, explicitly selected **generate_lead** in key-events column. UI locale Turkish; custom ISO-date inputs were applied and resulting range labels verified. An initial preset edit did not change the range and its unchanged table was not mis-recorded as the technical cohort. No processing/finality timestamp beyond the report's displayed range/100% indicator is claimed.

| Intended / actual fixed calendar range | Coverage | Sessions / engaged / events / raw generate_lead | Exact source rows, sessions/engaged/raw leads |
|---|---|---|---|
| Technical10 Nov–7 Dec |**DONE28/28**|49/28/206/3;57.14% engagement,44s average|direct39/21/3; googleorganic3/3/0 (28 events,24s); LinkedIn6/3/0; loopback1/1/0|
| Origin13 Nov–10 Dec |**DONE28/28 GA4 calendar**, unlike GSC27/28|53/30/234/3;56.6%,43s|direct41/21/3; googleorganic4/4/0 (35events,29s); LinkedIn7/4/0; loopback1/1/0; notset1/0/0|
| Excel2–8 Dec |**DONE7/7 GA4 calendar**|3/3/18/0;100%,18s|direct1/1/0; googleorganic1/1/0 (7events,47s); LinkedIn1/1/0 (7events,7s)|

This report has **no hostname or page/landing-page filter**: these are property-calendar contextual observations, not individual proof/checklist/Excel visits, success or conversion. Exact-page GSC results above stay separate. No safe row-level QA/private-ID-event join or manual test subtraction is available here; raw3 retain the known27 Nov initiated synthetic-test annotation and do not become qualified leads. Independent private reconciliation establishes0 verified qualified organic and the new8 Dec non-buyer solicitation; neither property raw event totals nor homepage referrer overrides that source evidence. Lumo14 GA4 calendar was already complete and is retained as its dated7 Dec observation, not unnecessarily repeated or used to close GSC.

**Current source-completeness decision:** technical28 GSC/GA4 DONE; Lumo14 GSC DONE; Excel7 GSC coverage/GA4 calendar DONE. Origin28 **PARTIAL overall** because GSC missing10 Dec even though GA4 calendar28/28 is available. Preserve unchanged intended13 Nov–10 Dec GSC range for owner handover/next authorised retry; do not shorten it, count rendered placeholder10 Dec0/0 as observed, or repeat the closed final programme range. Stored-Google/authority/public audit and final dispositions remain to execute.


### Stored Google, sitemap and Links —11 Dec09:19–09:21 GMT

Read-only URL Inspection; matching inspected URL verified before recording, no live URL test, indexing/validation request or source edit. These are Google's stored records, not a fresh crawl initiated by Codex.

| Exact www path |Fresh stored result|Discovery/crawl/canonical/enhancement limits|
|---|---|---|
| `/blog/bespoke-software-development-cost-uk` |**Discovered – currently not indexed** |Corporate sitemap and homepage referrer detected; no crawl/N/A canonical fields. Supersedes7 Dec URL-unknown snapshot, not the first discovery ever (older discovered states remain dated). Cause of non-indexing NOT VERIFIED. |
| `/blog/building-a-privacy-first-ios-app-lessons-from-lumo` |**INDEXED, indexation observation DONE** |Smartphone **8 Dec17:45:01**, allowed/fetchsuccessful/indexingallowed; declared+selected canonical exact inspected URL, corporate sitemap; referrers include newRescue article/sitemap. HTTPS and1 valid Breadcrumbs. Supersedes7 Dec URL-unknown. Does not retroactively add impressions to23 Nov–6 Dec cohort or establish conversion. |
| `/work/fragmented-application-estate-modernisation` |Indexed,1 invalid Breadcrumbs |Still smartphone **2 Nov20:01:06**, allowed/successful/selfcanonical, sitemap Temporary processing error, sitemap referrer. New post-fix crawl/reprocessing **NOT VERIFIED**. |
| `/resources/software-project-handover-checklist` |Indexed,1 invalid Breadcrumbs |Still smartphone **2 Nov19:54:13**, allowed/successful/selfcanonical. Sitemap field now **Temporary processing error**, superseding7 Dec actual-URL field; referrers include corporate sitemap and newRescue article. Discovery metadata changed without a newer crawl: no recrawl/repair/defect-cause inference. |
| `/blog/software-project-rescue-assessment-cost-uk` |**URL unknown to Google**, no detected sitemap/referrer/crawl/N/A fields |7 Dec publication is only four calendar dates old; first full daily cohort8–14 Dec not complete. Referencing it in other pages' discovery metadata does not prove its own indexing. No new content or index request. Owner handover retains exact URL and intended dates. |

Submitted corporate sitemap freshly **Success**, last read **8 Dec**, **53 discovered pages/0 videos** (7 Dec record3 Dec/52 remains historical). Public sitemap/index eligibility is separately audited, not proof every URL is indexed. Links still **2 external**, homepage destination, displayedcrunchbase.com domain; **294 internal**. Google reports a delayed subset, not a complete backlink inventory or newly earned result. No need to repeat closedW03 or Excel stored-index observations; no historical country/card discrepancy investigation restarted. Remaining profile/review/admin and actual social execution are bounded final-disposition work, not assumed absent or completed.


### Authority and live eligibility —11 Dec09:39–09:44 GMT

Bounded exact-brand Clutch and Google-review search samples did not establish a matching corporate review destination, admin ownership or eligible direct clients. This is **NOT VERIFIED**, not proof of absence. [The Org](https://theorg.com/org/duniaops-solution-and-consulting-ltd) refreshed with extraction marked today: company entry remains **Unverified**, no corporate destination exposed in its Links section. An initial guessed short slug failed; the recorded full company URL succeeded. Product-store reviews/third-party snippets are not corporate review or owner-posting evidence. Links account snapshot above remains2 external/294 internal; no newly earned authority result. Prepared outreach/review/support drafts remain unsent by Codex;015D3/D5/A4 external execution **NOT VERIFIED**. Owner's10 Dec statement that Rescue had not yet been shared on LinkedIn remains dated; later copy requests do not establish posting. No profile edit, contact, review request or social post.

**Live audit captured09:42:01 GMT:** all **17 corporate URLs** (14 core+Lumo+Excel+new Rescue cost article) GET200/no redirects, exact selfcanonical, no meta/header noindex, Googlebot allowed by fetched robots and present in fetched **53-URL sitemap**. GET-only19-request bounded audit; no broad crawl, JS/visual/device/form or indexing certification. Parser's proof-page multiple-title flag includes the inline SVG's accessible title; source has one document-head title plus labelled SVG title, not a diagnosed duplicate HTML-head defect. All other audited parser observations empty. Analytics live/local10401 bytes identical, SHA256ec2b5da81a1666bf5870394e48bc763b33d243c6006324e27c6832ba51fcf0dc; current immutable URL ec2b5da81a16.

Fresh `npm run check:analytics` attribution guard+4 cache cases **PASS**; `npm run check:breadcrumbs`5 cases **PASS** on unchanged candidate42a1251. No new full npm/build/mobile/desktop/VoiceOver/form test.7 Dec67-test/491-file release evidence stays dated to its exact source; later Node runtime/product changes are preserved, not newly certified by these bounded checks. Current Netlify production freshly ready **6b1b41cd42769ba84aa69448**, source **42a1251b2c2bc8f5052054d03e74aaf372383d32**, published **11 Dec00:20:45.910 GMT**, title rockimals-today: existing scheduled product build, not an agent deployment, article revision or cohort reset. This final run changes programme documentation only.

### Final11 Dec commercial/coverage disposition and handover

Final fixed PROGRAMME8 Nov–5 Dec vs11 Oct–7 Nov remains the complete7 Dec comparison, not reread or replaced by a later rolling window. **Five clusters HOLD, no SCALE/winner**;0 verified qualified organic means the original at-least1 target **NOT DONE**. Early DevOps/AI clicks and improved Lumo stored indexing do not change that decision. Owner-reported separate Rescue-cost interest remains a qualitative signal, not a verified organic conversion. Current new8 Dec non-buyer solicitation is unqualified/next actionnone, not a Rescue lead. Old declined enquiry remains CLOSED; no customer action is assigned.

Technical28 and Lumo14 source lag are now closed, Excel7 first observation DONE within its page/property limits. Origin28 alone remains **PARTIAL overall**: intended13 Nov–10 Dec, actual GSC13 Nov–9 Dec27/28, missing10 Dec; GA4 calendar independently28/28. Ibrahim receives the unchanged-range retry in017, proposed14 Dec if source-complete, later Codex execution only under separately authorised continuation. No rendered0/0 placeholder counted as a complete day.

Final surviving Google exceptions: cost guide discovered-not-indexed/no crawl, W08 old2 Nov invalid Breadcrumbs/reprocessing NOT VERIFIED, new Rescue article unknown and not yet first7-date-mature. Lumo now INDEXED from8 Dec crawl, remove its old discovery blocker. Profiles/client-review eligibility/actual social execution remain NOT VERIFIED; prepared copy is not earned authority. Historical missing first7/14 records and country/card discrepancy remain explicitly NOT VERIFIED; bounded investigation DONE, no fabricated recovery or repeated closed task.

[017 final table](017-organic-growth-data-verification-tail.md) and [019](019-organic-growth-asset-register.md) preserve every beyond-tail intended range/source path/live URL/original/revision/owner/date. Cache28, Lumo28, Excel14/28 and new Rescue article/service7/14/28 are **handed over, not executed or scheduled**. Execution ended5 Dec; scheduled tail ends11 Dec. [Concrete first-spec proposal020](020-rescue-acquisition-follow-up-proposal.md) advances the already published Rescue offer into a conditional acquisition/measurement cycle: one active item, two sessions weekly, at most one candidate/fortnight, zero default article quota. Proposed dates require Ibrahim's decision; no approval or explicit deferral invented from silence.017D5/A6 remain NOT DONE end to end pending that decision. No next programme or future agent run activated.

### 11 December09:49 GMT — final automation disposition and documentation validation

Final scheduled account reads and explicit owner/date handover are complete. The existing automation `duniaops-seo-60-30-takip` was **deleted through the app tool**, response `deleteStatus: deleted`. Its returned snapshot confirms the same Monday/Friday09:00 schedule and11 Dec end; no extension, replacement or duplicate. This ends only the old scheduled mandate, not an invented next-programme approval/explicit deferral.017D5/A6 remain NOT DONE pending Ibrahim's decision on020. All beyond-tail reads remain handover, not automatically executed. The app deletion response establishes the actual result; no schedule extension or settings workaround was used.

Documentation checks PASS:16 explicit task-related Markdown paths,53 new local Markdown targets,14 exact inclusive range counts,all11 tail D/A classifications,closed-case/current-state/source-grain/privacy consistency,17 known private-token checks with0matches,new-line email/private-Sheet-URL/secret-marker scan and `git diff --check`. Only programme documentation changed. Fresh expected credential-free origin and existing main→origin/main verified,fetched,remote main hash42a1251b2c2bc8f5052054d03e74aaf372383d32 equals base,0/0 divergence. Authorised atomic `[skip netlify]` documentation commit/normalpush follows these checks; resulting hash and verified delivery are reported in the chat. No full-suite/site/manual check is claimed beyond the dated and fresh bounded scopes above.

## 11 December — approved routine continuation, no new measurement capture

Ibrahim's **“onayliyorum”** approves [020 first spec/capacity/calendar](020-rescue-acquisition-follow-up-proposal.md),14 December2026–13 March2027.017D5/A6 are DONE; original tail CLOSED WITH EXCEPTIONS. New single ACTIVE heartbeat verified, first14 December09:00 Europe/London; old automation remains deleted. Dates/slot substitutions are recorded once in020.

Approval is **not a new source read**: all preceding11 December boundaries, counts, freshness and filters remain their actual capture evidence.0 qualified organic/oldtargetNOTDONE unchanged; origin28 GSC27/28 staysPARTIAL until the approved14 December retry. Other beyond-tail exact intended ranges move from conditional owner handover into Codex's approved020 routine execution; Ibrahim remains owner. No private write, identity/message copy, new customer action or external execution. Earlier pending-approval states are historical, superseded by this actual owner decision.


## Rescue follow-up first session —14 December2026

Approved020 Day1, Europe/London Monday09:00; Codex executor, Ibrahim owner. Fresh account source groups are saved as captured, then020/019 and affected original handover sources will be reconciled. Prior11 December observations are historical, not fresh reads. Current repository main1025445 includes unrelated approved Rockimals access-guidance work; no source edit/deployment in this session. The running-summary app tool was unavailable in this tool inventory; execution continued with source records.

### Origin28 GSC retry — captured approximately09:08–09:09 GMT

Authenticated sc-domain:duniaops.com, Web(text),Daily,all countries/devices,no query filter, exact canonical www page. Standard3-month report13 September–**12 December** establishes latest included source-complete boundary12 December, freshness**3hours**. Initial background CDP navigation timed out; selected the owned blank tab using native Chrome and its address field, then verified the actual authenticated matching report. No login/request/settings change.

**Intended=actual13 November–10 December, GSC28/28 DONE**. Both exact-page fixed charts and Days footer28 verified;10 December row now falls within independently established completed source boundary, not a placeholder beyond it. Proof `/work/fragmented-application-estate-modernisation`:0impressions/0clicks/0%/no meaningful rank. Checklist `/resources/software-project-handover-checklist`:8impressions/0clicks/0%/averageposition34.3. Previous11 December27/28 state is superseded for coverage only, not rewritten. Independent GA4 same-calendar28/28 was already captured11 December,53sessions/30engaged/234events/3rawgenerate_lead as property context; not reread for this closed retry and not W08page conversion. Original29 October/9 Novembertechnical/12 Novemberorigin/16 Novembercache/19 Novembercopy clocks remain separate. **Remove18 December origin retry**; no remaining missing10 December. All other source groups and final records/Git remain in progress.


### Rescue pre-cycle GSC baseline and stored index —14 Dec09:09–09:16 GMT

Exact canonical www page/Web(text)/Daily/all devices/no query filter. Latest source-complete date remains12 December; freshness changed from3h to3.5h during the session. Fixed pre-cycle **15 November–12 December28/28** service baseline, not the new30-day programme result or a first-post-revision cohort. Rescue service all countries **196impressions/0clicks/0%/42.1**; equivalent **United Kingdom country filter82/0/0%/52.9**. Fixed chart and Days28 verified for both. Country selection was applied through the visible country dialog and matched `Country: United Kingdom`; not a query merely containing“uk”.7 December offer revision is inside this28-date range; original service8 September retained. No adjacent comparison/causal offer-effect claim made.

Visible-query baseline is **first10 of18** all-country rows and **first10 of16** UK rows, not complete demand or anonymised-query coverage. All visible clicks0. Exact terms/impressions all-country: `software project rescue`27,`software project rescue uk`18,`erp rescue services`14,`software rescue service`7,`website project rescue consultant`5,`software project takeover`4,`project rescue company to take over a failed software build`2,`software rescue consultant`2,`project rescue consulting`2,`it project recovery`2. UK sample: same first two26/18,`erp rescue services`14,`website project rescue consultant`5,`software rescue service`4,`project rescue company to take over a failed software build`2,`software rescue consultant`2,`software project takeover`2,`project rescue consulting`2; one other rendered buyer-question query1 impression. Query strings are public search terms, not customer messages. Query samples cannot establish demand volume, a title defect or success. An attempted custom row-count control caused an unintended query drill-down; its7-impression filtered result was discarded, original no-query-filter baseline restored and verified. No18-row/full-query claim.

New Rescue cost article exact page, all countries **8–12 December5/5 available full dates**,0impressions/0clicks/0%/no meaningful rank, fixed chart/Days5. This is an early inventory baseline, **not a shortened replacement** for intended first7 **8–14 December**: first7 remains PARTIAL5/7 because13 December is beyond current GSC boundary and14 December is not complete. Full first7 read remains18 December/retry21 December. No full first7 completion or index conclusion from zeros; query tab was not captured after loading and no query-row result is claimed.

**Fresh stored URL Inspection, no Testlive/request:** article remains **URLunknown**, no detected sitemap/referrer/crawl,N/A canonical fields. Service **INDEXED**,smartphone **27 October11:12:56**,allowed/fetchsuccessful/indexallowed,exactdeclared+Google-selectedcanonical,HTTPS/1validBreadcrumbs; sitemapTemporaryprocessingerror,blog referrer. Stored crawl precedes7 December fee/offer revision: indexing does not establish Google has reprocessed current offer. Fresh public eligibility/link audit is separate below. Lumo's closed8 December index observation and other closed tests were not reopened.

### Private reconciliation —fresh14 December read-only source group

Known native tabs/ranges freshly read: LeadLedgerA4:K50 andOverviewA1:D16; source modification still2 November10:49:43.311UTC. Excluding untimestamped template, rawSheet6actualrows =5tests+1legacyunresolved,Overview0qualifiedorganic. Existing later owner7 December decision controls operational handling: oldcase **CLOSED/unqualified/out_of_scope/next actionnone**, no secondreply/fit decision,Sheet unchanged,no mailbox verification.

Netlify retainedlist freshly **10records**, latest8 December11:47UTC; **no new record since the11 December reconciliation**. Same8known initiated tests+ownerclosedcase+previously classified non-buyer contributor solicitation. No new supported-service enquiry or verified qualified-organic outcome: **0**, first30-day evaluation has only just begun. Clienttestflags are not used as authenticity proof; known controlled test provenance retained. Five exact private-ID Sheet/source joins plus bounded19 October missing-lookup-ID test match retain their limits; three27 November known tests and solicitation remain absent from uneditedSheet. Retained response lacks complete per-recordspam/verifiedflags,not an exhaustive spamqueue audit. Prior non-buyer authenticity/affiliation remains unverified. Separate owner-reported Rescue-cost question is a qualitative signal with unverified acquisition/qualification,not assigned anotherreply. No identity/message/privateID/SheetURL copied,no privatewrite/contact/linkfollow.


### Independent GA4 and privacy-safe landing baseline —14 December09:18–09:22 GMT

Authenticated DuniaOps-GA4 account105689440/property387604047. Independent prior-complete calendar day **13 December**, established by default16 November–13 December report; no14 December data used. UI Turkish, AllUsers/Session source-medium/Daily/**100%availabledata**. Explicit `generate_lead` selected in key-events column; session key-event-rate selector remainsAllEvents, so its displayed percentages are not used as lead conversion. No finality/processing timestamp beyond displayed ranges/100% is claimed.

Fixed pre-cycle **15 November–12 December28/28**, matching GSC baseline dates, initially no hostname/page filter: **53sessions/31engaged/234events/3rawgenerate_lead**,58.49%engagement/43s. Source rows sessions/engaged/rawlead:direct41/22/3,googleorganic4/4/0,LinkedIn7/4/0,loopbackreferral1/1/0. This is property context,not corporate-page acquisition. Raw3 retain known27 November initiated-QA annotation; no manual subtraction or private-identity join.

Temporary report filters (not saved-report/admin/account changes) now demonstrate narrower measurement availability:

| Exact report scope, same15 Nov–12 Dec | Sessions/engaged/events/rawgenerate_lead | Limits |
|---|---|---|
| Hostname exactly`www.duniaops.com`, no page condition |19/12/107/3;63.16%,1m19s |Direct9/3/3,googleorganic4/4/0,LinkedIn5/4/0,loopbackreferral1/1/0. Same hostname can contain product paths; excludes other hostnames, not all product/QA traffic. Loopbackreferrer is not itself a proven test. |
| Same hostname AND landing-page+query regex`^/services/software-project-rescue/?(\?.*)?$` |1/0/2/0;direct1,0s |Observed consented sessions **starting on** this service,not all visits to it or later navigation/conversion. Tiny sample, no rate/offer diagnosis. |
| Same hostname AND landing-page+query regex`^/blog/software-project-rescue-assessment-cost-uk/?(\?.*)?$` |1/1/7/0;LinkedIn1,7s |28-date calendar includes prepublication and7 December partial first-live day. Not a full daily post-live cohort. One referred landing does not verify owner posting/reach or a buyer. |

Separately exact article landing scope **8–13 December6/6 available prior-complete dates**:0sessions/engaged/events/rawlead,100%availabledata. Intended first7 remains **8–14 December PARTIAL6/7 GA4**, independently of GSC5/7through12 December; do not replace either intended range. Do not assign the common28 one-session observation to7 December by aggregate subtraction; its actual event date/identity not investigated.0observed post-live landings under consent is not proof no one viewed the article or arrived via internal navigation.

Available report dimensions include hostname,landing page+query,page path/screen class,and existing custom Landingpagegroup/Servicecategory/Formversion/Testsubmission. Availability is not reliable row-level QA isolation,customer identity linkage or a setting change. No exclusion/filter onTestsubmission applied, no rawlead subtraction intoCVR. Safe page-path measurement and live buyer-path inventory remain to finish; then decide HOLD or one supported bounded candidate.


### Page-path report boundary —14 December09:22–09:39 GMT

Existing temporary GA4 report filters support hostname exactlywww.duniaops.com AND **Page path/screen class** anchored regex.8–13 December,100%availabledata,AllUsers/Session source-medium/Daily/selectedgenerate_lead: article`^/blog/software-project-rescue-assessment-cost-uk/?$` and service`^/services/software-project-rescue/?$` each show0sessions/engaged/events/rawlead. Correct Pagepath filter chips were verified after applying, distinct from the preceding landing filters. An interrupted runtime and one uncommitted builder state were recovered; transitional views were discarded, not recorded as successful page measurements.

This establishes a reproducible privacy-safe report scope **without changing account settings**. Page-path filtering limits events to that URL; it does not follow later enquiries on another URL, prove an end-to-end conversion rate, or reliably identify/exclude QA. Consent/unknown measurement/very small samples remain limits. Landing and page-path observations are separate,not summed;0captured events is not proof nobody read the pages. No full first7 completion: intended8–14 December remains GSC5/7/GA4calendar6/7 until18 December/retry21 December. No newsourcefix/consentchange/productiontest proposed from these zeros.


### Live offer and buyer-path inventory —14 December09:39:36 GMT audit and same-session follow-up GETs

Fresh bounded GET-only audit of service,newcostarticle,originalRescueguide,proof andhandoverchecklist: **5/5 HTTP200/no redirect/exactselfcanonical/no meta/headernoindex/Googlebotallowed/present in53-URL corporate sitemap**. Audit capture09:39:36.410 GMT,7requests includingrobots/map; all5HTMLinspected,no pending/limit. Proofmultiple-title observation is the labelledinlineSVG title already diagnosed,not a duplicate document-head title; other observations empty.

Actual fetched service/article both show **£1,000 + VAT / estimated2–3 working days / fee credit**, existing Rescue-preselected CTA, checklist link and consistent scope. Service→newcostarticle and article→service/originalguide links verified in fetchedHTML; service→anonymisedproof and originalguide→service verified; those destinations were fetched200 in the same bounded set. Analytics GET bytes equal local10401-byte ec2b5da81a16 source. This confirms live offer/path inventory and public eligibility,not rendering,production delivery,Google reprocessing or customer conversion. No formsubmitted,screenreader/notification test reopened or whole-site/fullnpm claim.

Netlify read-only currentreadyproduction **6b1f364a3ec9d6a0495aaf8f**,source **1025445a431a9681034b5423cdf3d9febde8c68b**,published **14 December00:20:40.306 GMT**,title rockimals-today. Existing scheduled product build,not an agent deployment or new Rescue publication/revision; original7 December18:08:01.411/18:12:22.804 GMT clocks retained. No website source change in this run.

### Day1 decision and next evidence boundary

**HOLD source/content changes; one active priority remains relevant Rescue exposure/discovery and distribution of the existing offer.** Origin28 missing-date dependency closed. Exact-page service0Googleclicks/196impressions (UK82) and very small consented landing sample do not establish a title/offer/form defect or justify a new article. Newcostarticleunknownstoredindex and oldservice27Octoberstoredcrawl are processing observations,not diagnosed source-code causes. Public offer/buyer paths pass. Page/landing/hostname reporting can now be read separately without account changes; safe QA identity linkage and downstream cross-page conversion remainNOTVERIFIED.0qualifiedorganic fresh within the retained/private scope,not proof there has never been off-form commercial interest.

Codex **18 December09:00 Europe/London** existing replacement review: cache28 intended17November–14December,Excel14 intended2–15December,newRescuearticle/service7 intended8–14December; independently complete source boundaries,lag retry21December. Finish only missing clean-link distribution preparation and establish actual posting separately from drafts/referral sessions. Origin retry removed. No extra reminder/duplicate,newpost,outreach,indexing request,publication or deployment. Future Lumo28/Excel28/Rescue14–28 and14Januaryreview retain020 schedule. Final020/019/affected-source reconciliation,documentation checks and authorised Git delivery follow; source observations above are already saved.


**Final article query-table follow-through14 December:** exact article/Web/no country or query filter,8–12 December,Queries tab settled and shows **No data** (no rendered query rows), after the earlier loading-only attempt. This closes table-read execution,not missing future13/14 December or anonymised-query completeness. Article first7 remainsPARTIAL5/7GSC,6/7GA4calendar.


**14 December record/automation validation:** coherent seven-path source reconciliation complete;15 new local targets,seven intended/actual date counts,two documented filter regex checks,privacy patterns and17 known private-token checks/0matches PASS; task-pathdiffcheckPASS. Five-page live eligibility/path/analytics-byte audit is the fresh public scope,not a whole-site/runtime/manual certificate. Existing automation update verified ACTIVE with unchanged schedule/end/target and closed origin retry removed. Expected main→origin/main/credential-free origin fetched/verified,0/0 against1025445; authorised explicit-path atomic[skip netlify] commit/normal push follows. Delivery hash/status is reported from actual Git result,not invented in this source capture. No source/publication/private-data change.


## Rescue review — 18 December 2026

The scheduled review replaces 17 December. Codex executes under [020](020-rescue-acquisition-follow-up-proposal.md). The original programme and the 14 December origin retry are closed. This section records fresh source captures and the final disposition follows below.

### Source boundaries and first CACHE28 captures

GSC domain property `sc-domain:duniaops.com`, standard Web (text) daily report, 17 September–16 December, refreshed 3 hours before capture. Latest included complete date **16 December**. GA4 `DuniaOps - GA4`, default 28-day date control 20 November–17 December, 100% of available data. Independent complete prior calendar day **17 December**. These boundaries cover the intended ends of CACHE28, Excel14 and Rescue7. Calendar eligibility and a report actually read are recorded separately.

GSC CACHE28 intended 17 November–14 December. Three exact `https://www.duniaops.com` URL filters read at 09:03:10–09:03:14 GMT, Web (text), daily, all countries and devices, no query filter. Each fixed chart shows the full intended range and the Days footer shows 28 dates. Values below are impressions, clicks, CTR and average position.

| Exact path | Actual 28 dates |
|---|---|
| `/work/fragmented-application-estate-modernisation` | 0 / 0 / 0% / no meaningful rank |
| `/resources/software-project-handover-checklist` | 11 / 0 / 0% / 32.4 |
| `/services/custom-software-development` | 132 / 0 / 0% / 54.5 |

The fourth page navigation timed out before a result was verified. The fourth CACHE28 page and the remaining source groups are initially pending capture. The figures above describe the stated window after the 16 November cache revision and cannot isolate its effect from other changes.

### Private reconciliation, read-only

Fresh Netlify retained list at this review has **10 records**, unchanged from 14 December. Latest retained receipt remains 8 December. The private Google Sheet metadata and bounded Ledger/Overview ranges show six dated rows, five previously classified tests and the legacy unresolved row. Five exact restricted-source joins were confirmed. The owner-confirmed 7 December disposition still closes the legacy case as out of scope. Retained classifications remain eight known initiated tests, the closed case, and the 8 December non-buyer solicitation. No new service-fit submission in the retained scope and **0 verified qualified organic enquiries** in the checked sources. The separate owner-reported cost interest remains unverified for acquisition and qualification. First-cycle outcome remains open through 12 January. No private write occurred.


### Completed GSC cohort and stored-index reads

The fourth CACHE28 navigation recovered at **09:05:28 GMT**. Exact `/blog/bespoke-software-development-cost-uk` chart and Days footer cover 17 November–14 December, 28/28, with 0 impressions, 0 clicks and no meaningful rank. Together with the first three rows, **CACHE28 GSC is complete**.

**09:05:34–09:05:41 GMT**, same domain property and exact canonical www URL, Web (text), daily, all countries/devices, no query filter, refreshed 3 hours ago. Each chart and Days footer matches its intended window.

| Cohort and exact path | Intended and actual | Impressions | Clicks | CTR | Average position |
|---|---|---:|---:|---:|---:|
| Excel14 `/blog/outgrowing-excel-when-to-build-a-custom-business-app-and-when-not-to` | 2–15 December, 14/14 | 2 | 0 | 0% | 71 |
| Rescue article7 `/blog/software-project-rescue-assessment-cost-uk` | 8–14 December, 7/7 | 0 | 0 | 0% | — |
| Rescue service revision7 `/services/software-project-rescue` | 8–14 December, 7/7 | 35 | 0 | 0% | 55 |

Service query views at **09:11:18–09:11:19 GMT** show 10 rendered global rows and nine UK rows, all with zero clicks. UK country chip verified on the same seven dates, **27 impressions, 0 clicks, 0% CTR, average position 57.8**. In each view the visible search terms `software project rescue`, `software project rescue uk` and `erp rescue services` each have six impressions. UK is a country filter and appears independently of the term containing `uk`. Query rows and headline totals have different visibility and aggregation. These small samples give no demand-volume estimate or causal comparison to the earlier 28-day baseline.

**09:11:01–09:11:04 GMT**, stored URL Inspection read-only. The Rescue cost article moved from 14 December `URL unknown` to **Discovered – currently not indexed**. Detected sitemap and referrer both point to the corporate `sitemap.xml`. Last crawl, crawl agent and canonical fields are N/A. This gives observed discovery and an unverified indexing cause. The service is **indexed** and Google records a successful, allowed smartphone crawl on **14 December at 19:24:29**, after the 7 December offer revision. Declared and selected canonical are the inspected URL, HTTPS is present, and one Breadcrumbs item is valid. Stored sitemap still shows a temporary processing error and the blog referrer. The recrawl date updates the prior 27 October record. Exact crawled offer text and search-snippet change were outside this read. No live Google test or indexing/validation request occurred. Current W08 and bespoke-cost stored states retain their last dated observations.


### Completed GA4 observations and reporting scope

Captured **09:12:40–09:14:09 GMT**. Independent prior-complete calendar day **17 December**. Traffic acquisition uses All Users, Session source/medium, Daily, 100% of available data and selected `generate_lead` key-event column. The displayed session key-event rate is still the all-events selection. The date chip, event selection and scope were checked on the loaded reports; an initial date-label locator expected an abbreviated month and was corrected against the displayed 2–15 December range. These are completed calendar observations within available report data.

| Fixed property context, no page or hostname filter | Coverage | Sessions / engaged / events / raw `generate_lead` | Session source/medium, sessions / engaged / raw lead |
|---|---:|---:|---|
| CACHE28 17 November–14 December | 28/28 | 52 / 30 / 222 / 3 | direct 41/22/3, Google organic 3/3/0, LinkedIn referral 7/4/0, ChatGPT ai-assistant 1/1/0 |
| Excel14 2–15 December | 14/14 | 9 / 7 / 57 / 0 | direct 3/2/0, Google organic 1/1/0, LinkedIn referral 2/2/0, ChatGPT ai-assistant 3/2/0 |
| Rescue7 8–14 December | 7/7 | 5 / 4 / 33 / 0 | direct 2/1/0, Google organic 1/1/0, LinkedIn referral 1/1/0, ChatGPT ai-assistant 1/1/0 |

Property context includes product traffic. The three CACHE28 raw events retain the known 27 November QA annotation and are left intact. Safe exact event-to-private-case linkage and conversion-rate denominator remain unverified.

Temporary filtered reads used hostname exactly `www.duniaops.com`, all countries, and one of two verified report scopes per exact path. Landing page and query string used `^<path>/?(\?.*)?$`; Page path and screen class used `^<path>/?$`. The same source breakdown, daily granularity and event selection were visible. Excel article 2–15 December, Rescue article 8–14 December, and Rescue service 8–14 December each show **0 sessions, 0 engaged, 0 events and 0 raw generate_lead in each scope**. The property rows above are contextual and cannot be assigned to those pages. Consent, low volume and event scope limit inference from the zeros. Landing and page-path scopes describe different report views and are never added together. The earlier one LinkedIn-referred article landing belongs to the wider 15 November–12 December capture with the partial publication day. The full daily first7 now closes both sources, retaining its original 8–14 December window and the 14 December partial as history.

### Actual LinkedIn distribution

Authenticated read-only company Published view shows a **DuniaOps company post published 10 December 2026**. The matching card points to the Rescue cost article with `utm_source=linkedin&utm_medium=organic_social&utm_campaign=rescue_assessment`. The post is visible to anyone on or off LinkedIn according to its published card. The Published view displayed **12 organic impressions** on 18 December. The verified [company post permalink](https://www.linkedin.com/feed/update/urn:li:share:7536822612618842112/) loads the matching author, message and article. This is direct publishing evidence and supersedes the earlier company posting uncertainty. Link clicks and buyer qualification remain unverified. The tagged target is left in the historical published evidence. The clean URL is used in the new personal variant.

Authenticated personal Posts view showed 20 rendered feed items, with the newest shown entry about Lumo at 3 weeks and no matching Rescue entry. Personal posting remains **NOT VERIFIED** within that observed list. Public searches did not produce a matching result and the public Posts/activity URLs were inaccessible to web search. The signed-in company Published view supplied the positive evidence. It establishes company distribution independently of drafts, and the GA4 cohort scope establishes its own recorded landing counts. No post, comment, contact, boost or profile change occurred in this review.

### Live checks and disposition

At **09:17:44 GMT**, the bounded GET audit fetched both Rescue assets with HTTP 200, exact self canonicals, robots access for the audit agent, indexable directives and membership in the 53-URL sitemap. Four requests covered the two pages, robots.txt and sitemap. The 14 December five-page offer and reciprocal-link check remains dated evidence. The new Google article status records discovery. A crawl and indexing cause remain unverified. The service's recorded recrawl occurred after the offer revision.

**HOLD source changes.** The service's first seven full days show 35 global and 27 UK impressions with zero clicks. The company's verified post recorded 12 organic impressions at the time of review. Both observations point to a small measured audience, and exact GA4 page and landing scopes show zero recorded sessions in the first7 window. The available evidence supports work on relevant visibility and distribution. It cannot establish offer friction, pricing impact, form failure or a need for additional content. Scope and privacy limits for attribution remain explicit. Company posting is DONE. The personal feed review is DONE, with personal publishing NOT VERIFIED and clean-link copy ready in the [offer review](project-rescue-assessment-offer-review-2026-12-07.md).

The three fixed cohort reads are DONE in both sources. The 21 December retries for CACHE28, Excel14 and Rescue7 are retired. The regular **21 December 09:00 London** session checks Lumo28 for 23 November–20 December independently by source, with 24 December for an incomplete source. Rescue14 remains 8–21 December for the 24 December read. Excel28 and Rescue28 retain their approved dates in [020](020-rescue-acquisition-follow-up-proposal.md). The current first-cycle target is assessed after 12 January. The review documents what the measured sources support and leaves external action with the authorised owner.

## Rescue evidence session — 21 December 2026

### Lumo first 28 full days

Intended in both sources **23 November–20 December**, 28 dates. The 22 November first-live and same-day compact/banner revisions retain their dates. Exact public path `/blog/building-a-privacy-first-ios-app-lessons-from-lumo`.

- **GSC, 09:00–09:02 GMT, PARTIAL 27/28.** The domain property's standard Web (text) report with Daily grain had a latest complete chart date of 19 December and freshness of 3.5 hours. The Exact URL filter used the canonical HTTPS www address, with all countries/devices and no query filter. The actual chart covered **23 November–19 December**, with 27 entries in Days, **5 impressions / 0 clicks / 0% CTR / average position 8.8**. The intended 20 December is outside the observed complete boundary. Retry the original full range on 24 December.
- **GA4, 09:01–09:03 GMT, DONE 28/28.** The independent prior complete day was 20 December in the property's 23 November–20 December control. All Users, Daily, 100% of available data, session source/medium with default channel group, selected `generate_lead` column. Unfiltered property context **25 sessions / 12 engaged / 120 events / 3 raw generate_lead**. In sessions/engaged/raw events, direct 15/6/3, LinkedIn referral 6/3/0, ChatGPT AI assistant 3/2/0, Google organic 1/1/0. The three raw direct events retain the dated 27 November QA context.
- **GA4 Lumo scopes, DONE 28/28.** Temporary exact hostname `www.duniaops.com` and separate landing-page-and-query `^/blog/building-a-privacy-first-ios-app-lessons-from-lumo/?(\?.*)?$` or page-path-and-screen-class `^/blog/building-a-privacy-first-ios-app-lessons-from-lumo/?$` filters. Each report has **1 LinkedIn referral session / 1 engaged / 2 events / 0 raw generate_lead**. The two views can overlap and are never added. Consent and attribution limits remain. A single observed session does not identify a particular post, buyer or qualified enquiry.

### Rescue article stored Google state and live checks

At **09:03 GMT**, the canonical cost-article URL Inspection and one reload both returned **URL is unknown to Google**, with no referring sitemap or page detected and crawl/canonical fields N/A. The dated 18 December inspection instead showed **Discovered – currently not indexed** with a corporate sitemap reference. Both reads show an unindexed article; the discovery statuses disagree across dates. Cause **NOT VERIFIED**. The 14 December service crawl, read on 18 December, remains the latest service inspection evidence.

At **09:04:27 GMT**, a bounded GET audit of the two Rescue pages, robots.txt and sitemap (four requests) passed. Both pages returned HTTP 200 without redirects, exact self canonicals, an HTML link to each other and no noindex directive. The audit agent could fetch both pages and both URLs appear in the 53-URL XML sitemap. This verifies the current public response, with Google's stored processing still uncertain. No live Google test or request was made.

### Private reconciliation, read-only

Fresh 09:04–09:05 GMT Netlify form metadata/submission list and bounded private ledger ranges show **10 retained records**, latest 8 December and unchanged since 18 December. Five exact restricted-source joins confirmed. The classification remains eight known initiated tests, the owner-declined out-of-scope case and the 8 December non-buyer solicitation. The stale private label leaves the earlier owner-confirmed disposition intact. There is no new supported-service submission and **0 verified qualified organic enquiries** in the checked scope. The separate owner-reported cost interest still has unknown acquisition and qualification. The first-cycle business outcome remains open.

### Sitemap processing and current disposition

The submitted-sitemaps list at **09:05 GMT** shows the corporate sitemap last read **18 December 2026**, **Success**, 53 discovered pages and zero discovered videos. That report describes the file as a whole. The individual Rescue-article inspection still has no referring sitemap and no recorded crawl. Consistent discovery and indexing in Google remain the main unresolved dependency for the article. **HOLD source changes.** The live evidence gives no diagnosed site-side remedy. On **24 December at 09:00 Europe/London**, Codex will retry GSC Lumo28 in the original 23 November–20 December range, read Rescue14 from both sources against their independent boundaries, and check the stored article state. GA4 Lumo28 is complete.

### 21 December — user-requested follow-up

- **Lumo reporting boundary, 10:19 GMT.** Search Console property `sc-domain:duniaops.com`, standard Web (text), Daily, three-month chart ends **19 December** and shows a last update of 3.5 hours. The morning's exact-page read retains its actual **23 November–19 December, 27/28** scope. The intended 20 December remains outside the complete boundary. Keep the 24 December retry for GSC only.
- **Rescue cost article, stored URL Inspection at 10:19 GMT.** Exact canonical HTTPS www URL again returns **URL unknown to Google**, no referring sitemap/page and no recorded crawl. The 18 December discovered result remains a dated observation.
- **Rescue cost article, Google live URL test 10:19:44 GMT.** Exact same URL returned **URL is available to Google**, **Page can be indexed**. Google Inspection Tool smartphone fetched it successfully, crawling and indexing were allowed, the declared canonical was the tested URL and one Breadcrumbs item was valid. The stored index does not yet show the page and the reason for the differing discovery results is unverified. [Google URL Inspection documentation](https://support.google.com/webmasters/answer/9012289?hl=en#live_test)

The technical check is complete. A single **Request indexing** action for the [canonical cost article](https://www.duniaops.com/blog/software-project-rescue-assessment-cost-uk) is ready for specific owner approval under [020](020-rescue-acquisition-follow-up-proposal.md). Index inclusion still depends on Google's processing. Codex checks stored status along with the original Lumo28 and Rescue14 windows on 24 December.

### 21 December — owner-approved Rescue indexing request

Ibrahim explicitly approved a single indexing request for the [canonical Rescue cost article](https://www.duniaops.com/blog/software-project-rescue-assessment-cost-uk). The `sc-domain:duniaops.com` URL Inspection at 11:05 GMT still showed URL unknown with no recorded crawl. Codex submitted **Request indexing** at **11:05:50 GMT**. At **11:06:45 GMT** Search Console confirmed **Indexing requested** and said the URL had entered the priority crawl queue. Submission **DONE**. Actual index inclusion remains **NOT VERIFIED**. Codex checks stored status on 24 December in the existing review.

## Launch-readiness article — 23 December 2026

### Research, approval and publication

The 22 December topic assessment was reused after verifying the buyer question, existing content and unchanged evidence. **NEW**, explicitly commissioned and reviewed by Ibrahim. UK founders and operations owners deciding whether a stalled product can enter a limited pilot are the audience. The original worked venue example follows a booking from customer selection through shared availability and a durable staff record. Existing takeover and assessment-cost articles retain their broader intents. Public research sampled UK-facing Rescue services and primary GOV.UK live-phase guidance. Available dated first-party samples support relevant Rescue visibility. Topic-specific search volume and commercial impact are unverified.

Ibrahim approved the illustrated draft for publication, commit and push on 23 December. Source `content/blog/your-software-is-90-percent-done-is-it-ready-to-launch.md`, category `project-rescue`, source commit `c7d2cde57259bdc83aea6ca1d80056bdabbea8b7`. First live **23 December 10:20:41.938 GMT**, ready production deploy `6b2ba0691af55e6f271bcfdd`, matching source and main branch. [Live article](https://www.duniaops.com/blog/your-software-is-90-percent-done-is-it-ready-to-launch)

The cover is original ImageGen concept artwork, saved as a 1200×630 JPEG, 163227 bytes. The 480×466 SVG flow is an original illustrative booking diagram. Their paths are `assets/blog/your-software-is-90-percent-done-is-it-ready-to-launch-1200x630.jpg` and `assets/blog/rescue-booking-confirmation-flow.svg`. Five existing article pages received generated related-card changes. Existing original and material revision cohorts keep their own intended windows.

### Validation

- Node **24.24.0**, full `npm test` **PASS**, 512 public files, routes, JSON-LD, navigation and internal links validated. Blog generator syntax, sitemap/feed/SVG XML and `git diff --check` passed.
- Playwright release candidate passed at a 390 px iPhone 13 emulation and 1440 px desktop viewport. Cover 342 px and diagram 350 px on mobile, diagram 480 px on desktop. Both loaded with alternative text and intrinsic dimensions. Skip-link, table of contents and assessment link passed.
- **10:21:39 GMT live GET checks PASS.** Clean article URL, cover and flow HTTP 200. Exact self canonical and indexable directives verified. Article bytes match the tested `dist` HTML and both asset hashes match `dist`. Blog, homepage, RSS and 54-URL sitemap include the article. The legacy .html route reaches the clean canonical.
- Live browser journey passed from blog list to article and to the service assessment section. The 390 px viewport had no horizontal overflow and both images loaded. This capture covers publication and page operation. Search indexing, acquisition and qualified outcomes are **NOT VERIFIED** for the new asset.

### New full-daily observation windows

| Cohort | Intended daily dates | Read and regular-slot retry | Executor |
|---|---|---|---|
| Launch7 | 24–30 December 2026 | 31 December, retry 4 January 2027 | Codex |
| Launch14 | 24 December 2026–6 January 2027 | 8 January replacement session, retry 11 January | Codex |
| Launch28 | 24 December 2026–20 January 2027 | 21 January, retry 25 January | Codex |

Capture exact canonical-page GSC Web, daily, all-country and UK views with independent complete reporting boundaries. Read GA4 complete prior day separately using exact www-hostname landing and page-path scopes with session source/medium. Track supported-service enquiries via the authorised read-only reconciliation. The service CTA uses the existing assessment destination. Safe page-to-lead linkage remains an evidence dependency. Publication day is partial and excluded from these intended full-daily ranges.

## Rescue review — 24 December 2026

### Source-complete Search Console observations

Captured **09:01–09:04 GMT** in domain property `sc-domain:duniaops.com`. The standard Web (text), Daily, three-month chart ends **22 December**, with **3 hours** report freshness. The fixed historical windows below end within that complete source boundary. Exact HTTPS www canonical URL filters, all devices, all countries and no query filter apply unless the UK view is specified.

| Exact canonical path | Intended and actual dates | Coverage | Impressions / clicks / CTR / position |
|---|---|---|---|
| `/blog/building-a-privacy-first-ios-app-lessons-from-lumo` | 23 November–20 December | **DONE 28/28** | 6 / 0 / 0% / 7.8 |
| `/services/software-project-rescue` | 8–21 December | **DONE 14/14** | 123 / 0 / 0% / 47.9 |
| `/blog/software-project-rescue-assessment-cost-uk` | 8–21 December | **DONE 14/14** | 0 / 0 / 0% / no meaningful rank |
| `/services/software-project-rescue`, country United Kingdom | 8–21 December | Same fixed 14 dates, UK filter verified | 98 / 0 / 0% / 51.4 |

Lumo's Days table includes **20 December, one impression and zero clicks**, and its footer contains 28 dates. That closes the prior 27/28 observation and its missing-day retry. GA4 Lumo28 was already complete on 21 December.

Service queries show the first ten of **17 global** and **14 UK** rows. Visible global impressions include `erp rescue services` 38, `software project rescue` 23, `software project rescue uk` 12, `website project rescue consultant` 10 and `software project takeover` 6. UK values for those terms are 38, 16, 12, 10 and 5 respectively. All rendered rows have zero clicks. These samples and the changed average positions do not establish demand volume, snippet causation or qualified acquisition.

### Rescue cost article indexed

The fresh **09:02–09:03 GMT** stored URL Inspection shows **URL is on Google / Page is indexed**. Googlebot smartphone last crawled the canonical article **21 December 2026 at 11:07:11**. Crawling and indexing are allowed and the fetch succeeded. The detected sitemap and referring page both identify the corporate sitemap. The declared canonical is the inspected article and the Google-selected canonical is the inspected URL. HTTPS is present and one Breadcrumbs item is valid.

This closes the pending index observation after the owner-approved request accepted at 11:06:45 GMT on 21 December. The 18/21 December discovery readings remain dated history. This inspection records Google's stored result. No new live test, indexing or validation request occurred.

### Fresh private and public checks

At **09:00–09:01 GMT**, a fresh site-scoped Netlify retained-submission list has **10 records**, latest received 8 December. The initial form-list transport failed and the site-scoped submission read succeeded. Private Sheet metadata and bounded Lead Ledger/Overview reads show the same retained classifications. Five exact restricted-source joins confirmed. Eight known initiated tests, the owner-declined out-of-scope case and the 8 December non-buyer solicitation remain the retained set. Zero new supported-service submissions and **0 verified qualified organic enquiries** in the checked scope. Separate owner-reported commercial interest retains its attribution and qualification limits.

At **09:01:08 GMT**, the GET-only audit of the cost article, Rescue service and new launch-readiness article returned HTTP 200, exact canonicals and indexable directives. All three URLs are present in the 54-URL XML sitemap. Five requests included robots.txt and sitemap. The 23 December release/browser tests retain their capture date.

### Independent GA4 Rescue14 capture

Captured **09:05–09:14 GMT**, property `DuniaOps - GA4` / 387604047. Independent prior-complete day **23 December**; intended and actual **8–21 December, DONE 14/14**. Custom date chip verified as 8–21 December 2026, All Users, Daily, 100% of available report data, default channel group with secondary Session source/medium. Selected raw key event `generate_lead`; the separate session key-event-rate column remains all events and is not a qualified conversion rate.

| Temporary report scope | Sessions | Engaged sessions | Events | Raw generate_lead |
|---|---|---|---|---|
| Unfiltered property context | 7 | 5 | 46 | 0 |
| Exact www hostname + cost article landing | 0 | 0 | 0 | 0 |
| Exact www hostname + cost article page path | 0 | 0 | 0 | 0 |
| Exact www hostname + Rescue service landing | 0 | 0 | 0 | 0 |
| Exact www hostname + Rescue service page path | 0 | 0 | 0 | 0 |

Property source/medium context: ChatGPT AI assistant 3 sessions / 2 engaged / 18 events; direct 2 / 1 / 10; Google organic 1 / 1 / 7; LinkedIn referral 1 / 1 / 11. All have zero raw leads. These property/product totals cannot be allocated to the corporate pages.

Each scoped view uses hostname exactly `www.duniaops.com`. Landing page + query string regexes are `^/blog/software-project-rescue-assessment-cost-uk/?(\?.*)?$` and `^/services/software-project-rescue/?(\?.*)?$`. Page path and screen class regexes are `^/blog/software-project-rescue-assessment-cost-uk/?$` and `^/services/software-project-rescue/?$`. Applied scope chips, custom dates and loaded no-data totals were verified separately. A report-navigation attempt redirected to Home and was recovered through the existing report and UI filters; an interrupted final filter interaction was resumed and verified at 09:13:59 GMT. No account setting changed.

These are captured consented-report observations, not proof nobody visited. Event/report scope, consent and missing safe row-level QA/downstream linkage remain limitations. Lumo28 GA4 was already complete on 21 December and was not reread. Neither zero events nor property key events independently establish qualified leads.

### Review decision and next read

Lumo28 and Rescue14 source coverage are **DONE**, as is the cost article's stored indexing follow-through. Remove their missing-date retries, including the conditional 28 December Rescue14 retry. The regular **28 December** evidence slot remains active. One investigation continues: relevant exposure and visits to the existing Rescue offer. **HOLD source/content changes**: indexed eligibility and zero captured page visits do not diagnose an offer, title or form defect. The article has no search impressions in this historical window, which precedes its recorded 21 December 11:07 crawl until the final day; it is not a settled post-index outcome. Company distribution evidence remains the dated 18 December read; new personal posting, buyer attribution and earned authority are **NOT VERIFIED**. No post was sent or reclassified from prepared copy.

Next fixed reads: Launch7 24–30 December on **31 December**, retry 4 January; Excel28 2–29 December on **4 January**, retry 8 January; Rescue28 8 December–4 January and Launch14 24 December–6 January on **8 January**, retry 11 January. Codex executes; Ibrahim remains programme owner. First30 business review **14 January** for 14 December–12 January remains open. No quota article or deployment was initiated.

## 28 December 2026 — Week3 evidence/preparation

The scheduler supplied09:05:29 GMT; execution clock first read10:21:40 GMT. Fresh account capture continued later the same day, with final GA4 scoped results timestamped17:58:47 and17:59:10 GMT. This is not a claim that the09:05 trigger was a completed account read. Source capture spans those bounds; individual GSC actions have no separate saved wall-clock timestamp.

### New bounded post-index diagnostic, not a replacement cohort

GSC domain property `sc-domain:duniaops.com`, Web(text), Daily. Initial three-month chart27 September–26 December establishes source-complete **26 December**, report freshness3h; subsequent exact-page views3–3.5h. Intended=actual **22–26 December, five full dates**, all devices/countries unless UK stated, no query filter. This is a new exploratory range after the cost article's recorded21 December crawl, separate from closed Rescue7/14 and future Rescue28.

| Exact www canonical path | Dates | Impressions / clicks / CTR / position | Coverage |
|---|---|---|---|
| `/services/software-project-rescue` |22–26 December |60 /0 /0% /45.7 |5/5 |
| Same service, country United Kingdom |22–26 December |46 /0 /0% /51.4 |5/5 |
| `/blog/software-project-rescue-assessment-cost-uk` |22–26 December |8 /0 /0% /47 |5/5 |

Service daily impressions22→26 December:13,11,10,12,14. UK12,7,8,9,10. Article0,1,2,2,3. Each Days footer5/5. The article is now receiving search impressions after its dated indexing confirmation; eight impressions/zero clicks do not diagnose CTR, ranking or qualified impact. No new stored URL Inspection, Google live test or indexing request. A Queries-tab click timed out without changing the selected Days report; query distribution was not captured. One article navigation timed out initially and subsequently loaded its actual five-date result; no partial loading view was counted as evidence.

### Independent GA4 bounded diagnostic

Property387604047 `DuniaOps - GA4`, All Users, Daily,100% available report data, exact custom **22–26 December** verified. Calendar prior-complete day is27 December independently of GSC26 December; this capture verifies only the selected five dates, not a fresh complete27 December daily dataset. Unfiltered property context3sessions/2engaged/31events/0all-key-events: Direct1session/1engaged/5events; Organic Search1/0/4; Organic Social1/1/22. These are property/product totals, not corporate-page or buyer evidence.

Temporary exact hostname `www.duniaops.com` AND Page path and screen class regex `^/blog/software-project-rescue-assessment-cost-uk/?$`, then separately `^/services/software-project-rescue/?$`: both loaded reports show0sessions/0engaged/0events/0all-key-events. Final scoped results verified after loading completed; initial stale property totals and loading zeros were excluded. No account setting changed. Landing/session-source detail was not captured in this bounded read. Consent and event/report scope limit interpretation; no downstream attribution, qualified conversion rate or safe QA exclusion is established.

### Private reconciliation and bounded public audit

Fresh read-only Netlify retained-submission read and bounded private Sheet Lead Ledger A4:K50 / Overview A1:E15 succeeded on28 December. Ten retained submissions; latest8 December11:47:04.188Z, unchanged in count and latest date from24 December. The retained set continues to be eight known initiated tests, the owner-declined closed out-of-scope case and the8 December non-buyer solicitation. Zero new supported-service submissions and zero verified qualified organic in the checked scope. The Sheet's stale unresolved/insufficient_evidence label does not reopen the owner-closed case. Separate owner-reported cost interest retains unverified source/qualification. No private write, identifier or message copied to Git.

At17:59:49 GMT public GET audit: service, cost article and launch article HTTP200/exact self-canonical/no meta noindex/in54-URL sitemap. Four GETs including sitemap; no robots fetch, production form, browser/manual/full-suite certification or deployment. The `.playwright-cli/` untracked directory appeared concurrently and is outside this task.

### Decision and Week3 plan

**HOLD** source/content candidate. The first eight post-index article impressions establish initial exposure, not demand volume or CTR/offer/form failure. No captured exact-path sessions support a downstream conversion conclusion. One active investigation remains relevant exposure and visits to the existing Rescue offer. No new distribution account read was made;18 December company-post metrics remain historical, personal posting and buyer attribution NOT VERIFIED. Prepared clean-link copy remains available; no duplicate copy or message sent.

Monday28 December evidence/preparation DONE. Tuesday29 December Excel28 intended range ends; Wednesday30 December Launch7 ends, neither is complete early. Thursday31 December Codex reads original Launch7 **24–30 December**, retry4 January if delayed, and reviews the current bottleneck. Friday1 January no extra session. Excel28 **2–29 December** reads4 January/retry8 January; Rescue28 **8 December–4 January** and Launch14 **24 December–6 January** read8 January/retry11 January. Ibrahim remains programme owner; Codex executes routine checks. No new approvals needed for these reads. First30-day review14 January retains14 December–12 January and independent lag limits. Original programme and closed cohorts stay closed.

## 31 December 2026 — Week3 review / Launch7 first read

Capture09:00–09:02 GMT, Europe/London,31 December. Intended original first-seven full dates **24–30 December**, excluding partial first-live23 December10:20:41.938 GMT. Exact canonical `https://www.duniaops.com/blog/your-software-is-90-percent-done-is-it-ready-to-launch`, source `content/blog/your-software-is-90-percent-done-is-it-ready-to-launch.md`. Publication and media release remain unchanged.

### Search Console — PARTIAL6/7

Fresh domain property `sc-domain:duniaops.com`, standard Web(text), Daily. Initial three-month chart30 September–**29 December** establishes source-complete29 December, report freshness3h. Requested exact-page range24–30 December renders seven rows, but30 December is outside the complete boundary and its zero is a placeholder, not completed coverage. Verified actual **24–29 December,6/7**:0impressions/0clicks/0%/no meaningful rank. Separate country United Kingdom view with the same exact page/intended range also0/0/no meaningful rank for those six covered dates. All devices, no query filter. Actual30 December remains NOT VERIFIED. Keep intended24–30 December unchanged; Codex retries GSC on4 January in the existing session, not a shortened cohort.

### Independent GA4 — DONE7/7

Property387604047 `DuniaOps - GA4`, initial default range3–**30 December** independently confirms prior-complete30 December. Exact custom24–30 December, All Users, Daily,100% available report data, primary session channel group plus Session source/medium, selected raw key event `generate_lead`. Property context2direct sessions/2engaged/11events/0rawleads; not corporate-page success.

Temporary hostname exactly `www.duniaops.com` plus separate Landing page + query string regex `^/blog/your-software-is-90-percent-done-is-it-ready-to-launch/?(\?.*)?$` and Page path and screen class regex `^/blog/your-software-is-90-percent-done-is-it-ready-to-launch/?$`. Each loaded report shows0sessions/0engaged/0events/0rawgenerate_lead. Final landing result09:01:51 GMT, page-path09:02:16 GMT. Applied chips, exact range and100% report coverage verified after loading completed; stale totals/loading zeros excluded. No account setting changed. GA4 first7 coverage DONE; no buyer, downstream conversion or QA-exclusion inference. Consent and event/report scope remain limitations. Do not reread this closed GA4 range on4 January merely to close delayed GSC.

### Read-only reconciliation, eligibility and review disposition

Fresh31 December retained Netlify submissions and bounded private Lead Ledger A4:K50 / Overview A1:E15 reads succeeded after the source captures above, before09:34 GMT. Ten retained records, latest8 December11:47:04.188Z, unchanged in count/latest date from28 December. No new supported-service submission,0verifiedqualifiedorganic in the checked scope. Eight known initiated tests, owner-closed out-of-scope case and non-buyer solicitation retain their classifications; stale Sheet unresolved label does not reopen the declined case. Separate owner-reported cost interest retains unverified acquisition/qualification. No private write or contact.

At **09:34:05 GMT**, bounded two-GET public audit: launch article200/exact canonical/no meta noindex/in54-URL XML sitemap. This is not a fresh full npm/mobile/manual/form test or stored-index inspection. No source defect is diagnosed. Original publication tests retain23 December as their date. Source capture group09:00–09:02 is distinct from this later audit, rather than assigning the scheduler timestamp to every check.

**HOLD source/content changes.** Launch7 GSC remains PARTIAL6/7; GA4 coverage DONE7/7, no captured exact-page visits. No ranking, qualified-lead or article-success inference from the small/zero sample. One investigation continues: relevant exposure and buyer visits for the existing Rescue offer. No new social/account distribution read;18 December company-post evidence stays dated, new personal posting and buyer attribution NOT VERIFIED. Existing prepared copy is not newly published evidence.

Next Codex session **4 January**: retry unchanged Launch7 GSC24–30 December only and read original Excel28 **2–29 December** independently in GSC/GA4, retry8 January if delayed. Rescue28 **8 December–4 January** and Launch14 **24 December–6 January** read8 January/retry11 January. Launch28 **24 December–20 January** reads21 January/retry25 January. First30 review14 January keeps14 December–12 January. Closed Lumo/Rescue7/14/index follow-through were not replayed. No new article, candidate, deployment, form or Google request.
