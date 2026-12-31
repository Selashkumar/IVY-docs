---
title: "Lesson 2: System architecture"
tags: [docs]
---

- Second learning lesson: every part of the system and why it is there: Angular app, nginx, Express under pm2 (2 copies, crons on copy 0 only), Cloud SQL MySQL, Redis (cache, 12 Bull queues, cron schedules, locks, rate limits), Elasticsearch, Cloud Storage, Firebase, Sentry, and the outside services.
- Walks through API start-up and graceful shutdown in `app.js`, and one request end to end.
- Correction: `socket.io` is installed in both repos but no code uses it. The plan's lesson 22 and technology table now say so.
