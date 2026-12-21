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
| 2 | Tell Pradeep what the console needs from the Create permission change: generate from Creations Create, open Flicks from Creations View, label-level visibility, which permission opens Usage, `canGenerate` / `canSeeUsage` in `GET /models` | 🟡 Message drafted, SK to post in #flick |
| 3 | Backend change: gateway reads Creations View/Create from User Management | 🔗 Pradeep (started today) |
| 4 | Check the console against his branch; buttons already follow Creations Create (`6508b8d94`). Use `canGenerate` / `canSeeUsage` from `/models` if he adds them | ⬜ After 3 |
| 5 | Create-button browser check with the TF test user: Create off (buttons hidden, generation refused), Create on (buttons shown, generation allowed) | ⬜ After 3 |
| 6 | Push `feature/Flicks-ByteDance-console-followups` (10 commits on dev). Checked: no workflow runs on a feature-branch push; `environment.ts` not committed | ⬜ Waiting for SK's go |

## 3. Message to Pradeep (draft)

1. Generate allowed with Creations Create, instead of the backend role list.
2. Creations View opens Jobs, Library and Job detail, instead of the role list.
3. Label-level access: own jobs only, or all jobs in the user's labels like Music.
4. Which permission opens Usage (today the link shows for everyone, the server allows only labelAdmin and gatewayAdmin).
5. `GET /models` returns `canGenerate` and `canSeeUsage`, so the console buttons never disagree with the server.
6. Send the branch and tip; I test with the TF user, Create off then on, and post screenshots.

## End-of-day summary

- **Done:**
  1. Vernon's permission decision recorded; message to Pradeep prepared.
  2. Push checked and ready.
- **Not done / waiting:**
  1. Pradeep's Create permission backend change, then the console check and the TF screenshots.
  2. Push: waiting for my go.
- **Next:** Brands Storyboard (see its page).
