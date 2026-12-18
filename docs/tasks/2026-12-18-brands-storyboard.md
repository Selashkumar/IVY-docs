---
title: Brands – Task 04 Storyboard page (from 18 Dec)
---

# Brands – Task 04: Storyboard page

**Assigned:** 18 Dec 2026, 10:24 AM, by Vernon (Brands Slack) · **Area:** IVY Amplify → Brands → Concepts stage · **Repos:** ivy-app (page), ivy-api (concept/scene APIs)

**Status:** ⏸ Not started. Starts after the open Flicks items (Library batch change, Runway in the console); see [Flicks console 18 Dec](./2026-12-18-flicks-console.md).

Status key: ⬜ to do · 🟡 in progress · ✅ done · ❌ blocked

## 1. What it is

After a brand picks a concept on the Creative Concepts page (Pradeepraj), the Storyboard page lets them review, refine and approve it before production. The approved storyboard is the single source of creative instructions and assets for Flicks video generation and the Edit Suite.

Flow: campaign → Creative Concepts → **Storyboard** (edit idea, voice, music, scenes, stills, approve) → production (Flicks video, Edit Suite) or, for hybrid campaigns, influencer selection.

## 2. Figma screens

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

File: IVY Amplify 2.0 – Brand Campaign Journey (`Zbee6ITkHPrcqNEE2zgpcb`).

## 3. What I build

| # | Part | Key rules |
|---|---|---|
| 1 | Page shell | Existing nav and top bar, brand context, credits, Back to concepts, concept title and number, total duration, scene count. Real data, not the Figma example |
| 2 | Creative idea | Show and edit title, direction, opening hook, call to action. Saves to the existing concept; cancel without saving; no credits; no automatic regeneration; flag scenes that may need updating |
| 3 | Voiceover | Show the selection; Change opens Vigneshwaran's picker; IVY AI voice, brand voice, upload or none; saved on the concept; no automatic generation |
| 4 | Music | Show the selection; Change opens the picker; catalogue, Sparkle jingle, upload or none; reference existing assets, no copies |
| 5 | Scenes | Dynamic count; drag handle, number, duration, title, still, voiceover text, on-screen text, visual description, Edit, Preview, Generate/Regenerate |
| 6 | Opening image | From Creative Concepts; show it, keep its asset reference, never regenerate automatically, no credits |
| 7 | Generate missing stills | Existing image generation; uses scene, direction, brief, brand guidelines, references, must include/avoid; consistent look; credit confirmation first (Hemanth); cost breakdown for several; skip scenes that already have images |
| 8 | Edit scene | Title, duration, visual description, voiceover, on-screen text; validate duration; keep the image; warn if the visual description changed; no credits |
| 9 | Regenerate still | Pop-up with revised instructions; real cost + confirmation; only that scene; keep the old image until the new one succeeds; recover on failure; no double charge |
| 10 | Image preview | Large view, scene info, aspect ratio kept, returns to the same position; secure media delivery; no cost |
| 11 | Reorder | Drag and drop with drag/drop states, accessible alternative, numbering updates, sequence saved, ids and assets stay with their scene, nothing regenerated |
| 12 | Add / remove scene | New id, empty image state, no automatic generation; confirm removal; never delete shared media |
| 13 | Generation states | Per scene: not generated, pending, generating, done, failed, regenerating; keep editing other scenes; leave and return without losing work or duplicating requests |
| 14 | Credit estimate | Shared pricing; consumed vs remaining vs next operation; "unavailable" when no price; no credits for editing, viewing, reordering or saving |
| 15 | Approval | Validate scenes, durations, stills, voice (or none), music (or none), assets; save an approved version so later edits can't change an active production job |
| 16 | Flicks / Edit Suite handoff | Campaign, concept, approved version, ordered scene ids, durations, stills (image-to-video inputs), descriptions, scripts, voice, music, on-screen text, brand assets, CTA, format/aspect ratio. Boundary only, no downstream pages |
| 17 | Footer | Back to concepts, Save and finish later, Continue (Santhosh's workflow config) |
| 18 | Backend | Reuse concept/scene/media tables, extend only if needed, backend validation, organisation/brand/campaign access, no provider keys exposed, protect against overwriting newer work, existing migration and API conventions |
| 19 | Tests | Automated and functional |

**Not in scope:** Campaign Brief, Creative Concepts, voice/music libraries or generation, video production, Edit Suite, influencer selection, publishing, buying credits, payments.

## 4. Dependencies

| Person | What I need | Status |
|---|---|---|
| Pradeepraj | Shared concept and scene data structure, opening scene image | ⬜ Agree first |
| Hemanth | Pricing, credit confirmation component, consumption | ⬜ |
| Vigneshwaran | Voice and music picker components | ⬜ |
| Alwin | Campaign brief, brand assets, audience, must include/avoid | ⬜ |
| Santhosh | Campaign workflow configuration (next step after Storyboard) | ⬜ |

Vernon: don't wait for every page. Build against what exists and mark the integration boundaries.

## 5. Plan

| # | Step | Status |
|---|---|---|
| 1 | Read the existing code (read-only): Brands campaigns, concepts, scenes, image generation, media storage, async jobs, shared UI, permissions | ⬜ |
| 2 | Agree the shared concept/scene structure with Pradeepraj | ⬜ |
| 3 | Backend: APIs and any migrations | ⬜ |
| 4 | Page: layout and data, then editing, scenes, reorder, add/remove | ⬜ |
| 5 | Stills: generate, regenerate, states, credits | ⬜ |
| 6 | Voice/music pickers, approval, footer | ⬜ |
| 7 | Tests, dev environment, demo, post in Brands channel | ⬜ |

## 6. Delivery

Post in the Brands Slack channel: dev URL, branch and commit, test results, short demo. Normal engineering process, no extra reviews; production deploy follows the existing approval process.

## End-of-day summary

- **Done:**
- **Not done / blocked:**
- **ETA for remaining:**
