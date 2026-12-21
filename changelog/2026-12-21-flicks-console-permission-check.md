---
title: Flicks console – buttons follow Creations Create, like Music
tags: [docs]
---

- Pradeep's backend now takes generate from Creations Create and read from Creations View or Create.
- The console keeps the app permission for its buttons, the same way Music and Video do, so no console change is needed.
- Browser check with the TF test user next.
- Details: [Flicks 21 Dec](@site/docs/tasks/2026-12-21-flicks-console.md).
- Usage link now shows only for users with Creations Create, the same rule as Flick it!. The backend still opens Usage only for admins; asked Pradeep to follow Creations Create too.
- Removed unused console code (two text constants, one Usage field) and the Usage call now stops when the page closes.
- Pradeep opened Usage for Creations Create (own spend) and removed the access field from /models; the console's Usage no-access text now says Creations Create is needed.
- Console change committed and the console branch pushed (tip d5d5cfc1f).
