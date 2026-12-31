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
| 6 | Pradeep | Can the browser download the scene still from its signed link (CORS)? | ✅ Yes, locally (30 Dec): the screen downloaded all three stills and sent them as the first frame; the clips were made. Check again on dev at the first real run |
| 7 | Pradeep | Which code should step 3 be built on? (a) the demo wizard on the console branch, (b) your `feature/seedance-flick` (real projects, scenes from the backend), or (c) Shanmugam's `feature/flick-ai-video`. Does the gateway replace the clip generation in `feature/seedance-flick`? | ✅ 1:02 PM: build on the console branch's demo page and call the gateway (`/estimate`, `/videos`, `/jobs`), not the old Seedance code. Keep the gateway calls in one small service so they can move to the real Flick page later. Not Shanmugam's branch (steps 1–2 only, older). Bringing `feature/seedance-flick` up to date and onto the gateway is phase 2, not now |
| 8 | Pradeep | The gateway allows 10 clip starts per hour and 40 per day per person (`generate` limit, simulated runs count too); SK hit it while testing locally. In Flick a song can have many scenes, and Try again is a new start. Is 10 per hour right for real users, or should Flick scenes have their own limit? Should the screen show when starting is possible again (the 429 has a retry time)? | ⬜ |
| 9 | Pradeep | On dev (after #1733 merged) Animate failed with "Choose a label.": SK's dev account has several gateway labels and Animate sent no labelId. Fix built (section 9): Animate uses the label chosen in the app's top-left selector. OK with you? (Earlier answer was "no labelId".) | ⬜ to confirm (review of PR 2) |
| 10 | Pradeep, Vernon | Global admins and `access_scope=all` users get no labels in the gateway (labelsDb: "adds nothing"). With the top-left label (and later the song's label) they get "You cannot use this label." for labels they are not assigned to. Should global admins be allowed to make jobs for any label? That is a backend access change and needs Vernon's OK | ⬜ |

## 5. Work

**Rule (SK, 30 Dec):** Flicks work is built and tested inside the `/ai-gateway` console, never on the Flick page. The finished code is swapped into the Flick page at the end. (A first version wired straight into `music-flick` was taken out and stashed as "Flick page step 3 wiring (for the final swap)"; the Flick wizard also needs IVY label access, which blocked the browser test.)

Built on the console branch `feature/Flicks-ByteDance-console-followups` (Pradeep: same branch; the first local branch `feature/flick-animate` was never pushed and was dropped). ivy-api on `feature/Flicks-ByteDance-dev-merge` (`ec1deface`) for the test; switch back to `brands/brands-campaign` after. `environment.ts` stays local and is never committed.

| Part | What | Status |
|---|---|---|
| 1 | New console screen **Animate scenes** (`/ai-gateway/animate`): the 3 demo scenes as Flick step 3 cards; Animate per card and Animate all open a price popup (each price, the total); Confirm starts the clips | ✅ built, tests pass, browser test by SK OK (30 Dec) |
| 2 | Wait: poll each job, card shows progress, failed clip with Try again, usage; play the clip when ready | ✅ built, tests pass, browser test by SK OK (30 Dec) |
| 3 | Preview playing each scene's clip one after another (what Flick step 4 will show) | ✅ built, tests pass, browser test by SK OK (30 Dec) |
| 4 | Swap into the Flick page (steps 3 and 4) | ⬜ at the end, when SK says |

### Part 1: what was built

1. `src/app/shared/flick/flick-animate.service.ts`: the one small gateway service. `FLICK_ANIMATE_SETTINGS` (`seedance-2.6-flash`, 480p, 5 s, `adaptive`, no sound) is the only place to change settings. `plan(imageUrl, prompt)` reads the still and gets the estimate; the body carries the estimate token and its own idempotency key. `start(plan)` sends exactly the priced request. No `labelId`.
2. `src/app/shared/flick/scene-frame.ts`: downloads the still, keeps a png/jpeg/webp within 2 MiB and 6000 px as it is, otherwise redraws it as a jpeg of at most 1280 px; returns base64 without the prefix. Errors: "could not be downloaded" (blocked or expired link) and "could not be read".
3. `src/app/shared/flick/demo-scenes.ts`: the 3 demo scenes (storage path of the still, prompt), the same as the Flick wizard's demo. Removed at the swap.
4. `ai-gateway-console/animate-batch.ts`: the price-and-start logic as a plain class (no template), so the Flick page can use it at the swap. Prices and starts 3 at a time; skips scenes already running; an expired price (15 min) is not sent ("Check the price again"); a scene that fails shows its own message; `destroy()` stops everything.
5. `ai-gateway-console/animate.component.*`: the screen, OnPush, no template getters. Uses the Flick style file (as Library and Generate do), so the cards look like Flick step 3. Stills signed in one request (`getMusicFileSignedUrls`, login only). Buttons work only with a known mode (simulated or live) and the Creations Create permission, like Flick it!; otherwise they are off with the reason.
6. Console shell: new header button **Animate scenes** (same Creations Create rule as Usage); route `animate`.
7. Reused: `AiGatewayService`, the console's `errorMessage`, `formatUsd`, `isTerminal`, `gatewayMode`, `generateBlockedState`, the app popup (`popup-blk`), Flick card classes, `app-lottie-loader`.
8. Tests: `scene-frame.spec.ts`, `flick-animate.service.spec.ts`, `animate-batch.spec.ts`, `animate.component.spec.ts`, plus `create-permission.spec.ts` for the new button. Console + Flick + shared: 144/144.

### Swap list (for part 4)

1. Flick step 3: replace the placeholder `regenerateAnimation` with the batch (`AnimateBatch.price`), add Animate all and the popup (stash has a first version).
2. Flick scenes give the batch `image` (signed link) and `videoPrompt`; drop `demo-scenes.ts`.
3. Flick step 4: the clip preview from part 3 (`ClipSequence` from `shared/flick/clip-sequence.ts`; the player markup is the Flick step 4 player).
4. A local start queue: Flick can have more than 3 scenes, and the model runs at most 3 clips at once.
5. Decide with Pradeep whether the console's Animate scenes screen stays (as a test screen) or is removed with `demo-scenes.ts`.

## 6. Console PR into dev (Pradeep 2:17 PM)

**Ask:** the gateway backend is live on dev (`/api/ai-gateway` answers 401 without login), but the console pages are not in ivy-app dev (`/ai-gateway` on the dev site lands on `/dashboard`). Open a PR for `feature/Flicks-ByteDance-console-followups` into ivy-app `dev`; update it from dev first (192 commits behind) and run the tests. Keep building the Animate step on the same branch.

**Dry run (30 Dec, nothing changed):**

1. Console branch: 13 own commits (Pradeep's first console 10 and 15 Dec, then SK's 17 to 29 Dec), 192 behind dev.
2. Merging dev in: **no conflicts** (`git merge-tree`).
3. The branch adds 31 files, all new under `ai-gateway-console`, plus one line in `app.routes.ts` and `shared/api/ai-gateway.service.ts`.
4. dev changed no `package.json`, lock file, `angular.json` or tsconfig since, so no reinstall.

**Plan (confirmed by SK, all done 30 Dec):**

| # | Step | Who |
|---|---|---|
| 1 | Put the uncommitted Animate part 1 aside (stash), switch ivy-app to the console branch | Claude |
| 2 | Merge `origin/dev` into the console branch (merge commit, never a force push) | Claude, SK commits |
| 3 | Type check, console tests, full test run, build | Claude |
| 4 | SK checks `/ai-gateway` in the browser on the merged branch | SK |
| 5 | SK pushes; PR `feature/Flicks-ByteDance-console-followups` into `dev` with the description Claude writes | SK |
| 6 | Bring Animate part 1 back onto the console branch (Pradeep: same branch); the local `feature/flick-animate` branch (never pushed) is dropped | Claude |

## 7. Pradeep's answers on the console screen and the UI (3:53 PM)

1. **Yes, build and test it as the console screen first** (`/ai-gateway/animate`) with the same service, so it moves into Flick step 3 and 4 later. **Do not wait for that move to open the PR:** the frontend must reach dev before real clips can run.
2. **Expected in the UI:**
   1. Total estimate (done in part 1) and a progress line, like "2 of 3 ready".
   2. A clear error on a failed clip, with **Try again**.
   3. Try again uses a **new** idempotency key; a network retry reuses the **same** key.
   4. Animate buttons disabled while a clip runs, to avoid double starts (done in part 1).
   5. `estimateToken` from `/estimate` passed into `/videos` (done in part 1).
   6. Optional: usage against the 5 USD budget (`GET /usage`).
3. **Not needed now:** no model, resolution or length pickers (fixed in the service); no cancel button (no cancel route).
4. **First real run: one scene only**, not all three. Generation is switched **on** in dev; the budget is 5 USD in total.

### Updated plan

| # | Step | Who | Status |
|---|---|---|---|
| 1 | Console branch updated from dev (merge, no conflicts); tsc, console tests 103/103, full suite (same 162 failures as plain dev), build | Claude | ✅ |
| 2 | Browser check of the console on the merged branch | SK | ✅ |
| 3 | Commit the merge, push, PR into `dev` | SK | ✅ pushed; PR [#1733](https://github.com/IVY-Amplify/ivy-app/pull/1733) |
| 4 | Bring Animate part 1 back onto the console branch (stash), browser test, commit | Claude, SK | ✅ merge `c517b0ecb`; parts 1–3 committed by SK in `ebf3c1ba8` and pushed |
| 5 | Part 2: poll each job (10 s, at most 3 running), card states Waiting / Animating / Ready / Failed, progress line "N of M ready", failed clip message with Try again (new price, new key), network retry with the same key, clip plays on the card, usage against 5 USD | Claude, SK tests | ✅ browser-tested by SK 30 Dec; pushed in `ebf3c1ba8` |
| 6 | Part 3: preview playing each scene's clip one after another (Flick step 4) | Claude, SK tests | ✅ browser-tested by SK 30 Dec (local, simulated, with the proxy); pushed in `ebf3c1ba8` |
| 7 | First real run on dev after merge: **one scene only** | SK with Pradeep | ⬜ |
| 8 | Move into Flick step 3 and 4 | later | ⬜ |

### Part 2: what was built (30 Dec)

1. `animate-batch.ts`: after Confirm, every unfinished clip is checked every 10 s (`POLL_MS`, inside the server's 12 reads a minute), 3 at a time, paused while the tab is hidden, stopped when all are finished or the page closes. A check that fails is tried on the next round; an answer for an older job of a scene is ignored. Card fields set once per change: label (Waiting to start, Animating…, Ready, Failed, Being checked), `locked` (running or held for review: no new start), `canTryAgain` (failed), the message (server error text, or "This clip could not be made. No clip was saved.", or the operator note), the clip asset and whether it is a real video. Progress line "N of M ready". `settled` callback when a clip finishes.
2. **Try again** = a new price for that scene, so a new plan and a new idempotency key. **Network retry**: `FlickAnimateService.start` resends once after 2 s with the same body (same key) only when there was no answer; server answers are never resent.
3. Screen: the ready clip replaces the still on its card (video with controls; a simulated result is a placeholder picture); link renewal through the console's `MediaLinksService`, which now has a `changed$` signal so the OnPush screen updates. Progress line and "Used USD x of USD 5.00 budget" (`GET /usage`, refreshed when a clip finishes) under the heading. Animate all leaves out scenes already Ready; a ready scene can be remade with its own Animate.
4. Not done: a local queue to hold starts above 3 running clips. The console has 3 scenes, so at most 3 can run; needed at the move into Flick, where scenes can be added.
5. Simulated test tags (fake provider): `[sim:fail]` in a prompt makes the clip fail; `[sim:slow]` makes it take about 18 s instead of 6.

### Part 3: preview (30 Dec)

1. `src/app/shared/flick/clip-sequence.ts` (new, plain class): plays the ready clips in scene order. A video moves on when it ends; a picture (simulated result) after 5 s, the clip length from the animate settings. Play and Pause (a paused picture keeps the time it has left); after the last clip it goes back to the first and stops. A newly ready clip or a renewed link keeps the clip on screen in place. Timer stopped on destroy.
2. Animate scenes screen: a Preview section under the cards, shown once a clip is ready, in the Flick step 4 player layout (`fl-final`, `fl-player`, from the Flick style file): the clip, a Play/Pause button, "Scene 2 of 3 · title", and a "Ready scenes" panel with the current one marked. A clip that cannot load is skipped while playing; its card shows the link problem and renews the link.
3. Tests: `clip-sequence.spec.ts` (8) and 2 screen tests. Console plus shared Flick: 168/168. Development build complete.
4. Changing a test image: the stills are the `imagePath` values in `src/app/shared/flick/demo-scenes.ts`, signed from storage. Point one at another image in storage (and change its prompt), or replace the file in storage (affects everyone on dev, needs storage access). PNG, JPEG or WebP, at least 64 px; big images are shrunk to a 1280 px JPEG.
5. Local testing notes (30 Dec): clip links are relative (`/api/...`), so local `ng serve` needs a proxy sending `/api` to the backend on port 4000 (local-only file, not in the repo), otherwise the cards say "The preview could not be loaded". The 10-starts-per-hour limit also applies to simulated runs (SK had made 31 starts that day).
6. Part 3 browser test (30 Dec): the start counters in local Redis were cleared first (SK's own local machine, simulated, a test-only step; no code or `.env` change). Preview played the ready clips one after another, Pause and the return to the start worked.
7. Animate pushed in commit ebf3c1ba8 (message entered by mistake, already pushed, explained in the PR). Full suite with Animate: 3244 tests, 163 failures (162 distinct names, same count as dev), none in console or Flick code. PR into dev: ivy-app #1733 (opened by SK 30 Dec); review request posted in the Flicks group.

## 8. Status at the end of 30 Dec

| # | Item | Status |
|---|---|---|
| 1 | Console branch updated from dev (merge `c517b0ecb`, no conflicts) | ✅ pushed |
| 2 | Animate scenes parts 1–3 (price popup, follow each clip, Try again, usage, Preview) | ✅ browser-tested, pushed in `ebf3c1ba8` |
| 3 | PR into dev: [ivy-app #1733](https://github.com/IVY-Amplify/ivy-app/pull/1733), review asked from Pradeep and Sami in the Flicks group | ✅ merged into dev |
| 4 | Checks: tsc clean; console and Flick tests 168/168; full suite 3244 tests, 163 failures from 162 distinct names, same count as plain dev, none in console or Flick code; development build OK | ✅ |
| 5 | Label fix (section 9): Animate uses the label chosen in the top-left selector and shows its name | 🟡 built and tested; PR 1 (revert) and PR 2 (fix) to publish, PR 1 first |
| 6 | First real run on dev after the label fix is merged: one label, one scene only, within the 5 USD budget | ⬜ after PR 2 |
| 7 | Pradeep: the 10 starts per hour limit for real Flick use (row 8 in section 4); Pradeep and Vernon: global admins and labels (row 10) | ⬜ to ask in person |
| 8 | Move into Flick step 3 and 4 (swap list in section 5; stash "Flick page step 3 wiring (for the final swap)") | ⬜ later |
| 9 | Switch ivy-api back to `brands/brands-campaign` (now on `feature/Flicks-ByteDance-dev-merge`) | ⬜ SK |

### Local testing (how it was done)

1. ivy-api with the simulated provider in the local `.env`; ivy-app `environment.ts` pointing at the local backend (never committed).
2. `ng serve --port 3200 --proxy-config <local proxy file>`: the proxy sends `/api` to `http://localhost:4000` and drops the `/api` prefix, so the relative clip links load. The file is kept outside the repo.
3. Test tags in a prompt: `[sim:fail]` (clip fails), `[sim:slow]` (takes about 18 s).
4. When the start limit is hit (429 with `Retry-After`), wait, or on the own local machine clear the own `aigw:rl:generate:*` counters in the local Redis (a script that refuses to run when Redis is not local). Never on a shared Redis, and the limit itself is not changed.

## 9. Label fix (30 Dec, after #1733 merged)

**Problem on dev:** Animate showed "Choose a label." in the price popup. The gateway's `chooseLabel` refuses a job without a `labelId` when the user has more than one gateway label (0 labels: personal job; 1: that label). SK's local account had at most one, so it worked locally.

**How the gateway decides the labels:** labels the user owns or is assigned to, plus everything under them, at most 500. Global admin and `access_scope=all` add nothing (row 10).

**Fix (SK's decision: use the app's top-left label selector, as every screen does):** branch `feature/Flicks-animate-label` from dev (`2a8850d37`), uncommitted for SK's review.

1. `src/app/shared/flick/flick-label.ts` (new): one rule. A label chosen in the top-left selector (`label:<id>`, or an organisation's `org:<id>`, read with `CommonServiceService.getSelectedOrganisationId()`) is used. With "All" or a partial organisation: 0 or 1 gateway labels, the server decides; several, Animate is off with "Choose one label in the top-left selector to animate."
2. `FlickAnimateService.plan(image, prompt, labelId)` sends the label in the price, so the same label is in the start (the gateway's request hash includes it).
3. `AnimateBatch.price(list, labelId)`; "Check the price again" keeps the label.
4. Screen: "Label: <name>" under the heading and in the price popup (the name, never the id; see point 12). Registers with the app's `LabelSwitchService`, so a switch in the top-left selector keeps the screen open, moves Animate to the new label, and closes an open price popup (a price is for one label). Running clips carry on.
5. Checks: tsc clean; console and Flick tests 177/177 (new: label rule 3, service 1, batch 1, screen 4); development build OK.
6. At the move into Flick: the label comes from the song's own label, not the selector.
7. Full-flow check (30 Dec): new `animate-flow.spec.ts` runs the real screen, batch, Flick service, gateway service and HTTP layer with the server answers faked as dev gives them: label chosen, price with `labelId`, Confirm, start with the same label, price token and a key, job checked every 10 s until ready, usage refreshed, clip link, clip on the card and in the Preview, no more checks after; "All" with several labels sends nothing; a refused label (403) shows "You cannot animate for this label. Choose another label in the top-left selector." and starts nothing.
8. Checks after the full-flow test: tsc clean, console and Flick tests 180/180, full suite 163 failures from the same 162 test names as dev (no new ones, none in console or Flick), development build OK. PR description written; SK commits, pushes and opens the PR into dev.
9. Noticed: on local (frontend 3200, backend 4000) the "Try again in N minutes" text cannot show, because the browser does not let the page read `Retry-After` from another origin unless the backend exposes it. On dev (same address) it may work; not changed.
10. **Pushed to dev without a PR (30 Dec, by mistake):** the branch was created from `origin/dev` with tracking, so GitHub Desktop's push went to `dev`. Dev now has `41d315468` (the label fix, 10 files, no `environment.ts`) and SK's merge `ebb92867b`; nothing overwritten, no force push. Tracking removed (`git branch --unset-upstream`). SK tells Pradeep and asks him to review the commit on dev; a revert PR if he wants it out. Lesson: create feature branches with `--no-track` (or push them under their own name).
11. **Putting it right (SK's decision: revert, then a proper PR):** branch `revert/animate-label-direct-push` from dev with one revert commit `da38e8d71` (code identical to dev before the push, `805923f80`) is PR 1 into dev. Branch `feature/Flicks-animate-label-pr` from the revert branch with a fresh copy of the fix `65ab7c60e` (cherry-pick, so it is not seen as already merged; code identical to the tested fix) is PR 2 into dev, opened after PR 1 is merged. Both branches without tracking; SK publishes them.

12. Label line shows the name, never the id (30 Dec): the name is taken from the gateway labels, then the top-left selector's organisations (`getStoredOrganisationOptions`, `label_name` then `name`), then its stored `labels` list; with no name the line is hidden. Console and Flick tests 184/184. On `feature/Flicks-animate-label-pr`, uncommitted.
13. One message for a shared refusal (30 Dec): when every scene is refused for the same reason (for example a label the gateway does not allow), the price popup shows the message once, with no scene rows and no "Total USD 0.00"; different reasons stay on their own rows. Seen locally with "Meet Music Creations": SK's all-access login sees every organisation in the selector, but the gateway only allows assigned labels (row 10). Console and Flick tests 186/186. On `feature/Flicks-animate-label-pr`, uncommitted.

## 10. Test scenes without a person (31 Dec)

1. **Problem:** on dev, Animate scene 1 failed with "The request was declined by the content rules. Change the prompt or the images and try again." Cost USD 0.00. The test still showed a man, and the prompt asked to use him as "the exact protagonist". The video model refuses a real person as the character, so both the still and the prompt had to change.
2. **New stills:** three drawn, person-free 1280x720 png stills, shipped with the app in `src/assets/images/flick/animate-test/` (road at dusk, wet street at twilight with a parked bicycle, golden-hour field with one tree). The browser reads the still itself and sends it as the first frame, so no storage upload or storage access is needed. Drawn by a small local script (Node only, no packages).
3. **New prompts:** each describes only the place, the camera move and the motion (light, wind, rain, mist), and ends with "no people". In `src/app/shared/flick/demo-scenes.ts`.
4. **Screen:** the console shows the bundled stills directly; the still signing, the "Loading scenes" loader and the "could not be loaded" message are gone. The Flick page and its own demo scenes are not changed (swapped at the end, as planned).
5. **Tests:** new `demo-scenes.spec.ts` (three bundled stills; no prompt mentions a person). The full-flow test now reads the real bundled still and checks it is sent as png. Console and Flick tests 188/188; type check clean; dev build OK and includes the three stills.
6. **Branch:** `feature/Flicks-animate-test-scenes` from `origin/dev`, no tracking, in a separate folder `ivy-app-scenes` (so the Brands work in `ivy-app` is untouched). Local test on http://localhost:3201 (own login). Uncommitted; SK tests, commits, publishes and opens a PR into dev.
7. **Browser check and commit (31 Dec):** the three stills and prompts show on the Animate screen (port 3200). The red "could not confirm the generation service" line was the local backend being on a Brands branch without the gateway; switched ivy-api to `dev`. Committed `f3369fa76` (no `environment.ts`), pushed `feature/Flicks-animate-test-scenes`; merges cleanly with dev. PR into dev opened by SK.
