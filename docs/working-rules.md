---
title: Working rules
sidebar_position: 2
---

# Working rules

Every rule applied on the Brands Storyboard task (Dec 2026), in one place, for every new task. Read it before starting; run the checklist at the end before handing over.

## 1. Before writing any code

1. **Analyse first, never jump in.** Check every remote branch and teammates' work, the existing modules, the docs and the task order. Write the findings in the task page, propose the order, then start.
2. **Clear designs first.** If a screenshot is blurry, ask for a 2x export or zoomed crops. The design gives layout, fields and order; the look is the IVY theme.
3. **Ask the owner, don't guess.** Product questions (price, refund, what a button does) go to the person who owns them. Settled answers are written in the task page so they are never asked again.
4. **Write the plan in the task page** (steps, who owns what, open questions) before building.

## 2. Reuse what exists before writing anything new

Order of preference for every piece (component, button, style, service, helper, model, type):

1. **An existing piece used as it is**, through its inputs, slots or classes.
2. **An existing piece that needs a change in its owner's file:** do not edit it; keep ours for now and list it for the owner.
3. **New code** only when nothing exists, in our own new file, with a one-line reason.

How to check:

1. Search the whole project first: `src/app/shared`, `src/app/components` (including `newcomponents`), every `common` folder, global styles (`src/assets/base`, `src/assets/components`, `src/app/styles`), `UI_GUIDELINES.md`. In ivy-api: `src/service`, helpers, middleware, models, `__tests__/mocks`.
2. Check how the finished pages (Music, Video, existing Brands steps) do the same thing, and copy that pattern.
3. Keep the project inventory (section 12) up to date when something new is found.

**Buttons:** only the app's existing buttons and classes.

| Kind | Use |
|---|---|
| Main action | `.button` |
| Second action | `.button.secondary` |
| Quiet action | `.button.tertiary` |
| Text link / small action | `a.quaternary` with `href="javascript:void(0);"` and `role="button"` |
| Turned off | `.disabled` plus `disabled` |
| Close ✕ | `.circle-icon.close_icon` |
| Delete icon | `a.menu-btn` with the delete icon |
| Add row | `.button.secondary` |

No new button classes, no size/colour/radius overrides on top of these. A control with no match (play/pause, drag handle) stays ours with values from the variables only.

## 3. UI rules

1. **Guidelines first:** `ivy-app/UI_GUIDELINES.md`. Values only from `src/assets/base/_variables.scss`; no invented colour, font size, border or spacing.
2. **Spacing:** 8px grid (4px only inside one control, icon to text). Sections 48px apart, heading to content 16px, card padding 24px, buttons in a row 16px apart, tile gutter 24px.
3. **Radius 4px.** Breakpoints are Bootstrap's (767px, 991px).
4. **Text classes:** `h1.primary-heading` + `.mb-32`, `h6.subtext` for quiet text and empty states, `.red-txt` for errors.
5. **Loading:** `app-lottie-loader` for page loading; the ring spinner for a working pop-up. The guideline's `app-shrimmer-loader` does not exist.
6. **No inline styles**, including `[style.x]` bindings; use classes.
7. **Where the guidelines are silent,** copy the value from a finished page (Music, Video) and name the source in a comment.
8. **Inputs look like the Music and Video pages:** every input box, text area, select, label, placeholder, focus, error and disabled state uses the same form-field components (`app-input-field`, `app-textarea-field`, `app-select-field`, `app-checkbox-field`, `app-form-section`, `app-form-actions` in `components/newcomponents/form-fields`) or, where one cannot fit, exactly the same classes and values. Colours and fonts for headings, labels, quiet text, cards and borders match those pages too.
8. **Every state is designed:** loading, empty, error, busy, done, not enough credits, estimate unavailable. A state not in the design follows the existing app pattern and is listed for a design check.
9. **Credits are always estimates:** "About N credits", "Your balance". If the quote fails: "Estimate unavailable", and the paid button is off.

## 4. Performance and clean-up (every change)

1. **No getters and no function calls in templates** (event handlers are fine). Build a view model once when data arrives (a pure function such as `toStoryboardView`); child components work out text in `ngOnChanges`.
2. **`ChangeDetectionStrategy.OnPush`** on pages and sections; `markForCheck()` after async work.
3. **Nothing runs after a page closes:** every subscription kept and ended in `ngOnDestroy` (cancelled before a reload too), timers and intervals cleared, stored state cleared, a late answer changes nothing.
4. **`@for` tracks a stable key** (`track row.key`), never a function.
5. **Heavy events outside Angular:** pointer moves and animation frames run in `NgZone.runOutsideAngular` (see `appDragTilt`).
6. **Optimise while there:** remove repeated code in the files you touch; shared logic goes in one shared helper or service.

## 5. Code ownership and branches

1. **Own branch per task** (for example `feature/brands-storyboard-v2` in ivy-app and `feature/brands-storyboard-api` in ivy-api), made from the latest shared branch (`brands/brands-campaign`).
2. **Never edit other developers' files.** Use them as they are. Missing API calls or helpers go in our own new files.
3. **Agreed exceptions only,** written in the task page (for the Storyboard: Pradeepraj's `mediaService.js` and `conceptCredits.js`, the one route line in `user.routes.ts`, the controller and route lines for our endpoints).
4. **Reusable components we build** go straight into the app's component folder, one folder per component (`src/app/components/newcomponents/<component>/`, e.g. `newcomponents/media-edit-row/`), with a common name that says what it is, not where it is used (`image-viewer`, `duration-dropdown`, `confirm-summary-dialog`). One component with mode, size and shape inputs beats several near-copies, so other pages find and use them. Non-component files (shared styles, models, helpers, directives) stay in shared folders (`src/app/shared/scenes`, `src/app/shared/utils`, `src/app/shared/directives`).
5. **Old code the new feature replaces** is listed in the task page and removed only at the end, after merging everyone in.
6. **Keep up to date:** pull the shared branch often, check what teammates pushed, note whether it affects us or can be reused.
7. **Merge direction:** bring the shared branch INTO our branch; our work reaches the shared branch only through a PR. If the shared branch was force-pushed (git shows "forced-update"), do not merge: make a fresh branch from it and bring our commits across (`cherry-pick`). Make every new branch with `git switch --no-track -c <name> origin/<shared>`, so its first push publishes its own name and never lands on the shared branch.
8. **Into the shared branch only by a merge.** When the user says "merge my branch into `brands/brands-campaign`", that means a PR (or a real merge commit, `git merge --no-ff`, only if the user asks for it). Never fast-forward, commit on, cherry-pick onto or push the shared branch directly, even when our branch is already on top of it. Learnt 23 Dec: both repos' Storyboard commits landed directly on the shared branch (a fast-forward in ivy-app, a tracked push in ivy-api) instead of being merged.

## 6. Backend rules

1. **Follow the existing module pattern** (Music, Video, Brands Step 2). The server is always the final check.
2. **Paid actions use the credit pattern:**
   1. `GET .../quote?action=<name>` gives price and balance.
   2. The request sends `cost_ack.total_credits` (the price the user saw) and an `idempotency_key` (`newConfirmationKey()` on the front end).
   3. Price changed: 409 with `errors.cost_ack`. Not enough: 402. Missing key or ack: 422, before anything else.
   4. Charge once per key: the key is scoped (sha256 of `<action>:<target>:<key>`) and stored with a unique index; the same key again returns the same result and never charges twice; the same key with a different body is 409.
   5. Claim the work first (insert or conditional update), then charge, then run. A refused charge removes the claim.
   6. Refund exactly once on failure, claimed by a conditional update (`refunded_at IS NULL` or status `running` → `failed`).
   7. Check "not configured" (503) before charging.
   8. Stuck work is swept, marked failed and refunded; a late result after a sweep changes nothing.
3. **Front end with a paid action:** after 402, 409 or 502 read the estimate again and make a new key; after a lost connection or 503 keep the key, so a retry never pays twice.
4. **New columns or tables:** a sequelize-cli migration (date prefix, checks before each change, reversible `down`). Prefer a new table of our own to changing another developer's table. Run it locally and write "must run before ship" in the docs.
5. **No live or paid provider calls** while building or testing. Stubs locally (`BRANDS_STORYBOARD_PROVIDER=stub`, credits `dev` fixture); never edit `.env`.
6. **Errors** use the module's error class and messages; plain words for the user.

## 7. Tests and checks

1. **Bug fix:** write a failing test first, see it fail, then fix.
2. **Every new feature has tests** for success, every error, retries and races, and clean-up on destroy.
3. **ivy-app checks:**
   1. `npx ngc -p tsconfig.app.json --noEmit` (exit 0)
   2. `npx ng test --watch=false --browsers=ChromeHeadless --include='src/app/users/brands/**/*.spec.ts' --include='src/app/shared/scenes/**/*.spec.ts' --include='src/app/shared/utils/time-format.util.spec.ts' --include='src/app/shared/directives/**/*.spec.ts'`
   3. `npx ng build` when styles changed
4. **ivy-api check:** `npx jest __tests__/unit/brand` (fake DB `__tests__/mocks/brandsFakeDb.js`, fake generator through `setGenerator`). Known failures that are not ours are written in the task page.
5. **End-to-end:** real API flow with real local data (not seed rows), every endpoint over HTTP, database rows and credits checked after each step; then a browser walk-through by hand (sign-in needs a real Firebase account).
6. **Agent work is re-checked** by running the checks again before reporting.

## 8. Code text rules

1. **No Figma, designer names or screen numbers** in code, comments, tests or commit messages. They belong in the docs only.
2. **Comments say what and why** in plain words; file headers use `ABOUTME:` lines.
3. **User-facing text is plain:** short sentences, no jargon, estimates worded as estimates.

## 9. Safety and process

1. **The user commits and pushes** (GitHub Desktop). Leave changes uncommitted in the working tree; give a commit message ending with the co-author line. No CLI stash (GitHub Desktop does not show it).
2. **Never commit `ivy-app/src/environments/environment.ts`.**
3. **Never print or share `.env` values or tokens;** never edit `.env`; do not use `flicks-act-as.js` profiles.
4. **No force push, no `.github/workflows` changes;** dev and stage are protected (PR + 1 approval).
5. **Personal data stays private.**
6. **One change at a time:** build, check, explain simply, the user tests and commits, then next.

## 10. Docs and messages

1. **After every task or step:** update the task page (new numbered section) and add a changelog file; commit only those files (never `git commit -a`); the user pushes.
2. **All information lives in IVY-docs.** Claude Docs or artifacts only when asked.
3. **Pending items** go on the [Pending](pending.md) page.
4. **Slack and group messages:** no emoji, numbered lists, short; only my own work; plans in future tense when asked; never mention IVY-docs in groups.
5. **Messages to a teammate** state what I am doing; ask only what they own.

## 11. Hand-over checklist

- [ ] Analysed existing code and teammates' work; plan in the task page
- [ ] Reused existing components, buttons, styles, services and helpers; new code only with a reason
- [ ] Only existing button classes; no overrides
- [ ] Values from guidelines and variables only; 8px grid, 4px radius
- [ ] Inputs, labels, colours and fonts match the Music and Video pages (same form-field components)
- [ ] Reusable components in `components/newcomponents/`
- [ ] Every state handled (loading, empty, error, busy, estimate unavailable)
- [ ] No template getters or calls; OnPush; subscriptions and timers cleaned up
- [ ] No edits to other developers' files (or listed agreed exceptions)
- [ ] Paid actions: quote, cost_ack, scoped key, charge once, refund once
- [ ] Migrations written, run locally, noted for deploy
- [ ] Tests first for bugs; all checks pass; known failures noted
- [ ] No Figma or designer references in code
- [ ] No `environment.ts`, `.env` or secrets in the change
- [ ] Task page section and changelog written and committed; commit messages given

## 12. Project inventory

What already exists in the project, to check before building anything new (section 2).

Full lists, made by checking both projects on 23 Dec 2026 (update them when something new is found):

- [Front end (ivy-app)](inventory/frontend.md): about 130 components, directives, pipes, about 40 services, utils, models, global classes, mixins and variables, with file paths and inputs.
- [Backend (ivy-api)](inventory/backend.md): error and response helpers, validation, ids, hashing and idempotency, credits and wallet, queues, sweepers, transactions, storage, providers, config, auth, migrations, test mocks.

**Facts that change how to build** (checked 23 Dec):

1. Front end:
   1. No `MatDialog`, no toast or snackbar service (`ngx-toastr` is installed but unused).
   2. No shared polling helper.
   3. No exported API envelope type (9 private copies).
   4. No `formatCredits`; credit numbers use Angular `formatNumber` (the `| number` pipe).
2. Front end, errors: use `userFacingError` / `isPlainMessage` (`shared/utils/user-facing-error.util.ts`), never raw server text.
3. Front end, credit pop-up builders: the ones in `credit.model.ts` are unused, and the `CreditConfirmModalComponent` they mention does not exist.
4. Backend, request hashes and keys: use `requestHash(operation, target, request)` (`src/service/creators/creditGuard.js`).
5. Backend, credits: Brands loads `src/service/credits/creditService.js`, which does not exist yet, so credits use the dev fixture until it is connected to the credit wallet (`creditWalletService.js`).
6. Backend, models: models live in `src/model/` and are registered in `src/config/db.js`.
