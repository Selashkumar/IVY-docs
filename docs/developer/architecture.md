---
title: App structure and routes
sidebar_position: 2
---

# App structure and routes

Top-level routes are in `src/app/app.routes.ts`:

| Path | Loads | Guard |
| ---- | ----- | ----- |
| `''` | `users/user/user.routes` (`USER_ROUTES`), the main user app | none |
| `/cms` | `admin/admin.routes` (`ADMIN_ROUTES`), admin / CMS | `ArtistGuard` |
| `/no-access`, `**` | `NotFoundComponent` (marked `data.errorPage`) | none |

## Folders under `src/app`

| Folder | Contents |
| ------ | -------- |
| `login/` | Sign in, sign up, register, verify email, password reset, agreement |
| `users/` | All user-facing features (music, video, analytics, revenue, AI tools, settings) |
| `amplify/` | Amplify release flow: asset, product, distribution steps |
| `admin/` | CMS screens (`a-*` folders) |
| `cms/` | CMS label form |
| `shared/`, `core/`, `components/` | Shared services, pipes, UI components |
| `route-gaurd/` | Route guards such as `ArtistGuard` |
