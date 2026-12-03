# Accessibility

> Summary in this skill's own words, not Apple's text. Apple's page: <https://developer.apple.com/design/human-interface-guidelines/accessibility> (revision read: 2025-06-09)

## Values

| | iPhone, iPad | Mac |
| --- | --- | --- |
| Body text default / floor | 17 / 11 pt | 13 / 10 pt |
| Control default / floor | 44×44 / 28×28 pt | 28×28 / 20×20 pt |

- Contrast floor: 4.5:1 up to 17 pt; 3:1 from 18 pt, or for bold. If the default palette misses it, the Increase Contrast palette must reach it. This skill applies WCAG AA by default anyway.
- Gap around targets: roughly 12 pt when the control has a visible container, 24 pt when it is bare text or a bare glyph.
- Text must scale to 200% or more without clipping.

## Rules

- Every signal has a second channel: color + shape or text, sound + visual or haptic, gesture + visible button.
- Custom controls need a name, role, value, and a sensible reading order for VoiceOver.
- The whole app works from the keyboard and with Switch Control; leave system shortcuts alone.
- Nothing important disappears on a timer. Media doesn't start by itself unless stop is at hand.
- Thin weights need larger sizes than the table.
- Reduce Motion: use cross-fades in place of slides and zooms, damp springs, and drop depth and blur animation. Motion that tracks the finger can stay.
- Assistive Access (iPhone, iPad): core features only, one decision per screen, two confirmations before anything hard to recover.
