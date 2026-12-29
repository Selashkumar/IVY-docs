---
title: Flicks console – local test on the combined dev branch (29 Dec)
---

# Flicks console – local test on the combined dev branch

**Date:** 2026-12-29 · **Area:** Flicks internal testing console (AI Gateway) · **Follows:** [21 Dec](./2026-12-21-flicks-console.md)

Status key: ⬜ to do · 🟡 in progress · ✅ done · ❌ blocked · 🔗 waiting on another engineer

## 1. Context

Pradeep pushed two combined backend branches in ivy-api for the console tests (nothing deployed; real dev and stage unchanged):

1. dev: `feature/Flicks-ByteDance-dev-merge` (tip `3ff362053`)
2. stage: `feature/Flicks-ByteDance-stage-merge` (tip `d7f51996b`)

They hold the AI gateway work (Seedance 2.5 and 2.6, Runway, Kling), creations permission, library metadata and the model form. All 9 gateway calls the console makes exist: models, estimate, videos, images, jobs, jobs/:id, assets/:id/url, assets/urls, usage. His gateway tests: 30 suites, 730 tests passing.

## 2. Today's tasks

| # | Task | Status |
|---|---|---|
| 1 | Local setup: ivy-api on `feature/Flicks-ByteDance-dev-merge` (`3ff362053`), ivy-app on `feature/Flicks-ByteDance-console-followups` (`d5d5cfc1f`), local API address (not committed) | ✅ |
| 2 | Offline check of the new models' form (no network, no provider calls) | ✅ Console handles them with no change; two label gaps on the backend (section 3) |
| 1a | Backend and frontend start locally | ✅ |
| 3 | Browser test with the TF user, Creations Create off then on | ⬜ To do |
| 4 | Generate page: all 10 models, options change per model, estimate shows (no paid Generate) | ⬜ To do |
| 5 | Library and Job detail: list, media and links | ⬜ To do |
| 6 | Send results to Pradeep in one message | ⬜ After tasks 3 to 5; draft in section 4 to be filled with the real results |
| 7 | Same check on the stage branch `feature/Flicks-ByteDance-stage-merge` | ⬜ Next |

## 3. What the offline check found

Models on the branch (10): Seedance 2.5, 2.5 Flash, 2.6, 2.6 Flash; Seedream 5.5, 5.0 Flash (image); Kling 3.0, 2.6; Runway Gen-4.5, Gen-4 Turbo.

Works with no console change, because Generate is built from `capabilities.form`:

1. Seedance 2.6: 4k resolution and up to 30 reference images.
2. Kling 2.6: fixed durations 5 or 10 seconds (`durations.values`).
3. Kling 3.0: 3 to 15 seconds; first frame only, so Use as input sends the image as first frame, like Runway.

Backend label gaps (cosmetic):

1. `seedance-2.6`, `seedance-2.6-flash`, `kling-3.0`, `kling-2.6` have no `displayName`, so the model list shows raw ids ("BytePlus: seedance-2.6", "kling-3.0").
2. Kling is missing from `PROVIDER_LABELS` in `formCapabilities.js`, so the provider shows as "kling".

## 4. Message to Pradeep (draft, not sent; results not tested yet)

> Hi @Pradeep, I tested the console locally against feature/Flicks-ByteDance-dev-merge (3ff362053), with my branch feature/Flicks-ByteDance-console-followups (d5d5cfc1f).
>
> All working:
> 1. Creations Create off: Flick it!, Usage, Use as input and Same settings again hidden; Usage page says Create is needed.
> 2. Creations Create on: all shown; Usage shows own spend.
> 3. Generate: all 10 models listed, options change per model (Seedance 2.6 4k, Kling 2.6 5/10 s, Kling 3.0 first frame only), estimate shows. I did not run a paid generation.
> 4. Library and Job detail: list, media and links work.
>
> Two small label fixes on the backend:
> 1. seedance-2.6, seedance-2.6-flash, kling-3.0 and kling-2.6 have no displayName, so the console shows the raw ids.
> 2. Kling is missing from PROVIDER_LABELS in formCapabilities.js, so it shows as "kling".
>
> Next I will run the same check against feature/Flicks-ByteDance-stage-merge.
