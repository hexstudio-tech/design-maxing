# Interface and marketing copy

What to cut and how to format copy, with a focus on Italian. Merged from the no-ai-slop skill,
`WIG › Copywriting`, and HIG `writing.md`.

## Facts

- Never invent facts: counts, years, ratings, awards, testimonials, what a service includes, who
  does what. Use a visible placeholder (`[anni di attività]`) or ask. A plausible inference
  ("quando prenoti sai chi ti visiterà") counts as invented.
- Portability test: a sentence that could move unchanged to another business in another city is
  filler. Replace it with a fact, a mechanism, or a consequence specific to this one, or cut it.
- Placeholders inside the page stay visible and greppable (`[...]`), and the final response lists
  them all.

## Italian conventions

- **Capitalization**: sentence case everywhere: buttons, menus, headings, nav ("Chi siamo",
  "Richiedi un preventivo"). Title Case reads as translated from English.
- **Numbers and currency**: `Intl.NumberFormat('it-IT')` → `1.250,00 €`. Pick 0 or 2 decimals per
  context and never mix them. `10&nbsp;MB`. Dates `19 novembre 2026` or `19/11/2026`, times `14:30`.
- **Quotes**: « » or “ ”, consistently on one site. `…` as one character.
- **Labels** name the action and its object: "Prenota il tagliando", "Invia la richiesta di
  preventivo". Bare "Invia", "Scopri di più", "Clicca qui", "Continua" are slop.
- **Checkout buttons** must state the obligation to pay (Codice del Consumo art. 51, comma 2):
  "Paga 24,90 €" or "Ordina con obbligo di pagamento", never "Invia" or "Conferma".
- **Register**: pick tu or Lei for the whole site. Local businesses usually use tu, professional
  firms (lawyers, accountants, clinics) often Lei; match the existing copy.
- `lang="it"` on `<html>`; `translate="no"` on brand names.

## Italian slop

Phrases: eccellenza, all'avanguardia, soluzioni innovative, a 360 gradi, su misura (when nothing
is customized), professionalità e passione, qualità e affidabilità, esperienza unica, mettiamo il
cliente al centro, il partner ideale, il tuo partner, punto di riferimento, a tutto tondo, valore
aggiunto, sinergia, know-how, eleva/eleviamo, nuovo livello, potenzia, trasforma il tuo business /
la tua vita, viaggio (for a customer process), nel mondo di oggi, al giorno d'oggi, in un mondo in
continua evoluzione, è importante sottolineare, a testimonianza di, rappresenta un punto di svolta,
non solo… ma anche, secondo molti.

Shapes: "Non siamo solo X, siamo Y"; "Veloce. Semplice. Tuo."; "Immagina un mondo in cui…";
"Il segreto? La qualità."; a closing aphorism ("Il tuo sorriso perfetto inizia qui"); triplets of
abstract nouns ("Qualità, professionalità e passione"); emoji bullets under "Perché sceglierci?".

English banned words, for English copy: delve, foster, leverage, utilize, empower, streamline,
robust, cutting-edge, seamless, game changer, tapestry, realm, beacon, multifaceted, meticulous,
paramount, transformative, elevate, embark, supercharge, harness, unlock, world-class.

## Patterns

Names to use in Detect reports. Quote the line, name the pattern, give the fix in a few words.

| Pattern | Example | Fix |
| --- | --- | --- |
| Binary contrast | "Non è solo un sito, è un'esperienza" | State the second part plainly |
| Negative listing | "Not a X. Not a Y. A Z." | Say Z |
| Throat-clearing opener | "Here's the thing", "Diciamolo chiaramente" | Cut |
| Faux-insight setup | "Quello che nessuno ti dice" | Make the claim stand alone |
| Colon reveal | "Il segreto: la qualità." | Plain sentence |
| Superficial analysis | "…, a testimonianza del nostro impegno" | Say what it does for the reader |
| Importance puffery | "plays a vital role", "rappresenta un punto di svolta" | State the fact |
| Interpretive metadiscourse | "The key point is", "Ecco perché è importante" | Delete |
| Weasel attribution | "Experts agree", "secondo molti" | Name the source or cut |
| Fake-strong verb | "serves as a hub for" | "tracks", "is", "has" |
| Synonym cycling | preventivo / stima / offerta for one thing | One term per concept |
| Dramatic fragmentation | "Veloce. Semplice. Tuo." everywhere | Full sentences; one tagline at most |
| Rhetorical setup | "Immagina un mondo in cui…" | Make the point |
| Fake-profound kicker | "Il tuo viaggio inizia qui" | Delete; end on a fact or the CTA |
| Summary-recap ending | "In conclusione…" | End on the last concrete point |
| Formatting slop | emoji headings, decorative bold, headers over two sentences | Remove |
| Autopilot triplet | "Qualità, professionalità e passione" | Keep three only if each is concrete |

## Editing someone's text

Keep the writer's vocabulary, cadence, bluntness, humor, and level of polish. Fix slop, errors,
and tangled sentences; leave strong sentences alone; keep the structure unless it hurts. Return
the full text and a short **What changed**. If the point is unclear or the edit needs facts you
don't have, ask.
