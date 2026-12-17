---
name: ai-web-skills
description: Master skill for AI-built web pages. Routes visual work through design-intelligence and frontend-design-pro, then to the smallest required UX, accessibility, copy, motion, mobile, verification, and reporting skills.
license: MIT
---

# AI Web Skills — master skill

This repo's entry point. For every visual web task, load
`skills/design-intelligence/SKILL.md` with
`skills/frontend-design-pro/SKILL.md`, then route to the smallest
specialist set in `AGENTS.md` and follow `docs/AI-WORKFLOW.md`.

The one-sentence version: **understand the product, write a specific
brief and truthful copy, build in the detected stack, check statically
and in a real browser, inspect desktop/mobile, fix from evidence, and
send the verified Markdown report.**

Skills in this repo:

- `design-intelligence` — product truth, evidence-led audit, UI/UX
  priorities, art direction, staged polish, and the visual gate.
- `frontend-design-pro` — distinctive design, anti-default, liquid
  glass, mobile recomposition, honest motion.
- `playwright-visual-check` — Playwright screenshots and the AI
  vision loop.
- `humanizer` — remove AI writing patterns (adapted from
  blader/humanizer, MIT).
- `human-copywriting` — plain human web copy.
- `motion-and-interaction` — springs, waves, light, choreography.
- `accessibility-first` — keyboard, focus, contrast, reduced motion.
- `mobile-first-design` — breakpoints, snap, safe areas.
- `content-honesty` — no invented numbers or placeholders.
- `design-review` — evidence-based review before shipping.
- `evidence-first` — no guessing, no subjective claims; fix every
  warning/error until tools report zero. Load with every task.
- `mandatory-report` — every finished web gets an MD report sent to
  the user; report must pass CLI/web verification before delivery.

For all design tasks, use the product-specific brief template,
record source/asset truth, and review using `docs/DESIGN-REVIEW-RUBRIC.md`.
See `docs/THIRD-PARTY-NOTICES.md` for the sources and licensing boundaries
behind the design synthesis.

Build in the detected stack and preserve its project: React,
TypeScript, Tailwind, and other framework tasks require the real
production build and deploy output, not a hand-written HTML replacement.
Run the appropriate lint/typecheck/tests and browser checks against
that build. Then finish with the mandatory report: run
`tools/generate-report.py` on the actual built entry file, fill all 8
sections with evidence, run `tools/verify-report.py` until it says ĐẠT,
run `node tools/test-verifier-api.cjs`, and POST to the deployed
verifier `/api/verify` for the final server gate. The UI must fail closed
when that API is unavailable; never invent a success. Present the report
file and exact deployable artifact path. The verifier checks declared author and page SHA-256,
but those do not cryptographically prove identity; be explicit about
that limitation and never imply it does.
