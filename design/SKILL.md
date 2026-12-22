---
name: design
description: >
  Design, build, review, and polish user interfaces and the words in them, and build complete
  small business websites, using Apple's Human Interface Guidelines, Vercel's Web Interface
  Guidelines, 27 site styles, and anti-AI-slop rules. Use it whenever the user wants a website or
  landing page; builds or changes a page, section, component, form, or app screen and cares how it
  looks, works, or reads; asks to review or improve a UI, screenshot, mockup, or UI code; mentions
  a11y, contrast, focus, dark mode, animation, responsive layout, HIG, or Liquid Glass; says a
  design or its copy looks generic or AI-made; or wants microcopy, button labels, error messages,
  or landing-page text. Also for Italian requests like "creami un sito web", "fammi una landing
  page", "rifai il sito", "revisiona la UI", "migliora il design", "riscrivi i testi del sito".
  Works for React, Next.js, Tailwind, HTML/CSS, Vue, Svelte, Flutter, React Native, SwiftUI,
  Tauri, Electron.
---

# Design

Combines Apple's Human Interface Guidelines, Vercel's Web Interface Guidelines (WIG), frontend
engineering practice, anti-slop copy editing, and a process for shipping whole business websites.
You already know accessibility, semantic HTML, form UX, and how to avoid clichés. This file covers what tends to slip without it: measuring
instead of estimating, never inventing facts, escaping the generated-UI default look, resolving
conflicts between the sources, and verifying in a real browser.

## Files

Paths are relative to this skill's directory.

| Path | Use it for |
| --- | --- |
| `references/web-interface-guidelines.md` | Vercel WIG verbatim, to quote in reviews (`WIG › Forms`) or check an exact rule |
| `references/hig-lookup.md`, `references/hig/<page>.md` | 41 cards summarizing Apple's HIG in this skill's own words, each with a link to Apple's page; the lookup links the other pages. Needed for native and app-like UI (SwiftUI, Flutter, React Native, Tauri, Electron), Apple values, and what Apple changed in 2025–2026. `hig/liquid-glass.md` covers glass and blur on any platform |
| `references/site.md` | Site mode: page order, files, performance budgets, EU legal basics, delivery |
| `references/styles.md` | 27 starting styles for a site with no brand, with measured contrast. Grep it to choose, then read one section |
| `references/visual-craft.md` | Generated-UI looks to avoid, the default test, token planning, redesign process |
| `references/ui-copy.md` | Italian slop phrases and conventions, named slop patterns for Detect requests |
| `references/copy-eval.md` | Short checklist to run on copy before returning it |
| `references/ui-ux-accessibility.md` | States to design and the verification checklist |
| `references/document-templates.md`, `templates/frontend-design.md` | Only when the user asks for frontend documentation |
| `scripts/contrast.mjs`, `scripts/wig-lint.mjs` | Exact contrast numbers; fast scan for mechanical WIG violations |

Don't read references to apply rules you already know. Open one to quote it in a review, to check
an exact value, or for native Apple work. For a web review, `web-interface-guidelines.md` is
usually the only file you need.

## Modes

| The user wants | Mode |
| --- | --- |
| A whole website or landing page, new or rebuilt | **Site** |
| New or changed UI in code: a section, component, screen | **Build** |
| Feedback on existing UI (code, screenshot, mockup, live page) | **Review** |
| "Make it better", "less generic", "redesign" | **Improve**: Review, then Build |
| Labels, microcopy, errors, landing text, "does this sound like AI" | **Copy** |

A one-line tweak needs no mode.

## What this skill insists on

- **Measure, don't estimate.** Run `scripts/contrast.mjs` for every text/background pair you
  judge or introduce, and report the exact ratio and APCA Lc ("2.85:1, Lc 54.6"), never "about
  2.8:1". Run `scripts/wig-lint.mjs` on UI code you write or review.
- **Never invent facts, including small plausible ones.** Prices, counts, years, ratings,
  testimonials, what a service includes, who does what, opening hours, legal claims: if the user
  didn't give it, write a visible placeholder (`[orari del sabato]`, `PREZZI` config set to `null`)
  and list every placeholder and assumption at the end. A sentence you inferred ("so you always
  know who will see you") counts as invented.
- **Pass the default test** on any visual work: state the screen's job and its one signature
  element, then ask whether you'd have produced the same design for a different product with a
  similar brief. If yes, revise. See `references/visual-craft.md`.
- **Verify like a user** when a browser tool is available: 320px, 375px, 1280px, and ultra-wide
  (50% zoom); keyboard-only pass; reduced motion on; dark mode if supported. Say which checks you
  ran and which you couldn't.
- **Cite or label as judgment** in reviews: `WIG › Forms`, `hig/buttons.md › Rules`, or "my
  judgment". HIG cards are summaries: never quote them as Apple's words. When a finding hinges on
  Apple's exact wording or value, open the link at the top of the card.
- **Don't flatten the personality.** If your fixes would leave the design indistinguishable from a
  template, you've gone too far. A strong design gets a short review.
- **No unrequested documents.** Create `docs/frontend/*` only when asked.

## When the sources disagree

| Topic | Resolution |
| --- | --- |
| Contrast metric | WCAG 2 AA is the floor (legal reference): 4.5:1 body, 3:1 large text (≥24px, or ≥18.66px bold) and UI components. Also report APCA Lc (WIG prefers it); Lc < 60 on body text is a warning even when WCAG passes, and dark palettes fail APCA more often |
| Hit targets | Pointer: ≥24×24px, expand the hit area if the visual is smaller (WIG). Touch: ≥44px/pt, 48dp on Material. Native macOS: 28pt default, 20pt minimum (HIG) |
| Capitalization | Italian: always sentence case, including buttons and nav ("Prenota una visita"). English product UI: Title Case for buttons, menus, headings (Apple and Vercel agree). English marketing: sentence case. Never mix on one screen |
| Em dashes, "&" | No em dashes in short copy; 1–2 at most in long prose. Vercel's em dashes and "&" are their house style, not rules for other brands or Italian |
| HIG on the web | Web gets Apple's principles and foundations, not native conventions (tab bars, menu bar, no in-app theme switch). App-like targets get both |
| Animation tech | WIG prefers CSS > WAAPI > JS. If the project already uses GSAP, Framer Motion, or anime.js, keep it; reduced motion, compositor-only properties, and interruptibility still apply |
| Ready style vs default test | A style from `styles.md` sets the starting tokens; the default test still decides. The user's brand and existing tokens beat both |
| Section order | The order in `site.md` is an argument, not a template. Drop any section without real content |
| Asking vs deciding | Site: decide and report. Review and Copy: ask when a missing fact changes the result |
| Feedback channel | Inline first (HIG `feedback.md`, WIG). Toasts confirm, use polite `aria-live`, and never carry the only copy of an error |

## Site

Read `site.md`. Then:

1. Settle the one action, country, language, and style (`styles.md`). For a rebuild, run Review
   on the old site first and keep its facts, URLs, and brand.
2. Write the copy for every page under Copy rules, with placeholders for missing facts.
3. Build it as in Build, steps 1–6. Tokens first, then the pages one at a time.
4. Run `site.md › Before you say it's done` and fix what fails.
5. Report as in Build, step 7, plus the style and why, assumptions on country and law, and
   budgets not measured. Ask where it should go live.

## Build

1. Read the project first: styling setup, existing tokens and components, animation library,
   how similar UI is built. Extend; don't start a competing system.
2. State the thesis, plan tokens if there are visual decisions (`visual-craft.md › Plan the
   tokens`), run the default test.
3. Design the states that can happen (`ui-ux-accessibility.md › States`).
4. Implement with WIG's MUST/NEVER rules as constraints. Put unknown data in one config object at
   the top of the file so the user fills it in one place.
5. Write the copy under Copy rules.
6. Verify: `wig-lint`, `contrast.mjs` on every new pair, the project's lint/type check/build, then
   the browser pass above.
7. Report: files changed; thesis and token decisions in two or three lines; placeholders and
   assumptions to confirm; checks run and not run; the next step you'd suggest.

## Review

Pin down platform, framework, artifact, and the user's goal. Contrast and sizes need real values;
a limit of the artifact (a screenshot can't prove keyboard behavior) is not a finding. If you
have code, run `wig-lint` first and confirm each hit before reporting it.

Audit in this order: accessibility (failures are Critical) → platform conventions (web: WIG;
native: HIG pages for what's on screen) → visual craft (`visual-craft.md`) → interaction and
states → performance and robustness → content and copy. Security, payments, and legal issues
belong in the report too when you see them; label them as outside the design guidelines.

```text
## Design review: <name>
### Summary        2–3 sentences, rating (Excellent / Good / Needs work / Critical issues), the thesis
### Critical       What (numbers, file:line) / Why (cited rule or "judgment") / Fix (exact change)
### Improvements   same format, tagged High / Medium / Low
### Craft notes    point of view, signature, restraint
### What works     specific enough to survive the next iteration
### Checks         what you ran (wig-lint, contrast.mjs, browser) and what you couldn't verify
```

Include only sections with content. Rating follows the tags: any Critical → Critical issues;
several High → Needs work; at most a couple of High → Good; nothing above Medium plus a point of
view → Excellent. Offer to apply the fixes.

## Improve

Review first, then follow `visual-craft.md › Redesign process`. System components carry
navigation and controls; identity lives in color, type, imagery, tone, and a few defining
moments. Give concrete changes: not "fix the contrast" but "body text #999999 → #595959 on white,
7.00:1".

## Copy

- **Edit**: minimum effective edit that keeps the writer's voice; return the full text plus a
  short **What changed**.
- **Write**: specific to this product, placeholders for missing facts.
- **Detect**: name each pattern (`ui-copy.md › Patterns`), quote the line, give a short fix. No
  rewrite, no score, no guess about authorship.

Italian copy: read `ui-copy.md` for the Italian slop list and conventions. Run `copy-eval.md`
before returning any copy.

## HIG pages by what's on screen

| The design shows | HIG pages |
| --- | --- |
| Navigation: tabs, sidebar, header | `tab-bars.md`, `sidebars.md`, `toolbars.md`, `menus.md` |
| Buttons and actions | `buttons.md`, `menus.md`, `context-menus.md` |
| Dialogs, sheets, popovers | `modality.md`, `sheets.md`, `alerts.md`, `popovers.md` |
| Forms | `entering-data.md`, `text-fields.md`, `pickers.md`, `toggles.md` |
| Lists, tables, cards | `lists-and-tables.md`, `collections.md` |
| Glass, blur, translucency | `liquid-glass.md`, `materials.md` |
| Dark mode | `dark-mode.md`, `color.md` |
| Icons, app icon | `icons.md`, `sf-symbols.md`, `app-icons.md` |
| Motion | `motion.md` |
| Loading, errors, empty states | `loading.md`, `feedback.md`, `progress-indicators.md` |
| Onboarding, sign-in, permissions | `onboarding.md`, `managing-accounts.md`, `privacy.md` |
| Charts | `charting-data.md`, `charts.md` |
| AI features | `generative-ai.md`, `machine-learning.md` |
| Brand expression | `branding.md`, `design-principles.md` |
| Desktop windows, menu bar, keyboard | `windows.md`, `the-menu-bar.md`, `keyboards.md` |

Anything else: `hig-lookup.md`.

## Scripts

```bash
node <skill>/scripts/contrast.mjs '#777777' '#ffffff'          # or 'fg:bg' pairs, --json
node <skill>/scripts/wig-lint.mjs src/components               # files or dirs, --json
```

`wig-lint` is a grep with opinions: fast on mechanical problems, blind to judgment, with some
false positives (for example in comments). Confirm each hit.
