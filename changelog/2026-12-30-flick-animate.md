---
title: Flick step 3 Animate – built in the console, pushed, PR into dev
tags: [docs]
---

- Pradeep answered the open questions: each scene's clip in step 4, Animate per scene plus Animate all with a total price first, test at 480p / 5 s on `seedance-2.6-flash` with `adaptive`, no `labelId`, no tag. Build on the console branch with the gateway; the real Flick page is phase 2.
- Rule: Flicks work is built in the `/ai-gateway` console and swapped into the Flick page at the end. The first version on the Flick page was taken out (stashed).
- Console branch updated from dev (merge, no conflicts).
- New console screen **Animate scenes** (`/ai-gateway/animate`), browser-tested in simulated mode:
  1. Price popup with each scene's price and the total; the still sent as the first frame (shrunk to a 1280 px jpeg when needed); one small Flick gateway service with one settings block.
  2. Each clip followed every 10 s: Waiting, Animating, Ready, Failed, Being checked; "2 of 3 ready"; Try again with a new key; network resend with the same key; usage against the budget.
  3. Preview that plays the ready clips one after another (the Flick step 4 preview).
- Tests: console and Flick 168/168; full suite has only the failures dev already has. Pushed; PR [ivy-app #1733](https://github.com/IVY-Amplify/ivy-app/pull/1733) into dev, review asked in the Flicks group.
- Open: first real run (one scene) after merge; the 10 starts per hour limit for real Flick use (to ask Pradeep); move into the Flick page later.
- After the merge, Animate on dev failed with "Choose a label." (several gateway labels, no labelId sent). Fix built: Animate uses the label chosen in the app's top-left selector and shows the label's name (never its id); a switch keeps the screen and closes an open price; a refused label shows a clear message. Full-flow test added; 184/184 console and Flick tests. Goes to dev through a reviewed PR.
- Details: [Flick animate 30 Dec](@site/docs/tasks/2026-12-30-flick-animate.md).
- 31 Dec: the test scenes showed a man, which the video model refused ("declined by the content rules", no cost). Replaced with three person-free stills shipped with the app and prompts that describe only place, camera and motion; no storage access needed. Console and Flick tests 188/188. On `feature/Flicks-animate-test-scenes`, goes to dev through a PR.
