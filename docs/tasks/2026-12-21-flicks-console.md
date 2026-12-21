---
title: Flicks console – Create permission, push (21 Dec)
---

# Flicks console – Create permission, push

**Date:** 2026-12-21 · **Area:** Flicks internal testing console (AI Gateway) · **Follows:** [18 Dec](./2026-12-18-flicks-console.md) · **Brands work today:** [Brands – Storyboard](./2026-12-18-brands-storyboard.md)

Status key: ⬜ to do · 🟡 in progress · ✅ done · ❌ blocked · 🔗 waiting on another engineer

## 1. What changed since 18 Dec

1. **Permission decided (Vernon, 18 Dec 9:38 PM):** Creations Create in User Management is the generate permission. No separate Generate toggle. Follow the Amplify User Management model and keep label-level access restrictions.
2. **Write on ivy-app granted** (Beno, 18 Dec 9:56 PM), after branch protection `protect-dev-stage` was applied to dev and stage (PR + 1 approval, Aikido check required). ivy-api stays read.
3. **Real generation done** (Sami and Pradeep, 18 Dec night): Seedance 4 of 4 and Runway 5 of 5, USD 3.42 in total, clips sent to Vernon. Not my work; context only. Bucket names and paths are not to be posted in public channels.

## 2. Today's tasks

| # | Task | Status |
|---|---|---|
| 1 | Record Vernon's decision in the docs | ✅ |
| 2 | Tell Pradeep what the console needs from the Create permission change | ✅ Posted; all points covered in his branch |
| 3 | Backend change: gateway reads Creations View/Create from User Management | ✅ Pradeep, `feature/Flicks-ByteDance-creations-permission` (`5ba8ab36d`): generate needs Creations Create, read needs View or Create, old generator list ignored, `GET /models` returns `access: { canGenerate, canSeeUsage }`; visibility unchanged (own jobs only). His tests pass locally (112/112). Local ivy-api switched to this branch for the browser check |
| 4 | Console follows the server's `access` | 🟡 Done, uncommitted: `access$` from `/models` in `AiGatewayService`; one `ConsoleAccessService` decides Flick it!, Use as input, Same settings again and the Usage link; Generate shows "You do not have access" when `canGenerate` is false; older backend falls back to Creations Create. Console tests 111/111, type check OK |
| 5 | Create-button browser check with the TF test user: Create off (buttons hidden, Generate blocked, server 403), Create on (buttons shown, generation works) | ⬜ SK to run, restart ivy-api first |
| 6 | Push `feature/Flicks-ByteDance-console-followups` (10 commits on dev). Checked: no workflow runs on a feature-branch push; `environment.ts` not committed | ⬜ Waiting for SK's go |

## 3. Message to Pradeep (draft)

1. Generate allowed with Creations Create, instead of the backend role list.
2. Creations View opens Jobs, Library and Job detail, instead of the role list.
3. Label-level access: own jobs only, or all jobs in the user's labels like Music.
4. Which permission opens Usage (today the link shows for everyone, the server allows only labelAdmin and gatewayAdmin).
5. `GET /models` returns `canGenerate` and `canSeeUsage`, so the console buttons never disagree with the server.
6. Send the branch and tip; I test with the TF user, Create off then on, and post screenshots.

## 4. Console change (task 4)

| File | Change |
|---|---|
| `shared/api/ai-gateway.service.ts` | `GatewayAccess`, `readAccess()` (both flags must be booleans, otherwise "not said"), `access$` set from `/models` and cleared on error |
| `ai-gateway-console/console-access.service.ts` (new) | `canGenerate()`: server answer, else app Creations Create. `canSeeUsage()`: server answer, else shown as before |
| `console-shell` | Flick it! uses `canGenerate()`; Usage link left out when `canSeeUsage()` is false |
| `library`, `job-detail` | Use as input / Same settings again use `canGenerate()` (was the app permission directly) |
| `ai-gateway-console.util.ts`, `generate` | Blocked state when the server says the user cannot generate: "Generating needs the Creations Create permission" |
| `console-access.spec.ts` (new) | 10 tests: parsing, server answer wins both ways, fallback, error clears the answer, frame buttons, Library button, Generate blocked state |

**Clean-up:** the permission rule was repeated in three components; now one service. No new subscriptions or timers; `access$` is cleared on a failed `/models`, so a stale "yes" is never kept.

## End-of-day summary

- **Done:**
  1. Vernon's permission decision recorded; message to Pradeep posted.
  2. Console follows the server's access answer (111/111 tests).
  3. Push checked and ready.
- **Not done / waiting:**
  1. Browser check with TF (Create off, then on) and screenshots.
  2. Push: waiting for my go.
- **Next:** Brands Storyboard (see its page).
