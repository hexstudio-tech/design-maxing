# Charts

> Summary in this skill's own words, not Apple's text. Apple's page: <https://developer.apple.com/design/human-interface-guidelines/charts>

## Build

| Question | Mark |
| --- | --- |
| Compare amounts | Bar, axis from zero |
| Change over time | Line; add points when single readings matter |
| Relation or outliers | Points |

- Fixed axis when limits mean something (battery 0–100%); dynamic when the range varies.
- Ticks in steps people count by (0, 5, 10), not 1, 6, 11.
- Gridlines: as few as still let a value be estimated. Data loudest, axes quiet.
- Narrow space: shorten the vertical labels and give the width to the plot.
- Line up the plot's edge with nearby content; moving the vertical axis to the trailing side helps.
- Critical values show without hover or tap. If marks are tiny, the whole plot is the target.
- Keyboard and switch users move along the axis or by series, not through every raw point.
- When marks or scale change, animate and announce it.
- Series differ by shape or pattern as well as hue; put a gap between touching fills.

## Screen readers

- A summary first: what it shows, range, trend. Then value with context: "6 June, 42 minutes".
- Spell out dates and units, skip adjectives like "sharply", describe the data and not the colors.
- Hide tick labels from the reader, and name axes in the same order every time.
- Swift Charts provides Audio Graphs: add a title and a summary.
