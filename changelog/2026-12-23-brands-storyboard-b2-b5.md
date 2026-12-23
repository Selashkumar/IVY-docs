---
title: Brands Storyboard backend B2-B5 - still price, regenerate one scene, keep old still, undo
tags: [feature]
---

- `storyboard_image` quote; paid one-scene regenerate with the user's note in the prompt, charged once per confirmation and refunded on failure.
- The last good still stays on screen while a scene is redrawn or after a failure; Undo brings back the previous still (no refund), with a new `undone_at` column.
- 15 new tests, 587 brands tests pass (same 3 old failures). Task page section 42.
- Review fixes: no double refunds or double draws under retries and races, no free still after a timeout, stills kept after Refine and Save, opening image follows scene 1; new `refunded_at` / `idempotency_key` columns. 602 tests pass (section 43).
