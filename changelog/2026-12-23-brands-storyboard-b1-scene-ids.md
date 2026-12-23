---
title: Brands Storyboard backend B1 - stills follow their scene id
tags: [feature]
---

- ivy-api storyboard read picks each scene's still by its stable scene id across versions, so edits and reorders keep the right still; old content without ids keeps the previous rule.
- Frames also return `scene_id` and the version their still was drawn from.
- 4 new tests; 571 brands backend tests pass, 3 failures were already on the shared branch (task page section 39).
