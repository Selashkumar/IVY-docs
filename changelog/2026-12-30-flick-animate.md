---
title: Flick step 3 Animate – price and start in the console (part 1)
tags: [docs]
---

- Pradeep answered the open questions: each scene's clip in step 4, Animate per scene plus Animate all with a total price first, test at 480p / 5 s on `seedance-2.6-flash` with `adaptive`, no `labelId`, no tag.
- Found two earlier unmerged Flick branches (Pradeep's `feature/seedance-flick`, Shanmugam's `feature/flick-ai-video`); Pradeep: build on the demo with the gateway now, real Flick page is phase 2.
- Rule: Flicks work is built in the `/ai-gateway` console and swapped into the Flick page at the end. The first version on the Flick page was taken out (stashed).
- Part 1 built on `feature/flick-animate`: new console screen **Animate scenes** (`/ai-gateway/animate`) with the 3 demo scenes, Animate / Animate all, a price popup and Confirm; one small Flick gateway service with one settings block; a scene-still reader (base64, shrink to a 1280 px jpeg when needed). 144/144 tests, build OK. Browser test to do.
- Details: [Flick animate 30 Dec](@site/docs/tasks/2026-12-30-flick-animate.md).
- Animate scenes part 2 browser-tested; part 3 built: a Preview that plays the ready clips one after another (the Flick step 4 preview), uncommitted.
- Animate scenes part 3 (Preview) browser-tested.
