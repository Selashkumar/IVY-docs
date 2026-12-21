---
title: Brands – Task 04 Storyboard page (from 18 Dec)
---

# Brands – Task 04: Storyboard page

**Assigned:** 18 Dec 2026, 10:24 AM, by Vernon (Brands Slack) · **Area:** IVY Amplify → Brands → Concepts stage · **Repos:** ivy-app (page), ivy-api (concept/scene APIs)

**Branch:** `feature/brands-storyboard` in ivy-app and ivy-api, from `brands/brands-campaign` (Alwin, engineers' group). Local only.

**Status:** 🟡 Step 1 done (existing code read, full checklist). 21 Dec: team message drafted (Pradeepraj, Vigneshwaran, Hemanth, Santhosh, Alwin); Figma access requested. Flicks today: [21 Dec](./2026-12-21-flicks-console.md).

Status key: ⬜ to do · 🟡 in progress · ✅ done · ❌ blocked · 🔗 depends on another engineer

## 1. Objective

1. Build the dedicated Storyboard page inside the existing Brands module of IVY Amplify.
2. Brands review, refine and approve a creative concept before content production.
3. The Storyboard becomes the **single source of creative instructions and assets** for Flicks video generation and Edit Suite assembly.
4. Reuse the existing campaign, concept, scene, image generation and media storage wherever possible.

Flow: campaign → Creative Concepts → **Storyboard** (edit idea, voice, music, scenes, stills, approve) → production (Flicks video, Edit Suite), or for hybrid campaigns influencer selection and collaboration.

## 2. Figma screens

❌ **No access to the Figma file yet.** Asked in the 18 Dec work update; needed before building the layout.

File: IVY Amplify 2.0 – Brand Campaign Journey (`Zbee6ITkHPrcqNEE2zgpcb`). Follow layout, typography, spacing, component styling and interaction states.

| Screen | Node |
|---|---|
| Main Storyboard page | `193-15201` |
| Edit idea | `193-17666` |
| Edit individual scene | `193-16331` |
| Regenerate still pop-up | `193-16281` |
| Still preview pop-up | `193-16316` |
| Dragging a scene | `193-16778` |
| Scene reordered | `193-17223` |
| Voice picker (Vigneshwaran) | `193-15644` |
| Music picker (Vigneshwaran) | `193-15888` |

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

## 6. Plan

| # | Step | Status |
|---|---|---|
| 1 | Read the existing code (read-only) | ✅ Section 7 |
| 2 | Agree with Pradeepraj: stable scene ids, how stills follow a scene, approved version, creative direction, opening image, step position. Also Vigneshwaran (picker output), Hemanth (credit component, image price), Santhosh (step position, next step), Alwin (organisation/brand access) | 🟡 21 Dec: one message to all five drafted, SK to post in the Brands channel |
| 3 | Backend: extend concept/scene/media data, APIs, validation, migrations, tests | ⬜ |
| 4 | Page: shell and data, creative idea, scenes, edit, reorder, add/remove, preview | ⬜ |
| 5 | Stills: generate missing, regenerate one, per-scene states, credit boundary | ⬜ |
| 6 | Voice and music boundary (pickers), credit estimate, approval, footer and navigation | ⬜ |
| 7 | Tests, dev environment, demo, post in the Brands channel | ⬜ |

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

## End-of-day summary

**18 Dec**
- **Done:** working branch created; existing code read; full requirements checklist from Vernon's message.
- **Blocked:** no Figma access.

**21 Dec**
- **Done:** questions for Pradeepraj, Vigneshwaran, Hemanth, Santhosh and Alwin drafted in one Brands message.
- **Blocked:** Figma access; answers on scene ids and the approved version before backend work.
- **Next:** page shell (route, layout, selected concept and scenes from the current APIs) while waiting.
