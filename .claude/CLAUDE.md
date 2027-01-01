# Workout Tracker Prototype

A high-fidelity prototype for scheduling YouTube workouts, built to take ui-sdk for a test drive. I'll judge it by using it, then copy from it when I build the real app.

**Goal:** make good code the easy path, and bad code fail a check. If you can't fix something cleanly, tell me instead of working around it.

@../AGENTS.md

## Data

There's no database, on purpose. The sample workouts in `lib/sample-data/` are real YouTube videos, and changes reset on reload. Don't add saving.

Screens reach the plan and library only through `lib/plan-store.ts` and `lib/library-store.ts`, so a database can replace what's behind them later.

## Design

Calm, elegant and minimal, like Linear's dark mode, and in the spirit of Edward Tufte's principles (not the look of his books): every element earns its place by helping me read my workouts. Whitespace and typography define the hierarchy, with subtle, borderless surfaces only where grouping helps. Within that, be creative.

Take the look from here, not from ui-sdk's `web.css` or docs examples.

## Code

- Before building or reviewing any UI, follow the `ui-sdk` skill. For each component you use or review, read its page in `node_modules/@ui-sdk/react/docs/components/`. Don't write components from memory.
- Don't write comments in JS or TS. Use clear names and self-documenting code instead.

## Tests

- Test logic in Vitest. Use Playwright only for what needs a real browser: gestures, layout, focus and whole journeys.
- Before adding a Playwright test, extend an existing one if it covers the same behaviour.
- Break the feature and see the test fail before you trust it. Before removing a test, check that another one catches the same break.
