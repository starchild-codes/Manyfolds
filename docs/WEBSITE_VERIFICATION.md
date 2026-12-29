# Manyfolds website and workflow verification

Review date: 29 December 2026. Target: https://www.manyfolds.in.

## 29 December pitch release

The public walkthrough now has a focused presentation view at `/demo?present=1`, profile/direction context, clearer step progress and responsive card/roadmap layouts. The original branching brand animation and visual identity are preserved. Presentation navigation supports Left/Right and Escape, with Left/Right shortcuts excluded from editable controls. A reviewed fictional plan can be downloaded as escaped, printable HTML, including the current checklist. Profile/subject/direction changes revoke approval and reset the previous plan's task progress. All preset subjects are visible and editable.

The full **30/30 regression groups passed** on 29 December. Stateful demo tests cover approval, changes to inputs, task resets/limits and safe downloads. Server rendering covered all twelve profile/step combinations. This is not a browser screenshot, mobile layout or keyboard-interaction sign-off: both the browser host and native computer-use connection were unavailable.

Current official NLSIU BA rules and dates were re-reviewed after the source removed past information-session notices. The university's current domestic BA LLB eligibility section and CLAT relationship were separately reviewed with a pinned section fingerprint. Past CLAT application deadlines remain withheld; a required examination relationship does not mean that applications are open. Ten NSP identity/application-window listings were reviewed through **31 December 2026**; the closed SC scheme was excluded and a currently open Ishan Uday listing included. These are limited, expiring field claims, not benefits or personal eligibility findings. At this check the catalogue contains 98 active claims, ten current scholarship listings and 21 pending candidates.

The live provider smoke reached the unchanged configured models using fictional sparse evidence. The primary response failed factual validation and was rejected; the fallback returned schema-valid and factual-valid output. This verifies an available provider path for that fixture, not universal generation quality or a signed-in browser journey.

A clean dependency installation repaired missing icon-package files. Compatible updates to Vite 8.1.7, es-toolkit 1.54.0 and fast-uri 3.1.9 address current published advisories; `npm audit` then reported zero known vulnerabilities. The full sweep predates those dependency updates; build/lint, core tests and targeted authentication/AI/production checks after the updates are recorded separately in `output/qa/dependency-refresh-checks.json`. The earlier full result is retained in `output/qa/release-sweep-before-dependency-refresh.json`. Node is constrained to the tested 24.x major, and unrelated local quiz projects are excluded from Vercel uploads.

SMTP and a sender remain unconfigured in the current Supabase/local checks; inbox delivery is unverified. Email setup does not participate in the public presentation. The original-spec audit retains remaining product details. See [PITCH_WALKTHROUGH.md](PITCH_WALKTHROUGH.md) for a concise presentation path.

Publication is confirmed: source commit `cb1ea871ee2a0682616f086c052f0a81cfc4cd8f` is READY in the existing Manyfolds Vercel project as `dpl_EEVSWfqrbPshNuU3GG9dKxzWRFq5`. Apex and www serve `/assets/index-BsdrnJTO.js`. Eleven public/auth routes, the presentation JS/CSS content and MIME types, 200/ready health and five anonymous private-API denials passed live checks. The [matching GitHub app checks](https://github.com/starchild-codes/Manyfolds/actions/runs/52502475955) passed. The browser retry still returned no available browser/native surfaces; visual, responsive and signed-in browser sign-off remains incomplete. Live HTTP evidence is retained in `output/qa/pitch-live-verification.json`.

Sources: [NLSIU BA](https://www.nls.ac.in/programme/b-a-hons/), [NLSIU BA LLB](https://www.nls.ac.in/programme/ba-llb-hons/), [NSP](https://scholarships.gov.in/All-Scholarships), [Vite advisory](https://github.com/advisories/GHSA-p4f5-76q4-ffq7), [es-toolkit advisory](https://github.com/advisories/GHSA-mc5p-3gj7-h877), [fast-uri advisory](https://github.com/advisories/GHSA-w74x-v6f9-j3xg).

The dated sections below retain historical evidence and counts.

## 19 November release check

The expanded runner has **30/30 groups passing after a targeted rerun**. Its initial full sweep passed 29/30: a saved-pathway request failed during database preflight because the connection terminated before a write. Acquisition now discards broken connections and permits at most three preflight attempts with short backoff. Fault-injection checks and the saved-pathway rerun passed; uncertain application transactions are not replayed. The original failure is retained in `previousAttempts` in the QA report.

New work includes all five existing-student CSV import types, scoped result reports, guarded rollback and read-only preview recovery. Header/mapping, malformed-row, duplicate, role/caseload, version, atomicity, replay and rollback/history checks passed using synthetic schools. Server rendering passed for owner, lead counsellor, counsellor and data-entry choices. See [RECORD_IMPORTS.md](RECORD_IMPORTS.md).

Official-source publication now includes reviewed NLSIU domestic BA 2027-28 eligibility, NLSAT-BA linkage and application/examination dates. A pinned domestic-section fingerprint detects added requirements as well as changed/deleted ones. Ten current NSP cards were reviewed for identity and application windows only. Source changes, expiry, renewal-only cards and conflicting/archived records remain publication gates. The previous coverage failure is resolved without lowering thresholds: two checked eligibility programmes and two current verified relationship claims. Current totals are 96 active claims, ten current scholarship listings, 21 pending candidates and 15 checked monitors.

Personal eligibility now remains insufficient until student-specific marks/category/documents have actually been checked; an admission-cycle label does not establish it. The model order, model budgets and review/publication protections are unchanged.

Build and lint passed. Browser inspection remains blocked: the current computer-use host reports unavailable. SMTP/sender settings are still absent; the owner confirms purchasing GoDaddy email, and product/mailbox identification is pending. Inbox delivery, complete authenticated visual/accessibility checks, commercial hosting confirmation and the remaining original-spec details in [PRODUCT_SPEC_AUDIT.md](PRODUCT_SPEC_AUDIT.md) are not certified by these automated checks.

The following 16 November sections are retained as historical evidence; their older counts and 27/28 result are superseded by this update.

Production publication was confirmed on 23 November: source commit `9c16a1e` is deployed as `dpl_HGAgSWSH27KJviZKVoDVhSjfH2qQ`, READY in the existing Manyfolds Vercel project. Both apex and www returned HTTP 200 with `/assets/index-B8UXdMjT.js`; `/api/health` returned 200/ready. Email and browser limitations above remain open. No later full-suite rerun or authenticated browser sign-off is implied by these live HTTP checks.

This review distinguishes public claims, implemented workflows, automated evidence and manual browser evidence. A passing test is not proof of a missing feature, inbox delivery or an untested browser interaction. The detailed original-spec gaps remain in `PRODUCT_SPEC_AUDIT.md` and `SPEC_COMPLETION_WORK.md`.

## Public claims and their implementation evidence

| Public capability | Real implementation checked | Verification groups |
| --- | --- | --- |
| Separate school workspaces and fresh school setup | Authentication gates, school/class/section setup, scoped registry and database RLS | `test:onboarding`, `test:staff-access`, `test:students`, `test:rls` |
| Staff roles and assigned students | School roles, primary/temporary caseloads, classroom projections and suspended-school denial | `test:staff-access`, `test:platform`, `test:planning` |
| Longitudinal student records | Create/update/archive/restore, profile revisions, academic entries, roster imports and rollover safeguards | `test:school`, `test:operations`, `test:students` |
| Saved consent responses | Purpose, response, received date/reference, acknowledgement, withdrawal history and restricted access | `test:operations`, `test` |
| Explainable career exploration | Recorded diagnostic, profile-specific reasons and selected-student/direction navigation | `test`, `test:school`, `test:journey` |
| Staff-requested AI roadmaps | Saved-diagnostic fingerprint, provider validation, conflicts, review/approval/publication and approved-only downloads | `test:roadmap-generation`, `test:roadmap-review`, `test:roadmap-evidence`, live provider smoke |
| Primary/alternative pathways and action plans | Persistent plans, milestones/dependencies, approved comparisons, task links and outcome evidence | `test:planning`, `test:sharing`, `test:saved-pathways` |
| Session records and private notes | Completion gates, separate author-private/leadership notes, revision permissions and approved summaries | `test:guidance`, `test:leadership-notes` |
| Follow-ups, calendar and interventions | Ownership, completion/evidence, dependencies, booking conflicts, attendance, notifications and ICS export | `test:tasks-calendar`, `test:guidance` |
| Guidance pipeline | Fourteen stages, reasons/overrides, prerequisites, atomic bulk moves and version history | `test:pipeline` |
| Recorded coverage and outcome reports | Scoped live records, cohort/staff filters, selected-student and printable exports; no ability scores | `test:planning`, `test:sharing`, `test:operations` |
| Verified information and official-source research | Claim-level provenance, stale/expired withholding, source/relationship validation and official-publisher research gates | `test:research`, `test:roadmap-evidence`, `test:verification-workspace`, `test:scholarship-parser` |
| Public interactive walkthrough | Fictional profiles using the real exploration engine, clearly illustrative roadmap and page-local tasks | `test` public-demo checks; public route HTTP checks |
| Hosted application and protected APIs | Build, production-only packaging, SPA deep links, readiness, authentication, private-file/secret denial | `test:production`, `test:vercel`, `test:production-package` |

API integration tests exercise the actual handlers and database policies using synthetic identities/data or rolled-back fixtures. They do not establish that Google account selection or every responsive browser interaction was manually completed.

## Changes included in this review

- Saved offline consent/acknowledgement records in student profiles, with source references, validation and profile revision history. Printing an unsigned form does not grant consent.
- Fifteen detailed registry filters backed by scoped saved data, extra context columns and actual selected-record CSV exports.
- A six-step staff workflow guide on Today, linked to the existing screens.
- A short pause before the existing bounded connection/read retries. Uncertain application writes are not replayed.
- Independent official-source refresh steps so a changed/expired scholarship listing cannot prevent unrelated academic offering checks. Expired dates remain withheld.
- Corrected an outdated evidence test that required the October 31 CLAT deadline to appear after expiry; it now checks that current evidence follows the claim's verification/expiry state.
- Corrected the curator's deadline validation to accept valid dates in either year of the supported 2026-27 cycle. Synthetic checks separately reject expired windows, changed official cards and invalid calendar dates. No new scholarship deadline was inferred or published by this fix.

## External and manual checks

Live provider smoke uses the production provider client and generation validator with fictional sparse evidence. The primary response was rejected for unsupported education advice; the configured fallback returned a schema-valid, factual-valid response. This demonstrates an available fallback path for that fixture, not universal quality or completion of the entire browser generation journey. No model order, budgets, prompts, student records or model approvals were changed by the smoke check.

Public-page HTTP checks have passed for the home, demo, project, school/staff information, resources, privacy, contact and auth routes. The readiness endpoint returned ready and protected API routes rejected anonymous access. HTTP success is separate from visual inspection.

Custom SMTP and a verified sender are still not configured. Mock invitation tests do not establish delivery to a real inbox. Auth email, recovery and invitation inbox delivery remain unverified.

Browser inspection is not yet complete. The computer-use bridge previously failed URL verification and, on the current retry, returned a different application's screenshot for the requested Edge window. Input was stopped. A request to leave the signed-in Manyfolds window visible is pending. No full authenticated visual, mobile or accessibility sign-off is claimed.

## Current result

The full sweep and targeted reruns finished with **27 of 28 groups passing**. The remaining group passes its permission, expiry and candidate-change protections, then fails its unchanged dataset thresholds: **one programme with checked eligibility versus a minimum of two**, and **one current verified relationship versus a minimum of two**. These are explicit data-coverage failures, not a successful launch sign-off.

The initial guidance test encountered an availability error; its targeted rerun passed. The original failure remains in `previousAttempts` in the detailed ignored QA report. A clean rerun does not establish that the hosting/network will never fail.

After exact official-source rechecks, the coverage audit reports 59 active field claims, zero current verified scholarship listings, 31 pending source candidates and 15 checked source monitors. Expired scholarship windows remain withheld. These counts are a small reviewed catalogue, not national coverage.

The production site URL, www auth callback and Google provider configuration were checked successfully through the auth configuration API. This is configuration evidence, not a completed Google sign-in or inbox-delivery test.

Lint, TypeScript/production build, core regressions and server-render checks passed. Server-render checks covered the staff workflow guide, fifteen registry controls, demo URL/profile cases, project page and seven public information pages; they do not replace browser interaction or visual QA.

The original specification still has open import/bulk-workflow, retention/operational and broader verified-data requirements. Authenticated browser inspection and real email delivery remain incomplete. This document does not certify 100% commercial or original-spec readiness.

## Regression group results

| Group | Result |
| --- | --- |
| `test` | PASS |
| `test:onboarding` | PASS |
| `test:staff-access` | PASS |
| `test:planning` | PASS |
| `test:sharing` | PASS |
| `test:pipeline` | PASS |
| `test:leadership-notes` | PASS |
| `test:tasks-calendar` | PASS |
| `test:email` | PASS |
| `test:platform` | PASS |
| `test:journey` | PASS |
| `test:students` | PASS |
| `test:school` | PASS |
| `test:operations` | PASS |
| `test:guidance` | PASS |
| `test:saved-pathways` | PASS |
| `test:roadmap-review` | PASS |
| `test:roadmap-generation` | PASS |
| `test:model-refresh` | PASS |
| `test:research` | PASS |
| `test:roadmap-evidence` | PASS |
| `test:verification-workspace` | FAIL - dataset coverage; functional protection checks passed |
| `test:evaluation-persistence` | PASS |
| `test:scholarship-parser` | PASS |
| `test:rls` | PASS |
| `test:production` | PASS |
| `test:vercel` | PASS |
| `test:production-package` | PASS |

Detailed timestamped outputs and prior attempts are retained locally in `output/qa/release-sweep.json`. Live HTTP, AI-provider and auth-configuration results are retained alongside it. Synthetic provider output is kept out of Git.

## Production publication

Application source commit `1a944a9` was deployed successfully to the existing Manyfolds production project as `dpl_DWV24vyHtLZZWR9uymDzSuCb9RWf`. Both www and apex domains were checked against the new `index-BfyWWx-P.js` bundle. Eleven public/auth routes, readiness, five anonymous-access denials, and the current workflow/filter/consent/demo assets passed live HTTP checks. The matching [GitHub app checks](https://github.com/starchild-codes/Manyfolds/actions/runs/43897766114) passed.

This publication does not close the dataset coverage, inbox delivery or authenticated browser findings above.

Reproduce the optional provider smoke with `node --experimental-strip-types scripts/live-ai-smoke.mjs --run`. It uses fictional evidence, at most two configured-model calls, and a total projected price cap of USD 0.02. Provider results remain separate so a rejected primary is never presented as having passed merely because a valid fallback exists.
