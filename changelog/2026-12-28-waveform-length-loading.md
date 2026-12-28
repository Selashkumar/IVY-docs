---
title: Waveform loading line, wave kept per file, test voices
tags: [feature]
---

- While a file is read the wave is a flat line under the Clips editor's loading shimmer, so a changed song never shows a wave that isn't its own. Task page sections 66 and 68.
- The wave is kept per file (not per signed link), in memory and in the browser's storage, so a song already seen draws at once on later visits. Section 66.1.
- The wave stays the Clips peak drawing for every length (the by-length drawing was tried and removed). Section 66.1.
- A song mastered so loud that its drawn peaks sit near the maximum draws averaged spikes (each point the mean loudness under it) instead of one block; every other file keeps the Clips peaks. Sections 66.2 and 70.
- Test seed script: a `voices` command adds test voices for the voice picker. Section 66.
