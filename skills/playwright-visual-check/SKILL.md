---
name: playwright-visual-check
description: Use Playwright to screenshot, test, and self-check web pages at desktop and mobile sizes. Use after building any page, before declaring it done. Covers install, screenshot scripts (Node and Python), console/network checks, overflow detection, and the AI vision loop.
license: MIT
---

# Playwright Visual Check — AI Instructions

Use Playwright to **look at your own work** before finishing. This is the
single biggest quality lever for AI-built web pages: build, screenshot,
view the image, fix, re-screenshot. Claude Fable 5.2's design advantage
comes from exactly this loop — vision scores jumped because the model
reads its own screenshots and catches what is off.

Full guide: `docs/PLAYWRIGHT-GUIDE.md`. Ready scripts:
`examples/playwright-check.mjs` and `examples/playwright-check.py`.

## When to use

- After every page build or redesign, before saying "done".
- After any CSS/layout change that could affect spacing, gutters, or
  truncation.
- When the user reports "looks broken on mobile" — reproduce at 390px
  first, then fix.

## The mandatory loop

1. **Serve the exact final HTML artifact** locally, for example:
   `python3 -m http.server 8000 --directory dist`. The source target must
   be the packaged `.html` file, not an unbundled component/dev route.
   A local server matches deployment path handling; `file://` may be used
   for a separate offline-open check.
2. **Screenshot** at 1440×900 (desktop) and 390×844 (mobile).
3. **View the screenshots** (read the image files). Look for: lost side
   gutters, truncated labels, tags covering chips/dates, tiny figures,
   orphaned footer columns, blank sections, horizontal overflow.
4. **Check console + network**: zero page errors and failed requests; no
   external/local asset loads are allowed. Explicitly authorized backend/API
   calls are documented exceptions and must be tested separately. Also block
   other outbound requests once to verify the standalone UI works offline.
5. **Fix** the worst issue only, re-screenshot, repeat until clean.
6. **Run the checker**: `python3 tools/check.py your-page.html`.

## Quick commands

```bash
# Install (Node)
npm init -y && npm i -D @playwright/test
npx playwright install chromium

# Install (Python)
pip install playwright && playwright install chromium

# One-shot screenshot (no script needed)
npx playwright screenshot --viewport-size=1440,900 http://localhost:8000/page.html desktop.png
npx playwright screenshot --viewport-size=390,844 http://localhost:8000/page.html mobile.png

# Ready-made check (screenshots + console + overflow + interactions)
node examples/playwright-check.mjs http://localhost:8000/examples/trang-gioi-thieu.html
python3 examples/playwright-check.py http://localhost:8000/examples/trang-gioi-thieu.html
```

## What the ready script checks

- Screenshots at 1440×900 and 390×844 saved to `screenshots/`.
- Console errors and failed network requests (must be zero).
- Horizontal overflow: `scrollWidth > clientWidth` on both sizes.
- Truncated text: elements whose `scrollWidth > clientWidth` with
  `overflow: hidden` and no ellipsis intent.
- Interactive smoke test: click every button/link, confirm no errors.
- Keyboard: Tab through the page, confirm a visible focus indicator.

## Rules for AI agents

- **Always view the screenshot yourself.** A screenshot you did not look
  at proves nothing. If you cannot view images, say so and run the
  script's numeric checks (overflow, errors) instead.
- **Fix one thing per iteration.** Re-screenshot after each fix so you
  know what caused what.
- **Never hide sections to make screenshots pass.** Blank full-page
  screenshots from `display:none` until scroll are a known failure —
  content must render without interaction.
- **Mobile first when in doubt.** Most truncation/overflow bugs only
  appear at 390px. Check mobile before desktop if time is short.
- **Record what you fixed.** Put screenshot findings, exact checker
  output, fixes, and unverified items in the mandatory Markdown report
  (`skills/mandatory-report/SKILL.md`). Verify it and present the file
  to the user. The report verifier checks that viewport sizes are
  declared; it does not view or authenticate screenshot pixels.

## Playwright MCP (optional, for Claude Code / Cursor)

If your environment supports MCP, add the Playwright MCP server to get
`browser_navigate`, `browser_screenshot`, `browser_snapshot`, and
`browser_console_messages` tools directly:

```json
{
  "mcpServers": {
    "playwright": { "command": "npx", "args": ["@playwright/mcp@latest"] }
  }
}
```

Use `browser_snapshot` (accessibility tree) to verify semantics and
focus order, and `browser_screenshot` for the vision loop.
