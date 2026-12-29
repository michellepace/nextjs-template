# ui-sdk Test Drive

**Goal:** make good code the easy path, and bad code fail a check.

We're taking ui-sdk for a test drive by building a workout tracker in `app/`, for scheduling YouTube workouts. It uses mock data (video metadata and schedules), and clicking a workout opens it on YouTube.

---

@../AGENTS.md

## Design direction

This app takes its design direction from here, not from ui-sdk's `web.css` or docs examples.

Calm, elegant and minimal, like Linear's dark mode, and in the spirit of Edward Tufte's principles (not the look of his books): every element earns its place by helping me read my workouts. Whitespace and typography define the hierarchy, with subtle, borderless surfaces only where grouping helps. Within that, be creative.

## ui-sdk

Before building any UI, follow the `ui-sdk` skill. Don't write its components from memory.

## Code comments

Don't write comments in JS or TS: they go stale and excuse workarounds. Use clear names and self-documenting code instead. In CSS, keep comments short: label groups of theme tokens, or say what the code can't show. In root config files, comment only a constraint the code can't show and a future Claude must know.

If you can't fix something cleanly, tell me instead of working around it.

## Vercel

CLI: `vercel` is logged in locally, but not in cloud sessions.

Docs: Search with `vercel docs search "<query>"` (no login needed).
