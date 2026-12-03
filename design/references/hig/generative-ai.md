# Generative AI

> Summary in this skill's own words, not Apple's text. Apple's page: <https://developer.apple.com/design/human-interface-guidelines/generative-ai> (revision read: 2026-06-08)

**Before building:** does generation beat a plain control here? What's left when the model is unavailable or refused?

## Requirements

| Moment | Must have |
| --- | --- |
| Entry | Says AI is involved, what it does well and badly; examples of good requests |
| Data | On-device where it suffices; consent before personal data is used; what is stored and whether it trains models |
| Waiting | Specific status ("Comparing your three quotes"), cancel, other work possible |
| Result | Edit, retry, undo, dismiss right beside it; a few truly different versions if choice helps |
| Refusal | What to change in the request, not only "can't do that" |
| Action | Confirmation before anything irreversible, costly, or public |
| After | Optional feedback and a way to report harm |

- Never pass AI off as a person or as human work.
- Don't ask for facts the model can't ground. Where errors hurt, show sources or leave the feature out.
- Test with varied people, languages, and hostile input: defaults lean toward the majority.
- Licensed data only, and guard against copying known works.
- Design so the model can be swapped.
