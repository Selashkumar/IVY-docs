---
title: Brands – Task 04 Storyboard page (from 18 Dec)
---

# Brands – Task 04: Storyboard page

**Assigned:** 18 Dec 2026, 10:24 AM, by Vernon (Brands Slack) · **Area:** IVY Amplify → Brands → Concepts stage · **Repos:** ivy-app (page), ivy-api (concept/scene APIs)

**Branch:** `feature/brands-storyboard` in ivy-app and ivy-api, from `brands/brands-campaign` (Alwin, engineers' group). Local only.

**Status (23 Dec):** 🟡 Front end of every Storyboard screen built (Matt's first set 01–07 and new set 10–20; 08 and 09 pickers are Vigneshwaran's), 205 of 205 tests, all committed on `feature/brands-storyboard`, not pushed. Next: browser check, UI review with Santhosh, backend (section 32.5). Review page: [review summary](./2026-12-22-brands-storyboard-review.md). Team doc: section 33. History of earlier days: sections 1–31 and the end-of-day summary.

Status key: ⬜ to do · 🟡 in progress · ✅ done · ❌ blocked · 🔗 depends on another engineer

## 1. Objective

1. Build the dedicated Storyboard page inside the existing Brands module of IVY Amplify.
2. Brands review, refine and approve a creative concept before content production.
3. The Storyboard becomes the **single source of creative instructions and assets** for Flicks video generation and Edit Suite assembly.
4. Reuse the existing campaign, concept, scene, image generation and media storage wherever possible.

Flow: campaign → Creative Concepts → **Storyboard** (edit idea, voice, music, scenes, stills, approve) → production (Flicks video, Edit Suite), or for hybrid campaigns influencer selection and collaboration.

## 1a. Call with Vernon (notes)

Pradeep, Selash and Vernon. Speaker names in the transcript are not labelled; these are the points Vernon made.

**The flow**

1. The brand enters their product and what they want to say (Campaign Brief).
2. OpenAI analyses it and gives **three creative ideas**. The client picks one (Creative Concepts, Pradeep).
3. Pradeep's page hands the chosen idea to the **Storyboard** (Selash). The client checks it and makes changes.
4. **Save all versions of all changes.**
5. When the client is happy they press Next, and the Storyboard hands off to the next step.
6. **Make your video** comes next: Pradeep and Selash together. Each scene's still is animated (Seedance or another model), then the **Edit Suite** (built by Surya) puts everything into one video for the customer.
7. Voice and music picker: named as Shanmugam in the call; the written task says Vigneshwaran. Confirm who.

**How to build it**

1. **It is all Flicks.** Concept creation, scenes, stills, animation: all existing Flicks functionality. The Storyboard is a new presentation, not new functionality.
2. **Reuse everything, build nothing new.** Flicks, Edit Suite, Clips, Pop it were built as separate capabilities; now they are put together into workflows. Brands is the first workflow; a music-label marketing workflow comes later.
3. One version of each capability: a change to Flicks must show up in every workflow that uses it. No copies of Flicks code for Brands.
4. **The designs are only UI.** Don't let the UI suggest new features.
5. If a screen needs something Flicks doesn't have: **tell Vernon first** ("in Flicks we don't have this"). If he agrees, build it **into the Flicks component** and reuse it here.
6. **Send Vernon screenshots during the day** of what was worked on; he gives feedback at night, fix it the next morning.
7. Goal: at the end of the Brands flow, make **one full movie**.

**For this task**

1. Stills are generated with the existing Flicks image generation, not a new Storyboard-only service.
2. Every Figma feature that Flicks or Brands doesn't have yet is listed in section 2 ("Not in the written task") to raise with Vernon before building.
3. Versioning: every save creates a new concept version (already how concepts work); keep that for every Storyboard change.

## 2. Figma screens

File: IVY Amplify 2.0 – Brand Campaign Journey (`Zbee6ITkHPrcqNEE2zgpcb`). Screenshots received 21 Dec; **replaced the same day with clear full-resolution exports (2880 px wide)**, which are the reference for building. The Figma is a **light wireframe, not the IVY theme**: use it for structure and behaviour only, and build with IVY components and styles (section 2a).

| # | Screen | Node | Screenshot |
|---|---|---|---|
| 1 | Main Storyboard page | `193-15201` | ![](/img/brands-storyboard/01-main-page.png) |
| 2 | Edit idea | `193-17666` | ![](/img/brands-storyboard/02-edit-idea.png) |
| 3 | Edit individual scene | `193-16331` | ![](/img/brands-storyboard/03-edit-scene.png) |
| 4 | Regenerate still pop-up | `193-16281` | ![](/img/brands-storyboard/04-regenerate-still.png) |
| 5 | Still preview pop-up | `193-16316` | ![](/img/brands-storyboard/05-still-preview.png) |
| 6 | Dragging a scene | `193-16778` | ![](/img/brands-storyboard/06-dragging-scene.png) |
| 7 | Scene reordered ("scene 2 moved down", prototype) | `193-17223` | ![](/img/brands-storyboard/07-scene-reordered.png) |
| 8 | Voice picker (Vigneshwaran) | `193-15644` | ![](/img/brands-storyboard/08-voice-picker.png) |
| 9 | Music picker (Vigneshwaran) | `193-15888` | ![](/img/brands-storyboard/09-music-picker.png) |

All names, numbers and credit values in the screenshots (Chai Co, "Quick Home Chai Magic", 10 credits, 400 credits…) are examples. Never hard-code them.

### 2.1 Main page (screen 1)

1. **Top bar:** brand selector (e.g. "Chai Co"), **Add credits** button, profile avatar. Left navigation as in the rest of the app.
2. **Back to concepts** link, then the **concept title** as page heading.
3. **Step bar:** 1 Brief · **2 Concepts** (active) · 3 Create · 4 Share. Storyboard sits **inside the Concepts step**, not as a step of its own.
4. **Summary line:** "Concept #1 · Storyboard · 30 sec · 5 scenes" (number, total duration, scene count).
5. **The idea** card: one-line idea, **Opening hook** (quoted), **Call to action**, **Edit** button.
6. **Voiceover** card: on/off toggle, avatar letter, voice name and style ("Aanya – Warm, Friendly"), language and source ("Hindi · AI voice"), **Change**, audio player with waveform and length.
7. **Music** card: on/off toggle, cover image, track name, source, genre and length ("IVY catalogue · Acoustic · 0:30"), **Change**, audio player.
8. **Scenes** heading with **Play storyboard · 30 sec** button.
9. **Scene row** (repeated, dynamic count): drag handle, still with an expand icon, "Scene N · Ns", **Edited** badge when changed, title, Voiceover, On-screen text, Visual; on the right **Regenerate still · N credits**, **Edit**, delete icon.
10. **+ Add scene** (dashed box) under the last scene.
11. **Footer:** **Use this concept** (primary), **Save and finish later**, and a credit note ("Making this video uses about N credits. You have N").

### 2.2 Edit idea (screen 2)

1. The idea card turns into inputs: idea, opening hook, call to action. **Cancel** and **Done**.
2. **Suggest another** link under the hook (AI suggestion).
3. Choice after editing: **Keep scenes as they are** or **Update scenes to match · N credits** (paid).

### 2.3 Edit scene (screen 3)

1. The scene row is edited in place: "Scene 2 · 5s" with a duration drop-down, title, voiceover, on-screen text, visual description.
2. **Cancel** and **Done** next to Regenerate still.
3. When the visual changes, a note under it says the still may no longer match the new description.

### 2.4 Regenerate still pop-up (screen 4)

1. Title "New stills for scene N", sub-title scene title · duration.
2. Large preview of the selected option, label "New 1".
3. Three choices underneath: **Current**, **New 1**, **New 2** (two new options per regeneration), the selected one ticked.
4. Visual description text.
5. **Try again · N credits**, **Keep current**, **Use this still**.

### 2.5 Still preview pop-up (screen 5)

1. Title "Scene N · title", sub-title duration · concept title.
2. Large still, aspect ratio kept.
3. Visual description and **Regenerate still · N credits**. Close (×).

### 2.6 Dragging a scene (screen 6)

1. The dragged scene card lifts with a shadow and follows the pointer.
2. A dashed placeholder shows where it will drop; other scenes move.
3. See 2.6a for the result after the drop.

### 2.6a Scene reordered (screen 7)

1. Scene 2 "Introducing the tea bags" moved below "Chai in two minutes".
2. Numbers update straight away: "Chai in two minutes" is now **Scene 2 · 8s** (still with its **Edited** badge), "Introducing the tea bags" is now **Scene 3 · 5s**.
3. Each scene keeps its own still, voiceover, on-screen text and visual (still labels show the original stills: Still 3 now sits at scene 2, Still 2 at scene 3).
4. Total duration and scene count stay the same (30 sec, 5 scenes); nothing is regenerated.

### 2.7 Voice picker (screen 8, shared component)

1. "Choose a voice · Reads the voiceover in your video".
2. Tabs: **IVY voices**, **Brand voices**, **Upload a recording**.
3. Language and accent drop-downs, a "Describe a voice" search, **Filters**; chips Advertisement, Social media, Narration, Conversational.
4. "Suggested for this concept" (matched to the brief), list with play button, name and style, description, waveform, length, tick on the chosen one.
5. Footer: "Previews are free. The voiceover uses about N credits." **Cancel**, **Use this voice**.

### 2.8 Music picker (screen 9, shared component)

1. "Choose music · For <concept> · 30 sec".
2. Tabs: **IVY catalogue**, **New jingle · N credits**, **Upload**.
3. Search, Mood, Genre, Length, Vocals; chips Suggested for this concept, Trending on Reels, Upbeat, Calm, Festive.
4. List with play, cover, track name, artist · genre · mood · BPM, waveform, length, tick.
5. Footer: licence note, "Previews are free", **Cancel**, **Use this track**.

### 2.9 In Figma but not in the written task (raise with Vernon before building)

Per the call: anything Flicks doesn't have is raised with Vernon first, then built into Flicks. Still open: [Pending](../pending.md), 1.2 item 3.

| # | Figma feature | Exists today? |
|---|---|---|
| 1 | **Play storyboard** (plays stills with voiceover and music in order) | No player for a storyboard |
| 2 | **Update scenes to match · credits** after editing the idea | No; written task says never regenerate scenes automatically, and paid rewriting must use the credit confirmation |
| 3 | **Suggest another** hook | Refine exists on concepts (`POST /refine`), no hook-only suggestion |
| 4 | Regenerate gives **two new options** to choose from | Today one image per scene |
| 5 | Voiceover and Music **on/off toggles** | Matches "no voiceover" / "no music", needs a saved field |
| 6 | **Use this concept** as the footer button | Written task says Continue; confirm wording |
| 7 | **Add credits** in the top bar, credit note in the footer | Hemanth's credit components |
| 8 | **Edited** badge on a scene | Needs a per-scene "changed" flag |

## 2a. UI approach: Figma structure, IVY components and styles

The Figma is a light wireframe. Keep its **structure and behaviour**; build every part with **existing IVY components, classes and tokens** from `ivy-app/UI_GUIDELINES.md`. No new design system, no light theme, no copied Figma colours.

**IVY rules to follow**

1. Dark theme tokens from `src/assets/base/_variables.scss`: page `$slate-900`, cards `$slate-700`/`$slate-600`, borders `$slate-400`, muted text `$slate-200`, body text `$slate-050`, accents `$sparkle-500` and `$pink-500`, errors `$error-500`.
2. Font Manrope; `h1.primary-heading` for the concept title, `h2.primary-color` for section headings, `h3` for pop-up titles, `h6.subtext` for labels and helper text.
3. Spacing in multiples of 8 (4 only inside one control); radius 4px for new surfaces.
4. Page shell: `render-blk` → `app-iconheader` → `main.main-bk > .container` → content → `footer.main-bk` with `app-iconfooter`. The Brands pages already use this with `brands-page` and `_brands-page.scss`.
5. No inline styles; reuse `src/assets/components/` partials; no new SCSS unless no component fits.
6. Every state: loading (`app-shrimmer-loader` / `lottie-loader`), empty (`h6.subtext`), error (`app-inline-status-message` or the inline error pattern Brands uses).

**Figma part → IVY component**

| Figma part | Build with |
|---|---|
| Left nav, top bar | `app-iconheader` (existing) |
| Brand selector, Add credits, balance | Existing header plus Hemanth's credit components (🔗) |
| Step bar 1 Brief · 2 Concepts · 3 Create · 4 Share | `app-step-progress-bar` (as on the other Brands steps), Concepts active |
| Back to concepts | `.quaternary` text link, as Step 2's "Edit brief" |
| Concept title, summary line | `h1.primary-heading`, `h6.subtext` |
| The idea card, Voiceover card, Music card | Brands card/well classes from `_brands-page.scss` (as Step 2's concept cards) |
| Edit idea inputs | `app-input-field` / `app-textarea-field` from `form-fields`, `app-form-actions` for Cancel/Done |
| On/off toggles | Existing switch used in the app's forms (confirm the class) |
| Audio preview | `TrackPlaybackService.playInBar` + `app-player-bar` (as Step 2's jingle) |
| Buttons | `.button` (primary), `.button.secondary`, `.button.tertiary`, `.quaternary` |
| Scene row | Custom row in Brands card style (no list component fits), still via the existing image/thumbnail styles |
| Scene edit in place | `form-fields` inputs, `app-select-field` for duration |
| Drag and drop | `@angular/cdk/drag-drop` (already installed) with IVY colours for the drag preview and placeholder; move up/down buttons as the accessible alternative |
| Still preview pop-up | Step 2's large frame view (`.clip-player-overlay` / `.clip-player-box`, Esc to close) |
| Regenerate pop-up, delete confirm | Existing pop-up pattern (`.popup-del-bg > .popup-content`, `_delete-popup`), credit confirmation from Hemanth (🔗) |
| Voice and Music pickers | Vigneshwaran's shared components (🔗); until ready, only the Change button and an integration point |
| Generation progress in a scene | `lottie-loader` (`compact`) inside the still |
| Footer | Brands `.grouped-btn` footer (as Step 2): Use this concept / Continue, Save and finish later |

## 3. Requirements checklist

Numbered as in Vernon's message (section.point). "Today" says what already exists in the code (section 7).

### 3.1 Before building (Vernon §3)

| # | Requirement | Status |
|---|---|---|
| 3.1 | Inspect Brands campaign architecture, Creative Concepts, storyboard and scene data, Flicks image generation, media storage, async generation, shared UI, organisation/brand/campaign permissions | ✅ Section 7 |
| 3.2 | **No separate storyboard database** and no duplicated creative assets | ⬜ Rule for the design |
| 3.3 | Storyboard and Creative Concepts use the **same concept and scene records** (Pradeepraj, in parallel) | 🔗 Pradeepraj |

### 3.2 Page structure (§4)

| # | Show | Status |
|---|---|---|
| 4.1 | Existing left navigation and top bar | ⬜ Today: shared header; no Brands item in the side menu |
| 4.2 | Brand context | ⬜ Today: brand only on the brief, no global brand context |
| 4.3 | Add credits and credit balance components | 🔗 Hemanth. Today: no global credits display |
| 4.4 | Back to concepts | ⬜ |
| 4.5 | Concept title as page heading, concept number | ⬜ |
| 4.6 | Total storyboard duration, number of scenes | ⬜ |
| 4.7 | Sections: creative idea, voiceover, music, scenes, Add scene, credit estimate, footer | ⬜ |
| 4.8 | Real campaign and concept data, **not** the Chai Co example from Figma | ⬜ |

### 3.3 Creative idea (§5)

| # | Requirement | Status |
|---|---|---|
| 5.1 | Show concept title, creative direction, opening hook, call to action | ⬜ Today: `title`, `hook`, `call_to_action` exist; **no creative direction field** (nearest: `summary`, hidden `creative_angle`) |
| 5.2 | Edit action (Figma), modify and save | ⬜ |
| 5.3 | Save against the existing concept | ⬜ Today: PUT with `base_version` saves a new concept version |
| 5.4 | Creative Concepts page shows the change when the user returns | ⬜ |
| 5.5 | Cancel without saving | ⬜ |
| 5.6 | Keep existing scenes and assets | ⬜ Today: any save makes all stills "not current" (no stable scene id) |
| 5.7 | No automatic scene regeneration when the direction changes | ⬜ |
| 5.8 | Flag scenes that may need updating if the direction changes materially | ⬜ |
| 5.9 | Editing text uses no credits | ⬜ |
| 5.10 | Paid AI rewriting/regeneration goes through the shared credit confirmation | 🔗 Hemanth |

### 3.4 Voiceover (§6)

| # | Requirement | Status |
|---|---|---|
| 6.1 | Show voice name, language, description, source, audio preview (where available), Change | ⬜ Today: per-scene voiceover text only, no voice selection |
| 6.2 | Change opens the shared Voice Picker | 🔗 Vigneshwaran |
| 6.3 | Options: IVY AI voices, authorised brand voices, uploaded recordings, no voiceover | 🔗 Vigneshwaran |
| 6.4 | Save the voice choice on the concept, available to production | ⬜ New field needed |
| 6.5 | Selecting or previewing does **not** generate the full voiceover | ⬜ |
| 6.6 | No separate voice library or voice generation service | Rule |

### 3.5 Music (§7)

| # | Requirement | Status |
|---|---|---|
| 7.1 | Show track or jingle name, source, genre/description, duration, audio preview, Change | ⬜ Today: `music{included, direction}` + Sparkle jingle |
| 7.2 | Change opens the shared Music Picker | 🔗 Vigneshwaran |
| 7.3 | Options: IVY catalogue tracks, new Sparkle jingles, uploaded music, no music | 🔗 Vigneshwaran |
| 7.4 | Save the music choice and asset references on the concept | ⬜ New field needed |
| 7.5 | Reference existing audio assets, never copy files | ⬜ |
| 7.6 | No separate music library or music generation service | Rule |

### 3.6 Scenes (§8)

| # | Requirement | Status |
|---|---|---|
| 8.1 | All scenes in current order | ⬜ |
| 8.2 | Each scene: drag handle, number, duration, title, still or placeholder, voiceover text, on-screen text, visual description, Edit, Preview, Generate/Regenerate still | ⬜ Today: all text fields exist (`visual` = visual description) |
| 8.3 | Scene layout as in Figma | ⬜ |
| 8.4 | Dynamic scene count (not always five) | ⬜ Today: 1–12 scenes allowed when editing |
| 8.5 | Total duration = sum of scene durations | ⬜ |
| 8.6 | Total and count update on add, remove, reorder, edit | ⬜ |

### 3.7 Opening scene image (§9)

| # | Requirement | Status |
|---|---|---|
| 9.1 | Get the opening scene image made by Creative Concepts | 🔗 Pradeepraj. Today: **not stored**, `hook` is text only |
| 9.2 | Show it on its scene, keep its media asset reference | ⬜ |
| 9.3 | Never regenerate it automatically, no credits for showing it | ⬜ |
| 9.4 | Keep it available for Flicks image-to-video | ⬜ |

### 3.8 Generate missing stills (§10)

| # | Requirement | Status |
|---|---|---|
| 10.1 | Generate stills only for scenes without an image | ⬜ Today: `POST /concepts/:id/storyboard` with `scene_numbers` |
| 10.2 | Inputs: visual description, creative direction, brief, brand guidelines, product/brand reference assets, must include/avoid, other scenes as references where the model supports it | ⬜ Today: product images and a character sheet are already used as references |
| 10.3 | Consistent characters, product, brand identity, environment, lighting, style | ⬜ Today: `castService` character sheet |
| 10.4 | Existing image generation and reference-image support only; **no new AI provider** for this page | Rule |
| 10.5 | Show the actual credit cost first, with Hemanth's credit confirmation component | 🔗 Hemanth. Today: stills are free, no confirmation |
| 10.6 | Several stills at once: breakdown and total cost | 🔗 Hemanth |
| 10.7 | Don't regenerate scenes that already have valid images unless the user asks | ⬜ |

### 3.9 Edit a scene (§11)

| # | Requirement | Status |
|---|---|---|
| 11.1 | Edit title, duration, visual description, voiceover text, on-screen text (Figma edit state) | ⬜ |
| 11.2 | Save against the **existing scene id** | ❌ Needs stable scene ids (Pradeepraj) |
| 11.3 | Cancel | ⬜ |
| 11.4 | Validate duration against production limits | ⬜ Today: 1–90 s per scene; production limits to confirm |
| 11.5 | Update total duration | ⬜ |
| 11.6 | Keep the still and media references unless the user regenerates | ⬜ |
| 11.7 | No credits | ⬜ |
| 11.8 | Visual description changed: warn the image may no longer match; user keeps or regenerates | ⬜ |
| 11.9 | Voiceover or on-screen text change does **not** invalidate the still | ⬜ Today: any change does |

### 3.10 Regenerate still (§12)

| # | Requirement | Status |
|---|---|---|
| 12.1 | Pop-up (Figma) with revised visual instructions | ⬜ |
| 12.2 | Uses revised instructions + scene context + reference assets | ⬜ |
| 12.3 | Actual credit cost shown, explicit confirmation | 🔗 Hemanth |
| 12.4 | Only the selected scene | ⬜ Today: `scene_numbers` supports one scene |
| 12.5 | Old image stays during generation; replaced only on success | ⬜ |
| 12.6 | Keep previous asset references (existing versioning/storage policy) | ⬜ |
| 12.7 | Recover on failure | ⬜ |
| 12.8 | No unrelated scenes regenerated | ⬜ |
| 12.9 | Never charge twice for the same request | 🔗 Hemanth |
| 12.10 | Shared credit and generation infrastructure; no Figma credit numbers hard-coded | Rule |

### 3.11 Still preview (§13)

| # | Requirement | Status |
|---|---|---|
| 13.1 | Enlarged preview (Figma) at a suitable resolution | ⬜ Today: Step 2 has a large frame view to reuse |
| 13.2 | Scene info shown, aspect ratio kept | ⬜ |
| 13.3 | Open from the scene image, close, return to the same scroll position, existing preview controls | ⬜ |
| 13.4 | No generation, no credits | ⬜ |
| 13.5 | Existing secure media delivery | ⬜ Today: signed URLs (GCS 1 h, local HMAC 15 min) |

### 3.12 Reorder scenes (§14)

| # | Requirement | Status |
|---|---|---|
| 14.1 | Drag and drop with the drag handle | ⬜ Today: `@angular/cdk` installed, drag-drop unused |
| 14.2 | Clear dragging state and drop position | ⬜ |
| 14.3 | Numbering updates immediately | ⬜ |
| 14.4 | New order saved and restored on reopen | ⬜ |
| 14.5 | Each scene keeps its id, image, voiceover, on-screen text and visual description | ❌ Needs stable scene ids |
| 14.6 | Accessible alternative (e.g. move up/down) | ⬜ |
| 14.7 | No regeneration of images, voiceovers or music | ⬜ |
| 14.8 | Production and Edit Suite follow the new order | ⬜ Via the approved version (§18–19) |

### 3.13 Add and remove scenes (§15)

| # | Requirement | Status |
|---|---|---|
| 15.1 | Add scene (Figma): unique id, title, duration, visual description, voiceover text, on-screen text, empty image state | ⬜ |
| 15.2 | Adding does not start paid generation | ⬜ |
| 15.3 | Remove with confirmation where assets or production work are affected | ⬜ |
| 15.4 | Removing never deletes shared media used elsewhere | ⬜ |
| 15.5 | Numbering, count and total duration update | ⬜ |

### 3.14 Generation states (§16)

| # | Requirement | Status |
|---|---|---|
| 16.1 | Reuse existing async generation | ⬜ Today: Bull queue, 202 + poll, per-row status |
| 16.2 | Per-scene state: not generated, pending, generating, done, failed, regenerating | ⬜ Today: generating / ready / failed per row |
| 16.3 | Progress and loading inside the scene | ⬜ |
| 16.4 | Keep editing other scenes while one generates | ⬜ |
| 16.5 | Failure keeps the scene and the last good image | ⬜ |
| 16.6 | Leave and return without losing work or sending duplicate requests | ⬜ Today: `job_token` guard |

### 3.15 Credit estimate and consumption (§17)

| # | Requirement | Status |
|---|---|---|
| 17.1 | Use Hemanth's shared pricing and credit confirmation | 🔗 Hemanth |
| 17.2 | Estimate for the remaining production work | 🔗 Hemanth |
| 17.3 | Show separately: credits used, estimate for remaining work, actual cost of the next operation | ⬜ |
| 17.4 | Estimate follows scene count, durations and selected production options | ⬜ |
| 17.5 | Completed work not in the remaining estimate | ⬜ |
| 17.6 | Pricing from the shared service, no hard-coded costs | Rule |
| 17.7 | Backend checks available credits | 🔗 Hemanth |
| 17.8 | No duplicate deductions; each paid job linked to its credit transaction | 🔗 Hemanth |
| 17.9 | Failed generation handled by the shared credit system | 🔗 Hemanth |
| 17.10 | Editing, viewing, reordering, saving: no credits | ⬜ |
| 17.11 | No price available: say "estimate unavailable", never an invented value | ⬜ |

### 3.16 Approval and production readiness (§18)

| # | Requirement | Status |
|---|---|---|
| 18.1 | Validate before Continue, per campaign workflow | 🔗 Santhosh (workflow config) |
| 18.2 | IVY-generated: valid descriptions, valid durations, required stills, voice or explicit "no voiceover", music or explicit "no music", brand assets and creative requirements | ⬜ |
| 18.3 | Hybrid workflow continues to influencer selection and collaboration | 🔗 Santhosh |
| 18.4 | No animated videos required at this stage | Rule |
| 18.5 | Save an **approved storyboard version** (or production-ready snapshot) so later edits can't change an active production job | ⬜ Today: only selected concept/version; must avoid a separate storyboard database (3.2) |

### 3.17 Flicks and Edit Suite handoff (§19)

| # | Requirement | Status |
|---|---|---|
| 19.1 | Provide: campaign id, concept id, approved version, ordered scene ids, durations, approved stills, visual descriptions, voiceover scripts, voice config, music config, on-screen text, brand assets, CTA, output format and aspect ratio | ⬜ Today: `GET /concepts/selected` is the Step 3 handoff; Step 4 stores `source_concept_id` + version |
| 19.2 | Approved stills used as image-to-video inputs where the model supports it | ⬜ Boundary |
| 19.3 | Never text-only visuals when an approved still exists and image-to-video is supported | Rule for production |
| 19.4 | Edit Suite gets scenes in approved order with audio, text and brand assets | ⬜ Boundary |
| 19.5 | Video generation and Edit Suite pages are **not** built here | Rule |

### 3.18 Footer and navigation (§20)

| # | Requirement | Status |
|---|---|---|
| 20.1 | Footer as in Figma: Back to concepts, Save and finish later, Continue | ⬜ Today: Step 2 has Continue + "Save and continue later" |
| 20.2 | Saved changes kept when going back | ⬜ |
| 20.3 | Storyboard restored when the campaign is reopened | ⬜ Today: campaign list maps steps 1–4 only |
| 20.4 | No automatic regeneration on return | ⬜ |
| 20.5 | Next step from Santhosh's shared workflow configuration | 🔗 Santhosh |
| 20.6 | Selected concept and campaign context kept | ⬜ |
| 20.7 | Storyboard is part of the Concepts stage, not a new workflow | Rule (affects how the step bar shows it) |
| 20.8 | IVY-generated → content production; hybrid → influencer selection | 🔗 Santhosh |
| 20.9 | Missing downstream pages: mark the boundary, don't block | Rule |

### 3.19 Database and API (§21)

| # | Requirement | Status |
|---|---|---|
| 21.1 | Reuse concept, scene and media infrastructure; extend only where necessary | Rule |
| 21.2 | Persist: campaign and concept ids, creative direction, hook, CTA, scene ids, sequence, durations, titles, visual descriptions, voiceover text, on-screen text, active image references, image instructions, generation status and job references, voice config, music config, approval/version, credit transaction references | ⬜ Missing today: creative direction, scene ids, active image per scene id, voice config, music config, approval, credit references |
| 21.3 | Backward compatible with existing campaigns and concepts | ⬜ Old concepts have no scene ids: give them ids on read/first save |
| 21.4 | Backend validation of every update | ⬜ Today: `conceptRules.js` |
| 21.5 | Organisation, brand and campaign access control | ❌ Today: campaign **owner only**, `brand_id` not used for access. Raise with the team |
| 21.6 | No unauthorised media access | ⬜ Today: signed URLs |
| 21.7 | No AI provider credentials exposed | ⬜ |
| 21.8 | Conflicting updates can't overwrite newer work | ⬜ Today: `base_version`, 409 |
| 21.9 | Existing migration and API conventions | ⬜ Section 7 |

### 3.20 Other engineers (§22)

| Person | Their work | What I use | Status |
|---|---|---|---|
| Santhosh | New Campaign | Shared campaign workflow configuration and production method | 🔗 |
| Alwin | Campaign Brief | Brief, brand assets, audience, creative requirements | 🔗 |
| Pradeepraj | Creative Concepts | Same concept and scene records, opening scene image; **agree the data structure directly** | 🔗 First |
| Vigneshwaran | Voice and Music pickers | Shared picker components; I save the selections | 🔗 |
| Hemanth | Credits | Shared pricing, credit confirmation, consumption | 🔗 |

Coordinate directly. **Don't wait** for every page: build and test the Storyboard against what exists and mark the integration boundaries.

## 4. Scope (§23)

**In scope**

1. Dedicated Storyboard page
2. Creative idea editing
3. Scene display and editing
4. Scene still generation
5. Individual still regeneration
6. Image preview
7. Scene sequencing
8. Adding and removing scenes
9. Dynamic scene count and duration
10. Voice and music picker integration
11. Credit estimate and confirmation integration
12. Storyboard persistence and approval
13. Navigation and downstream production boundaries
14. Automated and functional tests

**Not in scope (separate assignments)**

1. Campaign Brief page
2. Creative Concepts page
3. Separate voice or music libraries
4. New voice generation
5. New music generation
6. Animated video production
7. Edit Suite assembly
8. Influencer selection
9. Publishing and distribution
10. Credit purchasing
11. Payment processing

## 5. Acceptance criteria (§24)

| # | Criterion | Status |
|---|---|---|
| 1 | Page matches the Figma designs | ⬜ |
| 2 | Real campaign and concept data shown | ⬜ |
| 3 | Existing opening scene image reused | ⬜ 🔗 Pradeepraj |
| 4 | Creative direction, opening hook and CTA editable | ⬜ |
| 5 | Individual scenes editable and saved | ⬜ |
| 6 | Missing stills generated after credit confirmation | ⬜ 🔗 Hemanth |
| 7 | One still regenerated without affecting other scenes | ⬜ |
| 8 | Previous image kept if regeneration fails | ⬜ |
| 9 | Scene images can be previewed | ⬜ |
| 10 | Scenes reordered and the order saved | ⬜ |
| 11 | Scenes added and removed | ⬜ |
| 12 | Numbering, count and total duration correct | ⬜ |
| 13 | Voice and music chosen through the shared components | ⬜ 🔗 Vigneshwaran |
| 14 | Credit estimates use real configured pricing | ⬜ 🔗 Hemanth |
| 15 | No credits for editing, viewing or saving | ⬜ |
| 16 | No duplicate generation requests or credit deductions | ⬜ |
| 17 | Storyboard changes show on the Creative Concepts page | ⬜ |
| 18 | Approved storyboard gives Flicks and Edit Suite what they need | ⬜ |
| 19 | Reopening the campaign restores the saved Storyboard | ⬜ |
| 20 | Organisation and brand-level data isolation | ⬜ ❌ owner-only today (21.5) |
| 21 | Existing campaign functionality still works | ⬜ |

## 6. Plan (step by step)

The plan as written on 21 Dec, kept as a record. What is still open is on [Pending](../pending.md).

| # | Step | Details | Status |
|---|---|---|---|
| 1 | Read the existing code | Brands campaigns, concepts, scenes, stills, media, async jobs, credits, access, shared UI | ✅ Section 7 |
| 2 | Requirements checklist from the written task | Every point of Vernon's message, with today's state | ✅ Section 3 |
| 3 | Figma screens and call notes | Screens described, features not in the task listed, IVY UI mapping | ✅ Sections 1a, 2, 2a |
| 4 | Raise with Vernon | The Figma features in 2.9 that Flicks doesn't have; confirm voice/music picker owner (Shanmugam or Vigneshwaran) | ⬜ |
| 5 | Agree data with the team | Pradeepraj: stable scene ids, approved version, creative direction, opening image. Vigneshwaran: picker output. Hemanth: credit component, image price. Santhosh: next step. Alwin: organisation/brand access | ⬜ Message drafted |
| 6 | Page shell | Route under Concepts, `app-step-progress-bar` with Concepts active, Back to concepts, concept title, summary line, footer; loading/empty/error states; real data from `GET /concepts/selected` | ⏸ Built early, on hold (section 9); order replaced by section 10 |
| 7 | Idea card | Show idea, hook, CTA; edit in place; Cancel/Done; save as a new concept version with `base_version`; no credits; no scene regeneration | ⬜ |
| 8 | Scenes list | Dynamic rows from the concept version, still or placeholder, total duration and count computed | ⬜ |
| 9 | Edit scene | In-place edit, duration validation, new version saved, still kept, "may not match" note when the visual changes | ⬜ needs scene ids for 11.2 |
| 10 | Still preview | Large view pop-up, scene info, Esc/close, back to the same position, signed URL | ⬜ |
| 11 | Reorder | cdk drag-drop, drop placeholder, numbers update, move up/down alternative, saved order, nothing regenerated | ⬜ needs scene ids |
| 12 | Add / remove scene | New row with empty still, confirm on remove, shared media never deleted | ⬜ |
| 13 | Generate and regenerate stills | Existing Flicks/Brands still generation per scene; per-scene states; old still kept until success; credit confirmation boundary | ⬜ 🔗 Hemanth |
| 14 | Voice and music | Show saved choice, Change opens the shared picker, on/off = none | ⬜ 🔗 picker owner |
| 15 | Credit estimate | Consumed / remaining / next action; "unavailable" when no price | ⬜ 🔗 Hemanth |
| 16 | Approve and hand off | Validate, save the approved version, Continue to the next step from the workflow config | ⬜ 🔗 Santhosh |
| 17 | Backend | Only what's missing, in the existing concept/media tables; validation, access, conflicts, migrations, tests | ⬜ |
| 18 | Tests | Unit tests (ivy-app specs, ivy-api Jest), functional check in the browser | ⬜ |
| 19 | Screenshots to Vernon | During the day, per the call | ⬜ each working day |
| 20 | Delivery | Dev URL, branch and commit, test results, short demo in the Brands channel | ⬜ |

**Clean-code rule for every step:** reuse the shared services and components, no repeated code, and clean up subscriptions, timers and stored data when the page closes.

## 7. What exists today (step 1, read-only)

Checked on `feature/brands-storyboard`: the concept, media and Step 4 code is the same as where these notes were first read.

**Flow today:** brief (step1) → concepts (step2) → influencers (step3) → create videos (step4). There is no Storyboard step. Step numbers are hard-coded in the campaign list (`campaignStep`, `routeFor`, capped at 4), each page's Continue and step bar, Step 4's back actions and the "Step N of" badges. Vernon: Storyboard belongs to the Concepts stage, so it may sit under Concepts in the step bar rather than as a new step (agree with Santhosh/Pradeepraj).

**Can reuse**

| Need | Exists | Where |
|---|---|---|
| Concept with scenes | Scenes are an array inside the concept version JSON (`scene_number`, `title`, `duration_seconds`, `visual`, `voiceover`, `on_screen_text`); edits save a new version with `base_version` (409 if stale); 1–12 scenes, 1–90 s each | ivy-api `brand_campaign_concept_versions`, `conceptRules.js`; ivy-app `brand-concepts.model.ts`, `brand-concepts.service.ts` |
| Scene stills | `POST /concepts/:id/storyboard` with `scene_numbers` draws one or more frames, async (202 + poll), per-row status, signed URLs (1 h); product images and a character sheet as references | `mediaService.js`, `castService.js`, `brand_concept_media` |
| Selected concept | `selected_concept_id` / `selected_version` on the campaign; `GET /concepts/selected` | `brandConceptRoute.js` |
| Price then confirm | Step 4 video: free estimate, then generate with `cost_ack.total_credits`, 409 if the price rose | `step4/generationService.js`, `brand-step4.component.ts` popup |
| Page shell, side panels, confirm pop-ups | Step 2 layout, `app-side-panel` for Preview/Edit, `.popup-del-bg` confirm, large frame view | `brand-step2`, `right-menu.component.ts` |
| Unused empty step page | Header, step bar, brief name | `brand-step-placeholder` |

**Missing**

1. Stable scene id. Stills attach to `scene_number` + concept version, so any edit, reorder, add or remove makes every still "not current".
2. No approved-version record; only "selected concept".
3. No fields for creative direction, opening image, voice selection or music selection.
4. No credits for images: stills are free to the user, no ledger action for images, no shared pricing service.
5. No voice or music picker components, no drag and drop.
6. Access is the campaign owner only; `brand_id` is stored but not used for access.

**Design rule from Vernon:** no separate storyboard database. So: scene ids and the approved version go into the existing concept/version and media records, extended only where needed, not a new storyboard store.

## 8. Delivery (§25)

1. Start straight away with the normal engineering process.
2. Finish the page, run the tests, make it available on dev.
3. Post in the Brands Slack channel: dev URL, branch and commit, test results, short demo.
4. Flag blockers immediately and sort them out directly with the engineer concerned.
5. No extra manual reviews; production deploy follows the existing approval process.

## 9. Page shell (step 6, 21 Dec) – on hold

> Built before checking what the team had already built. Not committed: **stashed** in ivy-app as "brands-storyboard page shell (on hold, 21 Dec)". It edited shared files (`routes.ts`, `brand-concepts.model.ts`, `brand-concepts.service.ts`), which section 11 does not allow; if reused, those parts move into the Storyboard's own files.

Branch `feature/brands-storyboard` in ivy-app (from `brands/brands-campaign`). No ivy-api change: the page reads the existing `GET /brands/campaigns/:id/concepts/selected`.

**What I changed (ivy-app)**

1. Route `/brands/step2/:id/storyboard`, under Concepts (`user.routes.ts`), and `BRANDS_ROUTES.storyboard(campaignId)` in `constants/routes.ts`.
2. `BrandConceptsService.selected()` calls `GET /concepts/selected` and maps the concept, its stills and its jingle with the service's existing mappers. New type `SelectedConcept` in `brand-concepts.model.ts`.
3. New page `brand-storyboard` (ts, html, scss), built from the existing shell: `app-iconheader`, `app-step-progress-bar` with Concepts active, `app-lottie-loader`, the `.grouped-btn` footer, `app-iconfooter`.
4. The page shows:
   1. Back to concepts link, brand and campaign name, concept title as `h1.primary-heading`.
   2. "Concept #N · Storyboard · total sec · N scenes". The total is the sum of the scene durations; the count follows the concept (no fixed five).
   3. The idea card: summary, opening hook, call to action.
   4. Voiceover card: "No voice chosen yet" (picker pending). Music card: Sparkle jingle if made, else the jingle suggestion, else "No music chosen yet".
   5. Scenes in order: still (or "No still yet") in the stills' aspect ratio, scene number and duration, title, voiceover, on-screen text, visual. A note when the stills were drawn from an earlier concept version.
   6. Footer: Continue (to Step 3, today's next step), Save and finish later (to the campaign list), "Credit estimate unavailable" (no invented number).
5. States: loading, load error with Try again, missing campaign, and "Select a creative concept first" when the API says no concept is selected.
6. Read-only for now: no edit, generate, reorder, drag handle or pickers yet (steps 7 to 16). Nothing on the page uses credits.
7. Subscriptions: the load is unsubscribed on reload and when the page closes.

**Tests**

1. `brand-concepts.service.spec.ts` (new): URL and mapping of `selected()`, empty media.
2. `brand-storyboard.component.spec.ts` (new): total and count for any number of scenes, "1 scene", stills only when ready, earlier-version note, no-concept vs missing-campaign 404, navigation, route URL.
3. Brands specs: 101 of 101 pass (headless Chrome). AOT template check (`ngc`, strict templates): no errors.

**How to check it**

1. Open a campaign that has a selected concept, then go to `/brands/step2/<campaignId>/storyboard`.
2. The title, length, scene count and scenes match the concept on Creative concepts; stills drawn there show on their scenes.
3. A campaign with no selected concept shows "Select a creative concept first" and a button back to the concepts.

**Open points**

1. Nothing links to the page yet. Step 2's Continue still goes to Step 3; the entry point (Continue or a "Storyboard" action on the selected concept) is for Pradeepraj's Creative Concepts page and Santhosh's workflow configuration.
2. Footer button wording: Figma "Use this concept", written task "Continue". Using Continue until Vernon confirms.
3. Card corners are 4px (UI_GUIDELINES); Step 2's cards use 16px. Align both when the Storyboard styles are reviewed.

## 10. Existing UI analysis and task order (21 Dec)

The team says most of the UI is already built. Checked every ivy-app and ivy-api branch on origin (fetched 21 Dec), plus `dev`, `main`, `stage`, `brands/brands-campaign` and `brands/new-campaign`.

### 10.1 What already exists

**A. Brands Step 2, Creative concepts (`brand-step2`, on `brands/brands-campaign`, real APIs).** It already covers most of the Storyboard:

| Storyboard need | Already in Step 2 |
|---|---|
| Idea: title, summary, opening hook, call to action | Concept card and **Preview** side panel |
| Edit the idea and save a new version (409 if stale) | **Edit** side panel, `PUT /concepts/:id` with `base_version` |
| Edit scenes: title, duration, visual, voiceover, on-screen text | Edit panel, one accordion item per scene |
| Add and remove scenes, any number | Edit panel, Add scene / Remove scene |
| AI rewrite of the concept from an instruction | **Refine** (fills the form only, nothing saved) |
| Scene stills | **Generate visuals** (Flick, async 202 + poll). The service also takes `sceneNumbers` to redraw only some scenes; the UI redraws all |
| Still preview | Large frame view (click outside, close or Esc) |
| Stills or jingle from an older version | "Drawn from an earlier version" notes |
| Music | Sparkle **jingle**: generate, play in the shared player bar, remove ("no music") |
| Cancel without saving | "Close without saving?" dialog |
| Save all versions | Every save is a new concept version; `GET /concepts/:id/versions` lists them |

**B. Santhosh, `brands/new-campaign` (ivy-app, not merged into `brands/brands-campaign` yet).** Shared campaign workflow (`brand-campaign-workflow.ts`, same table as ivy-api `campaignWorkflow.js`): production methods and their steps, next and previous step, resume point. New `brand-step-bar.service.ts`; changes Steps 2, 3, 4, `routes.ts` and `user.routes.ts`. The Storyboard's step bar and Continue must use this.

**C. Flick on the music details page (`music-flick`, all branches).** Four steps: describe, review scenes, animate, final video. Has the scene strip, move left/right, duplicate, delete, play clip, final video player. **Static demo**: three sample scenes from storage; Regenerate, Change image and Save draft are empty. UI only.

**D. Sparkle music-video scenes (`spark/video-scenes`, all branches).** Scene cards with Edit, Approve, Reject and a scene status list (draft, generating, completed, failed). **Mock data only** (Phase 1).

**E. Flicks AI gateway (ivy-api `src/ai-gateway`, ivy-app console).** Real image and video generation with model forms, reference images, pricing and run ledger. **Only on the Flicks feature branches**, not on `dev` or `brands/brands-campaign`. Brands stills today call Flick (`storyboardProviders.js`) server to server, not the gateway.

**Not found on any branch:** a Brands Storyboard page, stable scene ids, a voice picker, a music picker, a Brands credit component or pricing service, drag-and-drop of scenes.

### 10.2 Task order

Kept as a record (replaced by section 11). What is still open is on [Pending](../pending.md).

| # | Task | With | Status |
|---|---|---|---|
| 1 | Confirm which built UI the team means, and whether the Storyboard is a new page or a mode of Step 2's preview/edit | Team, Vernon | ⬜ |
| 2 | Wait for Santhosh's `brands/new-campaign` to merge into `brands/brands-campaign`, then rebase `feature/brands-storyboard` on it | Santhosh, Alwin | 🔗 |
| 3 | Agree the data with Pradeepraj: stable scene ids, creative direction field, opening scene image, approved version | Pradeepraj | 🔗 |
| 4 | Decide keep/change/drop of the section 9 shell based on 1 and 2 | Me | ⬜ |
| 5 | Make Step 2's preview, edit form, frame view and jingle player reusable (one version, shared by Step 2 and Storyboard) instead of new copies | Pradeepraj (owner of Step 2) | ⬜ |
| 6 | Storyboard layout from Figma using those shared parts and the workflow step bar | Me | ⬜ |
| 7 | Per-scene still generate/regenerate with the existing `sceneNumbers` call; per-scene states | Me | ⬜ |
| 8 | Reorder (drag + move up/down), needs task 3's scene ids | Me | ⬜ |
| 9 | Voice and music pickers | Vigneshwaran | 🔗 |
| 10 | Credit estimate and confirmation | Hemanth | 🔗 |
| 11 | Approve and hand off via the workflow's next step | Santhosh | 🔗 |
| 12 | Tests, screenshots to Vernon, delivery | Me | ⬜ |

Gap list: next, after task 1 is answered. **Order updated by section 11.**

## 11. Build approach (agreed 21 Dec)

The other developers already have code in the Brands pages. Changing it now would cause merge conflicts with their branches. So:

**While building**

1. **Own branch:** all Storyboard work stays on `feature/brands-storyboard` (ivy-app and ivy-api), created from `brands/brands-campaign`. Not pushed to any shared branch, so it does not affect other developers.
2. **Separate new code:** the Storyboard is a new step with its **own components, service and model files** in its own folder (ivy-app `users/brands/brand-storyboard/`). Nothing in Step 2, Step 3, Step 4, the shared Brands services/models or other developers' files is edited.
3. **Use, don't change:** existing services and components (concept APIs, Flick stills, jingle, step bar, form fields, loaders) are **called or imported as they are**. If a call is missing (for example `GET /concepts/selected`), it goes into the Storyboard's own service, not into the shared one.
4. **Smallest possible touch points:** only what can't be avoided (registering the route). Every touch point is listed in the table below so it is easy to check at merge time.
5. **Backend:** same rule in ivy-api: new Storyboard code in its own files; existing concept/media code only called. Data changes needed from Pradeepraj (scene ids etc.) are agreed with him, not made in his files.

**At the end, when everything is implemented**

1. Merge the other developers' latest work (`brands/brands-campaign`, Santhosh's `brands/new-campaign`, Pradeepraj's concept work and the rest) **into our branch**.
2. Resolve conflicts there, on our branch.
3. **Remove the existing code** that the Storyboard replaces and **switch to the new code** (for example Step 2's links to the Storyboard, the step bar's next step, duplicated preview/edit parts).
4. Run all tests, check in the browser, then open the PR in the normal process.

**Touch points in existing files (kept to a minimum)**

| File | Change | Why |
|---|---|---|
| ivy-app `users/user/user.routes.ts` | 1 import + 1 route line: `step2/:id/storyboard` → `BrandStoryboardComponent` | A page needs a route; no other way to register it |

**Old code to remove or replace at the end (filled in as we go)**

| Existing code | Replaced by | Owner to inform |
|---|---|---|
| Step 2 Continue goes to Step 3 | Continue (or the selected concept's action) opens the Storyboard (`storyboardUrl`) | Pradeepraj, Santhosh |
| Storyboard step bar uses `BRAND_STEPS` and its own Continue → Step 3 | Santhosh's `brand-step-bar.service` and workflow next step | Santhosh |
| `storyboardUrl` in `brand-storyboard.model.ts` | Move into `BRANDS_ROUTES` in `constants/routes.ts` | Santhosh (owns routes changes) |
| Private `fmtTime` in `TrackPlaybackService` (and other m:ss copies) | Shared `formatClock` in `shared/utils/time-format.util.ts` | Owner of the playback service |
| Storyboard reads the selected concept with 3 calls (`get`, `storyboard`, `jingle`) | One call to `GET /concepts/selected` if a public method is added to `BrandConceptsService` | Pradeepraj |

**Task order with this approach**

| # | Task | Status |
|---|---|---|
| 1 | Check the old UI (Step 2, Flick review scenes, Sparkle video scenes) and decide what the Storyboard reuses as is | ✅ user checked |
| 2 | Gap list: Figma + written task vs what exists | ✅ section 12 |
| 3 | Storyboard folder with its own service and model (reads existing APIs only) | ✅ 21 Dec, section 13 |
| 4 | Page and sections as separate components: idea, voiceover, music, scenes, scene row, footer | ✅ 21 Dec, section 14 |
| 5 | Scene edit, add/remove, still preview, per-scene stills (existing calls) | ⬜ |
| 6 | Reorder, approved version, voice/music pickers, credits, hand-off (with Pradeepraj, Vigneshwaran, Hemanth, Santhosh) | 🔗 |
| 7 | Tests and screenshots to Vernon during the work | ⬜ |
| 8 | **Last:** merge others into our branch, remove/replace old code, final tests, PR | ⬜ |

## 12. Gap list (21 Dec)

✅ exists and is reused as is · 🟨 exists in part · ❌ missing. "Where" is the existing code the Storyboard calls; nothing there is edited (section 11).

| # | Storyboard feature (Figma / written task) | Today | Where / what is missing | Who |
|---|---|---|---|---|
| 1 | Page under Concepts, Back to concepts, concept title, number, length, scene count | ❌ | No Storyboard page; data comes from `GET /concepts` (selected concept) | Me |
| 2 | Brand context, Add credits, balance in the top bar | ❌ | No global credits display | Hemanth |
| 3 | Idea: title, summary, hook, CTA | ✅ | `CreativeConcept` fields | – |
| 4 | Creative direction field | ❌ | Only `summary` (and hidden `creative_angle`) | Pradeepraj |
| 5 | Edit idea, save as new version, Cancel, 409 on stale | ✅ | `BrandConceptsService.save` with `base_version` | – |
| 6 | Edit idea keeps scenes and stills | ❌ | Any save makes every still "earlier version" (stills keyed by scene number + version) | Pradeepraj (scene ids) |
| 7 | "Suggest another" hook, "Update scenes to match · credits" | 🟨 | `refine` rewrites the whole concept, free, no hook-only call | Vernon to confirm |
| 8 | Voiceover card + Voice picker | ❌ | Only per-scene voiceover text; no voice field, no picker | Vigneshwaran |
| 9 | Music card + Music picker | 🟨 | Sparkle jingle (generate, play, remove) ✅; catalogue, upload, picker ❌; no music field | Vigneshwaran |
| 10 | Scenes in order with title, duration, visual, voiceover, on-screen text | ✅ | `concept.scenes` | – |
| 11 | Dynamic count, total = sum of scenes | 🟨 | Data supports 1–12 scenes; total is computed on the page | Me |
| 12 | Edit one scene in place | 🟨 | Save exists (whole concept as new version); no single-scene save by id | Me + Pradeepraj |
| 13 | "Still may not match" only when the visual changes | ❌ | Today every change marks all stills old | Pradeepraj (scene ids) |
| 14 | Opening scene image from Creative Concepts | ❌ | Not stored | Pradeepraj |
| 15 | Generate missing stills only | 🟨 | `generateStoryboard(sceneNumbers)` ✅; "missing only" chosen on the page | Me |
| 16 | Regenerate one still, old kept until success, two options to pick | 🟨 | One scene redraw ✅; keep-old-until-success and 2 options ❌ | Me; 2 options: Vernon |
| 17 | Per-scene states (none, pending, generating, done, failed, regenerating) | 🟨 | Per-frame status ✅ (generating/ready/failed); pending/regenerating ❌ | Me |
| 18 | Still preview pop-up | ✅ | Step 2's large frame view pattern (`clip-player-*`) | – |
| 19 | Reorder: drag + accessible move up/down, saved | ❌ | `@angular/cdk` installed, unused; needs scene ids | Me + Pradeepraj |
| 20 | Add / remove scene with confirm | 🟨 | Done through concept save ✅; confirm when a still exists ❌ | Me |
| 21 | "Edited" badge per scene | ❌ | No changed flag | Vernon to confirm |
| 22 | Play storyboard | ❌ | No player for stills + audio | Vernon to confirm |
| 23 | Credit estimate, cost before paid actions, no double charge | ❌ | Stills free today; no pricing service for Brands | Hemanth |
| 24 | Approved storyboard version (snapshot) | ❌ | Only selected concept + version | Pradeepraj / me |
| 25 | Continue to the next step by workflow, Save and finish later | 🟨 | Workflow on `brands/new-campaign` (not merged) | Santhosh |
| 26 | Hand-off data for Flicks / Edit Suite | 🟨 | `GET /concepts/selected` gives concept + stills + jingle; voice, music, approved version missing | Me + team |
| 27 | Stills through the Flicks AI gateway (reuse Flicks) | ❌ | Gateway only on Flicks branches; Brands uses Flick server to server | Vernon / Pradeepraj |
| 28 | Organisation / brand access | ❌ | Owner only | Alwin |

**What I can build now without anyone:** 1, 3, 5, 10, 11, 15, 17 (page side), 18, 20, footer (25 boundary). **Waiting on others:** 4, 6, 13, 14, 19, 24 (Pradeepraj); 8, 9 (Vigneshwaran); 2, 23 (Hemanth); 25 (Santhosh); 28 (Alwin). **Vernon to confirm:** 7, 16 (two options), 21, 22, 27.

## 13. Task 3: Storyboard folder (21 Dec)

**What I changed (ivy-app, `feature/brands-storyboard`, uncommitted)**

All new code is in `src/app/users/brands/brand-storyboard/`:

1. `brand-storyboard.model.ts`: `StoryboardData` (concept, stills, jingle) and `storyboardUrl(campaignId)` → `/brands/step2/<id>/storyboard`.
2. `brand-storyboard.service.ts`: `load(campaignId)` uses the existing `BrandConceptsService` **as it is**: `get` (finds the selected concept), then `storyboard` and `jingle` for it. Gives null when no concept is selected; a failed stills or jingle read keeps the concept and leaves that part empty.
3. `brand-storyboard.component.*`: the page shell from section 9, now reading from this service. Read-only: concept title, "Concept #N · Storyboard · total sec · N scenes" (sum of scenes), the idea, voiceover and music state, scenes with still or placeholder, footer (Continue, Save and finish later, "Credit estimate unavailable").
4. Existing files: only `user.routes.ts` (one route), listed in section 11. The shared Brands service, model and `routes.ts` are **not** changed (the stashed version did change them).

**Tests:** `brand-storyboard.service.spec.ts` (4) and `brand-storyboard.component.spec.ts` (8). Brands specs 103 of 103 pass; AOT strict template check passes.

**How to check it:** open `/brands/step2/<campaignId>/storyboard` for a campaign with a selected concept. Without one, the page says "Select a creative concept first".

## 14. Task 4: main page from the clear Figma (21 Dec)

Built from screenshot 1 (main page), with IVY components, the dark theme and `UI_GUIDELINES.md`. Everything stays in `users/brands/brand-storyboard/` (section 11).

**Components**

| Figma part | Built as |
|---|---|
| Back to concepts, concept title, steps | `app-step-progress-bar` with `customHeader` and a projected `[stepBarHeader]` block (no change to the shared component) |
| "Concept #N · Storyboard · N sec · N scenes" | `h6.subtext`; length = sum of scene durations |
| The idea card | `storyboard-idea` component: `h3`, idea, hook and CTA with a left rule, Edit (inactive) |
| Voiceover and Music cards | one `storyboard-audio-card` component used twice: letter circle (voice) or square cover (music), name, details, Change (inactive). Music shows the Sparkle jingle once made |
| Scenes heading, Play storyboard | `h2.primary-color`, `.button.tertiary` (inactive, Vernon to confirm) |
| Scene row | `storyboard-scene` component: drag handle, still or "No still yet" with expand button, "Scene N · Ns", title, Voiceover / On-screen text / Visual, Regenerate (or Generate) still, Edit, delete (all inactive for now) |
| + Add scene | dashed box (inactive) |
| Footer | global `.grouped-btn`: **Use this concept** (wording confirmed by the clear Figma), Save and finish later, "Credit estimate unavailable" |

**Rules followed**

1. Colours only from `_variables.scss` (`$slate-*`): no hex codes; dark theme, not Figma's light wireframe.
2. Spacing on the 8 px grid; 4 px only for corner radius; no inline styles (still shape is a class: portrait 9:16, landscape 16:9, square 1:1).
3. No invented numbers: credit costs from Figma (10, 60, 400, 1,500) are not shown; they come from Hemanth's pricing.
4. Buttons whose step is not built yet are shown as in Figma but disabled, so the layout matches and nothing pretends to work.
5. Loader: `app-lottie-loader` (as on the other Brands pages). The guidelines' `app-shrimmer-loader` does not exist in this codebase; `app-inline-status-message` is success-only, so errors use the Brands `red-txt` pattern.
6. The page no longer loads the brief: brand context is the top bar's, as in Figma.

**Not yet (later steps):** Voiceover/Music on/off toggles (no saved field yet, and no shared switch component), audio waveform players, "Edited" badge, drag and drop.

**Tests:** new specs for the scene row (4) and audio card (3), page spec updated (10). Brands specs 112 of 112 pass; AOT strict template check passes.

**Old code to replace at the end (added):** the step bar uses `BRAND_STEPS` (Campaign brief, Creative concepts, Influencers, Create videos); Figma shows Brief · Concepts · Create · Share, which is Santhosh's workflow (`brands/new-campaign`).

## 15. Performance and reuse pass (21 Dec)

The user asked for no UI lag, reusable code and clean-up on destroy.

1. **No getters or method calls in templates.** They ran on every change-detection pass. A pure function `toStoryboardView` (`brand-storyboard.view.ts`) now builds everything once per load: summary line, total length, scene rows with their stills (looked up once in a map), still shape, earlier-version note, Music card. The template only reads fields; `@for` tracks `row.key`.
2. **OnPush** on the page and the three section components; the page calls `markForCheck()` after a load. Child components work out their text (scene label, still class, voice initial) in `ngOnChanges`, only when inputs change.
3. **Subscriptions:** the one load subscription is cancelled before a reload and in `ngOnDestroy`; tested.
4. **Reuse:** m:ss formatting moved to a new global `shared/utils/time-format.util.ts` (`formatClock`), with tests. It is a new file, so no conflict with other developers; existing copies are listed to swap at the end (section 11).
5. Shared types (`StillShape`, `AudioChoice`, `SceneView`, `StoryboardView`) live in the Storyboard model, so components don't import each other.
6. The page no longer loads the brief (one request fewer).

**Tests:** view builder (6), page (5), service (4), scene row (4), audio card (3), `formatClock` (2). 115 of 115 pass; AOT strict template check passes. Scan: no getters, no template calls, no subscription without clean-up.

## 16. Existing component check (21 Dec)

Checked every part of the Storyboard against what the app already has, with Vernon's rules (it is all Flicks, reuse, one version of each capability, raise anything Flicks lacks).

**A. Shared components and styles, used as they are**

| Storyboard part | Existing | Status |
|---|---|---|
| Page shell, header, footer | `render-blk`, `app-iconheader`, `app-iconfooter` | ✅ used |
| Back link, title, steps | `app-step-progress-bar` (`customHeader` slot) | ✅ used |
| Loading | `app-lottie-loader` | ✅ used |
| Buttons, footer bar | global `.button`, `.secondary`, `.tertiary`, `.quaternary`, `.grouped-btn` | ✅ used |
| Concept, stills, jingle data | `BrandConceptsService` | ✅ used, not changed |
| Edit idea / edit scene inputs | `form-fields`: `app-input-field`, `app-select-field`, `app-form-actions` | for tasks 5–6 |
| Confirm pop-ups (delete scene, discard) | `_delete-popup` partial (`.popup-del-bg`), as Step 2 | for later tasks |
| Jingle / voice preview playback | `TrackPlaybackService.playInBar` + `app-player-bar`, as Step 2 | for the audio task |
| Drag and drop | `@angular/cdk/drag-drop` (installed) | for the reorder task |
| Scene actions menu (if needed on small screens) | global `action-dropdown` partial, as Flick and Step 2 | available |

**B. Exists, but only written inside another page (no component to import)**

| Storyboard part | Where it is today | Note |
|---|---|---|
| **Scene card**: still, title, prompt, Regenerate, duplicate, move, delete | **Flick** `music-flick` "Review scenes" (`fl-scene*`, page-scoped styles). Static demo data | Closest match. Vernon: the Storyboard is Flicks; one Flicks version |
| Scene with frame + Visual / Voiceover / On-screen | Brands Step 2 Preview panel (`concept-preview-scene`) | Page-scoped |
| Large still view | Step 2 frame view and Clips detail (`clip-player-*`), page-scoped | For the still preview task |
| Section wells | Spark (`sp-section`, `sp-lyrics`), page-scoped | – |
| Summary card | PopIt `app-sd-audio-characteristics` | Audio-specific inputs, does not fit the idea card |

**C. Does not exist anywhere**

1. On/off switch component (each module styles its own).
2. Audio row with waveform.
3. Drag-handle and expand icons.
4. Regenerate pop-up with Current / New 1 / New 2.
5. A component for the idea card or the voice/music cards.

**Decision needed (scene card):** per Vernon, the scene card should be **one Flicks component**, not a second copy. Option: build it once as a new shared Flick scene component (new files, so no conflict), use it in the Storyboard now, and at the end swap `music-flick`'s inline copy (and Step 2's preview scene) to it (section 11). Its layout differs from Figma's row, so raise with Vernon first ("in Flicks we don't have this layout").

## 17. Local test data (21 Dec)

Script `GitHub/test/brands-storyboard-seed.js` (`show` / `add` / `remove`). Local database only (refuses any other host), my local user, ids start with `01seedsb`, names start with `[TEST] Storyboard`. No provider calls: stills are drawn pictures stored inline, the jingle is a generated beat track (changing loudness, section 59 item 10) in the API's local media folder, played through the normal signed link.

| Campaign | Selected concept | Stills | Jingle | Checks |
|---|---|---|---|---|
| 1 full, portrait | slot 2, 5 scenes, 30 s, one long voiceover | 5 ready, 9:16 | ready, 15 s, acoustic · pop · warm | full page, portrait stills, Music card, text wrapping |
| 2 landscape, older stills | slot 1, 4 scenes, 30 s, version 2 (edited) | from version 1, 16:9: ready, ready, failed, none | none | older-stills note, landscape, Generate label, empty Music |
| 3 square, jingle failed | slot 3, 3 scenes, 15 s | 3 ready, 1:1 | failed | square stills, failed jingle shows as no music |
| 4 one scene | slot 1, 1 scene, 15 s | none | none | "1 scene" wording, empty still boxes |
| 5 none selected | none (3 concepts) | – | – | "no concept selected" message |
| (made-up id) | – | – | – | campaign not found message |

Checked through the API's own read functions: all five read back as above, jingle stream answers 200. Do not use Refine, Regenerate, Generate visuals or Make jingle on these campaigns: those call the providers.

## 18. Status: built and remaining (21 Dec)

**How to open the page.** Nothing links to the Storyboard yet: the campaign list and Step 2's Continue open Step 3 (Find creators) for a campaign with a selected concept. The link is added in the final swap (section 11), so the page is opened by URL: `http://localhost:4200/brands/step2/<campaign-id>/storyboard`. Test links: section 17, or `node brands-storyboard-seed.js show`.

### Built (task 4, Figma image 01, view only)

| # | Part | What it does |
|---|---|---|
| 1 | Route | `/brands/step2/:id/storyboard`, inside the Concepts stage (one line in `user.routes.ts`) |
| 2 | Header | Step bar with Concepts active, ‹ Back to concepts, concept title as the page heading |
| 3 | Summary | `Concept #<slot> · Storyboard · <total> sec · <n> scenes` (total = sum of scene lengths, "1 scene" singular) |
| 4 | The idea | Summary, Opening hook in quotes, Call to action. Edit shown, not active |
| 5 | Voiceover card | "No voice chosen yet." (no voice data yet). Change shown, not active |
| 6 | Music card | Sparkle jingle name, style tags and length when a jingle is ready, else "No music chosen yet." Change shown, not active |
| 7 | Scenes | One row per scene in order: drag handle (look only), still in the concept's shape (portrait 9:16, landscape 16:9, square 1:1), title, `Scene N · Ns`, visual, voiceover, on-screen text. Regenerate / Generate, Edit, Delete shown, not active |
| 8 | Older stills note | Shown when the stills were drawn from an earlier version of the concept |
| 9 | Play storyboard, + Add scene | Shown, not active |
| 10 | Footer | Use this concept → Step 3, Save and finish later → campaign list, "Credit estimate unavailable" |
| 11 | States | Loader, campaign not found, could not load + Try again, no concept selected + Go to creative concepts |
| 12 | Code | Own folder, own service and model, view model built once, OnPush, one subscription cleaned up on leave, shared `formatClock`. 115/115 tests, build check passes |

### Review steps (top to bottom)

1. Run the API (`ivy-api`) and the app (`ivy-app`, `feature/brands-storyboard`), log in as the local user.
2. Open campaign 1 (full, portrait). Check in order: loader, then the step bar with Concepts active, ‹ Back to concepts, title "Mornings, brewed".
3. Summary reads `Concept #2 · Storyboard · 30 sec · 5 scenes`.
4. The idea: summary, hook "What does your morning smell like?" in quotes, CTA "Shop Sunrise Chai today". Edit is greyed out.
5. Voiceover: "No voice chosen yet.". Music: "Sparkle jingle", `acoustic · pop · warm · 0:15`.
6. Scenes heading, "Play storyboard · 30 sec" greyed out.
7. Five rows in order 1–5, each with a portrait test still, `Scene N · Ns`, the three texts. Scene 1's long voiceover wraps and stays clear of the buttons. Buttons greyed out.
8. "+ Add scene" dashed and greyed out.
9. Footer: Save and finish later → campaign list. Open the link again, Use this concept → Step 3. Open again, ‹ Back to concepts → Step 2. Click step 1 in the step bar → Step 1.
10. Campaign 2: summary `30 sec · 4 scenes`, the older-stills note, landscape stills on scenes 1–2, empty boxes with "Generate" on 3–4, Music "No music chosen yet.".
11. Campaign 3: square stills, Music "No music chosen yet." (the jingle failed).
12. Campaign 4: `15 sec · 1 scene`, one empty portrait box, no note.
13. Campaign 5: "Select a creative concept first…" with Go to creative concepts → Step 2.
14. Made-up id: "We could not find this campaign…".
15. Make the window narrow (phone width): audio cards stack, scene rows stack, footer buttons wrap, nothing overflows.
16. Stop the API and reload campaign 1: "We could not load your storyboard…" with Try again; start the API, Try again loads the page.

### Remaining

Moved to [Pending](../pending.md), section 1.

## 19. Figma match pass (21 Dec)

Compared my browser screenshot with Figma 01 section by section. Rule from the user: Figma fields and structure exactly; only the look follows the IVY theme, UI_GUIDELINES and `_variables.scss`.

| Part | Was | Now (as Figma) |
|---|---|---|
| Step bar | Campaign brief / Creative concepts / Influencers / Create videos | 1 Brief / 2 Concepts / 3 Create / 4 Share (Storyboard's own list; shared `BRAND_STEPS` not changed) |
| Spacing | Large gaps under every text line (global `p { padding-bottom: 30px }`) | `pb-0` on the page's paragraphs: label and value sit together |
| The idea | Edit as a faint text button, lower than the title | Edit as an outlined button on the title row |
| Voiceover / Music | Heading, item, Change | Heading with on/off switch, item with outlined Change, then play button, waveform and length |
| Music play | – | Plays the jingle in the shared bottom player (`TrackPlaybackService.playInBar`, as Step 2); stops when leaving the page |
| Play storyboard | Faint text button | Outlined button |
| Scene row | Placeholder "No still yet", Edit invisible, Regenerate faint | Placeholder "Still N", Edit visible, Regenerate still outlined |
| Footer | Save and finish later outlined | Save and finish later as a quiet button |

Not added, because there is no data and nothing is invented: "10 credits" on Regenerate still and the credit sentence in the footer (Hemanth's pricing), the "Edited" badge (Vernon to confirm), a chosen voice (Vigneshwaran). The switch, Change, Edit, Delete and Regenerate are in Figma's place and greyed out until their tasks. The title follows the guideline size (h1 20px), not Figma's larger title. Checks: build check passes, 119/119 tests.

## 20. Same look as the Music and Video pages (21 Dec)

Rule from the user: no new colours, font sizes or spacing; copy what the finished Music and Video pages use. Every Storyboard value now comes from one of them:

| Storyboard part | Copied from | Values |
|---|---|---|
| Cards (idea, voiceover, music) | Spark tile `.sp-version` (PopIt `sd-know-card`) | `$slate-700`, 8px radius, 24px padding (16px on phones) |
| Card title row | Spark `.sp-panel-title` | 12px under the title |
| Labels and values | Spark details, Flick scene | `h6.subtext` label, global `p` text, `h3` titles, `h6.subtext` scene line (not bold) |
| Dividers, left rules, waveform | Spark `.sp-detail` | 1px `$slate-400` |
| Still box | Flick `.fl-scene-still` | `$slate-500`, 8px radius |
| Expand button | Flick `.fl-board-arrow` | round, 1px `$slate-400`, `$slate-900`, `$sparkle-500` icon |
| Avatar, cover | Spark `.sp-next`, Flick `.fl-scene-num` | `$slate-500` |
| Play / pause | Spark `.sd-chip-play` | 34px, `$sparkle-500` circle to play, `$pink-500` to pause |
| On/off switch | shared table `.ct-toggle-switch` | 36×20, 16px thumb, thumb `$sparkle-500` when on; track `$slate-300` (the table uses hex #686868, nearest token) |
| + Add scene | Video clips editor `.seq-ghost` | 1px dashed `$slate-400`, 8px radius |
| Disabled controls | shared table switch | opacity 0.35 |
| Buttons, headings, footer bar | global `.button` variants, `h1`–`h6`, `.grouped-btn` | unchanged |

Note: the finished pages use 8px corners (UI_GUIDELINES says 4px), so the Storyboard follows the pages. Checks: build check passes, 119/119 tests.

## 21. Task 5: edit the idea in place (21 Dec, Figma 02)

**Built**

| Part | What it does |
|---|---|
| Edit | Opens the idea card in place (no side panel) |
| Fields | Idea, Opening hook, Call to action with the shared `app-input-field` (floating labels, as Step 1), filled with the concept's values, limits from the API (1000 / 500 / 120 characters), trimmed |
| Keep scenes as they are | On once something changed. Saves the idea as a new version with the existing concept save (`PUT`, `base_version`), scenes sent as they are; the card stays open and shows "✓ Saved" until the next change |
| Done | Saves what changed, then closes; with nothing changed it just closes |
| Saving | "Saving…", Done and Keep scenes off; a second save cannot start |
| Errors | 409 "This concept changed since you opened it. Reload the page to see the latest version.", 422 message plus a message under each field, anything else Step 2's "We could not save your changes…"; the edits stay in the fields |
| After a save | Page rebuilt from the saved concept (title, summary, idea) without reloading stills and jingle; the selection moves to the new version (API) |
| Not active (shown as in Figma) | ✦ Suggest another (Vernon to confirm, model call), Update scenes to match (refine + credits, Vernon / Hemanth) |
| Code | Service `saveIdea` reuses `BrandConceptsService.save`; card OnPush, form built when editing starts and dropped (with its subscription) when it ends; page cancels a running save on leave. 131/131 tests, build check passes |

**Known gap (gap list 6):** stills are stored per concept version, so after any save the stills count as "from an earlier version" and the note appears, even though the scenes did not change. Needs stable scene ids (Pradeepraj).

**Test steps** (campaign 1, `node brands-storyboard-seed.js add` resets it afterwards)

1. Edit: the card turns into three fields with the current values; Keep scenes and Update scenes are greyed out; Suggest another greyed out.
2. Done without changes: the card closes, nothing saved.
3. Edit, change the hook: Keep scenes turns on. Click it: "Saving…", then "✓ Saved"; the card stays open.
4. Type again: "✓ Saved" goes away. Done: saved and closed, the read view shows the new text.
5. The note "Some stills were drawn from an earlier version…" appears (known gap above).
6. Long text: the fields stop at 1000 / 500 / 120 characters.
7. Stale version: open the page in two tabs, save in one, then save in the other: the 409 message shows, edits stay.
8. Stop the API, save: "We could not save your changes…", edits stay.

## 22. Commit (21 Dec)

| Repo | Branch | Commit | What |
|---|---|---|---|
| ivy-app | `feature/brands-storyboard` | `7f5d4f052` feat(brands): Storyboard page with in-place idea edit | 25 files: the `brand-storyboard` folder, `shared/utils/time-format.util` (+ spec), the route line in `user.routes.ts`. `environment.ts` left out. Not pushed |

Contents: main page (tasks 3–4), performance pass (15), Figma match (19), Music and Video page look (20), edit idea (21). 131/131 tests, build check passes.

## 23. Task 6: edit one scene in place (21 Dec, Figma 03)

**Built**

| Part | What it does |
|---|---|
| Edit (scene row) | Opens that row in place; the row is raised on Spark's tile surface (`$slate-700`, 8px). Regenerate still stays; Edit and Delete give way to "✓ Saved" and Done (Figma) |
| Fields | Scene title, Length (dropdown 1–90 s, the API's range), Voiceover, On-screen text, Visual, with the shared `app-input-field`; API limits 120 / 1000 / 200 / 1000 characters |
| Saving | Figma has no Save button, only "Saved": a changed field is saved when it is left, a new length at once. Each save is a new concept version with the existing concept save (that scene changed, the rest as it is). "Saving…", then "✓ Saved" until the next change |
| Done | Saves what is left, then closes; nothing changed: closes. Pressed while a save runs, it waits for that save, then closes (dropped if the save fails) |
| Still note | "Once you're done, regenerate the still so it matches the new visual direction." once the visual changed and the scene has a still (Figma) |
| One edit at a time | While the idea or a scene is open, the other Edit buttons are off |
| Errors | Same as the idea (409, 422, other); 422 paths `scenes.<i>.<field>` shown under that scene's fields; edits stay |
| Code | One save path and one subscription for idea and scenes (`runSave`), shared `EditState`; service `saveScene` reuses `BrandConceptsService.save`; the scene form and its subscriptions are dropped when editing ends. 141/141 tests, build check passes |

**Not built:** the "Edited" badge (no changed flag in the data, Vernon to confirm). **Known gap:** as with the idea, any save marks the stills as from an earlier version (scene ids, Pradeepraj).

**Test steps** (campaign 1; `node brands-storyboard-seed.js add` resets it)

1. Scene 2 Edit: the row is raised, fields show the scene values, other Edit buttons and the idea Edit are greyed out.
2. Change the title, click outside: "Saving…", then "✓ Saved"; the header line still shows the scene's length.
3. Pick a new length: saved at once; the page summary and Play storyboard total change.
4. Change the visual: the redraw note appears.
5. Type in a field and click Done straight away: it saves, then closes, showing the new text.
6. Edit, Done without changes: closes.
7. Two tabs: save the scene in one, then in the other: the 409 message, edits stay.

## 24. Task 6 fixes after the browser check (21 Dec)

The user checked task 6 in the browser against Figma.

| Found | Fix |
|---|---|
| Edit fields looked different from Figma (floating labels inside the fields) | Idea: boxed fields with small labels above (Figma 02). Scene: fields read as the scene's text and become a box when pointed at or clicked (Figma 03). Look copied from Flick's dark-page field (`.fl-scene-well`): `$slate-500` box, 8px radius, `$sparkle-500` border on focus; error border `$error-600` as Step 3. The shared floating-label fields are no longer used here |
| Title did not save on clicking outside | The shared field's trim step held the value until after the blur, so nothing had changed yet when the blur arrived. Plain inputs now; a test types and blurs a real input |
| Could not find Length | Moved into the scene's line, "Scene 2 · 5s ⌄", as in Figma; a test changes it there |
| A new length was not saved (found by the new test) | The change flag was updated after the length's own event; it is now worked out again before every save and Done |

143/143 tests, build check passes.

## 25. Second round of fixes after the browser check (21 Dec)

The user checked again in the browser (screenshot 13).

| Found | Fix |
|---|---|
| The length list was the browser's own white list with a scrollbar | Replaced by the app's action menu (`assets/components/action-dropdown`, the same menu as Flick's scene menu): dark list under "5s ⌄", the current length in `$sparkle-500`, a thin `$slate-400` scrollbar, closes on a pick or a click outside |
| The voiceover box showed a scrollbar | Voiceover and visual boxes grow to fit their text. New shared directive `textarea[appAutoGrow]` in `src/app/shared/directives/`, usable on any page |
| Edit on the idea did nothing while a scene was open | No more locking: Edit on another card closes the open one and opens the new one. Its changes are already saved, because leaving a field saves it. If a save is running, the switch waits for it, and is dropped if the save fails (so the message stays visible) |
| The idea did not save on clicking away | The idea now saves each field when you leave it, as the scenes do, with Saving… / ✓ Saved. "Keep scenes as they are" saves what is left and closes, as Done |
| Saving… / ✓ Saved on the scene title | Covered by a new page test that renders the real page and cards, types, clicks away and checks Saving… then ✓ Saved |

**Code.** The idea card and the scene row now share one base, `in-place-edit.ts` (`InPlaceEdit`). It holds the form, the change check, saving on leave, ✓ Saved, and running a Done or save pressed during a save once it ends. Each card only says which fields it has. Done stays clickable while saving; it waits for the save.

**Tests.** New `brand-storyboard.page.spec.ts` renders the page with the real cards and covers the scene title, the length menu, idea Edit while a scene is open, and switching during a save. 148 of 148 storyboard tests pass, and the build check passes. A colleague's `EnrichedProfilePanelComponent` test timed out once when the whole Brands folder ran together. It passes on its own, and this work does not touch it.

## 26. Common components for the Storyboard and Flick (22 Dec)

**Vernon, 22 Dec 7:56 AM:** "designs have to be just like what is there on the wireframes that Matt has designed - the flicks UI that you see is outdated and will all be changed to what Matt is doing now."

**What this means:**
1. Matt's wireframes give the layout, fields and order. The look is the IVY dark theme (UI_GUIDELINES, `_variables.scss`), as agreed at the start (section 2a).
2. The current Flick screens are not copied any more. Three looks taken from Flick so far will follow Matt's wireframes instead: the edit field box, the still box with its expand arrow, and the length menu.
3. The scene parts are built once, as common components that the Storyboard uses now and the Flick screens use later. This matches Vernon's rule of one version of each capability.

**Plan.** Common components go in a shared folder (`src/app/shared/scenes/`), not in the Brands folder:

| # | Common component | Made from | Used by |
|---|---|---|---|
| 1 | Scene row: still, "Scene N · Ns", title, voiceover, on-screen text, visual, actions, edit in place | `storyboard-scene` | Storyboard now, Flick later |
| 2 | Still box: shape (portrait, landscape, square), placeholder "Still N", expand, generating and failed states | part of `storyboard-scene` | Scene row, both pop-ups |
| 3 | Length menu "Ns ⌄" | part of `storyboard-scene` | Scene row |
| 4 | Audio card: voiceover or music, switch, play, waveform, Change | `storyboard-audio-card` | Storyboard now, Flick later |
| 5 | Edit in place base: saves a field when it is left, Saving… / ✓ Saved, Done | `in-place-edit.ts` | Scene row, idea card |
| 6 | Regenerate still pop-up (Figma 04) and still preview pop-up (Figma 05) | new, UI only | Storyboard now, Flick later |

**Rules for the common components:**
1. Plain data in, events out. They never call an API and never import a Brands or Flick service or model. Each page keeps its own service and does the saving.
2. Neutral names (scene, still, audio), not "storyboard" or "flick".
3. Layout from Matt's wireframes, look from the IVY dark theme only. OnPush, values worked out once, everything cleaned up on destroy.
4. The Brands-only parts stay in `brand-storyboard/`: the page, the idea card, the service and the view model.

**Done (22 Dec), Storyboard side.** Only names and places changed; the look and behaviour are the same.

| Common part | File (`src/app/shared/scenes/`) | Was |
|---|---|---|
| Types: scene fields, still, still shape, audio choice, edit state, scene limits | `scene.model.ts` | Brands Storyboard model |
| Card and field styles (`scene-card`, `scene-field`, `scene-field-inline`) | `_scenes.scss` | `_storyboard.scss` |
| Edit in place base | `in-place-edit.ts` | Storyboard folder |
| `app-scene-row` | `scene-row/` | `app-storyboard-scene` |
| `app-scene-still` (new, split out of the row) | `scene-still/` | part of the scene row |
| `app-scene-length-menu` (new, split out of the row) | `scene-length-menu/` | part of the scene row |
| `app-audio-card` | `audio-card/` | `app-storyboard-audio-card` |

The Brands folder keeps the page, the idea card, the service, the view and the Brands model. The common parts take plain data (scene fields and a still image) and never import a Brands model or service. Moved with `git mv`, so history is kept. Tests: 155 of 155 (Brands and shared scene parts, 5 new for the still and the length menu); build check passes.

**Flick is not changed now.** Flick code is being changed on other branches, so the Flick screens switch to these components later, after those branches are merged. This is on [Pending](../pending.md), section 1.2, item 1.

## 27. Plan and clean-up (22 Dec)

**Today's plan (sent to Vernon):**
1. Common scene components following Matt's wireframes, for the Storyboard now and the Flick screens later. ✅ Committed `9579537c9`.
2. Regenerate still pop-up (Figma 04) and still preview pop-up (Figma 05), UI only.
3. Generate missing stills with each scene's state, and add and delete scene.

**Stashes removed (22 Dec).** None was needed any more. Each can still be brought back for a while with `git stash apply <id>`.

| Stash | What it was | Why removed | Id |
|---|---|---|---|
| Task 6 backup (21 Dec) | Edit scene in place | Committed in a newer form (`0e44b417c`) | `576012ca2` |
| GitHub Desktop's own | Older copy of the page | Committed in full (`e8cdfa749`) and changed since | `9fa45257c` |
| Page shell (on hold, 21 Dec) | Route and service changes in other developers' files | Against the build approach (section 11); nothing uses it | `4c1aed35a` |
| Local `baseUrl` (`perf/bundle-optimization`) | `baseUrl: http://localhost:4000` | The same change is already in the local `environment.ts` (never committed) | `4cbcd46cd` |

## 28. Task 7: regenerate still pop-up, UI only (22 Dec, Figma 04)

> **Superseded 22 Dec evening:** Matt's new Figma replaced this choose view (Current / New 1 / New 2) with one new still and Undo (Figma 10–12). The choose view and its code were removed; see section 32. Kept below as the record of what was built.

Built as a common component (section 26). First named `app-still-options-dialog`; since section 29 it is `app-still-dialog` in `src/app/shared/scenes/still-dialog/`, the choose view.

| Part | What it does |
|---|---|
| Regenerate still (scene row) | On when the scene has a still, and opens the pop-up. Generate still (no still yet) stays off until item 2 of the plan |
| Title and subtitle | "New stills for scene N", "scene title · Ns" |
| Large preview | The chosen still in a wide frame, the whole still shown, its name ("New 1") on the corner |
| Choices | Current (the scene's still), New 1, New 2. The chosen one is outlined in `$sparkle-500` with a tick; clicking another previews it. New 1 is chosen when it opens, as in Figma |
| Visual | The scene's visual description |
| Try again | Active; sends `retry`. Nothing is drawn until the API is hooked up (Pending 1.2, item 2). No credit number yet |
| Keep current | Closes the pop-up, nothing changed |
| Use this still | Active; sends the chosen option's id and closes the pop-up. Saving it as the scene's still waits for the API |
| Close | ×, Esc or a click outside |

**Look.** Overlay as the Clips details page's floating player (used by Step 2's frame view), box on the cards' surface and padding (`_scenes.scss`), global buttons. The still box got two options for this: fill a wide frame, and hide the expand button.

**Code.** Plain data in (`StillOptionsView`, worked out once by the page when it opens), events out (`closed`, `retry`, `used`). Tests: 164 of 164 (new: the pop-up, Regenerate on the scene row, the pop-up data, the page opening and closing it); build check passes.

**How to check:** open campaign 1's Storyboard. Click **Regenerate still** on a scene: the pop-up opens with "New stills for scene N", New 1 chosen. Click **Current**: the preview shows the scene's still. Close with **Keep current**, **Use this still**, ×, Esc or a click outside. Campaign 2 scenes 3 and 4 (no still): Generate still is greyed out (item 1 of the plan).

**Fixes after the browser check (22 Dec).**

| Issue | Fix |
|---|---|
| The pop-up was taller than the screen and showed the browser's grey scrollbar | 720px wide as in Figma; on a short screen the whole box gets narrower (never below 400px) so the stills keep their 16:9 frame and everything fits. Only on a very short screen a thin scrollbar in the page's colours |
| Did not look like Figma 04 (second check) | Plain × instead of the round button; preview kept 16:9 (it was squashed); spacing between parts 16px as in Figma; Try again on the content's left edge. IVY buttons, colours and dark theme kept; no credit number on Try again (no price data) |
| Try again and Use this still were greyed out | The user's decision: this is the front end, so both are active now. The API hook-up is listed in [Pending](../pending.md) 1.2, item 2 |

Tests after the fixes: Storyboard and shared scenes 70 of 70; build check passes.

## 29. Still preview pop-up (22 Dec, Figma 05), same component as Figma 04

> **Updated 22–23 Dec:** the `choose` mode is gone; `app-still-dialog` is the preview only, and since 23 Dec also the frame of the storyboard player (`wide`, content slots, `visual: null`). See section 32 (tasks 2, 3 and 5).

The user's call: one pop-up component, its content changed by input, not a second pop-up. `app-still-options-dialog` was renamed `app-still-dialog` (not committed yet, so nothing else used the old name) and `StillDialogView` got a `mode`.

| `mode` | Figma | Shows |
|---|---|---|
| `preview` | 05 | "Scene 1 · Busy morning at home", "6s · concept title", the still large in a 16:9 frame, Visual on the left, **Regenerate still** on the right |
| `choose` | 04 | As in section 28: Current / New 1 / New 2, Try again, Keep current, Use this still |

| Part | What it does |
|---|---|
| Expand button on the still (scene row) | Active now (was shown, off). Shown only on a drawn still. Opens the pop-up in `preview` |
| Regenerate still in the preview | The same pop-up switches to `choose` for that scene |
| Regenerate still on the scene row | Opens the pop-up in `choose` directly, as before |
| Close | ×, Esc or a click outside, in both modes |

**Code.**
- `scene.model.ts`: `StillDialogMode = 'preview' | 'choose'`, and `mode` on `StillDialogView`.
- `scene-still`: `expand` output; `scene-row`: `previewRequested` output.
- `still-dialog`: one template, the parts picked by `view.mode`; new `regenerate` output.
- Page: `toStillDialogView(row, mode, conceptTitle)` builds the view once when the pop-up opens; `openStillDialog(row, mode)`, `switchStillDialogToChoose()`, `closeStillDialog()`.
- Flick can use the same pop-up later with its own view data (Pending 1.2, item 1).

Tests: Storyboard and shared scenes 75 of 75 (new: expand button, preview mode, the preview data, the page going from the preview to the choices); build check passes.

**How to check:** campaign 1's Storyboard. On a scene with a still, click the round expand button on the still: the preview opens with "Scene N · title", "Ns · concept", the still large, the visual and Regenerate still. Click **Regenerate still**: the same pop-up shows "New stills for scene N" with the three choices. Close with ×, Esc or a click outside.

## 30. Add, delete and reorder scenes (22 Dec, Figma 01, 06, 07)

The user's call (22 Dec): no still states (not in Matt's Figma; other developers own other screens). Only the Storyboard's Figma screens, starting with what was still missing: Add scene, Delete, drag and drop.

**API check first.** The concept save (PUT with `base_version`) already takes a changed scene list: 1 to 12 scenes for a manual edit, renumbered 1..n in the order sent, every scene text optional (`conceptRules.js`). So add, delete and reorder use the same save; no API change.

| Part | What it does | Copied from |
|---|---|---|
| **+ Add scene** | Adds an empty 5s scene at the end, saves, then opens it to fill in. At 12 scenes the box gives way to "A storyboard has up to 12 scenes." | Step 2's Add scene (5s default) |
| **Delete** (bin icon) | Asks first: "Do you really want to delete this scene?", "Scene N · title is removed from this storyboard." (+ "Its still is removed with it."), **Yes, go ahead!** / **No, cancel the deletion**. Hidden when only one scene is left | The app's delete pop-up (global `.popup-blk`), as on the Music details page; Step 2 hides Remove at one scene |
| **Drag** (handle) | The row lifts on the cards' surface with a shadow; a dashed slot shows where it lands; the other rows slide (Figma 06). Numbers update at once and each still moves with its scene (Figma 07) | Angular CDK drag and drop (already installed); slot as the Add scene box's dashed border |
| **Arrow up / down** on the handle | The same move by keyboard; the focus stays on the moved scene's handle | – |
| Saving | The new list shows at once, "Saving…" under Scenes. If the save fails, the list goes back as it was with the message (409: reload; else "We could not save the scene changes. Please try again.") | Step 2's wording |
| An open card | Closes first (its changes are already saved on leaving a field). With an unsaved failed edit open, the list does not change: "Finish the open edit first…" | – |

**Code.**
- Shared `scene-row`: the handle is a button with `cdkDragHandle`, arrow keys give `moveRequested(-1 / 1)`; the bin is active, `deleteRequested`, `canDelete` input; drag preview and slot styles on the row itself, so Flick gets the same look.
- `scene.model.ts`: `SCENE_LIMITS.minScenes` / `maxScenes` (1, 12).
- `brand-storyboard.view.ts`: `newScene()`, `withScenes(data, scenes)` renumbers and moves each still with its scene.
- `brand-storyboard.service.ts`: `saveScenes(view, next)`, the same concept save.
- Page: `addScene`, `askDeleteScene` / `confirmDeleteScene`, `dropScene`, `moveSceneBy`, one `changeScenes` path; one save at a time for the idea, a scene or the list.

**Known gap.** The API keeps stills by scene number. On the page each still follows its scene; after a reload a moved scene shows the still stored under its new number. Needs scene ids (Pradeepraj): [Pending](../pending.md) 1.2, item 6.

Tests: Storyboard and shared scenes 85 of 85; all Brands and shared 178 of 178; build check passes.

**How to check** (campaign 1's Storyboard):
1. **+ Add scene**: a new empty "Scene N · 5s" appears at the end and opens to fill in.
2. Bin on a scene: the confirm opens. **No, cancel the deletion** keeps it; **Yes, go ahead!** removes it and the numbers and total update.
3. Drag a scene by its handle (⋮⋮) below another: it lifts, a dashed slot shows, the numbers update after the drop, its still goes with it.
4. Click a handle, then press arrow down / up: the scene moves one place.
5. Delete down to one scene: its bin is gone.

**Fixes after the browser check (22 Dec).**

| Issue | Fix |
|---|---|
| "Make a new component for the delete confirm?" | Checked: the app has no shared pop-up confirm component (`app-delete-confirmation` is an inline table-row confirm tied to `artist_id`). Every page writes the global `.popup-blk` pop-up, as the Music details page does; the Storyboard does the same. No new component |
| Code written twice | The idea, one scene and the scene list now share one save in the service (`saveScenesOrIdea`); the page shares one error message helper |
| A scene without a still showed only "Still 6", no box | The still box was `$slate-500`, the page's own colour. It now sits one step off its surface: `$slate-700` on the page, `$slate-500` in the still pop-up, an open row and a lifted row (`--scene-still-bg`). Same for 9:16, 16:9 and 1:1 boxes |
| The lifted row had a scrollbar and did not look like Figma 06 | Its height follows its content, no scrollbar; on the cards' surface with the card padding, rounded, with a shadow |
| No tilt, not smooth | The lifted row leans the way it moves (down: anticlockwise, up: clockwise, 1.5°; flipped after the browser check), eases back level when held still (160 ms) and on drop; 240 ms ease. The other rows slide (250 ms) |
| Flicker after a drop | Rows had the scene number as their key, which changes on a move, so every row was drawn again. Each scene now keeps a page-only key when it moves (`sceneKeys`), so rows are moved, not redrawn |

Tests after the fixes: all Brands and shared 180 of 180; build check passes.

### 30.1 Storyboard Figma: what is still not built

Updated 23 Dec after section 32.

| # | Figma part | Screen | Now | Pending |
|---|---|---|---|---|
| 1 | Voice picker (Change on Voiceover) | 08 | ⬜ Voice data | 1.1, item 5 (Vigneshwaran) |
| 2 | Music picker (Change on Music) | 09 | ⬜ Catalogue and upload data | 1.1, item 6 (Vigneshwaran) |
| 3 | Credit numbers (regenerate, make video, footer note, Add credits) | 01, 10–12, 19, 20 | 🟡 Static design numbers shown in the pop-ups; real prices and balance from Hemanth | 1.1, item 7 (Hemanth) |
| 4 | Play storyboard · 30 sec | 01, 13–18 | ✅ Built 23 Dec (section 32, task 5) | – |
| 5 | Voiceover and Music on/off switches | 01 | ⬜ Needs a saved field | 1.2, item 3 (Vernon) |
| 6 | **Edited** badge on a scene | 01, 06, 07 | ⬜ Needs a per-scene "changed" flag | 1.2, item 3 (Vernon) |
| 7 | Suggest another hook, Update scenes to match · credits | 02 | ⬜ Not in the written task | 1.2, item 3 (Vernon) |
| 8 | Regenerate still drawing and saving | 10–12 | 🟡 Front end built; API with the backend work | 1.2, item 2 |
| 9 | Brand selector in the top bar | all | ⬜ The shared app header (other team) | – |

## 31. Review summary for the UI review (22 Dec)

Everything built so far on one page, for the review with the senior: [Brands – Task 04 Storyboard, review summary](./2026-12-22-brands-storyboard-review.md). **Updated 23 Dec** with everything from section 32 (summary pop-up, regenerate flow, Undo, player, Make your video, Edit your storyboard?, commits up to `d8431049f`, 205 tests). Commits, what each Figma screen does, every new and edited file, components with their inputs and outputs, services, existing code used, API calls, packages (none added), tests, open items.

**Deferred (user, 22 Dec):** removing the old Storyboard parts from Step 2 (scene frames, Generate visuals, large frame view, scene edit and Add / Remove scene in the Edit panel) and what Step 2's Edit panel keeps. Done another time, after merging the 16 new commits on `brands/brands-campaign` (Santhosh's workflow and step bar).

## 32. Matt's new Figma changes (received 22 Dec evening): built 22–23 Dec

Eleven new screens. They change the regenerate still flow, add Play storyboard, and add two credit confirmations around making the video. Same rules as before: Matt's layout, fields and order; IVY dark theme; reuse what exists, one version of each part.

### 32.1 The screens

| # | Screen | Image |
|---|---|---|
| 10 | Regenerate Scene N still (confirm) | ![](/img/brands-storyboard/10-regenerate-still-confirm.png) |
| 11 | Regenerating Scene N still… | ![](/img/brands-storyboard/11-regenerating-still.png) |
| 12 | New still ready | ![](/img/brands-storyboard/12-new-still-ready.png) |
| 13 | Play storyboard, scene 1 of 5 | ![](/img/brands-storyboard/13-play-scene-1.png) |
| 14 | Play storyboard, scene 2 of 5 | ![](/img/brands-storyboard/14-play-scene-2.png) |
| 15 | Play storyboard, scene 3 of 5 | ![](/img/brands-storyboard/15-play-scene-3.png) |
| 16 | Play storyboard, scene 4 of 5 | ![](/img/brands-storyboard/16-play-scene-4.png) |
| 17 | Play storyboard, scene 5 of 5 | ![](/img/brands-storyboard/17-play-scene-5.png) |
| 18 | Play storyboard, end (Replay / Close) | ![](/img/brands-storyboard/18-play-end.png) |
| 19 | Make your video (confirm) | ![](/img/brands-storyboard/19-make-your-video.png) |
| 20 | Edit your storyboard? (confirm) | ![](/img/brands-storyboard/20-edit-your-storyboard.png) |

### 32.2 What each one is

**A. Regenerate still, one new still with undo (10, 11, 12).** Replaces Figma 04 (Current / New 1 / New 2 to choose from).
1. **10 Confirm:** "Regenerate Scene 1 still"; "Busy morning at home. IVY Amplify makes a new still from this scene. You can undo it afterwards."; the current still large; **What should change? (optional)** text box ("e.g. brighter kitchen, show the pack"); rows **Regenerating this still · 10 credits** and **Your balance · 24,940 credits**; **Regenerate · 10 credits** and **Cancel**.
2. **11 Working:** spinner; "Regenerating Scene 1 still…"; "This takes a few seconds. Your new still will appear in the scene."; the still faded; the same two rows; **Regenerating…** button, off.
3. **12 Done:** tick; "New still ready"; "Scene 1 has a new still. You can undo it from the scene if you prefer the old one."; the new still with the expand button; **Credits used · 10 credits**, **Your balance**; **View storyboard**.
4. Opened from **Regenerate still** on a scene row and from the still preview (Figma 05).
5. **Undo** on the scene after a regenerate (not drawn in these screens; the text says it is "from the scene").

**B. Play storyboard (13–18).** The **Play storyboard · N sec** button becomes active.
1. Title "Quick Home Chai Magic · 30 sec"; under it "Scene 2 of 5 · Introducing the tea bags"; × to close.
2. The scene's still large, its **on-screen text** as a caption at the bottom ("Whole spices, real flavour").
3. Play / pause, a progress bar in **one segment per scene, each as long as its scene**, filled as it plays; time "0:11 / 0:30".
4. Note: "**Preview only.** This is an animated storyboard to help you check pacing, timing and structure. Your finished video is made in the next step."
5. **18 End:** "End of storyboard", **Replay** and **Close** in the middle, bar full, "0:30 / 0:30".

**C. Make your video (19).** Opened by **Use this concept** in the footer.
1. "Make your video"; "Here's what goes into your video. It takes a few minutes to make, and you can leave this page while it works."
2. **In this video:** Concept (title), Storyboard (5 scenes · 30 sec), Voiceover (Aanya – Warm, Friendly · Hindi), Music (Chai Mornings · IVY catalogue), **Making your video · 400 credits**, Your balance.
3. **Make video · 400 credits** and **Back to storyboard**.

**D. Edit your storyboard? (20).** When the storyboard is opened again after a video was made.
1. "Edit your storyboard?"; "Changing scenes means making your video again. Your current video stays saved until the new one is ready."
2. **Making your video again · 400 credits**, Your balance.
3. **Go to storyboard** and **Cancel**.

### 32.3 Build plan (front end first, as before)

| # | Task | Reuse / where | Notes |
|---|---|---|---|
| 1 ✅ 22 Dec | **One common confirm pop-up** for 10, 11, 12, 19, 20: optional icon (tick or spinner), title, text, optional still, optional text box, label / value rows (cost in bold), primary and secondary button | New `shared/scenes` component (neutral name, e.g. `app-summary-dialog`); overlay and box from `still-dialog` moved into one shared mixin in `_scenes.scss`, so both pop-ups share the look | One component, content from a view object (as `still-dialog`); no getters; OnPush |
| 2 ✅ 22 Dec | **Regenerate still flow** 10 → 11 → 12 on the page; Regenerate still on the row and in the preview open step 10 | Summary pop-up (task 1), `app-scene-still` (fill, expand) | Front end: step 11 shows while a fake wait runs, then 12; the real call comes with the backend work |
| 3 ✅ 22 Dec | **Remove the Figma 04 choose view** (Current / New 1 / New 2, Try again, Keep current, Use this still) from `still-dialog`; it keeps the preview (05) only | `still-dialog`, `toStillDialogView`, specs | Replaced by task 2; one version only |
| 4 ✅ 22 Dec | **Undo** on a scene after a new still | Scene row | Needs the old still kept (backend). Front end: keep the previous still on the page until reload. Ask Matt where Undo sits on the row (not drawn) |
| 5 ✅ 23 Dec | **Play storyboard player** 13–18 | New common `shared/scenes` component (e.g. `app-storyboard-player`); `app-scene-still` (fill), `formatClock` | Timer per scene by its length; segments sized by length; pause / play / replay; × and Esc; timer cleared on close and destroy |
| 6 ✅ 23 Dec | **Make your video** 19 from Use this concept | Summary pop-up (task 1) | Make video goes to today's next step (Step 3) until Santhosh's workflow is merged |
| 7 ✅ 23 Dec (not wired) | **Edit your storyboard?** 20 | Summary pop-up (task 1) | Its entry point is outside this page (after a video exists); build it, wire it when that page is known |
| 8 | Tests, docs, screenshots | – | – |

**Task 1 done (22 Dec):** `app-summary-dialog` in `src/app/shared/scenes/summary-dialog/`.
- Input `view: SummaryDialogView` (in `scene.model.ts`): `icon` ('done' tick, 'busy' = the app's `app-lottie-loader` compact, or none), `title`, `text`, `still` (16:9 frame, `faded`, `expandable`), `note` (optional text box), `rowsHeading`, `rows` (label / value, `strong` for a cost), `primary` (`label`, `busy`), `secondary`.
- Outputs: `confirmed` (with the typed note), `closed` (second button, Esc, click outside; never while busy), `expand`.
- Overlay, box and × moved into shared mixins in `_scenes.scss` (`scene-dialog-overlay`, `scene-dialog-box`, `scene-dialog-close`); the still pop-up uses them too, its look unchanged. Box 520px wide.
- Not on the page yet: it shows from task 2. Tests: 5 new; all Brands and shared 185 of 185; build check passes.

**Tasks 2 and 3 done (22 Dec):** Regenerate still now opens the summary pop-up; the Figma 04 choose view is gone.
1. **Where it opens:** Regenerate still on a scene row, and Regenerate still in the still preview (05), which closes the preview first.
2. **10 Confirm:** "Regenerate Scene N still", the scene title in the text, the current still, the **What should change? (optional)** box, **Regenerate** and **Cancel**.
3. **11 Working:** the app loader, "Regenerating Scene N still…", the still faded, **Regenerating…** off. Esc and a click outside do nothing while it works.
4. **12 Done:** tick, "New still ready", the still with its expand button (opens the preview), **View storyboard** closes.
5. **Front end only:** 11 shows for 2.5 s, then 12. The still on the row does not change yet, and the typed note is not sent yet; both come with the backend work (32.5). The wait's timer is cleared on close and when leaving the page.
6. **Credits (static for now):** Figma's numbers are shown: **Regenerating this still · 10 credits**, **Your balance · 24,940 credits**, button **Regenerate · 10 credits**; on 12 **Credits used · 10 credits** and **Your balance · 24,930 credits** (balance − cost). They are one constant, `STATIC_STILL_CREDITS` in `brand-storyboard.component.ts`; with the backend work the shared pricing (Hemanth) and the real balance replace it. Passing `null` hides the lines and the number on the button.
7. **Code:** `toRegenerateView(row, step, credits)` in `brand-storyboard.view.ts` builds each step; types `RegenerateStep` and `StillCredits` in `brand-storyboard.model.ts`. `still-dialog` is preview only now: `StillDialogView` is `title`, `subtitle`, `visual`, `still`, `placeholder`, `label`; outputs `regenerate` and `closed`. Removed: `StillDialogMode`, `StillOption`, the choose markup and styles, `retry` and `used`.
8. **Tests:** 189 of 189 (Brands and shared); build check passes.

**Task 4 done (22 Dec): Undo on a scene.**
1. After a regenerate reaches **New still ready** (12), that scene's row shows **Undo**, next to Regenerate still, before Edit (a link like Edit). Matt did not draw where it sits: placed there for now, to confirm (32.4).
2. Several scenes can show Undo at once. It goes with its scene when scenes are moved; deleting the scene removes it. Hidden while the row is being edited, like Edit.
3. **Front end only:** the still does not really change yet, so Undo only removes the button; kept on the page until reload. With the backend, Undo puts the previous still back (32.5).
4. **Code:** `app-scene-row` input `canUndo`, output `undoRequested`, label "Undo Scene N's new still" worked out in `afterChanges`. The page keeps `undoable` (row key → true), a new object on each change, read in the template as `undoable[row.key]` (no method call); `undoStill(row)`; `withoutKey` helper.
5. **Tests:** 191 of 191 (Brands and shared); build check passes.

**Task 5 done (23 Dec): Play storyboard player.**
1. **Play storyboard · N sec** is active now (off only with no scenes). It opens the player, which starts playing at once.
2. **Playing (13–17):** "Concept · N sec"; "Scene k of n · title"; the scene's still in a 16:9 frame with its **on-screen text** as a caption (none when empty); play / pause (Spark's round button, as on the Music card); the bar in one segment per scene, each as wide as its scene is long, filled as it plays; "0:11 / 0:30"; the **Preview only** note.
3. **End (18):** "End of storyboard", bar full, **Replay** and **Close** in the frame; play also starts again.
4. Closes on ×, Close, Esc or a click outside. Plays the scenes as they are on the page at that moment (after moves and edits). Stills only: no voiceover or music yet (question 3 below).
5. **Code:** new common `app-storyboard-player` in `src/app/shared/scenes/storyboard-player/`, holding only the playing: input `view: StoryboardPlayerView` (`title`, `scenes: PlayerScene[]` with `title`, `seconds`, `still`, `placeholder`, `label`, `caption`; types in `scene.model.ts`), output `closed`. One 100 ms timer, stopped on pause, end, close and destroy. What the template shows (scene, bar fills, time, play label) is worked out on each tick; OnPush. Page: `toPlayerView(view)` in `brand-storyboard.view.ts`, `openPlayer()` / `closePlayer()`.
6. **Reuse (user's review, 23 Dec):** the player draws itself **inside the still pop-up** (`app-still-dialog`), not its own copy: overlay, box, title and line, ×, the 16:9 still, Esc and click outside all come from it.
   - `app-still-dialog` gained: input `wide` (960px box for the player; 720px preview stays), a slot on the still (`stillOverlay`: the caption, or Replay / Close at the end) and a slot below it (the controls and note). `StillDialogView.visual` is `null` for the player, which hides Visual and Regenerate still.
   - Spark's round play / pause button moved into the mixin `scene-play-button` in `_scenes.scss`; the Music card and the player both use it (Music card look unchanged).
7. **Tests:** 200 of 200 (Brands and shared); build check passes.

**Task 6 done (23 Dec): Make your video.**
1. **Use this concept** (footer) now opens **Make your video** in the common summary pop-up, no new component.
2. Text as designed; **In this video**: Concept (title), Storyboard ("5 scenes · 30 sec", from the page now), Voiceover (**Not chosen yet**: the voice picker is not on the page yet), Music (name · source, e.g. "Sparkle jingle · IVY Sparkle"; "Not chosen yet" without music), **Making your video · 400 credits** (bold), **Your balance · 24,940 credits**.
3. **Make video · 400 credits** goes to today's next step (Step 3) until Santhosh's workflow decides it; starting the video comes with the backend. **Back to storyboard**, Esc or a click outside close it.
4. **Credits:** static like the regenerate pop-up: one balance (24,940) shared by both; costs 10 (still) and 400 (video), constants in `brand-storyboard.component.ts` (`STATIC_BALANCE`, `STATIC_STILL_CREDITS`, `STATIC_VIDEO_CREDITS`).
5. **Code:** `toMakeVideoView(view, credits)` in `brand-storyboard.view.ts`; page `openMakeVideo()`, `closeMakeVideo()`, `makeVideo()` (was `continue()`). `StillCredits` renamed `Credits` (cost of any paid action plus balance). `AudioChoice` gained `source` ("IVY Sparkle"; '' for a voice).
6. **Code comments:** no Figma, designer or screen-number references in code (user's rule, 23 Dec); those stay in these docs only. All earlier ones were removed.
7. **Tests:** 203 of 203 (Brands and shared); build check passes.

**Task 7 done, not wired (23 Dec): Edit your storyboard?**
1. Built as data for the common summary pop-up: `toEditStoryboardView(credits)` in `brand-storyboard.view.ts`. Title, text as designed, **Making your video again · 400 credits** (bold), **Your balance**, **Go to storyboard** and **Cancel**. No credit lines when `credits` is null.
2. **Not shown anywhere yet.** Its "Go to storyboard" means it opens from the page that has the made video (Create step, Santhosh's workflow) and leads to the Storyboard. The campaign data has no "video made" information yet.
3. **To wire it** (that page): `<app-summary-dialog [view]="toEditStoryboardView(credits)">` built once in the component, `confirmed` → navigate to `storyboardUrl(campaignId)`, `closed` → close. No new component.
4. Balance in the design is 24,540 (after one video); the real balance comes from the backend.
5. **Tests:** 205 of 205 (Brands and shared); build check passes.

### 32.4 Questions to ask before or while building

| # | Question | Who |
|---|---|---|
| 1 | Credit numbers and balance: which pricing and balance source? (The app has `getSparkCredits()` for Sparkle credits and Step 4's cost estimate.) Figma's numbers (10 credits, 24,940) show as static placeholders until then. | Hemanth, Vernon |
| 2 | Where is **Undo** on the scene row after a new still? Built for now as a link next to Regenerate still, before Edit. | Matt / Vernon |
| 3 | Does Play storyboard play the voiceover and music, or stills and captions only? | Vernon |
| 4 | Where does **Edit your storyboard?** appear (which page and button)? Built, waiting for its entry point; how does a page know a video was made? | Vernon / Santhosh |
| 5 | Does **Make video** go to Step 3 (Create) or straight to making the video? | Santhosh (workflow) |

### 32.5 Backend for these (after the UI review with Santhosh)

1. Regenerate one scene's still with the optional "What should change?" note (the existing `POST /concepts/:id/storyboard` with `scene_numbers`, plus the note in the still prompt).
2. Keep the previous still so the scene can **Undo** to it.
- Replace the static regenerate credits (`STATIC_STILL_CREDITS`: 10 credits, balance 24,940) with the real cost and balance.
3. Stills kept per scene id, not number, so reorder and delete keep the right stills after a reload (Pradeepraj).
4. Credit charge and balance once Hemanth's pricing is ready.

## 33. Team handover doc (23 Dec)

A doc for the whole team, so everyone knows which parts I built, who owns what, and what to do before changing or taking over a part: [Brands Storyboard – shared components and handover](https://claude.ai/artifact/Lsd8so2333D3SdWcBeQDNH). Private until I share it.

1. **Design screens and what shows them:** every Storyboard-area frame of the IVY Amplify 2.0 – Brand Campaign Journey design file (Stage 01 overlays, Stage 03 v4 screens, demo components) mapped to the part that shows it, with a Status dropdown and an owner.
2. **New shared components:** the seven components, `InPlaceEdit`, `scene.model.ts` types, `_scenes.scss` mixins, `appAutoGrow`, `formatClock`, with inputs and outputs.
3. **Storyboard page files:** page, `BrandStoryboardService`, view builders, model, idea card; all API calls through the existing `BrandConceptsService`.
4. **Changes to common and existing files:** only `user.routes.ts`; no packages; app parts reused as they are.
5. **Other screens that can reuse the parts:** Generating modal (02c), credit cost pop-up (2b), What happens next, Favourite note (08b), Make your video · making (05) → `app-summary-dialog`; voice and music pickers → `app-audio-card`; Flick screens → all scene parts; concept cards → `app-scene-still`.
6. **Change and handover rules:** tell the owner before changing a part; announce every change with the screens that use it; register a new use of a part; taking over = say so in the channel and change the owner cell; the test command.
7. **Open points and integration owners:** credits (Hemanth), pickers (Vigneshwaran), Make video destination and Edit your storyboard? entry (Santhosh, Vernon), Undo placement and player audio (Matt, Vernon), stills after reorder (Pradeepraj), backend (me), UI review (Santhosh).

**Rule from 23 Dec:** no design-tool, designer or screen-number references in code comments, test names or commit messages; they live in these docs (all earlier ones removed in `c5f999b62`). Earlier commit messages that mention Figma (`7a43fc03c`, `4795ef691`) are left as they are (not pushed; rewording would rewrite history).

## 34. Progress report for the team (22 and 23 Dec)

Screenshots and a PDF report for the Slack update, kept in `C:\Users\IVY\Pictures\story board review` (Slack takes at most 10 images, so the PDF carries them all).

- **22 Dec:** `Brands Storyboard - progress 22 Dec.pdf`, 12 screens (main page to still preview, with the old New stills pop-up).
- **23 Dec:** `Brands Storyboard - progress 23 Dec.pdf`, 17 screens, with an intro (working now, changed since 22 Dec, not yet). The images were renamed into walk-through order. The old still preview and New stills images (11 and 12 from 22 Dec) were removed, as that pop-up was replaced, and the new screens were numbered on from 11:

| # | Image | Shows |
|---|---|---|
| 01 | `01 Main screen.png` | The page |
| 02 | `02 Edit the idea.png` | Idea edited in place |
| 03 | `03 Music play.png` | Jingle in the bottom player |
| 04 | `04 Scene length.png` | Length menu |
| 05 | `05 Edit a scene.png` | Scene edited in place |
| 06 | `06 Scene saving.png` | "Saving…" |
| 07 | `07 Scene saved.png` | "✓ Saved" |
| 08 | `08 Add scene.png` | + Add scene |
| 09 | `09 Delete scene.png` | Delete confirm |
| 10 | `10 Reorder scenes.png` | Drag with tilt |
| 11 | `11 Regenerate still - confirm.png` | Figma 10 |
| 12 | `12 Regenerate still - regenerating.png` | Figma 11 |
| 13 | `13 Regenerate still - new still ready.png` | Figma 12 |
| 14 | `14 Undo on the scene.png` | Undo on the row |
| 15 | `15 Play storyboard.png` | Figma 13–17 |
| 16 | `16 Play storyboard - end.png` | Figma 18 |
| 17 | `17 Make your video.png` | Figma 19 |

Edit your storyboard? (Figma 20) has no screenshot: it is not wired to a page yet. The report is made from the images by a small script (base64 HTML printed to PDF with headless Chrome), so it opens on any computer.

## 35. Moved to `feature/brands-storyboard-v2` (23 Dec)

The team's shared branch `brands/brands-campaign` had 18 new commits since this work started. A new branch, `feature/brands-storyboard-v2`, was made from its latest commit (`f3fae0ebd`) and this task's commits were copied on top (the Revert / Reapply pair left out, as they cancel). The old `feature/brands-storyboard` is kept as it was.

- Our 10 commits: `git log --oneline origin/brands/brands-campaign..feature/brands-storyboard-v2`.
- Only `user.routes.ts` was changed on both sides; git merged it (New Campaign, Storyboard and Credit history routes all there).
- Build passes; 318 brands, scenes and time-format tests pass (205 ours).

**New on the shared branch and what it means for the Storyboard**

| Change | By | Effect on us |
|---|---|---|
| Production method workflow (`brand-campaign-workflow.ts`) and `BrandStepBarService` | Santhosh | **Must adopt.** Our page still has its own fixed four steps and Make video goes to Step 3. Use `stepBars.for(campaignId, 'concepts')` for the bar and badge, and `bar.goNext()` / `bar.nextRoute()` for Make video. For "Let IVY Amplify create for me" the next step (Create) has no page yet, so Make video must stay off there. |
| Credits API and state (`credit.service.ts`, `credit-balance.service.ts`, `credit.model.ts`) | Hemanth | **Can use.** Balance from `CreditBalanceService.balance$` (`available`) replaces `STATIC_BALANCE`; cost from `getQuote(operation)`; reserve / settle / release around a real regenerate. Their `storyboardImageOperation()` says 15 credits a scene image; our placeholder says 10: confirm with Hemanth. Their `CreditConfirmOperation` describes a credit confirm pop-up not built yet; our `app-summary-dialog` already does this, so offer it to avoid two pop-ups. |
| New Campaign page, routes `NEW` | Santhosh | None. |
| Brief step (Step 1) rework | Alwin | None. |
| Step 3 booking modes, Step 4 bar | Santhosh | None. |
| Chip select field, selectable cards, upload clips, header account menu, `_brands-page.scss` select-arrow fix | Santhosh / Hemanth | None; the select-arrow fix applies to our page too (shared partial). |

## 36. Still image generation: what exists, question for Vernon (23 Dec)

Checked read-only on ivy-api `origin/brands/brands-campaign`, `origin/dev` and the Flicks branches.

| Path | Where | Model | Status |
|---|---|---|---|
| Brands OpenAI image provider (`openaiImageProvider.js`, Alwin, 16 Nov) | `brands/brands-campaign` and `dev` | `gpt-image-2` (`BRANDS_IMAGE_MODEL`) | **Default** when the OpenAI key is set (`BRANDS_STORYBOARD_PROVIDER=openai` in `env.example`). Product images and the character sheet as references, saved to GCS, one `ai_requests` row per call. Draws Step 2's stills today. |
| Flick server to server (`flickProvider` in `storyboardProviders.js`) | same | `wan-2.1` (`FLICK_IMAGE_MODEL`) | Existing, chosen by `BRANDS_STORYBOARD_PROVIDER=flick`. |
| Flicks AI gateway (`src/ai-gateway`) | Flicks branches only (not `brands/brands-campaign`) | ByteDance Seedream 5.5 / 5.0 flash (images), Seedance (video) | Not merged into Brands. |

So OpenAI for the Storyboard's stills is **not a new implementation**: it is the existing Brands still generation (`POST /concepts/:id/storyboard` with `scene_numbers`), which Vernon's rule says to reuse. A second, Storyboard-only OpenAI integration would break that rule. The provider is chosen in one place (`getStoryboardProvider()`), so a later move to the Flicks gateway needs no Storyboard change.

**Decision (23 Dec):** go with the existing OpenAI path. Vernon was informed in the Brands group (not asked): the Storyboard uses the existing stills endpoint, redraws only the chosen scene, and adds the "What should change?" note to that scene's prompt. No new image code or provider; a later move to the Flicks gateway is a backend switch.

## 37. Front end brought up to date (23 Dec, afternoon)

`brands/brands-campaign` had 8 more commits (Pradeepraj: revised Creative concepts, credit confirm on Step 1, opening scene images; Santhosh: small changes). Our work was still uncommitted on `feature/brands-storyboard-v2`, so: stash (with new files), fast-forward to `98ea039af`, stash back. No conflicts.

1. `environment.ts`: the shared branch now holds the same `baseUrl` edit as the local one, so it no longer shows as changed. Still never commit it.
2. `ConceptScene` now has a required `sceneId` (stable scene id from the API). Fixed: `newScene()` sends `sceneId: null` (the API gives a new scene its id); test fixtures carry the new concept fields.
3. Pradeepraj added `BRANDS_ROUTES.STORYBOARD` = `/brands/storyboard/:campaignId/:conceptId`, a "coming soon" placeholder that Step 2 opens. Our page should take that route instead of `step2/:id/storyboard` (backend plan B7).
4. Build passes; 341 brands, scenes and time-format tests pass.

## 38. Backend plan (23 Dec)

Built from this page (sections 1a, 3.10–3.19, 32.5, 36) and a read of ivy-api `origin/brands/brands-campaign` (`e730d7304`). This section is the full plan. Nothing in it adds a new table, a new AI provider or a copy of existing code.

**What already exists, by owner**

| Area | Exists | Owner |
|---|---|---|
| Scene ids | Every saved scene gets a stable `scene_id`, kept across edits and reorder; still rows store it too | Pradeepraj |
| Stills | `POST /concepts/:id/storyboard` with `scene_numbers`, async (202 + poll), one row per still in `brand_concept_media` | Pradeepraj / Alwin |
| Image model | Existing OpenAI image provider (`gpt-image-2`), product images and character sheet as references (section 36) | Alwin |
| Credit entry point for concepts | `conceptCredits.js`: quote, charge, refund | Pradeepraj |
| Shared credits | Wallet, transactions, pricing tables and seed | Hemanth |
| Quote endpoint | `GET /concepts/quote?action=…` | Pradeepraj |
| Concept save | `PUT /concepts/:id` with `base_version`, new version per save, 409 if stale | Pradeepraj |
| Step workflow | Production method decides the steps and the next page | Santhosh |

**Gaps the Storyboard needs**

1. Stills read by scene number, so an edit or reorder can lose a scene's still or show another scene's.
2. Drawing a still takes no credits and has no confirmation.
3. No way to pass the "What should change?" note into the still prompt.
4. While a still is redrawn the old one disappears; on failure it is gone.
5. No Undo back to the previous still.
6. Make your video shows a placeholder cost and balance.

**Answers (23 Dec)**

| Who | Question | Answer | What it changes |
|---|---|---|---|
| Pradeepraj | May I change `mediaService.js` and `conceptCredits.js`? | Yes | B1–B5 are made in his files directly |
| Hemanth | 15 credits per still? | No: the price is configurable and shown as an **estimate** | Never hard-code a cost: always the quote (pricing table); the pop-ups word it as an estimate. Who connects `conceptCredits` to the wallet: still open |
| Vernon | Does Undo give the credits back? | No | B5 has no refund: the undone still's credits stay spent |
| Santhosh | Make video off for IVY-only campaigns (next step has no page)? | Yes | B7: Make video follows `bar.nextRoute()` and is off when it is null |

**Setup done:** branch `feature/brands-storyboard-api` from `origin/brands/brands-campaign` `e730d7304` (local only), checked out in the normal `ivy-api` folder. A separate worktree folder was tried first and removed the same day: one folder is simpler, and the Flicks branch had nothing uncommitted or unpushed, so switching was safe.

**Not in this plan:** voice and music pickers (Vigneshwaran); the approved storyboard version and hand-off to video generation and the Edit Suite (after Vernon confirms the flow); organisation-level access (team decision).

**Found in ivy-api**

1. Scenes have a stable `scene_id` (`conceptRules.js`); still rows store it, but the storyboard read still picks stills by scene number at the latest drawn version.
2. `POST /concepts/:id/storyboard` takes no credits today.
3. `conceptCredits.js` (Pradeepraj) is the single entry point for concept credits: `quote`, `charge` (`cost_ack`, idempotency key, 409 on a price change, 402 when too low), `refund`; dev fixture until the shared service is wired. It looks for `src/service/credits/creditService.js`; Hemanth's is `creditWalletService.js` (reserve / settle / release), not connected yet.
4. Hemanth's pricing seed: `storyboard_image` 15 credits, `video_per_second` 30.
5. `GET /concepts/quote?action=` returns credits, balance and balance after; `video_estimate` already exists.

**Steps**

| # | Step |
|---|---|
| B1 | Stills by scene id (newest ready still per `scene_id`, any version; scene-number fallback for old data) |
| B2 | `storyboard_image` quote action |
| B3 | Regenerate one scene: `scene_ids`, `instruction` (max 500), `cost_ack`, `idempotency_key`; charge once, refund on failure |
| B4 | Keep the last good still while redrawing and after a failure |
| B5 | Undo: `POST /concepts/:id/storyboard/:sceneId/undo`, nullable `undone_at` on `brand_concept_media` (one migration) |
| B6 | Make your video cost from the `video_estimate` quote |
| B7 | Front end hook-up: quotes instead of placeholders, regenerate, Undo, Pradeepraj's Storyboard route, step bar and Make video from the step workflow |
| B8 | Unit tests with the stub provider and dev credit fixture (no paid calls) |

**Before coding:** agree with Pradeepraj who changes `mediaService.js` / `conceptCredits.js` and the frame shape; Hemanth on connecting `conceptCredits` to the wallet and the 15-credit price; Vernon on whether Undo refunds; Santhosh on Make video for IVY-only campaigns. ivy-api work goes in a separate worktree so the checked-out Flicks branch is not switched.

## 39. B1 done: stills follow their scene id (23 Dec)

ivy-api folder on branch `feature/brands-storyboard-api`, uncommitted. Packages reinstalled with `npm ci` for this branch (no `.env` touched).

**Change** (`src/service/brands/media/mediaService.js`, Pradeepraj agreed): new `framePicks()` used by the storyboard read.

1. When every scene of the concept's **current** version has a `scene_id`, each scene shows its own newest still from any version (matched on `brand_concept_media.scene_id`). Edits and reorders keep the right still; a new scene shows none; a removed scene drops out.
2. Content without scene ids keeps the original rule (the newest drawn version, by scene number).
3. Each frame now also returns `scene_id` and `concept_version` (the version its still was drawn from). Top-level fields are unchanged, so `current: false` still means some stills come from an older version.

**Tests** (`__tests__/unit/brand-concept-media-api.test.js`, new block "stills follow their scene (scene ids)"): scene id and version on every frame; reorder keeps each still; edit / add / remove; old content fallback. All four fail on the old code and pass on the new.

**Results:** brands backend tests 571 passed, 3 failed. The same 3 fail on `brands/brands-campaign` without this change: they predate it (Pradeepraj's opening-image change keeps the opening image on regenerate; the tests "drawing every scene again varies every scene" and the two "regenerate removes the old images" tests still expect the old behaviour). Left for Pradeepraj; to tell him.

**Fix the same day:** stills drawn before scene ids carry no `scene_id`. Once such a concept is saved its scenes get ids, and the first version of B1 matched nothing, so every older still disappeared. Now a scene with no still of its own falls back to those older stills by position (the old rule), so existing campaigns keep their stills. New test "stills drawn before scene ids are still shown, by position, once the scenes have ids"; 572 brands tests pass (same 3 old failures).

**Testing by hand:** the local seed script (`GitHub/test/brands-storyboard-seed.js`) now gives every seeded scene a `scene_id` and stamps it on its still. The local database needs the shared branch's pending migrations first (17 were pending on 23 Dec, including `20261218120000-brand-concepts-opening-image-credits-brief-version`, which adds `scene_id`); `add` failed with "Unknown column 'scene_id'" until then.

**Front end:** nothing yet; it matches stills by scene number today and moves to `sceneId` in B7.

## 40. Smoother scene drag (23 Dec)

Dragging a scene felt rough. Cause, all from the tilt (not the drag itself):

1. The page listened to `cdkDragMoved`. CDK runs that event inside Angular, so every pointer move ran change detection across the whole app (zone-based), dozens of times a second.
2. The "level again" timer was restarted on every move inside Angular: one more app-wide check per move.
3. The tilt was a custom property on the whole scene list, so every row (stills, text) was restyled on every move.

**Fix:** new shared directive `appDragTilt` (`src/app/shared/scenes/drag-tilt/drag-tilt.directive.ts`), used next to `cdkDrag`. It only uses the drag's start and end; while a drag runs it reads `pointermove` outside Angular, sets `--scene-drag-tilt` at most once per frame (`requestAnimationFrame`) on the lifted copy (`.cdk-drag-preview`) only, levels after 160 ms still and at once on drop, and removes its listener on end and on destroy. Same look as before (1.5°, 160 ms).

The Storyboard page lost its tilt code (`tiltDrag`, `endDrag`, `setTilt`, the level timer, the `#sceneList` reference and the two constants). `scene-row.component.scss` comment updated; styles unchanged.

**Tests:** 4 directive tests (lean direction, level when still and on drop, stops listening on end, listens outside Angular); the page's old tilt test removed. Build passes; 344 tests pass.

**Second fix (still felt stuck when passing another scene):** the page rule that makes the other rows slide (`.sb-scene-list.cdk-drop-list-dragging .cdk-drag:not(.cdk-drag-placeholder) { transition: transform 250ms }`) also matched the lifted copy: it sits inside the list (`cdkDragPreviewContainer="parent"`) and keeps the `cdk-drag` class. CDK moves that copy by `transform` on every pointer move, so it trailed 250 ms behind the pointer. The rule now also has `:not(.cdk-drag-preview)`. The tilt's own transition (rotate on the inner row) is unaffected. No other drag styles exist in the app.

**Third pass (the follow then felt too hard):** with no ease at all the lifted copy jumped with the pointer and lost its soft feel. It now has its own short ease, `transform 100ms` (same curve), in a separate rule (`.sb-scene-list .cdk-drag-preview:not(.cdk-drag-animating)`): soft, but about a tenth of the old lag. Sorting goes by the pointer, not by the copy, so the ease never delays a swap. Other rows keep 250 ms; the drop animation is unchanged.

**Root cause, measured (still felt stuck after the three passes above).** CDK 21.2.14 swaps two rows only when the **pointer** enters the next row's box (`SingleAxisSortStrategy._getItemIndexFromPointerPosition`: `pointerY >= top && pointerY < bottom`), not when the lifted copy overlaps it. A temporary Karma test dragged real `app-scene-row`s with mouse events (removed after):

| | Measured |
|---|---|
| Row height | 357 px (the portrait still sets it) |
| Handle from the row's top | 146 px |
| Pointer travel before the first swap, dragging down | 213 px |
| Pointer travel before the first swap, dragging up | 147 px |

For 150–210 px nothing moves while the copy slides over the next scene, then that scene jumps a full row. Any other swap rule (neighbour's middle, copy's centre) still needs 180–360 px with 357 px rows, so the tilt and transition changes could not fix it. The only real fix is short rows while dragging.

**Feasible with CDK's public API:** on drag start CDK makes the placeholder, attaches the preview, emits `cdkDragStarted`, and only then measures the rows (`dropContainer.start()`). So rows made compact in the `cdkDragStarted` handler are what CDK measures. The page must scroll by the height the rows above lose, so the held row stays under the pointer, and restore on drop.

**Decision (23 Dec, Selash):** keep full rows as in the design. No compact drag mode. Each swap keeps needing about 150–210 px of pointer travel (a property of CDK's pointer-based sorting with 357 px rows); arrow up / down on a scene's handle still moves it one place at a time. The earlier fixes stay (no change detection per move, tilt on the lifted copy only, 100 ms ease on the copy). Revisit with the compact mode above if users find it hard.

## 41. Drag motion as specified (23 Dec)

Selash's rules for the lifted scene while dragging:

1. It follows the pointer no faster than a top speed (the cursor itself is free); moving fast, the cursor runs ahead and the row catches up.
2. When a move starts it leans first; only once fully leaned does it move.
3. When the pointer rests (and the row has caught up) it leans back level.
4. Moving again while levelling: it leans again from the angle it has (no jump), then moves.
5. Reversing: it levels first, then leans the other way, then moves.

**Build.** CSS transitions cannot sequence this, so it is driven frame by frame:

| File | What |
|---|---|
| `src/app/shared/scenes/drag-tilt/drag-motion.ts` (new) | Pure model `stepDragMotion(motion, {targetY, pointerActive, dt})` → `{y, angle}`. Settings `DRAG_MOTION`: lean 1.5°, 15°/s (full lean in 100 ms), top speed 900 px/s. |
| `src/app/shared/scenes/drag-tilt/drag-tilt.directive.ts` (rewritten) | On drag start: `pointermove` listener and a `requestAnimationFrame` loop, both outside Angular. CDK keeps the lifted copy at the pointer (and still sorts by the pointer); the directive sets the copy's content to `translateY(row − pointer) rotate(angle)`. Redrawn on each pointer move too, so the content never jumps with the pointer for a frame. Pointer counts as moving for 120 ms after its last move; frames longer than 50 ms are capped. On drop: listener and loop stop, content returns with a 250 ms settle while CDK animates the copy into place. |
| `scene-row.component.scss` | Lifted copy has no tilt variable or transition of its own any more (only `will-change: transform`). |
| `brand-storyboard.component.scss` | The 100 ms ease on the copy (section 40) removed; the other rows keep their 250 ms slide. |

`--scene-drag-tilt` is no longer used. Sorting is unchanged (by the pointer, full rows, section 40 decision).

**Tests:** 5 motion tests (lean before moving, top speed, level when resting, resume from the current angle, level before leaning the other way) and 6 directive tests (lean then follow, offset redrawn on each move, top speed, level when resting, settle on drop and stop listening, listens outside Angular). Build passes; 351 tests pass.

**In parallel:** backend steps B2–B5 were built by a helper agent in `ivy-api` (section 42).
- **Done:** independent backend review, 7 bugs reproduced and fixed, new migration run locally (section 43).

## 42. Backend B2–B5 done (23 Dec)

Built by a helper agent while the drag work went on, then checked: changed files, test run, the paid redraw, refunds and Undo read through. `ivy-api` branch `feature/brands-storyboard-api`, uncommitted.

**Files:** `conceptCredits.js`, `mediaService.js`, `brandConceptController.js`, `brandConceptRoute.js`, `brandConceptMediaModel.js`, `__tests__/unit/brand-concept-media-api.test.js`, new migration `migrations/20261223120000-brand-concept-media-undone-at.js`.

**B2. Price of a still.** Action `storyboard_image` in `conceptCredits` (dev fixture price `BRANDS_STORYBOARD_IMAGE_CREDITS`, default 15; no other hard-coded price). `GET /concepts/quote?action=storyboard_image` → `{ action, credits, balance, balance_after, sufficient, provider }`.

**B3. Regenerate one scene.** `POST /concepts/:conceptId/storyboard` with `{ scene_ids: [sceneId], instruction?, cost_ack: { total_credits }, idempotency_key, aspect_ratio? }`.

| Status | When |
|---|---|
| 202 | Charged once; only that scene drawing; storyboard returned |
| 200 | Same idempotency key again: nothing drawn or charged |
| 422 | Not exactly one scene id; `scene_ids` with `scene_numbers`; `instruction` not text or over 500; `instruction` without `scene_ids`; `new_characters` with `scene_ids`; no `cost_ack` / key |
| 409 | Price changed; concept generating; any still of the concept drawing |
| 402 | Too few credits |
| 503 | Could not queue (refunded) |

The note is added to the scene's prompt as the user's requested change, on both the stub/Flick prompt and the OpenAI planned prompt. Refunds (once per still, `params.refunded`) for a failed, stuck or not-queued paid still; opening-image rows never. Aspect ratio defaults to the storyboard's newest still. Full storyboard and `scene_numbers` redraws stay free. Also fixed: a Flick submit no longer wipes the row's `params`.

**B4. Keep the old still.** While a scene's newest row is generating or failed, `image_url` is its last ready still; `status` / `error` come from the newest row. New frame fields `previous_shown` and `can_undo` (two or more ready, not-undone stills and not drawing). Applies to free redraws too.

**B5. Undo.** `POST /concepts/:conceptId/storyboard/:sceneId/undo` (no body) → 200 with the storyboard; 404 unknown/bad scene, concept or another user's; 409 while drawing or with only one still. Sets `undone_at` on the newest ready still (kept, no refund, repeated undo walks back one at a time). Undone rows are ignored everywhere, including the concept card's opening image.

**Migration:** nullable `undone_at` DATE on `brand_concept_media` (idempotent, `down` removes it). Run on the local database on 23 Dec (needed: every storyboard read now filters on it).

**Tests:** 15 new (one-scene block, plus the note reaching the OpenAI planned prompt). `npx jest __tests__/unit/brand`: 587 passed, same 3 old failures, 12 skipped.

**Open questions**

1. One drawing per concept at a time: regenerating scene 2 while scene 5 draws is a 409 (existing rule). Allow two scenes at once?
2. Retrying with the key of a failed attempt returns the storyboard and draws nothing: the front end must make a new key for every confirmation.
3. Undo after a failed redraw sets aside the newest ready still; the failed attempt stays newest, so the scene still shows "failed". Should undo also clear a failed attempt?
4. Two refunds racing for the same failed still could both pass the `params.refunded` check; the shared credit service's refund must be idempotent by transaction id (Hemanth).
5. Content without scene ids: undo is a 404 (nothing to match); every saved concept has ids now.

## 43. Backend review and fixes (23 Dec)

An independent read-only review of B1–B5 found 7 real bugs; a fix agent reproduced every one with a failing test first, then fixed it. Checked afterwards: tests run, migration read, no design references. `ivy-api`, uncommitted.

| # | Bug | Fix |
|---|---|---|
| 1 | Two callers (polling GET sweep, worker sweep, job end) could refund the same failed paid still twice | New `refunded_at` column; refund claimed by a conditional update (`refunded_at IS NULL`), refund only when exactly one row changed; per charge: never when any row of that charge is ready or drawing |
| 2 | The same confirmation sent twice at once could draw twice on one charge, refund twice, or refund a delivered still | New `idempotency_key` column with a unique index on (concept, key); the row is inserted first, then charged, then queued. Same key again: 200; same key for another scene or note: 409. A refused charge removes the row and refunds nothing. Missing `cost_ack` / key: 422 before any busy check |
| 3 | A slow still could be swept (failed, refunded) and still turn ready: a free still | Sweep clears `job_token`; job results only update rows still `generating` |
| 4 | After Refine and Save every scene gets a new id, so every still vanished (also in the Step 3 handoff) | `framePicks` falls back by position to rows whose scene id is not a current scene's, from the newest version that has one there |
| 5 | A scene whose only still predates scene ids lost it during its first redraw (blank, no undo) | A scene's rows are its own, then its fallback rows |
| 6 | The raw client key was passed to the credit service, so another charge's key gave a free redraw (and a failure refunded the other charge) | Credit key scoped: sha256 of `storyboard_image:<concept>:<key>` |
| 7 | A scene-1 redraw drawing or failed blanked the concept card's opening image; after a reorder it showed another scene's still | Opening image ignores paid rows that are not ready and follows the current first scene |

Also: `can_undo` false when a scene has no id; the note's 500 limit counts characters, not UTF-16 units.

**Migration** `migrations/20261223130000-brand-concept-media-refund-and-key.js`: `refunded_at` (DATE), `idempotency_key` (STRING 64), unique index `uq_brand_concept_media_concept_idem_key`; checks before each change; reversible. Run on the local database on 23 Dec. Deploy note: both migrations must run before this code ships (the model reads the new columns).

**Tests:** 15 more (block "one scene: charges, refunds and stills stay right under retries, races and edits"). `npx jest __tests__/unit/brand`: 602 passed, the same 3 old failures. The fake DB (`__tests__/mocks/brandsFakeDb.js`) gained unique-index support.

**Still open**

1. Two different confirmations for the same concept at the same moment can both be charged and drawn (each was confirmed by the user; only same-key repeats are blocked).
2. A new scene placed exactly where a deleted scene was can show that deleted scene's still (positional fallback after Refine).
3. The sweep now also drops a late result for a stuck jingle (behaviour change, judged correct).
4. The storyboard's `current` flag still compares versions only; after reorder/edit it says false although every still follows its scene.
5. `scene_numbers` redraws of one scene stay free (product decision; a way round the paid path).

## 44. Front end B6 and B7 done (23 Dec)

The Storyboard page now uses the real backend. `ivy-app`, `feature/brands-storyboard-v2`, uncommitted. Checked afterwards: `ngc --noEmit` clean; brands, scenes and helper specs 381 of 381 (was 351); no design references, no template getters, OnPush, every subscription and the polling timer cleared on destroy.

| Step | What it does now |
|---|---|
| B6 Make your video | Cost and balance from the `video_estimate` quote (on load and each time the pop-up opens), worded as estimates ("About N credits"); "Estimate unavailable" when the quote fails. Footer line uses Step 2's wording |
| B7.1 Stills | Own GET and mapping: `sceneId`, four statuses, `previousShown`, `canUndo`. Stills match by `sceneId`, by number only when there is no id; they move with their scenes; the last good still stays while redrawing or after a failure |
| B7.2 Regenerate | Pop-up reads the `storyboard_image` quote ("Checking…", then the estimate and balance; Regenerate off when there is no estimate or too few credits). Confirm sends `scene_ids`, the note (trimmed, 500 max, box has `maxlength`), `cost_ack` and a `newConfirmationKey()`; then checks every 3 s until the still is ready (stops on leave, when nothing draws, or after 5 minutes). 402, 409 (price changed / already drawing), 422 and a failed drawing each show their own message in the pop-up |
| B7.3 Undo | Shown when the frame has `canUndo` and nothing is drawing; calls the undo endpoint (404 and 409 messages) |
| B7.4 Route | `/brands/storyboard/:campaignId/:conceptId` opens the page (replaces the placeholder line in `user.routes.ts`); `step2/:id/storyboard` removed |
| B7.5 Step bar | `BrandStepBarService.for(campaignId, 'concepts')`, as Step 2; Make video calls `goNext()` and is off when there is no next page |

Removed: the static balance and credit numbers, the fake regenerate timer, the local undo map, and the hard-coded step list and Step 3 link.

Shared scene parts (ours): the summary pop-up gained optional `primary.disabled`, `error` (red alert line) and `note.maxLength`.

**Open**

1. The `storyboard_image` action is passed to `BrandConceptsService.quote` with a cast; ask Pradeepraj to add it to `ConceptQuoteAction`.
2. Image links reuse the concept client's private `imageSrc` (keeps the safe-URL rule in one place); ask Pradeepraj to make it public, or switch.
3. A note typed before a drawing fails is not kept (a refused request keeps it).
4. Make video with no next page is simply off, with no line explaining why.
5. "Stills from an earlier version" still compares versions; the backend `current` flag is not used yet (section 43, item 4).

**How to test:** restart the API (`ivy-api`, migrations already run locally), `npm start` in `ivy-app`, open `/brands/storyboard/<campaign id>/<concept id>` for a seeded campaign (`test/brands-storyboard-seed.js`). With `BRANDS_STORYBOARD_PROVIDER` unset and no OpenAI key in the local `.env`, the API uses the stub provider (placeholder stills after 1.5 s), so no paid calls. If an OpenAI key is ever added locally, set `BRANDS_STORYBOARD_PROVIDER=stub` first.

## 45. UI guidelines pass and duplicate check (23 Dec)

Every `.html` and `.scss` line of our Storyboard and shared scene files checked against `UI_GUIDELINES.md` and `src/assets/base/_variables.scss`; where the guidelines are silent, values copied from the Music/Video pages. 12 files changed, HTML/SCSS only.

1. Radius 8px → 4px on cards, fields, stills, rows, player caption and note, Add scene, music cover (guideline radius 4px).
2. Spacing on the 8px grid: field padding `8px 16px`, card title gap 16px, audio cards gap 24px, summary rows `16px 0`, player note 16px, delete pop-up buttons 16px apart.
3. Phone breakpoint 600px → 767px (Bootstrap, as the Music pages).
4. Edit, Undo and Suggest another use the global text-link class `.quaternary`.
5. Own disabled opacity 0.35 removed; global `button:disabled` (0.5) applies.
6. Dragged row shadow = the Music page card hover shadow; icon to text 4px.

Kept with a reason: play button and switch (same as existing app controls), pop-up widths and overlay (no guideline; copied from existing pop-ups), compact length menu on the 8px grid, `app-lottie-loader` (the guideline's shimmer loader does not exist).

**Duplicates:** none of our parts copies an existing shared component; similar code elsewhere is inline in its page. Possible later shares in their owners' files: `app-play-chip` (button only), `app-textarea-field` auto-grow, about 20 private time-format copies could use our `formatClock`.

**Other owners' files (report only):** `styles.scss` `button { outline: none !important; }` removes keyboard focus rings app-wide; global `.button` and `.popup-content` still use the legacy 8px radius.

Checks: ngc clean, 381 of 381, `ng build` passes.

**Regenerate loader (after review):** the "Regenerating Scene N still…" pop-up now shows a turning ring in the text colour, as in the design, instead of the Lottie dots. Same ring pattern as the player bar's loading ring; slower with reduced motion. `summary-dialog` html/scss/ts and spec; 381 of 381.

**Suggest another and Update scenes to match:** still shown but off. Neither has an agreed backend: `POST /:conceptId/refine` rewrites the whole concept (free, saves nothing, needs OpenAI); there is no hook-only suggestion and no paid "update scenes" price. Waiting on Vernon's decision (section 1.2, item 3).

## 46. Full end-to-end test (23 Dec)

Backend exercised over HTTP with a local harness: the real `/brands/campaigns` router, controllers, services, local MySQL and Redis. Swapped only: sign-in (local user), concept text writer (local generator instead of OpenAI), queue prefix. Stills stub, jingle stub, credits dev fixture; an outbound guard confirmed 0 external requests. Data created through the real flow (campaign, brief, 3 concepts, select, storyboard), no seed. 55 of 55 checks pass after one fix.

1. Quotes: still 15, video 400, unknown action 422.
2. Regenerate with note: 202, old still shown while drawing, charged once; same key 200 with no charge; same key other note 409; missing `cost_ack` 422; wrong price 409.
3. Undo: previous still back, `undone_at` set, no refund; nothing left 409; unknown scene 404.
4. Edit, reorder, add, delete: stills follow their scenes; stale `base_version` 409.
5. Failed drawing: refunded once, previous still kept, late result ignored.
6. Refine and save: all stills kept.
7. Front end: every field the service maps exists in the real responses; request bodies match. No static data in our code (voice "Not chosen yet" until a voice picker exists; decorative waveform).

**Bug fixed (test first):** after Refine and Save gives every scene a new id, an old still went to the place it was drawn at instead of its scene's last place (wrong still after reorder, blank after edit plus failed redraw, deleted scene's still on a new scene). New `sceneHeirs()` in `mediaService.js`; 3 tests. Jest 605 passed, same 3 old failures.

**Not tested:** the page in a browser (needs a real Firebase sign-in; test by hand), real providers and the shared credit wallet (`creditService.js` does not exist yet). The stub draws the same picture again, so a local redraw looks unchanged.

## 47. Idea card buttons and existing buttons (23 Dec)

**Decided (user):** "Update scenes to match" is paid and works like Step 2's paid creative concept actions; "✦ Suggest another" is added.

**✦ Suggest another (free).** Uses the existing `POST /:conceptId/refine` (saves nothing) with the form's unsaved values and a fixed instruction to change only the hook. Only the returned hook goes into the hook field; it is saved with Done or Keep scenes. "✦ Suggesting…" while waiting; error in the card's error line; cancelled when edit mode or the page ends.

**Update scenes to match (paid).**

| Part | Detail |
|---|---|
| Quote | `GET .../concepts/quote?action=update_scenes`; dev price `BRANDS_STORYBOARD_UPDATE_SCENES_CREDITS`, default 20 |
| Request | `POST .../concepts/:conceptId/update-scenes` with `{ concept (same body as save, with base_version), cost_ack, idempotency_key }` |
| Result | 200 with the saved concept: the user's title, idea, hook, call to action and music exactly as typed; scenes and script rewritten by IVY; new version and new scene ids |
| Charging | Charged once per key; same key again returns the same result; failed model call (502) or a save lost to another edit refunded once, nothing saved; 503 before any charge |
| Storage | New own table `brand_storyboard_scene_updates` (key hash, body hash, status, credit ref, result); migration `20261223140000-brand-storyboard-scene-updates.js`, run locally |
| Stills | Kept on their scenes by position, marked as from an earlier version |
| Pop-up | The shared summary pop-up as Regenerate still: estimate, balance, ring spinner "Updating the scenes…", errors 402 / 409 / 422 / 502 / 503 |

Files: new `src/service/brands/storyboard/updateScenesService.js`, `src/model/brandStoryboardSceneUpdateModel.js`, migration, test file; `conceptCredits.js`, controller, route, fake DB. Pradeepraj's concept files untouched. Front end: idea card, page, service, view, model and specs.

**Fix after both sides were checked together:** the API refuses a key that already ended (failed and refunded, or refused), so after 402, 409 or 502 the pop-up reads the estimate again with a new key; a lost connection or 503 keeps the key.

**Existing buttons only (user rule).** Every button checked against the guidelines and the app's existing buttons:

| Button | Now |
|---|---|
| + Add scene | `.button.secondary` (as "Add another artist") |
| Pop-up close ✕ | global `.circle-icon.close_icon` |
| Delete scene | the app's delete icon link `a.menu-btn` |
| Undo, Edit, Suggest another | `a.quaternary` text links (override removed) |
| Play/pause (music, player), length picker, drag handle, expand still | kept: the only matches are inside other developers' files or none exist; values from variables |

Four controls are now links with `role="button"`, as the app writes them everywhere; they answer Enter, not Space.

**Checks:** ivy-api `npx jest __tests__/unit/brand` 621 passed, same 3 old failures; ivy-app ngc clean, 409 of 409.

**Open**

1. The new table is registered inside our service, not in the shared `src/config/db.js` (one line there would be cleaner; team's call).
2. Hemanth's credit wallet needs the new `update_scenes` action.
3. Both buttons need OpenAI; locally (no key) they show the "not available" message. The fixed instructions are not yet tried on the real model.

## 48. Reuse check of all our code and the working rules (23 Dec)

**Asked (user):** as with the buttons, check every part of our code against everything that already exists in the project, use the existing part wherever it fits, and write all the rules applied on this task in the docs for future tasks.

**Done:**

1. New page [Working rules](../working-rules.md): every rule from this task (analyse first, reuse first, existing buttons, UI, performance and clean-up, ownership, backend credit pattern, tests, code text, safety, docs and messages) and a hand-over checklist.
2. New [Project inventory](../inventory/frontend.md) pages for [ivy-app](../inventory/frontend.md) and [ivy-api](../inventory/backend.md).

**Front end, replaced with existing parts:**

| Ours | Now uses |
|---|---|
| Page error messages | `userFacingError` / `isPlainMessage` |
| A second copy of the global dropdown CSS | the global `action-dropdown.scss` only |
| `SceneFrame`, `SceneStoryboard`, `StillStatus`, `StillRequest` | extend `StoryboardFrame`, `ConceptStoryboard`, `OpeningImageStatus`, `CreditConfirmation` |
| Credit numbers | Angular `formatNumber` (as the `\| number` pipe in Step 1 and 2) |

**Backend, replaced:** our own sha256 key and body hashes use `requestHash` (Creators credit guard); the scene id check uses the app's ULID pattern.

**Kept, already the existing pattern:** playback (`TrackPlaybackService`), confirmation keys, delete pop-up, page loader, step bar, header and footer, claim-then-charge, refund once, error building, migrations, models.

**Kept, would need the owner:**

1. `appAutoGrow`: `app-textarea-field` would have to expose its resize.
2. Our storyboard GET mapping: the concepts client drops `scene_id`, `can_undo`, `previous_shown`.
3. Registering our table in `db.js`.
4. Exporting two conceptService checks.
5. Connecting Brands credits to the wallet.

**Kept, nothing exists:** the drag motion, still box, length menu, polling, player timer, `formatClock` (the only exported one), the idea card.

**For the team:**

1. Our service reads three private methods of `BrandConceptsService` (`toApi`, `conceptFromApi`, `imageSrc`); making them public is the owner's call.
2. Step 2's footer formats credits as en-IN (1,00,000), but pop-ups and our page use en-US (100,000).
3. Brands now loads the Creators credit guard for `requestHash`; a common helper file would be cleaner.
4. Old update-scenes keys (local test data only) will not replay after the key format change.

**Checks:** ivy-app ngc clean, 409 of 409; ivy-api 621 passed, the same 3 old failures.

## 49. Fixes after the browser check: Add scene, first still, idea buttons (23 Dec)

1. **+ Add scene:** back to the dashed full-width slot (the user preferred it). It is the existing Video clips editor pattern (`.seq-ghost`, 1px dashed `$slate-400`), at 4px radius; disabled uses the global `button:disabled`.
2. **Generate still on a new row did nothing:** the row's button was off for any scene without a still, and the page ignored the click ("a later step" that was never built). Now:
   - the button is on and opens the same pop-up with "Generate" wording: "Generate Scene N still", "Drawing this still · About N credits", "Generate · about N credits", then "Drawing Scene N still…" and "Scene N has its still";
   - it uses the same paid one-scene request as Regenerate (the backend already accepts a scene with no still);
   - a first still that fails returns to the confirm with "IVY could not draw this still. Your credits were returned, so you can try again." (before, it would have said "New still ready").
   - 3 tests added, 2 updated; 412 of 412, ngc clean.
3. **"Update scenes to match" and "✦ Suggest another" show "not set up" locally:** both need IVY's concept writer (OpenAI). The local `.env` has no `OPENAI_API_KEY` and no `OPENAI_SEARCH_MODEL`, so the API answers 503 "Concept writing isn't set up yet." This is expected locally; the code paths are covered by tests. To try them for real: a dev or stage server with the key, or a key added locally by the user (a paid call).

## 50. Components moved, renamed and merged; inputs as Music and Video; backend on the new shared branch (23 Dec)

**Components (ivy-app).** Each reusable component now lives straight in `src/app/components/newcomponents/<name>/`, with a common name. Non-component files stay in `src/app/shared/scenes/` (`_scenes.scss`, `scene.model.ts`, `in-place-edit.ts`, `drag-tilt`).

| Was (`shared/scenes/…`) | Now (`components/newcomponents/…`) |
|---|---|
| audio-card | `audio-card` (same name) |
| scene-length-menu | `duration-dropdown` (`app-duration-dropdown`) |
| scene-row | `media-edit-row` (`app-media-edit-row`) |
| summary-dialog | `confirm-summary-dialog` (`app-confirm-summary-dialog`) |
| scene-still, still-dialog, storyboard-player | one component, `image-viewer` (`app-image-viewer`) |

**`app-image-viewer`.** One component for the still box, the large still pop-up and Play storyboard:

- `mode`: `frame`, `preview` or `slideshow`
- `size`: `auto`, `large` (288px), `medium` (192px), `small` (136px) or `fill` (16:9, in pop-ups); `auto` follows the shape
- `aspectRatio`: portrait, square or landscape
- content: `still`, `placeholder`, `label`, `expandable`, `faded`, or `view` for the pop-up modes
- outputs: `expand`, `regenerate`, `closed`

Esc and click-outside close only the pop-up modes. The slideshow timer is cleared on close and destroy.

**Length picker.** It was briefly swapped for `app-select-field`. The user found it did not look right, so the original picker was restored and kept, renamed `duration-dropdown`.

**Inputs as on the Music and Video pages.** Idea card and scene edit fields use `app-input-field`; voiceover, visual and the pop-up note use `app-field-wrapper` around our auto-grow box. The look is the same as Music:

- transparent box, `$slate-400` border, 8px radius
- `.floating-label` labels and `.field-error` under the field
- label background transparent on our darker cards (open: remove if it must match Music exactly)

Why not `app-textarea-field`: its auto-resize leaves a small scrollbar and does not grow when IVY fills the text.

**Front-end checks:** ngc clean, 416 of 416.

**Backend: new shared branch and the credit wallet (ivy-api).**

1. `brands/brands-campaign` was force-pushed upstream (Hemanth's credit management). The old base commits are gone, so merging our branch into it gave 12 conflicts. The merge was also in the wrong direction (ours into the shared branch).
2. Fixed: the merge was cancelled. The new branch `feature/brands-storyboard-api-v2` was made from the new shared branch, and our one commit (`17c6370cb`, now `42adca7ed`) was brought onto it without conflicts.
3. Wallet wiring (uncommitted):
   - `storyboard_image` uses the wallet's `storyboard_image` price (15)
   - `update_scenes` uses `concept_regenerate` (20), like the creative concepts
   - a drawn paid still and a saved scene update now settle their reservation once; failures are released, never settled
   - 3 tests added
4. Backend checks: 630 passed, the same 3 old failures.
5. Local: Hemanth's 3 new migrations are not run yet. Outside tests, credits now come from the org wallet, so local testing needs the wallet data, or `BRANDS_CREDITS_PROVIDER=dev` for the old in-memory credits.

## 51. Into the shared branch, and the header credit balance (23 Dec)

1. **Backend** is in `brands/brands-campaign` (commits `42adca7ed`, `0f6b9d47b`). It went in by a direct push, not a PR: `feature/brands-storyboard-api-v2` had been made tracking the shared branch. That tracking is now removed.
2. **Front end:** the shared branch was force-pushed again, so the uncommitted work moved onto a fresh branch, `feature/brands-storyboard-v3`, from the latest `brands/brands-campaign` (made with `--no-track`). It is committed as `113a6a1d7` and published. On the new base: ngc clean, 418 of 418. Next: a PR into `brands/brands-campaign`.
3. **Header credit balance:** the Storyboard now calls `CreditBalanceService.refresh()`, as Steps 1 and 2 do. It runs when a paid still starts, when it is drawn or fails (a failure is refunded), when Update scenes succeeds, and after a refunded 502. 2 tests added; 420 of 420.
4. **Rule learnt:** create a new branch from a remote with `--no-track` (or push it to its own name), so a push can never go to the shared branch.

## 52. Final swap: Step 2 and the campaign list (24 Dec)

Pending 1.1, item 10. Checked after fetching both repos on 24 Dec.

1. **Branches:**
   - Front end: `brands/brands-campaign` had nothing new. New working branch `feature/brands-storyboard-step2-swap`, made from it with `--no-track`.
   - Backend: one new commit on the shared branch, `53cb39934` (Santhosh, campaign list, 3 files, none of ours). The local `brands/brands-campaign` was fast-forwarded.
2. **Step 2 has no old Storyboard parts left.** Pradeepraj's revision (22–23 Dec) took out the scene frames, Generate visuals, the large frame view, scene edit and Add / Remove scene. Step 2 now shows three concepts, each with an opening scene and a short scene list. **View and edit storyboard** and **Continue** open `/brands/storyboard/:campaignId/:conceptId`. There's no Edit panel left, so there's nothing to decide about what it keeps.
3. **Campaign list:** a row opens its campaign at its workflow step (Santhosh's `routeFor`). A campaign at Concepts opens Step 2, which links here. The Storyboard is part of the Concepts step, not a step of its own, so no separate link was added. That would also have meant editing Santhosh's file.
4. **Our code:** every moved component is in use (`app-audio-card`, `app-duration-dropdown`, `app-media-edit-row`, `app-confirm-summary-dialog`, `app-image-viewer`, `app-storyboard-idea`), and no import uses an old path. Nothing to remove.
5. **Left over in `BrandConceptsService` (Pradeepraj's file, not changed by me):** `generateStoryboard`, `generateJingle` and `removeJingle` are no longer called. Old Step 2 used them. He decides whether to remove them.
6. **Code changed:** none. The swap was already done by the Step 2 revision.

## 53. User guide and developer guide (24 Dec)

Two Features pages for everything built on this task:
1. [Brands Storyboard: user guide](../features/brands-storyboard-user-guide.md): for brand users. What the page does, where to find it, every action step by step, fields and limits, credits, messages and what to do.
2. [Brands Storyboard: developer guide](../features/brands-storyboard-developer-guide.md): for developers. Front-end files and common components, services used, HTTP calls, paid action flow, backend routes, files, credits, migrations, settings, local run and tests, rules for changing it, open items.

## 54. Who to talk to: the flow and what to ask (24 Dec)

Everything on the Storyboard that depends on another engineer, checked against Vernon's written task and the code on 24 Dec. Use it for the conversations; mark each answer here and on [Pending](../pending.md).

### 54.1 The flow and where each person connects

```
Campaign list (Santhosh) ──► Brief, Step 1 (Alwin) ──► Creative concepts, Step 2 (Pradeepraj)
                                                              │  View and edit storyboard / Continue
                                                              ▼
                                                 Storyboard (me), same concept and scene records
            Voice / Music pickers (Vigneshwaran) ─► audio cards: Change
            Credits (Hemanth) ─────────────────────► quote, confirm, charge, refund, header balance
                                                              │  Use this concept → Make your video
                                                              ▼
            Next step by workflow (Santhosh) ──► Flicks video + Edit Suite (separate tasks, team)
```

| Link | What passes between | State on 24 Dec |
|---|---|---|
| Step 2 → Storyboard | Campaign id and concept id in the URL; same concept record (versions, `base_version`); stills are concept media rows; opening image = scene 1 still | Working |
| Brief → stills | Product and brand name, concept summary, locations, audience notes go into each still's prompt | Brand guidelines, must include / avoid and product / logo images are **not** used yet |
| Pickers → Storyboard | Chosen voice and music saved on the concept | Not started: pickers not ready |
| Credits → Storyboard | Quote (`storyboard_image`, `update_scenes`, `video_estimate`), org wallet reserve / settle / release, header refresh | Working; Update scenes priced as `concept_regenerate` |
| Storyboard → next step | Step bar `nextRoute` / `goNext` (Santhosh's workflow) | Working; Make video is off when there is no next page |
| Storyboard → Flicks / Edit Suite | Approved version, ordered scene ids, durations, stills, scripts, voice, music, on-screen text, brand assets, call to action, aspect ratio | Not built: no approved snapshot yet |

### 54.2 What to ask each person

**Alwin (team lead; Brief; access)**
1. Is anything else pending from my side on the Storyboard?
2. Organisation and brand access: campaigns load by owner only today. Does the Storyboard need org / brand access now, and who builds it?
3. Brief data for stills: which brief fields hold brand guidelines, must include / must avoid and product or logo images, so the still prompts can use them (task section 10)?
4. Can I deploy to dev for the URL and demo, or wait for the UI review?

**Pradeepraj (Creative concepts)**
1. In `BrandConceptsService`: make `toApi`, `conceptFromApi` and `imageSrc` public; add `storyboard_image` and `update_scenes` to `ConceptQuoteAction`.
2. Remove or keep `generateStoryboard`, `generateJingle`, `removeJingle` (no callers now).
3. The 3 failing tests in `brand-concept-media-api.test.js` (fail before my commits too).
4. Approved storyboard version: who builds the snapshot (task section 18), and does a concept version with `base_version` count as it?
5. Still prompts: OK to add brief fields (brand guidelines, must include / avoid, reference images) to `framePrompt`, which his opening image also uses?
6. Creative direction: the concept has `creative_direction`; the page edits the idea (summary) as Figma shows. Should creative direction be editable, and where?

**Santhosh (workflow, campaign list)**
1. Where Make video goes for IVY-only and hybrid campaigns (today `create` opens Step 4 only when the journey has Concepts and Creators).
2. Checks before Continue (stills present, voice and music chosen or "none"): on the Storyboard, or in the workflow?
3. Where "Edit your storyboard?" opens, and how a page knows a video already exists.
4. UI review of the Storyboard: any corrections?

**Hemanth (credits)**
1. Its own price for Update scenes (`update_scenes` uses `concept_regenerate` now).
2. Task section 17 asks to show credits already used, the estimate for the remaining work, and the next cost. Is there an API for credits used per campaign / concept, and a price for the remaining work?
3. Two confirmations sent at the same moment can both be charged: does the wallet's reserve stop that, or should the Storyboard?

**Vigneshwaran (voice and music pickers)**

**Answer (24 Dec):** the pickers take some time; the other points do not need to be considered now. Picker integration is on hold until he says they are ready.

1. When the pickers are ready, and their inputs and outputs.
2. Where the chosen voice and music are saved (concept fields?), including "no voiceover" and "no music".
3. Whether the picker plays previews itself, or the audio card does.

**Vernon / Matt (design and scope)**
1. Generate all missing stills together with a cost breakdown, and per-scene status labels (task sections 10, 16): needed, or one scene at a time is fine?
2. Undo placement, player audio, voiceover and music on/off switches, Edited badge.
3. Screenshots and demo: when and where to share.

**Flicks / Edit Suite owners (through Alwin or Vernon)**
1. The hand-off fields they need from the approved storyboard (task section 19), and the format.
2. Whether the approved stills go in as image-to-video inputs.

## 55. Gaps against the written task (24 Dec)

Vernon's written task (sections 3–5 of this page) compared with the code on 24 Dec. Note: the checklist rows in sections 3–5 were never ticked as the work was done, so they still show ⬜ for things that are built; this list is the current state.

### 55.1 Not built

| # | Gap | Task § | Why / who |
|---|---|---|---|
| 1 | Approved storyboard version (production-ready snapshot), so later edits can't change a running production job | 18.5 | Not started; owner to agree (Pradeepraj / Alwin) |
| 2 | Checks before Continue: stills present, valid scenes, voice and music chosen or "none" | 18.1–18.4 | Not started; Storyboard or workflow (Santhosh) |
| 3 | Hand-off data for Flicks and Edit Suite (ordered scene ids, stills, scripts, voice, music, brand assets, CTA, aspect ratio) | 19 | Boundary only; needs item 1 and the downstream owners |
| 4 | Voice and music: choose, save on the concept, show name / source / description / preview | 6, 7 | On hold: Vigneshwaran's pickers take time |
| 5 | Generate all missing stills together, with a cost breakdown | 10.1, 10.6 | Today one scene at a time; Vernon to confirm |
| 6 | Per-scene generation state on the row (pending, generating, failed): the page tracks it, but it is shown only in the pop-up | 16.2, 16.3 | User's decision 22 Dec (not in Figma); Vernon to confirm |
| 7 | Credits used, estimate for the remaining work and next cost shown separately | 17.3–17.5 | Only the next cost and the video estimate are shown; needs Hemanth |
| 8 | Still prompts use brand guidelines, must include / must avoid, logo and product images, creative direction | 10.2 | Prompt uses scene visual, product and brand name, idea, locations, audience notes and the character sheet; Alwin (brief fields), Pradeepraj (shared prompt) |
| 9 | Creative direction shown and editable | 5.1 | The page edits the idea (summary) as Figma shows; Pradeepraj / Vernon |
| 10 | Concept number in the page heading | 4.5 | Not shown; small front-end change |
| 11 | Organisation and brand access | 21.5 | Owner only today; Alwin |
| 12 | Make video destination and "Edit your storyboard?" entry point | 20, Figma 19–20 | Santhosh / Vernon |
| 13 | Figma extras: voiceover and music on/off switches, Edited badge, Undo placement, player audio | Figma | Vernon / Matt |
| 14 | Delivery: dev URL, demo and screenshots in the Brands channel | 25 | Me, after the UI review |

### 55.2 Technical follow-ups

1. `BrandConceptsService`: public `toApi` / `conceptFromApi` / `imageSrc`; `storyboard_image` and `update_scenes` in `ConceptQuoteAction`; unused `generateStoryboard` / `generateJingle` / `removeJingle` (Pradeepraj).
2. 3 failing backend media tests, from before this work (Pradeepraj).
3. Update scenes' own price (Hemanth).
4. Two confirmations at the same moment can both be charged (me / Hemanth).
5. Register the Update scenes model in `db.js` (me).
6. One credit number format, en-US or en-IN; field label style (user's decision).
7. `requestHash` comes from the Creators credit guard; move to a shared util later.
8. Flick screens to switch to the common components (future, Vernon).

### 55.3 Docs

1. Tick the checklist in sections 3–5 so it matches what is built.

## 56. Music plays in the card, not the bottom player (24 Dec)

The user's request: the audio card plays its track inside the card, not in the bottom player like other pages. Work on our own branch only.

1. **Branch:** ivy-app was on `brands/brands-campaign` (switched outside this session). Moved to our `feature/brands-storyboard-step2-swap` and brought the shared branch's 36 new commits into it (none touch our Storyboard files). Nothing changed on `brands/brands-campaign`.
2. **Reuse checked first:** `app-play-chip` (the detail pages' Listen chip) also plays in the bottom bar, so it does not fit. `TrackPlaybackService` (the app's one audio engine) has `toggle()`, which plays a track **without** the bottom bar and writes its progress on the track; used instead of a new audio element.
3. **`app-audio-card`:** owns its playback. Play / pause in the card through `toggle()`; the waveform's played bars turn sparkle green ($sparkle-500) as it plays; `aria-busy` while loading; a new choice stops the old track; destroy stops the audio and unsubscribes. Starting any other audio in the app stops it (one engine). Inputs `playing` and output `playToggled` removed.
4. **Page:** `toggleMusic`, `musicPlaying`, the music track, the playback subscription and the `TrackPlaybackService` injection removed: the page only passes `[choice]`.
5. **Tests:** card tests rewritten (plays in the card and never in the bar, pause on a second press, pause label and filled bars, new choice stops the old track, destroy cleans up, nothing to play does nothing); two page tests moved to the card. ngc clean; 422 of 422 (Brands, our five components, shared scenes, time format). A run over the whole `newcomponents/` folder also shows 11 "should create" failures in other teams' components (Clips, tables, tabs, menus, step bar); not ours.
6. **Uncommitted**, waiting for the user's browser check.

## 57. Audio waveform component: research and build (24 Dec)

The user's request: research how websites draw and play waveforms (frame changes while playing, pause, play again), then build a component.

### 57.1 Research

| Source | What it shows |
|---|---|
| wavesurfer.js v7 options and styling docs ([types](https://wavesurfer.xyz/docs/types/wavesurfer.WaveSurferOptions), [styling](https://wavesurfer.xyz/docs/styling/), [hover plugin](https://wavesurfer.xyz/docs/plugins/hover/)) | Bar mode (bar width, gap, round caps); a separate **progress colour** for the played part; a **cursor** line; **click to seek** on by default, **drag to seek** as an option; a **hover** line with the time under the pointer |
| Waveform player write-ups and components ([mieweb/ui PR](https://github.com/mieweb/ui/pull/56), [21st.dev audio waveform](https://21st.dev/@infiniterraetincelle/components/audio-waveform), [Mantine Audio](https://www.producthunt.com/p/mantine-ui-extensions-hub/mantine-audio-v1-0-a-mantine-native-audio-player-with-waveform-spectrum-and-a-headless-hook), [mobile scrubbing UX](https://screensdesign.com/articles/mobile-audio-seeking-scrubbing-ux/)) | Hover shows a line and the hovered time; drag scrubs; the waveform is a keyboard slider (Space plays / pauses, arrows seek); start paused (browsers block autoplay) |
| WAI-ARIA [media seek slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/examples/slider-seek/), [Deezer's accessible player](https://newsroom-deezer.com/?p=8752) | `role="slider"` with `aria-valuetext` in words ("0:10 of 0:20"), arrow / Home / End keys, decorative SVG hidden from screen readers, not focusable when there is no length |

States every player above covers: **idle** (all bars grey), **loading** (spinner on the play button), **playing** (played part fills, playhead moves, time counts), **paused** (fill and time stay where they are), **ended** (back to the start), **hover** (preview of the jump), **dragging** (fill follows the pointer, one seek on release).

### 57.2 Existing code checked first

1. `wavesurfer.js` 7 is installed (PopIt's `app-waveform-region`), but it plays through its own media element: a second audio engine next to `TrackPlaybackService`, so not used here.
2. Clips' `waveform-peaks.ts` `extractPeaks()` (peaks per bucket from decoded audio) and its decode routine (fetch with no cookies, Cloud Storage only): **reused** for the bars.
3. `TrackPlaybackService.seekToFraction()` seeks the loaded track: used for seeking.

### 57.3 What was built

1. **`AudioPeaksService`** (`newcomponents/audio-waveform/audio-peaks.service.ts`): fetches only https Cloud Storage links or our own API (signed jingle stream), decodes once, reduces to 96 bar heights with `extractPeaks` (louder channel, loudest bar = 1) and the length; cached per link (20 kept; failures not kept).
2. **`app-audio-waveform`** (`newcomponents/audio-waveform/`): plain inputs in, events out, no audio of its own.
   - Bars: the file's real bars once read; the old plain pattern until then or if the file can't be read.
   - Played part: the same bars in sparkle, clipped to the progress, so the fill moves smoothly inside a bar; a thin playhead line.
   - Hover: a darker-sparkle preview from the played end to the pointer, and the time above the pointer.
   - Click to seek; drag (pointer capture, works on touch) fills along with the pointer and seeks once on release.
   - Keyboard slider: arrows ±5 s (±5 % while the length is unknown), Page Up / Down ±10 %, Home / End, Space / Enter play or pause; `aria-valuetext` "0:10 of 0:20"; disabled: dimmed, `tabindex -1`, `aria-disabled`.
   - One SVG path per layer (not 96 elements); OnPush; reading cancelled on a new link and on destroy.
3. **`app-audio-card`** uses it: loading ring on the play button (the Listen chip's ring), time "0:12 / 0:30" once started, the file's length when the choice has none; a seek before the track is loaded starts it and jumps once the engine knows the length.
4. **Tests:** 15 new (waveform 9, peaks 3, card 3 more); 437 of 437 with Brands, our components, shared scenes and time format; ngc clean.
5. **Uncommitted** on `feature/brands-storyboard-step2-swap`, with section 56, for the user's browser check. The browser must be allowed to read the file (Cloud Storage CORS, as the Clips editor already needs); if not, the plain pattern stays and playing still works.

### 57.4 Changed to the Clips track's waveform (user, 24 Dec)

The user pointed to the Clips editor's audio track, which already draws this kind of waveform. Checked: it is not a separate component (drawn inside `clip-video-editor`), but its drawing is shared helpers in `users/clips/video/editor/waveform-peaks.ts`, also used by PopIt's cut studio. Now used here, so the waveform is the Clips look:

1. `AudioPeaksService` keeps Clips' full peaks (`extractPeaks`, fine buckets) instead of 96 bar heights; one reading per link.
2. `app-audio-waveform` draws Clips' **`wavePaths()`** shape (one continuous mirrored filled shape, Clips' loudness levels, one point per pixel of the element's own width, redrawn when its width changes, as the Clips track's `layoutWaveform`). Until read, or when the file can't be read: Clips' **`flatWavePaths()`** thin centre line (no made-up pattern).
3. Colours: played part in the Clips waveform's **$pink-300**; not played yet $slate-400; hover preview $slate-200. The played fill, playhead, hover time, click / drag seek and keyboard slider are unchanged.
4. Our 96-bar drawing and pattern removed. Clips' files not changed.
5. Tests: 442 of 442 (with Clips' own `waveform-peaks` tests); ngc clean. Uncommitted.

### 57.5 Back to the box style (user, 24 Dec)

The user kept the current code but wanted the earlier box style instead of the wavy shape.

1. The waveform is 96 small boxes again (2 wide, 2 apart, rounded, in a 384 × 24 drawing), as the card had before; drawn once and shown three times with `<use>` (rest, hover preview, played), each clipped.
2. Box heights are the file's real levels: Clips' `extractPeaks` buckets reduced to one level per box (`boxLevels`, loudest box full height). Until read, or when the file can't be read: the card's earlier box pattern.
3. Colours as before: boxes $slate-400, played $sparkle-500, hover preview $sparkle-800.
4. The width measuring and `wavePaths` / `flatWavePaths` drawing are removed; reading the file, playing in the card, seek, hover time and the keyboard slider are unchanged.
5. Tests: 437 of 437; ngc clean. Uncommitted.

### 57.6 Leak check, and the fill flashing on pause / play (24 Dec)

**Fill flash.** Pressing play after a pause made the green fill vanish for a moment and come back. Cause: `TrackPlaybackService.toggle()` resets the current track (`releaseTrack()`: `progress = 0`) before resuming it, even when it is the same track; the next `timeupdate` sets it back. Fix in our card only (the shared service is not ours): while our track is loaded, the card reads the position from the audio itself (`playback.progress`); at the end it shows the start. Suggestion for the service's owner: skip the reset when the track being resumed is the current one.

**Leak check of all our Storyboard code:**

| Part | Checked | Result |
|---|---|---|
| Storyboard page | 12 subscriptions (load, saves, suggest, update scenes and its quote, regenerate and its quote, undo, poll, video quote), still-check timer | Each kept in a field and closed on destroy (`closeRegenerate`, `closeUpdateScenes`, `cancelSuggest`, `stopPolling`) |
| `app-audio-card` | Engine changes subscription, the track in the engine, a waiting seek | Unsubscribed, then `stopIfCurrent` on destroy (in that order, so no redraw after); a new choice stops the old track and drops the waiting seek |
| `app-audio-waveform` | File reading subscription, outputs | Closed on a new link and on destroy, so `durationFound` can't fire after; `seek` / `togglePlay` only fire from the user's own clicks and keys |
| `AudioPeaksService` | Memory and downloads | **Fixed:** kept Clips' full 100 000 peaks per file (about 800 KB, up to 20 files); now 1 024 per file (a few KB). **Fixed:** a download nobody waits for (page left) was not stopped; now aborted (`AbortController`), nothing kept, the next visit reads again. Decoder closed after each file |
| `app-image-viewer` | Slideshow timer | Cleared on stop and destroy |
| `appDragTilt` | Drag subscriptions, document listener, animation frame | Removed on drag end and destroy |
| `appAutoGrow` | Form value subscription | Unsubscribed on destroy |

Tests: 2 new (fill stays on pause and play; download cancelled when nobody waits); 439 of 439; ngc clean. Uncommitted.

## 58. Voiceover and Music switches work (24 Dec)

The user asked why the on/off switches were off and voiceover did not work. Why: the switches were placeholders; the concept saves music on/off (`music.included`) but has no voiceover field; there is no voiceover audio (no voice chosen: the picker is on hold, and Brands has no text-to-speech). The user's decisions: voiceover **play stays off** until a real voice exists; the voiceover **switch works on the page only** (not saved).

1. **`app-audio-card`:** new input `on` (the switch), `switchBusy` (off-limits while saving), output `switched` (true / false). The switch stays as the page says until the page passes the new value back, so a failed save never leaves it flipped. Off: the choice and player are dimmed (0.35, the global disabled look), play is off, playing audio stops. Pointer cursor and keyboard focus ring on the switch.
2. **Music switch:** saved on the concept (`music.included`) with the existing concept save, as a new version; shown at once, one save at a time, goes back with "We could not save the music change. Please try again." on failure. The API clears the music direction when music is off, so the page keeps the earlier direction and sends it back when music is turned on again (within the visit).
3. **Voiceover switch:** on the page only; resets to on after a reload. Play stays off (nothing chosen).
4. **Make your video:** a switched-off voiceover or music shows **Off**.
5. **Leaks:** the music save uses the page's save subscription (closed on destroy); `switched` only fires from the user's click.
6. **Tests:** 11 new (card switch, off state, busy; page music save, direction kept, failure, voiceover on the page; Make your video "Off"; music on from the concept). 448 of 448; ngc clean. Uncommitted.
7. **Later:** save the voiceover switch on the concept (a new field in Pradeepraj's concept rules) and real voiceover play, both with the voice picker.

## 59. Waveform look by input: wave or boxes (24 Dec)

The user asked for one input on the waveform to choose its look: nothing given, the normal wave; the input given, boxes.

1. **`app-audio-waveform` input `boxes`** (on/off, can be written as just `boxes`):
   - **Left out (default):** the normal wave, the Clips editor's track shape (Clips' `wavePaths` / `flatWavePaths`, not edited). It is drawn at the element's own pixel width, one point per pixel, and redrawn when the width changes (a ResizeObserver outside Angular's change checks). Until the file is read it shows the box pattern drawn as a wave (fix in item 7).
   - **`boxes`:** the 96 small boxes as before (the box pattern until read).
2. **Same colours for both looks:** `$slate-400` not played, `$sparkle-800` hover, `$sparkle-500` played; playhead, hover time, click / drag seek and the keyboard slider are the same.
3. **No second download:** the file's levels are kept once read, so changing the input only redraws.
4. **Music / Voiceover cards** pass `boxes`, so they keep the box look the user chose.
5. **Leaks:** the ResizeObserver is disconnected on destroy; the levels subscription is closed on destroy and when the link changes.
6. **Tests:** 3 new (wave by default at its own width, flat line when unreadable, switching the input both ways); box tests now set `boxes`. 451 of 451; ngc clean. Uncommitted.
7. **Fix after the user's check ("without the input the wave is not working"):** when the file can't be read (e.g. the storage blocks the download from localhost), the boxes showed their pattern but the wave showed only a flat line, so it looked broken. The wave now shows the same pattern, drawn as a wave, until the real levels are read. Test changed to match; 451 of 451; ngc clean.
8. **Colour input `color`** (the user: "we used pink and green only two, we can input that also"): left out, **green** (`$sparkle-500` played, `$sparkle-800` hover, as now); `color="pink"`, the Clips track's **pink** (`$pink-300` played, the same pink at 45 % for the hover preview, as there is no darker pink token; pink focus ring). Works with both looks. The cards keep green. 1 new test; 452 of 452; ngc clean. Uncommitted.
9. **No music, a single line** (the user: "if music not in then single line"): no link (nothing chosen) shows a flat line, the wave as Clips' `flatWavePaths` and the boxes all at their smallest. A link not read yet (or that can't be read) shows the pattern; once read, the file's own levels. 1 new test; 453 of 453; ngc clean. Uncommitted.
10. **Test music with a beat, card in pink** (the user: the test jingle could not show whether the waveform works): the seed script's jingle was 6 notes repeated at one loudness, so every part of the waveform looked alike. `GitHub/test/brands-storyboard-seed.js` now makes a beat track from maths (120 BPM kick, snare, hats, bass; no download, no song): quiet intro, build, loud drop, very quiet break, loud again, fade out. Peak per second: 0.17 0.17 0.23 0.31 0.40 0.95 0.88 0.88 0.68 0.18 0.83 0.94 0.86 0.70 0.26 (no clipping). Test data added again (new campaign ids; `node brands-storyboard-seed.js show` lists the links). The card now passes `color="pink"`; the user had already taken `boxes` off the card, so it shows the wave. 155 of 155 card, waveform and Storyboard tests; ngc clean. Uncommitted.
11. **Test links fixed:** the seed script still printed the old route (`/brands/step2/<campaign>/storyboard`, "page not found"). `show` now prints `http://localhost:3200/brands/storyboard/<campaign id>/<concept id>` (the selected concept, else slot 1).
12. **On/off as a checkbox** (the user: "for that toggle we need to change like check box"): the card's switch is now the Brands checkbox used on Steps 3 and 4 (global `.cbx-wrap` / `.inp-cbx` / `.cbx` with the tick, `src/assets/components/checkbox.scss`); the switch styles were removed. `app-checkbox-field` was not used: it needs a reactive form. Each card has its own checkbox id; while the music saves the checkbox is dimmed and can't be changed. Same inputs and output (`on`, `switchBusy`, `switched`). Note: the global style hides the input (`display: none`), so like the other Brands checkboxes it is mouse / touch only, not reachable by Tab. 453 of 453; ngc clean. Uncommitted.
13. **Full-width wave, pill Change, existing play button** (the user's check):
    - **Wave full width:** the waveform's own element had no size rule, so in the card's row it only took its content's width (about 300 px). It now fills all the room between the play button and the time (`:host` block, `flex: 1 1 auto`, `min-width: 0`), and the wave is redrawn at that width.
    - **Change as a pill:** the Brands pill button, the same values as the credit-buy chips (`.bcm-chip`: 999px radius, 1px `$slate-400` border, `$slate-050` text, `$body-size`, 7px 14px); still off until the picker is ready (0.35).
    - **Play button:** the Listen chip's button as it is (app-play-chip / music detail `.sd-chip-play`): 34 px, its own green play, pink pause and turning ring icons, copied exactly.
    - 453 of 453; ngc clean. Uncommitted.
14. **Change active for testing** (the user: "enable the change for test"): the Change pill can be clicked (hover, press) and sends a new output `changeRequested`; it is off only while the card is switched off. The page does not listen to it yet, so nothing opens: the voice and music pickers are on hold (Vigneshwaran). When the picker is ready, the page handles `(changeRequested)` to open it. 1 new test; 454 of 454; ngc clean. Uncommitted.
15. **More detailed wave, sparkle pill Change** (the user: "wave form as much more detailed", "Change like a sparkle pill, check existing code"):
    - **Detail:** the file is now kept as 4096 level points (was 1024; 32 KB per file, 20 files at most); the wave is drawn with one point per *screen* pixel (CSS width × `devicePixelRatio`, so 2–3× more points on high-resolution screens, capped by Clips' 8000); the card's wave is 34px tall (the play button's height beside it) instead of 24px. The waveform is still 24px by default for other pages (`:host` height, the page can set another).
    - **Change:** the header's sparkle credit pill (`iconheader .credit-balance-chip`), same values: 1px `$sparkle-500` border, `$sparkle-500` text, 20px radius, 4px 12px, `$font-sm-md` bold, hover `rgba($sparkle-500, 0.08)`. Off (0.35) while the card is off.
    - 454 of 454; ngc clean. Uncommitted.
16. **Real song for testing** (the user: "use any of the real songs, not created"): no real audio is in the project folders, so the seed script got `--song <file>`: `node brands-storyboard-seed.js add --song "C:\path\to\song.mp3"` copies that file (mp3, wav, m4a, aac, ogg, flac) into the API's local media folder as the jingle, with its real length read by the API's own ffprobe and the right content type. Local only, nothing downloaded or uploaded; `remove` deletes the copy. Without `--song` the generated beat stays. Checked: a missing file stops with "file not found"; a 15 s file seeds with its length.
17. **Wave green, playhead by input, Change pink on hover** (the user's check):
    - **Wave colour:** the card no longer passes `color="pink"`, so it is green (the default); pink only when a page passes `color="pink"`.
    - **Playhead:** new input `playhead` on `app-audio-waveform`; the thin line at the played end is hidden unless `playhead` is given. The card leaves it out.
    - **Change hover:** a project-wide search (all scss / html) found no shared pill button that turns pink on hover; every global sparkle-to-pink button is `.button` in `src/assets/components/button.scss` (8px radius). Change now uses the global `button secondary sm` (sparkle outline and text, `$pink-300` text and border on hover, used 229 times), with only its size changed locally to the small pill (4px 12px, 20px radius, 1px border, `$font-sm-md`). Off: dimmed with no hover.
    - 454 of 454; ngc clean. Uncommitted.
18. **Sharper spikes** (the user: "more detailed spikes"): the wave looked smooth because (a) each slice was its loudest sample, which in a mastered song is near full scale almost everywhere, and (b) the Clips drawing squeezes all levels into a band (typical 37 %, loud 67 %). Now, in our own files (the Clips file untouched):
    - `AudioPeaksService` keeps each slice's **loudness (RMS)**, `extractLevels`, 4096 slices per file: it rises on each beat and drops between beats.
    - `spikePath` draws one point per screen pixel, scaled to the file's loudest point with a **contrast curve** (level^1.8, from 4 % to 96 % of the height), so hits stand tall and gaps drop low. Same mirrored shape and colours; boxes use the same levels.
    - 2 new tests (RMS per slice; spike heights). 456 of 456; ngc clean. Uncommitted.
19. **Small spikes differ from each other** (the user: "minute spikes need to be different"). Measured on the user's real test song (188 s, 1400 points): with any whole-song scaling (peak or RMS, 4096 or 16384 slices, curve 1 or 1.8) neighbouring spikes differ by only about 6 % of the height on average, so the small spikes look alike. Now:
    - **Finer slices:** 16384 per file (about 11 ms each for a 3 minute song; 64 KB per channel, 20 files at most).
    - **Local detail boost:** height = the local average level (±12 points, ^1.5, keeps the loud and quiet sections) + the point's difference from that average × 3. Neighbouring spikes now differ by about 17 % on average (about 3×); the sections keep the same rise and fall (tenths of the song: 0.28 0.23 0.25 0.29 0.20 0.35 0.31 0.32 0.32 0.12 against 0.18 0.14 0.18 0.21 0.12 0.30 0.23 0.26 0.26 0.04 before).
    - Settings in `audio-waveform.component.ts`: `DETAIL_BOOST` (3), `LOCAL_RADIUS` (12), `SHAPE_CURVE` (1.5).
    - Test changed (a point a little above its neighbours stands well above them). 456 of 456; ngc clean. Uncommitted.
20. **Same wave as the Clips editor's track** (the user: "refer the Clips editor track wave, I want the same wave here"). Items 18 and 19 (RMS levels, own spike drawing) are taken out again; the wave is now drawn exactly as the Clips editor's audio track, with its own code (`waveform-peaks.ts`, not edited):
    - decoded at **22.05 kHz** (the track's rate), the loudest sample per slice with **`extractPeaks`**;
    - drawn with **`wavePaths`**, one point per CSS pixel of the element (the track: one per pixel of its lane), one filled mirrored shape;
    - 16384 slices instead of the editor's 100 000: at a card's width each pixel still covers many slices, so the drawn shape is the same, at 64 KB per channel instead of 400 KB;
    - colour stays green (the user's choice); `color="pink"` gives the track's pink. Height 34px in the card (the track lane is 44px).
    - Test: the drawn path equals Clips' `wavePaths` for the same levels. 454 of 454; ngc clean. Uncommitted.
21. **Wave colours swapped in, Change as a status pill** (the user: "if green then the rest pink, if pink then green, but dim"; "Change not a button, a status pill look"):
    - **Wave:** the part not played yet is the *other* colour dimmed (0.35, the global disabled look): green (default) shows dim pink then green as it plays; `color="pink"` shows dim green then pink. The hover preview is the chosen colour at 0.6. No slate grey any more.
    - **Change:** the shared status pill, as Step 2's "Edited" badge: `tag-style outline slim text-nowrap align-items-center status-txt live` (green text) with the badge's placing (`inline-flex`, only as wide as its text, `$slate-500` fill one step lighter than the card). Still a `<button>` (keyboard, `changeRequested`), with a pointer cursor; dimmed while the card is off. No hover colour (the status pill has none).
    - 454 of 454; ngc clean. Uncommitted.

## 60. Only scene 1 shows a still: why (24 Dec)

The user: after fetching, opening an already generated concept's Storyboard shows a still for scene 1 only; the other scenes have their text but no image. Is it our doing?

**Fetch:** front end and API were already level with `origin/brands/brands-campaign`; nothing new to merge.

**Two different reasons, neither in our code:**

1. **Concepts whose stills were never drawn (most concepts): by design.** The first generation (Pradeepraj, `a5ca241ac`, 22 Dec) pays for three concepts plus one *opening scene image* each, scene 1 only (`queueFrames(... sceneNumbers: [1] ...)` in `mediaService.js`). The other scenes have no still until the user draws them on the Storyboard page (Generate per scene). Local data: every slot 2 and 3 concept has exactly one still, scene 1.

2. **Concepts whose stills *were* drawn: a merge dropped our API code.** Hemanth's merge `73dce09bf` (24 Dec 12:51, "Merge branch 'brands/brands-campaign' ... into brands/brands-campaign") kept his side of 16 files and dropped the other side's changes. Our B1 work (`42adca7ed`, `0f6b9d47b`, 23 Dec) is gone from the shared branch:
   - `storyboardDto` is back to the old version: it returns only the stills of the **newest concept version that has any still**, matched by scene number. Example, local concept `01mahbqrq0y1…` (version 26): versions 1–15 have stills for every scene, version 16 has a still for scene 1 only, so the page gets scene 1 only.
   - Also gone: stills following their scene by `scene_id` (`sceneHeirs`), one-scene regenerate with undo (`POST /:conceptId/storyboard/:sceneId/undo`), Update scenes to match (`POST /:conceptId/update-scenes`, `updateScenesService.js`, `brandStoryboardSceneUpdateModel.js`), the 3 migrations (`undone_at`, refund and key, scene updates), wallet charging for stills and scene updates, and our tests (`brand-storyboard-update-scenes.test.js`, our part of `brand-concept-media-api.test.js`, `brandsFakeDb.js`).
   - The same merge also dropped other people's changes in those files: Santhosh's (`brandCampaignService.js`, `tableWidths.js`, `brand-campaign-list.test.js`) and Pradeepraj's parts of `mediaService.js`, `conceptCredits.js`, the controller, route and model.
   - Checked at the branch tip `7b5c1baee`: still missing (no `updateScenesService.js`, no scene-update model or migrations, `storyboardDto` without scene ids).

**How it was found:** `git log` (with history simplification) hid our commits on `mediaService.js`; with `--full-history`, the merge whose second parent (`53cb39934`) had the code and whose result has the first parent's file is `73dce09bf`. Files compared one by one (result equal to Hemanth's side, different from the other side).

**Fix (not done; needs the user's go-ahead and Hemanth):** a branch from the current `brands/brands-campaign` that puts the dropped changes back on top of what is there now (ours, plus Santhosh's and Pradeepraj's), tests run, then a PR into `brands/brands-campaign`. Hemanth to confirm his merge kept only his side by mistake, and that nothing of his is lost by putting these back.

### 60.1 Restore branch (24 Dec, the user: "yes do it")

1. **Branch:** `fix/brands-storyboard-restore-merge` in ivy-api, from `origin/brands/brands-campaign` at `7b5c1baee`, `--no-track`. Nothing committed or pushed; the shared branch untouched.
2. **How:** for each of the 16 files a three-way merge (`git merge-file`): base `286807f69` (where the two sides split), today's file, and the version the merge dropped (`53cb39934`). Done on the stored files, not the checked-out ones: the checked-out copies have Windows line endings, which made every line look changed (a whole-file conflict) the first time.
3. **Conflicts:** 16 in 4 files (controller 2, `brandCampaignService.js` 1, `conceptCredits.js` 4, `mediaService.js` 9). Checked before choosing: the only lines today's branch has that the dropped version lacks are the old lines our 23 Dec commits replaced; everything else on today's branch (Pradeepraj's wallet and opening image work, Santhosh's campaign list) is already in the dropped version. So the dropped version was kept in every conflict.
4. **Result:** all 16 files are now the same as on 23 Dec (nobody changed them since, other than the merge). Syntax checked.
5. **Tests** (`npx jest __tests__/unit/brand`): 631 passed, 3 failed, 12 skipped, the same as before the merge. The 3 failures are the known older ones (Pending item 8). Without the restore: 573 passed (our 58 tests missing).
6. **Local database:** the 3 migrations were already run on 23 Dec (`undone_at` column and the scene updates table are there); no database step needed locally. Dev / stage need them run when this is deployed.
7. **Next:** the user's browser check (concept `01mahbqrq0y1…` should show every scene's still again), commit, push, PR into `brands/brands-campaign`; Hemanth to confirm.
8. **Committed by the user:** `f552072d8` on `fix/brands-storyboard-restore-merge` (only the 16 restored files on top of `7b5c1baee`).
9. **Any other code dropped?** Every merge on `brands/brands-campaign` since 15 Dec, both repos, scanned for files where one side's changes are not in the result; each hit checked against the branch tip:
   - **ivy-api:** only `73dce09bf` (restored above). Pradeepraj's merges `01b38dd04` / `3a402de6f` show his migration `20261218100000-…opening-image-credits-brief-version.js` as dropped: it was renamed to `20261218120000-…` (present at the tip). Nothing lost.
   - **ivy-app, Brands:** nothing lost. `eee619f17` (Hemanth) "dropped" Pradeepraj's placeholder Storyboard route, replaced on purpose by our real route; the header and credit-requests files in `eee619f17` / `bc4048ee0` miss nothing at the tip; Santhosh's `brand-campaign.service.spec.ts` tests moved to `brand-campaign-production-method.service.spec.ts`.
   - **ivy-app, not Brands:** `a3171fe85` (17 Dec, "MBF Developer", both sides by the same author): some lines of the music detail page, right menu and music upload form are not at the tip (5, 14, 11, 3, 5 lines). Not ours and possibly on purpose; for that team to check.
10. **Merged and checked:** PR #2078 merged into `brands/brands-campaign` (`2dc192a02`); local API on `brands/brands-campaign`, level with origin. The API's own `getStoryboard` run on the local database:
    - `01mahbqrq0y1…` (version 26, 8 scenes): scenes 1–4 have their images again (from versions 16, 1, 5, 15; scene 3's last redraw failed, its last good image stays); scenes 5–8 have none: no still was ever drawn for them under their current scene ids (scenes added or rewritten after the stills). Before the fix: scene 1 only.
    - `01mahbgbwbfk…` (version 7, 5 scenes): all 5 have images.
    - `01mahbqrq7vx…` (slot 2, first generation only): scene 1 only, as designed.
11. **Rechecked after the user's report "still only one image" (24 Dec evening):** every layer is right. The app uses `http://localhost:4000`; the local API (nodemon) restarted with the restored code at 18:07; `getStoryboard` returns each scene's still under the same `scene_id` the page's scenes carry (concept `01mahbqrq0y1…`: scenes 1–4, `01mahbgbwbfk…`: all 5); every image link loads (200); the page's `fromApi` and `imageSrc` map them unchanged. No concept was generated or changed today. So a concept showing only scene 1 is one whose other scenes were **never drawn**: the first generation draws scene 1 only (Pradeepraj's flow), and the page draws the rest **one scene at a time** (Generate on each scene, paid). **"Generate all missing stills" together** (written task 10.1, gap list 15) is not built: open question to Vernon (needed, or one at a time is fine). (Port 3000 is the docs site, not the API.)

## 61. New on the shared branches (checked 28 Dec)

- **ivy-app `brands/brands-campaign`** (not yet in `feature/brands-storyboard-step2-swap`):
  - `534a9150d` Pradeepraj, 24 Dec: up-to credit quote pop-up, translucent pop-up backdrop, **Generate all stills on the Storyboard**. Changes our Storyboard files: `brand-storyboard.component.ts` (+141), `.html`, `.model.ts`, `.view.ts` (+68) and their specs (379 lines in 6 files). This is the "Generate all missing stills" of written task 10.1 / gap list 15 (section 60.1 item 11).
  - `4c687f204` Pradeepraj, 24 Dec: Create step, **Make your video** and **Your video is ready** pages (UI only): the destination the Storyboard's Make your video was waiting for.
  - Santhosh, 22–24 Dec: campaign steps layout and heading corrections, "new changes".
- **ivy-api `brands/brands-campaign`** (local is 2 behind): `4e6981c57` Pradeepraj, **draw every scene's picture at generation**, quote the most it can cost (reserve max, charge actual): `mediaService.js`, `conceptCredits.js`, `conceptRules.js` and tests. New concepts get a still for every scene, so the "only scene 1" case ends for new generations.
- **Ours still uncommitted:** the audio card and waveform polish (section 59 items 5–21).

## 62. Regenerate icon colour and the open row's width (28 Dec)

1. **Regenerate icon:** Regenerate still, Generate still and Update scenes to match showed `assets/images/regenerate.svg` as an `<img>` with a fixed grey stroke (`#97898D`), so it did not follow the secondary button's colour (green at rest, pink on hover). Now the same inline SVG with `stroke="currentColor"` that Step 2's Regenerate all button already uses (`.regen-icon`). Changed in `media-edit-row`, `image-viewer` (preview) and `storyboard-idea`; each icon class gets `flex-shrink: 0`.
2. **Open row wider than Add scene:** the row being edited had `margin: 0 -16px`, so it reached 16px past the list on each side while + Add scene stays at the list's width. The negative margin is removed; the open row keeps its 16px inner padding and now lines up with Add scene.
3. Checks: media-edit-row, image-viewer and Storyboard specs 167 of 167. Uncommitted, with the section 59 polish.

## 63. UI review of the Storyboard parts (28 Dec): waiting for Santhosh

Reviewed the page, idea card, scene row, still viewer and pop-ups, confirm pop-up, length dropdown and audio cards against Step 2, the Music / Video pages and the global styles. **Nothing changed yet: to be done after Santhosh confirms.**

Not matching existing IVY UI:
1. Buttons inside cards are full size; Step 2 uses `button secondary sm` (21 places). Regenerate / Generate still, idea Edit, Play storyboard, Update scenes to match.
2. Two Edit styles: idea card Edit is a secondary button, scene row Edit is a text link.
3. Length arrow `arrow-dn.svg` has a fixed `#66EFD3`; use the inline icon in `currentColor` (as the regenerate icon, section 62).
4. Scene title and idea boxes have their label hidden (`sr-only`), so an empty one shows a blank box.
5. "✓ Saved" and "✦ Suggest another" use typed characters, not SVG icons.
6. Seconds written two ways: "40 sec" (Play storyboard) and "5s" (scene line).
7. Change on the audio card is the status pill (asked for); may not read as clickable. Design call.

Layout and spacing:
8. Heading levels: h1 title, h2 Scenes, but The idea / Voiceover / Music / scene titles are h3 with no h2 above.
9. Message spacing differs: status lines 16px, audio error `mt-3 mb-5`.
10. Limits shown two ways: a grey note at 12 scenes, Delete just hidden at the minimum.

Phone and tablet:
11. Below 768px the drag handle is hidden and no other way to reorder exists. Design call.
12. Row is one column on a phone: actions under a full-width still, a long page with 8 to 12 scenes. Check in the browser.

Small:
13. Empty still shows "Still 6" text; an icon or "No still yet" reads better.
14. Confirm pop-up busy uses our own ring, the page uses the app's Lottie loader.
15. Disabled note box fades to 0.5 by our own rule (global forms have no disabled look).

Already matching: delete pop-up, footer bar, form fields, pop-up close icon, checkbox, drop menu, dashed Add scene, secondary button colours.

Fix first after confirmation: 1, 2, 3, 4. Design calls for Santhosh: 7, 11.

Also: the `flex-shrink: 0` on the three regenerate icon classes (section 62) is now applied.

## 64. Music and voice picker integration: merge step (28 Dec)

1. Audio card, waveform and section 62 fixes committed by the user (`0fef9b35f`).
2. `origin/brands/brands-campaign` merged into `feature/brands-storyboard-step2-swap` with `--no-ff --no-commit`: no conflicts, 47 files. Brings Pradeepraj's Generate all stills and up-to quote (`534a9150d`, our 6 Storyboard files merged cleanly), the Make your video pages (`4c687f204`), Santhosh's layout fixes and Shanmugam's pickers (`c16b9137a`, `7b04ed6c8`). `environment.ts` is unchanged by the merge.
3. Checks on the merged code: ngc clean; Brands and our components' specs 457 of 458. The one failure is `BrandConceptsService (Step 2) quote maps the price, balance and balance after` (`brand-concepts.service.spec.ts:63`): Pradeepraj's change adds `stillCredits` and `creditsUpTo` but the spec still expects them absent. Same on the shared branch; not ours.
4. Pickers (Shanmugam's setup guide): `app-voice-picker` / `app-music-picker` in `src/app/shared/common/`, open by setting a config, close by setting it to null. Music: `context`, `campaignId`, `conceptId` (saves the choice and enables Jingle), `conceptName`, `durationLabel`, `durationSeconds`, `selectedTrackId`; outputs `selected`, `skipped`, `closed`. Voice: `context`, `text`, `language`, `selectedVoiceId`, list title / subtitle; outputs `selected` (voice and generated audio), `closed`.
5. Cautions: "Use this voice" runs ElevenLabs (paid; same voice and text is reused); Jingle needs the GPU tunnel; upload replaces the old file. Shanmugam added a second `app-audio-waveform` in `shared/common/audio-waveform` (same selector and class name as ours) and his first commit set `environment.ts` to localhost on the shared branch: raise with him.
6. ivy-api local `brands/brands-campaign` is 4 behind (Pradeepraj's `4e6981c57`, Shanmugam's picker API `f6dceb191`, `314fded79`): pull.
7. Next: wire the audio cards' Change on the Storyboard to the pickers.

## 65. Music and voice pickers wired into the Storyboard (28 Dec)

Done in our Storyboard files only, following Shanmugam's setup guide; his picker files are untouched.

1. **Load:** `BrandStoryboardService.load` also reads the saved music choice (`MusicLibraryService.selection`), kept in `StoryboardData.music`. A failed read shows no picked music (the page still loads).
2. **Music card** (`toMusicChoice` in the view): a catalogue track (title, "IVY catalogue · artist · length", its preview), the brand's upload ("Your upload", file name when no title), or the jingle chosen in the picker. Nothing chosen yet: the ready Sparkle jingle, as before. "Continue without music" or a choice that can no longer be used: no music. `musicTrackId` marks the current track when the picker opens.
3. **Music Change:** opens `app-music-picker` with `context { module: 'brands', ref_id: conceptId }`, campaign and concept ids (the picker saves the choice for the concept), concept title, `${totalSeconds}s`, total seconds and the current track. "Use this music": the card shows the saved choice and Music turns on (saved as before). "Continue without music": the card shows none and Music turns off.
4. **Voice Change:** opens `app-voice-picker` with every scene's voiceover line in order (`voiceoverScript`), `language: null`, the concept title and the chosen voice marked. "Use this voice": the card shows the voice ("language · AI voice") and plays the generated audio; Voiceover turns on. Page only: the API has no saved voice per concept yet, so a reload clears it.
5. **Make your video** names the chosen voice in its Voiceover row.
6. Change stays disabled while its switch is off (as before): turn Music or Voiceover on first.
7. Checks: ngc clean; Brands and our components' specs 471 of 472 (new tests for the load, `toMusicChoice`, `toVoiceChoice`, `voiceoverScript`, the Make your video row and the page's picker wiring). The one failure is Pradeepraj's quote test (section 64 item 3).
8. Local database: the 4 picker migrations run. Not tested in the browser yet; "Use this voice" makes a paid ElevenLabs call, so it is only tested by the user's choice.

## 66. Music wave after a change, the wave by length, test voices (28 Dec)

What the user saw: after changing the music the wave did not update, a loud song drew as a solid block, and voice did not work.

1. **Why the wave seemed not to update:** the picked catalogue track ("Modern Boudi", 4:17) is a **100 MB FLAC**. The wave is drawn only after the whole file is downloaded (the bucket allows the browser fetch: CORS checked for localhost:3200), and until then the made-up pattern showed, so it looked unchanged. Shanmugam's picker waveform also downloads the whole file.
2. **Loading look (user's choice):** while the file is read, a flat line pulses (0.35 to full, 1.2 s; still at 0.35 with reduced motion). The made-up pattern now only shows when the file can't be read. `loading` and `.is-loading` on `app-audio-waveform`.
3. **Wave by length (user's choice):** a full song (`LONG_AUDIO_SECONDS` = 60 s or longer) draws its loudness, how loud each stretch sounds on average (root mean square over `LOUDNESS_BUCKETS` = 1024 stretches, about 0.2 s each for a 3-minute song), so intros, verses, choruses and breaks show. Shorter audio (jingles, voiceovers) keeps the Clips peak drawing. Same `wavePaths` drawing and colours. `extractLoudness` in `audio-peaks.service.ts`, `waveFor` in the component; the Clips file is untouched.
4. **Voice did not work:** the local database had no voices (`brand_voices` empty; they come from the daily ElevenLabs sync) and the local API has no ElevenLabs key. Not our code.
5. **Test voices (user's choice):** `node brands-storyboard-seed.js voices` adds 7 test voices (6 on the IVY tab in en / hi / ta, one with no language, 1 on the Brand tab for user 626); `remove` deletes them too. Ids start with `01seedsb`; `provider_voice_id` is not a real ElevenLabs voice. Checked with the API's `listVoices`: 6 and 1. Without a key, "Use this voice" fails with "Could not generate the voiceover" and nothing is charged.
6. Checks: ngc clean; waveform, audio card and Storyboard specs 192 of 192 (new: loudness, length rule, pulsing line).

### 66.1 Old wave back, and the wave kept per file (28 Dec)

1. **Wave by length removed** (user: wants the old wave): every file draws the Clips peaks again. `extractLoudness`, `LONG_AUDIO_SECONDS` and `waveFor` are gone; the peaks service is back to its committed drawing. The pulsing loading line (66 item 2) stays.
2. **Why it was slow every time:** the wave was remembered per link, and the music link is signed again on every page load, so the 100 MB file was downloaded again each visit.
3. **Fix:** the wave is kept per file, not per signature (`waveKey`: the link's origin and path; a Cloud Storage object path or the jingle's stream path with its media id), in memory and in the browser's storage (`localStorage`, `ivy-audio-wave:` keys, the newest 8 files, about 90 KB each as 16-bit levels). A file already read draws at once on later visits, without downloading. Full or blocked storage: memory only.
4. The first time a file is seen it still has to be downloaded whole (100 MB for "Modern Boudi"). Making that fast needs the API to give the wave or a small preview file: to raise with Shanmugam.
5. Checks: ngc clean; waveform, audio card and Storyboard specs 192 of 192 (new: key without signature, stored wave reused without a download, only the newest 8 kept).

### 66.2 Loud songs no longer draw as a block (28 Dec)

1. **Why the block:** checked on the real file (decoded at 22.05 kHz with the API's ffmpeg, drawn with the Clips scaling). The catalogue song's peaks are pinned at the maximum: typical, loud (98th percentile) and loudest all 1.000, so the Clips scaling has nothing to spread and draws one height. The seeded jingle: typical 0.278, loud 0.613, max 0.822, so it has its shape.
2. **Rule:** `pinnedPeaks` (the median bucket peak is 0.98 or more) means a loud master. Only then the service keeps the song's short-window loudness (`extractLoudness`, root mean square over the same 16384 buckets, about 15 ms each) instead of its peaks; the component and the Clips drawing are unchanged. Every other file keeps the exact Clips peaks (the jingle looks as before).
3. Compared on the real files: the jingle's loudness at 16384 buckets looks almost the same as its peaks; for the loud song, 16384 / 4096 / 2048 / 1024 buckets all look alike (the song is evenly loud with two breaks, at about 55% and 84%). 16384 shows the most beat texture. A song this evenly loud can't show the big shapes a varied song has.
4. Stored waves: new key prefix `ivy-audio-wave2:`; the earlier `ivy-audio-wave:` entries (a loud song stored as a block) are removed once when the service starts.
5. Checks: ngc clean; waveform, audio card and Storyboard specs 195 of 195 (new: pinned or not, loudness, old entries removed). The downloaded audio and signed link were deleted from the scratch folder.

## 67. Clean-up check: subscriptions, listeners, timers, outputs (28 Dec)

Checked our changed code (Storyboard page, audio card, audio waveform, peaks service) and, read-only, Shanmugam's pickers.

1. **Storyboard page:** all 14 subscriptions and the stills poll timer are stopped in `ngOnDestroy`, directly or through `closeRegenerate`, `closeUpdateScenes`, `closeAllStills`, `cancelSuggest` and `stopPolling`. Every re-subscribe stops the previous one first; Undo instead refuses to start while one runs. Every picker output is bound (music: selected, skipped, closed; voice: selected, closed).
2. **Audio card:** the playback subscription is stopped and its audio stopped on destroy; turning off or changing the track stops it. `switched` only emits on a real change and not while busy; `changeRequested` only from the enabled Change.
3. **Waveform:** the peaks reading is stopped on a new link and on destroy (the download is aborted); the ResizeObserver is disconnected; pointer capture ends with the pointer; the AudioContext is closed after each decode; storage access is guarded.
4. **Fixed:** the audio card kept the old file's length when the music changed before the old one was ever played (the reset only ran after a play). It now resets on any change of link.
5. **Fixed:** a music pick or "Continue without music" while another save was running skipped the Music switch silently (the card could show no music with Music still on). Now `setMusicOn` tells the brand ("Your music is chosen. Turn Music on to use it in your video." / "Music is still on. Turn it off to make your video without music."). An old audio message is cleared on each pick.
6. **Shanmugam's pickers (no change):** both stop their subscriptions, jingle polling, preview audio and page scroll lock on destroy; Escape acts only while open; the upload length check frees its object link.
7. Checks: ngc clean; waveform, audio card and Storyboard specs 197 of 197 (new: length reset, pick during a save).

## 68. Merged, and the Clips loading shimmer on the waveform (28 Dec)

1. **Merged:** PR #1688 (`feature/brands-storyboard-step2-swap` into `brands/brands-campaign`), merge commit `b115ec422`: sections 59 to 67 (pickers, audio card and waveform, regenerate icon, edit row width, clean-up fixes).
2. **Loader (team: use the one already built in the Clips editor):** the Clips editor shows its lanes' loading with the global `loading-shimmer` mixin (`src/assets/base/_mixins.scss`, a light band sweeping across, 1.4 s; reduced motion: a still tint), at strength 0.1 on `.eme-lane-clip-bg--loading::after`.
3. `app-audio-waveform` now uses the same: `.is-loading::after` with `@include loading-shimmer(0.1)`, over the flat line, the waveform's own 4px corners. The pulsing line (section 66 item 2) is removed. Nothing in the Clips files changed.
4. Checks: ngc clean; waveform, audio card and Storyboard specs 197 of 197. Uncommitted.

## 69. Play storyboard: the app's play button, equal bar, Replay only (28 Dec)

1. **Play button:** the slideshow had our own drawn button (`scene-play-button` mixin). It now uses the app's play button: the Listen chip's icons (`app-play-chip`, music detail): green play, pink pause, turning ring. The audio card had its own copy of the same icons, so both now use one shared component: `PlayButtonComponent`, `button[appPlayButton]` in `components/newcomponents/play-button/` (inputs `playing`, `loading`; 34px, no frame; disabled at 0.35; `aria-busy` while loading). The page keeps its own class, label, disabled and click. The unused `scene-play-button` mixin is removed from `_scenes.scss`; the audio card's copy of the icons and spinner styles are removed.
2. **Bar:** one segment per scene, all the same width (no width from the scene's length). Each segment still fills over its own scene's seconds, so the bar stays true to the timing.
3. **End of storyboard:** only Replay in the frame; Close removed (the × in the corner still closes).
4. Checks: ngc clean; play button, image viewer, audio card and Storyboard specs 189 of 189 (new play button spec; viewer tests: equal segments, the shared button, only Replay at the end). Uncommitted.
5. **Decision (28 Dec): keep the component.** The app has no reusable play button: the team pastes the same icons into each place (Listen chip `play-chip`, picker row `picker-list-item`'s `concept-play-btn`). Kept `button[appPlayButton]` and use it for every play button in our own work. Checked: the only two are the audio card and the Play storyboard slideshow, and both use it; no copy of the icons or spinner styles is left in our files. The Listen chip and the picker row are other developers' files, so they are not changed; they can switch to `appPlayButton` later if the team agrees.

## 70. Long, loud songs: averaged spikes (28 Dec, separate agent)

User: "Diwanagi" (3:31) still drew as a block; wanted long songs to average the spikes under each drawn point into one spike, wavy like the jingle.

1. **Why it was still a block:** the loud-song rule of 66.2 never fired. It took the median of the 16384 bucket peaks (13 ms each): 0.965 for Diwanagi, under the 0.98 cut. The drawing then takes the max of about 35 buckets per pixel, where 98% of points are 1.0. The "typical 1.000" measured in 66.2 was after that per-pixel max. Other catalogue songs: bucket medians 0.54 to 0.97, none caught.
2. **Length doesn't decide it** (jingle 3:08, Diwanagi 3:31); the loudness of the master does. `loudMaster()` replaces `pinnedPeaks()`: the peaks as 512 points (each the loudest bucket under it, close to how the card draws, fixed so a resize can't flip it); median point 0.8 or more is a loud master. Measured: jingle 0.30 (unchanged), Horilwa Ke 0.93, Diwanagi 1.00, two more catalogue songs 0.98 and 1.00 (averaged).
3. **The user's averaging:** for a loud master the service keeps RMS loudness (16384 buckets) with `averaged: true`; the component's `averagedPeaks(p, count)` reduces it to exactly the drawn width (capped at `MAX_WAVE_POINTS`): each point the mean power (loudness squared) of the buckets under it (about 35, about 0.45 s per pixel at 470 px). One value per pixel, so the Clips per-pixel max has nothing to choose. Squaring is the only contrast step; 3- and 5-point smoothing were tried (wavier, fewer spikes) and not used. Boxes mode averages the same way. Recomputed only when the width changes.
4. **Levels at 470 px (p10 / typical / loud / max), before -> after:** jingle 0.125 / 0.278 / 0.613 / 0.822, identical pixel for pixel; Diwanagi 0.984 / 1.000 / 1.000 / 1.000 (block) -> 0.077 / 0.146 / 0.236 / 0.334; Horilwa 0.480 / 0.908 / 1.000 / 1.000 (noisy band) -> 0.008 / 0.045 / 0.119 / 0.148. A heavily compressed song still won't get the jingle's big blobs.
5. **Storage:** prefix `ivy-audio-wave3:` with an `a` (averaged) flag; `ivy-audio-wave:` and `ivy-audio-wave2:` entries are removed at start, so old block waves are not reused.
6. Files: `audio-peaks.service.ts` and spec, `audio-waveform.component.ts` and spec. Clips files untouched. Checked by me after the agent: all today's specs together (play button, image viewer, waveform, audio card, Storyboard) 216 of 216; ngc clean. Comparison picture made from the real files (jingle, Diwanagi, Horilwa, before and after). Uncommitted, with section 69.

### 70.1 Loud songs drawn from their treble, to look like the jingle (28 Dec)

User: with 70, "Modern Boudi" (4:17, 100 MB FLAC) was a thin band with small spikes; every song, short or long, should look like the jingle (rounded rises and dips with spikes).

1. **Tried on the real file** (decoded at 22.05 kHz, drawn with the exact Clips scaling, next to the jingle): its full-range loudness is almost flat from start to end. Stretching the range (p5 to max, power 1.5 to 2.5) and smoothing (radius 3 to 6) did not change that, because the Clips scaling evens it out again. Bass (below 150 or 250 Hz) was flat too. **Treble** (above 1, 2 or 4 kHz: vocals, cymbals, hi-hats) comes and goes with the arrangement: real rises and dips. Best: above 2 kHz, mean per drawn point, smoothed with its neighbours (1-2-1).
2. **Code:** `extractTrebleLoudness(top, bottom, buckets, sampleRate, cutHz = TREBLE_HZ = 2000)` replaces `extractLoudness` for loud masters: a one-pole high-pass applied as the audio is read (no copy), root mean square per bucket. `averagedPeaks` now takes the plain mean of the buckets under each point (was mean power), then the 1-2-1 smoothing. The loud-master check (`loudMaster`, 0.8) is unchanged; the jingle and other dynamic songs keep the exact Clips peaks.
3. **Storage:** prefix `ivy-audio-wave4:`; `ivy-audio-wave:`, `ivy-audio-wave2:` and `ivy-audio-wave3:` entries are removed at start.
4. Checks: ngc clean; all today's specs (play button, image viewer, waveform, audio card, Storyboard) 216 of 216 (new: treble passes a 6 kHz tone, about 0.5 root mean square, and drops a 60 Hz hum, under 0.05; averaging with smoothing). Downloaded audio deleted. Uncommitted, with sections 69 and 70.

## End-of-day summary

**18 Dec**
- **Done:** working branch created; existing code read; full requirements checklist from Vernon's message.
- **Blocked:** no Figma access.

**21 Dec**
- **Done:** Figma screenshots saved and each screen described; call notes with Vernon (reuse Flicks, save all versions, screenshots during the day); IVY UI mapping; step-by-step plan; team questions drafted.
- **Open:** Figma features not in the task to raise with Vernon; answers on scene ids and the approved version.
- **Done (later):** switched both repos to `feature/brands-storyboard` (same as `origin/brands/brands-campaign`); page shell built and tested (section 9).
- **Done (later):** analysed the UI the team already built (section 10.1); Step 2 already covers idea/scene editing, add/remove, refine, stills, still view, jingle and versions. Wrote the task order (10.2). Page shell put on hold.
- **Decided:** build the Storyboard as separate new code on our own branch, no edits to other developers' code; merge everyone in and replace the old code only at the end (section 11). Page shell stashed.
- **Done (later):** gap list (section 12); task 3, Storyboard folder with its own service and model, only one route line in an existing file (section 13).
- **Done (later):** clear Figma screenshots saved; task 4, main page rebuilt from them as section components (section 14).
- **Done (later):** performance and reuse pass: view model built once, OnPush, unsubscribe on destroy, shared `formatClock` (section 15).
- **Done (later):** existing component check (16), local test data (17), status and review steps (18), Figma match (19), same look as the Music and Video pages (20).
- **Done (later):** task 5, edit the idea in place (21). Page committed on `feature/brands-storyboard` as `7f5d4f052`, not pushed (22).
- **Waiting:** Vernon on the shared Flick scene component (16).
- **Done (later):** task 6, edit one scene in place (23), with two rounds of fixes after the browser check (24, 25). Not committed yet: waiting for the user's check.
- **Next:** task 7, generate and regenerate stills (screenshot 4).

**22 Dec**
- **Decided (Vernon):** designs follow Matt's wireframes; the current Flick UI is not copied. Plan for common components shared by the Storyboard and Flick written (section 26).
- **Done:** all open items from every task page gathered on one [Pending](../pending.md) page, split into items under a task and additional items.
- **Done:** the Storyboard's scene parts moved into common components in `src/app/shared/scenes/` (section 26), Flick untouched. 155 of 155 tests. Committed `9579537c9`.
- **Done:** today's plan sent; the four unneeded stashes removed (section 27).
- **Done:** task 7, regenerate still pop-up, UI only, as a common component (section 28). 164 of 164 tests.
- **Done:** fixes after the browser check: the pop-up fits the screen, Try again and Use this still active; back end hook-up listed in Pending.
- **Done:** still preview pop-up (Figma 05) as the preview view of the same pop-up component (section 29). 75 of 75 Storyboard and scene tests.
- **Decided:** no still states (not in Figma, other developers' screens); only the Storyboard's Figma screens.
- **Done:** Add scene, Delete with confirm, drag and drop and arrow-key reorder, all saved with the existing concept save (section 30). 178 of 178 Brands and shared tests. What the Figma still has unbuilt: section 30.1.
- **Done:** fixes after the browser check: empty still box visible, drag like Figma 06 (tilt, smooth, no scrollbar, no flicker), one save path; the delete confirm stays the app's global pop-up (no shared component exists).
- **Done:** review summary page for the UI review (section 31). **Deferred:** removing the old Storyboard parts from Step 2.
- **Received:** Matt's new Figma changes (11 screens): regenerate still with undo, Play storyboard, Make your video and Edit your storyboard? confirmations. Plan for 23 Dec in section 32.

**23 Dec**
- **Done:** today's plan sent (Matt's new Figma changes, UI review, backend).
- **Done:** Play storyboard player (section 32, task 5) as a common component; after the user's review it draws itself inside the still pop-up instead of copying its frame.
- **Done:** all Figma, designer and screen-number references removed from code comments and tests (78 lines); rule saved.
- **Done:** Make your video from Use this concept (task 6); Edit your storyboard? content (task 7, not wired: entry point with Santhosh and Vernon).
- **Done:** everything committed (`4795ef691` to `d8431049f`), 205 of 205 tests, build check passes.
- **Done:** team handover doc (section 33); review summary page and this page brought up to date.
- **Done:** screenshots renamed in walk-through order and a new progress report, `Brands Storyboard - progress 23 Dec.pdf`, 17 screens (section 34).
- **Done:** moved to `feature/brands-storyboard-v2` on top of the latest `brands/brands-campaign`; analysis of the new shared changes (section 35).
- **Done:** front end brought up to date again (`sceneId` fix, section 37); backend plan written (section 38).
- **Done:** B1, stills follow their scene id, in ivy-api (section 39).
- **Done:** smoother scene drag with the shared `appDragTilt` directive (section 40).
- **Done:** drag motion as specified: lean first, top speed, level when resting, level before reversing (section 41).
- **Done:** backend B2–B5: still price, regenerate one scene with the note, keep the old still, Undo (section 42).
- **Done:** backend review: 7 bugs found and fixed (section 43).
- **Done:** front end B6 and B7: real estimates, regenerate with polling, Undo, new route, shared step bar (section 44).
- **Done:** UI guidelines pass and duplicate check (section 45); full end-to-end backend test, one bug fixed (section 46).
- **Done:** regenerate loader as the design ring; Suggest another and paid Update scenes to match; existing buttons only (sections 45, 47).
- **Done:** reuse check of all our code against the project, working rules page and project inventory (section 48).
- **Done:** Add scene back to the dashed slot; Generate still on a new scene; why the idea buttons say "not set up" locally (section 49).
- **Done:** components moved to `newcomponents`, renamed and merged into `image-viewer`; inputs as Music and Video; backend moved to a fresh branch on the force-pushed shared branch and wired to the credit wallet (section 50).
- **Next:** browser check of every new screen, UI review with Santhosh, then the backend (section 32.5).

**24 Dec**
- **Done:** both repos fetched. Front-end branch `feature/brands-storyboard-step2-swap` made from the shared branch; backend shared branch fast-forwarded.
- **Done:** final swap checked (section 52). Step 2 has no old Storyboard parts and links to this page; the campaign list reaches it through Step 2; none of our components are unused. No code change needed.
- **Open:** Pradeepraj, about the three unused methods in `BrandConceptsService`; UI review and corrections continue; screenshots and demo to Vernon.
- **Done:** user guide and developer guide added under Features (section 53).
- **Done:** full check of every Brands item on Pending against the code. 8 items closed or brought up to date; 7 team follow-ups from the task page added (Pending 1.2, items 7–13). The 3 failing backend media tests also fail before the Storyboard commits. The 23 Dec review summary page is marked out of date.
- **Done:** list of who to talk to, the flow between pages and what to ask each person (section 54).
- **Answer:** Vigneshwaran: pickers take some time, the rest not needed now. Pending 1.1 items 5 and 6 on hold.
- **Done:** gap list against the written task (section 55).
- **Done:** Music plays in the card instead of the bottom player (section 56); ivy-app on our own branch; 422 of 422. Uncommitted.
- **Done:** waveform research and the common `app-audio-waveform` component (section 57); 437 of 437. Uncommitted.
- **Done:** the waveform now uses the Clips track's drawing (`wavePaths`, `flatWavePaths`) and pink (section 57.4); 442 of 442. Uncommitted.
- **Done:** waveform back to the box style with the real levels (section 57.5); 437 of 437. Uncommitted.
- **Done:** leak check of all Storyboard code, peaks memory and download cancelling fixed, fill no longer flashes on pause and play (section 57.6); 439 of 439. Uncommitted.
- **Done:** Voiceover and Music switches work: music saved on the concept, voiceover on the page only, voiceover play off (section 58); 448 of 448. Uncommitted.
- **Done:** audio card and waveform polish (section 59): wave or boxes by input, green / pink colour input (the rest in the other colour dimmed), playhead by input, flat line with no music, the Clips track's wave and detail, full width, Listen chip play button, Brands checkbox for on/off, Change as the status pill (active, sends `changeRequested`); 454 of 454. Front end committed by the user (`1088a5878`), later polish uncommitted.
- **Done:** test data: a generated beat track and a `--song` option for a real song; test links use the current route.
- **Done:** only scene 1 showed a still: first generation draws scene 1 only (by design); a merge (`73dce09bf`) had dropped the Storyboard API. Restored on `fix/brands-storyboard-restore-merge`, PR #2078 merged (`2dc192a02`), checked on the local database; all merges since 15 Dec scanned, nothing else lost in Brands (section 60).

## 71. Voiceover / Music card: off and empty looks, Add (28 Dec, pending Santhosh review)

Before this, the work so far was committed in ivy-app as `62b1ae4a0` (play button, equal bar, treble wave, shimmer).

The card now has three looks (`AudioCardComponent.state`, worked out in `ngOnChanges`):

1. **Ready** (on, something chosen): as before: mark, name and details, **Change**, then play, wave and time.
2. **Empty** (on, nothing chosen): a dashed frame with "+" in place of the avatar / cover (same dashed border as "+ Add scene"), the empty text with a hint under it (new input `emptyHint`: "Add a voice to read your scenes." / "Add a track to play under your video."), the pill says **Add**, and the player row is gone (no flat line and 0:00 with nothing to play).
3. **Off** (box unticked): the mark and name dimmed, a note "Your video is made without voiceover / music" (no "Off" word), no Change and no player. Ticking the box brings back the ready or empty look.

Other: the avatar and cover are one `.audio-card__mark` class (`is-round` for voice, `--add` for empty); the pill's screen-reader name is "Change music", "Add voiceover", and so on. The disabled-Change style is removed (Change is hidden when off).

Checks: ngc clean; audio card, play button and Storyboard specs 175 of 175 (new tests for the empty and off looks). Uncommitted; waiting for Santhosh's review.

**71.1 No empty picture (28 Dec).** No grey box (music) or dark circle (voice) when there is no thumbnail. The card shows a picture only when the choice has `imageUrl` (new optional field on `AudioChoice`; round for a voice, square for music); otherwise the name starts at the card's edge. The voice initial and the dashed "+" frame are removed. Nothing sets `imageUrl` yet: the saved music selection has no cover, and voices have no picture (a picked catalogue track has `cover_url`, which could be passed later). Checks: ngc clean; audio card and Storyboard specs 172 of 172.

## 72. Merge into brands/brands-campaign (28 Dec)

1. The user committed and pushed the card changes (`6f6387cf1`). The shared branch had 14 new commits, so it was merged into `feature/brands-storyboard-step2-swap` first: merge `b98511f62` (local, the user pushes and raises the PR).
2. **Conflict:** `image-viewer.component.html`. Santhosh had swapped the slideshow's old inline play triangle for the app's play icon; our side replaced that button with `appPlayButton`, which draws the same icon, so ours was kept.
3. **Bug found by the merge:** Santhosh set `environment.ts` back to `baseUrl: '/api'` (the localhost issue noted earlier is fixed). `isAllowedAudioUrl` did `new URL('/api')`, which throws on a relative address, so every link was refused: no waveform on dev or stage. Fixed: links and the API address are read against the page address (`toUrl`), also in `waveKey`. New test with `/api`.
4. Checks: ngc clean; components and Storyboard specs 371, 11 failing, all other developers' "should create" tests (Clips loading, Clips tabs, common table, list, menus, radio clips, step progress bar, table with chart, tabs, unordered list, upload clips), none in our files. Not checked whether they also fail on the shared branch alone.

## 73. UI review items 3, 4 and 5 fixed (28 Dec)

From the section 63 list, asked for by the user:

1. **Item 3, length arrow:** the duration dropdown's `<img src="assets/images/arrow-dn.svg">` (fixed `#66EFD3`) is now the same arrow drawn inline with `stroke="currentColor"`, so it follows the length's colour (`$sparkle-500`), as the regenerate icon in section 62. Kept 8px, `flex-shrink: 0`.
2. **Item 4, hidden labels:** the scene title and the idea field had `labelClass="sr-only"`; now `bg-transparent`, as their neighbour fields, so an empty box still shows what goes in it.
3. **Item 5, typed characters:**
   - "✓ Saved" (scene row and idea card) now uses the Clips editor's "saved" cloud with a tick (`ce-head`), inline in the text colour, then "Saved".
   - "✦ Suggest another" / "✦ Suggesting…" now uses the small star of the app's `sparkle.svg`, inline in the link's colour.
   - Bootstrap here is 4 (no gap classes), so the icons use `mr-1` and `d-flex` / `d-inline-flex`; no new styles.
   - Comments and test names updated to the plain words.
4. Checks: ngc clean; duration dropdown, edit row, audio card, Storyboard and scenes specs 207 of 207 (new tests: arrow is an inline icon in the text colour, labels on screen, Saved and Suggest another have icons). Uncommitted.

**73.1 Item 5 undone (28 Dec).** The user wants "✓ Saved" and "✦ Suggest another" / "✦ Suggesting…" kept exactly as text. The icons are removed and the typed characters are back, along with the comments and tests. Items 3 (arrow) and 4 (labels) stay. Checks: ngc clean; specs 188 of 188.

## 74. Voiceover / Music card: click to tick, Add / Change always, tick decides (28 Dec)

1. **Radius:** the card already has 4px (the `scene-card` mixin), which is the UI guidelines' radius for cards (§1, §11). Unchanged.
2. **Click anywhere:** a click on the card ticks or unticks it, as the checkbox does. Clicks on Change / Add, play, the wave, the checkbox and its label do their own job (`onCardClick` skips `button, a, input, label, app-audio-waveform`). Not while the switch is saving (`.is-busy`, normal cursor). Pointer cursor on the card. The checkbox stays the keyboard way.
3. **Unticked still shows the button:** Change (or Add when nothing is chosen) is shown ticked or not, so audio can be added or changed while it is off. The player stays hidden while off.
4. **The tick alone decides what goes to the next step:** picking a voice or a track no longer ticks the card (`onVoicePicked` no longer calls `switchVoice(true)`; `onMusicPicked` no longer turns Music on). Unticking keeps the chosen audio (the selection is not removed; it shows dimmed). "Continue without music" in the picker still turns Music off (`setMusicOn` is now `setMusicOff`; its unused "Turn Music on" message is removed).
5. **Bigger button:** the pill's padding goes from the slim 2px 8px to 4px 16px (`slim` class removed).
6. Checks: ngc clean; audio card, duration dropdown, edit row and Storyboard specs 197 of 197 (new: card click ticks / unticks and not while saving; play and wave clicks don't tick; Change works while off without ticking; a pick leaves the tick as it was). Uncommitted.

**74.1 Player shown when unticked (28 Dec).** The user: when audio is already selected, show it. The Sparkle jingle is the concept's own music (the fallback when nothing was picked), so it counts as chosen and the card says Change. The player (play, wave, time) now shows whenever something is chosen, ticked or not, and plays while unticked so the brand can hear it before ticking. Unticking still stops whatever was playing at that moment. `canPlay` no longer needs `on`; `toggle` and `seekTo` no longer refuse while off. Checks: ngc clean; audio card and Storyboard specs 174 of 174.

## 75. Branch brought up to date (28 Dec)

All our work was merged into `brands/brands-campaign` through PRs #1692 to #1698. The shared branch then had 10 more commits (Hemanth's credit management UI with `src/app/components/credit-confirm/`, Shanmugam's voice / music picker UI). `feature/brands-storyboard-step2-swap` was moved up to it (`d31c14b80`, no merge commit needed, nothing of ours was missing). The local `environment.ts` localhost edit is kept and stays uncommitted.

Checks: ngc clean. Brands, components and scenes specs 622: 610 pass, 12 fail, all other developers' (Pradeepraj's Step 2 quote spec and 11 "should create" tests), none in our files.

Next: credits for Storyboard stills on Hemanth's Credit Management System (analyse first).

## 76. Credits for Storyboard stills: analysis (28 Dec, nothing built)

Against Hemanth's Credit Management guide (Slack, 28 Dec). Read from `origin/brands/brands-campaign` in both repos.

**What the API does today (Pradeepraj / Alwin / Shanmugam code, not ours):**
1. Stills already go through Hemanth's wallet, on the server. `mediaService` starts a paid still with `conceptCredits.charge({ action: 'storyboard_image', costAck, idempotencyKey })`, which checks the confirmed price (409 if changed), refuses on a low balance (402), and calls `wallet.reserveCredits` with operation `storyboard_image`. On success it `settleCredits`; on failure `refundFailedStills` / `releaseCredits`.
2. The same server-side charge is used for Generate concepts, Regenerate concept / all, and Update scenes (priced as `concept_regenerate`). Step 4 video takes a `reservation_id` from the page (`generationService`), the guide's pattern.
3. The still endpoint does **not** accept a `reservation_id`. If the page reserved as in the guide and the API reserved again, the brand would pay twice.

**What the page does today:** quotes through `concepts.quote(campaignId, 'storyboard_image' | 'update_scenes' | 'video_estimate')`, shows our own `app-confirm-summary-dialog` (4 uses: Regenerate still, Generate all stills, Update scenes, Make your video), sends `cost_ack` + `idempotency_key`, shows 402 / 409 messages in words.

**Hemanth's pieces:** `CreditService` (getQuote / getBalance / reserve / settle / release), `CreditConfirmModalComponent` (confirm only: heading, items, total, balance now / after, Confirm / Cancel, loading), `InsufficientCreditsModalComponent` (required / available / shortfall, Add credits). No Brands page uses them yet.

**Gaps:**
1. The guide's flow (page reserves, passes `reservation_id`, page settles) does not match the still API (server reserves and settles itself). Who changes: the API to take `reservation_id`, or the page keeps `cost_ack` and only swaps the pop-ups?
2. Our summary pop-up has more than a confirm: Regenerate still shows drawing, then the new still with "keep / expand"; Generate all stills shows progress. Hemanth's modal is confirm only. Swapping means the confirm step moves to his modal and the drawing / ready steps stay ours (or move to the page).
3. "Add credits" in the low-balance modal opens the Buy credits modal (`credit-buy-modal`); the page would need to host it.
4. Make your video: whose task, and the API's `video_per_second` vs our `video_estimate` quote.

**Suggested plan (after Hemanth confirms):** keep the server-side charge (no page reserve, so no double charge); for Regenerate still, Generate all stills and Update scenes, show `CreditConfirmModalComponent` for the confirm step with the quote and balance from `CreditService`, `InsufficientCreditsModalComponent` on a short balance or 402 (Add credits opens the buy modal), re-quote on 409; keep our pop-up only for the drawing / ready steps.

**76.1 Decision (28 Dec): no change.** Hemanth confirmed the existing Storyboard credit code is fine: the server keeps reserving and settling stills and Update scenes through the wallet (`cost_ack` + `idempotency_key`), the page keeps its own confirm pop-up, and no page-side reserve is added (it would charge twice). Nothing built.

## 77. Voiceover and Music cards the same height (28 Dec)

Side by side, a card with a player (Music) was taller than one without (Voiceover, nothing chosen). The page grid (`.sb-audio-grid`) already stretches both cells; the card's inner `<section>` did not fill its cell. Fixed in `audio-card.component.scss`: `:host { display: block; }` and `.audio-card { height: 100%; }`. Also removed a needless `?.` in the card template (build warning NG8107). Checks: dev build and ngc clean; audio card and Storyboard specs 174 of 174. Uncommitted.

## 78. Saved voice and music after a refresh (28 Dec)

From Shanmugam's note: the API now saves each concept's voiceover (the last "Use this voice" with the concept context, which the voice picker sends) and has `GET /brands/voices/campaigns/:campaignId/concepts/:conceptId/selection` (`selected`, `voice_id`, `voice_name`, `language`, `duration_seconds`, `audio_url` signed for 1 hour). Music already loaded through `MusicLibraryService.selection`.

1. Merged the shared branch first (fast-forward to `152e43cf6`: Shanmugam's picker UI correction, Pradeepraj's Create step). Shanmugam's commit added `BrandCampaignService` to our page's constructor (the pickers' "Matched to your brief" line) but not to our specs; both page specs now pass it.
2. **Voice on load:** `BrandStoryboardService.voiceSelection()` reads the GET (in our service: the shared `VoiceLibraryService` has no call for it and is Shanmugam's file). `load` reads it with the stills, jingle and music (a failure leaves the card empty). `StoryboardData.voice`, `VoiceSelection` type, view `voiceChoice` / `voiceId` (`toSavedVoiceChoice`, sharing `voiceCard` with `toVoiceChoice`). The page sets its Voiceover card and the picker's marked voice from the loaded view.
3. **Music no longer available:** when `available` is false the card says "Your music is no longer available." with the API's `note` (or "Choose other music for your video.") and Add (`toMusicEmpty`, view `musicEmpty`).
4. Links expire after 1 hour; each page load reads them fresh. A page left open over an hour would need a reload to play (not handled).
5. **Flag:** Shanmugam's commit switched `environment.ts` on the shared branch back to `http://localhost:4000` (breaks dev and stage; Santhosh had set `/api`).
6. Checks: ngc clean; Brands, components and shared specs 1008: 989 pass, 19 fail, all other developers' (known quote spec, "should create" tests, Clips `clipToDraft`). New tests: saved voice read and shown, none / failed read leaves the card empty, picker marks the saved voice, unavailable music text. Uncommitted. Local API needs a pull and its 2 new migrations to try it.

**78.1 Play no longer ticks the card (28 Dec).** Bug from section 74: pressing play / pause ticked or unticked the card. The play button swaps its icon (play / pause / loading) at once, so when the click reached the card the clicked icon was no longer in the page and `closest('button, ...')` from it found nothing; the card took it as a card click. Fixed: `fromControl(e)` reads `e.composedPath()` (fixed when the click happened) for the card's controls. New test clicks the icon and removes it during the click, as the swap does. Checks: ngc clean; audio card and Storyboard specs 180 of 180. Local test data for the reload check: a saved test voice "Meera" on concept `01mahbqrq0y1jmrh2tpaabbrvr` (scratchpad `seed-saved-voice.js`, `remove` to clean up) and 1000 local test credits.

## 79. Full gap list (29 Dec)

Everything still open for the Storyboard in one place: gaps already discussed (from this page and [Pending](../pending.md) 1.2) and gaps found by reading the code on `brands/brands-campaign` (29 Dec) that nobody has raised yet. ⬜ open · ⏸ later · 🔗 someone else.

**A. Discussed, still open**

| # | Gap | Where it was found | Who |
|---|---|---|---|
| A1 | Voiceover on / off is not saved: `voiceOn = true` lives on the page only, so after a reload it is on again even if the brand turned it off. Music's switch is saved | Pending 1.2 item 14; code 29 Dec | ✅ 29 Dec (section 80) |
| A2 | Voice and music audio links are signed for 1 hour; a page left open longer can't play them until it is reloaded | Section 78, item 4 | ✅ 29 Dec (section 80) |
| A3 | No approved storyboard version or snapshot, so edits made while a video job runs could change what it makes | Written task 18.5 | ⬜ With video generation |
| A4 | Campaigns load for their owner only, not for others in the organisation or brand | Pending 1.2 item 5 | ⬜ 🔗 Alwin |
| A5 | "Edited" badge per scene not built (no changed flag in the data) | Sections 2.9, 23 | ⬜ 🔗 Vernon to confirm |
| A6 | "Edit your storyboard?" pop-up built but not wired: its entry point is on the page after the video | Section 32.3, item 7 | ⏸ Later |
| A7 | Scene length allows 1–90 s; the video models' real limits are not confirmed | Written task 11.4 | ⬜ With video generation |
| A8 | Credit numbers in two formats: Storyboard 100,000, Step 2 1,00,000 | Pending 1.2 item 10 | ⬜ The user's decision |
| A9 | Field labels: transparent (now) or the Music page's grey label band | Pending 1.2 item 11 | ⬜ The user's decision |
| A10 | Storyboard API restore (PR #2078) still to be confirmed | Pending 1.2 item 15 | ⬜ 🔗 Hemanth |
| A11 | The header reads the credit balance every 15 s on every Brands page (`iconheader.component.ts`, `interval(15000)`), reported as repeated calls on the Storyboard. The Storyboard itself refreshes the balance only after a paid action | Report 29 Dec | ⬜ 🔗 Hemanth (his file) |
| A12 | A real ElevenLabs voice not tested yet (no key locally; the local voice is a seeded test row) | Section 78.1 | ⬜ Me, on dev |
| A13 | `BrandConceptsService`: methods used through bracket access, missing quote actions, unused calls; 3 failing backend media tests | Pending 1.2 items 7, 8 | ⬜ 🔗 Pradeepraj |
| A14 | Register the Update scenes model in `db.js` | Pending 1.2 item 9 | ⬜ 🔗 Vigneshwaran (section 82) |
| A15 | Two confirmations of the same paid action at the same time: re-check now that `idempotency_key` is in place | Pending 1.2 item 13 | ✅ 29 Dec (section 81.1) |
| A16 | Two copies of the audio waveform component; large FLAC files are slow for the wave and the preview | Shanmugam, 28 Dec | ⬜ 🔗 Shanmugam |
| A17 | Flick screens switch to the common scene components | Pending 1.2 item 1 | ⏸ Future |

**B. Found by analysis, not raised yet**

| # | Gap | Why it matters | Suggested fix | Who |
|---|---|---|---|---|
| B1 | **The voiceover goes out of date with no warning.** Editing a voiceover line, moving, adding or deleting a scene, or Update scenes to match leaves the saved voice reading the old text in the old order | The video would speak lines that no longer match the scenes | The saved selection already returns `text`: compare it with `voiceoverScript(scenes)` and show "Your scenes changed since this voiceover was made. Generate it again." Front end only, our code | ✅ 29 Dec (section 80) |
| B2 | **The voiceover can be longer than the video.** The selection gives `duration_seconds`; the page knows the scenes' total | The video would cut the voice off | Warn on the Voiceover card when the voice is longer than the scenes | ✅ 29 Dec (section 80) |
| B3 | **Nothing hands the storyboard to video generation yet.** Make video only goes to the next step (`bar.goNext()`) | Video generation needs scene order and lengths, each still and visual, on-screen text, voice audio and on / off, music and on / off, format | Agree the hand-off with the video generation backend | ⬜ Me + Pradeepraj |
| B4 | **No format on the Storyboard.** Flick asks for 16:9, 9:16 or 1:1; Brands Step 4 accepts 9:16, 1:1, 4:5, 16:9 | The video needs a format | Take it from the campaign (Step 1 placements?) or ask on the page | ⬜ To confirm |
| B5 | **Making a video with missing stills.** To check: does Make video warn or block when some scenes have no still | Video models need a still per scene | Check `toMakeVideoView`; warn or block if not | ✅ 29 Dec (section 80) |

**Next:** check A1, A2, B1, B2 and B5 in a browser (section 80), then A15. B3 and B4 go to Pradeepraj with the video generation backend.

## 80. Voiceover switch, voiceover warnings, audio links, Make video stills (29 Dec)

Closes A1, A2, B1, B2 and B5 from section 79. All checked by tests. Not checked in a browser yet. Nothing pushed.

**80.1 Voiceover on / off saved (A1, Pending 1.2 item 14)**
1. API, branch `feature/brands-voiceover-switch`, commit `464a18127` (Pradeepraj's concept files; the user chose this). `conceptRules.js`: `validateEditable` takes an optional `voiceover: { included: boolean }` (422 `voiceover.included`: "Voiceover must be on or off."); new exported `voiceoverIncluded(c)` (on unless `included === false`); `sameEditable` includes it. `conceptService.js`: `contentFields` returns `voiceover: { included }`; `editedContent` keeps the stored voiceover when a save leaves it out (Step 2, Update scenes). The AI concept schema is not changed.
2. Page, branch `feature/brands-storyboard-step2-swap`, commit `53b04c2b5`. `BrandStoryboardService.load` reads `GET /brands/campaigns/:id/concepts` itself and maps with the concept client's own `fromApi` (bracket access; `BrandConceptsService` not edited), so the voiceover comes with it. New `saveVoiceover(view, included)` sends the concept client's `toApi` body plus the voiceover. `StoryboardData.voiceOn` / `StoryboardView.voiceOn`.
3. The switch saves like Music's, through one shared `saveSwitch`: shown at once, busy while saving (`voiceSaving`), turned back with "We could not save the voiceover change. Please try again." on a failure. `toMakeVideoView` reads `view.voiceOn`.
4. Tests: `brand-concepts-api.test.js` +2 (36 of 36). The Brands API suite has 5 failures with and without the change (Pradeepraj's media and quote tests).

**80.2 Voiceover warnings (B1, B2)**, branch `feature/brands-voiceover-warnings`, commit `0e4bdd4fc`
1. Out of date: "Your scenes changed since this voiceover was made. Generate it again to match." when the saved voice's text no longer matches `voiceoverScript(scenes)` (spaces and case ignored).
2. Too long: "Your voiceover is longer than your video (Xs of Ys). Shorten the voiceover lines or lengthen the scenes." when longer by more than 0.5 s.
3. `toVoiceWarning` in `view.ts`, worked out in `toStoryboardView`; `pickedVoiceSelection` for a new pick. The audio card has a new optional `warning` input, shown with the form fields' own error line (global `.floating-blk.err .field-error`), as the user asked after seeing it in the browser. The message under the Voiceover and Music cards (save failed, can't play) uses the same error line now (`.sb-audio-error`). The API saves the voice text trimmed, the same as the page sends it.

**80.3 Expired audio links (A2)**, branch `feature/brands-audio-link-refresh`, commit `025579473`
1. When play fails after the 1-hour link has expired, the card asks for a new link once per play press (`linkExpired`, spinner through the `refreshing` input).
2. The page reads only that selection again (`voiceSelection`, or the new `musicLinks(view)`, which also reads the jingle when the card plays the jingle), swaps the link, and the card plays again.
3. A second failure shows "We could not play the voiceover. Please try again." or the same for the music (`playFailed`). No polling; subscriptions are cleaned up on destroy.
4. `waveKey` drops the link's query, so a fresh link does not download the wave again. It relies on the shared player clearing `audioUrl` on an error.

**80.4 Make video with missing stills (B5, the user chose to block)**, branch `feature/brands-make-video-stills`, commit `f5b76a5c7`
1. `toMakeVideoView` turns off Make video with "Some stills are still drawing. Make your video once they are ready." or "N scene(s) has / have no still yet. Generate the missing stills first."
2. `makeVideo()` checks again; `applyStoryboard` refreshes an open dialog. "Use this concept" stays clickable; the dialog shows the reason.

**80.5 Combined**
1. All three branches merged with `--no-ff` into `feature/brands-storyboard-step2-swap` (merge commits `967d82c77`, `61c1abab8`, `a0d8ec401`). Conflicts in the page's html / ts / spec and the view spec, resolved keeping every feature.
2. Checks on the combined branch: ngc clean; brand-storyboard, audio-card and audio-waveform specs 239 of 239.
3. Also today: the repeated credit balance calls come from the header's 15 s poll (`iconheader.component.ts`, Hemanth's). A11, not changed.

**80.6 To test by hand**
1. Turn the voiceover off, reload: it stays off. Turn it on, reload: on.
2. Stop the API, flip the switch: it turns back with the error.
3. Pick a voice, edit a voiceover line: the out-of-date warning shows. Undo the edit: it goes.
4. Pick a long voice for short scenes: the too-long warning shows with both lengths.
5. Expired link: leave the page open over an hour, press play on voice and music: a spinner, then it plays. Quicker, with a link that fails on purpose (Chrome DevTools):
   1. F12, then Ctrl+Shift+P, "Show Network request blocking"; tick **Enable network request blocking**, add `storage.googleapis.com` (all voice and music audio; the API on localhost is not blocked).
   2. Reload the page (so no audio is already loaded). In the Network tab, filter `selection`.
   3. Play on the Voiceover card: a short spinner, **one** `voices/.../selection` read (200), then "We could not play the voiceover. Please try again." More than one read per press is a bug. Same on the Music card ("…the music…").
   4. Untick the block, press play: it plays and the message goes. Leave blocking off afterwards.
6. Leave a scene without a still: Make video is off with the reason; generate it: Make video turns on.
7. With the API branch running, turn the voiceover off, then save the concept on Step 2 or run Update scenes: it stays off.

## 81. Checks: double charge, video format, db.js (29 Dec)

Read and tested only; no code changed. The card error line under the audio cards now uses the form field error line too (section 80.2).

**81.1 Two confirmations of one paid action at once (A15)**

| Case | Result |
|---|---|
| Same key twice at once (still, Update scenes) | Safe: one charge. Row first (unique index on concept + key), then charge |
| Same key replayed after success | Safe: 200, no charge |
| Refused charge | Safe: row removed, nothing refunded |
| Two **different** keys for the same concept at once, still | **Was not safe (fixed, below):** both pass the busy check (a count, then an insert later), both charged and both drawn. Scratch test: 2 × 202, 30 credits for 2 stills |
| Two different keys at once, Update scenes | Both charged and both call the model; the version save lets one win, the other gets 409 and a refund. Net charge right, one wasted model call |

Unlikely from one page (the pop-up has a starting guard; Generate all sends one scene at a time), possible with two tabs or two users. Suggested fix (our code: `startPaidStill` in `mediaService.js`, `updateScenesService.js`): after inserting the row and before charging, if an older row for the concept is still drawing / running, remove this row and answer 409. **Fixed 29 Dec (uncommitted in ivy-api for review):** after the row is inserted and before the charge, an older drawing / running claim for the concept wins and this one is removed with a 409 (`mediaService.js` `startPaidStill`, `updateScenesService.js`). New tests send two confirmations at once and expect one 202/200, one 409, one charge; both fail without the fix. Also: a same-key retry that lands just as the first try was refused and taken back used to get a raw 500; it now gets a 409 "IVY could not start this right now. Please try again." (both paths, tests fail without the fix). Brands API tests: 637 pass, the same 5 known failures. Also found (Hemanth's wallet, low): `withLock` releases its lock before the transaction commits.

**81.2 Video format (B4)**

1. No campaign format today: Step 1 stores platforms only. Stills are always 9:16 (the page sends no ratio; `mediaConfig` default). Step 4 has a ratio per booked deliverable (Step 3); IVY-generated campaigns have no bookings, so nothing sets one.
2. Lists differ: stills and Flick allow 9:16, 1:1, 16:9; Step 4 also 4:5.
3. For Pradeepraj with video generation: where the format comes from (a campaign field, or from platforms: YouTube 16:9, others 9:16, as Step 4's `formatDefaults`), stills drawn in it, Make video sends it (a list for several platforms), one agreed list.

**81.3 db.js (A14)**: registering `brand_storyboard_scene_updates` is two lines after `db.brand_concept_media` in `src/config/db.js`; safe (no associations, sync off, table from its migration). Then the lazy `table()` in `updateScenesService.js` goes. Message drafted for Vigneshwaran (owner; Alwin added the Brands block).

**81.4 Secret-like test values (30 Dec).** Hemanth's scan flagged `__tests__/unit/brand-concept-media-api.test.js`. The values were fake (no real key): `OPENAI_API_KEY = 'sk-test'`, `ACCESS_TOKEN_SECRET = 'test-secret'`, and `'sk-secret'` in the test that checks a key in an error message is never shown. Renamed to `test-openai-key`, `test-token-signing-value`, `hidden-key-value`; the tests behave the same (89 pass, the same 4 known failures). Uncommitted in ivy-api with the rest.

## 82. To ask in person (29 Dec)

Points for each owner, to raise face to face (no Slack messages).

| Who | Point | Gap |
|---|---|---|
| Pradeepraj | I added an optional `voiceover: { included }` to the concept next to `music` (`conceptRules.js`, `conceptService.js`). On unless turned off; a save that leaves it out keeps it, so Step 2 and Update scenes are not affected; AI schema unchanged | A1 |
| Pradeepraj | Video format: campaigns have none (Step 1 stores platforms; stills always 9:16; Step 4 ratio per booked deliverable). Where should it come from (a campaign field, or platforms: YouTube 16:9, others 9:16)? Stills drawn in it? Make video sends it (a list for several platforms)? One list: stills and Flick 9:16 / 1:1 / 16:9, Step 4 also 4:5 | B4 |
| Pradeepraj | `BrandConceptsService`: `toApi`, `conceptFromApi`, `imageSrc` used by the Storyboard through bracket access; `storyboard_image`, `update_scenes` missing from `ConceptQuoteAction`; `generateStoryboard`, `generateJingle`, `removeJingle` unused. 5 Brands API tests fail on the shared branch (concept media, jingle, update_scenes quote) | A13 |
| Hemanth | The header reads the balance every 15 s on every Brands page (`iconheader.component.ts`, `interval(15000)`): slower, skip while the tab is hidden, or remove (pages already refresh after each paid action) | A11 |
| Hemanth | `creditWalletService.js` `withLock` releases the lock before the transaction commits: two different actions at once could overspend the balance (the same key can't charge twice) | 81.1 |
| Hemanth | Confirm the Storyboard API restore in PR #2078 | A10 |
| Vigneshwaran | May I add 2 lines to `src/config/db.js` after `db.brand_concept_media` to register `brand_storyboard_scene_updates` (then remove the lazy setup in `updateScenesService.js`)? No associations, sync off, table from its migration | A14 |
| Alwin | Campaigns load for the owner only: is organisation / brand access planned, and does the Storyboard need anything for it? | A4 |
| Pradeepraj, Hemanth | (30 Dec, found testing locally) Generate concepts says "We could not find your organisation's credits" while the header shows 1000 credits. The header picks the organisation from the org switcher (`selected_org`, `creditController.resolveOrgUlid`); concept credits (`conceptCredits.organisationUlid`) only read the campaign's `organisation_id` (empty when the brief's brand is typed, Santhosh's point 2) and the user's labels (none for an admin-scope user). Use the same lookup, or save the organisation on the campaign | 86 |
| Shanmugam | Two copies of the audio waveform component (pickers and Storyboard cards): keep one? Large FLAC files are slow for the wave and preview: a smaller preview file (mp3) from the API? | A16 |
| Vernon | "Edited" badge per scene: needed? | A5 |
| Pradeepraj / Alwin | Stills GET signs a new link on every read (`frameUrl` uses `generateSignedDownloadUrl`), so polling re-downloads every still; `getCachedSignedDownloadUrl` already exists. Also `sweepStuckMedia` runs inside every GET: move it to a scheduled job? | 83, item 4 |
| Hemanth | `conceptCredits.settle` only logs a failure (no retry), and Update scenes can mark a row done after `sweepStale` refunded it: guard on `status: 'running'` and a reconciler for reserved-but-not-settled? | 83, item 9 |
| Pradeepraj | `POST /refine` (Suggest another) has no rate limit; also Update scenes and still POST | 83, item 9 |

## 83. Design review gaps (30 Dec)

A read-only review of the Storyboard front end and our API parts, by an agent that did not see my notes. Item 1 checked by hand: idea, scene, list and both switch saves share one `saveSub`, and the text saves don't check `isSaving()`. Not fixed yet (the user chose docs only).

| # | Level | Gap | What goes wrong | Suggested fix | Whose |
|---|---|---|---|---|---|
| 1 | High | One shared `saveSub`; text saves don't check `isSaving()` (`component.ts` `runSave`, `saveIdeaDraft`, `saveSceneDraft`, `saveSwitch`) | A field save during a switch save cancels it: the switch stays saving, reorder / add / delete stop, the text save gets 409 | One save at a time (queue), each on the newest version | Mine |
| 2 | High | A save answer rebuilds the whole view from data taken when the save started (`service.ts` `saveScenesOrIdea`) | A voice or music pick, or a finished still, during a save goes back | The answer replaces only the concept; stills, voice, music kept as they are now | Mine |
| 3 | High | Make video has no server contract (`makeVideo()` only `bar.goNext()`) | Double start, nothing to resume after a refresh, stills from older scene text or not 9:16 pass, scenes under 4 s, voice on with none chosen | `POST .../video`: base_version, cost_ack, idempotency_key, scenes (scene_id, still media id, length, voiceover, text), voice generation id or off, music or off, 9:16; server checks and locks the snapshot, returns a job id the page reads on load | Mine + Pradeep (overlaps A3, A7, B3) |
| 4 | High | Polling every 3 s re-downloads every still (new signed link each read) | Many MB per poll, flicker, database load per open tab | Mine: back off 3 → 5 → 10 s, pause when the tab is hidden. Other dev: cached signer, sweep out of GET | Mine + others |
| 5 | Medium | Update scenes runs the AI (up to 90 s) inside the request | A timeout shows failure though it saved; the next edit gets 409 | Retry with the same key before showing a failure, or 202 + status | Mine |
| 6 | Medium | Undo takes no still id (`mediaService.js` `undoStill`) | A retry or a second tab undoes two stills | Send the still id; 409 if it is no longer the newest | Mine |
| 7 | Medium | "Stills from an earlier version" compares versions (`view.ts`) | Shows after any save, even a switch; can't say which scene | Per-scene stale flag (hash of title and visual on the still) | Mine |
| 8 | Medium | A 409 only says reload | The typed text is lost on reload | Re-read and re-apply the draft fields | Mine |
| 9 | Medium | No rate limit on refine / Update scenes / still POST; settle failures only logged | Unlimited free AI calls; open reservations | Rate limit; settle guard | Others (section 82) |
| 10 | Medium | No ids in paid-action logs; poll errors hidden | A paid action can't be traced | One log line per step with ids; key as `X-Request-Id`; show "connection lost" after N poll failures | Mine |
| 11 | Low | Undo 404 mapped to "no earlier still" | Wrong message when the scene was deleted in another tab | 404: re-read the concept | Mine |
| 12 | Low | `stillsMissing` is a template getter | Runs every change detection | Work it out in `toStoryboardView` | Mine |
| 13 | Low | Bracket access to `BrandConceptsService` private mappers; all concepts loaded to show one | Breaks quietly on a rename | Owner makes them public (A13) | Mine + Pradeepraj |
| 14 | Low | Waveform downloads the whole file, no size cap, then the player downloads it again | Large WAV: hundreds of MB in memory | Skip the wave above ~15 MB, or peaks from the server | Mine |
| 15 | Low | The regenerate note goes into the image prompt as typed | No cleaning or content check before a paid image | Strip quotes and newlines; moderation check before charging | Mine |
| 16 | Low | Delete pop-up: no focus move or Esc, a link used as a button; an ignored move while saving says nothing | Keyboard and screen-reader users | Shared dialog focus handling, a button, a "Saving, try again" note | Mine |
| 17 | Low | Clicking anywhere on an audio card flips its switch and saves a new version | A stray click turns music or voiceover off | The user's call (asked for the whole card earlier) | Mine |

**Already handled well:** one charge per paid action (claim first, older claim wins, scoped keys, body hash), access checks on every route, input limits on both sides, stills following their scene, cleanup on destroy, poll capped at 5 minutes, expired-link refresh, keyboard reorder, tests on both sides.

## 84. Audio card toggles, Choose, Make video audio check (30 Dec)

Asked today: the Voiceover and Music cards use toggles instead of checkboxes, the Add button says Choose, and Make video stops you when an audio card is on with nothing chosen.

| What | Before | Now |
| --- | --- | --- |
| On/off control on each card | Brands checkbox (`.cbx-wrap`) | The existing Clips editor switch: the `ce-switch` mixin from `users/clips/video/editor/page/_clips-editor.scss` (a mixins-only file the Clips pages already include), with its `.s2-ce-switch` / `.s2-ce-switch-ui` markup. Included as is in the card's styles; the card only drops the row gap and bottom margin as it has no text beside it. No Clips, table or global files changed. The input is still a checkbox with `role="switch"`, so the keyboard and screen readers work as before. |
| Button when nothing is chosen | Add / "Add voiceover" | Choose / "Choose voiceover" (Change is unchanged once something is chosen) |
| Empty card hints | "Add a voice…", "Add a track…" | "Choose a voice to read your scenes.", "Choose a track to play under your video." |
| Make your video, voiceover on, no voice | Row said "Not chosen yet"; button on | Row still says "Not chosen yet"; button off with "Please choose a voice, or switch the voiceover off." |
| Make your video, music on, no track | Same | Button off with "Please choose music, or switch the music off." |
| Both on, both empty | Same | "Please choose a voice and music, or switch them off." |

- The audio message comes before the stills message when both apply, in the same error line.
- Files: `audio-card.component.html/.scss/.ts/.spec.ts`, `brand-storyboard.view.ts` (`audioMissingError` in `toMakeVideoView`), `brand-storyboard.component.html` and the view, page and component specs.
- Checks: compile clean; Storyboard + audio card tests 215/215.
- First tried the table toggle moved to a global file; switched to the Clips editor switch on request, and the table/global move was undone.
- Not committed yet: for review in VS Code first.

**To test in the browser:** open a Storyboard; both cards show a toggle. With the voiceover toggle on and no voice chosen, click Make video: the button is off and the voice message shows. Switch the voiceover off (or choose a voice): the message goes and the button turns on. Do the same for music.

## 85. Scene length at least 4 seconds (30 Dec)

Asked today: scenes start at 4 seconds, because each scene becomes its own video clip (Create video requirements). The user chose **strict everywhere**: the API refuses any scene under 4 seconds, old concepts included.

| Where | Before | Now |
| --- | --- | --- |
| App limit `SCENE_LIMITS.minSeconds` (`shared/scenes/scene.model.ts`) | 1 | 4: the length dropdown lists 4–90 s |
| API `conceptRules.js` `min_scene_seconds` | 1 | 4: a save with a shorter scene is 422 "Each scene is 4 to 90 seconds long." on that scene's length |
| AI concepts | Could return 1–3 s scenes | Checked by the same rule, so a short scene goes back to the AI in the retry note; the schema's scene `duration_seconds` now says "from 4 to 90" so it gets it right the first time |
| Make your video | No length check | Off with "Scene N is under 4 seconds. Make it 4 seconds or longer." (or "Scenes 1, 3 are …"), before the stills message |

- Effect of strict on old concepts: a concept saved earlier with a scene under 4 s can't be saved (edits, reorder, voice or music switch) until every short scene's length is changed to 4 s or more. The row shows the API's length error.
- Not changed: Step 4 brief rules (`briefRules.js`, 1–90 s, someone else's flow); the 90 s maximum.
- Checks: app compile clean, Storyboard + audio card + edit row + length dropdown + scenes tests 250/250 (the two dropdown tests now expect 4–90 s); API Brands 638 pass with the same 5 known failures; the new API test fails without the rule change and passes with it.
- Not committed yet: for review in VS Code first.

**To test in the browser:** open a Storyboard and open a scene's length dropdown: it starts at 4s. For an old concept with a 1–3 s scene, Make video shows the "under 4 seconds" message, and saving any change shows the length error until that scene is 4 s or longer.

**Asked Alwin (Slack, 30 Dec):** why 90 s per scene; the AI usually gives about 6 scenes and a new scene starts at 5 s, but 6 × 90 s is 9 minutes and 12 × 90 s is 18 minutes; the AI check caps the total at 180 s but a brand's own edits have no total cap. What should the maximum length of the whole video be (3, 10 or 20 minutes)? And can the per-scene maximum come down if the video model's clip limit is shorter?

## 86. Santhosh's review, 30 Dec: Storyboard points (3, 4, 5)

Santhosh reviewed Dev and sent 17 points plus small text changes. On the Storyboard page:

| # | Point | What was done |
| --- | --- | --- |
| 3 | Storyboard shows as step 2 (Creative concepts); the prototype has step 3 (Create) and the button "Continue" | On an **IVY-made** campaign (Brief, Concepts, Create, Share) the bar marks **Create** and the badge says Step 3 of 4. On a journey with Influencers after Concepts (hybrid, and older campaigns with no method) it stays on Concepts: marking Create there showed Influencers as done before the brand had reached it (seen in the browser on an older campaign). The page still uses Santhosh's bar for the Concepts step (routes, Make video → next step as before) and works out only the marked step and badge itself with the workflow's `stepsFor`. The footer button says **Continue**. Santhosh's step bar service and workflow file are not changed. |
| 4 | Make video with voiceover or music on but nothing chosen | Done earlier today (section 84): toggles, Choose, Make video off with "Please choose a voice, or switch the voiceover off." |
| 5 | "Matched to your brief: Hindi" but the list shows unrelated voices | The voice picker now opens with the brief's first language (`language: brief.languages[0].code`, the same ISO codes as the voice filter, e.g. `hi`). The list shows voices that speak it plus multilingual voices, and the voiceover is made in that language. Vigneshwaran's picker is not changed; the brand can clear the filter. |

- Not ours: brief (1, 2), Regenerate ideas cost (6, Creative concepts page), Create video screens (7, Pradeep), Creators (8–13), Credits (14–17), voice filter labels (Vigneshwaran's picker), Assets text, credits button comma.
- Checks: compile clean; Storyboard + audio card + edit row + length dropdown + scenes tests 252/252 (new: Create marked only on an IVY-made campaign, picker opens on the brief's language).
- Not committed yet: for review in VS Code first.
- Make your video's stills message now names the scenes: "Scene 1 has no still yet. Generate it first." / "Scenes 1, 3 have no still yet. Generate them first." (was "1 scene has no still yet. Generate the missing stills first.").

**To test in the browser:** (1) A campaign made with "Let IVY Amplify create for me": the bar marks Create, the badge says Step 3 of 4, the button says Continue, and Make video goes to the Create video page. (2) An older campaign or an IVY + influencers one: the bar marks Creative concepts, as before, and Make video goes to Influencers. (3) A brief with Hindi as its first language: Choose (or Change) on the Voiceover card opens the picker with the Language filter on Hindi.

## 87. Done needed two clicks after typing (30 Dec)

Found when testing on dev: on a scene (or the idea card), type in a field, then click Done. The first click only saved; Done needed a second click.

1. Cause: pressing Done takes focus from the field. Leaving a field saves, so "Saving…" appears next to Done and moves it before the click finishes, so the click is lost.
2. Fix: the Done button keeps the focus in the field on mousedown. One click on Done now saves the change and closes. Leaving a field another way still saves as before.
3. Files: `media-edit-row.component.html` and `storyboard-idea.component.html`, plus a test in each spec ("one click on Done after typing").
4. Branch `feature/brands-storyboard-done-click` from `brands/brands-campaign`. Tests: 215/215.

## 88. Make video works on one click only (31 Dec)

Before: clicking Make video twice (before the next page opened) went to the next page twice.

1. Make video now turns busy on the first click: the button is off and the pop-up can't be closed until the next page opens. If the page does not open, the button works again.
2. Continue while Make your video is already open does nothing, so the price is not read twice.
3. The page opens the step bar's next page itself (`router.navigate`), so it can tell when it opened. Santhosh's step bar service is not changed.
4. Files: `brand-storyboard.component.ts` and its two specs (new test "Make video works once"). Same branch as section 87: `feature/brands-storyboard-done-click`. Tests: 223/223, compile clean.

## 89. Removed our work that teammates also did (31 Dec)

Santhosh (designer, also commits code) and Shanmugam (pickers) did two of the same review points. Their version is kept; ours is removed.

1. Point 4, voiceover or music on with nothing chosen: Santhosh's red banner at the top stops Make your video opening, so my check inside the pop-up could never show. Removed from `toMakeVideoView`. `audioMissingError` stays (his banner uses it).
2. Point 5, voices that suit the brief: Shanmugam's picker sends `campaignId` and the API lists brief voices first, with "No Hindi voice yet. Showing Indian voices first." when none speak it. Our preset Language filter (`language: brief language`, written by both me and Santhosh) hid every other voice and his fallback, so it is back to `null`.
3. Checked and not duplicates: Santhosh's breadcrumbs, pop-up glow and spacing changes; his API voice filter labels.
4. Found, not ours: `BrandConceptsService` spec "quote maps the price, balance and balance after" fails since Santhosh's 30 Dec commit for point 6 (new `stillCredits` / `creditsUpTo` fields). Likely linked to "Regenerate ideas shows no credit amount". For Santhosh.
5. Tests: app Brands + shared parts 536/537 (the one above); API Brands 694 pass, the 5 known failures. Compile clean. Branch `feature/brands-storyboard-done-click`.

## 90. Not enough credits in Make your video (31 Dec)

From Matt's Create video requirements (29 Dec). Nobody had built it; checked Santhosh's and Hemanth's work first.

1. When the video estimate is more than the balance, Make your video shows: title "Not enough credits", "Making your video uses N credits. You have N left, so you need N more.", the usual rows plus "You need · N more credits", and **Buy credits** in Make video's place.
2. Buy credits opens Santhosh's standard Buy credits pop-up (`app-credit-buy-modal`, the header's). His file is not changed.
3. Closing it refreshes the header balance and opens Make your video again with the price read again: Make video once there are enough credits, else Not enough credits still (a purchase request may wait for approval).
4. A missing still or a scene under 4 seconds comes first (its message, Make video off, no Buy credits). No estimate: no number and no credit check, as before.
5. Hemanth's `app-insufficient-credits-modal` (used by the pickers) is not used here: the design puts this state inside Make your video.
6. Files: `brand-storyboard.view.ts` (`toMakeVideoView`, new `videoCreditsNeeded`), `brand-storyboard.component.ts` / `.html`, view and component specs (4 new tests). Branch `feature/brands-storyboard-done-click`. Tests: Brands + shared parts 540/541 (the one is Santhosh's, section 89). Compile clean.

## 91. Make your video rows: None, and the voice's style and language (31 Dec)

From Matt's Create video requirements (29 Dec), item 3. Not done by anyone else (checked Santhosh's branches).

1. Voiceover and Music rows show **None** when switched off (before: "Off" / "Not chosen yet"; on with nothing chosen is stopped earlier by the page banner).
2. The Voiceover row shows name, style and language: "Aanya · Warm, Friendly · Hindi" (the voice's name "Aanya – Warm, Friendly" is split at the dash; the language code is named).
3. The voice card's line now names the language too ("Hindi · AI voice", before "hi · AI voice").
4. New shared helper `src/app/shared/utils/language-name.util.ts` (`languageName`: code to English name, unknown kept, empty ''). Two other modules have private copies (AI songs, Music details); they are not changed.
5. `AudioChoice` has an optional `language` (the voice's language by name).
6. Files: `brand-storyboard.view.ts`, `scene.model.ts`, the new util and its spec, view / service / component specs. Tests: Brands + shared parts 543/544 (the one is Santhosh's, section 89). Compile clean. Branch `feature/brands-storyboard-done-click`.

## 92. Share: "Maya is booked" pop-up after Accept and book (31 Dec)

Santhosh's review point 11 (30 Dec), assigned to us. Wording from the brief (brief-points-9-11-13.md); there is no design frame. Nobody else had started it (checked all branches).

1. After Accept and book goes through, the chat opens the shared summary pop-up (`app-confirm-summary-dialog`, tick icon), the same one the Storyboard uses. No new UI.
2. Content: "Maya is booked", Fee ₹48,000, Goes live 14 Jan (row left out when the offer has no date), What happens next "Maya makes the post. You can follow it in Campaign creators."
3. Book another creator (main button) closes the panel and goes to Choose creators. Go to campaign creators, Esc or a click outside closes the panel and goes to Campaign creators. The line in the chat stays.
4. If the booking fails, no pop-up: the chat keeps its error.
5. Pages: Choose creators, Campaign creators and the creator profile already route both ways correctly, so no page changes. Live results cannot book (no open offer).
6. Files: `brand-creator-chat.component.ts` (`toBookedView`, `bookedDialog`, `bookAnother`, `closeBooked`), its html, and a new spec (6 tests). Tests: Brands + shared parts 549/550 (the one is Santhosh's, section 89). Compile clean. Not yet on a branch of its own: uncommitted alongside the Storyboard files.
7. Overlap found: Pradeepraj's `update/brands-campaign-step3` (461107650, 31 Dec, not merged) also builds Not enough credits in the Make your video pop-up (our section 90), in the same Storyboard files. His Buy credits only closes the pop-up; ours opens the existing Buy credits pop-up. Whichever merges second will conflict. To ask in person: which one to keep.

## 93. Campaign list: Step shows Share once a creator is booked (31 Dec)

Santhosh's review point 13 (30 Dec), assigned to us. Brief: brief-points-9-11-13.md. API only; the app already shows "Share" and opens `/brands/share/:id` when the API sends `resume_step: share`.

1. `ivy-api/src/service/brands/brandCampaignService.js`: new `createDone(method, videosApproved, creatorBooked)`, one rule for the list (`finishedSteps`) and the single campaign (`campaignProgress`). An `ivy_generated` campaign with a confirmed creator counts Create as done, so it resumes at Share. That method has no Creators step, so a confirmed creator can only come from Share. Other methods unchanged. `campaignWorkflow.js` not touched.
2. Side effect: on such a campaign the step bar shows Create as ticked.
3. No migration. Saving bookings is Alwin's Share API (`brands-campaignV2`, 29 Dec, not merged): accepting an offer makes the creator `confirmed`. Until it merges, Share sample creators stay in browser memory and do not move the step.
4. Tests: `brand-campaign-list.test.js` (4 new), `brand-campaign-production-method.test.js` (2 new): 52/52. All Brands API tests: 681 pass, the 5 known failures. Branch `feature/brands-list-share-step` (ivy-api, from `brands/brands-campaign`, no track).
5. Local test: scratchpad `seed-booked-creator.js add|remove <campaign>` (local DB only, one test row with shortlist_id `01seedbookedcreator0000000`).

## 94. Booked pop-up: new layout from the review image (31 Dec)

Review of point 11 (section 92), from an image shared 31 Dec (reviewer not named yet). Same pop-up, new content and buttons.

1. Content: tick, "Maya is booked", photo (or initials), name, "@handle · for <video>"; a filled box with Fee, Posts ("1 Reel + 1 Story on Instagram"), Goes live, Video; "What happens next" as 3 numbered steps; the creator budget bar ("₹88,000 of ₹3,50,000 used", "2 booked · 3 more to book").
2. Buttons: Book another creator (outlined, to Choose creators) and Done (main, to Campaign creators; also Esc and a click outside). The text link is gone.
3. Anything not known is left out: no date, no video, no budget, or the campaign / creators cannot be read.
4. Shared pop-up (`confirm-summary-dialog`) gained optional parts, off unless given: `person`, `rowsBoxed`, `steps`, `meter`, `alternate` (outlined button, `alternate` output). Reused looks: chat avatar, "How booking works" numbers, Step 3 budget bar, `button secondary`. The empty text line is no longer drawn. Storyboard pop-ups unchanged (test added).
5. Kept the app's dark pop-up look; the review image is light.
6. Files: `scene.model.ts`, `confirm-summary-dialog` ts / html / scss / spec, `brand-creator-chat` ts / html / spec (`toBookedView(BookedInput)`, `postsLine`). Tests 557/558 (the one is Santhosh's, section 89). Compile clean.
7. Merge note: Pradeepraj's unmerged `update/brands-campaign-step3` also edits the shared pop-up (a `danger` row); small conflict expected.

## 95. Working-rules check on points 11 and 13 (31 Dec)

Checked today's changes against working-rules.md.

1. Fixed: the budget bar used `[style.width.%]` (rule 3.6); now a native `<progress>`. 12px gaps (rule 3.2) now 8 / 16px. 8px / 9px radius (rule 3.3) now 4px.
2. Fixed: "Booking…" now stays on until the booked pop-up opens (no gap, rule 3.8). New tests: no gap, and closing the panel while the pop-up is being made opens nothing later (rule 7.2).
3. Agreed exceptions (rule 5.3), assigned by Santhosh's review (points 11, 13): `brand-creator-chat` (Santhosh's) for point 11; `brandCampaignService.js`, `brand-campaign-list.test.js`, `brand-campaign-production-method.test.js` (Alwin / Santhosh) for point 13, the files the brief names.
4. Not ours, left as is: the chat component is not OnPush and uses getters (Santhosh's style).
5. Branches (rule 5.1): point 13 is on its own ivy-api branch. Point 11 is uncommitted next to the Storyboard work; `scene.model.ts` has changes for both (Storyboard: `AudioChoice.language`; point 11: the pop-up's optional fields), so its lines go to separate commits.
6. Checks: ngc clean; app tests 561/562 (the one is Santhosh's, section 89); `ng build` passes (only the existing profile-template notices and bundle-size warning); API Brands tests 681 pass, the 5 known failures. No Figma or designer names in our code.

## 96. Commits, and the Storyboard merged with Pradeepraj's work (31 Dec)

1. Commits: ivy-app `d22f6fc15` Storyboard; `c0f8ed274` point 11 on `feature/brands-share-booked-popup` (from the latest `brands/brands-campaign`; his `danger` row kept); ivy-api `96e15fab9` point 13 on `feature/brands-list-share-step`.
2. Pradeepraj merged overlapping Storyboard work into `brands/brands-campaign` (#1747, #1748): Make video takes the credits, Not enough credits, None for switched-off audio. Merged the shared branch into `feature/brands-storyboard-done-click` (`572243c2d`), 5 files in conflict.
3. Kept his where both did the same: Make video once (his busy state while charging; our `leaving` guard removed); Not enough credits pop-up and red "You need" row (our copy, `videoRows`, `makeVideoBlock`, `videoCreditsNeeded` removed; one `tooFewCreditsForVideo` rule); None / Not chosen yet rows and the audio message in the pop-up (sections 90, 91 partly replaced).
4. Kept ours: Buy credits opens the standard Buy credits pop-up (his only closed the pop-up); Voiceover row name · style · language; voice card language names; one-click Done; Continue does not open the pop-up twice; no preset voice language filter.
5. Checks after the merge: ngc clean; 552/552 app tests. Branch pushed; PR into `brands/brands-campaign` to open from GitHub (no gh CLI here).

## 97. QA report fixes: Make video price, Done during a save, booked pop-up height and focus (31 Dec)

From the QA report shared 31 Dec (BUG 1 to 7, items 1 to 17). Branch `fix/brands-qa-make-video-done` (ivy-app, from `brands/brands-campaign` at `b4842d1e7`, no track). Failing test first for each.

1. BUG 1, Make video with no price: the button was on while the estimate was loading or "Estimate unavailable", so a paid action could start without the price the brand saw. Now off until the price is read, as Update scenes (`toMakeVideoView` in `brand-storyboard.view.ts`; Buy credits unchanged). Test in `brand-storyboard.view.spec.ts`.
2. BUG 3, Done during a field's save: "✓ Saved" showed and the box stayed open until some other redraw. Cause: the queued Done ran from the card's `ngOnChanges`, while the page was being drawn; the page's redraw request made then is lost. Fix in the shared base `in-place-edit.ts` (ours): the queued Done or save now runs just after that redraw. Covers scene rows and the idea card. Two page tests (answer arriving in Angular's zone, as in the app); the media row test updated to wait for it. All three fail without the fix.
3. Item 7, booked pop-up: a 4px scrollbar in a window about 670px high. The steps heading and budget bar now have 16px above them (were 24px); only the booked pop-up uses them.
4. Item 12, focus: the shared pop-up now moves the focus into itself on open (first button or field), keeps Tab inside, and gives it back on close (CDK `cdkTrapFocus`, already installed). Applies to every use: Storyboard pop-ups, booked pop-up, and the Create video pop-ups (Pradeepraj's screen, his files not touched). Test fails without it.
5. Not code bugs: BUG 2 ("Unknown action": ivy-api was on `dev`, which has no `make_video`); BUG 4 (campaign A has the seed booking so Share is right, B has no creators so Create is right); BUG 5 and 6 (my test steps: Storyboard needs the concept id, the button is "Continue"); BUG 7 already fixed; item 5 ("Not chosen yet") is Pradeepraj's wording, kept.
6. Others' items, listed not fixed: Santhosh (chat UI, empty states, list rows, banner contrast), Pradeepraj (Create videos close icon), Hemanth (`credits/admin/requests` 403).
7. Open: item 14, "2 booked" vs "1 booked" in the booked pop-up. Kept as built; to ask in person.
8. Checks: ngc clean; app tests 572/572; `ng build` passes (only the existing profile-template notices and bundle-size warning). No new commits on `brands/brands-campaign` since branching, so no overlap.
