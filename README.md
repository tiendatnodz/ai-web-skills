# AI Web Skills — bộ skill để AI làm web có kết quả tốt nhất

> A collection of agent skills that make AI-built web pages look
> human-designed, not AI-generated. Built on Anthropic's
> `frontend-design` skill, upgraded to Fable-grade, combined with
> humanizer and Playwright visual checking.

**Tiếng Việt:** Repo này gom các skill giúp AI (Claude, Cursor,
Copilot…) làm web đẹp, tự kiểm tra bằng ảnh chụp, và viết copy như
người thật. Mở `AGENTS.md` để AI đọc hướng dẫn, hoặc copy thư mục
`skills/<tên>/` vào thư mục skills của công cụ bạn dùng.

## Skills included / Các skill đi kèm (12 skill)

| Skill | What it does |
|-------|--------------|
| `design-intelligence` | New unified design-lead workflow: product truth, UX priority, evidence-based anti-slop audit, art direction, staged polish, visual gate |
| `frontend-design-pro` | Fable-grade upgrade of Anthropic's frontend-design: 16-field build brief, anti-default list, honest motion, liquid glass, mobile recomposition |
| `playwright-visual-check` | Screenshot at 1440 + 390, view, fix, re-screenshot — the AI vision loop |
| `humanizer` | Remove AI writing patterns (adapted from [blader/humanizer](https://github.com/blader/humanizer), MIT) |
| `human-copywriting` | Plain, human web copy: buttons, errors, empty states |
| `motion-and-interaction` | Springs, waves, pointer light, entrance choreography |
| `accessibility-first` | Keyboard, focus, contrast, reduced motion, forced-colors |
| `mobile-first-design` | Recompose per breakpoint, snap carousels, safe areas |
| `content-honesty` | No invented numbers, no placeholders, no fake testimonials |
| `design-review` | Evidence-based review: screenshots + checker + fix list |
| `evidence-first` | No guessing, no subjective claims: reproduce, measure, fix every warning/error until 0 FAIL / 0 WARN |
| `mandatory-report` | Every finished web gets a Markdown report file sent to the user; verifier web checks it |

## Docs / Tài liệu

| File | Purpose |
|------|---------|
| `AGENTS.md` | Instructions AI agents read first (Claude Code, Cursor…) |
| `docs/DELIVERY-MODES.md` | Source-first project rules, optional HTML bundle, Node/API boundaries, and final delivery-mode question |
| `docs/AI-WORKFLOW.md` | Product truth → brief → structure/copy → single-file package → browser review → report |
| `docs/PLAYWRIGHT-GUIDE.md` | Full Playwright guide for AI: install, screenshots, MCP, CI |
| `docs/CHECKLIST.md` | Master ship-ready checklist |
| `docs/PROMPT-TEMPLATES.md` | Copy-paste prompts (EN + VI) |
| `docs/DESIGN-SYSTEM.md` | Tokens: palette, type, radius, glass, easing |
| `docs/TROUBLESHOOTING.md` | Playwright, glass, mobile, checker fixes |
| `docs/DESIGN-BRIEF-TEMPLATE.md` | Product facts, audience, experience map, token decisions, responsive plan |
| `docs/DESIGN-REVIEW-RUBRIC.md` | Evidence-led review across product fit, design, a11y, mobile, engineering |
| `docs/PREMIUM-DESIGN-BAR.md` | Mandatory art direction, visual craft, reference translation, and screenshot proof gate |
| `docs/ASSET-AND-COPY-TRUTH.md` | Content provenance, asset rights, truthful mockups and UI states |
| `docs/THIRD-PARTY-NOTICES.md` | Sources, attribution, license notes and adaptation boundaries |
| `docs/REPORT-TEMPLATE.md` + `docs/REPORT-GUIDE.md` | Mandatory report template and how to verify reports |
| `examples/report-verifier.html` + `api/verify.js` | Browser verifier + same-origin Vercel API (`POST /api/verify`); deployment must include both |
| `tools/generate-report.py` | Scaffold report with real checker output and page SHA-256 |
| `tools/validate-skills.py` | Validate skill frontmatter, README count/routing, source notices and required license files |
| `tools/verify-report.py` | CLI verifier: all 8 headings, exact checker counts, declared author, page hash |
| `tools/test-report-verifier.py`, `tools/test-report-verifier-web.mjs`, `tools/test-verifier-api.cjs` | CLI, UI/API fail-closed, and API contract/tamper/limits tests |

## Quick start / Bắt đầu nhanh

1. Read `AGENTS.md` and load `design-intelligence` +
   `frontend-design-pro` for visual web work.
2. Fill `docs/DESIGN-BRIEF-TEMPLATE.md`; let the agent choose and justify
   the palette when given freedom. Follow `docs/PREMIUM-DESIGN-BAR.md` and
   review assets/facts against `docs/ASSET-AND-COPY-TRUTH.md`.
3. Audit the actual screen and preserve its real behavior. Build the complete
   editable source project—including its React/TypeScript/Tailwind files and
   Node API routes when needed—using `docs/DELIVERY-MODES.md`. Test the actual
   app; then ask whether to keep full source/API, add a single-file HTML
   bundle, or deliver both. Never omit features, fake APIs, or embed secrets.

```bash
# 1. Use the skills (Claude Code) — install both for visual work
cp -r skills/design-intelligence ~/.claude/skills/
cp -r skills/frontend-design-pro ~/.claude/skills/

# 2. Static check any page
python3 tools/check.py examples/trang-gioi-thieu.html

# 3. Visual check with Playwright (Node)
npm i -D @playwright/test && npx playwright install chromium
python3 -m http.server 8000 &
node examples/playwright-check.mjs http://localhost:8000/examples/trang-gioi-thieu.html
# → view screenshots/desktop-1440.png and screenshots/mobile-390.png

# 4. After EVERY finished web, scaffold + fill + verify + send a report
python3 tools/generate-report.py path/to/page.html --name page-slug
# Fill all remaining sections, then:
python3 tools/verify-report.py path/to/page.html BAO-CAO-page-slug-YYYY-MM-DD.md
# Must return ĐẠT. The hosted verifier also requires its /api/verify function.
node tools/test-verifier-api.cjs
# For local browser testing of UI + real API, use:
node tools/verifier-dev-server.cjs 8000
node examples/report-verifier-check.mjs http://localhost:8000/examples/report-verifier.html
```

## Example / Ví dụ

`examples/trang-gioi-thieu.html` — a complete single-file page built
with these skills: liquid glass, canvas waves, live clock, working
chat demo, dark mode, mobile snap carousels. Open it in a browser.
Ask the chat about "skill" to see how it was built.

## Why this exists / Vì sao có repo này

Claude Fable 5.2 (Nov 2026) proved that AI design quality comes from
**taste + vision + process**: a written brief, screenshots the model
actually looks at, and honest content. Without direction, models fall
back on the same cream + serif + slanted-word look and invent
statistics. These skills encode the process so any agent — not just
Fable 5.2 — produces distinctive, checked, human-sounding pages.

## Sources and licensing

`design-intelligence` is an original synthesis of useful public methods
from Anthropic Frontend Design, UI/UX Pro Max, Taste-Skill, and Unslop.
No upstream data catalog, scripts, hook, or visual assets are bundled.
Attribution and scope are documented in `NOTICE` and
`docs/THIRD-PARTY-NOTICES.md`; when upstream search tooling isn't
installed, agents must not claim they searched its catalogs.

## License

Original repository content: MIT, except separately identified third-party
material. Apache-2.0 and CC-BY-4.0 notices are included in `LICENSE.txt`,
`licenses/`, and `NOTICE`. See `docs/THIRD-PARTY-NOTICES.md` for exact
scope. The `humanizer` skill is adapted from
[blader/humanizer](https://github.com/blader/humanizer) (MIT).
`frontend-design-pro` is an upgrade of Anthropic's `frontend-design`
skill; see its header for terms.
