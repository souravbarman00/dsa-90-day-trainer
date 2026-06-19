# 🚀 DSA in 90 Days — Trainer

A motivating, local DSA trainer built on **Striver's A2Z sheet** (JavaScript), with a real
**SQLite** database, per-problem **hints + animations**, **XP/levels**, **streaks**,
**badges**, **daily goal + confetti**, **progress charts**, and **progress-aware motivational quotes**.

## Run it

```bash
cd "dsa-app"
npm install      # first time only
npm start
```

Then open **http://localhost:5173** in your browser.

Stop the server with `Ctrl+C`. Your progress is saved in `dsa.db` (real SQLite file) — back it up
anytime by copying that file.

## What's inside

- **Plan tab** — all 12 weeks, expand any week. Today's plan is highlighted. Check off problems;
  each click awards XP, updates your streak, and may unlock a badge (with confetti).
- **Hints + Animation** button on every problem — reveals a looping animation of the underlying
  pattern (binary search, sliding window, BFS, DP grid, etc.) and three tiered hints
  (pattern → approach → pseudo-code). Reveal them one at a time so you only get the nudge you need.
  There's also a note box per problem (saved to the DB).
- **Badges tab** — 12 achievements (first solve, streaks, topic clears, hard-slayer, finisher…).
- **Progress tab** — cumulative-solved line chart + difficulty-mix donut.
- **Motivational quote** at the top changes based on your streak, level, and how close you are
  to your daily goal.

## Optional: live AI quotes
The app generates smart, progress-aware quotes locally (no key needed, works offline).
If you later want live AI-written quotes, you can add an API key on the server side —
no key is stored or hardcoded anywhere right now, by design.

## Tech
Node + Express + better-sqlite3 backend, React (via CDN) + Chart.js frontend. No build step.

## Files
- `server.js` — Express API + SQLite schema/seed + XP/badge/quote logic
- `data.js` — the full 12-week problem set with hints & pattern tags
- `public/index.html` + `public/app.jsx` — the React UI, animations, confetti, charts
- `dsa.db` — created on first run (your progress)
