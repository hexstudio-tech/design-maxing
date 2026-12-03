# Color

> Summary in this skill's own words, not Apple's text. Apple's page: <https://developer.apple.com/design/human-interface-guidelines/color> (revision read: 2025-12-16)

## Decide

1. Is there a semantic system color for this role? Use the token, never its hex: values shift with appearance, contrast setting, and OS release.
2. Custom color? Define four variants: light, dark, and an increased-contrast version of each.
3. Does the color carry meaning? Give it one meaning across the app and repeat that meaning in text, shape, or icon.

## Semantic tokens

| Role | UIKit | AppKit |
| --- | --- | --- |
| Text, strong to faint | `label`, `secondaryLabel`, `tertiaryLabel`, `quaternaryLabel` | `labelColor` … `quaternaryLabelColor` |
| Placeholder | `placeholderText` | `placeholderTextColor` |
| Divider | `separator` (translucent), `opaqueSeparator` | `separatorColor`, `gridColor` |
| Link | `link` | `linkColor` |
| Background | `systemBackground` family; `systemGroupedBackground` family for grouped lists | `windowBackgroundColor`, `controlBackgroundColor`, `textBackgroundColor` |
| Selection | tint | `selectedContentBackgroundColor`; the `unemphasized…` version when the window isn't key |
| Accent, focus | tint | `controlAccentColor`, `keyboardFocusIndicatorColor` |

## Rules

- A token keeps its role: no separator used as text, no label color used as a fill.
- On Mac the user may have picked their own accent. Don't hard-code yours into selection states.
- Wide gamut: Display P3, 16 bits per channel, PNG, with the profile embedded. Compare the sRGB rendering, where close hues can merge and gradients can clip.
- Color meanings vary by culture (red is not always danger). Check the target markets.
- Color on glass: `liquid-glass.md`.
