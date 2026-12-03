# States and verification

The parts of frontend quality that get skipped under time pressure. Rules themselves are in
`web-interface-guidelines.md`; this file lists what to design and what to check.

## States

For each view or component, decide what the person sees in every state that can happen.

| State | Notes |
| --- | --- |
| Loading | Skeletons mirror the final layout. Delay spinners ~150–300ms and keep them ≥300–500ms once shown, so they don't flicker. Buttons keep their label next to the spinner |
| Empty | Explains what goes here and offers the action that fills it (empty cart: no pay button) |
| Sparse and dense | One item and 500 items both look intentional; virtualize lists over ~50 |
| Error | Next to where it happened, with a way out. Never a dead end |
| Success | Confirms in place; the label changes tense ("Salvato") |
| Disabled | Explains why when not obvious; prefer an enabled submit that validates on click |
| Permission-denied, signed-out | Says what access is needed and how to get it |
| Offline, slow network | What's loaded stays usable; retry is possible; no stuck spinner after a thrown fetch |
| Long and short content | Very long names and numbers truncate or wrap (`min-w-0` on flex children); short content doesn't collapse the layout |
| Optimistic update | Rolls back or offers undo on failure |
| Unknown data (prices, hours) | Renders a deliberate fallback ("Su preventivo"), driven by one config object |

## Verification checklist

- [ ] `wig-lint` on changed files; real hits fixed.
- [ ] `contrast.mjs` on every text/background pair, light and dark; APCA Lc ≥ 60 on body text.
- [ ] Widths 320, 375, 1280, ultra-wide (50% zoom); no horizontal scroll at 320px; 200% zoom.
- [ ] Keyboard-only pass: order, visible focus, overlays trap focus, close on Escape, return focus.
- [ ] Accessible names checked in the accessibility tree (DevTools or a screen reader).
- [ ] Reduced motion on; dark mode if supported.
- [ ] Empty, error, loading, and long-content states rendered at least once.
- [ ] Project checks (lint, type check, build, tests, axe/Lighthouse/Playwright if present), or
      reported as not run.

## Design systems

Extend the existing system; one source of truth for tokens (CSS variables, Tailwind `@theme`,
`ThemeData`); tokens named by role (`--color-surface`), not value; light and dark values for every
color token; never invent brand colors or fonts.
