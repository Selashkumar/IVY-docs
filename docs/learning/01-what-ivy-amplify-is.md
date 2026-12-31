---
title: "Lesson 1: What IVY Amplify is"
sidebar_position: 1
---

# Lesson 1: What IVY Amplify is

**Date:** 31 Dec 2026 · **Module 0: Big picture** · Read from `ivy-app` (branch `feature/brands-storyboard-done-click`) and `ivy-api`.

## Goal

By the end you can say, in your own words:
1. What IVY Amplify does and who uses it.
2. Which products live inside the one app.
3. What the 3 code bases are and what each one does.
4. How the app decides **who sees what**: user type, organisation/label, access scope and section permissions.

---

## 1. What IVY Amplify is

IVY Amplify is a platform for music and video owners. A label or artist uploads songs and videos. IVY sends them to music stores (Spotify, Apple Music and others) and YouTube, then shows the streams and money they earn. On top of that it has creator tools (Clips, Popit, AI songs, Flicks) and a Brands area where brands run campaigns with creators.

The app README says it simply:
> Angular front end for the IVY Amplify platform. Handles music and video asset management, bulk upload, approval workflows, revenue and consumption reporting, and label/artist administration.

## 2. The 3 code bases

| Code base | What it is | Where it runs |
| --------- | ---------- | ------------- |
| `ivy-app` | Angular 21 single-page app: the user area at `/` and the staff area at `/cms` | In the browser |
| `ivy-api` | Node 24 + Express 4 API with MySQL, Redis, queues and crons. Does all the real work | On the server, run by pm2, behind nginx |
| `ivy-app/marketing_website` | A pre-built static marketing site (about, pricing, artists, labels, publishers, stores, contact, privacy, terms) | Served by nginx to **logged-out** visitors |

How nginx decides between the marketing site and the app: `deploy/nginx/marketing-security-headers.conf` says the same nginx locations "serve marketing OR app via try_files", using a cookie test. A visitor with no login cookie gets the marketing page; a signed-in user gets the Angular app.

## 3. The products inside the app

The left menu is defined once, in `src/app/constants/config.ts` as `NewSideMenu`:

| Menu group | Item `id` | Product | Route |
| ---------- | --------- | ------- | ----- |
| (top) | `dashboard` | Home dashboard | `/dashboard` |
| **Create** | `music` | Music distribution: songs, albums, EPs | `/music` |
| | `video` | Video and YouTube uploads | `/video` |
| | `clips` | Short videos published to YouTube, TikTok, Instagram, Facebook | `/clips` |
| | `popit` | Song cuts, moods and smart search | `/popit` |
| | `sparkle` | AI songs (song studio, derivatives) | `/sparkle` |
| | `flick` | AI video generation | `/flick` |
| **Stats** | `prism` | Marketing Insights (IVY only) | `/prism` |
| | `revenue` | Earnings and performance | `/performance` |
| | `label` | Labels | `/label` |
| | `languages` | Streams by language | `/languages` |
| | `stores` | Streams and money by store | `/stores` |

Not in the left menu, but still products:
1. **Brands** at `/brands`: campaigns, concepts, creators, credits, storyboard. The header switches to Brands mode on these pages (`isOnBrandsPage` in `shared/common/iconheader/iconheader.component.ts`) and shows the credit balance.
2. **Support** at `/support`: the icon in the header.
3. **Account and settings** at `/account`.
4. **Staff area (CMS)** at `/cms`: users, scope, documents, ISRC, revenue, credit requests, YouTube CMS, support desk.

Commented-out items in `NewSideMenu` (Sync, Podcasts, Artists, Payments, Security, Legal) are old or planned items. They don't show in the app.

## 4. Who uses it: user types

The `users` table (`ivy-api/src/model/userModel.js`) has these fields that decide what a person can do:

```js
is_admin: { type: DataTypes.BOOLEAN, ... },
user_type: {
  // 'influencer': signed up themselves as an influencer (admin-created influencers keep NULL and the influencers permission).
  type: DataTypes.ENUM('super_user', 'user', 'self', 'influencer'),
},
access_scope:  { type: DataTypes.ENUM('all', 'specific') },
approver_type: { type: DataTypes.ENUM('music', 'youtube') },
yt_upload_enabled: { type: DataTypes.BOOLEAN },
yt_cms_access:     { type: DataTypes.BOOLEAN },
firebase_uid:      { type: DataTypes.STRING(128), unique: true },
```

What each value means, from where the code uses it:

| Value | Who | Proof in code |
| ----- | --- | ------------- |
| `user_type = 'self'` | An artist who signed up on their own. Gets one auto-made label of their own | `requireIvyAccess.js`: "Self-registered users never count" |
| `user_type = 'influencer'` | A creator who signed up as an influencer | `creatorIdentity.js` `isInfluencer()` |
| `user_type = 'super_user'` | A user who gets every new label automatically | `grantNewLabelToAllScopeUsers.js` |
| `user_type = 'user'` or `NULL` | A normal user made by staff (label staff, IVY team) | default |
| `is_admin` / role `admin` | IVY staff; the `/cms` area needs it | `admin.guard.ts`, `artist.guard.ts` read the `role` cookie |
| `approver_type` | Staff who approve uploads. A music approver has the `creations` permission with `can_approve=1`; a YouTube approver is a fixed user-id list. Assets sent to YouTube Music and Content ID need **both** ("dual approval") | `DUAL_APPROVAL_WORKFLOW.md`, `requireApprover.js` (Lesson 25) |
| Brand user | A person with a brand account; uses `/brands` and credits | `brand-account.service.ts` (Lesson 38) |

Self and influencer users must verify their email before they can sign in. From `tokenAuthenticate.js`:

```js
// Users who signed up themselves (artists and influencers) must verify their email first.
if ((linkedUser.user_type === "self" || linkedUser.user_type === "influencer") && fbDecoded.email_verified !== true) {
  return res.status(403).json({ code: 403, status: "failure", message: "Verify your email before signing in.", data: null });
}
```

## 5. How the app decides who sees what

There are 4 layers. Remember these, because every later lesson uses them.

### Layer 1: Organisation and labels
Content belongs to **labels**. Labels form a tree: an **organisation** (top label), with **sub-labels** under it (`parent_id`, `root_label_id` in the `labels` table). IVY's own organisation is label **172**. Every other top label (TRS, KTR, Swara X, a self-registered artist) is a **third party**.

From `shared/api/common-service.service.ts`:

```ts
// IVY's own organisation; every other top-level label is a third party.
private static readonly IVY_ORG_LABEL_ID = 172;

// True when the user holds IVY or an IVY sub-label ... Used to show Clips and PopIt.
hasIvyAccess(): boolean {
  if (localStorage.getItem('user_type') === 'self') return false;
  return this.userBelongsToIvy();
}
```

The API has the same rule in `src/_middleware/requireIvyAccess.js`: it looks for a label where `l.id = 172 OR l.parent_id = 172 OR l.root_label_id = 172` that the user holds.

### Layer 2: Access scope
`access_scope = 'all'` means the user sees every label of their organisation. `'specific'` means only the labels given to them. You can see this in the top-left **organisation switcher** in the header (`iconheader.component.html`): it builds different options for `userAccessScope === 'all'` and `'specific'`.

### Layer 3: Section permissions
A table `user_section_permissions` holds rows of `section` + `can_view` for each user, for example `creations`, `insights`, `influencers`, `clips_management`, `revenue`, `stores`, `labels`. The front end loads them through `LimitedAccessService`, and guards like `section-permissions.guard.ts` check them.

### Layer 4: The menu filter
`filterMenuByLimitedAccess()` in `iconheader.component.ts` puts the layers together and hides menu items:

```ts
if (this.isSelfRegisteredUser() && item?.id === 'label') return false;   // self artists: no Labels page
if (this.isInfluencerUser() && item?.id === 'label') return false;       // influencers: no Labels page
if (item?.id === 'clips' && !this.api.hasIvyAccess() && !hasInfluencerPerm && ...) return false;
if (item?.id === 'popit' && !this.api.hasIvyAccess() && !hasInfluencerPerm) return false;
if (['sparkle', 'flick'].includes(item?.id) && !this.api.hasIvyAccess()) return false;
if (item?.id === 'prism' && !this.api.canUseMarketingInsights()) return false;
```

The whole **Create** group is hidden if the user has `creations` with `can_view` not 1, and the whole **Stats** group if `insights` is not 1 (`SECTION_PERMISSION_MAP`).

**Important:** hiding a menu item is only for looks. A user can still type the URL. The real protection is the **route guard** on the front end (Lesson 6) and the **middleware** on the API (Lesson 16). The API check is the one that really counts.

---

## How it flows (big picture)

```
1. Visitor opens the site, not logged in → nginx sends the marketing page
2. Clicks Sign in → Angular app loads → /signin
3. Signs in with Firebase → the app saves user info (cookies, localStorage: id, role, user_type, labels)
4. Header loads labels + section permissions → builds the organisation switcher and the menu
5. User opens e.g. /music → route guards check access → the page calls the API
6. Interceptor adds the Firebase token → API middleware checks the token, user, labels and permissions
7. Controller → service → MySQL / Redis / queue / outside service → JSON back → page shows it
```

Each step has its own later lesson: sign-in (8), menu and permissions (9), guards (6), interceptor (7), middleware (16), layers (15).

---

## Why questions

**1. Why is everything in one app, and not one app per product?**
All products share the same users, labels, permissions, songs and revenue. One app means one sign-in, one label switcher and one API. Lazy loading (Lesson 5) keeps it fast, because each product's code loads only when you open it.

**2. Why is the marketing site a separate, pre-built static site?**
Visitors who aren't logged in need fast pages that search engines can read. A static site loads quickly and needs no API. The big Angular app loads only for signed-in users. nginx picks between them with a cookie test.

**3. Why do Clips, Popit, Sparkle and Flick need IVY access?**
These are IVY's own creator tools for IVY's catalogue. Third-party labels (and self-registered artists) use IVY for distribution and stats only. The code comment says: "Clips, PopIt, Sparkle and Flick are for users with IVY or IVY sub-label access".

**4. Why can't self-registered artists see the Labels page?**
They own only their own auto-made label, so the page would be a one-row list of themselves. The comment says: "not useful. Route still resolves if typed directly."

**5. Why check access on both the front end and the API?**
The front end check is for a good experience: no broken pages, no menu items that lead nowhere. The API check is for security: anyone can change front-end code in their browser, but they can't change the server.

**6. Why do self and influencer users have to verify email, but staff-made users don't?**
Staff create those accounts with known emails. Anyone on the internet can sign up as self or influencer, so the email must be proven first.

---

## Words to know

| Word | Meaning |
| ---- | ------- |
| **Asset** | One song or one video |
| **Product** | A release: single, EP or album, holding one or more assets |
| **Label / sub-label** | Owner of content; sub-labels sit under a top label |
| **Organisation** | A top label and everything under it. IVY = label 172 |
| **Third party** | Any organisation that isn't IVY |
| **Self-registered** | `user_type = 'self'`: an artist who signed up alone |
| **Influencer / creator** | A person who makes social content; can join brand campaigns |
| **Access scope** | `all` = every label of the organisation; `specific` = only the given labels |
| **Section permission** | A `section` + `can_view` row that turns parts of the app on or off |
| **CMS** | The staff area at `/cms` (not the same as YouTube CMS) |
| **FUGA** | The outside service that delivers music to stores (Lesson 25) |
| **DSP / store** | Spotify, Apple Music, YouTube Music and similar |

---

## Try it

1. Open `ivy-app/src/app/constants/config.ts` and find `NewSideMenu`. Match each `id` to a menu item in the running app.
2. Open `iconheader.component.ts` and read `filterMenuByLimitedAccess()`. If you sign in as a self-registered artist, which items disappear?
3. In `ivy-api/src/model/userModel.js`, find `user_type`. Then search the API for `user_type === 'influencer'` and see where influencers are treated differently.
4. Open `ivy-app/marketing_website/` and look at the page folders. Which page would a logged-out visitor see first?

## Check yourself

1. Name the 3 code bases and say what each one does.
2. What is label 172, and which method on the front end checks for it?
3. What are the 4 values of `user_type`?
4. Is hiding a menu item enough to protect a page? Why or why not?
5. What hides the whole **Create** group in the menu?

## Open questions (to check in later lessons)

1. The super admin is hard-coded as user id **274** in `isAccessToView()` (front end) and `SUPER_ADMIN_USER_ID` (API). Lesson 9 will look at why a fixed id is used.
2. The README still says Angular 18 / Node 18, but `package.json` is Angular 21. The README is out of date (Lesson 3).

## Next lesson

**Lesson 2: System architecture.** Every box in the system picture: Angular → nginx → Express → MySQL, Redis, Elasticsearch, GCS, BigQuery, Firebase, Sentry and outside services, and why each one is there.
