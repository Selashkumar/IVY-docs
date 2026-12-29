---
title: Flicks console – tested on the combined dev branch
tags: [docs]
---

- Console tested locally in simulated mode against Pradeep's combined dev branch `feature/Flicks-ByteDance-dev-merge` (`3ff362053`): permissions off and on, Generate (simulated image job succeeded), Library and Job detail work.
- Kling is off locally (`AI_GATEWAY_KLING_ENABLED`), so it is not listed; its form is left for Pradeep to check.
- New models need no console change; two backend label gaps reported (missing display names, Kling provider label).
- Local database needed 9 migrations before User Management could save on this branch.
- Job detail: the empty cover now shows the image icon for image jobs (103/103, pushed `4b9ef9fd5`).
- Pradeep fixed the display names and Kling label, and added a simulated Kling stand-in after I found the Kling flag has no effect in simulated mode. Kling form checked in the browser: all match.
- Details: [Flicks 29 Dec](@site/docs/tasks/2026-12-29-flicks-console-dev-merge.md).
