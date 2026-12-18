---
name: ai-web-skills
description: Master skill for creating complete, maintainable web source projects, then offering an explicit choice between full source/API delivery, an optional self-contained HTML bundle, or both—with evidence-led QA and a verified Markdown report.
license: MIT
---

# AI Web Skills — master skill

This repo's entry point. For every visual web task, load
`skills/design-intelligence/SKILL.md` with
`skills/frontend-design-pro/SKILL.md`, then route to the smallest required
UX, accessibility, copy, motion, mobile, verification, and reporting skills
listed in `AGENTS.md`. Follow `docs/AI-WORKFLOW.md` and the source-first
packaging choices in `docs/DELIVERY-MODES.md`.

The one-sentence version: **understand the real product, create its complete
editable source project and any required Node/API routes, test the actual
application, inspect desktop/mobile screenshots, fix from evidence, prepare
the verified Markdown report, then ask whether the user wants full source/API,
a single-file HTML bundle, or both.**

## Skills in this repo

- `design-intelligence` — product truth, evidence-led audit, UI/UX
  priorities, art direction, staged polish, and the visual gate.
- `frontend-design-pro` — distinctive design, anti-default, liquid
  glass, mobile recomposition, honest motion.
- `playwright-visual-check` — Playwright screenshots and the AI vision loop.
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

## Required source-first workflow

- **Create the actual source project first.** A full app may need separate
  HTML, CSS/Tailwind, JS/TypeScript, React components, package/config files,
  and Node `/api/*` routes. Build the files required by the brief; do not
  reduce an app request to one decorative/static HTML file.
- Use the smallest appropriate stack, honoring the repository and the user's
  constraints. Keep source editable and documented. `npm run build` is not a
  substitute for source creation or a valid handoff; run real configured
  builds only when that stack needs them for verification/deployment.
- Preserve behavior, routes, state, accessibility, and data flows. Do not
  fabricate APIs, mock a required backend, or embed secrets in browser code.
- After the app works, is tested, and its Markdown report is verified, ask the
  user which delivery mode they want: **full source + Node/API**, **one
  self-contained HTML bundle**, or **both**. Use `ask_user`; do not silently
  choose the packaging mode. See `docs/DELIVERY-MODES.md`.
- If a single-file bundle is selected, create it as an additional packaging
  step, inline compiled CSS/JS/assets, keep any required backend separate,
  and test the exact exported HTML. If full source/API is selected, retain
  the app structure and tested routes. If both, verify both outputs.

For all design tasks, use the product-specific brief template, choose and
justify the palette when the user gives creative freedom, and follow the
mandatory craft gate in `docs/PREMIUM-DESIGN-BAR.md`. Treat supplied images
as design evidence: extract useful principles, adapt them to the actual
product, and do not blindly clone. Record source/asset truth and review using
`docs/DESIGN-REVIEW-RUBRIC.md`. See `docs/THIRD-PARTY-NOTICES.md` for sources
and licensing boundaries behind the design synthesis.

## Final verification and delivery

1. Follow `docs/AI-WORKFLOW.md` and `docs/DELIVERY-MODES.md`; identify the
   actual source files, API boundaries, and available test/build commands.
2. Run repository tests, lint/typecheck/build checks that are configured and
   appropriate. Run `python3 tools/check.py <entry-html>` for applicable
   static checks, but do not mistake it for runtime/API proof.
3. Test the real app and its routes with Playwright, view 1440×900 and
   390×844 screenshots, check console/network/overflow/keyboard/flows, and
   fix every applicable WARN/FAIL.
4. Generate and verify the Markdown report using actual source/build output.
   The report must name the source project and separately list any optional
   standalone bundle; note skipped gates honestly.
5. Ask for delivery mode only after the source project, tests, and report are
   prepared. If the user selects a new bundle, generate and verify it before
   sending the final handoff.
6. Deploy only to an existing, authorized project. Verify the production
   route and required API; never claim deployment if access/build is blocked.

The verifier checks declared author and page SHA-256, but neither proves
identity. State that limit; a hash is an integrity reference, not a signature.
