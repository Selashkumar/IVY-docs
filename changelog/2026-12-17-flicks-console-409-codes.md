---
title: Flicks console – the five 409 codes on Generate
tags: [feature, fix]
---

- Generate handles BUDGET_EXCEEDED, RECONCILIATION_REQUIRED, IDEMPOTENCY_CONFLICT, ESTIMATE_REQUIRED and ESTIMATE_STALE. Blocking codes disable the button with one message that stays on both steps; the others get a fresh estimate. Every error carries a reference id.
- Fixed: the blocking message showed twice and disappeared after Back.
- 7 UI tests render the real screen in Chrome (37/37). Local commit `71187d719`, not pushed yet.
- Details: [Flicks console verification (17 Dec)](@site/docs/tasks/2026-12-17-flicks-console-verification.md).
