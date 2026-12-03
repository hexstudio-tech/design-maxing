# Privacy

> Summary in this skill's own words, not Apple's text. Apple's page: <https://developer.apple.com/design/human-interface-guidelines/privacy> (revision read: 2023-06-21)

**Decide per permission:** does a feature the user just invoked need it? Ask then. At launch only if the app is useless without it.

**Purpose string:** active voice, full sentence, sentence case, final period; names the feature and the use.

- Good: "Your photos are scanned on this iPhone to find duplicates."
- Bad: "Photo access improves your experience." (vague) / "Allow photos." (no reason)

## Priming screen before the system prompt

- One button, which leads to the system prompt: "Continue", not "Allow". No skip, no close.
- Tracking: never a screen that rewards, pressures, or imitates the system prompt, and no tracking data before consent. Breaking this can get an app rejected.

## Data

- Take the minimum, process on the device when possible, say how it's used.
- Secrets in the keychain, never in plain files. Passkeys before passwords. No home-made authentication.
- One-off location: the system location button instead of standing permission.
- Mac: signed, sandboxed, and never assuming a single logged-in user.
