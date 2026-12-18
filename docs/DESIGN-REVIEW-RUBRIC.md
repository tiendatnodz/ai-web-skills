# Design review rubric — concrete evidence, no vibes score

Use this for a self-review before handoff, together with
`docs/PREMIUM-DESIGN-BAR.md`. It is a structured prompt, not an automatic
quality certificate or a single averaged score.
Every finding must point to an element, route/state, screenshot, source
fact, or tool output. Use `docs/CHECKLIST.md` for the ship gate.

## 1. Product and information

- First viewport names or unmistakably shows the actual product/subject.
- Primary action is easy to identify and has a truthful result.
- Each section answers a user question; remove duplicate claims.
- Order follows the user journey, not the component library.
- Every factual claim can be traced to supplied content or a source.

## 2. Art direction and distinctiveness

- The direction is traceable to product, audience, context, assets, or
  brand — not to a trend prompt alone.
- If creative freedom was granted, the agent chose and justified a palette
  rather than asking the user to make routine taste decisions. User-specified
  brand colors and other explicit constraints remain authoritative.
- If references were supplied, their useful compositional/material cues are
  translated into this product; the page does not blindly clone unrelated
  copy/proportions or repeat visible contrast/usability defects.
- The same concept would not fit several unrelated products unchanged.
- One intentional focal moment; surrounding chrome supports it.
- Color/material is purposeful. Liquid glass is used only where
  layering helps; fallback preserves readability.
- Typography has a clear scale, comfortable measure, correct language
  support and appropriate weights.
- Components repeat only when the underlying relationship repeats.
- No unjustified decoration (label, number, border, icon, shadow,
  animation, gradient, or card).

## 3. Interaction and accessibility

- Every affordance has a working response and clear state.
- Keyboard users can reach and operate controls; focus remains visible
  and isn't covered by sticky UI.
- Controls have labels/names and semantic structure.
- Text contrast: AA target 4.5:1 normal, 3:1 large; non-text UI
  contrast considered. Record tested pairs/tool.
- 44×44 px touch targets where feasible; enough separation for touch.
- No hover-only information; motion has a reduced-motion alternative.
- Forms explain input requirements near the field and errors give a
  repair action. Loading/empty/success/error states are designed.

## 4. Responsive behavior

- Check 1440×900, 1024, 768, 390×844, plus 320 CSS px if relevant.
- Describe how hierarchy/order/nav changes; don't just scale columns.
- No horizontal scrolling, clipped labels, inaccessible controls, or
  text trapped behind overlays.
- Safe areas and browser zoom/text scaling don't break content.

## 5. Craft and engineering

- Screenshot captures correspond to the actual run/commit.
- Console errors, failed requests and critical interaction failures
  are zero or explicitly fixed before delivery.
- Strict static checker reports 0 FAIL / 0 WARN.
- Images have explicit dimensions, correct crop/alt treatment and
  responsible loading. Fonts/assets don't create avoidable layout shift.
- No dead controls, fake links, fake loading, fake data presented as
  live, or unfinished TODOs.

## Review record

| Finding | Type (bug/risk/mismatch/preference) | Evidence | Fix or accepted limitation | Re-test |
|---|---|---|---|---|
| | | | | |

## Final questions

1. What does the page help this user do, in one specific sentence?
2. Which exact decision makes the visual direction belong to this
   product?
3. What is the biggest defect still visible at 390px?
4. Which claim could a skeptical user challenge, and what evidence
   supports it?
5. What did not get tested, and is that limitation visible in the
   report?

If any answer is vague, inspect again. Do not average a keyboard or
truthfulness blocker into a decorative polish score.
