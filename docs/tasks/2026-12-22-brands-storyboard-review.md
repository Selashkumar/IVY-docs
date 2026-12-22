---
title: Brands – Task 04 Storyboard, review summary (22 Dec)
---

# Brands – Task 04 Storyboard: review summary

For the UI review. Everything built for the Storyboard page so far, in one place: what the page does, every new and edited file, the services and packages used, tests, and what is still open. Details and decisions per step are on the task page: [Brands – Task 04 Storyboard](./2026-12-18-brands-storyboard.md).

**Branch:** ivy-app `feature/brands-storyboard`, from `brands/brands-campaign` (base `683524d28`). Local only, not pushed.
**API:** no changes. ivy-api `feature/brands-storyboard` has no commits of its own; the page uses the existing concept APIs.
**Packages:** none added. Drag and drop uses `@angular/cdk` (`^21.2.14`), already in `package.json` since 26 Nov.
**Route:** `/brands/step2/:id/storyboard`.

## 1. Commits

| Commit | What |
|---|---|
| `7f5d4f052` | Storyboard page with in-place idea edit |
| `1533b7196` / `e8cdfa749` | Revert, then reapply of the same commit |
| `0e44b417c` | Edit fixes after the browser check (idea saves on blur, switching cards, auto-grow text, length menu) |
| `9579537c9` | Scene parts moved into common components (`shared/scenes`) for the Storyboard and Flick |
| `7a43fc03c` | Still pop-up: preview (Figma 05) and new stills (Figma 04), front end only |
| `2ed74c041` | Add, delete and reorder scenes (Figma 01, 06, 07) |

## 2. What the page does (against Matt's Figma)

| Figma | Built | How it works |
|---|---|---|
| 01 Main page | ✅ | Back to concepts, concept title, step bar (1 Brief · **2 Concepts** · 3 Create · 4 Share), summary line, idea card, Voiceover and Music cards, scenes, + Add scene, footer (Use this concept, Save and finish later) |
| 02 Edit idea | ✅ | Edit in place; each field saves when left ("Saving…", "✓ Saved"); Done closes; a stale concept (409) says to reload |
| 03 Edit scene | ✅ | Same in-place edit per scene: title, length menu (1–90 s), voiceover, on-screen text, visual; one card open at a time |
| 04 New stills pop-up | ✅ front end | Current / New 1 / New 2, Try again, Keep current, Use this still. Drawing and saving new stills wait for the API |
| 05 Still preview pop-up | ✅ front end | Expand button on a still; Regenerate still switches the same pop-up to Figma 04 |
| 06 Dragging a scene | ✅ | Drag by the handle: the row lifts, tilts the way it moves, levels when held; dashed slot; other rows slide. Arrow up / down on the handle does the same by keyboard |
| 07 Scene reordered | ✅ | Numbers update at once; each still moves with its scene; saved as a new concept version |
| 01 Add / delete scene | ✅ | Add: empty 5 s scene at the end, opened to fill in (max 12). Delete: the app's delete confirm; hidden at one scene |
| 08 Voice picker | ⬜ | Waits on voice data (Vigneshwaran) |
| 09 Music picker | ⬜ | Waits on catalogue and upload data (Vigneshwaran) |

**Look:** Matt's wireframes give the layout, fields and order; colours, type and buttons are the IVY dark theme (`_variables.scss`, global `.button`, step bar, footer bar), copied from the Music and Video pages. Nothing new was invented.

## 3. New files

### 3.1 Common scene components (`src/app/shared/scenes/`)

Neutral names so the Flick screens can use them later (Vernon, 22 Dec: Flick's UI changes to Matt's design). Flick code is not touched now.

| Component / file | Selector | Inputs | Outputs | What it is |
|---|---|---|---|---|
| `scene-row/` | `app-scene-row` | `scene`, `position`, `still`, `shape`, `canDelete`, `state` | `editStarted`, `saved`, `done`, `previewRequested`, `regenerateRequested`, `deleteRequested`, `moveRequested` | One scene: handle (drag and arrow keys), still, number and length, texts; Regenerate still, Edit, Delete; edit in place. Drag preview and drop-slot styles live here |
| `scene-still/` | `app-scene-still` | `still`, `shape`, `placeholder`, `label`, `fill`, `expandable` | `expand` | The still box in its shape (9:16, 16:9, 1:1) or a wide 16:9 frame; placeholder "Still N"; expand button |
| `scene-length-menu/` | `app-scene-length-menu` | `seconds`, `buttonId` | `picked` | "Ns ⌄" menu, 1–90 s, the app's action-dropdown look |
| `audio-card/` | `app-audio-card` | `heading`, `kind`, `choice`, `emptyText`, `playing` | `playToggled` | Voiceover / Music card: name, source, play, Change (picker later) |
| `still-dialog/` | `app-still-dialog` | `view` (`StillDialogView`, `mode`: `preview` or `choose`) | `closed`, `retry`, `used`, `regenerate` | One pop-up for Figma 04 and 05, its content picked by `mode`. Closes on ×, Esc, a click outside |
| `in-place-edit.ts` | – (base class) | `state` | `editStarted`, `saved`, `done` | Shared edit-in-place logic for the idea card and the scene row: form, baseline, save on leaving a field, Done |
| `scene.model.ts` | – | – | – | `SceneFields`, `SceneDraft`, `SceneStill`, `StillShape`, `AudioChoice`, `EditState`, `NOT_EDITING`, `SCENE_LIMITS` (API limits), `StillDialogMode`, `StillOption`, `StillDialogView` |
| `_scenes.scss` | – | – | – | Mixins: `scene-card`, `scene-card-title`, `scene-field-base`, `scene-field`, `scene-field-inline` |

### 3.2 Other shared helpers

| File | What it is |
|---|---|
| `src/app/shared/directives/auto-grow-textarea.directive.ts` | `textarea[appAutoGrow]`: a text box grows with its text, no inner scrollbar |
| `src/app/shared/utils/time-format.util.ts` | `formatClock(seconds)` → "m:ss", for lengths and the audio cards |

### 3.3 The Storyboard page (`src/app/users/brands/brand-storyboard/`)

| File | What it is |
|---|---|
| `brand-storyboard.component.*` | The page: loads, one edit at a time, saves, still pop-up, add / delete / move scenes, drag tilt, music play. OnPush |
| `storyboard-idea/` (`app-storyboard-idea`) | The idea card: summary, opening hook, call to action; edit in place (extends `InPlaceEdit`) |
| `brand-storyboard.service.ts` | `load(campaignId)`, `saveIdea`, `saveScene`, `saveScenes`: all four use the existing concept client; the three saves share one private save |
| `brand-storyboard.view.ts` | Pure functions: `toStoryboardView` (view model built once), `toStillDialogView`, `newScene`, `withScenes` (renumbers, moves stills with their scenes, keeps row keys) |
| `brand-storyboard.model.ts` | `StoryboardData`, `SceneView`, `StoryboardView`, `IdeaDraft`, `storyboardUrl` |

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
| `IconheaderComponent`, `IconfooterComponent`, `StepProgressBarComponent`, `LottieLoaderComponent` | Page shell, step bar, loader |
| `pageTitle`, `BRANDS_ROUTES` | Tab title, navigation |
| `@angular/cdk/drag-drop` (`CdkDropList`, `CdkDrag`, `CdkDragHandle`, `moveItemInArray`) | Scene drag and drop |
| Global styles: `_variables.scss` tokens, `.button` (primary, secondary, tertiary), `.grouped-btn` footer bar, `.popup-blk` delete pop-up, action-dropdown mixin | Every part's look |
| Icons in `assets/images`: `x-close.svg`, `regenerate.svg`, `arrow-dn.svg`, `delete.svg` | Buttons |

## 6. API calls (existing, unchanged)

| Call | Used by |
|---|---|
| `GET` campaign concepts (`BrandConceptsService.get`) | Load: finds the selected concept |
| `GET` concept storyboard (stills) | Load: stills per scene, their shape |
| `GET` concept jingle | Load: Music card |
| `PUT` concept with `base_version` | Idea save, scene save, add / delete / reorder (1–12 scenes, renumbered in order by the API) |

## 7. Code rules followed

1. OnPush everywhere; no getters or method calls in templates: view models are built once (`toStoryboardView`, `toStillDialogView`) and labels in `ngOnChanges`.
2. Subscriptions and timers cleaned up on destroy (load, save, playback, drag-tilt timer).
3. One save at a time (idea, scene or list); an Edit pressed during a save opens when it ends.
4. Reusable parts in `shared/` with neutral names; page-only code in the Storyboard folder.
5. Rows keep a page-only key when scenes move, so rows are moved, not redrawn (no flicker).

## 8. Tests

| Spec | Covers |
|---|---|
| `scene-row`, `scene-still`, `scene-length-menu`, `audio-card`, `still-dialog` specs | Each common part's inputs and events |
| `storyboard-idea.component.spec.ts` | Idea edit in place |
| `brand-storyboard.service.spec.ts` | Load, idea / scene / list saves |
| `brand-storyboard.view.spec.ts` | View model, still pop-up data, `withScenes` (renumber, stills, keys) |
| `brand-storyboard.component.spec.ts` | Load states, navigation, music, edit switching, drag tilt |
| `brand-storyboard.page.spec.ts` | The real page with real cards: edit and save, pop-ups, add, delete, move, failed save |
| `time-format.util.spec.ts` | `formatClock` |

Result: all Brands and shared tests **180 of 180** pass; build check (`ngc`) passes.

## 9. Open items

| Item | Waiting on |
|---|---|
| Voice picker, music picker (Figma 08, 09) | Vigneshwaran |
| Credit numbers (Regenerate still · credits, footer estimate, Add credits) | Hemanth |
| Play storyboard, voiceover / music on-off switches, Edited badge, Suggest another hook | Vernon to confirm |
| Regenerate still drawing and saving (pop-up is front end) | API |
| Stills after a reorder and reload (API keeps stills by scene number) | Scene ids, Pradeepraj |
| Remove the old Storyboard parts from Step 2 and link Step 2 to this page; merge the 16 new commits on `brands/brands-campaign` first | Later (user's call, 22 Dec) |

Full list: [Pending](../pending.md).
