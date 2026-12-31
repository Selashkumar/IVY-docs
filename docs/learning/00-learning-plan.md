---
title: Learning plan (whole project)
sidebar_position: 0
---

# Learning plan: the whole IVY Amplify project

**Goal:** understand the full project: architecture, flow, technologies, features, concepts and code, and the **why** behind each one. One lesson a day. Each lesson gets its own page in this section.

Made on 31 Dec 2026 from `ivy-app` (branch `feature/brands-storyboard-done-click`) and `ivy-api`.

Contents:
1. How each daily lesson works
2. The project in one picture
3. Technology list
4. The lesson plan (46 lessons, 10 modules)
5. Coverage map: every folder → its lesson, so nothing is missed
6. Progress

---

## 1. How each daily lesson works

Every lesson page (`docs/learning/NN-topic.md`) has the same parts:

| Part | What it gives you |
| ---- | ----------------- |
| **Goal** | What you will understand by the end |
| **Where in the code** | The exact files and folders, in both repos |
| **How it flows** | Step by step: user click → front end → API → database / queue / outside service → back |
| **Code walk** | Small real pieces of the code, explained line by line |
| **Why questions** | "Why is it built this way?" with answers taken from the code and its comments |
| **Try it** | Something small to do yourself: run it, add a log, find a file |
| **Check yourself** | 3 to 5 questions to answer without looking |
| **Words to know** | New terms from the lesson |

Rules for the lessons:
1. Facts come from reading the code, not guessing. If something is unclear, it goes in the lesson as an open question.
2. Read only. No code is changed in `ivy-app` or `ivy-api` for a lesson.
3. One lesson per day. Each day also gets a changelog entry.

---

## 2. The project in one picture

```
                    Users: artists, labels, sub-labels, creators/influencers,
                           brands, IVY staff (CMS admin, approvers, support)
                                           │
              ┌────────────────────────────┴───────────────────────────┐
              │                                                        │
   marketing_website (static, SEO)                  ivy-app  (Angular 21 single-page app)
   about / pricing / artists / labels                 /            → user area  (users/*)
                                                      /cms         → staff area (admin/*)
                                                      │  HTTP + Firebase token (interceptor)
                                                      ▼
                                   nginx  →  ivy-api  (Node 24, Express 4, run by pm2)
                                   routers → middleware → controllers → services
                                                      │
     ┌──────────────┬──────────────┬─────────────┬────┴─────────┬──────────────┬───────────────┐
     ▼              ▼              ▼             ▼              ▼              ▼               ▼
   MySQL         Redis         Elastic-      Google Cloud     BigQuery      Firebase       Sentry
  (Sequelize)  cache, Bull     search        Storage (media)  (analytics)   Auth / Admin   (errors)
               queues, crons,  (search)
               rate limits
                                                      │
                     Outside services: FUGA (music delivery to stores, sales),
                     YouTube / Content ID, TikTok, Instagram, Facebook,
                     OpenAI, AI video providers (Runway, Kling, ByteDance Seedance),
                     email (SMTP send, IMAP read)
```

Main products inside the one app:
1. **Music distribution**: upload songs, albums and EPs, approve them, deliver them to stores through FUGA.
2. **Video / YouTube**: upload videos to YouTube, Content ID, YouTube CMS requests.
3. **Analytics and revenue**: streams, stores, countries, earnings, statements.
4. **Clips**: short videos made from songs, published to YouTube, TikTok, Instagram and Facebook.
5. **Popit**: song cuts, moods and smart search.
6. **AI songs and Spark**: AI song studio, derivatives, dubs, lyrics.
7. **Flicks**: AI video generation through the AI gateway.
8. **Brands**: brand campaigns, concepts, creators, credits, storyboard.
9. **Admin CMS and support**: staff tools, user scope, ISRC, YouTube CMS, tickets, cron jobs.

---

## 3. Technology list

### Front end (`ivy-app`)
| Technology | Used for | Lesson |
| ---------- | -------- | ------ |
| Angular 21 (standalone components, `app.config.ts`) | The whole app | 4 |
| Angular Router (lazy `loadChildren`, guards) | Pages and access | 5, 6 |
| RxJS 7 | Data streams, state services | 10 |
| HttpClient + interceptor | API calls, token, errors | 7 |
| Firebase JS SDK | Sign-in and ID tokens | 8 |
| ngx-cookie-service | Legacy token and user info in cookies | 8 |
| idb (IndexedDB) | Browser cache, upload state | 10 |
| Angular Material 21 + CDK (menu, table, drag-drop, datepicker) | UI parts | 12 |
| Bootstrap 4, custom M3 theme (SCSS) | Layout and styles | 12 |
| Highcharts, ApexCharts, countup.js | Charts and number animation | 12 |
| wavesurfer.js, lottie-web, sortablejs | Audio waveform, animations, drag sorting | 12 |
| socket.io-client | Installed but not used by any code (Lesson 2) | 22 |
| Sentry Angular | Error tracking | 45 |
| moment / moment-timezone, lodash, uuid, xlsx, fflate | Dates, helpers, ids, Excel, zip | 12 |
| Karma + Jasmine | Unit tests | 13 |

### Back end (`ivy-api`)
| Technology | Used for | Lesson |
| ---------- | -------- | ------ |
| Node 24, Express 4 | The API server | 14 |
| helmet, cors, express-rate-limit (+ Redis store) | Security and limits | 16, 23 |
| jsonwebtoken, bcryptjs, firebase-admin | Legacy JWT, passwords, Firebase token check | 16 |
| express-validator, joi, yup | Request checks | 16 |
| multer, express-fileupload | File uploads | 16, 21 |
| Sequelize 6, sequelize-cli, mysql2, mariadb | Database models, migrations, queries | 17 |
| Redis (ioredis, redis), Bull | Cache, queues, cron schedules | 18, 19 |
| cron, node-cron | Timed jobs | 19 |
| @elastic/elasticsearch | Search | 20 |
| @google-cloud/storage, BigQuery, Secret Manager | Files, analytics data, secrets | 21, 32, 23 |
| ffmpeg / ffprobe (fluent-ffmpeg), sharp, puppeteer | Audio/video, images, rendering | 21, 34 |
| socket.io | Installed but not used by any code (Lesson 2) | 22 |
| nodemailer, imapflow, mailparser | Send and read email | 22, 42 |
| googleapis | YouTube, Google APIs | 30 |
| openai | AI text features | 36 |
| exceljs, csv tools, archiver, jszip, pdf-parse, mammoth | Files in and out | 27, 33 |
| ulid | Sortable unique ids | 44 |
| Sentry Node | Errors and profiling | 45 |
| pm2 | Running and reloading the server | 23 |
| Jest + supertest | Tests | 24 |

---

## 4. The lesson plan

Order: big picture first, then the base layers (front end, back end), then each product, then cross-cutting topics. Lessons marked ★ connect to work you already did; their pages will link to your feature and task pages.

### Module 0: Big picture
| # | Lesson | Main why questions |
| - | ------ | ------------------ |
| 1 | What IVY Amplify is: products, user types, the 3 code bases | Why one app for so many products? Why is the marketing site separate? |
| 2 | System architecture: every box in the picture above and how they talk | Why Redis and MySQL both? Why queues instead of doing work in the request? |
| 3 | Dev setup and workflow: running both repos, environments, branches (main, dev, stage, brands/\*), PRs, tests | Why is `environment.ts` never committed? Why merge through PRs only? |

### Module 1: Front end base (`ivy-app`)
| # | Lesson | Main why questions |
| - | ------ | ------------------ |
| 4 | Start-up: `main.ts`, `app.config.ts`, providers, Sentry error handler, app initializer | Why standalone and no `AppModule`? |
| 5 | Routing: `app.routes.ts`, `users/user/user.routes.ts`, `admin.routes.ts`, lazy loading, `constants/routes.ts`, ULID routes, not-found page | Why lazy load? Why route constants instead of strings? |
| 6 | Route guards: all 17 in `route-gaurd/` and what each protects | Why both functional and class guards? |
| 7 | HTTP layer: `interceptor.interceptor.ts`, `common-service.service.ts`, `api-origin.util.ts`, HTTP context tokens, error report | Why wait for Firebase before every request? Why log out only once? |
| 8 | Sign-in and session: `login/*`, Firebase auth service, cookies, `SessionService`, sign-up, verify email, multi-user | Why move from JWT to Firebase? |
| 9 | Permissions and access: `permissions.service`, limited access, label switch, section permissions | Why permissions from the app and not new API flags? |
| 10 | State: RxJS state services (clips, lists, music list), IndexedDB, content cache | Why services and no NgRx? |
| 11 | Speed patterns: OnPush, view models, no template getters, unsubscribe, bundle size ★ | Why do template getters cause lag? |
| 12 | Shared UI: `components/`, `newcomponents/`, pipes, directives, theme, charts, `UI_GUIDELINES.md` ★ inventory | Why hand-built dialogs instead of Material dialog? |
| 13 | Front end tests: Karma, Jasmine, spec patterns | Why test services and utils most? |

### Module 2: Back end base (`ivy-api`)
| # | Lesson | Main why questions |
| - | ------ | ------------------ |
| 14 | Start-up: `instrument.js`, `app.js` order (helmet, trust proxy, CORS, body limits, logger, health, routes, error handler, socket) | Why does the order of `app.use` matter? |
| 15 | Layers: router → controller → service → dbService / model. One endpoint traced end to end | Why split controller and service? |
| 16 | Middleware: `tokenAuthenticate`, `firebaseAuth`, `cmsAuthenticate`, all `require*` checks, product/video access, rate limits, validation, uploads, cache, error handler | Why check access in middleware and not in the controller? |
| 17 | Database: Sequelize models (`src/model`), 450 migrations, raw SQL, transactions, relations | Why migrations? When raw SQL over the ORM? |
| 18 | Redis and Bull: cache, the 12 queues in `src/queues`, job retries | Why does a queue survive a server restart? |
| 19 | Cron system: `cronRegistry`, `cron_job_settings`, about 30 crons, admin cron pages | Why switch crons from a page instead of code? |
| 20 | Elasticsearch: index managers, mappings, `esSyncService` | Why search in Elasticsearch and not MySQL `LIKE`? |
| 21 | Files and media: Google Cloud Storage, `uploads/`, ffmpeg, sharp, puppeteer, zip tools | Why signed URLs? Why process media in a queue? |
| 22 | Status updates and messages: polling with timers, notifications, FCM push, email send and read, Firebase Admin | Why polling and not sockets (socket.io is installed but unused)? |
| 23 | Security and running in production: helmet, secrets, `environmentGuard`, pm2, nginx, deploy, runbooks in `ivy-api/docs` | Why `trust proxy`? Why pm2 reload, not restart? |
| 24 | Back end tests: Jest, supertest, `__tests__` folders | Why mocks for outside services? |

### Module 3: Music distribution
| # | Lesson | Main why questions |
| - | ------ | ------------------ |
| 25 | Music upload: `amplify/*` steps and `users/music` → `musicUpload` API → approval (dual approval) → FUGA delivery (`src/fuga`, DDEX queue, delivery guard) → store status, takedown | Why two approvers? Why a delivery guard? |
| 26 | ISRC and UPC codes: `codeAllocator`, `isrcService`, UPC duplicate check, ISRC reconcile cron, admin ISRC page | Why must codes be unique and checked again later? |
| 27 | Bulk upload: `users/bulk-upload` (bu steps) → `bulkUploadQueue`, CSV/Excel, `BulkUpload/`, bulk import redesign | Why a queue for bulk? |
| 28 | Catalogue: products, assets, artists, labels, sub-labels, organisations, multi-user, label switch | Why ULIDs for assets? |
| 29 | Music library and details: details pages, music search, languages, genres, store listing | Why one details API for album, single, EP and video? |

### Module 4: Video and YouTube
| # | Lesson | Main why questions |
| - | ------ | ------------------ |
| 30 | Video upload: `users/youtube-upload` and `users/video` steps → video queues → YouTube upload, OAuth tokens | Why keep YouTube tokens on the server? |
| 31 | Content ID and YouTube CMS: content owner routes, admin YouTube CMS requests, access, files, history | Why a request and approve flow? |

### Module 5: Analytics and revenue
| # | Lesson | Main why questions |
| - | ------ | ------------------ |
| 32 | Analytics: FUGA analytics, store analytics, BigQuery, dashboards, `analytics-view`, marketing insights and opportunity score | Why build summary tables instead of querying raw data each time? |
| 33 | Revenue: revenue statements, `revenue*` pages, rollups (music, video, clips), earnings admin, my earnings, reports, YouTube sales and CMS revenue import, sync scripts | Why monthly rollups? |

### Module 6: Creator tools
| # | Lesson | Main why questions |
| - | ------ | ------------------ |
| 34 | Clips: editor, timeline, text and image overlays, ffmpeg mix, publish to 4 platforms, token refresh, daily caps, schedule, `clips-state` | Why render on the server? Why daily caps? |
| 35 | Popit: cuts, moods, smart search, similar songs, track streams sync | Why a separate "clips and popit only" guard? |
| 36 | AI songs and Spark: AI song studio, ACR check queue, Spark pipeline, derivatives, dubs, lyrics, audio tagger, prompts | Why check AI songs with ACR? |
| 37 | AI gateway and Flicks: `src/ai-gateway` (registry, providers, jobs, cost, lease heartbeat, policy) and the Flick page ★ | Why one gateway in front of many AI providers? |

### Module 7: Brands
| # | Lesson | Main why questions |
| - | ------ | ------------------ |
| 38 | Brand campaigns: account, campaign workflow steps 1–4, concepts queue, share pages | Why a workflow state machine? |
| 39 | Creators and influencers: recommender, creator uploads, POC access, connected creators and brands, creator onboarding | Why separate creator and brand logins? |
| 40 | Credits: wallet, quote → confirm → reserve → settle, packages, pricing, credit history | Why reserve before charging? |
| 41 | Storyboard, music cut and voices ★ | Why reuse Flicks parts? |

### Module 8: Staff tools and outside pages
| # | Lesson | Main why questions |
| - | ------ | ------------------ |
| 42 | Admin CMS: `admin/*` (dashboard, users, scope, documents, revenue, credit requests, success, page loader) and `cms/` | Why a separate `/cms` area with its own guard? |
| 43 | Support: tickets, CMS support, inbound email cron, ticket rate limit | Why read support email by IMAP? |
| 44 | Marketing site and settings: `marketing_website`, `marketingSite` API, account and settings pages, page speed audit | Why a pre-built static site? |

### Module 9: Cross-cutting and review
| # | Lesson | Main why questions |
| - | ------ | ------------------ |
| 45 | IDs, errors and tracking: ULID migration, Sentry front and back, error report flow | Why ULID over auto-increment ids? |
| 46 | Review: trace 3 full flows end to end (sign-in, song upload to store, brand campaign to video) and a final quiz | |

---

## 5. Coverage map

Every top-level folder is listed with the lesson that covers it. When a lesson is done, its folders count as learned.

### `ivy-app/src/app`
| Folder | Lesson |
| ------ | ------ |
| `app.config.ts`, `main.ts`, `app.component.*` | 4 |
| `app.routes.ts`, `constants/`, `ulid/` | 5 |
| `route-gaurd/` | 6 |
| `interceptor.interceptor.ts`, `shared/api/common-service.service.ts`, `shared/http-error-report.util.ts` | 7 |
| `login/`, `shared/api/firebase-auth.service.ts`, `shared/session.service.ts` | 8 |
| `shared/api/permissions.service.ts`, `limited-access.service.ts`, `shared/label-switch.service.ts` | 9 |
| `shared/*-state.service.ts`, `shared/indexed-db.service.ts`, `content-cache.service.ts` | 10 |
| `components/`, `users/components/`, `users/common/`, `shared/common/`, `shared/directives/`, pipes, `styles/`, `core/services/theme.service.ts`, `fade-in-on-scroll.directive.ts` | 12 |
| `amplify/` (asset, product, common, distribution) | 25 |
| `users/music`, `users/user`, `users/Detials-page`, `users/product-details` | 25, 29 |
| `users/bulk-upload` | 27 |
| `users/labels`, `users/account` | 28, 44 |
| `users/music-search`, `users/languages`, `users/store-listing`, `users/stores-data` | 29 |
| `users/youtube-upload`, `users/video` | 30 |
| `admin/a-youtube-cms*` | 31 |
| `users/dashboard`, `users/new-dashboard`, `users/analytics-view`, `components/analytics`, `components/chart`, `components/heat-map` | 32 |
| `users/revenue*` (6 folders), `users/reports`, `admin/a-revenue` | 33 |
| `users/clips`, `shared/clip-*.util.ts`, `shared/clips-state.service.ts` | 34 |
| `users/popit`, `users/popit-detail`, `users/popit-mood-list` | 35 |
| `users/ai-song-*` (3 folders), `users/spark` | 36 |
| `users/flick` | 37 |
| `users/brands` (campaigns, steps, share, concepts) | 38 |
| `users/brands/brand-creator-upload`, `enriched-profile*`, `users/creator-onboarding` | 39 |
| `users/brands/credit-*`, `components/credit-confirm`, `admin/a-credit-requests` | 40 |
| `users/brands/brand-storyboard`, `brand-music-cut`, `shared/scenes` | 41 |
| `admin/` (rest), `cms/`, `users/cron-job-list`, `users/cron-job-runs` | 42, 19 |
| `users/support`, `admin/a-support` | 43 |
| `users/settings`, `marketing_website/` | 44 |
| `admin/a-isrc` | 26 |
| `components/calendar`, `components/search`, `components/table`, `components/loader` | 12 |

### `ivy-api`
| Folder or file | Lesson |
| -------------- | ------ |
| `app.js`, `instrument.js`, `appEnv.js`, `config/` | 14 |
| `src/router`, `src/controller`, `src/service`, `src/dbService` (layer idea) | 15 |
| `src/_middleware` | 16 |
| `src/model`, `models/`, `migrations/`, `src/service/relations` | 17 |
| `src/redis`, `src/queues`, `src/service/cache` | 18 |
| `src/service/cron`, `cronJob.js`, cron job route and controller | 19 |
| `src/elasticsearch` | 20 |
| `src/service/gcsAssetUpload`, `uploads/`, `userDocuments/` | 21 |
| notification route, `emailService.js` | 22 |
| `deploy/`, `ecosystem.config.js`, `env.example`, `docs/` runbooks, `environmentGuard.js`, `src/ai-gateway/secrets` | 23 |
| `__tests__/`, `jest.config.js` | 24 |
| `src/fuga`, `src/service/music`, `musicUpload`, `assetApproval*`, `fugaDelivery*`, `deliveryStatusService.js`, `takedownService.js`, `DUAL_APPROVAL_WORKFLOW.md` | 25 |
| `codeAllocator.js`, `isrcService.js`, `upcDuplicateCheck.js` | 26 |
| `BulkUpload/`, `bulkImport.js`, `csv_upload/`, `src/importCsv`, `bulkUpload`, `bulkMusicStores`, `bulkSample_files` | 27 |
| products, product list, assets, artists, labels, `multiUser`, people routes | 28 |
| details, genre, trends, local, miscellaneous, tags, `popitSearch`, `similarSongsIndex.js` | 29, 35 |
| `src/controller/video`, `src/service/video`, `src/router/youtube`, `src/service/youtube` | 30, 31 |
| `src/service/youtubeDB`, `youtubeSalesUpload`, `ytRevenuePublicRoute.js` | 31, 33 |
| `src/controller/analytics`, `fugaAnalytics*`, `StoreAnalyticsService.js`, `fugaStoreStreams`, `src/service/dashboard`, `src/config/dashboards`, `marketingInsights*`, `marketingIntelligence`, `socialViews`, `tier2`, `tier3` | 32 |
| `RevenueStatements/`, `src/service/revenue`, `revenue*Service.js`, `src/service/earnings`, `rebuild-all-annual.js`, `rb172.js`, `scripts/` sync jobs | 33 |
| `src/service/clip`, `clipAnalytics`, `clip-generator/`, clip queues | 34 |
| `popitCut`, popit controllers | 35 |
| `src/service/aiSong`, `spark*`, `audio-tagger/`, `audioInsights`, `prompts/`, `SPARK-PIPELINE.md`, `handover_docs/` | 36 |
| `src/ai-gateway`, `flickController.js`, `flickVideoService.js` | 37 |
| `src/service/brands`, `src/router/brands`, `src/controller/brands` | 38–41 |
| `src/service/creators`, `src/router/creators` | 39 |
| `src/service/credits` | 40 |
| `cmsUser*`, `earningsAdmin*`, `src/runScript`, `src/data` | 42 |
| `src/service/support`, `src/router/support` | 43 |
| `src/service/marketingSite`, `foundeeLive_Links`, `selfRegisterService.js`, `loginEventService.js` | 44, 8 |
| `versionService.js`, `healthRoute.js` | 23 |

---

## 6. Progress

| # | Lesson | Status | Page |
| - | ------ | ------ | ---- |
| 1 | What IVY Amplify is | Done, 31 Dec 2026 | [Lesson 1](./01-what-ivy-amplify-is.md) |
| 2 | System architecture | Done, 31 Dec 2026 | [Lesson 2](./02-system-architecture.md) |
| 3 | Dev setup and workflow | Next | |
| 4–46 | (see the plan above) | Not started | |
