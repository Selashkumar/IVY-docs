---
title: Flicks console – Library loads with 2 calls per page
tags: [docs]
---

- Checked Pradeep's Library batch branch: his tests 489/489, and 14/14 checks against my real local database (label isolation included).
- Console Library now uses `GET /jobs?include=assets` and one `POST /assets/urls` for the cards in view: about 25 calls per page before, 2 after.
- "Missing" assets show as no access, same as before. Falls back to the old calls on a backend without the change.
- 10 new tests, console tests 61/61. Browser request count still to do.
- Details: [Flicks console 18 Dec](@site/docs/tasks/2026-12-18-flicks-console.md).
