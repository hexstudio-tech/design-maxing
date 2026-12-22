---
name: design1
description: >
  Plans, builds and checks a complete small business website, start to finish, that loads fast,
  converts and is legal in the EU, in one of 27 ready styles. Use it whenever the user asks for a
  website, landing page or web page for a business, shop, professional or project, or wants an
  existing one rebuilt. Also for Italian requests like "creami un sito web", "fammi una landing
  page", "rifai il sito", "sito per la mia attività".
---

# Build the business website

## Goal
A site that a stranger understands in 5 seconds and that turns visits into one clear action (call, book, buy, sign up).

## Before you write code
1. Get the one action from the brief or the person. One primary call to action (CTA) per page; everything else is secondary.
2. Pick one style from `references/styles.md` (see "Choosing the style"). Write its tokens (colours, radius, shadow, fonts) as CSS variables first, then build only with them.
3. Write the copy before the layout: hero = who it's for + outcome + CTA, in under 12 words for the headline.

## Page order that converts (landing or home)
Hero (headline, sub-line, CTA, one real image) → proof (reviews, logos, numbers) → 3 benefits, not features → how it works in 3 steps → offer or prices → FAQ that answers the top objections → repeat the CTA → footer.

## Hard budgets, check each before you say done
- Largest Contentful Paint under 2.5 s on a mid phone; hero image under 200 KB, WebP or AVIF, with width and height set.
- No layout shift: every image and embed has fixed dimensions.
- Body text at least 16 px, line length 60–75 characters, contrast at least 4.5:1 (3:1 for large text).
- Tap targets at least 44×44 px. Forms: 3 fields or fewer for a first contact.
- One H1 per page, a unique title under 60 characters and a meta description under 155.
- Open Graph title, description and a 1200×630 image, so shared links look right.
- schema.org JSON-LD: LocalBusiness (address, hours, phone) or Organization/Product as fits.
- A real 404 page, a favicon set and a sitemap.xml.

## Legal, by country (check the person's country, ask if unknown)
- Italy: the VAT number (partita IVA) must be visible on the site, usually in the footer.
- Germany and Austria: an Impressum page reachable in one click from every page.
- Everywhere in the EU: privacy policy; non-essential cookies and trackers only after consent, with "Reject" as easy as "Accept".
- Prices shown to consumers include VAT.

## Choosing the style

Read `references/styles.md`. Use the style the person or the brief names; otherwise take the one whose "Fits" words match the business best and whose "Avoid" words don't match it. Say which one you chose and why in one line. Never mix two styles.

## What to make

Build the whole site on your own. Don't ask questions first; where the brief leaves a choice, take the best one and say so at the end. If the project already has a framework or its own rules, follow those instead of the file list below.

- `index.html`, `privacy.html`, `404.html` and one page for each further page in the brief, all linked to each other; then `favicon.svg`, `robots.txt` and `sitemap.xml`.
- Every page stands alone: its CSS in a `<style>` tag, icons and pictures as inline SVG, system fonts. Nothing loaded from another site, no trackers. Everything works without JavaScript.
- Finished copy, in the language of the brief. What only the person knows (address, phone, email, VAT number, photos, reviews) is a visible placeholder in [square brackets]. Never invent it, nor reviews, clients or results.
- Contact is a `mailto:` or `tel:` link, not a form that sends nowhere.

## How to deliver

- Write the files in a `site/` folder, one at a time.
- Then check every link and page against the budgets above and correct what fails.
- Don't publish it, buy a domain or open an account without the person's OK. End with the list of placeholders to fill in and ask where it should go live.
