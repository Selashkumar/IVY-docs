---
title: Flicks console – buttons follow the server's access answer
tags: [docs]
---

- Pradeep's backend now takes generate from Creations Create and read from Creations View or Create, and `GET /models` returns `access: { canGenerate, canSeeUsage }`.
- The console reads that answer once and one shared service decides Flick it!, Use as input, Same settings again and the Usage link. Generate shows "You do not have access" when the server says no. An older backend falls back to Creations Create.
- Console tests 111/111. Browser check with the TF test user next.
- Details: [Flicks 21 Dec](@site/docs/tasks/2026-12-21-flicks-console.md).
