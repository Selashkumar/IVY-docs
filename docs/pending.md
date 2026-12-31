---
title: Pending
sidebar_position: 1
---

# Pending

Everything still open across my task pages, in one place (updated 24 Dec 2026). Task pages link here instead of keeping their own lists. Dated end-of-day summaries on the task pages stay as written: they record what was open on that day.

**Type:** **Task** = part of an assigned task (which one is named). **Additional** = not in any written task; came up in a call, a review, Figma or a finding.

Status key: ⬜ to do · 🔗 needs another engineer · ⏸ later, by decision

## 1. Brands – Storyboard (Task 04)

Page: [Brands – Storyboard](./tasks/2026-12-18-brands-storyboard.md). Done so far: page, edit idea, edit scene (tasks 4–6, sections 14–25), common scene components (section 26), regenerate still pop-up UI (section 28), still preview pop-up (section 29), add / delete / reorder scenes (section 30), Matt's new screens 10–20 (section 32), team handover doc (section 33), backend and front-end hook-up with real credits (sections 38–51), final swap check (section 52), user and developer guides (section 53). Current reference: [user guide](./features/brands-storyboard-user-guide.md) and [developer guide](./features/brands-storyboard-developer-guide.md). The older [review summary](./tasks/2026-12-22-brands-storyboard-review.md) shows the state on 23 Dec.

**Gaps against the written task:** [task page section 55](./tasks/2026-12-18-brands-storyboard.md#55-gaps-against-the-written-task-24-dec).

**Talking to the team:** who to ask what, and how the pages connect: [task page section 54](./tasks/2026-12-18-brands-storyboard.md#54-who-to-talk-to-the-flow-and-what-to-ask-24-dec).

### 1.1 Under Task 04

| # | Item | Figma | Status | Needs |
|---|---|---|---|---|
| 1 | ~~Generate missing stills, per-scene states~~ | – | ➖ Dropped 22 Dec | Not in Matt's Figma; the user's call: only the Storyboard's Figma screens are ours |
| 2 | Still preview pop-up | 05 | ✅ 22 Dec (section 29); since 23 Dec also the player's frame | Me |
| 3 | Add and delete scene | 01 | ✅ 22 Dec (section 30) | Me |
| 4 | Drag and keyboard reorder, saved | 06, 07 | ✅ 22 Dec (section 30); since 23 Dec stills also follow their scenes after a reload (scene ids) | Me |
| 5 | Voice picker | 08 | ⏸ On hold (24 Dec): Vigneshwaran says the pickers take some time; not needed now | Vigneshwaran |
| 6 | Music picker (catalogue, upload) | 09 | ⏸ On hold (24 Dec): as item 5 | Vigneshwaran |
| 7 | Credit estimate, cost before paid actions (regenerate, Make your video and Edit your storyboard? show static design numbers until then: balance 24,940, still 10, video 400) | 01, 10–12, 19, 20 | ✅ 23 Dec: real estimates and balance from the org credit wallet (sections 44, 51). Open: Update scenes uses the `concept_regenerate` price until it has its own | Hemanth (own Update scenes price) |
| 8 | Approved storyboard version and hand-off to Flicks / Edit Suite | – | ⬜ 🔗 | Pradeepraj / team |
| 9 | Next step by workflow (`brands/new-campaign`) | – | ✅ 23 Dec: Santhosh's workflow is merged; the step bar and Make video use `BrandStepBarService` (`nextRoute`, `goNext`); Make video is off while there is no next page. Where it should finally go: item 14 | Me, Santhosh |
| 10 | Final swap: merge everyone's work (16 new commits on `brands/brands-campaign` on 22 Dec), link from the campaign list and Step 2, remove Step 2's old Storyboard parts (scene frames, Generate visuals, large frame view, scene edit and Add / Remove scene), decide what Step 2's Edit panel keeps (section 31) | – | ✅ 24 Dec (section 52): everyone's work merged; Step 2's revision (Pradeepraj, 22–23 Dec) has none of the old Storyboard parts and opens this page from View and edit storyboard and Continue; the campaign list opens a campaign at its step, so it reaches the Storyboard through Step 2. Open: three methods with no callers in `BrandConceptsService` | Me; Pradeepraj (unused methods) |
| 11 | Tests, screenshots to Vernon, delivery (dev URL, demo in the Brands channel) | – | ⬜ Screenshots and demo to Vernon. Tests pass (front end 420, back end 631 on 24 Dec); guides written (section 53) | Me |
| 12 | **Matt's new Figma (22 Dec), section 32:** common summary pop-up; regenerate still 10 → 11 → 12 with Undo (choose view removed); Play storyboard player; Make your video; Edit your storyboard? | 10–20 | ✅ 22–23 Dec, in `brands/brands-campaign` (`113a6a1d7`). Edit your storyboard? built but not wired: entry point (item 14) | Me |
| 13 | Browser check of every new screen, UI review with Santhosh, then the backend work (section 32.5) | – | ✅ 23 Dec browser check and backend (sections 44–51); UI review and corrections ongoing | Me, Santhosh |
| 14 | Where Make video goes; where Edit your storyboard? opens and how a page knows a video exists; Undo placement; player audio (section 32.4) | 19, 20, 12, 13–18 | ⬜ 🔗 | Santhosh, Vernon, Matt |
| 15 | Share the team handover doc and keep its owner and status columns current (section 33) | – | ⬜ When the user shares it | Me |

### 1.2 Additional

| # | Item | Status | Why it is not in the task |
|---|---|---|---|
| 1 | **Flick screens switch to the common components** (section 26) | ⏸ Future | Vernon, 22 Dec: Flick's current UI is outdated and changes to Matt's design. Flick code is being changed on other branches, so it is not touched now |
| 2 | Regenerate still, back end hook-up (front end done 22 Dec, section 32): Regenerate sends the scene and the optional "What should change?" note; the new still shows on the row; the previous still is kept for Undo; Make video starts the video; replace the static credits (`STATIC_BALANCE` 24,940, `STATIC_STILL_CREDITS` 10, `STATIC_VIDEO_CREDITS` 400) with the real cost and balance; redrawing one scene must not hide the other scenes' stills (kept per concept version) | ✅ 23 Dec (sections 44, 51) | User's decision, 21–22 Dec: front end first, the API later |
| 3 | Figma features not in the written task: Update scenes to match · credits, Suggest another hook, voiceover and music on/off switches, Edited badge per scene, "Use this concept" wording (Play storyboard built 23 Dec, section 32) | Update scenes to match (paid) and Suggest another built 23 Dec (user's call, section 47). Others ⬜ 🔗 | Vernon to confirm the rest (section 2.9) |
| 4 | ~~Data not in the API yet: creative direction field, opening scene image, single-scene save by id~~ | ✅ 23 Dec: scenes have ids (`scene_id`, set by the concept rules), Step 2 has the opening scene image, the concept carries `creative_direction`. Single-scene save is not needed: the page saves the whole concept with `base_version` | Pradeepraj (gap list, section 12) |
| 5 | Organisation / brand access (today owner only: campaigns load by owner user, checked 24 Dec) | ⬜ 🔗 | Alwin |
| 6 | Stills after a reorder or delete, once the page is reloaded: the API keeps stills by scene number, so a moved scene shows the still of the scene now at its old number. On the page they follow their scenes until a reload | ✅ 23 Dec: scene ids, and stills follow their scene on save (`sceneHeirs`, section 46) | Was blocked on scene ids (Pradeepraj, gap list section 12) |
| 7 | `BrandConceptsService` (Pradeepraj's file): make `toApi`, `conceptFromApi` and `imageSrc` public (the Storyboard uses them through bracket access); add `storyboard_image` and `update_scenes` to `ConceptQuoteAction`; remove or keep the unused `generateStoryboard`, `generateJingle`, `removeJingle` (all checked 24 Dec) | ⬜ 🔗 | Pradeepraj. Found while building; his file is not edited by me |
| 8 | 3 failing backend tests in `brand-concept-media-api.test.js` ("drawing every scene again varies every scene", two "regenerate removes the old images"). They also fail on `1c8df4a2f`, the commit before the Storyboard work (checked 24 Dec), so they are not from it | ⬜ 🔗 | Pradeepraj (Step 2 media) |
| 9 | Register the Update scenes model (`brandStoryboardSceneUpdateModel.js`) in `db.js`; today the service registers it on first use so the shared model list was not changed | ⬜ | Me, with the owner of `db.js` |
| 10 | One credit number format: the Storyboard shows en-US (100,000), Step 2 shows en-IN (1,00,000) | ⬜ | The user's decision |
| 11 | Field labels: transparent (now) or the Music page's grey label band | ⬜ | The user's decision |
| 12 | Brands imports `requestHash` from the Creators credit guard (`creators/creditGuard`); move it to a shared util if Creators changes it | ⏸ Later | Found in the reuse check (section 48) |
| 13 | Two confirmations of the same paid action sent at the same time can both be charged (found in the 23 Dec review, not re-checked 24 Dec) | ✅ 29 Dec (task page section 81.1): older claim wins, the newer gets 409 | Me |
| 14 | Voiceover on/off saved on the concept (a new field, like `music.included`; Pradeepraj's concept rules) and real voiceover play: today the switch works on the page only and play is off (section 58) | ✅ 29 Dec (section 80): switch saved on the concept (`voiceover.included`), voice plays, expired links refresh | Me, Pradeepraj |
| 15 | **API: Storyboard back end lost in a merge** (Hemanth's `73dce09bf`, 24 Dec): stills by scene id across versions, one-scene regenerate and undo, Update scenes to match, 3 migrations, wallet charging, tests; also Santhosh's and Pradeepraj's changes in the same 16 files. Shows as: only scene 1's still after an edit (section 60) | ✅ 24 Dec: restored by PR #2078 (`2dc192a02`), checked on the local database (section 60.1); Hemanth to confirm ⬜ 🔗 | Me (PR), Hemanth (confirm) |

## 2. Flicks console

Pages: [17 Dec](./tasks/2026-12-17-flicks-console-verification.md), [18 Dec](./tasks/2026-12-18-flicks-console.md), [21 Dec](./tasks/2026-12-21-flicks-console.md), [29 Dec](./tasks/2026-12-29-flicks-console-dev-merge.md), [30 Dec Animate](./tasks/2026-12-30-flick-animate.md).

### 2.1 Under the Flicks console tasks

| # | Item | From | Status | Needs |
|---|---|---|---|---|
| 1 | Answer Pradeep: own jobs only, or all jobs in my labels like Music | 21 Dec | ⬜ | Me |
| 2 | Failed and slow job in the simulated demo | 18 Dec task 2 | ✅ 30 Dec: the simulated provider has prompt tags `[sim:fail]` and `[sim:slow]`; used in the Animate scenes test | Me |
| 3 | Image combination rules from the server's `form` block (today kept in the console: a last frame needs a first frame, frames not mixed with references) | 18 Dec task 7 | ⬜ 🔗 | Pradeep to publish them |
| 4 | Library before/after network evidence with the batch version | 17 Dec 7.1 | ⬜ | Me |

### 2.2 Additional

| # | Item | From | Status |
|---|---|---|---|
| 1 | Secure media auth design with Pradeep (scoped cookie/session instead of a token link), review only | 17 Dec 8.1 | ⬜ |
| 2 | Library paginated metadata contract with Pradeep | 17 Dec 8.2 | ⬜ |
| 3 | Job detail "Open" puts the token link in the address bar (finding F3); raise as a separate item if needed | 17 Dec F3 | ⬜ |

### 2.3 Flick step 3 Animate (30 Dec)

| # | Item | Status | Needs |
|---|---|---|---|
| 1 | PR [ivy-app #1733](https://github.com/IVY-Amplify/ivy-app/pull/1733) (console + Animate scenes) into dev | 🔗 waiting for review | Pradeep, Sami |
| 2 | First real Animate run on dev: one scene only, 5 USD budget | ⬜ after merge | Me with Pradeep |
| 3 | 10 clip starts per hour per person: right for real Flick use? Show the retry time on 429? | ⬜ to ask in person | Pradeep |
| 4 | Move Animate into Flick step 3 and 4 (swap list in the task page section 5), with a local start queue for more than 3 scenes | ⬜ later | Me |
| 5 | Switch ivy-api back to `brands/brands-campaign` | ⬜ | Me |
| 6 | Animate label fix (top-left label, shown by name): PR 1 reverts the direct push (`revert/animate-label-direct-push`), PR 2 brings the fix back reviewed (`feature/Flicks-animate-label-pr`, also has the label-name change, uncommitted); then one-scene real run on dev | ⬜ SK commits the label-name change, publishes both, PR 1 first | Me, Pradeep |
| 7 | Global admins with no assigned label cannot make gateway jobs for other labels (backend access change?) | ⬜ to ask | Pradeep, Vernon |
| 8 | Person-free test scenes (the model refused the man in scene 1): `feature/Flicks-animate-test-scenes`, then PR into dev | 🔗 committed `f3369fa76`, pushed; PR into dev to open and merge | Me |

## 3. Bundle optimization

Page: [Bundle optimization, step 1](./tasks/2026-12-15-bundle-optimization-step1.md). All **Additional** (next steps proposed by me, not assigned yet).

| # | Item | Status |
|---|---|---|
| 1 | Lazy-load the 495 routes in `user.routes.ts` (`loadComponent`): the biggest remaining win | ⬜ |
| 2 | Dynamic `import('xlsx')` at the point of use | ⬜ |
| 3 | Keep one chart library; replace moment / moment-timezone | ⬜ |
| 4 | Use `OnPush` change detection (only 4 of 359 components use it today) | ⬜ |
