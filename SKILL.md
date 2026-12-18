---
name: ai-web-skills
description: Master skill for building distinctive, evidence-checked web pages whose final frontend ships as one self-contained HTML file, with inline CSS/JavaScript, real-browser QA, and a verified Markdown report.
license: MIT
---

# AI Web Skills — master skill

This repo's entry point. For every visual web task, load
`skills/design-intelligence/SKILL.md` with
`skills/frontend-design-pro/SKILL.md`, then route to the smallest required
UX, accessibility, copy, motion, mobile, verification, and reporting skills
listed in `AGENTS.md`. Follow `docs/AI-WORKFLOW.md` and the non-negotiable
output rules in `docs/SINGLE-FILE-HTML-CONTRACT.md`.

The one-sentence version: **understand the real product, write a specific
brief and truthful copy, preserve required behavior, deliver one self-contained
HTML file, check that exact file statically and in a real browser, inspect
desktop/mobile screenshots, fix from evidence, and send the verified Markdown
report.**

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

## Required frontend artifact

- The default final web deliverable is **one portable `.html` file** with
  markup, CSS, JavaScript, and all client-side assets embedded. No required
  sibling `.css`, `.js`, image/font files, external runtime, or CDN.
- Use only HTML, CSS, JavaScript, TypeScript, Tailwind CSS, and React for
  web-source implementation. TypeScript/JSX/Tailwind must be compiled and
  inlined into browser-ready JavaScript/CSS. Keep required React runtime
  inside the file; include applicable license notices.
- **Do not run `npm run build` or claim it produced this artifact.** Write simple
  pages directly in HTML. If transpilation is needed, call a narrow compiler
  directly and inline its output into the final HTML; remove temporary files.
- Preserve the real product behavior while packaging. A single file must not
  become a static mockup or pretend to replace secure server-side behavior.
  Keep necessary server/API capabilities separate, never embed secrets, and
  disclose any required network/API dependency.
- Test the exact final file offline or with network blocked (except explicitly
  authorized APIs), run static checks, view 1440×900 and 390×844 screenshots,
  and generate the final report/hash from those exact bytes. Do not say
  “self-contained,” “verified,” or “deployed” unless the matching checks ran.

For all design tasks, use the product-specific brief template, record
source/asset truth, and review using `docs/DESIGN-REVIEW-RUBRIC.md`. See
`docs/THIRD-PARTY-NOTICES.md` for sources and licensing boundaries behind the
design synthesis.

## Final verification and delivery

1. Follow `docs/SINGLE-FILE-HTML-CONTRACT.md` and build the final frontend
   artifact as one `.html` file.
2. Run `python3 tools/check.py <final-page.html>` and relevant repository
   tests. Fix all applicable WARN/FAIL results and rerun.
3. Test the exact file in Playwright, view desktop/mobile screenshots, and
   record measured outcomes and limitations.
4. Run `tools/generate-report.py` on that exact final HTML, fill all 8
   sections with evidence, author declaration, SHA-256, and screenshot paths.
   Run `tools/verify-report.py` until it says `ĐẠT`; report mismatch or
   unavailable gates honestly.
5. If the task is the verifier or its API is part of the requested deliverable,
   also run `node tools/test-verifier-api.cjs` and POST to the deployed
   verifier `/api/verify` only when that endpoint has been tested and is
   reachable. Do not require a server endpoint for unrelated static pages.
6. Present the report file and exact HTML artifact path. State whether the
   target deploy was actually created and verified; never claim deployment
   without project access and a successful production check.

The verifier checks declared author and page SHA-256, but neither proves
identity. State that limit; a hash is an integrity reference, not a signature.
