---
title: Pending
sidebar_position: 1
---

# Pending

Everything still open across my task pages, in one place (updated 22 Dec 2026). Task pages link here instead of keeping their own lists. Dated end-of-day summaries on the task pages stay as written: they record what was open on that day.

**Type:** **Task** = part of an assigned task (which one is named). **Additional** = not in any written task; came up in a call, a review, Figma or a finding.

Status key: ⬜ to do · 🔗 needs another engineer · ⏸ later, by decision

## 1. Brands – Storyboard (Task 04)

Page: [Brands – Storyboard](./tasks/2026-12-18-brands-storyboard.md). Done so far: page, edit idea, edit scene (tasks 4–6, sections 14–25).

### 1.1 Under Task 04

| # | Item | Figma | Status | Needs |
|---|---|---|---|---|
| 1 | Common components for the Storyboard (scene row, still, length menu, audio card, in-place edit), built to Matt's design so Flick can use them later. Storyboard side only (section 26) | – | ⬜ Next | Me |
| 2 | Regenerate still pop-up: **UI only** (title, large preview, Current / New 1 / New 2, visual, Try again, Keep current, Use this still) | 04 | ⬜ | Me |
| 3 | Generate missing stills, per-scene states (generating, ready, failed) | 01, 04 | ⬜ | Me |
| 4 | Still preview pop-up | 05 | ⬜ | Me |
| 5 | Add and delete scene (confirm when a still exists) | 01 | ⬜ | Me |
| 6 | Drag and keyboard reorder, saved | 06, 07 | ⬜ 🔗 | Scene ids: Pradeepraj |
| 7 | Voice picker | 08 | ⬜ 🔗 | Voice data: Vigneshwaran |
| 8 | Music picker (catalogue, upload) | 09 | ⬜ 🔗 | Vigneshwaran |
| 9 | Credit estimate, cost before paid actions | 01, 04 | ⬜ 🔗 | Hemanth |
| 10 | Approved storyboard version and hand-off to Flicks / Edit Suite | – | ⬜ 🔗 | Pradeepraj / team |
| 11 | Next step by workflow (`brands/new-campaign`) | – | ⬜ 🔗 | Santhosh |
| 12 | Final swap: merge everyone's work, link from the campaign list and Step 2, remove old code (section 11) | – | ⬜ Last | Me |
| 13 | Tests, screenshots to Vernon, delivery (dev URL, demo in the Brands channel) | – | ⬜ Each step | Me |

### 1.2 Additional

| # | Item | Status | Why it is not in the task |
|---|---|---|---|
| 1 | **Flick screens switch to the common components** (section 26) | ⏸ Future | Vernon, 22 Dec: Flick's current UI is outdated and changes to Matt's design. Flick code is being changed on other branches, so it is not touched now |
| 2 | Regenerate still in the API: two options per redraw, keep the current still until one is chosen, redrawing one scene after an edit must not hide the other scenes' stills (stills are kept per concept version), price on the button | ⏸ Future | User's decision, 21 Dec: build the UI only for now |
| 3 | Figma features not in the written task: Play storyboard, Update scenes to match · credits, Suggest another hook, voiceover and music on/off switches, Edited badge per scene, "Use this concept" wording | ⬜ 🔗 | Vernon to confirm (section 2.9). Shown in place, not active |
| 4 | Data not in the API yet: creative direction field, opening scene image, single-scene save by id | ⬜ 🔗 | Pradeepraj (gap list, section 12) |
| 5 | Organisation / brand access (today owner only) | ⬜ 🔗 | Alwin |

## 2. Flicks console

Pages: [17 Dec](./tasks/2026-12-17-flicks-console-verification.md), [18 Dec](./tasks/2026-12-18-flicks-console.md), [21 Dec](./tasks/2026-12-21-flicks-console.md).

### 2.1 Under the Flicks console tasks

| # | Item | From | Status | Needs |
|---|---|---|---|---|
| 1 | Browser check with the TF test user: Create off (buttons hidden, Generate blocked, server 403), then Create on (buttons shown, generation works); post the result to Pradeep | 21 Dec task 5 | ⬜ | Me; restart ivy-api first |
| 2 | Answer Pradeep: own jobs only, or all jobs in my labels like Music | 21 Dec | ⬜ | Me |
| 3 | Failed and slow job in the simulated demo | 18 Dec task 2 | ⬜ 🔗 | Pradeep's simulated trigger |
| 4 | Image combination rules from the server's `form` block (today kept in the console: a last frame needs a first frame, frames not mixed with references) | 18 Dec task 7 | ⬜ 🔗 | Pradeep to publish them |
| 5 | Library before/after network evidence with the batch version | 17 Dec 7.1 | ⬜ | Me |

### 2.2 Additional

| # | Item | From | Status |
|---|---|---|---|
| 1 | Secure media auth design with Pradeep (scoped cookie/session instead of a token link), review only | 17 Dec 8.1 | ⬜ |
| 2 | Library paginated metadata contract with Pradeep | 17 Dec 8.2 | ⬜ |
| 3 | Job detail "Open" puts the token link in the address bar (finding F3); raise as a separate item if needed | 17 Dec F3 | ⬜ |

## 3. Bundle optimization

Page: [Bundle optimization, step 1](./tasks/2026-12-15-bundle-optimization-step1.md). All **Additional** (next steps proposed by me, not assigned yet).

| # | Item | Status |
|---|---|---|
| 1 | Lazy-load the 495 routes in `user.routes.ts` (`loadComponent`): the biggest remaining win | ⬜ |
| 2 | Dynamic `import('xlsx')` at the point of use | ⬜ |
| 3 | Keep one chart library; replace moment / moment-timezone | ⬜ |
| 4 | Use `OnPush` change detection (only 4 of 359 components use it today) | ⬜ |
