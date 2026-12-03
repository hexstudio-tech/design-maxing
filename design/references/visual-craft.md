# Visual craft

The craft lens and the redesign process. Distilled from the apple-design skill (Apple's Craft and
Delight principles plus studio practice) and from `hig/design-principles.md`, `hig/branding.md`,
and `WIG › Design`.

## First filter

Apple's eight principles (`hig/design-principles.md`): purpose, agency, responsibility,
familiarity, flexibility, simplicity, craft, delight. A screen that breaks one has a bigger
problem than any single guideline. On the last one: ornament that
doesn't help the task isn't delight.

## The craft questions

- **Does it have a point of view?** Name the one thing this design would be remembered by. If
  nothing stands out, say so. A deliberately quiet utility can be the right answer; when it is,
  say that too.
- **Is it a template?** See the looks below. A palette, type pairing, or layout that arrives with
  no reason rooted in the product is a default, not a choice.
- **Does the typography carry personality**, or is it only a delivery vehicle? System or neutral
  type is right for navigation and controls; brand lives in display text, content, and moments.
- **Does structure encode information?** Numbering, eyebrows, dividers, and labels should say
  something true about the content. `01 / 02 / 03` on content that isn't a sequence is decoration.
- **Is the boldness spent in one place?** One signature element, everything around it quiet.
  Branding defers to content and logos don't repeat through the interface (`hig/branding.md`).
- **Remove one accessory.** Ask what can go without loss. If nothing can, say the design is lean.

## Generated-UI looks to recognize

These arrive by default in generated interfaces. None is forbidden; each needs a reason rooted in
the product.

- Warm cream background, high-contrast serif display face, terracotta or rust accent.
- Near-black background with one acid-green, electric-blue, or vermilion accent.
- Broadsheet: hairline rules, zero radius, dense columns, monospace eyebrows.
- Purple-to-blue (or pink-to-orange) gradient hero with glow blobs and a glassy card grid.
- Hero built from a giant number over a small label with a gradient accent.
- Three identical feature cards with an icon in a rounded square, a bold title, two lines of grey
  text.
- Bento grid of uneven tiles that holds no more information than a list would.
- "Trusted by" logo strip, testimonial carousel, and FAQ accordion stacked in the same order as
  every SaaS landing page, with placeholder content.
- Emoji or sparkle icons as bullet markers; badges reading "New" or "AI-powered" with nothing new
  behind them.
- Glassmorphism on content cards instead of on the floating functional layer.

When one of these is right for the product, keep it and make it specific: the accent comes from
the product's world, the cards hold real differences, the numbers are real.

## Plan the tokens

Before touching layout on a new section, page, or redesign. If the project already has tokens,
start from them and only add what's missing.

- **Color**: four to six named values with roles (surface, content, muted content, accent,
  signal for success/warning/error), each with light and dark variants and a contrast figure from
  `scripts/contrast.mjs` against the surface it sits on. Tint borders and shadows toward the
  background hue (`WIG › Design`).
- **Type**: a display face used with restraint, a body face, and a utility or mono face for data
  if needed. Show the scale (for example 14/16/20/28/44) and line heights. Body ≥16px on the web.
- **Space and shape**: a spacing step (4 or 8), radii that nest (child ≤ parent), shadow layers
  (ambient + direct).
- **Layout**: one sentence and an ASCII sketch of the key screen at mobile and desktop widths.
- **Signature**: the single element the design will be remembered by, and why it belongs to this
  product and not to its competitor.
- **Motion**: one orchestrated moment if it serves the subject, otherwise none. Compositor-only
  properties, reduced-motion variant, interruptible.

Then the default test: would you have produced this same plan for a similar brief about a
different product? If yes, it's a default. Revise it and say what changed and why. If the plan
already reads as specific to this product, say so and keep it.

## Redesign process

1. **Review first** (SKILL.md › Review), so the redesign fixes real problems.
2. **Ground it in the subject.** Name the product, its audience, and the screen's single job.
   Draw the visual world from the subject's own materials, artifacts, and vernacular (a tattoo
   studio's flash sheets, a mechanic's job tickets, a law office's case files), and from anything
   you know about the brand.
3. **Plan the tokens** as above and critique the plan for defaults.
4. **Check it against the platform.** Navigation and controls still use the platform's
   conventions; identity lives in color, type, imagery, tone, and a few moments.
5. **Propose concrete changes** in the user's framework: exact colors with contrast ratios, exact
   type styles and classes, the component that replaces the custom one, the property to set.
6. **Sequence the work**: accessibility, then conventions, then craft, then polish.
7. **Critique again.** Look for one thing to remove, and say if there's none. Confirm the quality
   floor: responsive down to 320px, visible keyboard focus, reduced motion and reduced
   transparency respected, 200% zoom survivable.

## Finishing details

- Nested radii are concentric: inner radius = outer radius − padding.
- Layered shadows (ambient + direct), semi-transparent borders, both tinted toward the background
  hue.
- Optical alignment: nudge ±1px where perception beats geometry (icons in buttons, play glyphs).
- `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs.
- Dark gradients band; check them on a real screen.
