---
title: Brands Storyboard – developer guide
sidebar_position: 2
---

# Brands Storyboard: developer guide

How the Storyboard page is built, front end and back end, for anyone changing it. For how a brand uses it, see the [user guide](./brands-storyboard-user-guide.md). Step-by-step decisions are on the task page: [Brands – Task 04 Storyboard](../tasks/2026-12-18-brands-storyboard.md).

## Overview

| | |
| --- | --- |
| **Route** | `/brands/storyboard/:id/:conceptId` (`user.routes.ts`); URL helper `storyboardUrl()` in `brand-storyboard.model.ts` |
| **Opened from** | Step 2 (Creative concepts): **View and edit storyboard** and **Continue** (`BrandStep2Component.openStoryboard`) |
| **Branches** | Both repos: `brands/brands-campaign` |
| **Data** | No storyboard table. The page reads and saves the existing concept (with versions) and its media records |
| **Packages** | None added. Drag and drop uses `@angular/cdk`, already in the project |

## Front end (ivy-app)

### Files

**Page** (`src/app/users/brands/brand-storyboard/`)

| File | What it does |
| ---- | ------------ |
| `brand-storyboard.component.ts/.html/.scss` | The page: idea, audio cards, scene list, pop-ups, footer. OnPush; every subscription and timer cleared in `ngOnDestroy` |
| `brand-storyboard.service.ts` | `BrandStoryboardService`, all HTTP for the page (below) |
| `brand-storyboard.view.ts` | Pure functions that build view objects once per change (`toStoryboardView`, `toRegenerateView`, `toMakeVideoView`, `toStillPreviewView`, …). No template getters |
| `brand-storyboard.model.ts` | Page types (`StoryboardData`, `StoryboardView`, `RegenerateState`, `StoryboardQuoteAction`), `INSTRUCTION_MAX` (500), `storyboardUrl` |
| `storyboard-idea/` | `app-storyboard-idea`: the idea card (Idea, Opening hook, Call to action, Suggest another, Update scenes to match) |

**Common components** (`src/app/components/newcomponents/`). Plain inputs in, events out; no Brands services inside.

| Component | Use |
| --------- | --- |
| `app-media-edit-row` | One scene row: view and in-place edit, still, Generate / Regenerate still, Undo, delete, drag handle (Up / Down keys) |
| `app-image-viewer` | One component for a still. `mode`: `frame` (in a row), `preview` (large pop-up), `slideshow` (Play storyboard). `size`: `auto`, `large`, `medium`, `small`, `fill`. Outputs `expand`, `regenerate`, `closed` |
| `app-confirm-summary-dialog` | Every confirm / working / done pop-up (regenerate, Update scenes, Make your video, Edit your storyboard?), built from a `ConfirmSummaryDialogView` |
| `app-duration-dropdown` | Scene length, 1–90 seconds |
| `app-audio-waveform` | A track's waveform with its real levels. Look by input: left out, the wave as sharp spikes (loudness per slice, RMS, 16384 slices; `spikePath`: local average plus each point's difference ×3, so small spikes differ; one point per screen pixel, redrawn on resize, the pattern as a wave until read; no music: a single flat line, in both looks); `boxes`, 96 small boxes (`AudioPeaksService` decodes the file once, Cloud Storage or our API only, cached, with Clips' `extractPeaks`; `boxLevels` per box; the earlier box pattern until read). Played part in sparkle and playhead (boxes drawn once, `<use>` with clip paths), hover preview with time, click / drag to seek, keyboard slider (`role="slider"`, `aria-valuetext`). Inputs `src`, `progress`, `duration`, `disabled`, `label`, `boxes`, `color` (`'green'` default, or `'pink'`, the Clips pink), `playhead` (line at the played end, hidden by default); outputs `seek` (0–1), `togglePlay`, `durationFound`. Plays nothing itself |
| `app-audio-card` | Voiceover and Music cards; on/off checkbox (the global Brands `.cbx-wrap` checkbox; `on`, `switchBusy` in, `switched` out; `changeRequested` out when Change is clicked, not handled until the picker is ready; the page saves music as `music.included` with `saveMusic`, voiceover on the page only); uses `app-audio-waveform color="pink"` (the wave look; seek before load: starts, then jumps once the length is known), Change as the global `button secondary sm` (pink on hover) sized as a small pill, a 34px tall wave, the Listen chip's play / pause / loading icons, a full-width waveform, "0:12 / 0:30" time. Plays its own track in the card through `TrackPlaybackService.toggle` (the app's one audio engine, without the bottom bar): played bars fill in sparkle green; it stops the old track when the choice changes and stops on destroy |

**Shared helpers**

| Path | What it holds |
| ---- | ------------- |
| `src/app/shared/scenes/scene.model.ts` | Scene and component view types, `SCENE_LIMITS` (same limits as the API's `conceptRules`) |
| `src/app/shared/scenes/_scenes.scss` | Shared scene styles and dialog mixins |
| `src/app/shared/scenes/in-place-edit.ts` | Base for in-place edit forms |
| `src/app/shared/scenes/drag-tilt/` | Drag motion (`drag-motion.ts`) and `appDragTilt` directive |
| `src/app/shared/directives/auto-grow-textarea.directive.ts` | `appAutoGrow` |
| `src/app/shared/utils/time-format.util.ts` | `formatClock` and friends |

### Services used (existing, not copied)

| Service | Used for |
| ------- | -------- |
| `BrandConceptsService` | `get`, `save` (every edit, add, delete, reorder), `refine` (Suggest another), `quote`, `storyboard`, `jingle`. The page also uses its private `toApi` / `conceptFromApi` through bracket access, until they are made public |
| `BrandStepBarService` | Step bar, Make video's next step (`nextRoute`, `goNext`) |
| `CreditBalanceService` | `refresh()` after every paid action, so the header balance updates |
| `TrackPlaybackService` | Used by `app-audio-card` only (`toggle`, not `playInBar`), so the jingle plays in the card; the page has no playback code |
| `userFacingError` util | Error text from API errors |

### HTTP calls (`BrandStoryboardService`)

Base: `${environment.baseUrl}/brands/campaigns/:campaignId/concepts/:conceptId`

| Method | Path | Body | Use |
| ------ | ---- | ---- | --- |
| GET | `/storyboard` | – | Stills (frames with scene ids, status, `can_undo`). Polled while a still is drawing |
| POST | `/storyboard` | `scene_ids: [id]`, `instruction?`, `cost_ack.total_credits`, `idempotency_key` | Draw / redraw one still. Returns 202, then poll |
| POST | `/storyboard/:sceneId/undo` | – | Bring back the previous still |
| POST | `/update-scenes` | `concept` (same body as a save), `cost_ack`, `idempotency_key` | Paid scene rewrite |
| GET | `.../concepts/quote?action=` | – | Estimate and balance: `storyboard_image`, `update_scenes`, `video_estimate` |

### Paid action flow (front end)

1. Open the pop-up: get a quote and make a new idempotency key.
2. On confirm, send the amount seen (`cost_ack.total_credits`) and the key.
3. On **402**, **409** or **502**, quote again with a **new key**: the old key is used up or the price changed. A lost connection or **503** keeps the key, so a retry can never charge twice.
4. Call `CreditBalanceService.refresh()` when the action starts, when a still is drawn or fails, after Update scenes succeeds, and after its refunded 502.

## Back end (ivy-api)

### Routes

`src/router/brands/brandConceptRoute.js`, under `/brands/campaigns/:campaignId/concepts`, all `authenticate`:

| Route | Controller |
| ----- | ---------- |
| `GET /quote` | `quote` |
| `GET /:conceptId/storyboard` | `storyboard` |
| `POST /:conceptId/storyboard` | `generateStoryboard` |
| `POST /:conceptId/storyboard/:sceneId/undo` | `undoStill` |
| `POST /:conceptId/update-scenes` | `updateScenes` |

### Files

| File | What it does |
| ---- | ------------ |
| `src/service/brands/media/mediaService.js` | One-scene stills: `startPaidStill`, `undoStill`, `framePicks`, `sceneHeirs` (stills follow their scene after a save), `refundFailedStills`, `settleDrawnStills`. Scene ids are Crockford ULIDs (`SCENE_ID_RE`) |
| `src/service/brands/storyboard/updateScenesService.js` | Update scenes to match: refine with a fixed instruction, then save as a new concept version. Replays by key hash; `failAndRefund`; `sweepStale` |
| `src/model/brandStoryboardSceneUpdateModel.js` | One row per Update scenes request. Registered lazily in the service, not in `db.js` |
| `src/service/brands/concepts/conceptCredits.js` | Actions `storyboard_image` and `update_scenes`; `WALLET_OPERATION` maps them to the org wallet operations `storyboard_image` and `concept_regenerate` |

### Credits

Paid actions follow the same order as concepts:
1. Quote.
2. The client confirms the amount, plus a key.
3. Claim, then charge (reserve in the org wallet), then run.
4. On success, settle. On failure, refund once; the refund is claimed by a conditional update, so it can't run twice.

Status codes:

| Code | Meaning |
| ---- | ------- |
| 402 | Not enough credits |
| 409 | Price changed or key reused |
| 422 | Invalid request |
| 502 | Generation failed (refunded) |
| 503 | Not set up |

Prices come from `amplify_operation_pricing` (Hemanth's `operationPricingService`). Update scenes uses `concept_regenerate` until it has its own price.

### Migrations

| Migration | Adds |
| --------- | ---- |
| `20261223120000-brand-concept-media-undone-at` | `undone_at` on concept media (Undo) |
| `20261223130000-brand-concept-media-refund-and-key` | Refund state and credit key on concept media (refund once, no double charge) |
| `20261223140000-brand-storyboard-scene-updates` | Table for Update scenes requests (replay and refund) |

### Settings (names only; values stay in your own `.env`)

| Name | Use |
| ---- | --- |
| `BRANDS_STORYBOARD_PROVIDER` | `stub` draws placeholder stills locally, with no paid calls |
| `BRANDS_STORYBOARD_STUB_DELAY_MS` | Stub drawing delay |
| `BRANDS_CREDITS_PROVIDER` | `dev` uses local prices instead of the org wallet |
| `BRANDS_STORYBOARD_IMAGE_CREDITS`, `BRANDS_STORYBOARD_UPDATE_SCENES_CREDITS` | Dev prices (15, 20) |
| `OPENAI_API_KEY` and model | Needed for Suggest another and Update scenes. Without them the API answers 503 "Concept writing isn't set up yet." |

## Run and test locally

1. Pull `brands/brands-campaign` in both repos.
2. In ivy-api, run `npx sequelize-cli db:migrate`.
3. Start the API and the app. Open a campaign at Creative concepts, then **View and edit storyboard**.
4. Front-end tests: `npx ng test --watch=false --browsers=ChromeHeadless --include='src/app/users/brands/**/*.spec.ts' --include='src/app/components/newcomponents/**/*.spec.ts' --include='src/app/shared/**/*.spec.ts'` (420 pass on 23 Dec).
5. Back-end tests: `npx jest __tests__/unit/brand` (630 pass on 23 Dec). The 3 failures are known and not from this work. Main files: `brand-concept-media-api.test.js`, `brand-storyboard-update-scenes.test.js`; fake DB in `__tests__/mocks/brandsFakeDb.js`.

## Rules for changing it

1. Reuse first: existing buttons (`.button`, `.secondary`, `a.quaternary`), form fields (`app-input-field`, `app-field-wrapper`) and services. New common parts go in `components/newcomponents/<name>/`. See [Working rules](../working-rules.md).
2. Inputs, colours and fonts match the Music and Video pages. Follow `UI_GUIDELINES.md`: 8px grid, 4px radius, dark theme tokens.
3. Build view objects in `brand-storyboard.view.ts`, never with template getters. OnPush; clean up subscriptions and timers.
4. One pop-up component (`app-confirm-summary-dialog`) and one image component (`app-image-viewer`): extend them with inputs instead of adding new ones.
5. Every paid action uses quote, confirm and key, and refreshes the header balance.

## Open items

1. **Pradeepraj:**
   - make `toApi`, `conceptFromApi` and `imageSrc` public;
   - add `storyboard_image` and `update_scenes` to `ConceptQuoteAction`;
   - decide on the unused `generateStoryboard`, `generateJingle` and `removeJingle`.
2. **Hemanth:** an own price for Update scenes.
3. **Santhosh, Vernon:** where Make your video goes, and where Edit your storyboard? opens.
4. **Vigneshwaran:** voice and music pickers.
5. Register the Update scenes model in `db.js`.

Full list: [Pending](../pending.md).
