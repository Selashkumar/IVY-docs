---
title: Flicks console – create buttons follow the create permission
tags: [feature, fix]
---

- "Use as input" (Library) and "Same settings again" (Job detail) now show only with the Creations "Create" permission, the same rule as Flick it! and Music's Add Music.
- Details, Back to Jobs and Open stay visible to everyone. The server still refuses generation without the gateway generator role.
- 4 UI tests (2 fail on the old code). Whole branch 51/51. Not pushed yet (waiting for Write access).
- Found that Flicks permissions do not work like Music and Video (backend design). Report with options and questions for Pradeep and Vernon: [Flicks console permissions compared with Music](https://claude.ai/artifact/XVtYmBcmNYn5Yg58tNohj3).
- Details: [Flicks console verification (17 Dec)](@site/docs/tasks/2026-12-17-flicks-console-verification.md).
