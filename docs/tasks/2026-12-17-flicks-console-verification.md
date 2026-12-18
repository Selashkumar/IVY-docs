---
title: Flicks console – verification and 409 handling (17 Dec)
---

# Flicks console – verification and 409 handling

**Date:** 2026-12-17 · **Area:** Flicks internal testing console (AI Gateway) · **Requested by:** Vernon (17 Dec, 9:05 AM)

**Branches (read-only until Write access):**
- ivy-app `feature/Flicks-ByteDance-console-dev-review` (approved SHA `4c7ed1811`)
- ivy-api `feature/Flicks-ByteDance-dev` (approved SHA `be0d5dbaf`)

**Rules for today**
- Check everything against the **published code**, not what someone said.
- Work **locally / read-only** until Beno grants Write access. No pushing, no patches over Slack, no shared PR/merge, no live provider calls.
- Do not change the approved SHAs. Follow-up changes go as **separate commits** on an isolated review branch, only after Write access and trigger clearance.
- Never share `.env` values or token links.

Status key: ⬜ to do · 🟡 in progress · ✅ done · ❌ blocked

---

## 1. Local setup

| | Item | Status | Notes / evidence |
|---|---|---|---|
| 1.1 | Fetch and run the console branch (ivy-app) | ✅ | Local branch `feature/Flicks-ByteDance-console-followups` (not pushed) |
| 1.2 | Fetch and run the backend branch (ivy-api) in simulated mode | ✅ | Local branch `local/flicks-dev-test`, gateway migration run on the local DB only |
| 1.3 | Console proxy strips `/api` to the backend (otherwise Library images break) | ✅ | Frontend on 3200: `npm start -- --proxy-config ../test/flicks-proxy.json`. Without it every preview fails locally (links are `/api/ai-gateway/...`) |
| 1.5 | Test data and helpers (local only, never committed) | ✅ | `test/flicks-library-seed.js` (24 copies), `test/flicks-real-media-seed.js` (10 real pictures + 3 playable 20 s MP4 clips with a clock), `test/flicks-gateway-ratelimit.js` (clear local rate-limit counters), `test/flicks-gateway-409.js`. All rows start `01SEED`, cost 0 |
| 1.4 | My user id is in the generator role list (local only) | ✅ | Roles changed with `test/flicks-gateway-roles.js` |

## 2. Library network requests

Baseline expected: 25–35 metadata calls per page. Target: 1–2. Media lazy-loaded separately.

| | Item | Status | Notes / evidence |
|---|---|---|---|
| 2.1 | Measure **before**: API calls per Library page (DevTools → Network, filter `ai-gateway`) | ⬜ | Count: |
| 2.2 | Same count on "Load more" | ⬜ | Count: |
| 2.3 | Verify media (images/videos) lazy-load separately from metadata | ✅ | Change 3: a card's link is requested only when it scrolls into view; more `url` requests appear on scroll. Browser checked with 27+ results |
| 2.4 | Agree with Pradeep: list response returns authorised asset metadata (paginated) | 🟡 | Pradeep built it locally (17 Dec 4:19 PM): one assets query per page + batch link route, 25–35 → 2 calls. Not pushed; Vernon wants it separate with label-isolation tests |
| 2.5 | Measure **after** the backend change | ⬜ | Count: |
| 2.6 | Save before/after network screenshots | ⬜ | |

## 3. SIMULATED banner

| | Item | Status | Notes / evidence |
|---|---|---|---|
| 3.1 | Check the code: is there a persistent banner when simulation is active? | ✅ | Was missing: text defined but never shown |
| 3.2 | Visible on **Jobs** | ✅ | `01-jobs-empty-simulated-banner.png` |
| 3.3 | Visible on **Generate** | ✅ | `04-…`, `05-…` |
| 3.4 | Visible on **Job detail** | ✅ | `06-job-detail-video-running-simulated-banner.png` |
| 3.5 | Visible on **Library** | ✅ | `02-library-empty-simulated-banner.png` |
| 3.6 | Visible on **Usage** | ✅ | `03-usage-spend-simulated-banner.png` |
| 3.7 | Hidden when simulation is off (`simulated: false` from `GET /models`) | ✅ | Fixture test only (no live call), `gateway-mode.spec.ts` |
| 3.9 | **Vernon accepted** the banner approach and design (17 Dec, 1:00 PM). Keep the separate commit; no more design approval needed | ✅ | |
| 3.10 | Banner stays across **navigation** (Jobs → Library → Usage → Generate → Job detail) | ⬜ | Browser test |
| 3.11 | Banner shows on **direct load / F5** of each URL | ⬜ | Browser test |
| 3.12 | **Fail closed**: `/models` unavailable or `simulated` missing/malformed → mode "unknown" | ✅ | Fixture tests + browser (blocked `models` in DevTools → Generate shows the blocked state; Jobs shows no banner, no Flick it!) |
| 3.13 | Unknown mode never implies live mode and never enables Generate | ✅ | No banner on other screens, Flick it! hidden. Generate shows a full-page state instead of the form: **"Generation is unavailable"** with Try again / Back to Jobs |
| 3.16 | Missing gateway permission on Generate | ✅ | **"You do not have access to Generate"**, Back to Jobs only (no Try again) |
| 3.17 | Try again restores the form and the banner **without a page reload** | ✅ | |
| 3.14 | With Pradeep: simulated config allows the full fake workflow with no real provider calls | ⬜ | Message sent / to send |
| 3.15 | With Pradeep: the USD 20 on the simulated Usage screen is fixture/config only, never a live spending limit | ⬜ | Message sent / to send |
| 3.8 | Implement if missing (separate commit) | ✅ | Change 1 (`ff02e7216`): SIMULATED banner only. The extra "Internal testing" banner was dropped (Vernon did not ask for it). |

## 4. Media link refresh

| | Item | Status | Notes / evidence |
|---|---|---|---|
| 4.1 | Link refreshes automatically on expiry, **without a full page reload** | ✅ | Renewed 1 min before expiry, swapped in place. Browser: new `url` request, no reload (checked with a temporary 2 min link, since removed) |
| 4.2 | Video keeps its playback position after refresh | ✅ | **Bug found in browser and fixed:** the browser reports 0:00 while the new link loads, which overwrote the saved moment. Now ignored; new unit test fails on the old code |
| 4.3 | Retries are bounded (no retry loop) | ✅ | At most 2 new links in a row, then "The preview could not be loaded." + Try again (no page reload). Library card keeps its shape ("Not loaded / Try again") |
| 4.4 | Revoked access shows a safe "no access" state (no endless retry) | ✅ | 403/404 → "You no longer have access to this result.", never retried. Unit test only (cannot refuse one link in the browser) |
| 4.5 | Token link is never shown, copied or logged in the UI | 🟡 | Not logged or copied by the new code. The existing "Open" button still shows it (F3, kept: not in scope) |
| 4.6 | Implement what is missing (separate commit) | ✅ | Change 3 |

## 5. HTTP 409 handling (all five codes)

| | Code | Meaning | Status | Message shown in UI |
|---|---|---|---|---|
| 5.1 | `BUDGET_EXCEEDED` | Budget limit reached | ✅ | "The testing budget has been used up. No new generations can start. (Reference: …)" Button disabled; stays after Back. Browser: `flicks-gateway-409.js budget 0.01` |
| 5.2 | `RECONCILIATION_REQUIRED` | Earlier job outcome unknown, needs operator | ✅ | "New jobs are paused. An operator must review. (Reference: …)" Button disabled; stays after Back. Browser: `flicks-gateway-409.js reconcile on` |
| 5.3 | `IDEMPOTENCY_CONFLICT` | Same key reused with different settings | ✅ | Message + reference; button becomes "Get new estimate" (new price, new key). Not reachable from the screen: UI test only |
| 5.4 | `ESTIMATE_REQUIRED` | Submit without an estimate | ✅ | Same as 5.3. Not reachable from the screen: UI test only |
| 5.5 | `ESTIMATE_STALE` | Estimate expired or settings changed | ✅ | Same as 5.3. In the browser the screen catches expiry itself (60 s locally) and never sends the old price |
| 5.6 | Request ID kept for support, no raw provider text | — | ✅ | Every error ends with "(Reference: request id)"; texts are the backend's fixed messages |
| 5.7 | Bug fixed: blocking message showed twice on step 2 and vanished after Back (dead button) | — | ✅ | One message in the action bar on both steps. UI tests fail on the old code, pass on the fix |
| 5.8 | Backend check: all five codes are returned by ivy-api with tests | — | ✅ | `handlers.js` 104–106, 200–201; `AiGateway.js` 77; budget/reconciliation checked inside the job-create transaction |

## 6. Tests

| | Scenario | Status | Notes / evidence |
|---|---|---|---|
| 6.1 | Explicit **Generator** permission required (admin alone cannot generate) | 🟡 | Verified in backend code (`policy.js`); browser test pending |
| 6.2 | User without Generator gets "You do not have access to this." | ⬜ | |
| 6.3 | **Cross-label isolation**: a user cannot see another label's jobs/assets | ⬜ | |
| 6.4 | **Estimate expiry**: Submit becomes "Get new estimate" | ✅ | UI test (clock +70 s) and browser steps |
| 6.5 | **Duplicate submission**: only one job created | ⬜ | |
| 6.6 | Error states: 400, 403, 409, 429, 503, 504 | ⬜ | |
| 6.7 | Console unit tests pass (`ng test … ai-gateway-console`) | ✅ | Change 1: 24/24 · Changes 1+2: 37/37 (adds 7 UI tests in Chrome, `generate-409.spec.ts`) · all 3 changes: 46/46 · dev build OK |
| 6.8 | Backend gateway tests pass (`__tests__/unit/ai-gateway`) | ⬜ | Result: |

## 7. Evidence to submit

| | Item | Status |
|---|---|---|
| 7.1 | Before/after network evidence (Library) | 🟡 After (lazy: 12 cards, 12 link requests) in `3-02`. The 1–2 call version needs Pradeep's batch change (held for Vernon's review) |
| 7.2 | Test results (console + backend) | ✅ Console 51/51, type check clean. Backend 409 tests checked in ivy-api |
| 7.3 | Short workflow recording | ✅ 18 Dec: captioned simulated end-to-end demo `6-01-demo-simulated-seedance-end-to-end-captioned.mp4`, posted in #flick. Media-link recordings `3-08`, `3-09` |
| 7.4 | Screenshots per change | ✅ 22 screenshots + 2 recordings in `Pictures/Screenshots/Flicks-console-17Dec-evidence/`, named by change (`1-` banner, `2-` 409, `3-` media links, `5-` permissions), captions in `README.txt`. The clips in `3-05`–`3-09` are local test files, not generated output |

## 8. Coordination (design only, no implementation)

| | Item | Status | Notes |
|---|---|---|---|
| 8.1 | Secure media auth design with Pradeep (scoped cookie/session instead of token link) – for review only | ⬜ | |
| 8.2 | Library paginated metadata contract with Pradeep | ⬜ | |

## 9. After Write access

| | Item | Status |
|---|---|---|
| 9.1 | Beno grants Write on ivy-app and confirms trigger clearance | ⬜ |
| 9.2 | Create isolated review branch, one commit per change | ⬜ |
| 9.3 | Approved SHAs left unchanged | ⬜ |

---

## 10. Findings during testing

| # | Finding | Impact | Status |
|---|---|---|---|
| F1 | **"Flick it!" button follows the app page permission, not the gateway role.** The button shows only when `creations → can_create = 1` (table `user_section_permissions`). The server allows generation only with the gateway `generator` role (`AI_GATEWAY_ROLE_ALLOWLIST`). My local user (no `user_type`, no `is_admin`, no rows) falls back to view-only, so the button was hidden even though I have the generator role. | A user can see the button but be denied (page permission without role), or have the role but not see the button (role without page permission). | 🟡 Confirmed in the browser with the `admin` test profile (button shown, server refuses). Fix needs option A from the permissions report (`GET /models` returns `canGenerate` / `canSeeUsage`). Asked Pradeep and Vernon. Local workaround: `node flicks-gateway-roles.js page on` |
| F2 | Library fetched every media link at once and never refreshed them. | Broken images after 10 minutes; extra calls. | ✅ Fixed in change 3 (lazy, refreshed) |
| F3 | Job detail "Open" button puts the token link in the address bar and history. | Against the API contract (never show a token link). | ⬜ Not changed: not in Vernon's list, so the button stays. Raise with Vernon/Pradeep as a separate item if needed |
| F4 | **"Use as input" (Library) and "Same settings again" (Job detail) were shown to everyone.** Only Flick it! checked the create permission. | A view-only user could fill in the whole form and only then be refused. | ✅ Fixed in change 4: same rule as Flick it! and Music's Add Music (`canCreate('creations')`) |
| F5 | **Flicks permissions do not work like Music and Video.** Music uses User Management and shows a view-only user all content of their labels. The gateway ignores User Management (own role list in the backend `.env`) and a gateway viewer sees only their own jobs. A new local user with view-only Creations got "You do not have access", then an empty list after being added as viewer. | Users set up in User Management get a different result on Flicks than on Music. Backend design (`policy.js`: default deny, roles only from config), not a frontend bug. | ⬜ Report with options A/B/C and 4 questions: [Flicks console permissions compared with Music](https://claude.ai/artifact/XVtYmBcmNYn5Yg58tNohj3). Sent to Pradeep. No backend change by me (`be0d5dbaf` unchanged) |

**Screenshots:** `Pictures/Screenshots/Flicks-console-17Dec-banner/`

## 10a. Slack updates in the afternoon (affecting my work)

- **Vernon, 2:59 PM:** the banner is delivered (screenshots already shared), so it is not rebuilt. Record the end-to-end **local simulated workflow** with Pradeep today, including playback and Usage. Continue the agreed frontend fixes in parallel. Beno to unblock my access under the existing conditions.
- **Pradeep, 2:35 PM:** his simulated-mode guard (local commit `548c617a5`, not pushed) will later need `AI_GATEWAY_ALLOW_SIMULATED=true` and my machine's hostname in `AI_GATEWAY_SIMULATED_HOSTS` in my local backend `.env`. Not needed yet: my local backend is still on `be0d5dbaf`.
- Handover only through the repository once Beno applies access; no patches over Slack.

---

## 11. Decisions made today

| # | Decision | Why |
|---|---|---|
| D1 | Only the **SIMULATED** banner; no "Internal testing" banner | Vernon asked for the SIMULATED banner only; the other came from the API contract |
| D2 | The **backend decides** the mode (`GET /models` → `simulated`). The frontend never guesses from the environment | One build for dev, stage and production; production cannot run simulated mode (backend refuses), so the banner can never show there |
| D3 | **Fail closed**: a failed or unclear `/models` answer is "unknown", never "live" | Vernon: "do not imply live mode or enable Generate on an unknown mode". Treating a failure as live could allow real spend without the user knowing |
| D4 | Unknown mode: **no banner on other screens**, Flick it! hidden, and **Generate only** shows a full-page state (icon, "Generation is unavailable", Try again / Back to Jobs) | Our choice (option C). The red "Mode unknown" banner was dropped as unclear wording; the plain red text was then replaced with the app's empty-state style |
| D6 | No access is shown differently from "unavailable" (no Try again) | Retrying cannot fix a missing permission |
| D8 | Blocking 409s (budget, reconciliation) disable the button and keep **one** message on both steps | Retrying cannot help; the user must see why the button is disabled even after Back |
| D9 | Failed preview: short "Not loaded" + "Try again" text link inside the artwork slot | Keeps the card layout; recovery without a page reload |
| D7 | **Styled per `UI_GUIDELINES.md`** (ivy-app): small component SCSS with tokens only and a 4px radius, Bootstrap utilities on the 8px grid, global `h2` / intro classes, **no inline styles** | The guideline says "No inline style, add a class" and "never hard-code a hex that has a variable". The console's existing empty states use inline styles and a 12px radius (legacy, not copied). `app-inline-status-message` was not used: it is a dismissible success toast, and the banner must stay |
| D5 | No extra API call for the banner | The banner and Generate share one `/models` call, cached for one minute |

## 12. Commits (local branch `feature/Flicks-ByteDance-console-followups`, not pushed)

Approved candidate `4c7ed1811` is unchanged. Each change is a separate commit on top of it.

| # | Commit | Change | Tests | Reviewed in browser |
|---|---|---|---|---|
| 1 | `b48b8e519` ✅ committed | SIMULATED banner on all five screens + fail closed on unknown mode (full-page blocked state on Generate) | 24/24 | ✅ Banner (6 screenshots, accepted by Vernon) and unknown mode tested in browser. Navigation / direct-load check still to note |
| 2 | `71187d719` ✅ committed | The five 409 codes on Generate + request id as reference + one paused message on both steps + 7 UI tests | 37/37 | ✅ UI tests; browser steps with `test/flicks-gateway-409.js` |
| 3 | `087fa830e` ✅ committed | Media link refresh without reload, video position kept, bounded retries, revoked access, Library lazy links, failed preview keeps the card shape | 47/47 (whole branch) | ✅ Browser: lazy links, failed state + Try again, video position after renewal |
| 4 | `6508b8d94` ✅ committed | "Use as input" and "Same settings again" hidden without the create permission (same rule as Flick it! and Music). Details, Back to Jobs and Open stay. 4 UI tests (2 fail on the old templates) | 51/51 (whole branch) | ⬜ Browser: `node flicks-act-as.js viewer` (hidden) and `creator` (shown) |

Push only after Beno grants Write access and the review branch name and triggers are cleared.

---

## End-of-day summary

- **Done:**
  - Change 1 reviewed and final: SIMULATED banner on all five screens (accepted by Vernon, 1:00 PM) and fail closed when the mode is unknown, with a proper blocked state on Generate. Commit `b48b8e519`, 24/24 tests.
  - Vernon (2:59 PM) confirmed the banner is delivered; no rebuild needed.
  - Change 2 final: the five 409 codes on Generate. Found and fixed a bug (blocking message shown twice, then lost after Back). Added 7 UI tests that render the real screen in Chrome (37/37). Commit `71187d719`.
  - Checked the backend: ivy-api returns all five 409 codes and has tests for each.
  - Local test script `test/flicks-gateway-409.js` to trigger BUDGET_EXCEEDED and RECONCILIATION_REQUIRED in the browser (local DB / .env only, with undo).
  - Change 3 final (media links): renewal without reload, video keeps its position, bounded retries, no-access state, Library lazy links. Found and fixed two issues in the browser: the failed state broke the card layout, and a renewed video jumped back to 0:00. Whole branch 47/47.
  - Kept the existing "Open" button (not in Vernon's list; F3 noted).
  - Local test data and helpers so the Library has real pictures and playable videos for testing.
  - Change 4: "Use as input" and "Same settings again" now follow the create permission, like Flick it! and Music. 51/51 tests.
  - Compared Flicks permissions with Music and Video (F5). Wrote a report with options and questions for Pradeep and Vernon: [Flicks console permissions compared with Music](https://claude.ai/artifact/XVtYmBcmNYn5Yg58tNohj3).
- **Not done / blocked:**
  - Library before/after network count: needs Pradeep's local Library change (25–35 calls down to 2), not pushed yet.
  - Permission decisions (F1, F5): waiting for Pradeep and Vernon. Browser screenshots of change 4 per profile: tomorrow.
  - Local simulated workflow recording with Pradeep (success, failure, slow, expired estimate, duplicate submit, permission denied, playback, Usage). Need from Pradeep: how to trigger failure and slow in simulated mode.
  - Push blocked until Beno grants Write access and trigger clearance.
- **ETA for remaining:** local demo recording (Seedance, simulated, approved candidates with the banner) **18 Dec, 10:00 AM IST**, agreed with Pradeep and noted by Vernon. Library is recorded as it is (one call per job) and said so in the recording; the 1–2 call version follows after Vernon reviews Pradeep's batch change. Permission matrix (Vernon, 8:00 PM): local, read-only, next task.
- **Vernon, 8:00 PM, permissions:** keep the current fail-closed backend checks; **no `.env` role additions or access expansion**; prepare a short local permission matrix (Creations View/Create × gateway viewer/generator × own/same-label/other-label jobs, server denial, UI button states) and a proposed User Management mapping for review. Do not implement changed authorisation or label visibility. Done straight away: removed the gateway viewer role I had added for the new local test user (TF) earlier today.
