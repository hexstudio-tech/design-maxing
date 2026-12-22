# design-maxing

[`design`](design/SKILL.md) è una skill per Claude Code di Hex Studio. Si richiama con `/design`.

Serve a creare siti completi e a costruire, revisionare e migliorare interfacce, compresi i testi che ci stanno dentro. Unisce in un'unica skill cinque fonti che prima erano separate e in parte si contraddicevano.

## Installazione

```bash
git clone https://github.com/hexstudio-tech/design-maxing.git
mkdir -p ~/.claude/skills
cp -r design-maxing/design ~/.claude/skills/
```

Così è disponibile in tutti i progetti. Per usarla in un progetto solo, copia `design` in `<progetto>/.claude/skills/`. Gli script richiedono Node 18 o superiore e non hanno dipendenze.

## Cosa fa

| Modalità | Quando | Esempio |
| --- | --- | --- |
| Site | Sito o landing page intera, nuova o da rifare | `/design creami il sito per un forno di Treviso` |
| Build | Interfaccia nuova o da modificare | `/design crea la sezione prezzi in React e Tailwind` |
| Review | Parere su codice, screenshot o pagina online | `/design revisiona Checkout.tsx` |
| Improve | Review seguita dalle modifiche | `/design rendi la home meno generica` |
| Copy | Etichette, errori, testi di landing | `/design riscrivi i testi del sito` |

Funziona con React, Next.js, Tailwind, HTML/CSS, Vue, Svelte, Flutter, React Native, SwiftUI, Tauri ed Electron.

## Le fonti di partenza

| Fonte | Autore | Cosa è rimasto in `design` |
| --- | --- | --- |
| [apple-design](https://github.com/dickwu/apple-design-skill) | Peilin Wu (`dickwu`) | La scelta degli argomenti dalle [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) di Apple, ora riscritti in 41 schede, la parte multipiattaforma della guida a Liquid Glass, i criteri contro il design da template |
| [no-ai-slop](https://github.com/petergyang/no-ai-slop) | Peter Yang | Le modalità di modifica e di rilevamento dei testi che sembrano scritti da un'AI, adattate alle interfacce e all'italiano |
| [frontend-engineering](https://github.com/vekzz-dev/opencode-skills/tree/main/skills/frontend-engineering) | `vekzz-dev` | I modelli di documentazione frontend, usati solo su richiesta |
| [Web Interface Guidelines](https://vercel.com/design/guidelines) ([repository](https://github.com/vercel-labs/web-interface-guidelines)) | Vercel | Le regole riportate parola per parola, al commit `434b7f913646` |
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Next Level Builder | I 27 stili di partenza per i siti, con il contrasto degli accenti misurato |

La skill è stata creata in Claude Code con [skill-creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator) di Anthropic.

## Come è nata

I primi sei passaggi sono del 19 novembre 2026, in una sola sessione di Claude Code. Il settimo è del 3 dicembre 2026, l'ottavo del 22 dicembre 2026.

1. **La richiesta.** Integrare tre skill già installate e le linee guida di Vercel in una sola skill.
2. **Il piano.** Il nome provvisorio era `interface-craft`, poi cambiato in `design`. Le pagine di Apple sono state incluse per intero, così la skill non dipende da altre cartelle.
3. **La prima versione.** `SKILL.md` aveva 356 righe. Sono nati qui la tabella che decide quando le fonti si contraddicono, l'elenco di frasi fatte italiane e due script: `contrast.mjs` misura il contrasto WCAG e APCA, `wig-lint.mjs` cerca nel codice le violazioni meccaniche delle regole Vercel.
4. **Il primo benchmark.** Tre compiti, eseguiti con e senza skill: una sezione prezzi, la review di un checkout con difetti inseriti apposta e la riscrittura di una landing. Claude Opus 5.5 superava tutti i controlli anche senza skill, che intanto costava circa il doppio dei token.
5. **La potatura.** È stato tolto ciò che il modello sa già fare: le regole di accessibilità di base, i consigli generici di architettura e le spiegazioni lunghe. `SKILL.md` è sceso a 176 righe e le reference, escluse le pagine Apple, da 1.451 a 731.
6. **Il secondo benchmark.** Stessi compiti e stessi controlli superati, con il 22% di token e di tempo in meno. Una review ha segnalato un falso positivo di `wig-lint`, corretto subito dopo.
7. **La riscrittura delle pagine Apple.** La skill includeva 122 pagine con il testo originale di Apple, che non ha una licenza libera. Sono state sostituite da 41 schede scritte da zero sugli argomenti che la skill richiama davvero, in un formato pensato per un LLM: scelte da fare, regole, valori. Ogni scheda rimanda alla pagina di Apple, e per gli altri argomenti resta il link.
8. **La modalità Site.** È stata integrata `design1`, una skill separata per creare siti di piccole attività. Ne restano l'ordine della pagina, i limiti di prestazioni, gli obblighi legali e i 27 stili. Sono stati risolti i conflitti con `design`: uno stile pronto è solo un punto di partenza, le sezioni senza contenuti veri si tolgono, i font non si caricano da altri siti.

## Per cosa è ottimizzata

Il riferimento è **Claude Opus 5.5 con effort medium**. La skill non ripete quello che il modello sa già e si concentra su ciò che nei test senza skill mancava o riusciva peggio:

- **Misurare invece di stimare.** Il contrasto viene calcolato: 2,85:1, non "circa 2,8:1".
- **Non inventare fatti.** Prezzi, orari e numeri mancanti diventano segnaposto visibili, elencati alla fine.
- **Evitare il design di default.** Ogni schermata deve avere un elemento distintivo legato a quel prodotto.
- **Verificare nel browser.** Larghezze da 320px a ultra-wide, tastiera, movimento ridotto e dark mode.
- **Scrivere in italiano.** Maiuscole, prezzi, date, tu o Lei, frasi fatte da evitare.
- **Consumare meno contesto.** Le schede Apple e le regole Vercel si aprono solo quando servono.

### Risultati dei benchmark

Medie sui tre compiti, un'esecuzione per compito e per configurazione, con Claude Opus 5.5.

| | Senza skill | Prima versione | Dopo la potatura |
| --- | --- | --- | --- |
| Controlli superati | 32/32 | 32/32 | 32/32 |
| Token medi | 43.900 | 89.700 | 70.300 |
| Tempo medio | 74 s | 225 s | 177 s |

I benchmark sono precedenti alla riscrittura delle schede Apple e alla modalità Site, che non è ancora stata misurata, e riguardano solo compiti web: nelle esecuzioni dopo la potatura nessuna pagina Apple è stata aperta. Sulle app native la skill non è ancora stata misurata.

I controlli automatici non distinguono le versioni, perché erano troppo facili per il modello. I vantaggi elencati sopra vengono dal confronto diretto dei risultati, e la skill costa comunque più token e più tempo rispetto a non usarla.

## Struttura

```text
design/
├── SKILL.md       modalità, regole e conflitti tra le fonti
├── references/    linee guida Vercel, 41 schede sulle HIG di Apple, siti completi, 27 stili, testi, stati, stile visivo
├── scripts/       contrast.mjs, wig-lint.mjs
├── templates/     modello di documentazione frontend
└── evals/         i tre compiti del benchmark e uno per la modalità Site
```

## Licenze

Le cinque fonti sono distribuite con licenza MIT: copyright e testo sono in [`THIRD_PARTY_LICENSES.txt`](design/THIRD_PARTY_LICENSES.txt). Le schede in `design/references/hig/` sono riassunti indipendenti e non riportano il testo delle Human Interface Guidelines, che appartiene ad Apple Inc. Questo progetto non è affiliato ad Apple, Vercel o Anthropic.
