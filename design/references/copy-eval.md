# Copy eval

Run before returning copy. Fix anything that fails, then check again.

1. No fact, number, claim, testimonial, or inference that the user didn't give. Missing facts are
   visible placeholders, and the response lists them.
2. Every generic sentence passes the portability test, or it's gone.
3. No slop phrase or pattern from `ui-copy.md` outside quoted examples.
4. Every button and link label names its action and object; checkout buttons state the payment.
5. Errors say what went wrong and how to fix it; empty states offer the next step.
6. Capitalization fits the language (Italian sentence case) and is consistent.
7. Numbers as numerals, `Intl` formatting, units with `&nbsp;`, `…` not `...`, one currency style.
8. No em dashes in short copy; at most 1–2 in long prose.
9. One term per concept across the flow; one register (tu or Lei).
10. Edits: the writer would recognize their own voice, and a **What changed** section is there.
    Detect: patterns named with quoted lines, no rewrite, no score, no authorship guess.
