# Alerts

> Summary in this skill's own words, not Apple's text. Apple's page: <https://developer.apple.com/design/human-interface-guidelines/alerts> (revision read: 2024-02-02)

**Decide:** all three must hold, or use inline feedback: it matters now, the user can act on it, and it isn't a routine reversible action.

**Values:** up to three buttons; titles of at most two lines; button titles of one or two words.

## Copy

- The title states what happened and in what context. "Error" and codes say nothing.
- Body only if it adds a fact. Never explain the buttons.
- Buttons repeat the verb at stake: Delete, Erase, Convert. OK is for pure information; Yes and No are out. The exit is always "Cancel".

## Buttons

- Likeliest choice trailing in a row, or on top of a stack. Cancel takes the opposite end.
- With a destructive option, Cancel is mandatory. Cancel isn't the default; for a choice that deserves reading, set no default.
- Red is for destruction the user didn't ask for. Having chosen Empty Trash, they see a normal Empty Trash button.
- Esc and Command-Period cancel.

## Platform

- iPhone, iPad: several outcomes of a deliberate action (delete, save draft, keep editing) need an action sheet. Keep text short enough not to scroll.
- Mac: the caution triangle is for unexpected loss only.

**Flag:** alert at launch, alert that only informs, confirmation for something undoable.
