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
| 3 | Backend change: gateway reads Creations View/Create from User Management | ✅ Pradeep, `feature/Flicks-ByteDance-creations-permission`. `5ba8ab36d`: generate needs Creations Create, read needs View or Create, old generator list ignored. `0f311fe29` (12:02 PM): Usage opens for Creations Create (own spend only; label admin and gateway admin keep wider views; view-only gets 403), `access` removed from `/models` as asked. Local ivy-api on `0f311fe29`; gateway suite 602 passed, 100 skipped (MySQL integration). Still own jobs only; "all jobs in my labels" like Music is an open question |
| 4 | Console buttons and Usage follow the app permission | ✅ Committed `13ba19f16` and `d5d5cfc1f`: buttons and the Usage link use `permissions.canCreate('creations')` like Music; Usage no-access text; unused code removed. 103/103 |
| 5 | Create-button browser check with the TF test user: Create off (buttons hidden, Generate blocked, server 403), Create on (buttons shown, generation works) | ✅ Done 21 Dec, result shared with Pradeep |
| 6 | Push `feature/Flicks-ByteDance-console-followups` | ✅ Pushed; GitHub tip `d5d5cfc1f` matches local (12 commits on dev). No PR yet |

Open items (task 5, the answer to Pradeep) are on [Pending](../pending.md), section 2.

## 3. Message to Pradeep (draft)

1. Generate allowed with Creations Create, instead of the backend role list.
2. Creations View opens Jobs, Library and Job detail, instead of the role list.
3. Label-level access: own jobs only, or all jobs in the user's labels like Music.
4. Which permission opens Usage (today the link shows for everyone, the server allows only labelAdmin and gatewayAdmin).
5. `GET /models` returns `canGenerate` and `canSeeUsage`, so the console buttons never disagree with the server.
6. Send the branch and tip; I test with the TF user, Create off then on, and post screenshots.

## 4. Console and `access` (task 4)

1. Pradeep's `/models` now returns `access: { canGenerate, canSeeUsage }`.
   1. `canGenerate`: true when the user's `user_section_permissions` row for `creations` has `can_create = 1` (the same as Creations Create).
   2. `canSeeUsage`: true only for users on the labelAdmin or gatewayAdmin list in the backend `.env`; not from User Management.
2. Decision (SK): follow Music and Video, which show buttons from the app permission, not from an API answer. The console keeps `permissions.canCreate('creations')`.
3. Known difference to keep in mind: the app permission returns true when a user has no `creations` row, while the backend refuses; the server stays the final check (403).
4. **Usage link (SK, 21 Dec): shown only with Creations Create**, the same rule as Flick it!. `console-shell` filters the Usage page button with `permissions.canCreate('creations')`; 2 new tests in `create-permission.spec.ts`. Console tests 103/103, type check OK. Uncommitted.
5. **Clean-up in the same change:** removed unused `BANNER_TEXT` and `UNKNOWN_MODE_TEXT` (util) and the unused `usd` field (Usage); the Usage call is now cancelled when the page closes (`takeUntilDestroyed`). The trial `access` code was fully removed earlier. Checked: every other export and member in the console is used. Tests 103/103, type check OK.
6. ~~Backend still allows Usage only~~ Done by Pradeep in `0f311fe29`. Usage page no-access text changed to "Usage needs the Creations Create permission."
7. (old note) Backend still allowed Usage only for labelAdmin and gatewayAdmin, so a user with Create sees the link but gets "no access" until Pradeep changes it. Asked him to open Usage with Creations Create (showing that user's own spend).

## End-of-day summary

- **Done:**
  1. Vernon's permission decision recorded; message to Pradeep posted.
  2. Console checked against Pradeep's change: no change needed, buttons follow Creations Create like Music.
  3. Push checked and ready.
- **Not done / waiting:**
  1. Browser check with TF (Create off, then on), and post the result to Pradeep, if not done yet.
  2. Answer Pradeep: own jobs only, or all jobs in my labels like Music.
- **Next:** Brands Storyboard (see its page).
