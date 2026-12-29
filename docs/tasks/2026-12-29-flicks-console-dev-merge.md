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
| 1a | Backend and frontend start locally (SIMULATED mode: fake provider and storage, nothing billed) | ✅ |
| 1b | User Management save failed ("Unable to update user"): the local database was 9 migrations behind the branch, including the new `influencer_earnings` permission section. Migrations run on the local database | ✅ Not a code bug |
| 2 | Offline check of the new models' form (no network, no provider calls) | ✅ Console handles them with no change; two label gaps on the backend (section 3) |
| 3 | Browser test with the TF user, Creations Create off then on | ✅ No problems reported |
| 4 | Generate page: models, options per model, simulated generation | ✅ 8 models listed (Kling hidden, section 3a); simulated image job on seedream-5.5 succeeded, cost USD 0.00 |
| 5 | Library and Job detail | ✅ List, filter, Details, Use as input on the image card. No previews: the simulated store gives no media links (expected). Same settings again only shows on failed jobs (backend rule), so not testable here |
| 5a | Job detail: the round cover showed the video icon for image jobs with no picture | ✅ Fixed: one `kindIcon` field set when the job loads, used by the cover and the Type chip. 103/103, type check OK. Committed and pushed `4b9ef9fd5` |
| 6 | Send results to Pradeep in one message | ✅ Sent; Pradeep fixed the notes (section 5) |
| 7 | Same check on the stage branch `feature/Flicks-ByteDance-stage-merge` | 🟡 Branch pulled and used for the Kling check below; the gateway code is the same as dev |
| 8 | Pradeep's fixes: display names, Kling provider label (dev `4cd5df2ab`, stage `b8004b624`) | ✅ Seen in the browser: "BytePlus: Seedance 2.6", "Kling 3.0" |
| 9 | Kling locally: `AI_GATEWAY_KLING_ENABLED` has no effect in simulated mode (only bytedance and runway stand-ins). Asked Pradeep to add a Kling stand-in | ✅ Pradeep added it (dev `ec1deface`, stage `3c7f060c8`, 740 gateway tests) |
| 10 | Kling form in the browser (simulated): ratios, resolutions, durations, first frame only, estimate and a simulated job | ✅ All match |

## 6. End of day (29 Dec)

1. Console tested locally in simulated mode against Pradeep's combined dev branch and the stage branch's gateway: permissions, Generate (all 10 models, including Kling), Library and Job detail work.
2. Found and reported: missing display names, the missing Kling label, and Kling not listing in simulated mode. Pradeep fixed all three (dev `ec1deface`, stage `3c7f060c8`); rechecked in the browser.
3. Job detail cover icon fix pushed (`4b9ef9fd5`); console branch tip is now `4b9ef9fd5`.
4. Open: Pradeep's open question on job visibility (own jobs vs all label jobs); no PR for the console branch yet.

## 5. Follow-up with Pradeep (29 Dec afternoon)

1. 4:33 PM: display names and the Kling provider label fixed on both branches.
2. Kling could not be shown locally: in simulated mode the backend only made fake stand-ins for bytedance and runway, and the model list keeps only models whose provider exists, so `AI_GATEWAY_KLING_ENABLED` had no effect. No `.env` change was made.
3. 5:11 PM: Pradeep added `'kling'` to the simulated stand-ins (`src/ai-gateway/simulated/index.js`). Kling 3.0 and 2.6 now list with no key and no spend.
4. Model names: Kling and Runway show without a "Provider:" prefix because their display names already start with the provider (existing console rule). Checked and kept as is; no change needed.

## 3. What the offline check found

Models on the branch (10): Seedance 2.5, 2.5 Flash, 2.6, 2.6 Flash; Seedream 5.5, 5.0 Flash (image); Kling 3.0, 2.6; Runway Gen-4.5, Gen-4 Turbo.

Works with no console change, because Generate is built from `capabilities.form`:

1. Seedance 2.6: 4k resolution and up to 30 reference images.
2. Kling 2.6: fixed durations 5 or 10 seconds (`durations.values`).
3. Kling 3.0: 3 to 15 seconds; first frame only, so Use as input sends the image as first frame, like Runway.

Backend label gaps (cosmetic):

1. `seedance-2.6`, `seedance-2.6-flash`, `kling-3.0`, `kling-2.6` have no `displayName`, so the model list shows raw ids ("BytePlus: seedance-2.6", seen in the browser).
2. Kling is missing from `PROVIDER_LABELS` in `formCapabilities.js`, so the provider would show as "kling".

## 3a. Kling not listed locally

Kling is off unless `AI_GATEWAY_KLING_ENABLED` is exactly `true` (`src/ai-gateway/config.js`), so its models come back unavailable and the console, which lists available models only, hides them. Turning it on needs an `.env` change, Vernon's Kling key and its own budget, so it is left to Pradeep. The Kling form was not checked in the browser.

## 4. Message to Pradeep (draft)

> Hi @Pradeep, I tested the console locally against feature/Flicks-ByteDance-dev-merge (3ff362053), in simulated mode, with my branch feature/Flicks-ByteDance-console-followups.
>
> Working:
> 1. Creations Create off: Flick it!, Usage, Use as input and Same settings again hidden.
> 2. Creations Create on: all shown, Usage opens.
> 3. Generate: Seedance 2.5 and 2.6 (and Flash), Seedream and Runway listed with the right options; a simulated image job on seedream-5.5 succeeded.
> 4. Library and Job detail: list, filter, Details and Use as input work. Previews do not load in simulated mode, as expected.
>
> Notes:
> 1. seedance-2.6, seedance-2.6-flash, kling-3.0 and kling-2.6 have no displayName, so the console shows the raw ids.
> 2. Kling is missing from PROVIDER_LABELS in formCapabilities.js.
> 3. Kling is not listed locally because AI_GATEWAY_KLING_ENABLED is off, so I could not check its form. Can you check it where Kling is on?
> 4. On this branch, saving a user needs the new migrations (influencer_earnings section); after db:migrate it works.
>
> Next I will run the same check against feature/Flicks-ByteDance-stage-merge.
