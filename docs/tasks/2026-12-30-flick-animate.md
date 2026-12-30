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

## 3. Plan (to confirm)

1. New branch from `feature/Flicks-ByteDance-console-followups`.
2. Step 3, per scene: an Animate action that gets the estimate (Seedance 2.6, first frame = scene still, the scene's motion prompt, the chosen format, scene length), shows the cost, and on confirm starts the video job.
3. Wait: poll the job until it succeeds or fails, with a progress state on the card; stop polling when the page closes.
4. When it succeeds, the scene card plays the new clip (link from the gateway).
5. Step 4: show the animated video(s).
6. Simulated mode only; reuse `AiGatewayService` and the media-link helper, no new services where one exists. Tests for each part.

## 4. To ask in person

| # | Who | Question | Answer |
|---|---|---|---|
| 1 | Pradeep | How does the scene still reach the gateway? It is a file in the music storage, and the gateway only takes a gateway asset or base64. Option A: the frontend downloads the still and sends base64. Option B: the backend accepts the Flick storage path. | ✅ Pradeep 10:58 AM: option A, no backend change. `images: [{ role: 'first_frame', mimeType, data }]`, data = base64. Limits: png, jpeg or webp, max 2 MiB, 64 to 6000 px; shrink a bigger image first (for example a 1280 px jpeg). Prompt = the scene's motion prompt. Check the browser can download the still from its signed link; if blocked, Pradeep fixes it on the backend |
| 2 | Pradeep | Step 4 "show the video": no stitching exists. Show each scene's clip in step 4, or only one? | |
| 3 | Pradeep | Animate one scene at a time, or one "Animate all" with one estimate for all scenes? | |
| 4 | Pradeep | Which settings: resolution, duration (scene length is 10 s), audio on or off? | |
| 5 | Pradeep | Should Flick jobs be tagged (label, source "flick") so they can be told apart from console jobs? | |
