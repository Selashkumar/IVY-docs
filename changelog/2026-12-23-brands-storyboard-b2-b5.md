---
title: Brands Storyboard backend B2-B5 - still price, regenerate one scene, keep old still, undo
tags: [feature]
---

- `storyboard_image` quote; paid one-scene regenerate with the user's note in the prompt, charged once per confirmation and refunded on failure.
- The last good still stays on screen while a scene is redrawn or after a failure; Undo brings back the previous still (no refund), with a new `undone_at` column.
- 15 new tests, 587 brands tests pass (same 3 old failures). Task page section 42.
