---
title: How to update these docs
sidebar_position: 3
---

# How to update these docs

**Every task, feature or fix gets two updates:**

1. **The feature page.** Edit the page under `docs/` (or add a new `.md` file, which shows up in the sidebar automatically). Fill in the steps and add a row to its *Change history* table.
2. **A changelog entry.** Add `changelog/YYYY-MM-DD-short-title.md`. One file per day is fine; list each task in it.

```md
---
title: Short title
tags: [feature]   # feature | fix | docs
---

- **Feature/area**: what changed and why. Linked PR: #1234
```

Screenshots go in `static/img/<section>/` and are referenced as `![alt](/img/<section>/file.png)`.

## Run locally

```bash
npm install
npm start        # http://localhost:3000/IVY-docs/
npm run build    # catches broken links before you push
```
