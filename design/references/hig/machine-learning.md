# Machine learning

> Summary in this skill's own words, not Apple's text. Apple's page: <https://developer.apple.com/design/human-interface-guidelines/machine-learning> (revision read: 2026-06-08)

For predictions, suggestions, ranking, and recognition. Generated content: `generative-ai.md`.

## Place the feature first: it sets how good is good enough

| Axis | Stricter end |
| --- | --- |
| Is it essential? | The app fails without it |
| Data | Health, money, identity |
| Trigger | Unrequested suggestions: less patience for errors |
| Visibility | Hidden effects, which users can't judge |
| Learning | Adapts while in use: needs feedback and reset |

## Results

- Best first, few, really different, on one screen.
- Turn confidence into words or advice ("Book now, prices likely to rise"). Numbers only where people expect them: weather, sport, polls.
- Low confidence: ask, hedge, or show nothing, above all when unrequested.
- Explain why in plain, factual terms ("Because you read thrillers"). No claims about the person's taste or mood.

## Errors

- Weigh the harm: a bad word suggestion isn't a missed flight.
- Corrections use familiar controls, apply at once, stick, and can be undone. Offering alternatives beats free entry.
- If fixing takes longer than doing it by hand, drop the feature. Corrections don't excuse weak results.

## Learning from use

- Prefer watching behavior to asking. When asking, name the effect ("Show fewer like this"), keep it optional, act immediately.
- Combine signals, weight recent ones, keep some variety so the system doesn't only confirm itself.
- Keep sensitive inferences off shared screens, and let people see and limit what's used.

**Setup scans:** once, short, minimal data, visible goal and progress, help when stuck without blame, cancel any time, editable later.

**Limits:** state serious ones up front, show how to get good results, say why a result is poor, and announce when a limit is lifted.
