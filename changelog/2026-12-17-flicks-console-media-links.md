---
title: Flicks console – media links renew without a reload
tags: [feature, fix]
---

- Media links renew a minute before they expire, without a page reload; a renewed video keeps its position.
- Bounded retries (at most 2), then "Try again"; refused access shows "You no longer have access to this result."
- Library requests a card's link only when the card scrolls into view.
- Fixed in browser testing: failed previews broke the Library card layout, and a renewed video jumped back to 0:00.
- Tests 47/47. Local commit `087fa830e`, not pushed yet (waiting for Write access).
- Details: [Flicks console verification (17 Dec)](@site/docs/tasks/2026-12-17-flicks-console-verification.md).
