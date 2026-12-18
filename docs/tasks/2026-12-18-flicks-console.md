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

## 2. Today's tasks

| # | Task | Status |
|---|---|---|
| 1 | Permission matrix (Vernon, 17 Dec 8:00 PM): short, review only | ✅ Done, see section 3 |
| 2 | Simulated demo recording with Pradeep, 10:00 AM IST | ⬜ |
| 3 | Browser check of the create-button change (`6508b8d94`), profiles `viewer` and `creator` | ⬜ |
| 4 | Runway models and settings in the console, with Pradeep | ⬜ Waiting for Pradeep's capabilities |
| 5 | Push the console branch after Write access | ❌ Waiting for Write access |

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

**Proposed User Management mapping (for review only, not implemented):**
1. Creations View → gateway viewer, seeing their labels' jobs like Music.
2. Creations Create → generator.
3. Creations Approve → labelAdmin (label jobs + Usage).
4. gatewayAdmin stays in the backend config (small admin group).
5. `GET /models` returns `canGenerate` and `canSeeUsage`, so the console shows buttons by the server's answer.

## 4. Runway in the console

The console does not hard-code Seedance: the model list, durations, ratios and resolutions come from `GET /models` → `capabilities`. Runway models appear in Flick it! once Pradeep registers them. Small console changes may be needed:

1. Durations: the console builds a full min–max range; Runway may allow only fixed values (for example 5 and 10).
2. Aspect ratio and resolution formats.
3. Audio option: hide if Runway does not support it.
4. Estimate in USD with duration-based pricing.

Asked Pradeep for the exact capabilities of gen4.5 and gen4_turbo.

## End-of-day summary

- **Done:** permission matrix (section 3).
- **Not done / blocked:**
- **ETA for remaining:**
