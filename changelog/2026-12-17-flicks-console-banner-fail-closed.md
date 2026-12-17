---
title: Flicks console – SIMULATED banner and fail closed
tags: [feature, fix]
---

- SIMULATED banner on all five console screens while the backend reports simulated mode. Vernon accepted the design.
- Fail closed: if the mode is unknown, there is no banner and Flick it! is hidden, and Generate shows "Generation is unavailable" with Try again / Back to Jobs. A missing permission shows "You do not have access to Generate".
- Local commit `b48b8e519`, 24/24 tests. Not pushed yet (waiting for Write access).
- Details: [Flicks console verification (17 Dec)](@site/docs/tasks/2026-12-17-flicks-console-verification.md).
