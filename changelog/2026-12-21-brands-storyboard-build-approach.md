---
title: Brands Storyboard – build approach agreed
tags: [docs]
---

- The Storyboard is built as separate new code (own components, service and model) on our own branch `feature/brands-storyboard`, so other developers' code is not changed and nothing conflicts.
- Existing services and components are used as they are, never edited; touch points in existing files are listed.
- At the end, when everything is implemented: merge the other developers' work into our branch, remove the old code the Storyboard replaces, switch to the new code, test, then PR.
- The early page shell is stashed.
- Details: [Brands – Storyboard, section 11](@site/docs/tasks/2026-12-18-brands-storyboard.md).
