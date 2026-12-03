# Modality

> Summary in this skill's own words, not Apple's text. Apple's page: <https://developer.apple.com/design/human-interface-guidelines/modality> (revision read: 2023-12-05)

## Decide

| Need | Use |
| --- | --- |
| Confirm, or a critical problem | Alert (`alerts.md`) |
| Short self-contained task | Sheet (`sheets.md`) |
| Small extra for one control, wide layout | Popover (`popovers.md`) |
| Media, or long multistep editing | Full screen, or a window on iPad and Mac |
| Useful alongside the main task | Not modal: inline, panel, or split view |

## Rules

- Modal only when focus or a decision is worth the interruption.
- One at a time. Only an alert may sit on top, and never two alerts.
- A title or first line names the task.
- A visible exit that matches the platform, plus the usual gesture or Esc.
- Closing with unsaved input asks first, and offers to save.
- If steps are unavoidable: one linear path, and no button that could be mistaken for Close.
