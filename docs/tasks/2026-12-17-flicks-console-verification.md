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
| 1.3 | Console proxy strips `/api` to the backend (otherwise Library images break) | ✅ | |
| 1.4 | My user id is in the generator role list (local only) | ✅ | Roles changed with `test/flicks-gateway-roles.js` |

## 2. Library network requests

Baseline expected: 25–35 metadata calls per page. Target: 1–2. Media lazy-loaded separately.

| | Item | Status | Notes / evidence |
|---|---|---|---|
| 2.1 | Measure **before**: API calls per Library page (DevTools → Network, filter `ai-gateway`) | ⬜ | Count: |
| 2.2 | Same count on "Load more" | ⬜ | Count: |
| 2.3 | Verify media (images/videos) lazy-load separately from metadata | ⬜ | |
| 2.4 | Agree with Pradeep: list response returns authorised asset metadata (paginated) | ⬜ | |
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
| 4.1 | Link refreshes automatically on expiry, **without a full page reload** | ⬜ | |
| 4.2 | Video keeps its playback position after refresh | ⬜ | |
| 4.3 | Retries are bounded (no retry loop) | ⬜ | |
| 4.4 | Revoked access shows a safe "no access" state (no endless retry) | ⬜ | |
| 4.5 | Token link is never shown, copied or logged in the UI | ⬜ | |
| 4.6 | Implement what is missing (separate commit) | ⬜ | |

## 5. HTTP 409 handling (all five codes)

| | Code | Meaning | Status | Message shown in UI |
|---|---|---|---|---|
| 5.1 | `BUDGET_EXCEEDED` | Budget limit reached | ⬜ | |
| 5.2 | `RECONCILIATION_REQUIRED` | Earlier job outcome unknown, needs operator | ⬜ | |
| 5.3 | `IDEMPOTENCY_CONFLICT` | Same key reused with different settings | ⬜ | |
| 5.4 | `ESTIMATE_REQUIRED` | Submit without an estimate | ⬜ | |
| 5.5 | `ESTIMATE_STALE` | Estimate expired or settings changed | ⬜ | |
| 5.6 | Request ID kept for support, no raw provider text | — | ⬜ | |

## 6. Tests

| | Scenario | Status | Notes / evidence |
|---|---|---|---|
| 6.1 | Explicit **Generator** permission required (admin alone cannot generate) | 🟡 | Verified in backend code (`policy.js`); browser test pending |
| 6.2 | User without Generator gets "You do not have access to this." | ⬜ | |
| 6.3 | **Cross-label isolation**: a user cannot see another label's jobs/assets | ⬜ | |
| 6.4 | **Estimate expiry**: Submit becomes "Get new estimate" | ⬜ | |
| 6.5 | **Duplicate submission**: only one job created | ⬜ | |
| 6.6 | Error states: 400, 403, 409, 429, 503, 504 | ⬜ | |
| 6.7 | Console unit tests pass (`ng test … ai-gateway-console`) | ✅ | Change 1 alone: 24/24 · whole branch: 39/39 · dev build OK |
| 6.8 | Backend gateway tests pass (`__tests__/unit/ai-gateway`) | ⬜ | Result: |

## 7. Evidence to submit

| | Item | Status |
|---|---|---|
| 7.1 | Before/after network evidence (Library) | ⬜ |
| 7.2 | Test results (console + backend) | ⬜ |
| 7.3 | Short workflow recording | ⬜ |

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
| F1 | **"Flick it!" button follows the app page permission, not the gateway role.** The button shows only when `creations → can_create = 1` (table `user_section_permissions`). The server allows generation only with the gateway `generator` role (`AI_GATEWAY_ROLE_ALLOWLIST`). My local user (no `user_type`, no `is_admin`, no rows) falls back to view-only, so the button was hidden even though I have the generator role. | A user can see the button but be denied (page permission without role), or have the role but not see the button (role without page permission). | ⬜ Fix after all tests are verified: show the button from the gateway role (needs a role/`canGenerate` field from the API, Vernon's approval). Local workaround: `node flicks-gateway-roles.js page on` |
| F2 | Library fetched every media link at once and never refreshed them. | Broken images after 10 minutes; extra calls. | ✅ Fixed in change 3 (lazy, refreshed) |
| F3 | Job detail "Open" button put the token link in the address bar and history. | Against the API contract (never show a token link). | ✅ Removed in change 3 |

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
| D7 | **Styled per `UI_GUIDELINES.md`** (ivy-app): small component SCSS with tokens only and a 4px radius, Bootstrap utilities on the 8px grid, global `h2` / intro classes, **no inline styles** | The guideline says "No inline style, add a class" and "never hard-code a hex that has a variable". The console's existing empty states use inline styles and a 12px radius (legacy, not copied). `app-inline-status-message` was not used: it is a dismissible success toast, and the banner must stay |
| D5 | No extra API call for the banner | The banner and Generate share one `/models` call, cached for one minute |

## 12. Commits (local branch `feature/Flicks-ByteDance-console-followups`, not pushed)

Approved candidate `4c7ed1811` is unchanged. Each change is a separate commit on top of it.

| # | Commit | Change | Tests | Reviewed in browser |
|---|---|---|---|---|
| 1 | `ff02e7216` | SIMULATED banner on all five screens + fail closed on unknown mode (full-page blocked state on Generate) | 24/24 | ✅ Banner (6 screenshots, accepted by Vernon) and unknown mode tested in browser. Navigation / direct-load check still to note |
| 2 | `eb845c08e` | The five 409 codes on Generate + request id as reference | — | ⬜ |
| 3 | `a0006be0e` | Media link refresh without reload, video position kept, bounded retries, revoked access, Library lazy links, "Open" removed | 39/39 (whole branch) | ⬜ |

Push only after Beno grants Write access and the review branch name and triggers are cleared.

---

## End-of-day summary

- **Done:**
  - Change 1 reviewed and final: SIMULATED banner on all five screens (accepted by Vernon, 1:00 PM) and fail closed when the mode is unknown, with a proper blocked state on Generate. Commit `ff02e7216`, 24/24 tests.
  - Vernon (2:59 PM) confirmed the banner is delivered; no rebuild needed.
  - Changes 2 (409) and 3 (media links) are committed locally and pass with the whole branch (39/39); browser review is next.
- **Not done / blocked:**
  - Browser review of changes 2 and 3; Library before/after network count.
  - Local simulated workflow recording with Pradeep (success, failure, slow, expired estimate, duplicate submit, permission denied, playback, Usage). Need from Pradeep: how to trigger failure and slow in simulated mode.
  - Push blocked until Beno grants Write access and trigger clearance.
- **ETA for remaining:**
