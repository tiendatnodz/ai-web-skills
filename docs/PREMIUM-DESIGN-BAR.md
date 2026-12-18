# Premium frontend and design bar

This is a mandatory quality gate for visual work. “Premium”, “modern”, and
“beautiful” are not claims to copy into a report; they are goals earned by
specific choices, real implementation, and screenshots the agent has viewed.
Load this guide with `skills/design-intelligence/SKILL.md` and
`skills/frontend-design-pro/SKILL.md` for every frontend/design task.

## 1. Own the art direction

When the user gives creative freedom, the agent chooses the visual direction
and the dominant palette. Do not bounce routine taste decisions back to the
user (“what color do you want?”) when product context gives enough signal.
Ask only when an unknown blocks product truth, brand/legal constraints,
accessibility, or a consequential interaction.

Before coding, record a compact direction in the build brief:

- Product-specific concept and emotional register (for example: calm,
  precise, tactile, energetic, editorial, technical, intimate).
- Dominant tone and palette with named semantic tokens; explain why those
  hues/materials fit the product, audience, and context.
- Typography roles and hierarchy, composition, surface/material language,
  and one memorable signature moment.
- What stays quiet, what is excluded, and how the direction changes on mobile.

The palette is selected from the product and supplied assets—not a permanent
repo default. Check existing brand evidence first. If none exists, choose a
coherent set (canvas, surface, text, primary action, secondary accent, status)
and test actual foreground/background contrast in default, hover, disabled,
error, and focus states. A color is not accessible merely because its token
name sounds semantic.

## 2. Read visual references as evidence, not templates

For every supplied screenshot/reference, inspect its visible composition and
extract a few transferable principles before implementation. A split
sign-in/sign-up reference can demonstrate one possible direction:

- balanced split-panel composition that lets form and invitation message
  share one frame;
- gentle matte light surface, sculpted inset/raised fields, soft ambient
  shadow, and generous breathing room;
- dark ink-colored primary action that anchors the otherwise quiet canvas;
- simple geometric relief details and a state transition that moves the
  invitation panel between sides.

Translate the *design logic* to the target product; do not blindly clone its
copy, proportions, color, blur, or low-resolution details. This composition
is useful for some authentication flows and wrong for many other products.
If a supplied reference has weak contrast, tiny type, fake controls, or
unreadable details, keep the useful art direction but improve the defects.

Use this short extraction table in the brief/review:

| Reference cue | What it communicates | Adaptation in this product | What not to copy |
|---|---|---|---|
| | | | |

## 3. High-craft execution checklist

A polished interface must show deliberate work at every level—not just a
pretty hero or a pile of effects.

### Composition and hierarchy

- The first viewport makes the product, user benefit, and primary next step
  clear without a stack of generic labels.
- The page has a strong focal point, disciplined negative space, deliberate
  alignment, and a reading path that follows the user’s job.
- Repeated components express repeated relationships; do not auto-convert
  every section into identical cards.
- Shape language, borders, shadows, and color carry a role. Remove any
  decorative item whose purpose cannot be named.

### Typography and detail

- Use a deliberate display/body/utility scale, language-safe glyphs, correct
  diacritics, readable line lengths, and consistent weight/spacing.
- Align controls optically; maintain consistent field heights, icon size,
  button geometry, and spacing rhythm.
- Inputs, buttons, errors, status messages, and empty/loading/success states
  feel like one system. No dead social buttons or decorative fake actions.
- Add micro-detail only where it supports clarity or tactility: restrained
  inner highlights, layered shadows, hairlines, hover/pressed response, or a
  concise transition. Do not scatter motion across unrelated elements.

### Material and motion

- Choose a material language because of the product: flat, paper, glass,
  soft relief/neumorphism, metal, editorial, or another justified system.
- Soft relief (like the supplied auth reference) depends on small luminance
  differences and carefully paired outer/inset shadows. Keep text and focus
  rings high-contrast; shadows never replace borders or semantic state.
- Use one signature material/motion treatment, then let content and structure
  do the rest. Respect reduced motion, pause continuous animation, and avoid
  effects that impair performance or mobile use.

### Responsive quality and accessibility

- Recompose, do not merely shrink: preserve reading order, form usability,
  primary action visibility, and meaningful panel relationships.
- Test desktop, tablet, and narrow mobile widths. No overflow, clipped
  controls, crushed text, fixed-width desktop cards, or unsafe-area collisions.
- Verify keyboard-only use, visible unobscured focus, labels, semantic form
  behavior, contrast, zoom, reduced motion, and error recovery.

## 4. Creative freedom is not clutter

“Add anything you like” authorizes initiative, not random additions. The
agent may propose a helpful interaction, content treatment, illustration,
icon, or motion mechanism when it strengthens the experience. Every addition
must answer at least one of these: Does it clarify the product? Help the user
complete a task? Strengthen the identity? Improve feedback or accessibility?
If not, omit it. Prefer one memorable signature moment over many competing
effects.

## 5. Anti-generic rules specific to this user’s preferences

Avoid these default tells unless the user's brief explicitly asks for them:

- cream plus terracotta as an automatic palette;
- near-black plus acid as an automatic palette;
- broadsheet hairlines or dense editorial grids without product fit;
- identical SaaS-card kits and uniform soft shadows on every section;
- ALL-CAPS eyebrows, arbitrary numbered markers, and labels that repeat
  nearby content;
- motion added to every section/control without a named purpose.

These are not bans on every warm palette, dark interface, editorial layout,
card, label, or animation. They are prompts to make an intentional,
product-specific decision instead of falling into a template.

## 6. Evidence gate: prove the polish

Before completion:

1. Build the complete editable source project in the appropriate stack and
   preserve all working product behavior.
2. Run the real application and capture at least 1440×900 and 390×844; add
   intermediate/narrow sizes and critical states where useful.
3. Open and inspect the screenshots. Compare the rendered work against the
   brief and supplied references; list concrete mismatches, not vibes.
4. Fix the highest-impact visual/functional issues and re-capture. Check
   keyboard/console/network/overflow and the real API where applicable.
5. Run the applicable static/build/test checks. Report measured output and
   limitations; do not claim “premium” solely because a checklist passed.
6. Prepare and verify the Markdown report. Then ask the delivery choice in
   `docs/DELIVERY-MODES.md`: full source + Node/API, optional one-file HTML,
   or both. Test any selected bundle independently.

## Review record

| Finding / criterion | Evidence (file, viewport, state, measurement) | Fix | Re-test result |
|---|---|---|---|
| | | | |
