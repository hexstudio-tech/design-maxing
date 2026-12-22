# Website styles

27 starting points for a site with no brand of its own. Tokens and rules adapted from the
MIT-licensed ui-ux-pro-max styles catalogue
(https://github.com/nextlevelbuilder/ui-ux-pro-max-skill, © Next Level Builder). Keep this line
when you share the skill.

## Contents

List names, "Fits", and "Avoid" without loading the file, then read only the section you chose:

```bash
grep -E '^(## .*`|- Fits|- Avoid)' <skill>/references/styles.md
```

"Fits" and "Avoid" are word stems in Italian, English, and German, matched against the business.

- Use the style the user names. Otherwise take the one whose "Fits" match best and whose "Avoid"
  don't match. Say which and why in one line. Never mix two.
- **A style is a starting point, not the design.** Shift the palette toward the business's own
  materials and add one signature element, or it fails the default test. Swiss, glass, bento,
  luxury dark, aurora, vintage, and zen need it most: they sit close to the generated looks in
  `visual-craft.md`.
- **Fonts** named below are directions. Use them only as local WOFF2 files, otherwise the closest
  system stack.
- **Contrast** lines are measured with `scripts/contrast.mjs` and list accents below 4.5:1. Use
  those as fills, borders, or large shapes, or darken them for text. Anything not listed still
  gets measured, including after you shift the palette.

## Swiss minimal (`swiss`)

- Fits: studio, architett, architect, consulen, consult, berat, saas, software, agenzia, agency, agentur, professional, minimal
- Avoid: bambin, kids, kinder, party, festa
- Tokens: --radius:0; --shadow:none; --gap:2rem; black #000 on white #fff, one accent; neutral #F5F1E8

Rules:
- 12-column grid, max-width 1200px, generous white space
- Type does the work: 2 weights of one grotesk sans, strong size steps
- No decoration, no gradients; hover 200ms only

## Neubrutalism (`neubrutal`)

- Fits: startup, app, gen z, giovani, creator, tech, newsletter, podcast, merch, streetwear
- Avoid: lusso, luxury, luxus, banca, bank, medic, arzt, legal, avvocat, anwalt
- Tokens: --border:3px solid #000; --shadow:5px 5px 0 #000; --radius:0; #FFDB58 #FF6B6B #4ECDC4 on #FFFDF5
- Contrast: on #FFFDF5: #FFDB58 1.33, #FF6B6B 2.72, #4ECDC4 1.90. Black text on the fills (7.57 on #FF6B6B)

Rules:
- Hard black borders and offset shadows on every card and button
- Flat saturated colours, no blur and no gradients
- Bold sans at 700-900; buttons move 2px on press

## Glassmorphism (`glass`)

- Fits: fintech, crypto, saas, dashboard, tech, lifestyle, premium, ai
- Avoid: accessib, barrierefrei, anzian, senior
- Tokens: --glass: white at 15% opacity; --blur:15px; --edge: 1px solid white at 20% opacity; vivid gradient background

Rules:
- Panels of frosted glass over a vivid gradient or photo
- Check text contrast on the busiest part of the background (4.5:1)
- Use glass for 2-3 layers at most; content stays on solid cards

## Claymorphism (cartoon) (`clay`)

- Fits: bambin, kids, kinder, scuola, school, schule, gioc, game, spiel, pet, animal, tier, cartoon, fumett, educa
- Avoid: banca, bank, legal, avvocat, anwalt, medic
- Tokens: --radius:24px; --shadow:inset -2px -2px 8px rgba(0,0,0,.12), 6px 6px 14px rgba(0,0,0,.12); pastels #FDBCB4 #ADD8E6 #98FF98 #E6E6FA
- Contrast: every pastel is below 2 on white. Fills only, with dark text

Rules:
- Puffy rounded shapes with inner and outer soft shadows
- Rounded friendly display font (e.g. Nunito, Baloo) for headings
- Soft bounce on hover: cubic-bezier(.34,1.56,.64,1), 200ms

## Bento grid (`bento`)

- Fits: prodott, product, produkt, app, portfolio, feature, saas, gadget, device
- Avoid: blog, news, giornal
- Tokens: --card-radius:24px; --gap:16px; --page:#F5F5F7; --card:#fff; --shadow:0 4px 6px rgba(0,0,0,.05)

Rules:
- Features as tiles of mixed sizes in a 4-column grid (4→2→1 on smaller screens)
- One idea per tile: a number, a short line, or one visual
- Hover scale 1.02; the hero tile spans 2×2

## Editorial magazine (`editorial`)

- Fits: blog, rivista, magazine, zeitschrift, news, giornal, scritt, writer, autor, libr, book, buch, cultura, kultur
- Avoid: dashboard, app
- Tokens: --body:Merriweather or Georgia; --head:bold sans; --dropcap:4em; asymmetric grid; black/white + one accent

Rules:
- Asymmetric columns, big images with captions
- Drop caps and pull quotes; serif body at 18-20px
- Reading width 65 characters; sections separated by rules, not boxes

## Organic natural (`organic`)

- Fits: bio, organic, natur, giardin, garden, garten, yoga, benessere, wellness, spa, erbor, vegan, agritur, farm, hof, fiori, flower, blumen
- Avoid: crypto, gaming, cyber
- Tokens: forest #228B22, earth #8B4513, sky #87CEEB, beige #F5F5DC; --radius:organic blobs 30-60%
- Contrast: on #F5F5DC: #228B22 3.97, #87CEEB 1.57. #8B4513 passes at 6.41

Rules:
- Soft blob shapes and natural textures (paper, leaves), real photos
- Earthy palette; no pure black, text in deep green-brown
- Calm slow motion only (600ms fades)

## Retro-futurism (`retrofuture`)

- Fits: synth, music, musica, musik, dj, event, club, arcade, vinyl, vinil
- Avoid: medic, legal, bank
- Tokens: neon magenta #FF2BD6, cyan #00F0FF on deep navy #0B0B2B; chrome gradients; grid horizon

Rules:
- 80s sunset gradients, perspective grid floor, chrome headings
- Glow only on key elements; keep body text plain and readable
- Respect prefers-reduced-motion for any scanline or flicker

## Y2K (`y2k`)

- Fits: moda, fashion, mode, beauty, cosmet, nail, unghie, gen z, vintage 2000, boutique
- Avoid: legal, bank, medic
- Tokens: iridescent pink #FF6EC7, baby blue #A0E7FF, silver chrome; --radius:999px pills; bubbly stars
- Contrast: on white: #FF6EC7 2.53, #A0E7FF 1.37

Rules:
- Glossy, iridescent and pill-shaped; sparkles and stars as accents
- Playful display type, but body in a clean sans
- Keep the product photos clean; decoration around them, never over them

## Memphis playful (`memphis`)

- Fits: party, festa, evento, gelat, ice cream, eis, caffè, cafe, bar, creativ, kreativ, kids, toy, giocattol
- Avoid: lusso, luxury, legal, medic
- Tokens: primary-bright #FF6F61 #FFD23F #3BCEAC #6A4C93 on cream; squiggles, dots, zigzags
- Contrast: on white: #FF6F61 2.73, #3BCEAC 1.98. #6A4C93 passes at 6.85

Rules:
- Geometric confetti shapes in the background, never behind text
- Thick outlines and flat bright fills
- Big friendly headings; one shape family repeated for rhythm

## Luxury dark (`luxedark`)

- Fits: lusso, luxury, luxus, gioiell, jewel, schmuck, orolog, watch, uhr, vino, wine, wein, ristorante, restaurant, hotel, fine dining, sartori, tailor
- Avoid: kids, bambin, discount, sconto
- Tokens: near-black #0A0A0A, warm ivory #F2EDE4, gold #C8A96A used sparingly; serif display (Cormorant, Playfair)
- Contrast: gold #C8A96A is 8.80 on #0A0A0A but 1.93 on ivory #F2EDE4

Rules:
- Lots of dark space, few words, large photography
- Thin serif display, letter-spaced small caps for labels
- Slow fades (600-800ms), no bounce, no bright colours

## Aurora gradient (`aurora`)

- Fits: ai, saas, startup, tech, app, innovat, launch, lancio
- Avoid: legal, heritage, tradizion
- Tokens: mesh gradient of #7F5AF0 #2CB67D #00C2FF on #0F0E17 or white; --blur:80px blobs
- Contrast: #7F5AF0 is 4.22 on #0F0E17; on white #2CB67D 2.59, #00C2FF 2.07

Rules:
- Soft moving colour fields behind the hero only
- Content on solid surfaces; gradient never under body text
- Animate the gradient slowly (20s+) and stop it for reduced motion

## Raw brutalism (`brutal`)

- Fits: art, arte, kunst, galler, portfolio, designer, fotograf, photograph, zine, underground
- Avoid: bank, medic, kids, bambin
- Tokens: system fonts, #000 on #fff or raw colour blocks; visible grid lines; no radius, no shadow

Rules:
- Default-looking elements used on purpose, big type, raw borders
- Strong hierarchy so it still reads clearly
- Links are obvious: underlined, high contrast

## Exaggerated minimal (`bigminimal`)

- Fits: brand, lancio, launch, single product, prodotto unico, statement, agency, agenzia, architett
- Avoid: catalog, catalogo, shop molti
- Tokens: hero type 12-18vw, one colour + white; --gap:6rem; no images or one

Rules:
- A single huge statement per screen
- Extreme scale contrast between headline and body
- Scroll reveals one idea at a time

## Kinetic type (`kinetic`)

- Fits: music, musica, evento, event, festival, sport, fitness, palestra, gym, brand
- Avoid: accessib, senior, anzian
- Tokens: variable fonts; bold condensed display; 2 colours; motion 300-600ms

Rules:
- Headlines that move on scroll or hover (variable weight, marquee)
- Body text never moves
- Everything static with prefers-reduced-motion

## Vintage analog (`vintage`)

- Fits: forno, bakery, bäckerei, pane, barbier, barber, artigian, craft, handwerk, birra, beer, bier, trattoria, osteria, pizzer, tradizion, heritage
- Avoid: saas, crypto, ai
- Tokens: warm paper #F4ECD8, ink #2B2B2B, rust #B5552B; grain texture 3-5%; slab or old-style serif
- Contrast: rust #B5552B is 4.15 on #F4ECD8

Rules:
- Film grain and paper textures, badges and stamps
- Warm, slightly faded photos
- Hand-drawn or engraved icons, never mixed with flat UI icons

## Flat friendly (`flat`)

- Fits: servizi, service, dienst, idraul, plumb, elettric, electric, pulizi, clean, reinig, trasloc, moving, local, locale
- Avoid: none
- Tokens: --radius:8px; flat colour blocks; brand primary + white; no shadows or 1 subtle

Rules:
- Big clear buttons: call, WhatsApp, book
- Simple flat icons for each service
- Fast and plain: perfect on old phones

## Trust & authority (`trust`)

- Fits: avvocat, lawyer, anwalt, commercial, accountant, steuer, medic, doctor, arzt, dentist, clinic, clinica, assicura, insurance, versicher, immobil, real estate, finanz
- Avoid: party, gaming
- Tokens: navy #1E3A5F, white, one calm accent #2E7D6B; serif headings, sans body; --radius:6px

Rules:
- Credentials, reviews and real faces above the fold
- Calm layout, plenty of space, no gimmicks
- Clear contact and address everywhere; legal pages linked in footer

## Hand-drawn sketch (`sketch`)

- Fits: illustra, disegn, drawing, zeichn, kids, bambin, cartoon, fumett, comic, stationery, cartoleria, craft
- Avoid: bank, legal, medic
- Tokens: paper #FFFDF7, pencil #2D2D2D; wobbly borders (SVG roughness); handwriting font for accents only

Rules:
- Doodle borders, arrows and underlines
- Handwriting only for short accents; body in a readable sans
- Small hand-drawn icons, consistent stroke

## Cyberpunk neon (`cyber`)

- Fits: gaming, gamer, esport, pc, hardware, cyber, hacker, vpn, streaming
- Avoid: kids, medic, legal, lusso
- Tokens: black #0D0D0D, neon yellow #FCEE0A, cyan #00F0FF, magenta #FF003C; mono + condensed display; clipped corners

Rules:
- Angled, clipped corners and HUD lines
- Neon only on accents and CTAs; body text plain
- Glitch effects short and off for reduced motion

## Bauhaus (`bauhaus`)

- Fits: design, arredament, furniture, möbel, architett, architect, museo, museum, scuola, school, poster
- Avoid: kids, bank
- Tokens: red #E53935, blue #1E40AF, yellow #FBC02D, black, off-white; circles, squares, triangles; geometric sans
- Contrast: on white: #E53935 4.23, #FBC02D 1.66. #1E40AF passes at 8.72

Rules:
- Primary shapes as layout elements
- Strict grid, asymmetric balance
- Geometric sans (e.g. Futura-like), uppercase labels

## Pixel art (`pixel`)

- Fits: retro gaming, videogioc, indie game, pixel, 8-bit, arcade, minecraft
- Avoid: lusso, legal, medic, bank
- Tokens: pixel font (Press Start 2P) for headings only; 4-6 flat colours; image-rendering:pixelated; --radius:0

Rules:
- Pixel sprites and 2px stepped borders
- Readable sans for body text, pixel font only for titles and buttons
- Snap sizes to a 4px grid

## Vaporwave (`vaporwave`)

- Fits: vaporwave, lo-fi, lofi, aesthetic, synth, retro web, streetwear
- Avoid: legal, medic, bank, kids
- Tokens: pastel pink #FF71CE, cyan #01CDFE, lilac #B967FF on #1A1A2E; marble statues, sunsets, old-OS windows

Rules:
- Retro OS windows and gradients as frames for content
- Irony in visuals, clarity in copy and prices
- Limit decorative layers to keep it fast

## Skeuomorphic (`skeuo`)

- Fits: strument, instrument, audio, radio, hi-fi, orologer, watchmaker, leather, pelle, leder, stationery
- Avoid: minimal, saas
- Tokens: real materials: leather, wood, brushed metal; layered shadows; --radius:10px

Rules:
- Controls look like the physical object (knobs, stitched leather, paper)
- Textures compressed small (under 60 KB each)
- Keep labels flat and readable on top of textures

## Liquid glass (`liquidglass`)

- Fits: app, ios, apple, premium, tech, device, wearable
- Avoid: accessib, senior, anzian
- Tokens: refractive glass: backdrop-filter blur(24px) saturate(180%); specular edge highlight; --radius:28px; content-first neutrals

Rules:
- Glass only on navigation and controls that float over content
- Content keeps solid backgrounds and full contrast
- Fallback to solid panels when backdrop-filter is not supported

## Scandinavian calm (`nordic`)

- Fits: arredo, interior, home decor, wohnen, ceramic, ceramica, keramik, candle, candel, kerzen, textile, tessil, kids clothing
- Avoid: gaming, cyber, party
- Tokens: warm white #FAF8F5, oat #E9E2D6, sage #A3B18A, charcoal #2F2F2F; soft rounded sans; --radius:12px
- Contrast: sage #A3B18A is 2.15 on #FAF8F5. #2F2F2F on sage passes at 5.87

Rules:
- Light, airy product photography on plain backgrounds
- Soft muted palette, one natural accent
- Calm grid with big margins; no hard shadows

## Japanese zen (`zen`)

- Fits: sushi, ramen, tè, tea, tee, matcha, bonsai, meditaz, meditation, ikebana, japan, giappon
- Avoid: party, gaming, discount
- Tokens: washi white #F7F3EA, sumi ink #1B1B1B, vermilion #D9381E accent; serif + light sans; asymmetric negative space
- Contrast: vermilion #D9381E is 4.18 on #F7F3EA. White text on it passes at 4.63

Rules:
- Ma (negative space) as the main design element
- One vermilion accent per screen at most
- Vertical rhythm, thin dividers, textures of paper or wood
