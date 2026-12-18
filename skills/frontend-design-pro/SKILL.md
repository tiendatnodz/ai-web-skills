---
name: frontend-design-pro
description: Fable-grade upgrade of Anthropic's frontend-design skill. Distinctive, intentional visual design with a written build brief, honest motion mechanisms, liquid-glass and mobile recomposition recipes, engineering floors, and a screenshot self-check loop calibrated to Claude Fable 5.2 tells. Use when building or reshaping any UI, landing page, or single-file web page.
license: Complete terms in LICENSE.txt (inherits Anthropic frontend-design terms)
version: "2.0-fable"
updated: "2026-12-06"
---

> **Adaptation notice:** This skill is an adapted and substantially
> modified work based on Anthropic's `frontend-design` (Apache-2.0).
> The original license and attribution are preserved in
> `docs/THIRD-PARTY-NOTICES.md`; the full license is in
> `LICENSE.txt`. Added to this repository: evidence-first policy,
> zero-warning checker, expanded brief, local visual recipes,
> responsive/accessibility floors, and mandatory reporting.

# Frontend Design Pro — Fable-Grade Edition

An upgrade of Anthropic's `frontend-design` skill, rebuilt around what
Claude Fable 5.2 (released 2026-11-09) proved in public tests:

- **Strengths to copy:** vision jumped to 73.4% on Chartography, OSWorld
  89.3%, FrontierCode 2.0 at 49.1%. Fable 5.2 checks its own pages in a
  browser at 1440px and 390px and fixes gutters, truncated labels, and
  orphaned footer columns before finishing.
- **Tells to eliminate:** automatic cream + terracotta palettes, serif + one
  slanted headline word, monospace labels, pill buttons everywhere, invented
  statistics, `PLACEHOLDER` labels, and extra labels/subheaders where less is more.
- **Evidence:** with the original skill, Fable 5.2 finished a 5-page
  gallery in 43 min / 203 turns / $20.52; without it, 62 min / 387 turns /
  $41.13. A written brief is not decoration — it is the cheapest quality
  lever available.

Approach this as the design lead at a studio known for giving every client
a distinct visual identity. The client has rejected templated work and is
paying for a point of view: deliberate, opinionated choices about palette,
typography, layout, and motion, specific to this brief. Take aesthetic
risk if justified. Spend boldness in one place; keep everything around it
quiet and disciplined.

**Applicability:** this file contains design recipes, not a license to
ignore the master source-first workflow. For an existing app/framework,
inspect the source and preserve its real behavior; create and test the full
editable project before asking which packaging mode to deliver. Follow the
user's brief for brand direction and `docs/DELIVERY-MODES.md` for the final
source/bundle choice. Use `skills/design-intelligence/SKILL.md` and the
mandatory visual craft gate `docs/PREMIUM-DESIGN-BAR.md` to choose a palette,
translate supplied references, and resolve whether liquid glass, soft relief,
a particular radius, fixed breakpoints, a canvas, or a motion recipe fits.
Never force an example palette or feature into an unrelated page.

## 1. Ground the design in the subject

For the full cross-source workflow (baseline audit, UX evidence, product
truth, staged polish, and visual gate), also load
`skills/design-intelligence/SKILL.md`. Its authority order preserves
the user's brief and existing working product; its optional search
rules explicitly forbid inventing results from unavailable UI/UX data.


If the brief does not name the product, name it yourself and confirm:
one concrete subject, one audience, one primary job. The subject's
industry, materials, and vernacular are where distinctive choices come
from. A design for a toy for girls aged 8–11 is nothing like a dashboard
for financial analysts. Build with the brief's real content throughout.

**Concept method (pick one, name it in the brief):**

- **Archetype:** transcript, ledger, receipt, control panel, specimen
  sheet, field journal, ticket stub, map, instrument, workshop bench,
  archive, stage, menu, timetable, blueprint, greenhouse.
- **Named tradition:** Bauhaus grid, Swiss poster, Japanese kissaten menu,
  Vietnamese phở-shop signboard, nautical chart, laboratory notebook,
  cinema marquee, zine, technical manual.
- **Freshness source:** a real process modelled honestly, a named
  tradition, an invented world with its own rules, or one twist on a
  familiar form.

If your concept cannot be named in one sentence, it is not a concept yet.

## Reference-image protocol — extract the idea, then design for this product

When the user supplies a screenshot or visual example, inspect it before
coding and write down: (1) its composition, (2) what its material/color/type
communicates, (3) which cue helps the target product, and (4) what should not
be copied. Reuse design principles, not pixels or unrelated copy.

A supplied sign-in/sign-up reference might suggest a balanced split panel,
generous negative space, soft matte relief, sculpted input fields, geometric
surface accents, and a dark action anchor. Those are optional cues for a calm
authentication flow—not a universal auth template or mandated cream palette.
A warm light canvas may fit when paired with legible ink and a reasoned brand
mood; avoid the automatic cream+terracotta combination. Correct weak
contrast, tiny text, focus ambiguity, or fake social controls rather than
reproducing defects.

Use `docs/PREMIUM-DESIGN-BAR.md`'s cue → meaning → adaptation → not-copied
table for the brief and the final visual review.

## 2. The build brief — write it before any code

Sixteen fields, specific down to hex values, font stacks, and
milliseconds. A brief that says "modern and clean" is not a brief.

| # | Field | Must contain |
|---|-------|--------------|
| 1 | Subject / audience / job | One sentence each |
| 2 | Concept | Archetype or tradition, named |
| 3 | Palette | Agent-selected 4–6 named hex values + semantic use + why they fit product/audience; user-specified brand colors win |
| 4 | Type | Families, roles, scale, line-height, max line length |
| 5 | Radius system | One panel radius in px; state what pills are for, if used |
| 6 | Layout | ASCII wireframe + alignment (left/center/justified) |
| 7 | Hero | The most characteristic thing in the subject's world, in its best form |
| 8 | The one bold thing | The single memorable element; everything else quiet |
| 9 | Motion | Named mechanism + easing token + duration in ms |
| 10 | Entrance choreography | Shot list for the first 3 seconds |
| 11 | Texture / material | Paper, glass, cloth, metal, print — with recipe |
| 12 | Content | Real copy or a content file; **never invented numbers** |
| 13 | Breakpoints | Recomposition plan per breakpoint, not just scaling |
| 14 | Accessibility | Focus, contrast, reduced motion, live regions |
| 15 | Engineering floors | Canvas DPR cap, loop pause, pointer/keyboard parity |
| 16 | Self-check | Screenshot sizes (1440 + 390), fix list, checker script |

Then review the brief against the ban list (§4). If any part reads like
the generic default you would produce for any similar page, revise that
part and say what changed and why. Only then write code.

## 3. Design principles

- **Hero first.** Open with the most characteristic thing in the subject's
  world: a headline, an image, an animation, a live demo, an interactive
  moment. A big number + small label + gradient accent is the default —
  use it only if it is truly the best option here.
- **Typography carries personality.** One family or two, clearly distinct.
  Type as headline is an active design element, not a delivery vehicle.
  Line length under 80 characters; serif body slightly longer with more
  line-height. Support the user's language: check diacritics (e.g.
  Vietnamese) render in your chosen stacks before committing.
- **Structure is information.** Numbered markers only where content really
  is a sequence (a process, a timeline). Dividers, borders, and labels
  must encode meaning, not decorate.
- **Motion answers action.** One orchestrated entrance, or motion that
  responds to the person (opening, expanding, confirming, tilting).
  No fade-and-slide-up on every section, no hover transition on every card.
- **Copy is design content.** Plain verbs, sentence case, active voice.
  A CTA says exactly what happens: "Save changes", not "Submit". An
  action keeps the same name through the whole flow. No filler, no clever
  over clear.

## 4. Anti-default ban list — every ban paired with a replacement

A ban alone only moves the default. Each ban below names what to do
instead. Dated 2026-12, calibrated to Fable 5.2's observed habits.

| # | Tell (dated) | Replacement |
|---|--------------|-------------|
| 1 | Warm cream `#F4F1EA` + terracotta `#D97757` | Name your actual background hex. If the brand truly is cream, keep it and say so. Otherwise pick a paper colour from the subject's world (sage, slate, lavender-grey, ink-blue paper). |
| 2 | Near-black `#0B0B0B`/`#111` + acid green or vermilion | Use a named ink (deep navy, warm charcoal-brown, ink-teal) and a harmonious accent pair. |
| 3 | Broadsheet hairlines, zero radius, dense newspaper columns | Generous spacing, large type, few rules. If print is the tradition, commit to it fully — do not half-do it. |
| 4 | SaaS-card kit: identical rounded cards, one radius, same soft shadow | List rows, transcript, ledger, or asymmetric panels. One radius token for panels; pills only for chips/badges, stated in the brief. |
| 5 | Tracked-out ALL-CAPS eyebrow above every heading | Sentence-case headings. If a label carries information, write it as a sentence. |
| 6 | Meta strings joined with middle dots (`A · B · C`) | Write the relationship in words, or drop the meta line. |
| 7 | Labels built as `WORD — fragment` with spaced em dash | Plain labels. |
| 8 | Monospace face for small data labels | Monospace only for code, prices, or data where alignment helps. |
| 9 | One italic/accented word in a headline | Emphasis by weight or colour on a whole phrase, or by size. Never a single slanted word. |
| 10 | `→` appended to every link and button | Buttons say what happens. Arrows only where direction is information. |
| 11 | Gradient washes as decoration | Gradient only as material (glass light, aurora behind glass, text on a CTA phrase) — never as a substitute for hierarchy. |
| 12 | Invented statistics and placeholder labels | Supply a content file. Search the output for `PLACEHOLDER`, `lorem`, `TODO`, and any figure you cannot source. A human checks every number before it ships. |
| 13 | Extra labels and subheaders everywhere | Less is more. If a label does not help navigation, delete it. |

## 5. Honest mechanisms — motion with a named algorithm

Pick mechanisms you can name and tune. Each is an idea in a few lines;
implement the smallest honest version.

- **Springs:** pointer tilt, magnetic buttons, sheet drag. Name stiffness
  and damping; animate with a rAF lerp toward the target, never a CSS
  transition pretending to be physics.
- **Waves and liquids:** sine-wave canvas, blob morph via border-radius
  keyframes, metaball-ish SVG filters. Cap pixel ratio at 2.
- **Light compositing:** a radial highlight that follows the pointer on
  glass surfaces (`--mx`/`--my` custom properties). One light source,
  consistent across the page.
- **Procedural ink / texture:** paper grain via SVG turbulence, halftone
  via radial-gradient dots, cloth via repeating gradients. No network
  assets required.
- **Typography engines:** typed-line hero, live clock, counters that count
  only real values, marquee with duplicated content for a seamless loop.
- **Exact clockwork:** a live clock in the user's timezone
  (`Intl.DateTimeFormat` with the real IANA zone). Honest because it
  shows real time, not a fake stat.
- **CSS state machines:** accordion via `grid-template-rows: 0fr → 1fr`,
  tabs, toggles — keyboard-operable, `aria-expanded` kept in sync.
- **Canvas discipline:** fixed-step loop clamped to elapsed time, pause
  when the tab is hidden or the canvas is off-screen
  (`IntersectionObserver` + `visibilitychange`).
- **Sound:** only after the user asks (a toggle). Never autoplay.

## 6. Type and texture without network

Single-file pages must survive offline. Use system stacks, chosen
deliberately per class:

- **Display serif:** Georgia, "Times New Roman" — literary, Vietnamese-safe.
- **Text sans:** system-ui, "Segoe UI", Roboto, Arial — neutral, Vietnamese-safe.
- **Grotesque:** "Helvetica Neue", Arial — poster-like headlines.
- **Mono (code/data only):** ui-monospace, "SF Mono", Menlo, Consolas.
- **Handwritten accent:** "Segoe Print", "Comic Sans MS" fallback only
  for a named tradition that needs it.

Texture recipes (CSS/SVG/canvas only): paper grain (SVG `feTurbulence`
at low opacity), halftone (radial-gradient dot grid), woven pattern
(repeating-linear-gradient cross-hatch), brushed metal (repeating
linear-gradient + blur), print imperfection (slight rotation + ink
bleed via text-shadow). One texture per page, maximum.

## 7. Liquid glass recipe (when the brief asks for it)

The brief's own words win — if the client asks for liquid glass, build
liquid glass properly instead of banning it:

- **Tokens:** `--glass` (translucent fill), `--glass-border`
  (light edge), `--glass-shadow` (outer depth + inset top highlight),
  `--glass-strong` (fallback when `backdrop-filter` is unsupported).
- **Background:** a coloured field the glass can refract — aurora blobs
  (blurred radial gradients, slow drift) or a real photograph. Glass on
  flat grey is just grey.
- **Specular light:** inset top highlight + one pointer-following radial
  light, consistent across all glass surfaces.
- **Dark variant:** same tokens, darkened; verify contrast in both.
- **Fallback:** `@supports not (backdrop-filter)` swaps in
  `--glass-strong`. Never ship glass that becomes invisible without blur.
- **Restraint:** glass is the material, not the layout. Keep the
  anti-card-kit rules — glass rows and panels, not identical SaaS cards.

## 8. Entrance choreography — the first three seconds

Write the entrance as a shot list in the brief, then implement exactly
that and nothing more:

1. **0.0s** — background settles (aurora fades in, canvas starts).
2. **0.1s** — headline enters (one rise, expo-out easing).
3. **0.3s** — the one bold thing enters (chat sheet, demo, artwork).
4. **0.6s** — supporting strips (marquee, chips) fade in last.

Named easing tokens, reused everywhere: `--ease-out-expo:
cubic-bezier(.16,1,.3,1)`, `--ease-spring: cubic-bezier(.34,1.56,.64,1)`.
Durations in the brief: 300–700ms for entrances, 150–250ms for responses.
**Reduced motion is a second design**, not a disabled one: static frame,
no drift, no typing, no tilt — content fully readable.

## 9. Mobile recomposition

Responsive is recomposition, not shrinking:

- **Breakpoints:** choose them from the actual content and platform.
  1024 / 860 / 560 / 380px are example checkpoints, not mandatory
  breakpoints. At each, state what changes: columns, order, navigation,
  and whether any sequence merits scroll-snap.
- **Touch:** targets ≥ 44px (52px for primary actions), chips wrap,
  inputs `font-size: 16px` to stop iOS auto-zoom.
- **Snap carousels:** sequences (steps, galleries) become horizontal
  scroll-snap on small screens, with dot indicators updated on scroll.
- **Chat/viewport:** use `dvh` units, `viewport-fit=cover`, and
  `env(safe-area-inset-*)` for fixed elements.
- **No horizontal overflow:** `overflow-x: clip` on body, fluid type via
  `clamp()`, min-widths audited.
- **Header:** sticky glass, collapses to a menu button; the menu is a
  glass panel with `aria-expanded` in sync.

## 10. Engineering floors

- Canvas: pixel-ratio capped at 2, clamped fixed-step loop, paused when
  hidden or off-screen.
- Pointer events for gestures; every gesture has a keyboard equivalent
  (`/ ` focuses chat, `Esc` closes menus, visible focus everywhere).
- Live regions for async content (`aria-live="polite"` on chat logs).
- Performance budget: optimize the actual source app and its required
  runtime. Use system fonts or licensed assets, avoid unnecessary downloads,
  and measure the effect of dependencies. Keep backend secrets server-side.
  If a single-file export is selected, separately inline its client CSS/JS/
  assets and document any backend calls and bundle-size tradeoffs.
- Print stylesheet: glass becomes plain, colours become ink-safe.
- `forced-colors` support: borders and focus remain visible in Windows
  High Contrast.

## 11. Self-check loop — look at your own work

Fable 5.2's biggest design advantage is vision: it compares a screenshot
of its own UI against the brief and catches what is off. Do the same,
every time:

1. Screenshot at **1440px** and **390px**. Read both like a stranger.
2. Fix list (from real Fable 5.2 sessions): lost side gutters, tiny
   price/figure text, a tag covering a date chip, truncated labels on
   mobile, a footer column orphaned on its own row, blank full-page
   screenshots from hidden sections.
3. Run the checker: `python3 check.py your-page.html` (strict mode
   by default). It scans for external requests, placeholders, banned
   hex values, ALL-CAPS labels, monospace labels, missing
   viewport/reduced-motion/focus styles, and radius inconsistency.
   **Zero-warning policy:** 0 FAIL, 0 WARN required. Fix every
   warning immediately in the same session — never ship with warnings
   "justified". If a warning is a checker bug, fix the checker,
   re-run, and show the corrected output. See `evidence-first` skill.
4. Verify content honesty: every number sourced, no `PLACEHOLDER`,
   no lorem, no invented testimonials.
5. Check keyboard-only navigation end to end, then check with reduced
   motion on, then check in dark mode if the page has one.

## 12. Review checklist (evidence-based)

- [ ] Brief written (16 fields) and reviewed against §4
- [ ] Concept named in one sentence
- [ ] Palette: 4–6 named hex, each with a job
- [ ] Radius system: one panel radius, pills justified
- [ ] Hero is the subject's most characteristic thing
- [ ] One bold thing; everything else quiet
- [ ] Motion mechanisms named, with easing tokens and ms
- [ ] Entrance shot list implemented; reduced motion designed
- [ ] No invented numbers, no placeholders (checker + human)
- [ ] Screenshots at 1440 + 390 reviewed; fix list applied
- [ ] Keyboard, focus, live regions, contrast verified
- [ ] Mobile recomposition verified (snap, safe-area, no overflow)
- [ ] Architecture/dependencies fit the existing stack and brief; external requests/assets have a reason and fallback

## 13. Worked example — "Trợ lý Arena" (this skill in action)

| Field | Choice |
|-------|--------|
| Subject / audience / job | AI agent assistant / Vietnamese users trying it in a browser / get them to ask a first question |
| Concept | **Living transcript** — the page is a conversation sheet |
| Palette | Sage paper `#E9EBE3`, ink navy `#141E38`, cobalt `#2B44D6`, ochre `#C98A1B`, moss `#2E6B5E` |
| Type | Georgia serif display + system sans body, both Vietnamese-safe |
| Radius | 22px panels; 999px only for chips/badges (stated) |
| Hero | Live chat demo — the subject's most characteristic thing |
| Bold thing | The working chat sheet with 3D spring tilt |
| Motion | Spring tilt (rAF lerp), sine-wave canvas, pointer light, blob morph |
| Entrance | Headline 0.1s → chat 0.3s → marquee 0.6s, expo-out |
| Material | Liquid glass over aurora; dark variant tokenised |
| Content | Real copy, zero invented stats |
| Breakpoints | 1024/860/560/380; steps become snap carousel ≤860px |
| Self-check | `check.py` clean; 1440 + 390 reviewed |

---

*Frontend Design Pro v2.0-fable — an upgrade of Anthropic's
frontend-design skill. Original principles preserved; Fable 5.2 lessons,
liquid-glass and mobile recipes, honest mechanisms, and the screenshot
self-check loop added. The brief's own words always win.*
