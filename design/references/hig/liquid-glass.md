# Liquid Glass

> Summary in this skill's own words, not Apple's text. Apple's pages: <https://developer.apple.com/design/human-interface-guidelines/materials> (revision read: 2025-09-09) and <https://developer.apple.com/design/human-interface-guidelines/color> (2025-12-16). The cross-platform half comes from the apple-design skill (MIT).

Translucent material Apple introduced in 2025 for controls and navigation. Read this for any glass, blur, or frosted surface, on any platform.

## Decide

1. **Is the surface a control or navigation floating over content?** No: no glass. Cards, rows, page backgrounds, and containers use opaque fills or `materials.md`. A slider knob or switch may turn to glass only while being dragged.
2. **Is it a system component?** It already has the material: add nothing. Custom glass is for the one or two controls that matter most.
3. **Which variant?**

| Variant | Behavior | Choose when |
| --- | --- | --- |
| Regular | Strong blur, brightness adapts | Default. Always with text (alerts, sidebars, popovers) or an unpredictable backdrop |
| Clear | Mostly see-through | Only over photos or video. Bright media: add a 35% dark layer. Dark media, or system player controls: none |

## Color

- Glass starts colorless and borrows from the backdrop; glyphs and text go dark over light and light over dark.
- Small bars flip between light and dark with the content. Large panels such as sidebars stay more opaque.
- Tint is for one primary action or a status. Fill the button's background and leave its glyph alone, and don't tint a row of buttons.
- Colorful content: monochrome controls. Near-monochrome content: the brand accent works.
- Judge legibility where the screen rests, at the top of the scroll, before mid-scroll positions.

## Flag in review

1. Glass in the content layer, or glass on top of glass.
2. More custom glass than the few key controls.
3. Clear variant under text or away from media.
4. More than two tinted actions in a view (`buttons.md`).
5. No opaque fallback for Reduce Transparency, no stronger edges for Increase Contrast, morphing still on with Reduce Motion.
6. Content hitting a bar with a hard edge: it should fade and blur out.
7. Targets below the sizes in `accessibility.md`.

## Cross-platform translation

Apple ships the material inside its system frameworks. Other stacks can only approximate it. Apple publishes one number, the 35% dimming layer; every other value below is a practical starting point, not a specification.

```text
┌──────────────────────────────────────────┐
│ Functional layer                          │  glass: backdrop blur, mild saturation boost,
│ tab bar · toolbar · sidebar · sheet       │  translucent fill, hairline highlight, edge fade
├──────────────────────────────────────────┤
│ Content layer                             │  opaque surfaces or standard materials,
│ text · images · lists · media             │  vibrant text colors, no glass
└──────────────────────────────────────────┘
```

Properties to replicate:

- **Backdrop blur.** Regular about 20 to 40 px, clear about 8 to 16 px.
- **Fill.** Regular about 60 to 80% opacity of white or black depending on appearance, clear about 20 to 40%.
- **Saturation boost** of roughly 1.2 to 1.5 times so colors behind the glass stay lively.
- **Adaptive appearance.** Sample the luminance beneath the surface and switch label colors between dark and light.
- **Scroll edge effect.** An extra blur and fade band where scrolling content meets a bar.
- **Dimming layer.** About 35% black behind clear glass over bright media, when the content needs it.

### Flutter

- Build the blur with `BackdropFilter(filter: ImageFilter.blur(...))` inside a `ClipRRect`, then layer a translucent `DecoratedBox` with a one-pixel light border on top.
- Derive label color from the luminance of the content beneath, and switch between light and dark treatments as it scrolls.
- Honor `MediaQuery.of(context).highContrast` and `disableAnimations`. Flutter exposes no reduce-transparency signal, so treat high contrast as the cue to fall back to opaque surfaces, or offer an in-app setting.
- Check whether the Cupertino widgets in your Flutter version already render the current system appearance before hand-rolling a glass tab bar or navigation bar.

### Tauri and Electron

- Prefer real system materials over CSS imitation. Electron exposes the `vibrancy` window option on macOS and `backgroundMaterial` on Windows. Tauri apps use the `window-vibrancy` crate, which applies NSVisualEffectView materials on macOS and Mica or Acrylic on Windows. The native window material responds to Reduce Transparency on its own; glass drawn with CSS inside the webview does not, so it needs the manual path below.
- Inside the webview, approximate glass with `backdrop-filter: blur(24px) saturate(1.4)` plus the `-webkit-` prefix, a translucent `background`, and a one-pixel translucent border.
- Respond to `prefers-color-scheme`, `prefers-contrast: more`, and `prefers-reduced-motion` by switching to opaque fills and dropping morph animations. `prefers-reduced-transparency` is Chromium-only: it works in Electron everywhere and in Tauri on Windows, but not in Tauri's WebKit webview on macOS or Linux. There, read the setting natively (on macOS, `NSWorkspace`'s `accessibilityDisplayShouldReduceTransparency`) and pass it to the page, or use the native window material, which already responds to it.
- `backdrop-filter` over animating content is expensive. Keep glass regions few and small.

### React Native

- Use `BlurView` from `expo-blur` (with `intensity` and `tint`) or from `@react-native-community/blur` (with `blurType` and `blurAmount`) for the functional layer, and layer a translucent view on top for the fill and border.
- Read `AccessibilityInfo.isReduceTransparencyEnabled()` and `isReduceMotionEnabled()` on iOS and switch to opaque, static bars when either is on.
- On Android, blur is costly and inconsistent across versions, and the platform's own design language does not use glass. Prefer an opaque or lightly translucent bar there rather than imitating iOS.
