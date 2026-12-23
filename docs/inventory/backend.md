---
title: Backend (ivy-api)
sidebar_position: 2
---


Repo: `ivy-api` (Express, Sequelize/MySQL, Jest). All paths are relative to the repo root. Taken from branch `feature/brands-storyboard-api`, 23 Dec 2026.

- Models are in `src/model/` (not `src/models`).
- Migrations are in `migrations/`; seed data is in `migrations/data/`.
- Tests are in `__tests__/{unit,integration,e2e,assetGraph,mocks,fixtures}`. There is no `__tests__/helpers` folder.

## Known gaps (checked in the code)
1. **The Step 2 credits are not connected to the wallet.** `conceptCredits.loadShared()` requires `src/service/credits/creditService.js`, and that file does not exist. The folder only holds `creditWalletService.js`, `operationPricingService.js` and `creditPackagesService.js`. As a result:
   - production reports the provider as `unavailable` (503);
   - everywhere else uses the in-memory `dev` fixture.
2. **`creditWalletService.releaseCredits(reservationId, reason)` loses the reason.** It passes `reason` into `settleCredits`, which does not read it.
3. **`settleCredits` and `reserveCredits` can compute `balanceAfter` on another connection.** Some paths call it with `t = null`, so it runs outside the transaction.
4. **`amplify_credit_transactions` is commented "immutable" but is updated.** The comment says rows never change, yet `settleCredits` updates the status of the reservation row.
5. **Brand entities have no ULID factory of their own.** `generateUlid` only has factories for core entities, so `brand_*` names fall back to the `default` factory.
6. **`enqueueOrFail` is copied three times and exported nowhere:** conceptService, mediaService, productionService.
7. **`iso()` is copied six times; there is no shared date helper.** The copies are in brandCampaignService, brandInfluencerService, conceptService, mediaService, productionService and creditWalletService.
8. **`src/_middleware/error-handler.js` does nothing.** Its body is commented out, so each controller keeps its own `ok`/`fail`/`handle`.
9. **The default export of `rateLimiter.js` (`contactRateLimiter`) is marked broken.** A comment in the file says not to wire it.
10. **`.sequelizerc` points at the wrong models folder.** `models-path` is `src/models`, but the models are in `src/model`. The app registers its models in `src/config/db.js`.
11. **Several Brands constants are not exported:** `ULID_RE`, `ensureConfigured`, `MAX_INSTRUCTION` (conceptService) and `ULID_RE` (brandCampaignService).

## 1. Error classes and response helpers
| File | Export | Purpose |
|---|---|---|
| src/service/brands/brandCampaignService.js | `BrandCampaignError(message, code=400, errors=null, data=null)` | The Brands error. `code` is the HTTP status, `errors` maps fields to messages (422), `data` holds extra detail. Each service builds it through a local `err = (m, code, errors) => new BrandCampaignError(...)`. |
| src/service/credits/creditWalletService.js | `CreditError(message, code=400)` | Wallet errors: 402, 409 (busy, or price changed with `priceChanged/oldCost/newCost/newQuoteId`), 422. |
| src/service/brands/concepts/creativeConceptGenerator.js | `ConceptGenerationError(message, code='generation_failed')` | Generator failure; the message is safe to show to users. |
| src/service/brands/media/castService.js | `CastError` | Storyboard cast setup failed. |
| src/service/brands/media/storyboardProviders.js | `StoryboardError` | Storyboard provider failure. |
| src/service/brands/step4/flickVideoClient.js | `FlickVideoError` | Flick video API error. |
| src/service/brands/influencerProvider.js | `ProviderError` | Influencer provider error. |
| src/service/creators/creditGuard.js | `GuardError(message, code)` | Paid-call guard errors (`paid_calls_disabled`, `no_budget`, `budget_exceeded`, `unknown_cost_pending`, `balance_unreadable`, `busy`). |
| src/services/assetGraph/errors.js | `AssetGraphError` | Stable code plus HTTP status. |
| Other provider errors | `InterpreterError` (popitSearch/interpreter.js), `GpuError` (aiSong/aiSongGpuClient.js), `AcestepError` (aiSong/aiSongAcestep.js), `OpenAINotApproved`, `SpendLimitReached` (marketingIntelligence/openaiResponses.js), `ProviderCallError` (creators/providers/influencersClubClient.js), `BrightDataError` (creators/providers/brightDataClient.js) | Errors for each provider. |
| src/controller/brands/brandCampaignController.js (and the same copy in brandConceptController, brandInfluencerController, brandStep4Controller, brandCreatorUploadController, accountController, creatorPocController) | local `ok(res, data, message='OK', code=200)`, `fail(res, err)`, `handle(fn)`, `userIdOf(req)` | Brands envelope `{code, status:'success'\|'failure', message, data}`, plus `errors` on a 422. A `BrandCampaignError` keeps its code; anything else is logged and returned as 500. |
| src/controller/brands/creditController.js | local `ok`, `fail`, `handle`, `resolveOrgId(req)` | Maps `CreditError`. A 409 adds `data:{price_changed, old_cost, new_cost, new_quote_id}`. |
| src/_middleware/error-handler.js | `errorHandler` | Body commented out; does nothing. |
| src/utils/responseTransformer.js | several | Adds `fuga_id`/`asset_id` to responses for the ULID migration. |

## 2. Validation helpers
| File | Export | Purpose |
|---|---|---|
| src/_middleware/validate-request.js | `validateRequest(req, next, schema)` | Joi-style body validation that calls `next('Validation error: ...')`. |
| src/validator/videoValidator.js, videoProviderValidator.js, schema/videoSchema.js, schema/VideoProviderSchema.js | `validateVideoUpload`, `validateVideoProvider`, Yup schemas | Video upload validation; returns 400 `{errors}`. |
| src/service/brands/brandCampaignValidation.js | `validateBrief(body, lookup, {productionMethod, stored})`, `LIMITS`, `STATUSES`, `PRODUCTION_METHODS` | Step 1 brief validation (422 field errors). |
| src/service/brands/brandInfluencerValidation.js | `validateBooking`, `validateOutreach`, `validateCreatorBudget`, `validateCreditCap`, plus enums (`DELIVERABLE_TYPES`, `CHANNELS`, `OUTCOMES`, `PUBLISH_PLATFORMS`, `PAYMENT_SCHEDULES`, `PRODUCTION_MODES`, `CONSENT_*`, `EVIDENCE_TYPES`, `ASPECT_RATIOS`, `MODES_WITH_AI`, `MODES_WITH_CREATOR`) | Step 3 validation. |
| src/service/brands/concepts/conceptRules.js | `validateEditable(body, {prefix, requireBaseVersion})`, `sameEditable`, `checkConcept`, `checkThree`, `checkReplacement`, `checkJingle`, `checkPlan`, `LIMITS` | Checks on concept edits (user) and generated concepts (AI). |
| src/service/brands/step4/briefRules.js | `validateEditableBrief`, `checkBrief`, `sameBrief`, `LIMITS` | Step 4 creator-brief rules. |
| src/service/brands/brandCampaignService.js | `checkUpload({file_name, content_type, size, purpose})`, `PURPOSES` | Upload type, size and purpose check (422). |
| src/service/brands/concepts/conceptCredits.js | inside `charge()` | Checks the confirmation key (1–64 chars, 422 `idempotency_key`) and `cost_ack.total_credits` (422 `cost_ack`) before any charge. Not exported on its own. |
| src/utils/isrcFormat.js | `ISRC_REGEX`, `normalizeIsrc`, `isValidIsrc`, `ISRC_FORMAT_MESSAGE` | ISRC format. |
| src/utils/coverImageGuard.js, audioUploadGuard.js, uploadedFileGuard.js, audioQuality.js, multiUser/validateImage.js | various | Uploaded-file checks. |
| src/utils/resolvePathWithin.js, regularFile.js; src/service/brands/media/localMediaPath.js (`safeLocalMediaPath(ref)`) | | Path-traversal-safe file access. |

## 3. ID generators
- **`src/utils/ulid.js` → `generateUlid(entityType='default')`.** Lowercase monotonic ULID from one factory per entity.
  - Brand names in use: `brand_campaign`, `brand_campaign_asset`, `brand_concept`, `brand_concept_job`, `brand_media`, `brand_media_job`, `brand_scene`.
  - Credits use `credit` and `quote`.
- **ULID checks.** The Crockford regex `/^[0-9A-HJKMNP-TV-Z]{26}$/i` is defined, unexported, in brandCampaignService and conceptService. `src/services/assetGraph/assetGraphService.js` exports its own `ULID_RE`.
- **uuid / randomUUID.**
  - `uuid.v4`: productList, user, supportTicket and multiUserSignUp controllers; bulkUpload metaData; support services.
  - `crypto.randomUUID`: `utils/musicFormUploadPath.js` (`buildUploadFilename`), clipMixRunner, zipFileController, videoUploadController.
  - Brands code uses neither.

## 4. Hashing and idempotency
| File | Export | Purpose |
|---|---|---|
| src/service/creators/creditGuard.js | `requestHash(operation, endpoint, request)` | sha256 of `[operation, endpoint, request with sorted keys]`; the same request gives the same hash whatever the key order. The only exported request/dedupe hash in `src/`. The Brands storyboard code uses it for its scoped credit keys and body hashes. |
| src/services/assetGraph/assetGraphService.js | `_internals.sha256`, `_internals.stableStringify` | Internal to Asset Graph (fingerprints). Not meant for other modules. |
| src/service/marketingIntelligence/themeRewriteRegression.js | local `sha` | sha256 of `stableStringify`. |
| src/service/brands/step4/creatorLinkService.js | local `hash(token)`; `resolveToken(token)` | Creator upload links are stored as hashed tokens. |
| src/service/brands/step4/productionBlockers.js | `bookingHash(booking)` | sha256 of the sorted booking terms (fee and payment terms left out). |
| src/service/brands/media/mediaService.js | local `sign`, `verifyStream`, `localLink` | HMAC-SHA256 signed links for media streamed from the API host. |
| src/utils/cacheOnMiss.js | `keyForIds` | md5 cache key. |
| src/utils/singleFlight.js | `singleFlight(key, work)`, `inFlightCount()` | Merges identical concurrent work into one promise (no caching). |

Idempotency patterns:
1. **Unique key plus a re-read.** `creditWalletService.reserveCredits({idempotencyKey})` and `brandCampaignService.createCampaign` (`create_request_key`) insert under a unique index and re-read on `SequelizeUniqueConstraintError`.
2. **Same key, same charge.** `conceptCredits.charge` never charges twice for one key; the dev fixture dedupes by key.
3. **Same key on the campaign.** `conceptService.startGenerate` compares the key with `campaigns.concepts_idempotency_key` and claims the job with a conditional update.
4. **Bull `jobId`.** `brandConceptQueue.enqueue` uses `jobId = data.token`.

## 5. Credit and wallet services
- **`src/service/credits/creditWalletService.js`** (organisation wallet; not yet used by Brands Step 2):
  - `getBalance(organisationId)` → `{total, reserved, consumed, available}`.
  - `reserveCredits({organisationId, campaignId, userId, operation, product='brands', quoteId, idempotencyKey, generationJobRef})` → `{reservationId, creditCost, balanceAfter}`.
    - Expired quote: 409. Price changed: 409 with the new quote.
    - Not enough credits: 402.
    - Writes a negative `reservation` row and raises `reserved_credits`.
  - `settleCredits({reservationId, outcome:'success'|'partial'|'failed', deliveredQty, totalQty})`.
    - Writes `consumption` and/or `release` rows and lowers `reserved_credits`.
    - Settling again returns `{alreadySettled:true}`.
  - `releaseCredits(reservationId, reason)`: a settle with outcome `failed`.
  - `addCredits({organisationId, creditQty, reason, adminUserId})`.
  - `getTransactionHistory({organisationId, page, limit, campaignId})`.
  - `CreditError`.
  - Internal helpers: `withLock(fn)` (a transaction plus `GET_LOCK('ivy:credit_wallet', 30)`), `getOrCreateWallet`, `consumedCredits`, `round2`.
- **`src/service/credits/operationPricingService.js`:**
  - `getQuote(operation, product='brands', params)` → `{quoteId, creditCost, pricingVersionId, expiresAt}`. Kept in Redis for 900 s.
  - `validateQuote(quoteId)`, `findPricingRow(...)`.
- **`src/service/credits/creditPackagesService.js`:** `getPackages()`.
- **`src/service/brands/concepts/conceptCredits.js`** (the only route from Brands Step 2 to credits):
  - `quote({userId, action, context})` → `{credits, balance, balance_after, sufficient, provider}`.
  - `charge({userId, action, costAck, idempotencyKey, context})` → `{creditRef, credits}`. 409 if the price changed, 402 if the balance is short.
  - `refund({creditRef, reason, context})`: never throws.
  - `ACTIONS`: `generate`, `regenerate_concept`, `regenerate_all`, `storyboard_image`, `update_scenes`, `video_estimate`.
  - `_dev` (`reset()`, `price()`, `getBalance()`).
  - The provider is chosen by `BRANDS_CREDITS_PROVIDER` (`dev`/`shared`). See gap 1 for why `shared` never loads.
- **Step 3 provider-credit ledger** (internal to `src/service/brands/brandInfluencerService.js`): `creditsOf`, `assertCredits` (402 over the cap), `charge` → `brand_campaign_credit_ledger`; `setCreditCap` is exported.
- **`src/service/creators/creditGuard.js`:** `guardedCall`, `budgetStatus`, `requestHash`, `limitFor`, `GuardError`, `serialised`, `acrossProcesses`. The gate for every paid provider call: kill switch, budget, dedupe, balance before and after, and a `provider_credit_log` row.
- **Models:**
  - `src/model/orgCreditWalletModel.js` (`org_credit_wallets`)
  - `src/model/amplifyCreditTransactionModel.js` (`amplify_credit_transactions`)
  - `src/model/amplifyOperationPricingModel.js`, `src/model/amplifyCreditPackageModel.js`
  - `src/model/brandCampaignCreditLedgerModel.js`, `src/model/providerCreditLogModel.js`
- **HTTP:** `src/controller/brands/creditController.js` (`getBalance, getQuote, reserve, settle, release, transactions, packages, adminAllocate`) and `src/router/brands/creditRoute.js`, mounted at `/brands/credits`.

## 6. Queue helpers (Bull)
| File | Export | Notes |
|---|---|---|
| src/queues/brandConceptQueue.js | `getQueue()`, `enqueue(data)`, `close()` | Created on first use. `attempts:1`, `jobId = data.token`. Shared by Step 2 concepts, media, Step 4 briefs and Step 4 scenes. |
| src/service/brands/brandJobs.js | `runAnyJob(data)`, `sweepAll()` | Sends each job to its service by `data.type`. |
| src/service/brands/concepts/conceptWorker.js | `start()`, `stop()` | Processes `job` with `jobConcurrency` and runs `sweepAll` every 60 s. |
| conceptService, mediaService, productionService | local `enqueueOrFail` | On a queue error: log, mark the rows failed or run `onFail`, then throw `BrandCampaignError(MSG.cannotStart, 503)`. Not exported. |
| src/queues/aiSongQueue.js, audioReplaceQueue.js (`enqueueAudioReplace`, `MAX_ATTEMPTS`), audioTaggingQueue.js (`enqueueAudioTagging`), clipGenerationQueue.js (`enqueue`), ytVideoUploadQueue.js (`enqueue`), clipPublishQueue.js, videoQueue.js, bulkUploadQueue.js, productQueue.js | | Queues for other products. |
| src/service/cron/cronRunLogger.js | `withRunLog`, `markStaleRunsInterrupted`, `triggerInfo`, `triggeredByFromReq`, `isScheduledRunAllowed` | Records each cron run. |
| src/service/cron/cronScheduler.js, cronRegistry.js | `applySchedule`, `scheduleJob`, `syncAllSchedules`; `listCronJobs`, `findCronJob`, `effectiveEnabled` | Cron schedules. |

## 7. Stuck-job sweepers
| File | Export | What it sweeps |
|---|---|---|
| src/service/brands/concepts/conceptService.js | `sweepStuck({campaignDbId})` → `{campaigns, concepts}` | Generations stuck past `BRANDS_CREATIVE_STUCK_MINUTES` (default 5). Marks them failed, clears the key and refunds `concepts_credit_ref`. Runs inside `loadCampaign`. |
| src/service/brands/media/mediaService.js | `sweepStuckMedia({conceptDbId})` → count | Media stuck past `BRANDS_MEDIA_STUCK_MINUTES` (default 20). Marks them failed, clears `job_token` and refunds paid stills. Runs inside `loadConcept`. |
| src/service/brands/step4/productionService.js | `sweepStuckBriefs({campaignDbId})` | Step 4 briefs. |
| src/service/brands/step4/generationService.js | `sweepStuckScenes({campaignDbId})` | Step 4 scene videos. |
| src/service/brands/brandJobs.js | `sweepAll()` | Runs the four sweepers above. |
| src/service/brands/brandCampaignService.js | `sweepStalePendingAssets({olderThanHours, limit})` | Pending uploads, cleared hourly by `cron/brandCampaignAssetCleanupCron.js`. |
| src/service/cron/stuckClipMixCron.js, stuckPopitCutsCron.js, stuckAudioTaggingCron.js, stuckDistributionCron.js, clipMediaCleanupCron.js, draftAudioReplaceCron.js; src/service/aiSong/aiSongWorker.js (`sweep`) | | Sweepers for other products. |

## 8. Transactions and locking
1. **MySQL advisory lock inside a transaction:**
   - `creditWalletService.withLock` (`ivy:credit_wallet`)
   - `creditGuard.acrossProcesses` (`ivy:provider_paid_calls`), together with the in-process `serialised`
   - `popitCutService` (`popit_cut:<...>`)
2. **Optimistic guarded update:** `conceptService.appendVersion(concept, {...}, guard)` and `productionService.appendBriefVersion`. They update `WHERE current_version = old` (or `job_token = token`); a 0-row update throws 409.
3. **Claim by conditional UPDATE:** job tokens (`job_token`, `concepts_job_token`); `startGenerate` (`status <> 'generating'`); mediaService `refundFailedStills` (`refunded_at IS NULL`).
4. **Claim by unique insert:** `createCampaign` (`create_request_key`), wallet `idempotency_key`, mediaService `startPaidStill` (`concept_id + idempotency_key`).
5. **Row locks (`lock: t.LOCK.UPDATE`):** `support/ticketNumberService.js`, `productService.js`, `sparkService.js`, `aiSong/aiSongService.js`.
6. **Raw `FOR UPDATE`:** `services/assetGraph/assetGraphService.js` and two run scripts.
7. **Redis locks:**
   - `src/redis/startupLock.js` (`acquireStartupLock`, `renewStartupLock`, `holdStartupLock`, `releaseStartupLock`)
   - `fuga/generateFugaToken.js`
   - `productQueueService.js`
8. **Request-level guard:** `src/_middleware/lockDistributedAiClip.js` (409 `CLIP_DISTRIBUTED`).
9. **Transactions in general:** about 77 `sequelize.transaction(` calls, mostly the managed form `db.sequelize.transaction(async (t) => ...)`.

## 9. Storage (GCS and local)
- **`src/service/gcsAssetUpload/gcsStorageService.js`:** `bucketName`, `bucket`, and:
  - path builders: `buildGcsFolder`, `buildGcsPath`, `buildMusicFormGcsPath`
  - signed links: `generateSignedUploadUrl(path, type, s=3600)`, `generateSignedDownloadUrl(path, s, {fileName})`
  - resumable uploads: `createResumableUploadSession`, `getResumableUploadStatus`
  - object helpers: `fileExists`, `getFileMetadata`, `downloadGcsFileToLocal`, `deleteGcsFile`

  Brands uses it for campaign assets and storyboard images.
- `src/service/brands/media/openaiImageProvider.js`: `saveImage` (GCS `brands/campaigns/<ulid>/storyboard/<mediaId>.png`, or a local folder), `readStoredImage`, `loadReferences`.
- `src/service/brands/media/mediaService.js`: `streamFile(mediaId, exp, sig)` (signed local stream); internal `getAiBucket()`.
- Storage for other products:
  - `src/service/clip/gcpStorageService.js`
  - `src/service/bulkUpload/gcsService.js`
  - `src/service/creators/images/creatorImageStorage.js` (private, signed links only)
  - `src/service/support/supportGcsService.js`
  - `src/service/gcsAssetUpload/gcsLabelAssetService.js`, `src/utils/coverThumb.js`, `src/utils/gs1Cover.js`
- `src/config/gcpCredentials.js`: `GCP_CREDENTIALS`, `GCS_BUCKET_NAME`.

## 10. Image, video and LLM provider adapters
- **Concepts:**
  - `src/service/brands/concepts/creativeConceptGenerator.js`: `CreativeConceptGenerator` (`generate`, `refine`, `regenerate`, `writeJingle`, `planStoryboard`), `getGenerator()`, `setGenerator(g)` (test hook).
  - `openaiCreativeConceptGenerator.js` (`OpenAICreativeConceptGenerator`, `classify`, `PLAIN`).
  - `promptRegistry.js` (`getInstructions`, `VERSIONS`, `OPERATIONS`) and `conceptSchemas.js`.
- **Step 4 briefs:** `src/service/brands/step4/creatorBriefGenerator.js` (`getBriefGenerator`, `setBriefGenerator`), `briefPrompts.js`, `briefSchemas.js`.
- **Images:** `src/service/brands/media/openaiImageProvider.js` (`openaiImageProvider`, `setImageClient`, `PROMPT_VERSION`, `SIZES`; retries on 429/5xx).
- **Storyboard:** `src/service/brands/media/storyboardProviders.js` (`getStoryboardProvider`, `stubProvider`, `flickProvider`, `stubFrameSvg`, `resetFlickToken`).
- **Cast and prompt helpers:** `castService.js` (`ensureCast`, `findStoredCast`, `charactersToAvoid`, `sheetPrompt`, `scenePromptFromPlan`), `castingHints.js`, `compositionVariation.js`.
- **Jingles:** `src/service/brands/media/jingleProvider.js` (`jingleProvider`, Sparkle).
- **Video:**
  - `src/service/brands/step4/flickVideoClient.js` (`getVideoClient`, `setVideoClient`)
  - `videoModels.js` (`availableModels`, `resetModelsCache`)
  - `videoConfig.js` (`videoConfig`, `heightOf`, `FLICK_ASPECT_RATIOS`)
  - `scenePrompt.js` (`buildScenePrompt`, `MAX_PROMPT`)
- **Other AI clients:**
  - `marketingIntelligence/openaiResponses.js` (`callJson`, `assertApproved`, `costUsd`)
  - `popitSearch/interpreter.js`
  - `sparkDubService.js` (ElevenLabs)
  - `aiSong/aiSongGpuClient.js`, `aiSong/aiSongAcestep.js`
  - `audioInsights/client.js`
- **Creator data:** `creators/providers/influencersClubClient.js`, `brightDataClient.js`, `src/service/brands/influencerProvider.js`.

## 11. Config readers and flags (environment read on each call)
- **Brands config:**
  - `src/service/brands/concepts/conceptConfig.js`: `conceptConfig()` (model, prompt version, timeouts, `jobConcurrency`, `stuckAfterMs`, pricing), `isConfigured(cfg)`, `estimateCostUsd`.
  - `src/service/brands/media/mediaConfig.js`: `mediaConfig()` (storyboard provider, image model and storage, Flick, `stuckAfterMs`, `streamTtlMs`, aspect ratios).
  - `src/service/brands/step4/videoConfig.js`: `videoConfig()`.
  - `src/service/brands/brandCampaignOptions.js`: `getOptions()` (pick-lists from the DB, cached 60 s), `buildOptions`, `resetCache`.
  - `src/service/brands/campaignWorkflow.js`: `STEPS`, `METHODS`, `stepsFor`, `nextStep`, `previousStep`, `resumeStep`, `workflowDto`, and more.
- **Other config:** `src/service/creators/config.js` (`config`, `isFresh`, `brightData`), `src/service/aiSong/aiSongConfig.js`.
- **Environment:** `appEnv.js` (root): `APP_ENV`, `ENV`, `isLive`, `isStage`, `isLocal`.
- **`src/config/*`:** `db.js`, `dbTlsOptions.js`, `gcpCredentials.js`, `youtubeCredentials.js`, `gs1Credentials.js`, `elasticsearch.js`, `role.js`, `upc.js`, `channels.js`, `tableWidths.js`, `*RevenueColumns.js`, `marketingOpportunityWeights.js`, `dashboards/*`, `creds.js`.
- **Flags:**
  - `src/utils/defaultOnFlag.js` (`defaultOn`, `OFF_VALUES`)
  - `src/utils/cmsPublishFlag.js`
  - `src/services/assetGraph/flags.js`
  - `requireConnectPilotAccess.connectPilotEnabled`, `requireCreatorPocAccess.pocEnabled`

## 12. Logging
- There is no shared logger. Code uses `console.log/error` with a `[tag]` prefix (`[brandConcepts]`, `[brandMedia]`, `[brandStoryboard]`, `[brandStep4]`, `[brandConceptCredits]`, `[creditController]`).
- Sentry is set up in `instrument.js` and used in `tokenAuthenticate.js`, `revenueService.js`, `supportNotificationService.js` and `popitSearch/interpreter.js`.
- Logs written to the database:
  - `cron/cronRunLogger.js` (`withRunLog`)
  - `youtube/contentOwner/contentOwnerErrorLog.js`
  - `brand_campaign_ai_requests`: one row per AI call, for example mediaService `recordImageCall`
  - `provider_credit_log` (creditGuard)
- SQL logging is controlled by `DB_LOGGING`.

## 13. Rate limiting
- **`src/_middleware/rateLimiter.js`:**
  - default `contactRateLimiter`: marked broken (gap 9)
  - `.authRateLimiter`: ioredis store, 15 requests per 2 min
  - `.popitSmartSearchRateLimiter`: 30 requests/min
- **`src/_middleware/supportTicketRateLimiter.js`:** default export `createTicketRateLimiter`, a node-redis store that fails open.
- **`src/utils/metaRateLimit.js`:** `classifyMetaError`.
- **`creditGuard`:** budget limits and serialised paid calls.

## 14. Auth middleware
- **`src/_middleware/tokenAuthenticate.js`** (default export).
  - Accepts Firebase ID tokens only.
  - Sets `req.userDetails`, `req.userLabels`, `req.isAdminLabels`, `req.labelIdExists` and `req.isLimitedAccessNeeded`, with a Redis cache.
  - Returns 401 with the standard envelope.
  - All `/brands` routes use it.
- `src/_middleware/firebaseAuth.js` (`firebaseAuth()`), `firebase.js` (FCM `pushNotification`), `cmsAuthenticate.js` (CMS users).
- **Access gates** (run after `tokenAuthenticate`):
  - `requireAdmin`
  - `requireApprover` (+ `requireMusicApprover`, `requireYoutubeApprover`, `requireAnyApprover`, `isUserMusicApprover`, `userCanApprove`)
  - `requireCmsAccess` (+ `requireCmsView`, `hasCmsAccess`)
  - `requireConnectPilotAccess`
  - `requireCreatorPocAccess` (+ `requirePocOrPilotAccess`)
  - `requireEarningsAdmin`, `requireIsrcAdmin`, `requireInfluencerOnboarding`
  - `requireIvyAccess`
  - `requireSupportAccess`
  - `requireUserManagement`
- **Label and asset scope:**
  - `fetchLabelsMiddleware` (`.tolerant`, `.expandToDescendants`, `.isAdminFlag`, `.widenFullAccessOrgs`)
  - `labelMutationAccess` (`authorizeLabelCreate`, `authorizeLabelModify`)
  - `productAccess` (`requireProductAccess`, `requireUnrestrictedLabelScope`), `authorizeProductAccess`
  - `videoAccess`
  - `marketingInsightsAccess`, `allowLabelessInfluencer`, `youtubeAnalyticsMiddleware`
- **Brands ownership is checked in the service layer, not in middleware:**
  - `brandCampaignService.getOwnedCampaign(campaignId, userId)` returns 404 for a bad id or another user's campaign.
  - `conceptService.loadCampaign` and `getOwnedConcept`.
  - mediaService's internal `loadConcept`.
  - The creator upload page uses `creatorLinkService.resolveToken` instead of a sign-in.
- **Utilities:**
  - `src/utils/fullAccessUsers.js` (`isFullAccessUser`)
  - `ivyTeamUser.js`, `userSectionPermissions.js`, `clipAccess.js`, `cutAccess.js`, `approverConfig.js`, `oauthState.js`
  - `tokenCrypto.js` (AES-256-GCM), `_middleware/encryption.js`
  - `src/redis/middlewareCache.js` (`clearUserMiddlewareCache`, `blacklistToken`)

## 15. Date and time helpers
- `iso(d)` (ISO time without milliseconds) is copied locally in six files (gap 7).
- `brandCampaignService.dateOnly` (internal) and productionService `today()` (internal).
- `src/utils/saleMonth.js`: `saleMonthDateSql`, `saleMonthKeySql`, `firstSaleMonthSql`, `lastSaleMonthSql`, `saleMonthKey`.
- `src/utils/gs1Dates.js`, `src/utils/releaseSchedule.js`.
- IST helpers are local to each file: `todayIst`, `istDate`, `istNow`.
- `moment` / `moment-timezone` are used in about 49 files. Sequelize runs on timezone `+05:30`.

## 16. Model registration
- **`src/config/db.js`.**
  - Exports `db` with `db.initialize()`, which startup awaits.
  - Registers each model as `db.<name> = require('../model/<x>Model')(sequelize)`. The Brands models are around lines 355–392.
  - Declares associations inline, then calls `db[m].associate(db)` where a model defines it.
  - Sets `db.sequelize` and `db.Sequelize`. There is no `sync()`.
- **Model file style:**
  - `// ABOUTME:` header
  - `function model(sequelize) { return sequelize.define(name, attrs, { tableName, timestamps:true, createdAt:'created_at', updatedAt:'updated_at', indexes }) }`
  - `module.exports = model`
- **Lazy registration:** `src/model/brandStoryboardSceneUpdateModel.js` (brand_storyboard_scene_updates) is registered on first use by `updateScenesService.table()` until it is added to `db.js`.
- **Helpers:**
  - `src/utils/parseJsonColumn.js`: `parseJsonColumn(value, fallback)` (JSON stored as LONGTEXT)
  - `src/utils/mysqlSchemaError.js`: `isUnknownColumn`, `isMissingTable`
  - `src/dbService/*`: older data-access objects

## 17. Migration conventions
- **Names.** Use the `YYYYMMDDHHMMSS-kebab-description.js` format, which most files follow. About 20 older files use other formats. Seed data goes in `migrations/data/`; for example, `brand-campaign-options.js` exports `optionRows`, which the fake DB also reuses.
- **Style:**
  - `'use strict'`
  - a JSDoc "why" block with `@type {import('sequelize-cli').Migration}`
  - `module.exports = { async up(qi, Sequelize), async down(qi) }`
  - table and index names kept in constants (`TABLE`, `KEY_INDEX`)
- **Make migrations idempotent:**
  - Guard with `describeTable`, or with `showAllTables` normalised as `typeof t === 'string' ? t : t.tableName`.
  - Use a local `hasIndex(qi, name)` that calls `showIndex`.
  - Make `down()` reverse `up()` behind the same guards.
  - There is no shared migration helper module.
- **Columns:**
  - ULIDs are `CHAR(26)`.
  - Timestamps are `created_at`/`updated_at` with `Sequelize.literal('CURRENT_TIMESTAMP')`.
  - Enum-like columns carry a `comment`.
- **Transactions:** about 12 files use them, in the manual `queryInterface.sequelize.transaction()` form. The Brands and amplify migrations use none.
- **Production guard:** `src/services/assetGraph/productionGuard.js` (`assertMigrationAllowed`) blocks Asset Graph migrations against production.

## 18. Test mocks and fixtures
- **`jest.config.js`:**
  - node environment; `setupFiles: jest.setup.js`; matches `**/__tests__/**/*.js`; ignores `__tests__/mocks/`
  - maps `ulid` to `__tests__/mocks/ulid.js`
  - 30 s timeout; 80% coverage threshold
- **`jest.setup.js`:** sets placeholder GCS settings so modules that build a Storage client on load can import.
- **`__tests__/mocks/ulid.js`:** a fake `monotonicFactory()`.
- **`__tests__/mocks/brandsFakeDb.js`** → `makeDb()` and `fakeModel({timestamps, defaults, unique})`.
  - An in-memory Sequelize stand-in. It supports equality, `Op.ne/lt/lte/gte/in/or`, arrays, `order`, `limit`/`offset`, `create`, `findOne`, `findAll`, `findByPk`, `count`, `destroy`, `bulkCreate`, static `update` (returns `[n]`) and instance `update/reload/destroy`.
  - Composite `unique` indexes throw `SequelizeUniqueConstraintError`; NULLs never collide.
  - Covers the Brands Step 1/2/4 tables, `brand_storyboard_scene_updates`, Step 3 creators and bookings, the creator and provider tables, and `provider_credit_log`.
  - `sequelize.transaction(fn)` only; there is no `query()`, so `GET_LOCK` cannot run. It has no wallet or `amplify_*` tables.
  - Use: `jest.mock('../../src/config/db', () => require('../mocks/brandsFakeDb').makeDb())`.
- **`__tests__/mocks/brandsStep4Fixtures.js`:** `CID`, `CONCEPT`, `SL1`, `GRANTED`, `NOT_ASKED`, `consent`, `scene`, `briefContent`, `BOOKING`, `seed(db, ...)`, `TABLES`.
- **Usual Brands test setup** (copied into each Brands test file):
  - Mock `gcsStorageService`, `brandConceptQueue` (`jobs` plus `enqueue: jest.fn`), `utils/ulid` (a Crockford counter) and `tokenAuthenticate` (`x-user` header → `req.userDetails`).
  - Run jobs through `brandJobs.runAnyJob`.
  - Reset credits with `credits._dev.reset()`; swap the generator with `setGenerator(gen)` and call `setGenerator(null)` in `afterAll`.
  - Send requests with `supertest` and `express`.
- **`__tests__/unit/credit-wallet.test.js`:** its own inline wallet fake (`findOrCreate`, `increment`/`decrement`, `findAndCountAll`, and `sequelize.query` answering `GET_LOCK`, `RELEASE_LOCK` and `SUM`).
- **`__tests__/fixtures/`:** clip text fixtures only.

## 19. Other general utilities
- **Redis and caching:**
  - `src/redis/redisConfig.js` (node-redis v4 client)
  - `src/_middleware/cache.js` (`cacheMiddleware`, `redisClient` ioredis)
  - `src/utils/cacheOnMiss.js` (`cacheOnMiss`, `keyForIds`, `DEFAULT_TTL_SECONDS`)
  - `src/utils/singleFlight.js`
- **Email:** `emailTheme.js`, `emailReplyParser.js`.
- **Sanitising:** `htmlSanitizer.js`, `csvCell.js`.
- **Labels, assets and artists:** `labelHierarchy.js`, `assetResolver.js`, `artistName.js`, `parentRef.js`.
- **Media tools:** `ffmpegPath.js`, `ffprobePath.js`.
- **Fuga and music helpers:** `fugaLabel`, `fugaTerritories`, `dspSelection`, `storeStatusRule`, `trackReleaseFields`, and others.
- **`src/services/assetGraph/assetGraphService.js`:** `createAssetGraphService`, `KINDS`, `REL_TYPES`, `ULID_RE`. Behind a flag and not on any route.
- **Brands services also shared across steps:**
  - `conceptService`: `loadCampaign`, `getOwnedConcept`, `contentAt`, `listConcepts`, `ensureSceneIds`, `refine`, `saveEdit`, `MSG`
  - `mediaService`: `MSG`, `mediaOf`, `deleteConceptMedia`, `hasDownstreamAssets`
  - `productionService.internals`
  - `conceptBrief.buildBrief`
  - `guidelineText`
  - `languageName`
