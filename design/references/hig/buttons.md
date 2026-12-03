# Buttons

> Summary in this skill's own words, not Apple's text. Apple's page: <https://developer.apple.com/design/human-interface-guidelines/buttons> (revision read: 2025-12-16)

**Values:** hit area 44×44 pt or more for touch (Mac sizes in `accessibility.md`); one prominent button per view, two at most; about 10 px of padding inside Mac image buttons.

## Rules

- Rank by style, not size: sibling choices share dimensions, and the preferred one gets the filled style.
- Roles: primary (answers Return), cancel, destructive, normal. A destructive action is never primary, even when it's the likely choice.
- Every custom button has a pressed state.
- Familiar action: familiar symbol. Otherwise a short label that starts with a verb.
- Slow action: spinner inside the button, with a label for what's happening.
- Colorful backdrop: monochrome labels.

## Mac

- `…` closes the title when a click leads somewhere else first (a dialog, a second window, a different app).
- Square and image buttons live in the window body, never in the toolbar. Square ones hold a symbol and need no introducing label; an image button's label goes below it.
- Help button: the system one, one per window, no caption, opening the relevant topic. Place it in a lower corner, opposite OK and Cancel when those exist.
