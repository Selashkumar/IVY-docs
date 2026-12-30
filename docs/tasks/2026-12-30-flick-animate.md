---
title: Flick step 3 – Animate scenes with Seedance 2.6 (30 Dec)
---

# Flick step 3 – Animate scenes with Seedance 2.6

**Date:** 2026-12-30 · **Area:** Music › Flick wizard (`/music/:id/flick`) · **Follows:** [Flicks console 29 Dec](./2026-12-29-flicks-console-dev-merge.md)

Status key: ⬜ to do · 🟡 in progress · ✅ done · ❌ blocked · 🔗 waiting on another engineer

## 1. The ask (Pradeep, 30 Dec 10:36 AM)

Vernon confirmed: animate each scene image into a video with Seedance 2.6. Build it in simulated mode first ($0):

1. Show the estimated cost.
2. Start the video from the scene image.
3. Wait until it is ready.
4. Show the video in step 4.

Pradeep will say when the backend part is ready.

## 2. What exists today (code read 30 Dec)

1. **Flick wizard:** `src/app/users/Detials-page/music-flick/` (built by Santhosh and Saminathan in Oct; no recent work on any branch). Four steps: Describe, Review scenes, Animate scenes, Review final video. All four run on demo data: three fixed scenes whose stills and clips are files in storage under `flick/demo`, signed with `getMusicFileSignedUrls`. The Animate and render buttons are empty placeholders (`regenerateAnimation`, `createFinalVideo`).
2. **Step 3 today:** each scene card plays its demo clip with the still as poster. Step 4 plays one demo final video.
3. **Gateway on the frontend:** `AiGatewayService` (estimate, videos, jobs/:id, asset links) and the media-link helper exist only on the console branch `feature/Flicks-ByteDance-console-followups`, not on dev yet. Reusing them means branching from the console branch.
4. **Gateway input images:** a video's first frame must be either a gateway asset (`sourceAssetId`) or uploaded base64 (`data` + `mimeType`). External URLs are refused. The Flick scene still is a file in the music storage, which is neither.
5. **Seedance 2.6** takes a first frame (plus last frame and references), 4 to 30 s, 720p/1080p/4k.

6. **Earlier Flick branches, not merged anywhere (found 30 Dec before building):**
   1. `feature/seedance-flick` (Pradeep, 30 Nov), in both ivy-app and ivy-api. ivy-app: real Flick project wiring in the music-flick page (scenes, stills, clips and final video from the backend, through short-lived links), scene actions, project and scene editor pages, about 7,900 lines with tests. ivy-api: Seedance clip generation, stitching, storage, media links, scene regenerate/cancel/move/duplicate.
   2. `feature/flick-ai-video` (Shanmugam, 27 Nov), in both repos: steps 1 and 2 against `/productlist/.../flick/projects` (create project, poll, edit prompt, regenerate, duplicate, delete, reorder scenes).
   3. dev, stage, main and the console branch still have only the demo wizard. Building step 3 on the demo scenes would not fit either branch, so the base is a question for Pradeep (row 7 below).

## 3. Plan (confirmed with Pradeep 12:37 PM)

1. New branch from `feature/Flicks-ByteDance-console-followups`.
2. Step 3 has one **Animate** button per scene and one **Animate all** button. Before anything starts, show the total estimated cost (`POST /estimate`, one per scene, added up), and start only after the user confirms.
3. Request per scene: model `seedance-2.6-flash`, `aspectRatio: 'adaptive'`, first frame = the scene still as base64 (shrunk to a jpeg about 1280 px if over 2 MiB), prompt = the scene's motion prompt, sound off. No `labelId` (that is the record label and controls who sees usage).
4. Settings sit in one constant so they are easy to change. Test values: **480p, 5 s** (about 0.25 USD per scene). Later: 720p, 10 s (about 1 USD per scene).
5. Wait: poll the job until it succeeds or fails, show progress on the card, and stop polling when the page closes. The model allows at most 3 jobs at once (individual limit), so Animate all starts at most 3 at a time.
6. When a job succeeds, the scene card plays the new clip (link from the gateway).
7. Step 4 plays each scene's clip one after another. Joining them into one video is a later step.
8. Simulated mode only ($0); real clips start once Sami deploys to dev and Pradeep switches generation on. Dev budget is 5 USD in total. Reuse `AiGatewayService` and the media-link helper. Tests for each part.

## 4. To ask in person

| # | Who | Question | Answer |
|---|---|---|---|
| 1 | Pradeep | How does the scene still reach the gateway? It is a file in the music storage, and the gateway only takes a gateway asset or base64. Option A: the frontend downloads the still and sends base64. Option B: the backend accepts the Flick storage path. | ✅ Pradeep 10:58 AM: option A, no backend change. `images: [{ role: 'first_frame', mimeType, data }]`, data = base64. Limits: png, jpeg or webp, max 2 MiB, 64 to 6000 px; shrink a bigger image first (for example a 1280 px jpeg). Prompt = the scene's motion prompt. Check the browser can download the still from its signed link; if blocked, Pradeep fixes it on the backend |
| 2 | Pradeep | Step 4 "show the video": no stitching exists. Show each scene's clip in step 4, or only one? | ✅ 12:37 PM: each scene's clip one after another; joining into one video is a later step |
| 3 | Pradeep | Animate one scene at a time, or one "Animate all" with one estimate for all scenes? | ✅ 12:37 PM: both, one Animate per scene and Animate all; show the total estimated cost (`POST /estimate`) before it starts |
| 4 | Pradeep | Which settings: resolution, duration (scene length is 10 s), audio on or off? | ✅ 12:37 PM: dev budget is 5 USD in total; 720p / 10 s is about 1 USD per scene. Make resolution and duration easy to change; test at 480p / 5 s (about 0.25 USD per scene). Sound off. Model `seedance-2.6-flash`, `aspectRatio: 'adaptive'` |
| 5 | Pradeep | Should Flick jobs be tagged (label, source "flick") so they can be told apart from console jobs? | ✅ 12:37 PM: do not use `labelId` (record label, controls who sees usage). No tag field today; Pradeep can add `source: "flick"` if needed. Not needed for now |
| 6 | Pradeep | Can the browser download the scene still from its signed link (CORS)? | ⬜ check to run by SK |
| 7 | Pradeep | Which code should step 3 be built on? (a) the demo wizard on the console branch, (b) your `feature/seedance-flick` (real projects, scenes from the backend), or (c) Shanmugam's `feature/flick-ai-video`. Does the gateway replace the clip generation in `feature/seedance-flick`? | ✅ 1:02 PM: build on the console branch's demo page and call the gateway (`/estimate`, `/videos`, `/jobs`), not the old Seedance code. Keep the gateway calls in one small service so they can move to the real Flick page later. Not Shanmugam's branch (steps 1–2 only, older). Bringing `feature/seedance-flick` up to date and onto the gateway is phase 2, not now |

## 5. Work

Branch `feature/flick-animate` from `feature/Flicks-ByteDance-console-followups` (`4b9ef9fd5`), built in a separate worktree first, then moved into `ivy-app` for the browser test (the Storyboard work was already committed). ivy-api switched to `feature/Flicks-ByteDance-dev-merge` (`ec1deface`) for the test. `environment.ts` stays local and is never committed.

| Part | What | Status |
|---|---|---|
| 1 | Price and start: Animate per scene and Animate all open a price popup (each scene's price, the total); Confirm starts the clips | 🟡 built, 134/134 tests, build OK; browser test by SK to do |
| 2 | Wait: poll each job, card shows progress, at most 3 clips running; play the clip when ready | ⬜ |
| 3 | Step 4 plays each scene's clip one after another | ⬜ |

### Part 1: what was built

1. `src/app/shared/flick/flick-animate.service.ts`: the one small service. `FLICK_ANIMATE_SETTINGS` (`seedance-2.6-flash`, 480p, 5 s, `adaptive`, no sound) is the only place to change settings. `plan(imageUrl, prompt)` reads the still and gets the estimate; the body carries the estimate token and its own idempotency key. `start(plan)` sends exactly the priced request. No `labelId`.
2. `src/app/shared/flick/scene-frame.ts`: downloads the still, keeps a png/jpeg/webp within 2 MiB and 6000 px as it is, otherwise redraws it as a jpeg of at most 1280 px; returns base64 without the prefix. Errors: "could not be downloaded" (blocked or expired link) and "could not be read".
3. Flick page step 3: the card button is now **Animate** (disabled while that scene's clip runs); **Animate all** in the bottom bar skips scenes already running. The app's confirm popup lists each scene's price or why it cannot be animated (image not loaded, no prompt, download blocked, gateway message), the total, and **Confirm and animate**. Pricing and starting run 3 at a time. An expired price (15 min) is not sent; the popup offers **Check the price again**. After Confirm the card's time line shows the job state ("Waiting to start", "Animating…"). Cancel and leaving the page stop pricing.
4. Reused: `AiGatewayService`, the console's `errorMessage`, `formatUsd` and `isTerminal`, the app popup (`popup-blk`).
5. Tests: `scene-frame.spec.ts`, `flick-animate.service.spec.ts`, `music-flick-animate.spec.ts` (31 Flick tests with the existing signing spec; 134 with the console).
