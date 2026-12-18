---
title: Flicks console – capabilities.form approved
tags: [docs]
---

- Proposed one provider-neutral `capabilities.form` block in `/models`, so Kling, WAN and Veo need no console changes. Pradeep agreed the shape; Vernon approved it at 4:59 PM.
- The console will build the Generate form from it and keep today's behaviour as the fallback. Seedance and Runway first.
- A limit that is left out means unknown, not unlimited.
- Console side built against Pradeep's branch: names, prompt limit, durations, ratios per mode, image roles, upload rules, seed and sizes all come from `form`. Browser checked against his branch. Page closes cleanly (calls cancelled, data cleared). Console tests 99/99.
- Details: [Flicks console 18 Dec](@site/docs/tasks/2026-12-18-flicks-console.md).
