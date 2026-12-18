# Source-first web delivery and packaging choices

This repository produces a complete, maintainable web project first. A
single-file HTML export is an optional packaging choice, not the default
source of truth and not a substitute for creating the application's files.
At the end of implementation and QA, ask the user which delivery they want:
keep the full source/API project, package the client as one HTML, or receive
both.

## 1. Build the real source project first

Inspect the repository and preserve its working behavior, routes, assets,
data flows, and conventions. Create all files actually needed by the product;
do not stop after writing a lone `index.html` when the brief calls for an
application or API system.

Use the smallest suitable stack from the user's allowed tools and the existing
project. Supported web implementation technologies include:

- HTML for document structure and page entry points;
- CSS or Tailwind CSS for styling;
- JavaScript or TypeScript for client behavior;
- React when component/state complexity justifies it;
- Node.js for authorized server-side routes, server rendering, and `/api/*`
  handlers when the product requires a backend.

Typical source layout (adapt it to the real stack; do not create empty files
just to imitate this tree):

```text
project/
├── index.html                 # or framework entry HTML
├── src/
│   ├── main.tsx               # or main.js / main.ts
│   ├── components/            # real reusable UI, when useful
│   └── styles.css              # CSS or Tailwind entry/styles
├── api/                        # Node handlers only when required
├── public/                     # licensed/local assets when required
├── package.json                # only when the chosen tooling needs it
├── tsconfig.json               # only for TypeScript
└── README.md                   # run, test, API/env, and deployment steps
```

The source tree is the editable source of truth. A generated `dist/`, bundle,
or standalone HTML may be added later, but never deliver only that output
when the user asked for the complete source project.

## 2. Build and verification commands

Do not confuse “create a complete project” with “run `npm run build` and hand
over only the build output.” Create and preserve the actual HTML/CSS/JS/TS/
React/Node source files first. If the chosen stack has a required compiler or
production build, it may be run for verification/deployment after source
creation; report the exact command and keep the source tree in the handoff.
Do not run a build script when the project does not need one, and do not
invent a build command.

Run the appropriate stack checks: unit/API tests, lint/type checks where
configured, a real framework build where applicable, plus Playwright against
the actual app and routes. Do not treat static HTML checks as proof that a
React runtime, API, or data flow works. Measure, inspect screenshots, and fix
WARN/FAIL results before claiming completion.

## 3. Optional packaging mode A — one self-contained HTML

Only produce this after the user selects it (or explicitly requested it
beforehand). Package the **client-side** implementation into one `.html` file:
inline its CSS and browser JavaScript; bundle/compile React, TypeScript, or
Tailwind output as needed; embed assets; remove required sibling assets and
runtime CDNs. Test the actual exported bytes, including offline behavior and
runtime interactions. A browser HTML file cannot contain a secure Node server
or hide server secrets.

If the source project uses `/api/*`, auth, a database, payments, or private
data, retain those server capabilities separately. The optional HTML bundle
may call the explicitly authorized API, but must not fake an endpoint, embed
credentials, or claim offline operation if it needs a server. Explain what
remains outside the HTML.

## 4. Optional packaging mode B — full source and API project

Keep the editable source tree and server/API routes. Include only necessary
configuration, a safe `.env.example` with placeholder names (never real
secrets), exact run/test/deploy commands, and a clear API contract. Preserve
same-origin `/api/*` routing when deploying together; if frontend and backend
are hosted separately, document the real URL/config and CORS requirements.
Never infer a project, endpoint, or deployment permission.

## 5. Ask the delivery-mode question at the end

After implementation, QA, and the Markdown report are ready, ask one concise
question using the user-choice UI. Do not ask it up front when you can first
build and test the complete source project. Suggested question: **“Bạn muốn
mình bàn giao theo cách nào?”** Offer:

1. **Giữ full source + hệ thống Node/API** — deliver the maintainable project
   and its tested routes.
2. **Gói thêm một HTML tự chứa** — include a client-only HTML bundle; retain
   the backend separately wherever required.
3. **Cả hai** — deliver the complete project and a tested single-file export.

Do not silently pick a packaging mode after the user asked to choose. If the
user chooses the single-file mode, bundle and re-test it before the final
handoff. If they choose source/API mode, do not flatten the project into one
HTML. If they choose both, verify both deliverables independently.

## 6. Report and deployment

The mandatory Markdown report must say which delivery mode was selected,
list the source tree and any generated artifact, record the real commands and
results, document API/backend boundaries, and identify what was not verified.
For a single-file export, calculate the report hash from those exact HTML
bytes. For a full project, report the actual entry route and deployable
project/runtime; do not pretend the API is contained in a static page.

Deploy only to an existing, authorized project. Confirm project identity and
permissions, run the correct deployment command/tool, then verify the actual
production route/API. A blocked build or missing auth is a blocker, not a
successful deployment.
