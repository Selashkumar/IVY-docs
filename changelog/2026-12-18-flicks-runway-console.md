---
title: Flicks console – Runway models on Generate
tags: [docs]
---

- Image roles for video models now come from their capabilities: Runway first frame only, Seedance all three. Image models unchanged.
- gen4-turbo: "first frame required", Continue blocked until a first frame is added.
- Use as input goes in as the first frame for Runway, as a reference for Seedance.
- From Pradeep's branch: prompt stays required (gateway rule); per-second price comes from `/estimate`. Found a ratio gap for gen4.5 text-only.
- Only one first frame and one last frame per job, said before the estimate (found in the browser check).
- 13 new tests, console tests 78/78. Browser check and provider grouping pending.
- Details: [Flicks console 18 Dec](@site/docs/tasks/2026-12-18-flicks-console.md).
