---
title: Bundle optimization, step 1
---

# Bundle optimization, step 1

**Date:** 2026-12-15 · **Branch:** `perf/bundle-optimization` (ivy-app) · **PR:** not opened yet · **Area:** build / performance

## Problem

The app downloaded too much JavaScript at startup and built slowly.

- The initial bundle was **2.43 MB raw / 517 KB transferred**, over the app's own 2 MB budget.
- ApexCharts loaded twice: once as a global script (600 KB) and once through `ng-apexcharts`.
- The app still used the old webpack `browser` builder.
- `users/user/user.routes.ts` imports 495 components eagerly, which makes one **6 MB** lazy chunk. The `''` route loads it, so even the login page downloads it. This step leaves it as is.

## What I changed

1. Moved to the esbuild `@angular/build:application` builder (`ng update @angular/cli --name use-application-builder`).
2. Kept the output folder flat (`outputPath.browser: ""`), so `deploy.yml` and `scripts/deploy-frontend.sh` still find `dist/icon-amplify/index.html`.
3. Removed `node_modules/apexcharts/dist/apexcharts.min.js` from `scripts[]` in `angular.json`.
4. Changed 16 files from `import * as moment from 'moment(-timezone)'` to `import moment from ...`. Under esbuild, the namespace form fails to compile and would crash at runtime.

## Result

| | Before | After |
|---|---|---|
| Initial raw | 2.43 MB | 1.56 MB |
| Initial transferred | 517 KB | 342 KB (−34%) |
| Global `scripts` bundle | 603 KB | 32 KB |
| Production build time | 73 s | 33 s |
| Initial budget (2 MB) | fails | passes |

## How to check it

- Run `npm run build`: it passes, and the output lands in `dist/icon-amplify/`.
- Serve the build: the sign-in page renders with no console errors (checked in headless Chrome).
- Still to test by hand while logged in: the ApexCharts and Highcharts screens, and the date/timezone screens that use moment (asset steps, album/EP forms, clips distribution, YouTube upload, datetime picker).

## Known, harmless warning

"21 rules skipped due to selector errors": the `keyframes` mixin in `src/assets/base/_mixins.scss` emits `@-ms-keyframes` and `@-o-keyframes`, which no browser supports. The minifier drops those copies, and the standard `@keyframes` remain.

## Next steps

Moved to [Pending](../pending.md), section 3.
