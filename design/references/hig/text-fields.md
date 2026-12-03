# Text fields

> Summary in this skill's own words, not Apple's text. Apple's page: <https://developer.apple.com/design/human-interface-guidelines/text-fields> (revision read: 2023-06-05)

**Use for** one short value. Several lines need a text view or textarea.

- Width hints at expected length: a postcode field isn't as wide as an address.
- A placeholder is an example, not the label: it vanishes on typing.
- Tab order follows reading order; spacing makes each label belong to one field.
- Right keyboard per type: email, URL, number, phone. On the web: `type`, `inputmode`, `autocomplete`.
- Numbers through a formatter, and expect separators to differ by locale.
- Decide on purpose whether overflow clips, wraps, or truncates (middle truncation suits paths).
- iPhone, iPad: a trailing clear button; a leading icon can state the purpose.
- Mac: free text plus suggestions is a combo box.
