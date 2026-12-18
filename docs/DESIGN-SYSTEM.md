# Design System — tokens and recipes

The token system used by the example page (`examples/trang-gioi-thieu.html`).
Copy it as a starting point, then replace values from your own brief.
Never ship these values by default — they are one brief's choices.
The governing flow is `skills/design-intelligence/SKILL.md` plus
`docs/DESIGN-BRIEF-TEMPLATE.md`: derive tokens from product, platform,
brand and evidence, not from this example's palette.

## Palette (named hex, each with a job)

| Token | Light | Dark | Job |
|-------|-------|------|-----|
| `--bg` | `#E9EBE3` sage paper | `#0D1329` ink navy | Page background |
| `--ink` | `#141E38` deep navy | `#EEF1FF` | Primary text |
| `--ink-soft` | `#3A4A6B` | `#C3CBE8` | Secondary text |
| `--cobalt` | `#2B44D6` | `#2B44D6` | Primary action, links |
| `--cobalt-2` | `#5B7CFF` | `#5B7CFF` | Gradient end, focus |
| `--ochre` | `#C98A1B` | `#C98A1B` | Highlight, send button |
| `--moss` | `#2E6B5E` | `#2E6B5E` | Success, secondary accent |

Aurora blobs (behind glass): cobalt `#8FA8FF`, moss `#9ED8C5`,
ochre `#F2C14E`, lavender `#D8C8FF` (light) — darkened in dark mode.

## Type

| Role | Stack | Notes |
|------|-------|-------|
| Display | Georgia, "Times New Roman", serif | Vietnamese-safe, literary |
| Body | system-ui, "Segoe UI", Roboto, Arial | Neutral, Vietnamese-safe |
| Mono | ui-monospace, Menlo, Consolas | Code/data only, never labels |

Scale: display `clamp(2.5rem, 6vw, 4.7rem)`, H2
`clamp(1.9rem, 3.8vw, 2.8rem)`, body 1.0625rem/1.65, line length
< 80 chars (body max-width 58–66ch).

## Radius system

- Panels: `22px` (`--radius`), small panels `16px` (`--radius-sm`)
- Pills: `999px` — chips, badges, buttons, inputs only
- Circles: `50%` — avatars, dots, icon buttons
- Functional small radii (cursor, progress bar, message tails) are
  stated in the brief, not improvised per element.

## Token architecture — keep semantic roles separate from raw values

A mature system has three layers:

1. **Primitive:** raw palette/space/type/radius/elevation values.
2. **Semantic:** `canvas`, `surface`, `text-primary`, `text-muted`,
   `action-primary`, `focus`, `status-danger` — meanings, not hues.
3. **Component:** local exceptions only when a component genuinely
   differs; document the reason.

Light/dark themes should map semantic tokens to different primitive
values. Measure foreground/background pairs after overlays and states;
CSS variable names alone do not guarantee contrast. Keep spacing/type
scales coherent, but permit optical alignment and platform-native
control geometry where needed. Don't turn the token system into a ban
on necessary exceptions; make exceptions explicit and testable.

## Soft relief / neumorphism (optional material)

Use this only when a tactile, calm interface suits the product (for example,
a focused authentication flow). It is a surface recipe, not a palette or a
complete layout. Derive the canvas and text colors from the brief; give form
fields enough boundary/contrast to remain obvious, and preserve a separate
visible keyboard-focus ring.

```css
/* Illustrative geometry only; replace with measured semantic tokens. */
.surface-raised {
  background: var(--surface);
  border: 1px solid var(--surface-edge);
  box-shadow:
    10px 12px 26px rgba(24, 34, 42, .10),
    -8px -8px 22px rgba(255, 255, 255, .82);
}
.field-inset {
  background: var(--surface);
  border: 1px solid var(--field-edge);
  box-shadow:
    inset 4px 5px 9px rgba(24, 34, 42, .08),
    inset -4px -4px 8px rgba(255, 255, 255, .72);
}
:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 3px;
}
```

Use relief on a few meaningful surfaces, not every control. Do not let
shadows replace a real focus indicator, semantic validation state, or legible
border. Check contrast and the effect at mobile sizes. In dark themes, design
new shadow tokens against that actual canvas instead of reusing light-mode
values. Do not use this recipe by default for unrelated products.

## Glass tokens

```css
--glass: rgba(255,255,255,.55);          /* fill */
--glass-strong: rgba(255,255,255,.80);   /* fallback + popovers */
--glass-soft: rgba(255,255,255,.38);     /* chips, hovers */
--glass-border: rgba(255,255,255,.75);   /* light edge */
--glass-shadow: 0 24px 60px rgba(27,42,74,.16),
                inset 0 1px 0 rgba(255,255,255,.95);
```

Dark mode: same tokens, darkened (`rgba(22,30,62,.52)` fill,
`rgba(255,255,255,.18)` border). Always ship the
`@supports not (backdrop-filter)` fallback to `--glass-strong`.

## Easing & motion tokens

```css
--ease-out-expo: cubic-bezier(.16,1,.3,1);
--ease-spring:   cubic-bezier(.34,1.56,.64,1);
```

Responses 150–250ms, entrances 300–700ms. Spring tilt lerp 0.12.

## Spacing

Section padding `clamp(2.6rem, 6vw, 4.2rem)`, container max-width
1180px, side padding `clamp(1rem, 4vw, 2.5rem)`. Generous spacing is
the design — dense newspaper columns are a banned default.
