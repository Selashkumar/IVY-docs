---
title: Flicks console – demo, permission matrix, Runway (18 Dec)
---

# Flicks console – demo, permission matrix, Runway

**Date:** 2026-12-18 · **Area:** Flicks internal testing console (AI Gateway) · **Follows:** [17 Dec verification](./2026-12-17-flicks-console-verification.md)

Status key: ⬜ to do · 🟡 in progress · ✅ done · ❌ blocked

## 1. New process (Vernon, 17 Dec, 8:27 PM)

| Before | Now |
|---|---|
| Vernon approved branch pushes and review order | Engineers push feature branches through the normal Git, CI/CD, test and security process |
| Extra Flicks-only pre-push reviews | Removed |
| Approval for each dev/stage test | Normal engineering process |
| Long intermediate reports | Working features, short updates, real blockers only |

Still needs approval: production deploys, real security or access changes, new spending, commercial commitments.

**For me:** push still waits for Write on ivy-app, which Beno grants after his branch protection (17 Dec 21:30–22:30 or 18 Dec 14:00–15:00). Then push normally, without a separate approval.

**Priority:** real video generation demos, in this order: Seedance, Runway, Kling, WAN, Google Veo. Runway API key created by Vernon in Secret Manager; server-side only, never in the console.

## 2. Today's tasks (Flicks)

**Priority:** Flicks first. Brands Task 04 (Storyboard) starts once the open Flicks items below are done; it has its own page: [Brands – Storyboard](./2026-12-18-brands-storyboard.md).

Open items from this list are on [Pending](../pending.md), section 2.

**Order:** 5 Library batch change → 6 Runway in the console → 3 browser check of the create buttons. 4 (push) waits for Write access.

| # | Task | Status |
|---|---|---|
| 1 | Permission matrix (Vernon, 17 Dec 8:00 PM): short, review only | ✅ Done and posted in #flick (section 3). Waiting for Vernon/Pradeep to confirm the mapping |
| 2 | Simulated demo recording (Seedance, end to end) | ✅ Recorded 18 Dec 11:05 and posted in #flick; captioned and cut: `Flicks-console-17Dec-evidence/6-01-demo-simulated-seedance-end-to-end-captioned.mp4` (2 min 38 s, 3.9 MB). Cut: the opening Dashboard and ~4 s where the Open button showed a token link. Captions say the "Real test" items are local test files added by hand to the local database, not Seedance output. Not in the video: failure and slow job (need Pradeep's simulated trigger), duplicate submit (tests only) |
| 3 | Browser check of the create-button change (`6508b8d94`) | ⏸ TF (UI-created, Creations View/Create/Approve/Delete on) gets "You do not have access": the gateway reads roles only from the `.env` list (finding F5). **Vernon decided 18 Dec 9:38 PM: Creations Create is the generate permission** (section 3a). Redo with TF once Pradeep's backend change is in |
| 4 | Push the console branch after Write access | 🟡 Write on ivy-app granted by Beno 18 Dec 9:56 PM (after protect-dev-stage was applied). Branch `feature/Flicks-ByteDance-console-followups` checked: 10 commits on dev, no workflow runs on a feature-branch push. Push when SK says |
| 5 | **Library batch change** (Vernon 11:59, handed over by Pradeep 12:16): run `feature/Flicks-ByteDance-library-metadata` (`b62fded65`) against my real local database (only tested with mocks), label isolation, switch the Library to `GET /jobs?include=assets` + `POST /assets/urls`, count requests before/after | ✅ Committed `e0b46fbf5`; browser checked against Pradeep's branch (2 calls per page) |
| 6 | **Runway in the console** (Vernon 10:47, Pradeep 11:39): branch `feature/Flicks-ByteDance-runway-pricing` (`550e0dbe7`), gen4.5 and gen4-turbo | ✅ Committed `748bec75e`; browser checked on Pradeep's branch (simulated) |
| 7 | **capabilities.form** (proposed by me, Pradeep 3:51 PM, approved by Vernon 4:59 PM): Generate built from the server's form block | ✅ Committed `34bc798ef` and `be3f2deff`; browser checked against `08d28f81c` (simulated). Waiting for Pradeep to publish the two image combination rules |

## 3a. Question to Vernon: where is the Generate permission switched on

A user created in User Management with Creations View, Create, Approve and Delete all on still gets no Flick it! button and "You do not have access", because Generate is set only in the backend role list and the User Management page has no toggle for it. Posted in #flick:

1. Add a new "Generate" toggle in User Management. Flick it! and generation only when it is on.
2. Use the existing Creations "Create" as the Generate permission, and remove the separate generate access in the backend role list.

Rules already set by Vernon: generation needs an explicit Generator permission, not admin status alone (16 Dec); keep the current backend checks, no `.env` role additions, no authorisation change until decided (17 Dec 8:00 PM, 18 Dec 4:59 PM). Nothing changed until he answers.

**Vernon's answer (18 Dec, 9:38 PM):** "use the existing Creations Create permission for generation. We do not need a separate Generate permission. Follow the existing Amplify User Management model and maintain label-level access restrictions."

1. Backend (Pradeep, starting Mon 21 Dec): the gateway takes generate from Creations Create in User Management, and keeps label-level restrictions.
2. Console: Flick it!, Use as input and Same settings again already follow Creations Create (`6508b8d94`). Check against Pradeep's change; no separate Generate toggle.
3. Then redo task 3 with TF: Create off → buttons hidden and generation refused; Create on → buttons shown and generation allowed.

**Same evening (for context):** the real test runs were done on Cloud Run within budget: Seedance 4 of 4 and Runway 5 of 5, USD 3.42 in total (Pradeep 10:39 PM). Clips sent to Vernon as zip files.

## 3. Permission matrix

Computed by running the backend's own permission code (`policy.js`, `owner.js`) in `test/flicks-permission-matrix.js`, with made-up users, labels and jobs. No `.env`, database or role changes.

"Same-label job" = a colleague's job in my label. "Other-label job" = a colleague's job in a label I don't manage. A job that is not visible returns 404 on its detail page.

| Creations | Gateway role | Generate | Usage | Own job | Same-label job | Other-label job | Create buttons | Click Generate |
|---|---|---|---|---|---|---|---|---|
| View only | none | no | no | 403 | 403 | 403 | hidden | – |
| View only | viewer | no | no | shown | hidden | hidden | hidden | – |
| View only | generator | **yes** | no | shown | hidden | hidden | **hidden** | – |
| View only | labelAdmin | no | yes | shown | shown | hidden | hidden | – |
| View only | gatewayAdmin | no | yes | shown | shown | shown | hidden | – |
| View + Create | none | no | no | 403 | 403 | 403 | **shown** | **refused (403)** |
| View + Create | viewer | no | no | shown | hidden | hidden | **shown** | **refused (403)** |
| View + Create | generator | yes | no | shown | hidden | hidden | shown | allowed |
| View + Create | labelAdmin | no | yes | shown | shown | hidden | **shown** | **refused (403)** |
| View + Create | gatewayAdmin | no | yes | shown | shown | shown | **shown** | **refused (403)** |

**Mismatches (bold):**
1. With Create but no generator role: buttons shown, the server refuses.
2. With generator but no Create: the server allows, but the buttons are hidden.
3. A view-only user with any gateway role sees only their own jobs, unlike Music (all jobs of their labels).
4. The Usage link shows for everyone; the server allows it only for labelAdmin and gatewayAdmin.

**Proposed mapping to the User Management switches (for review only, not implemented).** Creations has five switches: Create, View, Edit/Review, Approve, Delete.

| Switch | Flicks today | Proposed |
|---|---|---|
| Creations View | Ignored (access only from the `.env` role list) | Gateway viewer: console + their labels' jobs, like Music |
| Creations Create | Shows/hides the create buttons only; server checks generator | Generator: Flick it!, estimate, submit, Use as input, Same settings again |
| Creations Edit/Review | Not used | Not used now (later: "needs review" jobs) |
| Creations Approve | Not used | labelAdmin: Usage for their labels (alternative: Insights View; Vernon to decide) |
| Creations Delete | Not used | Not used (jobs cannot be deleted) |
| (no switch) | gatewayAdmin in `.env` | Stays in the backend config |

Plus: `GET /models` returns `canGenerate` and `canSeeUsage`, so the console shows buttons from the server's answer.

Example: test user TF (Creations View only) would see the console with their labels' jobs, no create buttons and no Usage. Today TF gets "You do not have access".

## 4. Runway in the console

From `registry/models/runway.json` on Pradeep's branch: durations 2–10 s, 720p, 16:9/9:16/4:3/3:4/1:1, no audio, per-second pricing (gen4.5 12 credits/s, gen4-turbo 5 credits/s, $0.01/credit), first frame only, gen4-turbo needs a first frame (no text-only), no real-person face images.

| Need | Console today | Change |
|---|---|---|
| Durations, resolution, ratios | From the server | None (durations 2–10 from capabilities) |
| No audio | Checkbox already hidden by capabilities | None |
| Per-second price | Server estimate in USD | ✅ None needed: the branch adds per-second pricing to `/estimate` (gen4-turbo 5 s = 25 credits = USD 0.25) |
| gen4-turbo first frame required | "Input images (optional)", Continue allowed | ✅ Title "first frame required", message, Continue blocked until a first frame is added; a new image starts as First frame |
| First frame only | All three roles offered | ✅ Video models: roles from `capabilities.inputs` (Runway: First frame; Seedance: all three). Image models unchanged (all three). Switching model moves an image to a role the new model takes |
| Use as input | Always "reference" | ✅ Reference where the model takes it, otherwise First frame (Runway), shown as "From your Library, as the first frame" |
| No real-person faces | No note | Not added: nobody asked for a note (removed as extra) |
| Prompt for gen4-turbo | Always required | ✅ Stays required: the gateway's `validate.js` requires a prompt for every model (the Runway adapter alone would allow none) |
| Provider name (grouping, labels) | Not in `GET /models` | ✅ `provider` added by Pradeep (`b7f6dfeb7`). Model list and Review step show "Runway: gen4.5", grouped. `providerLabel` used if added |

**Earlier notes:**

The console does not hard-code Seedance: the model list, durations, ratios and resolutions come from `GET /models` → `capabilities`. Runway models appear in Flick it! once Pradeep registers them. Small console changes may be needed:

1. Durations: the console builds a full min–max range; Runway may allow only fixed values (for example 5 and 10).
2. Aspect ratio and resolution formats.
3. Audio option: hide if Runway does not support it.
4. Estimate in USD with duration-based pricing.

Asked Pradeep for the exact capabilities of gen4.5 and gen4_turbo.

**Found in Pradeep's branch, to tell him:** gen4.5 text-only (no image) works only in 16:9 and 9:16 (`contract.js`), but `runway.json` lists five ratios. Text-only gen4.5 in 4:3, 3:4 or 1:1 would be refused at submit.

**Browser check (combined local copy of Pradeep's ledger branch `c99205b3a` + Library branch `b62fded65`, simulated mode, gateway tests 583 passed):** found that two images could both be the first frame; the server refuses that, so the console now says so and keeps Continue disabled. The same check covers all of the server's image role rules for video: one first and one last frame at most, a last frame needs a first frame, frames not mixed with references.

**Provider names (Vernon 1:59 PM, Pradeep's `provider` field):** the model list reads "Runway: gen4.5", "ByteDance: seedance-2.5", each provider's models together; the Review step shows the same. Names come only from the server, nothing fixed in the console: `providerLabel` (on the model or in `capabilities.form`, as agreed with Pradeep 3:51 PM), otherwise the provider id as sent ("runway: gen4.5" until the label arrives); an older server without `provider` shows the plain model name. Not on Jobs and Job detail: they do not load the model list, and adding it would cost one more call per page.

**Tests:** 17 new (roles per model, first frame required, role change on model switch, Use as input role, image role rules, provider names and grouping). Console tests 82/82, type check OK. Browser check needs the backend on the Runway branch (Runway models are listed only in simulated mode or with Runway enabled).

## 5. Library batch change

**Backend check (Pradeep's branch `b62fded65`, in a separate local copy, not my running backend):**

1. Pradeep's gateway tests: 18 suites, 489/489 passed.
2. Real local database check (`test/flicks-library-metadata-dbcheck.js`, temporary rows deleted afterwards): 14/14 passed. One query for all jobs' assets; owner sees only own; label admin sees own + same label, not another label; scope sees all; unknown ids return nothing; link lookup is 2 queries.

**Console change (uncommitted, ivy-app):**

| | Before | After |
|---|---|---|
| Load one Library page (12 jobs) | 1 list + 12 detail calls | 1 call: `GET /jobs?include=assets` |
| Media links for cards in view | 1 `GET /assets/:id/url` per card (about 12) | 1 `POST /assets/urls` for up to 50 cards |
| **Total per page** | **about 25** | **2** |

1. Cards that come into view together, and links that expire together, share one call (25 ms window, max 50 ids).
2. An asset in `missing` is shown as "no access", exactly like a 403/404 today. No retry.
3. Kept: lazy loading, renewal before expiry, video position, bounded retries.
4. Older backend without the change: `include` rejected (400) or ignored → old per-job calls; `/assets/urls` missing (404/405) → one link call per card. So the console works on both.
5. Job detail is unchanged (one asset, one link).
6. Tests: 10 new (batching, 50-id split, missing → no access, fallback, server error, Library page call counts). Console tests 61/61, type check OK.
7. Cleanup refactor: one common `MediaLinksService` that each page (Library, Job detail) provides for itself. When the page closes, Angular cleans it up automatically: running link calls are cancelled, renewal timers stop, stored links, positions and retry counts are cleared, and a late answer changes nothing. The pages' own job calls also stop on close (`takeUntilDestroyed`). Repeated code removed: shared response types (`GatewayJobPage`, `GatewayLink`, `GatewayLinks`), one loading path in the Library, the "no access"/"not loaded" texts in one place. Job detail now also uses the one-call links. 4 more tests; console tests 65/65.

**Browser check:** done against Pradeep's branch. Old backend: 2 refused tries + 25 old calls (fallback works). New branch: 2 calls per page.

**Next: one `capabilities.form` block (agreed with Pradeep, 3:51 PM).** So new providers (Kling, WAN, Veo) need no console change, `/models` will send every setting the form needs in one uniform, additive block: `displayName`, `providerLabel`, `prompt {required, maxLength}`, `durations` (range or fixed values), `modes` (ratios and resolutions per text / first frame), `images` per role `{supported, required, max}`, `uploads`, `seed`, `negativePrompt`, `defaults`. Rule: published only if the backend enforces it; missing means "no limit shown". Fixes the gen4.5 text-only ratio gap and adds the Runway 1000-character prompt limit. I asked for: sizes for image models, a reference mode, `maxFiles` and `maxTotalBytes`, and kept `capabilities.audio`. Console side: one change once his branch is up.

**Approved by Vernon (4:59 PM)** as a routine additive API/UI change. Console renders the controls from `form`, keeps today's behaviour as fallback, Seedance and Runway first, normal Git/CI and local tests, no authorisation change, in parallel with live generation. Rule: an omitted limit means unknown/not advertised, never unlimited and never permission for an unsupported input, so the console offers only what `form` (or today's fields) says is supported. Next update: the working form or a short blocker.

**Console side built (uncommitted), against Pradeep's `feature/Flicks-ByteDance-model-form` (`08d28f81c`).** New `model-form.ts` turns each model into what the form shows, from `capabilities.form` or, without it, today's fields (unchanged). Generate has no provider-specific code.

| From `form` | On screen |
|---|---|
| `displayName`, `providerLabel` | "BytePlus: Seedance 2.5", "Runway Gen-4.5" (provider not repeated when the name already has it), grouped |
| `prompt.maxLength` | Counter "/1000" for Runway; longer text blocks Continue |
| `durations` (range or values), `defaults` | Duration list and starting values |
| `modes` | gen4.5 without an image: 16:9 and 9:16 only; with a first frame: all five. A ratio no longer offered goes back to the default |
| `images` per role, `required`, `max` | Role list, first frame required, reference limit |
| `uploads` | Upload text, accepted types, file count and sizes, image side check (64 to 6000 px) |
| `seed` | "Seed (optional)" only where supported (Runway); range checked; sent with the estimate |
| `sizes`, `defaults.size` | Seedream size list, default 2K |

Left out, on purpose: Seedance "auto" duration (the server cannot estimate it), Seedream custom size (a new free-size control; presets only for now), negative prompt (not supported by any model). Fields `form` leaves out are not offered and show no limit.

**Tests:** 14 new, using the exact `form` output of Pradeep's code for gen4.5, gen4-turbo, seedance-2.5 and seedream-5.5. Console tests 96/96, type check OK. Browser check done (see below).

**Browser check setup:** local copy only of `feature/Flicks-ByteDance-model-form` (`08d28f81c`) combined with the Library branch (`b62fded65`), simulated mode, Runway live off, no paid calls. Pradeep's gateway tests on the combined copy: 610 passed, 0 failed.

**Dynamic vs static check (asked 18 Dec):** with `form`, all model data comes from the server. Still in the console: on-screen wording, the 30-option cap on durations, the mode rule (agreed contract), and the image role combination rules (one first/last frame, last needs first, frames not mixed with references), which copy the server's `validate.js` because `form` does not publish them yet. Fixed: an upload limit `form` leaves out is no longer filled with the console's old numbers; it is not shown and not checked (the server still checks). Asked Pradeep to publish the combination rules. Console tests 97/97.

**Clean-up on this change (standing rule from 18 Dec: every change gets optimised, de-duplicated and cleaned up on close):**

1. Generate stops everything when the page closes: the model-change listener, the model list, the job prefill and the estimate are cancelled (`takeUntilDestroyed`); uploaded image data, the estimate and the cached model form are cleared.
2. A Submit is deliberately not cancelled: cutting a create request off halfway would leave it unclear whether a job was made. It finishes, and after close it navigates nowhere.
3. Estimate and Submit share one error path instead of two copies; the image role list is read without building the whole request on every check.
4. Removed helpers nothing uses any more (`needsFirstFrame`, `modelLabel`, `providerName`, replaced by `model-form.ts`).
5. The two Generate test files share one setup (`generate.test-kit.ts`, test-only, not in the app bundle).

Console tests 99/99, type check OK.

**Browser check:** done by me against the combined local copy (simulated, no paid calls): names, ratios per mode, prompt limit, seed, roles, sizes and Library all as expected. Temporary backend stopped and removed; my own ivy-api untouched. Ready to commit (7 files, `environment.ts` stays out).

**Pradeep's confirmation (5:11 PM) checked point by point:** sizes and default size, modes only where they differ, upload limits (sides are side lengths), uploads capped at `uploads.maxFiles` while `images.reference.max` can be higher, prompt 4000/1000, seed only where `supported: true`, negative prompt never shown, omitted means unknown. All matched. One gap fixed: he asked to render from `supported`, `required` and `max` for every role; the console used `required` only for the first frame and `max` only for references. Now every role's `required` (missing role blocks Continue, named in the title and message) and `max` come from `form`; without `form`, today's rules stay. Still in the console until published: a last frame needs a first frame, frames not mixed with references. Role names now live in one place. Console tests 101/101.

**Getter check on Generate:** about 20 getters run on every change-detection pass. All are small (at most 3 images; the estimate fingerprint uses only the length and first/last 32 characters of each image, never the whole data). One fixed: the model list was filtered and grouped on every read (10 to 15 times per pass); it is now built once per catalog and Image/Video choice and cleared on close.

**Found for Pradeep:** merging the model-form and Library branches conflicts in two places, `http/handlers.js` (the `require('./inputs')` line) and `http/inputs.js` (`module.exports`). Both are additive: keep both sides (`parseAssetIds`, `MAX_ASSET_IDS`, `DEFAULTS`, `MIMES`, `buildForm`).

## End-of-day summary

- **Done today:**
  1. Permission matrix and proposed User Management mapping, posted in #flick (section 3).
  2. Simulated end-to-end demo recording with captions, posted in #flick.
  3. Library batch change: 2 calls per page instead of about 25, with a common media-link service that cleans up on close (`e0b46fbf5`).
  4. Runway in the console: first frame rule, image roles, provider names, image role rules (`748bec75e`).
  5. capabilities.form: Generate built from the server for every provider, Runway and Seedance first (`34bc798ef`, `be3f2deff`), with clean-up on close and less repeated code.
  6. All browser checks done against Pradeep's branches in simulated mode, no paid calls. Console tests 101/101.
- **Not done / blocked:**
  1. Task 3: blocked. A UI-created user cannot reach Flicks at all; asked Vernon whether Generate gets its own User Management toggle or uses Creations Create (section 3a).
  2. Push: waiting for Write access on ivy-app (Beno).
  3. Image combination rules in `form`: waiting for Pradeep.
  4. Permission mapping: waiting for Vernon/Pradeep to confirm.
  5. Failed and slow job in the demo: waiting for Pradeep's simulated trigger.
  6. Real Runway clips and costs: Pradeep, after Vernon's ledger and bucket decision.
- **Next:** Brands Task 04 (Storyboard). Task 3 after Vernon answers.
