# Whole websites

For Site mode: a complete small business site or landing page, from brief to files. It has to be
understood by a stranger in 5 seconds and turn visits into one action (call, book, buy, sign up).
Everything in SKILL.md still applies; this file adds what a whole site needs.

## Decide first

1. **One action.** One primary CTA per page, everything else secondary.
2. **Don't stop to ask** when the brief leaves a choice open: take the best option and report it.
   Ask only if you can't tell what the business is. Infer country and language from the brief and
   list them as assumptions, because the legal section depends on them.
3. **Style.** The user's brand or existing tokens win. Otherwise choose from `styles.md`, then add
   a signature element that belongs to this business (`visual-craft.md › Plan the tokens`).
4. **Copy before layout.** Hero headline under 12 words: who it's for and the outcome. CTA next
   to it.

## Page order

Hero → proof → 3 benefits, not features → how it works in 3 steps → offer or prices → FAQ that
answers the real objections → CTA again → footer.

This is the order of a visitor's questions, not a list of mandatory sections. Keep a section only
if there is real content for it: no reviews means no proof section, not a fake or empty one. A
restaurant leads with the menu and opening hours, a plumber with the phone number.

## Files

If the project has a framework or its own conventions, follow those. Otherwise, in `site/`:

- `index.html`, `privacy.html`, `404.html`, one page for each further page in the brief, all
  linked to each other.
- `styles.css` with the tokens as CSS variables at the top, shared by every page.
- `favicon.svg`, `robots.txt`, `sitemap.xml`.
- Nothing loaded from another host: no CDN, remote fonts, or trackers. Fonts are system stacks,
  or WOFF2 files in the project if the user supplies them. Icons are inline SVG.
- Content, navigation, and contact work without JavaScript.
- Contact is a `tel:` or `mailto:` link unless there is a real endpoint. Never a form that sends
  nowhere. With an endpoint: 3 fields or fewer for a first contact.

## Missing facts

Address, phone, email, VAT number, photos, reviews, and domain are visible `[placeholders]`.

- **Photos**: a labeled box with the final aspect ratio (`[foto della sala, 1600×900]`), not a
  stock-looking illustration passed off as the business.
- **JSON-LD**: leave out unknown properties. A bracketed placeholder there is published as data.
- **`tel:`, `mailto:`, canonical, sitemap, Open Graph URLs**: they need the real value to work, so
  put them first in the final list of placeholders.

## Budgets

| Check | Limit |
| --- | --- |
| Largest Contentful Paint | < 2.5 s on a mid-range phone. Measure with Lighthouse if available, otherwise report it as not measured |
| Hero image | < 200 KB, WebP or AVIF |
| Layout shift | `width` and `height` (or `aspect-ratio`) on every image and embed |
| Text | body ≥ 16px, 60–75 characters per line |
| Head | one H1, unique title < 60 characters, meta description < 155 |
| Sharing | Open Graph title, description, and a 1200×630 PNG or JPG. If you can't make the image, list it as missing |
| Structured data | schema.org `LocalBusiness` (address, hours, phone), `Organization`, or `Product` |

## Legal

Baseline for the business's country, not legal advice; say so in the report.

- **Italy**: partita IVA visible on the site, usually in the footer. Online checkout buttons:
  `ui-copy.md › Italian conventions`.
- **Germany, Austria**: an Impressum one click away from every page.
- **EU**: privacy policy; non-essential cookies and trackers only after consent, with "Reject" as
  easy as "Accept". No trackers means no cookie banner. Consumer prices include VAT.
- `privacy.html` describes only what the site really does. Data controller and host are
  placeholders until the user names them.

## Before you say it's done

Run the checklist in `ui-ux-accessibility.md`, then:

- [ ] Every internal link and anchor resolves; every page is reachable; the 404 leads home.
- [ ] Every budget above checked, or reported as not measured.
- [ ] No request to another host.
- [ ] `grep -rn '\[' site --include='*.html'` shows only code and
      placeholders that are in your final list.

Don't publish, buy a domain, or open an account without the user's OK. End with the placeholders
to fill in and ask where the site should go live.
