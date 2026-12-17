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
| 1.1 | Fetch and run the console branch (ivy-app) | ⬜ | |
| 1.2 | Fetch and run the backend branch (ivy-api) in simulated mode | ⬜ | |
| 1.3 | Console proxy strips `/api` to the backend (otherwise Library images break) | ⬜ | |
| 1.4 | My user id is in the generator role list (local only) | ⬜ | |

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
| 3.1 | Check the code: is there a persistent banner when simulation is active? | ⬜ | |
| 3.2 | Visible on **Jobs** | ⬜ | |
| 3.3 | Visible on **Generate** | ⬜ | |
| 3.4 | Visible on **Job detail** | ⬜ | |
| 3.5 | Visible on **Library** | ⬜ | |
| 3.6 | Visible on **Usage** | ⬜ | |
| 3.7 | Hidden when simulation is off (`simulated: false` from `GET /models`) | ⬜ | |
| 3.8 | Implement if missing (separate commit) | ⬜ | |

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
| 6.1 | Explicit **Generator** permission required (admin alone cannot generate) | ⬜ | |
| 6.2 | User without Generator gets "You do not have access to this." | ⬜ | |
| 6.3 | **Cross-label isolation**: a user cannot see another label's jobs/assets | ⬜ | |
| 6.4 | **Estimate expiry**: Submit becomes "Get new estimate" | ⬜ | |
| 6.5 | **Duplicate submission**: only one job created | ⬜ | |
| 6.6 | Error states: 400, 403, 409, 429, 503, 504 | ⬜ | |
| 6.7 | Console unit tests pass (`ng test … ai-gateway-console`) | ⬜ | Result: |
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

## End-of-day summary

- **Done:**
- **Not done / blocked:**
- **ETA for remaining:**
