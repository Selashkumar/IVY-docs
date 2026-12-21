---
title: Brands Storyboard – no UI lag, reusable code
tags: [fix]
---

- Removed getters and method calls from the Storyboard templates; a view model is built once per load.
- OnPush change detection on the page and its section components; the load is unsubscribed on reload and on destroy.
- New shared `formatClock` util (m:ss) for reuse across the app.
- 115 of 115 tests pass.
- Details: [Brands – Storyboard, section 15](@site/docs/tasks/2026-12-18-brands-storyboard.md).
