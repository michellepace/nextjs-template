# Next.js Template for Coding Agents

**Goal:** make good code the easy path, and bad code fail a check.

It comes with formatting, linting, typechecking, tests (unit, property, e2e) and CI/CD. For Claude Code cloud sessions, there's a [`session-start.sh`](.claude/hooks/session-start.sh) hook.

## Example projects

1. Personal site — Posts for humans and agents. Markdown, no database
2. WhatsApp agent — Reads and sends you messages. MCP app, Convex, Baileys
3. Workout tracker — Schedules YouTube workouts. MCP (or CLI), Convex, YouTube API

## Set up a project from this template

E2E tests run against each Vercel deployment. This project's previews are public. If yours sit behind Vercel's login, give the tests a bypass secret once per project:

1. Vercel → Project → **Settings** → **Deployment Protection** → **Protection Bypass for Automation** → **Add Secret**. Copy the value.
2. Run `gh secret set VERCEL_AUTOMATION_BYPASS_SECRET` and paste it.

If the secret may have leaked, delete it in Vercel, create a new one and repeat step 2.

GitHub settings aren't copied with the code. Copy the `main` branch ruleset from this repo. Turn on Dependabot alerts and security updates.

## Skills to add

These copy into `.claude/skills/`, so you can read them:

```bash
npx skills@latest add vercel-labs/ui --skill ui-sdk --project --agent claude-code --copy
npx skills@latest add shadcn/ui --skill shadcn --project --agent claude-code --copy
npx skills@latest add convex/agent-skills --project --agent claude-code --copy
```

After adding any, exclude the vendored code (e.g. `.claude/skills/<skill-name>/**`) from automated checks.

Only Convex also has a [Claude Code plugin](https://docs.convex.dev/ai/using-claude-code). Use the plugin or the skills, not both.

## Testing

Vitest tests logic and Playwright tests the UI. For logic with a rule that must hold for any input, add a fast-check property test (`test.prop`) next to the normal examples. Add `jsdom` only if a component has too many states for Playwright. Add `zod` only to check outside data, such as YouTube API replies. For Convex function arguments, use Convex's own validators (`v`).

## Security rules

Vercel's login only hides deployments. It doesn't protect data.

1. **Every private page, API route and Convex function checks a real login itself.** In Convex, turn on the `@convex-dev/require-access-control` lint rule.
2. **Previews use test data, never real data.**

## CI/CD

<div align="left">
  <a href="ci-cd.svg">
    <img src="ci-cd.svg" alt="CI/CD diagram: checks on commit, push, pull request and merge" width="850">
  </a>
  <br>
  <em>What checks run, when and where (click to enlarge)</em>
</div>
