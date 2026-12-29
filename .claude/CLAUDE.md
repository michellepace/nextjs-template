# ui-sdk Test Drive

**Goal:** make good code the easy path, and bad code fail a check.

We're taking ui-sdk for a test drive by building a workout tracker in `app/`, for scheduling YouTube workouts. It uses mock data (video metadata and schedules), and clicking a workout opens it on YouTube.

---

@../AGENTS.md

## ui-sdk

Before building any UI, follow the `ui-sdk` skill. Don't write its components from memory.

## Code comments

Don't write comments in JS, TS or CSS: they go stale and excuse workarounds. Use clear names and self-documenting code instead. In root config files, comment only a constraint the code can't show and a future Claude must know.

If you can't fix something cleanly, tell me instead of working around it.

## Vercel

CLI: `vercel` is logged in locally, but not in cloud sessions.

Docs: Search with `vercel docs search "<query>"` (no login needed).
