# Single-file HTML delivery contract

This repository's default web-page deliverable is one complete, portable
`.html` file. It is the final artifact, not a sketch, screenshot, prototype,
or wrapper around a multi-file runtime. Follow this contract for new pages
and redesigns unless the user explicitly asks for another deployment shape.

## Output invariants

1. Deliver exactly one web artifact: `<slug>.html` (or `index.html` when a
   host requires that name). The file contains the page markup, all styles,
   all application JavaScript, and all client-side content/state needed for
   the requested behavior.
2. Put CSS in inline `<style>` blocks and executable JavaScript in inline
   `<script>` blocks. No external stylesheet, script, module import, font,
   image, icon, iframe, manifest, or runtime CDN. Use inline SVG, CSS, a
   system-font stack, or `data:` URLs for assets. Keep embedded media
   reasonably sized; do not bloat the artifact with unused assets.
3. Source web implementation is limited to HTML, CSS, JavaScript,
   TypeScript, Tailwind CSS, and React. TypeScript/JSX and Tailwind are
   authoring options, not browser-native formats: compile them into inline
   browser JavaScript/CSS before delivery. Bundle React and its required
   runtime into the HTML; do not load React from a CDN. Include required
   third-party license notices when distributing embedded runtime code.
4. Do **not** run the application's `npm run build` or claim that command
   produced the deliverable. When compilation is genuinely needed, invoke
   the narrow compiler directly (for example `esbuild` for TS/JSX or the
   Tailwind CLI), write temporary output outside the final deliverable,
   inline that output, and remove temporary files after verification.
   Prefer authoring directly in one HTML file when that is the simplest
   reliable solution. Do not add a build dependency just to concatenate
   trivial code.
5. Preserve the product's real behavior, content, accessibility, and
   state transitions when converting an existing app. A single-file output
   is not permission to replace working features with a static mockup.
   Inventory routes, components, data flows, and tests before porting, then
   map every required behavior to the final file and test it.

## Boundary: client file versus server capability

A browser HTML file cannot safely contain server code, private credentials,
secret API keys, or a server-side database. Never embed secrets or pretend
that client-only code implements secure authorization, payments, or private
data operations. If a task genuinely requires a server/API, preserve or
build that server separately only with user authorization, document the
boundary, and keep the user-facing frontend deliverable as one self-contained
HTML file. Any remote API call that remains must be explicitly required,
source-approved, and listed as a runtime dependency in the report. “One HTML”
does not mean “fake the backend” or “leak a key into JavaScript.”

## Packaging procedure (no `npm run build`)

1. Inspect the existing source and determine the smallest correct browser
   implementation. Keep allowed web code in the languages above.
2. For plain HTML/CSS/JS, write the final file directly. For TS/JSX or
   Tailwind, use an available direct compiler command—not a project build
   script—to produce browser code/CSS, then inline the output. Remove module
   imports and sibling-file references from the final HTML.
3. Embed images/icons as inline SVG or `data:` URLs. Replace remote fonts with
   suitable system fonts. Do not silently drop a dependency: embed it, replace
   it with a truthful local implementation, or identify the backend/resource
   as an explicit exception.
4. Save the final artifact at a clear path such as `dist/<slug>.html` or
   `examples/<slug>.html`. The artifact must be independently openable; no
   adjacent `.css`, `.js`, image, package install, or build step may be needed
   at handoff.
5. Run static checks on that exact final file. Check for external/local asset
   references, unresolved imports, placeholders, structural/accessibility
   floors, and all repository-specific warnings. Fix and rerun failures.
6. Serve that same file locally and inspect it in a real browser at 1440×900
   and 390×844 (plus relevant narrow/intermediate sizes). Test key flows,
   console errors, failed requests, overflow, keyboard behavior, and reduced
   motion. Open the page offline or block network access and verify there are
   no unapproved requests. View the screenshots before claiming completion.
7. Generate the mandatory Markdown report from the exact final HTML bytes;
   record its path, SHA-256, test commands/results, screenshots, limitations,
   and any explicitly authorized API dependency. Verify the report before
   delivery.

## Definition of “self-contained”

The delivered HTML has no required sibling assets and needs no external
resource to render its designed UI or run its client-side interactions. A
navigational link to another site is not a bundled asset, but it must not be
mistaken for an embedded dependency. A required remote API is a documented
exception, not an offline pass. State exactly what works offline and what
requires network/server access.

## Stop conditions

- If a required source asset, route behavior, API contract, or data shape is
  unknown, reproduce or ask; do not invent a substitute.
- If the requested behavior cannot be represented safely in a browser-only
  file, keep the backend separate and clearly explain why. Never place private
  logic or secrets in the HTML to satisfy a packaging rule.
- If an appropriate compiler/browser is unavailable, do not claim the bundle
  or runtime was verified. Deliver the strongest verified artifact and mark
  the missing gate honestly.
