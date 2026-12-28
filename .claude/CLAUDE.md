# Next.js Template for Coding Agents

**Goal:** make good code the easy path, and bad code fail a check.

`app/` is deliberately still the stock `create-next-app` starter. The backend and UI components are chosen per project.

---

@../AGENTS.md

## Code comments

Don't write comments in JS, TS or CSS: they go stale and excuse workarounds. Use clear names and self-documenting code instead. In root config files, comment only a constraint the code can't show and a future Claude must know.

If you can't fix something cleanly, tell me instead of working around it.

## Vercel

CLI: `vercel` is logged in locally, but not in cloud sessions.

Docs: Search with `vercel docs search "<query>"` (no login needed).
