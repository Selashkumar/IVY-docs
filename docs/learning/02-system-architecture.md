---
title: "Lesson 2: System architecture"
sidebar_position: 2
---

# Lesson 2: System architecture

**Date:** 31 Dec 2026 · **Module 0: Big picture** · Read from `ivy-app` and `ivy-api` (`app.js`, `ecosystem.config.js`, `src/config/db.js`, `src/redis/`, `src/queues/`, `.github/workflows/`, `docs/GCP_INFRASTRUCTURE_STATUS.md`, `docs/CUTOVER_RUNBOOK.md`).

## Goal

By the end you can:
1. Draw every box of the system and say what each one does.
2. Say how a request travels from the browser to the database and back.
3. Say why each piece is there: MySQL, Redis, Bull queues, Elasticsearch, Cloud Storage, Firebase, Sentry, pm2, nginx.
4. Say what happens when the API starts and when it stops.

---

## 1. The full picture

```
 Browser
 ├── marketing_website (static)  ← logged-out visitors
 └── ivy-app (Angular 21 SPA)    ← signed-in users
        │  HTTPS, JSON, "Authorization: Bearer <Firebase ID token>"
        ▼
 ┌──────────────── GCP VM (app server) ────────────────┐
 │ nginx  ── serves the built Angular app at /          │
 │        ── proxies API calls to :4000                 │
 │                                                      │
 │ pm2 (cluster mode, 2 instances of app.js)            │
 │   instance 0: HTTP + crons + background workers      │
 │   instance 1: HTTP only                              │
 │                                                      │
 │ Redis (local) ── cache, Bull queues, locks, limits   │
 └──────────────────────────────────────────────────────┘
        │                │                  │
        ▼                ▼                  ▼
  Cloud SQL         Elasticsearch       Google Cloud Storage
  MySQL 8.4         7.17 (own VM)       (audio, video, images,
  (Sequelize)       search indices       statements, uploads)
        │
        ▼  outside services, called by the API only
  FUGA (music delivery + sales) · YouTube Data/Analytics/Partner (Content ID)
  TikTok · Instagram · Facebook · Firebase (auth + push) · OpenAI · ElevenLabs
  Stability AI · Bright Data · GS1 DataKart (UPC codes) · exchange rates
  AI video: BytePlus/ByteDance, Runway, Kling (AI gateway, Flicks branches)
  AI music GPU service (HeartMuLa / ACE-Step) · Sentry (errors, both sides)
```

The numbers come from `docs/GCP_INFRASTRUCTURE_STATUS.md` (checked against GCP on 4 Sep 2026): Cloud SQL `ivy-amplify-mysql-prod` (MySQL 8.4, high availability across 2 zones, SSL required, daily backups), the app VM (2 vCPU / 8 GB), and a separate small VM for Elasticsearch 7.17.

**History:** production used to run on a Cloudways server with MariaDB. `docs/CUTOVER_RUNBOOK.md` plans the move to GCP for 14 Sep 2026. Today both repos have `.github/workflows/deploy-gcp-prod.yml`, which deploys to GCP when `main` changes.

---

## 2. Each box and why it is there

### The front end: Angular single-page app
- Built once (`npm run build`) into static files. nginx serves them.
- Runs fully in the browser; talks to the API only through HTTP calls.
- **Why:** after the first load, moving between pages needs no full page reload, only data. Lazy loading keeps the first load small (Lesson 5).

### nginx
- Serves the Angular files and the marketing site, and passes API requests to Node on port 4000.
- Handles HTTPS (Certbot certificates).
- **Why:** nginx is very fast at static files and TLS, so Node only does API work. It is also the single public entry point.

### Express API on Node 24 (`app.js`)
- One Express app with 61 route groups mounted in `app.js` (`/user`, `/product`, `/music-upload`, `/brands/campaigns`, `/clips` ...).
- Pattern: router → middleware → controller → service → database (Lesson 15).

### pm2 in cluster mode (`ecosystem.config.js`)
```js
name: 'icon-api', script: 'app.js',
exec_mode: 'cluster', instances: 2,
max_memory_restart: '2G',
wait_ready: true, listen_timeout: 120000, kill_timeout: 90000,
```
- **2 copies** of the API run at once and share port 4000.
- **Why 2:** Node runs your JavaScript on one thread. Two processes use two CPU cores, and while one reloads, the other keeps serving requests.
- `wait_ready: true` + `process.send("ready")` in `app.js`: pm2 waits until the new copy says "ready" before it stops the old one. That gives **zero-downtime deploys**.
- `max_memory_restart: '2G'`: a copy that leaks memory is restarted on its own.

Only **instance 0** runs crons and background workers:
```js
const cronWorker = (process.env.NODE_APP_INSTANCE ?? "0") === "0";
```
**Why:** if both copies ran the crons, every job would run twice: double FUGA calls, double emails, double imports.

### MySQL on Cloud SQL, through Sequelize
- The main data store: users, labels, assets, products, revenue, campaigns, clips, credits. About 122 tables in Sept 2026.
- Each pm2 copy has its **own connection pool** (`src/config/db.js`). Every new connection runs `SET time_zone = '+05:30'` (India time).
- **Why a relational database:** the data is full of links (label → product → asset → store → revenue), and money needs transactions (credits, earnings).

### Redis
Small, very fast in-memory store. `src/redis/redisConfig.js` connects to `REDIS_HOST` (local Redis on the VM). It is used for 5 jobs:

| Job | Example |
| --- | ------- |
| **Cache** | `src/redis/middlewareCache.js`, `_middleware/cache.js` keep answers of slow API calls for a while |
| **Bull job queues** | 12 queues in `src/queues/` |
| **Cron schedules** | Repeating jobs are stored in Redis (Lesson 19) |
| **Locks** | `src/redis/startupLock.js`: only one copy does the start-up search indexing |
| **Rate limits** | Login limiter counts requests per IP (`_middleware/rateLimiter.js`) |

**Why Redis and not MySQL for these:** this data changes many times a second and can be lost without harm (a cache), or needs to be shared by both pm2 copies (locks, queues, limits). Redis is made for that.

### Bull queues (`src/queues/`)
```js
const videoQueue = new Queue("videoUpload", { ... });   // src/queues/videoQueue.js
```
The 12 queues: `aiSongAcrQueue`, `aiSongQueue`, `audioReplaceQueue`, `audioTaggingQueue`, `brandConceptQueue`, `bulkUploadQueue`, `clipGenerationQueue`, `clipPublishQueue`, `musicDdexQueue`, `productQueue`, `videoQueue`, `ytVideoUploadQueue`.

How it works:
```
1. User clicks "Upload" → API saves a row, adds a job to the queue → answers at once: "processing"
2. A worker (instance 0) takes the job from Redis → does the slow work (ffmpeg, FUGA, YouTube upload)
3. Worker updates the row: done / failed (with retries)
4. Front end checks the status again later and shows the result
```
**Why queues:** some work takes minutes (video upload, AI generation, bulk import of hundreds of songs). An HTTP request can't wait that long. Jobs also **survive a restart**, because they live in Redis and not in the process memory.

### Elasticsearch
- A search engine on its own VM. Indices for product assets, artists, revenue summaries, categories, tags, titles and videos (`src/elasticsearch/`).
- On start-up, one copy rebuilds some indices in the background (`runBackgroundIndexingOnce()` in `app.js`).
- **Why:** fast full-text search ("find songs like this title"), filters and sorting over large data, which MySQL `LIKE '%...%'` does badly.

### Google Cloud Storage (GCS)
- Holds the big files: audio, video, cover art, clip renders, brand media, bulk upload files.
- Used in `src/service/bulkUpload/gcsService.js`, `src/service/brands/media/mediaService.js`, the AI song controller and others. `src/config/gcpCredentials.js` checks the GCP keys at start-up.
- **Why not the server disk:** a disk fills up, isn't shared, and is lost if the VM is rebuilt. GCS is unlimited, cheap and safe. The local `uploads/` folder still exists for older files and is served with strict "download only" headers.

### Firebase
- **Auth:** the front end signs users in with Firebase and sends the Firebase ID token. The API checks it with `firebase-admin` (`_middleware/firebaseAuth.js`, Lesson 8).
- **Push:** `_middleware/firebase.js` sets up the default admin app for FCM push notifications.

### Sentry
- Error tracking on both sides: `@sentry/angular` as the Angular `ErrorHandler` (`app.config.ts`), and `@sentry/node` loaded first in the API (`require("./instrument.js")`) with `Sentry.setupExpressErrorHandler(app)`.
- **Why it loads first:** Sentry has to wrap Express and the other libraries before they are used, or it can't see their errors.

### Outside services
Only the **API** talks to them. The browser never holds their keys.

| Service | Used for | Lesson |
| ------- | -------- | ------ |
| FUGA (`next.fugamusic.com`) | Deliver music to stores, store status, sales and streams | 25, 32 |
| YouTube APIs (Data, Analytics, Partner) | Video upload, channels, Content ID, CMS revenue | 30, 31, 33 |
| TikTok, Instagram, Facebook Graph | Publish clips, read stats | 34 |
| OpenAI | Brand concept text, images, AI song lyrics | 36, 38 |
| ElevenLabs | Voices for brands | 41 |
| Stability AI | Image generation in Spark (`sparkService.js`) | 36 |
| Bright Data | Creator data for brand influencer search | 39 |
| GS1 DataKart | UPC codes for releases | 26 |
| Exchange rate API | Money in different currencies | 33 |
| AI music GPU service | AI song generation (`aiSongGpuClient.js`, modes: http, acestep, stub) | 36 |
| BytePlus/ByteDance, Runway, Kling | AI video in the AI gateway (on the Flicks branches, e.g. `feature/Flicks-ByteDance-stage-merge`) | 37 |

---

## 3. What happens when the API starts

From `app.js`, in order:

```
1.  dotenv loads .env                       → settings
2.  instrument.js                           → Sentry on
3.  helmet + CSP nonce                      → security headers on every answer
4.  trust proxy = 1                         → real user IP from nginx
5.  CORS allow-list                         → only our front ends may call from a browser
6.  /uploads static (download-only headers)
7.  db.initialize()                         → MySQL connected
8.  start-up checks: GCP keys, ffmpeg, GS1 keys, FUGA connection (not awaited), YouTube keys
9.  Elasticsearch window size, body parsers, request logger, routes ...
10. Sentry error handler, 404 handler
11. app.listen(4000) → process.send("ready") → pm2 sends traffic here
12. instance 0 only: cron schedules + workers (unless DISABLE_CRONS=true)
13. background search indexing, once, under a Redis lock
```

**Why checks at start-up:** a missing key shows up in the logs at once, not hours later when a user hits the first upload. FUGA is checked "not awaited" because "a slow or failing FUGA must not delay or stop the app booting".

**Why the search indexing waits until after `listen`:** it is slow. Doing it before would delay the "ready" signal and the deploy.

## 4. What happens when the API stops

`app.js` listens for `SIGINT` and `SIGTERM` and runs `gracefulShutdown()`:
1. Marks YouTube uploads as shutting down, so a broken upload is queued again, not failed.
2. `server.close()`: no new connections; requests already running finish.
3. Stops the clip publish, AI song, YouTube upload and brand concept workers.
4. Waits for the queues holding FUGA work to finish their active jobs (`updateProductQueue`, `watchForDspSelectionQueue`, `videoQueue`, `bulkUploadQueue`, `audioTaggingQueue`).
5. Closes only the scheduler queues this copy opened.
6. A deadline timer forces exit if anything hangs. pm2's `kill_timeout: 90000` gives up to 90 seconds.

**Why:** a deploy must not drop a song halfway through delivery to FUGA.

---

## How one request flows

Example: a user opens their music list.

```
1. Angular page calls  GET /productlist/...            (HttpClient)
2. Interceptor adds    Authorization: Bearer <token>   (Lesson 7)
3. nginx               passes it to :4000 → pm2 picks instance 0 or 1
4. Express             helmet → CORS → JSON parser → logger → router
5. Middleware          tokenAuthenticate checks the token, loads the user and labels (Lesson 16)
6. Controller          reads the query, calls the service
7. Service             Redis cache? → if not, MySQL / Elasticsearch
8. Answer              { code: 200, status: "success", data: [...] } → page shows it
```

---

## Why questions

**1. Why queues instead of doing the work inside the request?**
Slow work (minutes) can't fit in an HTTP request. Queues answer the user at once, do the work in the background, retry on failure, and keep jobs safe across restarts.

**2. Why both MySQL and Redis?**
MySQL keeps data that must last and stay correct (users, money, releases). Redis keeps fast, shared, short-lived data (cache, queues, locks, counters). Each is good at a different job.

**3. Why do only instance 0's crons run?**
Both pm2 copies run the same code. Without the `NODE_APP_INSTANCE === "0"` check, every cron would run twice.

**4. Why `trust proxy` = 1 and not `true`?**
The login rate limit counts per IP. Without it, every user looks like nginx (127.0.0.1) and all users share one limit. `true` would trust any `X-Forwarded-For` a client sends, so an attacker could fake their IP. `1` trusts exactly one hop: our nginx.

**5. Why does only the API talk to FUGA, YouTube and OpenAI?**
Their keys must stay secret. Anything sent to the browser can be read by the user.

**6. Why is the CORS allow-list "open" until `CORS_ALLOWED_ORIGINS` is set?**
The code says: "so deploying this cannot break a portal". It is a safe rollout: first deploy the code, then set the list.

**7. Why was the start-up indexing put under a lock?**
In cluster mode both copies ran it. Both deleted and rebuilt the same index at the same time, one crashed, and search broke during every deploy. The lock (`ivy_bg_index_lock`) makes it run in exactly one copy.

---

## Words to know

| Word | Meaning |
| ---- | ------- |
| **SPA** | Single-page app: one HTML page, JavaScript changes the view |
| **Reverse proxy** | A server in front (nginx) that passes requests on to the app |
| **pm2 cluster** | pm2 runs several copies of the app on one port |
| **Zero-downtime reload** | New copy starts and says "ready" before the old one stops |
| **Connection pool** | A set of open database connections that requests reuse |
| **Queue / job / worker** | A list of tasks in Redis / one task / the code that does tasks |
| **Cron** | A job that runs on a timer |
| **Index (Elasticsearch)** | A search-ready copy of data |
| **Bucket (GCS)** | A folder-like container for files in Cloud Storage |
| **CSP** | Content Security Policy: tells the browser which scripts may run |
| **CORS** | Browser rule: which websites may call this API |
| **Graceful shutdown** | Finish current work before stopping |

---

## Try it

1. Open `ivy-api/ecosystem.config.js`. How many copies run, and what memory limit restarts one?
2. In `ivy-api/app.js`, find `cronWorker`. Follow what runs only when it is true.
3. Open `ivy-api/src/queues/` and pick one queue. Find who adds jobs (`.add(`) and who processes them (`.process(`).
4. Run `grep -rn "socket.io" ivy-api/src ivy-app/src/app`. What do you find? (See the correction below.)

## Check yourself

1. Name 5 jobs Redis does in this project.
2. Why are there 2 pm2 instances, and which one runs the crons?
3. What does `process.send("ready")` do?
4. Where are big files kept, and why not on the server disk?
5. Which outside service delivers music to stores?

## Correction found today

`socket.io` and `socket.io-client` are in both `package.json` files, but **no code imports them**. There are no live socket updates. The front end checks status again on a timer instead (`interval` or `timer` in 11 files), and push notifications go through Firebase Cloud Messaging. The plan and Lesson 1 are fixed to match.

## Open questions

1. Is production fully on GCP now, and is the Cloudways server switched off? The runbooks are from Sept 2026. Ask in person.
2. The AI gateway (`src/ai-gateway`) is only on the Flicks branches, not on the Brands branch checked out now. Lesson 37 will read it from the Flicks branch.

## Next lesson

**Lesson 3: Dev setup and workflow.** Running both repos locally, environment files, branches (main, dev, stage, brands/\*), pull requests and tests.
