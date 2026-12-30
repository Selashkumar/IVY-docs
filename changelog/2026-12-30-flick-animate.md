---
title: Flick step 3 Animate – price and start (part 1)
tags: [docs]
---

- Pradeep answered the open questions: each scene's clip in step 4, Animate per scene plus Animate all with a total price first, test at 480p / 5 s on `seedance-2.6-flash` with `adaptive`, no `labelId`, no tag.
- Found two earlier unmerged Flick branches (Pradeep's `feature/seedance-flick`, Shanmugam's `feature/flick-ai-video`); Pradeep: build on the console branch's demo page with the gateway now, real Flick page is phase 2.
- Part 1 built on `feature/flick-animate`: one small Flick gateway service with one settings block, a scene-still reader (base64, shrink to a 1280 px jpeg when needed), and step 3's Animate / Animate all with a price popup and Confirm. 134/134 tests, build OK. Browser test to do.
- Details: [Flick animate 30 Dec](@site/docs/tasks/2026-12-30-flick-animate.md).
