# SSC CGL Exam Master — offline study app

A complete, offline-first study platform for the SSC CGL 2026 examination.
No login, no internet, no backend — all your progress stays on your device.

## How to open it (two ways)

**Easiest — just double-click:**
- Open `index.html` in Chrome/Edge/Firefox. Everything works offline immediately.

**Best experience (enables "install as app" / PWA + offline caching):**
- Serve the folder over a local server, then open the address it prints:
  ```
  python -m http.server 8010 --directory "C:\Projects\ssc-cgl-exam-master"
  ```
  Then visit `http://localhost:8010` in your browser. In Chrome you can then
  "Install" it as an app from the address-bar icon.

## Exam configuration

The active exam is **SSC CGL 2026 Tier-1**: 100 questions, 60 minutes, four
sections of 25 questions each (Reasoning, General Awareness, Quantitative
Aptitude, English), 15 minutes per section with locked order, and 0.50
negative marking. The exam date in the app is tentative until SSC publishes
the Tier-1 schedule — change it in Settings when the official date drops.
Exam configs live in `data/exams.js`; the previous IISc AA config is retained
as a second registry entry.

## What's inside
- **Dashboard** — exam countdown, completion %, accuracy, streak, weak/strong topics, recommended next, today's goal.
- **Study** — beginner notes + ranked sources (YouTube/websites/books/free PDFs) per subject.
- **Practice** — verified MCQs, sorted most-important first, with filters (difficulty, importance, status, "repeated in").
- **Previous Year** — official SSC paper sources ranked, plus a cross-exam overlap table.
- **Predictions** — highest-probability questions with confidence + reasoning.
- **Formula Sheets** — printable (click Print / Save as PDF).
- **Bookmarks / Notes** — saved on device; notes auto-save.
- **Revision** — 30/15/5/1-minute layers + last-minute facts.
- **Mock Tests** — timed, mixed, per-subject, or full Tier-1 pattern (60-minute clock), instant result with negative marking + section analysis.
- **Progress** — charts, streak, accuracy, weak topics.
- **Settings** — exam date, daily goal, theme, export (bookmarked/incorrect), reset.

## Keyboard shortcuts
- `T` — toggle dark/light theme
- `/` — focus search

## Content honesty
Every item is tagged **OFFICIAL**, **RECONSTRUCTED**, or **PREDICTION**.
Genuine SSC previous-year papers exist in bulk — the Previous Year tab points
to official and free sources, in priority order. Current-affairs questions are
dated and flagged to verify closer to the exam.

## Editing / adding questions
Questions live in `data/questions/*.js` as plain arrays — open any file and copy an existing
entry to add your own. Format: `{id, topic, q, options[4], answer(0-3), exp, diff, imp(1-5), tags[], src}`.
