# Dark Mode

> Summary in this skill's own words, not Apple's text. Apple's page: <https://developer.apple.com/design/human-interface-guidelines/dark-mode> (revision read: 2024-08-06)

**Values:** 4.5:1 is the floor in both appearances; aim for 7:1 on custom pairs, above all for small text.

## Rules

- Native apps follow the system setting with no theme switch of their own. Websites may offer one (see SKILL.md).
- The appearance can flip while the app is open: nothing may need a relaunch.
- Dark is a second palette, not an inversion. Recheck every pair, then again with Increase Contrast and Reduce Transparency, separately and combined.
- Elevation in dark: raised surfaces (sheets, popovers) get lighter. iOS system backgrounds do it for you; a custom palette needs its own base and elevated steps.
- Images with white backgrounds glare: dim them slightly in dark.
- Icons: tint template glyphs with semantic colors. Ship separate assets only when one version loses its outline.
- Dark-only is a choice for media viewing and similar immersive uses, not a style.
- Mac: give custom neutral controls slight transparency so they pick up the desktop tint, but not when the control is colored.
