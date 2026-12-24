---
title: Brands – Task 04 Storyboard, review summary (updated 23 Dec)
---

# Brands – Task 04 Storyboard: review summary

:::note[Out of date]
This page shows the state on 23 Dec, before the backend hook-up and the component moves. The current branch, route, files, API calls and tests are in the [developer guide](../features/brands-storyboard-developer-guide.md); what the page does is in the [user guide](../features/brands-storyboard-user-guide.md).
:::

For the UI review. Everything built for the Storyboard page, in one place: what the page does, every new and edited file, the services and packages used, tests, and what is still open. Details and decisions per step are on the task page: [Brands – Task 04 Storyboard](./2026-12-18-brands-storyboard.md) (section 32 for Matt's new screens).

**Branch:** ivy-app `feature/brands-storyboard`, from `brands/brands-campaign` (base `683524d28`). Local only, not pushed.
**API:** no changes. The page uses the existing concept APIs.
**Packages:** none added. Drag and drop uses `@angular/cdk` (`^21.2.14`), already in `package.json` since 26 Nov.
**Route:** `/brands/step2/:id/storyboard`.
**Team handover doc (23 Dec):** [Brands Storyboard – shared components and handover](https://claude.ai/artifact/Lsd8so2333D3SdWcBeQDNH): the same parts for the team, with owners, reuse for other screens and change rules.

## 1. Commits

| Commit | What |
|---|---|
| `7f5d4f052` | Storyboard page with in-place idea edit |
| `1533b7196` / `e8cdfa749` | Revert, then reapply of the same commit |
| `0e44b417c` | Edit fixes after the browser check (idea saves on blur, switching cards, auto-grow text, length menu) |
| `9579537c9` | Scene parts moved into common components (`shared/scenes`) for the Storyboard and Flick |
| `7a43fc03c` | Still pop-up: preview (Figma 05) and new stills (Figma 04), front end only |
| `2ed74c041` | Add, delete and reorder scenes (Figma 01, 06, 07) |
| `4795ef691` | Common summary pop-up; regenerate still flow (Figma 10, 11, 12); choose view (Figma 04) removed |
| `eff996894` | Undo on a scene after a new still |
| `c5f999b62` | Play storyboard player (Figma 13–18) inside the still pop-up; shared play button style; design references removed from code comments |
| `23410d83f` | Make your video (Figma 19) from Use this concept |
| `d8431049f` | Edit your storyboard? (Figma 20) pop-up content, not wired yet |

## 2. What the page does (against Matt's Figma)

| Figma | Built | How it works |
|---|---|---|
| 01 Main page | ✅ | Back to concepts, concept title, step bar (1 Brief · **2 Concepts** · 3 Create · 4 Share), summary line, idea card, Voiceover and Music cards, scenes, + Add scene, footer (Use this concept, Save and finish later) |
| 02 Edit idea | ✅ | Edit in place; each field saves when left ("Saving…", "✓ Saved"); Done closes; a stale concept (409) says to reload |
| 03 Edit scene | ✅ | Same in-place edit per scene: title, length menu (1–90 s), voiceover, on-screen text, visual; one card open at a time |
| 04 New stills pop-up | ❌ removed | Replaced by Figma 10–12 (one new still with Undo) |
| 05 Still preview pop-up | ✅ | Expand button on a still; its Regenerate still opens Figma 10 |
| 06 Dragging a scene | ✅ | Drag by the handle: the row lifts, tilts the way it moves, levels when held; dashed slot; other rows slide. Arrow up / down on the handle does the same by keyboard |
| 07 Scene reordered | ✅ | Numbers update at once; each still moves with its scene; saved as a new concept version |
| 01 Add / delete scene | ✅ | Add: empty 5 s scene at the end, opened to fill in (max 12). Delete: the app's delete confirm; hidden at one scene |
| 10 Regenerate still | ✅ front end | Current still, "What should change? (optional)", cost and balance rows, Regenerate · 10 credits, Cancel |
| 11 Regenerating still | ✅ front end | Loader, faded still, Regenerating… (off); cannot be closed while working; 2.5 s front-end wait |
| 12 New still ready | ✅ front end | Tick, still with expand, credits used and balance after, View storyboard; the row then shows **Undo** |
| 13–18 Play storyboard | ✅ | Each scene's still and on-screen text for its length; play / pause, bar sized by scene length, time, Preview only note; end with Replay / Close |
| 19 Make your video | ✅ front end | From Use this concept: concept, storyboard, voiceover, music, cost, balance; Make video goes to Step 3; Back to storyboard closes |
| 20 Edit your storyboard? | ✅ not wired | Content ready; opens from the page with the made video, not known yet |
| 08 Voice picker | ⬜ | Vigneshwaran |
| 09 Music picker | ⬜ | Vigneshwaran |

**Look:** Matt's wireframes give the layout, fields and order; colours, type and buttons are the IVY dark theme (`_variables.scss`, global `.button`, step bar, footer bar), copied from the Music and Video pages. Nothing new was invented.

**Credit numbers:** static placeholders from the design until the backend: one balance 24,940; still 10 credits; video 400 credits (`STATIC_BALANCE`, `STATIC_STILL_CREDITS`, `STATIC_VIDEO_CREDITS` in the page).

## 3. New files

### 3.1 Common scene components (`src/app/shared/scenes/`)

Neutral names so the Flick screens and other Brand Campaign Journey screens can use them. Plain data in, events out; no API calls. Code comments carry no design references (user's rule, 23 Dec).

| Component / file | Selector | Inputs | Outputs | What it is |
|---|---|---|---|---|
| `scene-row/` | `app-scene-row` | `scene`, `position`, `still`, `shape`, `canDelete`, `canUndo`, `state` | `editStarted`, `saved`, `done`, `previewRequested`, `regenerateRequested`, `deleteRequested`, `moveRequested`, `undoRequested` | One scene: handle (drag and arrow keys), still, number and length, texts; Regenerate still, Undo, Edit, Delete; edit in place. Drag preview and drop-slot styles live here |
| `scene-still/` | `app-scene-still` | `still`, `shape`, `placeholder`, `label`, `fill`, `expandable` | `expand` | The still box in its shape (9:16, 16:9, 1:1) or a wide 16:9 frame; placeholder "Still N"; expand button |
| `scene-length-menu/` | `app-scene-length-menu` | `seconds`, `buttonId` | `picked` | "Ns ⌄" menu, 1–90 s, the app's action-dropdown look |
| `audio-card/` | `app-audio-card` | `heading`, `kind`, `choice`, `emptyText`, `playing` | `playToggled` | Voiceover / Music card: name, source, play, Change (picker later) |
| `still-dialog/` | `app-still-dialog` | `view` (`StillDialogView`), `wide`; slots `[stillOverlay]` and default | `regenerate`, `closed` | Still preview (Figma 05), and the frame of the player (13–18). `view.visual: null` hides Visual and Regenerate still. Closes on ×, Esc, a click outside |
| `summary-dialog/` | `app-summary-dialog` | `view` (`SummaryDialogView`) | `confirmed` (typed note), `closed`, `expand` | One confirm pop-up for Figma 10, 11, 12, 19, 20: icon (tick or the app's loader), title, text, optional still and text box, label / value rows (cost bold), two buttons; no closing while busy |
| `storyboard-player/` | `app-storyboard-player` | `view` (`StoryboardPlayerView`) | `closed` | Timing only (one 100 ms timer, cleared on pause, end, close, destroy); draws itself inside `app-still-dialog` (user's review, 23 Dec) |
| `in-place-edit.ts` | – (base class) | `state` | `editStarted`, `saved`, `done` | Shared edit-in-place logic for the idea card and the scene row: form, baseline, save on leaving a field, Done |
| `scene.model.ts` | – | – | – | `SceneFields`, `SceneDraft`, `SceneStill`, `StillShape`, `AudioChoice` (with `source`), `EditState`, `NOT_EDITING`, `SCENE_LIMITS` (1–12 scenes, 1–90 s), `StillDialogView`, `SummaryRow`, `SummaryDialogView`, `PlayerScene`, `StoryboardPlayerView` |
| `_scenes.scss` | – | – | – | Mixins: `scene-card`, `scene-card-title`, `scene-field-base`, `scene-field`, `scene-field-inline`, `scene-dialog-overlay`, `scene-dialog-box`, `scene-dialog-close`, `scene-play-button` |

Removed on 22 Dec with the choose view: `StillDialogMode`, `StillOption`, the still pop-up's `retry` and `used` outputs.

### 3.2 Other shared helpers

| File | What it is |
|---|---|
| `src/app/shared/directives/auto-grow-textarea.directive.ts` | `textarea[appAutoGrow]`: a text box grows with its text, no inner scrollbar |
| `src/app/shared/utils/time-format.util.ts` | `formatClock(seconds)` → "m:ss", for lengths, the audio cards and the player |

### 3.3 The Storyboard page (`src/app/users/brands/brand-storyboard/`)

| File | What it is |
|---|---|
| `brand-storyboard.component.*` | The page: loads, one edit at a time, saves, add / delete / move scenes, drag tilt, still preview, regenerate flow with Undo, player, Make your video, music play. OnPush |
| `storyboard-idea/` (`app-storyboard-idea`) | The idea card: summary, opening hook, call to action; edit in place (extends `InPlaceEdit`) |
| `brand-storyboard.service.ts` | `load(campaignId)`, `saveIdea`, `saveScene`, `saveScenes`: all use the existing concept client; the three saves share one private save |
| `brand-storyboard.view.ts` | Pure functions: `toStoryboardView`, `toStillDialogView`, `toRegenerateView`, `toPlayerView`, `toMakeVideoView`, `toEditStoryboardView`, `newScene`, `withScenes` |
| `brand-storyboard.model.ts` | `StoryboardData`, `SceneView`, `StoryboardView`, `IdeaDraft`, `RegenerateStep`, `Credits`, `storyboardUrl` |

## 4. Existing files edited

| File | Change |
|---|---|
| `src/app/users/user/user.routes.ts` | 1 import + 1 route: `step2/:id/storyboard` → `BrandStoryboardComponent` |

No other existing file was changed (Step 2, Step 3, the shared Brands services and models, Flick: untouched). `src/environments/environment.ts` has a local-only change and is never committed.

## 5. Existing code used as it is

| Existing | Used for |
|---|---|
| `BrandConceptsService` (`get`, `storyboard`, `jingle`, `audioSrc`, `save`) | Reading the selected concept, its stills and jingle; every save (PUT with `base_version`, 409 when stale) |
| `TrackPlaybackService` | Music card plays in the shared bottom player; stops when the page is left |
| `IconheaderComponent`, `IconfooterComponent`, `StepProgressBarComponent`, `LottieLoaderComponent` | Page shell, step bar, page loader, the busy icon in the summary pop-up |
| `pageTitle`, `BRANDS_ROUTES` | Tab title, navigation |
| `@angular/cdk/drag-drop` (`CdkDropList`, `CdkDrag`, `CdkDragHandle`, `moveItemInArray`) | Scene drag and drop |
| Global styles: `_variables.scss` tokens, `.button` (primary, secondary, tertiary), `.grouped-btn` footer bar, `.popup-blk` delete pop-up, action-dropdown mixin, Spark's play button look (`.sd-chip-play`) | Every part's look |
| Icons in `assets/images`: `x-close.svg`, `regenerate.svg`, `arrow-dn.svg`, `delete.svg` | Buttons |

## 6. API calls (existing, unchanged)

| Call | Used by |
|---|---|
| `GET` campaign concepts (`BrandConceptsService.get`) | Load: finds the selected concept |
| `GET` concept storyboard (stills) | Load: stills per scene, their shape |
| `GET` concept jingle | Load: Music card |
| `PUT` concept with `base_version` | Idea save, scene save, add / delete / reorder (1–12 scenes, renumbered in order by the API) |

Regenerate, Undo, credits and Make video make no API call yet (front end only); see [section 32.5](./2026-12-18-brands-storyboard.md).

## 7. Code rules followed

1. OnPush everywhere; no getters or method calls in templates: view models are built once (`to…View` functions) and labels in `ngOnChanges` or on each player tick.
2. Subscriptions and timers cleaned up on destroy (load, save, playback, drag-tilt timer, regenerate wait, player timer).
3. One save at a time (idea, scene or list); an Edit pressed during a save opens when it ends.
4. Reusable parts in `shared/` with neutral names; page-only code in the Storyboard folder; one component per frame, extended with inputs and slots, never copied.
5. Rows keep a page-only key when scenes move, so rows are moved, not redrawn (no flicker); Undo follows the row key.
6. No design-tool, designer or screen-number references in code; they live in these docs.

## 8. Tests

| Spec | Covers |
|---|---|
| `scene-row`, `scene-still`, `scene-length-menu`, `audio-card` specs | Each common part's inputs and events, Undo on the row |
| `still-dialog.component.spec.ts` | Preview, closing, `visual: null` and `wide` for the player |
| `summary-dialog.component.spec.ts` | Rows and bold cost, note sent on confirm, busy (no closing), done with expand |
| `storyboard-player.component.spec.ts` | Scene timing, captions, bar and time, pause / play, end, Replay / Close, timer stopped |
| `storyboard-idea.component.spec.ts` | Idea edit in place |
| `brand-storyboard.service.spec.ts` | Load, idea / scene / list saves |
| `brand-storyboard.view.spec.ts` | View model, still preview, regenerate steps, player, Make your video, Edit your storyboard?, `withScenes` |
| `brand-storyboard.component.spec.ts` | Load states, navigation, music, edit switching, drag tilt, regenerate timer on leave |
| `brand-storyboard.page.spec.ts` | The real page: edit and save, regenerate 10 → 12, Undo after a move, player, Make your video, add, delete, move, failed save |
| `time-format.util.spec.ts` | `formatClock` |

Result: all Brands and shared tests **205 of 205** pass; build check (`ngc`) passes.

## 9. Open items

| Item | Waiting on |
|---|---|
| Voice picker, music picker (Figma 08, 09) | Vigneshwaran |
| Real credit numbers and balance (pop-ups and footer estimate) | Hemanth |
| Where Make video goes; where Edit your storyboard? opens and how a page knows a video exists | Santhosh, Vernon |
| Undo placement on the row; whether the player plays audio | Matt / Vernon |
| Voiceover / music on-off switches, Edited badge, Suggest another hook | Vernon to confirm |
| Regenerate one still with the note, keep the old still for Undo, start the video | Backend (me) |
| Stills after a reorder and reload (API keeps stills by scene number) | Scene ids, Pradeepraj |
| Remove the old Storyboard parts from Step 2 and link Step 2 to this page; merge the new commits on `brands/brands-campaign` first | Later (user's call, 22 Dec) |
| UI review | Santhosh |

Full list: [Pending](../pending.md).
