---
name: design-intelligence
description: Unified design-lead workflow for building, redesigning, and reviewing web UI. Synthesize distinctive art direction, UI/UX evidence, taste-led restraint, anti-slop diagnosis, accessible responsive systems, stack-aware implementation, and visual proof. Use with frontend-design-pro for every visual web task.
license: MIT
---

# Design Intelligence — art direction, UX evidence, and visual craft

> A synthesis written for this repository. It draws on the ideas and
> public methods of Anthropic Frontend Design, UI/UX Pro Max,
> Taste-Skill, and Unslop; it is not a copy of their files or datasets.
> See `docs/THIRD-PARTY-NOTICES.md` for sources, attribution, licenses,
> and the scope of adaptation.

Use this with `skills/frontend-design-pro/SKILL.md`. That skill owns
our 16-field build brief and local design floors. This skill owns the
synthesis: product understanding → evidence-backed direction →
structure and tokens → implementation → critique. Apply
`docs/PREMIUM-DESIGN-BAR.md` as a mandatory quality gate for visual work.
For non-visual backend work, skip it.

## Authority order — resolve conflicts before designing

1. User instructions and supplied brand assets/content.
2. Product truth, legal/privacy constraints, and accessibility.
3. Existing product conventions in a redesign, unless user asks to
   change them.
4. This repo's `AGENTS.md`, `frontend-design-pro`, and workflow.
5. Optional reference searches and style suggestions.

A source skill is not permission to override a user's direction.
Don't cargo-cult its restrictions (e.g. a fixed photo count, a fixed
section height, a single palette, or no captions) when the brief,
product, accessibility, or platform calls for something else. Keep
user-requested liquid glass or other style when it fits; never apply it
as a universal default.

## 1. Identify the thing before choosing the look

Write five plain facts before code:

- **Artifact:** marketing page, editorial page, product UI, dashboard,
  commerce, portfolio, native/mobile surface, or other.
- **Product and job:** what it is; what the user is trying to do.
- **Audience and context:** who, device, environment, frequency,
  pressure level, and relevant accessibility needs.
- **One primary action:** what should happen after the first screen.
- **Known truth vs unknown:** supplied content/assets/facts vs gaps.

Inspect the repository (`package.json`, lockfiles, framework config,
and entry files) to understand the source and preserve its real behavior
and working states during redesign. Create the complete editable project
in the appropriate source stack before choosing a packaging mode; follow
`docs/DELIVERY-MODES.md`. A real configured build may be run for validation,
but it does not replace source files in the handoff. Never silently assume
a framework or invent a feature, metric, customer, price, location, quote,
or product screenshot. Ask if an unknown blocks a factual decision;
otherwise use accurate neutral copy and log the omission.

If this is a redesign, capture the original in a real browser first
when possible. List working behavior and content to preserve before
listing visual defects. The redesign should retain the product, not
merely produce a new-looking page.

## 2. Diagnose; don't prescribe a style before looking

Inspect the actual screen/code. Record concrete findings with a file,
selector, component, viewport, or interaction reference. Use these
buckets:

| Bucket | Inspect for | Evidence to record |
|---|---|---|
| Rhythm | inconsistent spacing, misaligned edges, random control sizes | measured values / screenshot location |
| Color | too many unrelated accents, low contrast, decorative glow | tokens, contrast pair, screenshot |
| Typography | unclear hierarchy, generic display treatment, tiny copy, long line | computed size/line length and location |
| Layout | repeated card grid, weak priority, content order, viewport fit | wireframe + viewport observation |
| Icons/assets | emoji-as-icon, mixed sets, fake product UI, irrelevant stock | element and source/provenance |
| Copy | hype, vague CTA, invented facts, labels that repeat information | exact text and source check |
| Interaction | dead controls, hover-only affordance, no pending/error/success state | keyboard/pointer reproduction |
| Accessibility | focus, semantics, contrast, reflow, motion, target size | tool output / keyboard steps |
| Motion/effects | effect without product purpose, excessive movement, perf cost | trigger, property, timing, reduced-motion state |
| Engineering | console/request failures, overflow, layout shift, heavy assets | browser/checker output |

Classify each observation as **bug**, **usability risk**, **visual mismatch**,
or **optional preference**. Don't call a preference a defect. If the
screen already meets the brief and no meaningful defect is observed,
say so and avoid a gratuitous redesign. When user authorizes creative
freedom, make a clear proposal and proceed without a needless pause.

## 3. Set one direction with a compact design system

Write a one-sentence concept rooted in the product's own world, then
fill the `docs/DESIGN-BRIEF-TEMPLATE.md`. Define:

- Neutral ramp, semantic colors, one main accent, and any justified
  moment-specific colors — each token has a role and contrast check.
- Type roles, scale, line-height, measure, weight, number style, and
  Vietnamese/diacritic behavior.
- Spacing scale, content width, alignment, grid, section rhythm,
  density, breakpoint transformations, and component geometry.
- Interaction grammar: focus, selected, hover, pressed, disabled,
  loading, empty, success, and error states that actually apply.
- Motion tokens: trigger, property, duration/easing, interruptibility,
  reduced-motion alternative, and performance reason.
- One signature moment (two only if page length/content earns it).
  Explain why it belongs to this product. Keep the rest calm enough
  that the moment reads clearly.

**Distinctiveness test:** could the direction be pasted onto three
unrelated products unchanged? If yes, derive a more specific palette,
composition, type choice, copy voice, or signature detail from actual
product material. Do not make novelty for novelty's sake.

Use design dials as internal controls, not a recipe:

| Dial | Low | High |
|---|---|---|
| Variance | familiar, quiet, aligned | expressive, asymmetric, bolder contrast |
| Density | spacious editorial | compact information tool |
| Motion | restrained feedback | choreographed, only when the task benefits |
| Material | flat / paper / physical | glass / metal / digital depth |

Choose values deliberately and note them in the brief. A dashboard
usually benefits from legible density and quiet chrome; a campaign page
may use more expressive composition. Neither is a hard law.

### Agent-owned palette and premium finish

When the user gives creative freedom, independently choose the dominant
palette from product, audience, material, brand evidence, and usage context.
State why it fits and define semantic tokens. Do not ask the user to pick
routine color values. Ask only when brand/legal constraints, product facts,
or accessibility requirements leave a consequential unresolved choice.

A polished design is mandatory, but “premium” is not a license for effects
piled on top. Apply `docs/PREMIUM-DESIGN-BAR.md`: precise hierarchy, custom
composition, coherent type and surface craft, polished form/control states,
responsive reflow, and measured accessibility. Spend visual boldness on one
or two purposeful signature details; remove decorative elements that carry
no product or interaction meaning.

For supplied references, extract the design cue and its purpose, then adapt
it to the product; never trace/copy the entire layout by default. The provided
soft-relief authentication reference is one possible material/layout language
(split form, gentle matte surface, sculpted controls, dark action anchor), not
a universal palette or page template. Preserve its useful mood only when it
fits; correct any weak contrast, tiny text, or nonfunctional affordance.

## 4. Optional intelligence search — be evidence-honest

If the project has the UI/UX Pro Max data/CLI installed, use its
`--design-system` search for a new page or `--domain`/`--stack` search
for a narrow question. Detect the stack; query one intent with 2–5
meaningful terms; inspect that the returned domain and result actually
fit. Retry once with a narrower query if needed. Never persist a result
that is irrelevant, and never invent database output if the tool/data
is absent. Search suggestions are candidates, not authority.

When search isn't installed, use this skill's checklists and say that
the recommendation is reasoned from the brief, not sourced from a
search index. Don't download large datasets or add dependencies unless
the project/user benefits and approves the extra footprint.

## 5. Structure the page around the user's job

Before styling, decide what content must exist and in what order.
For each section/component write: user question → answer/content →
action → state. Map the first viewport to one clear message and action.
Use the smallest number of sections that complete the task; section
height follows content, not a rigid “one section per screen” quota.

Treat interfaces by type:

- **Marketing/editorial:** characteristic subject first; convincing
  proof before unsupported claims; readable content rhythm; CTA is
  explicit. Photographs/illustrations only when they clarify the
  product or carry an intentional art direction.
- **Application/dashboard:** the task and key state first; real app
  proportions; navigation consistent with the product; data density
  intentional; empty/loading/error states considered. Avoid shrinking
  an actual application into a decorative landing-page mock.
- **Commerce/service/local:** show the actual offer, real constraints,
  trust information, and the next transaction. Mark assumptions;
  don't invent live stock, pricing, reviews, address, or hours.
- **Existing product:** retain content order and working behavior
  unless evidence/user request says otherwise; document any proposed
  information-architecture change.

Do not duplicate the same fact in headline, badge, feature card, and
CTA. Use headings that help scanning, not decorative labels.

## 6. Build in ordered passes, changing one layer at a time

Apply passes across the whole relevant screen before moving on:

1. **Spacing and alignment** — establish a coherent scale, equal
   edges where the layout calls for them, group related controls,
   remove isolated values. The grid is a guide, not a reason to harm
   optical alignment.
2. **Color and material** — neutral surfaces and semantic tokens;
   put color where it has meaning. Use liquid glass only where
   layering/translucency communicates hierarchy; provide a solid
   fallback and protect legibility.
3. **Icons and visual assets** — one coherent icon family; no emoji
   masquerading as UI icons. Prefer user's real assets. Label generated
   or licensed stand-ins honestly and preserve attribution/rights.
4. **Copy** — plain, specific, user-facing language. Buttons describe
   the action and outcomes use matching verbs. Keep a fact ledger.
5. **Typography** — a small purposeful scale; visible hierarchy;
   appropriate measure/line-height; controls readable at mobile.
6. **Layout** — compose by content and task. Break repeated patterns
   when the content relationship differs; don't force every section
   into identical cards. Reflow for mobile, don't merely shrink.
7. **Details and states** — borders, radii, focus, keyboard, feedback,
   hover, selected, loading, error, empty, success. No control that
   only looks interactive.
8. **Visual moments** — real product surface, meaningful imagery,
   diagram, chart, editorial type, canvas/3D only when it supports the
   subject and budget. Richness belongs in content, not every chrome
   layer.
9. **Motion** — add last, only for meaning or feedback. Respect
   `prefers-reduced-motion`; keep pointer-only effects out of touch
   layouts; avoid scroll-jank, autoplay surprises, and decorative
   perpetual loops.

When a task changes almost every line, you may implement in one pass
using the same sequence as a plan; still verify each category.

## 7. UX, accessibility, and performance floors

Use `skills/accessibility-first`, `skills/mobile-first-design`,
`skills/motion-and-interaction`, and `skills/content-honesty` when
relevant. At minimum:

- Semantic landmarks, form labels, accessible names, logical heading
  order, keyboard operation, visible unobscured focus, status/errors
  announced appropriately.
- WCAG AA contrast target (4.5:1 normal text; 3:1 large text and
  meaningful UI graphics), not color-only state, user zoom not disabled.
- Touch targets at least 44×44 CSS px where feasible, with spacing;
  actions have visible press/disabled/pending feedback.
- Test 1440×900 and 390×844; also check narrow 320 CSS px and an
  intermediate/tablet size when applicable. No horizontal overflow,
  hidden controls, clipped text, or fixed viewport assumptions.
- Respect reduced motion, safe areas, forced-colors/high contrast,
  text zoom, dark/light themes if supported, and print if the page
  needs printing.
- Reserve image/media dimensions; lazy-load below-fold content;
  compress assets; avoid unnecessary JS, heavy fonts, and layout
  thrashing. Measure rather than promise a performance score.

Static heuristics are not proof of accessibility. Use browser/keyboard
checks and actual contrast calculation for claims.

## 8. Visual gate: render, inspect, fix, render again

Follow `skills/playwright-visual-check/SKILL.md` and
`docs/PLAYWRIGHT-GUIDE.md`:

1. Run the actual source app and routes; test required APIs separately.
   Use the original route as a baseline when comparing a redesign. If the
   user later selects a standalone bundle, inspect that export separately.
2. Capture desktop/mobile screenshots and any critical states.
3. Actually view them. Record a short issue list tied to evidence.
4. Check console errors, failed requests, overflow, keyboard path,
   and primary interactions.
5. Fix the highest-impact issue, then reproduce the same test.
6. Run `python3 tools/check.py <page>` in strict mode; fix all
   warnings/errors until **0 FAIL, 0 WARN**.
7. Don't use a passing static checker to claim the visual design is
   excellent; it only proves the checks that it performs.

When browser viewing isn't available, run the available numeric checks
and state the visual gap. Never imply screenshots were viewed if they
weren't.

## 9. Evidence and delivery

Record the direction, preserved product facts, concrete audit findings,
fixes, checker/browser outputs, and anything not tested. For every
completed web, produce and present the mandatory Markdown report using
`skills/mandatory-report/SKILL.md`; verify with
`tools/verify-report.py`. Include the report in the project and final
response. A self-declared author/hash is not proof of identity.

## Final review — no score theatre

Answer each with a specific observation/evidence or “not verified”:

- Does the first screen reveal the subject, user benefit, and next
  action without generic filler?
- Does the concept belong to this product, and is there one deliberate
  point of emphasis rather than effects everywhere?
- If creative freedom was granted, did the agent choose and justify a
  coherent palette rather than bounce that decision to the user?
- If visual references were supplied, did the page translate their useful
  principles without blindly copying or preserving visible accessibility
  defects?
- Is the result polished in composition, typography, surfaces, controls,
  and responsive states—or does one layer still feel like a generic kit?
- Are all visible claims grounded in supplied/verified facts?
- Can the task be completed at mobile size, by keyboard, with reduced
  motion, and without relying on color/hover alone?
- Do typography, spacing, controls, states, and assets feel coherent?
- Did a real render reveal issues that static inspection missed?
- Did we retain working product behavior/content during redesign?
- Is every claim in the report backed by an output, measurement, or
  screenshot actually inspected?

Do not average serious failures into a flattering number. Fix blockers;
log accepted limitations transparently.
