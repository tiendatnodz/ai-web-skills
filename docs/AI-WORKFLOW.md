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
3. Palette — 4–6 named hex values, each with a job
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

## Step 4 — Preserve behavior, then package one HTML file

Map every section/component to user question → truthful content → action →
state. Inspect the existing source, routes, data flows, assets, and tests to
learn the real product; preserve required behavior, not a framework-specific
multi-file delivery. The non-negotiable output contract is
`docs/SINGLE-FILE-HTML-CONTRACT.md`.

- Final frontend artifact: one independently openable `.html` file with
  inline CSS, browser JavaScript, and all required client-side assets.
- Allowed web-source languages: HTML, CSS, JavaScript, TypeScript, Tailwind
  CSS, and React. Compile TS/JSX and Tailwind output into inline browser
  JavaScript/CSS. Bundle the React runtime; no CDN or sibling runtime files.
- **Do not run `npm run build`.** Author simple work directly in HTML. If
  transformation is necessary, invoke a narrow compiler directly (such as
  esbuild or the Tailwind CLI), inline its output into the final HTML, and
  remove temporary build files. Do not add a tool or dependency without a
  demonstrated need.
- Embed images/icons with inline SVG or `data:` URLs. Use system fonts. No
  remote stylesheet, script, font, image, module, iframe, or CDN asset.
- Do not silently omit a route, interaction, state, or data behavior from an
  existing app to make bundling easier. Reimplement and test it in the file.
- A browser file cannot contain secure server logic or secrets. If auth,
  payments, private data, or a database requires a backend, preserve/build
  that server separately only when authorized. Keep the frontend as one HTML
  file; disclose each approved network/API dependency and never fake backend
  success.

Save the exact deliverable as `<slug>.html` (or `index.html` if required by
the host). Temporary compiler output is not a deliverable and must not be
referenced by the page. Do not label the artifact self-contained until it
renders and its client-side interactions work without sibling files or
unapproved network requests.

## Step 5 — Static check

Run repository tests and the strict static checker against the exact final
HTML artifact (not a source mockup or an intermediate bundle):

```bash
python3 tools/check.py dist/<slug>.html
```

Check that styles/scripts/assets are inline, no unresolved module imports or
local sibling files remain, and no unapproved external dependency is needed.
Record what the static scan cannot prove: runtime states, visual quality,
keyboard operation, and interactions still need Playwright. Strict mode is
**0 FAIL, 0 WARN** for applicable checks. Fix each warning and re-run; never
hide an inapplicable check instead of recording its limit.

## Step 6 — Playwright visual check (mandatory)

Follow `docs/PLAYWRIGHT-GUIDE.md`:

Serve the exact final HTML file locally (and only the explicitly approved
backend, if the product requires one), then run Playwright against that file:

```bash
python3 -m http.server 8000 --directory dist
node examples/playwright-check.mjs http://127.0.0.1:8000/<slug>.html
```

Also block outbound requests or run offline to verify no unapproved runtime
asset is fetched. The browser checks must target the same bytes whose SHA-256
will appear in the final report—not a development server that substitutes
other files.

Capture 1440×900 and 390×844, plus 1024/768 or 320 CSS px when
relevant. **View** desktop and mobile screenshots. Run browser-console,
failed-request, overflow, keyboard and primary-flow checks. Fix one
issue at a time and re-run the same reproduction. Record the evidence
and remaining limits. Never claim a fix worked without re-running it;
never claim to have viewed an image you could not see. See
`skills/evidence-first/SKILL.md` and the concrete review questions in
`docs/DESIGN-REVIEW-RUBRIC.md`.

## Step 7 — Design review (no score theatre)

Follow `skills/design-review/SKILL.md` and
`docs/DESIGN-REVIEW-RUBRIC.md`: known failure list, product/brief fit,
visible interface states, keyboard/reduced motion, responsive behavior,
and asset/copy truth. Point out the evidence. Preserve working behavior
on redesigns; call a preference a preference. Do not average a serious
accessibility or product-truth blocker into a flattering score.

## Step 8 — Evidence summary

Record in `skills/evidence-first/SKILL.md` format:

- Reproduced: exact command/page/interaction + result
- Measured: exact checker output, browser sizes/results, screenshots
- Fixed: each warning/error + exact change and retest
- Re-verified: same reproduction, now passing
- Not verified: what could not be checked and why

## Step 9 — Mandatory report (last step, always)

Follow `skills/mandatory-report/SKILL.md`:

1. Scaffold: `python3 tools/generate-report.py <page> --name <slug>`
2. Fill all 8 sections from `docs/REPORT-TEMPLATE.md` with real
   tool output (checker, screenshots, fix list).
3. Verify locally: `python3 tools/verify-report.py <built-entry.html> <report.md>`
   must print **ĐẠT** (exit 0). Run the API contract test in this repo:
   `node tools/test-verifier-api.cjs`.
4. For a published verifier with the API deployed, POST the same exact
   built HTML and report to its documented `/api/verify` endpoint. Save
   the HTTP status, JSON verdict, and any failing reasons as evidence.
   The web UI calls that endpoint itself and must fail closed when the
   endpoint is unreachable. Never invent an endpoint or report a local
   check as a server/API pass. If the production API has not been
   deployed or its endpoint is unavailable, report this as a blocker;
   do not claim the last API gate passed.
5. Re-run all checks after fixes and present the report file to the user
   with its exact filename, plus the verified build output path.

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
