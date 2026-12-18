# AI Workflow — from brief to shipped page

The step-by-step workflow an AI agent follows to produce a web page
with the best results using this repo's skills. Follow it in order.
Do not skip the product brief, browser visual check, review, or mandatory report; they are where quality and honest delivery are won or lost.

## Step 1 — Establish product truth and baseline

Load `skills/design-intelligence/SKILL.md` and
`skills/frontend-design-pro/SKILL.md`. Identify the artifact type,
product/job, audience/context, primary action, known facts/assets, and
unknowns. Detect the actual stack from repository files; do not guess.
For a redesign, capture the current UI and list behavior/content to
preserve before changing it. Classify findings as bug, usability risk,
visual mismatch, or optional preference. No redesign-by-fashion.

Use `docs/DESIGN-BRIEF-TEMPLATE.md` to record evidence and decisions.
If the user gave creative freedom, choose a direction and proceed;
ask only when a missing fact or decision materially blocks the task.

## Step 2 — Write the build brief (16 fields)

Use the template in `skills/frontend-design-pro/SKILL.md` §2:

1. Subject / audience / job
2. Concept (named)
3. Palette — agent-selected 4–6 named hex values with roles and a
   product/audience rationale; ask only if brand constraints block a choice
4. Type — families, roles, scale, line length
5. Radius system — one panel radius in px, pills justified
6. Layout — ASCII wireframe + alignment
7. Hero — the subject's most characteristic thing
8. The one bold thing
9. Motion — named mechanism + easing token + ms
10. Entrance choreography — shot list for the first 3 seconds
11. Texture/material — with recipe
12. Content — real copy or content file, **no invented numbers**
13. Breakpoints — recomposition per breakpoint
14. Accessibility — focus, contrast, reduced motion, live regions
15. Engineering floors — canvas DPR, loop pause, keyboard parity
16. Self-check — screenshot sizes, fix list, checker script

If the user supplied screenshots, record reference cue → meaning → product
adaptation → what not to copy in the brief. Keep structural/material
qualities that fit; improve legibility and accessibility defects rather
than copying them. Follow `docs/PREMIUM-DESIGN-BAR.md`.

Review the brief against the ban list (§4 of the skill) and the
product-fit test in `design-intelligence`: could this direction be
reused unchanged for three unrelated products? If yes, derive it again
from product facts/assets/audience. Record variance, density, motion,
and material as dials (not fixed recipes). Revise generic defaults;
say what changed and why.

## Step 3 — Write the copy first (humanizer + copywriting)

Draft all copy before coding. Run it through:

- `skills/humanizer/SKILL.md` — remove AI tells (not-X-but-Y,
  closers, triads, dashes, stock words, bold labels).
- `skills/human-copywriting/SKILL.md` — plain verbs, sentence case,
  buttons that say what happens, errors that explain + fix.

Verify content honesty (`skills/content-honesty/SKILL.md`): every
number sourced, no placeholders, no invented testimonials.

## Step 4 — Create the complete, editable source project

Map each section/component to user question → truthful content → action →
state. Inspect the existing source, routes, data flows, assets, and tests to
understand the real product and preserve its behavior. Follow
`docs/DELIVERY-MODES.md`: build the actual source project first, not just a
single HTML export.

- Create every real source file the brief requires: HTML entry, CSS/Tailwind,
  JavaScript/TypeScript, React components when useful, package/config files
  when the stack needs them, and Node `/api/*` routes when a backend is
  required. Do not create boilerplate files that the app does not need.
- Use the smallest appropriate existing stack and keep the source editable.
  A production build such as `npm run build` may be run when the configured
  framework requires it for verification/deployment, but it is never a
  substitute for authoring or handing over the complete source tree.
- Preserve real routes, states, accessibility, and data flow; never replace
  an app with a decorative mockup to simplify delivery.
- Do not put server logic, private keys, or secrets in browser code. If the
  task needs a database, auth, payment, or private API, keep the authorized
  Node/backend boundary explicit and test the actual endpoint. Never fake
  server success.
- Keep any optional standalone HTML export as a separate packaging step
  after the complete source is built and tested. A bundle can contain only
  browser code; server/API behavior remains separately deployed.

## Step 5 — Source and entry checks

Run the source project's configured tests, lint/type checks, and its real
production build when the stack requires one. Also run the repository static
checker on the relevant HTML entry:

```bash
python3 tools/check.py path/to/entry.html
```

Strict mode is **0 FAIL, 0 WARN** for applicable checks. Record what static
HTML scanning cannot prove: hydrated components, API behavior, keyboard
operation, runtime state, and visual quality. Fix each warning and rerun; do
not hide an inapplicable check instead of recording its limit.

## Step 6 — Playwright visual check (mandatory)

Follow `docs/PLAYWRIGHT-GUIDE.md`:

Run the actual app, not only a static HTML export. Use the source project's
documented dev/preview command and exercise its real routes and Node API.
For a simple static project, a local server is sufficient:

```bash
python3 -m http.server 8000
node examples/playwright-check.mjs http://127.0.0.1:8000/<entry>.html
```

When a backend is required, start that authorized service separately and
verify the real same-origin `/api/*` calls or the documented API origin. For
an offline/static page, block network and verify no required assets are fetched.
After the source app passes, test any optional packaged HTML independently.

Capture 1440×900 and 390×844, plus 1024/768 or 320 CSS px when
relevant. **View** desktop and mobile screenshots. Run browser-console,
failed-request, overflow, keyboard and primary-flow checks. Fix one
issue at a time and re-run the same reproduction. Record the evidence
and remaining limits. Never claim a fix worked without re-running it;
never claim to have viewed an image you could not see. See
`skills/evidence-first/SKILL.md` and the concrete review questions in
`docs/DESIGN-REVIEW-RUBRIC.md`.

## Step 7 — Design review (no score theatre)

Follow `skills/design-review/SKILL.md`,
`docs/DESIGN-REVIEW-RUBRIC.md`, and `docs/PREMIUM-DESIGN-BAR.md`: known
failure list, product/brief fit, supplied-reference translation, visual
craft, visible interface states, keyboard/reduced motion, responsive
behavior, and asset/copy truth. Point out the evidence. Preserve working behavior
on redesigns; call a preference a preference. Do not average a serious
accessibility or product-truth blocker into a flattering score.

## Step 8 — Evidence summary

Record in `skills/evidence-first/SKILL.md` format:

- Reproduced: exact command/page/interaction + result
- Measured: exact checker output, browser sizes/results, screenshots
- Fixed: each warning/error + exact change and retest
- Re-verified: same reproduction, now passing
- Not verified: what could not be checked and why

## Step 9 — Report, ask delivery mode, and hand off

Follow `skills/mandatory-report/SKILL.md`:

1. Scaffold: `python3 tools/generate-report.py <entry.html> --name <slug>`
2. Fill all 8 sections from `docs/REPORT-TEMPLATE.md` with real
   tool output (checker, screenshots, fix list).
3. Verify locally: `python3 tools/verify-report.py <entry.html> <report.md>`
   must print **ĐẠT** (exit 0). Run `node tools/test-verifier-api.cjs` only
   when the current task changes the report verifier or its API.
4. For a published verifier with the API deployed, POST the same exact
   built HTML and report to its documented `/api/verify` endpoint. Save
   the HTTP status, JSON verdict, and any failing reasons as evidence.
   The web UI calls that endpoint itself and must fail closed when the
   endpoint is unreachable. Never invent an endpoint or report a local
   check as a server/API pass. If the production API has not been
   deployed or its endpoint is unavailable, report this as a blocker;
   do not claim the last API gate passed.
5. Re-run checks after fixes. Once the complete source app, QA, and report
   are ready, use `ask_user` to offer: keep the full source + Node/API,
   package an optional self-contained HTML bundle, or deliver both. Do not
   choose silently. If a bundle is selected, generate it now, test its exact
   bytes, update and re-verify the report, then present the selected source
   tree/artifact paths and report. If source/API is selected, do not flatten
   the project into one HTML file.

No report = task not done. A report that fails verification means
fix the page or the report, re-verify, re-send.

## Skill routing cheat-sheet

| Situation | Skill to load |
|-----------|---------------|
| Any new page or redesign | `design-intelligence` + `frontend-design-pro` |
| After building, before "done" | `playwright-visual-check` + `design-review` |
| Writing/editing any prose | `humanizer` + `human-copywriting` |
| Adding animation/interaction | `motion-and-interaction` |
| Mobile layout problems | `mobile-first-design` |
| Stats, testimonials, pricing | `content-honesty` |
| Keyboard/contrast/screen reader | `accessibility-first` |
| Every task (no guessing, zero warnings) | `evidence-first` — load with the task skill |
| Finished a web page (report required) | `mandatory-report` — always the last step |

Load the smallest set that covers the task. Loading every skill for
every task wastes context and produces muddled output.
