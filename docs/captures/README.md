# Built interface captures

These images were captured from the production build at commit `22838938874c714df7d2981b577436da43770cfb` through a named off-screen Windows desktop. The visible desktop, pointer, keyboard focus, and foreground application were not used.

| Capture | State | Verification |
|---|---|---|
| `profile-home-2283893.png` | Professional profile opening screen | Visually inspected |
| `settings-2283893.png` | Settings with language, tone, focused mode, and personal wording controls | Visually inspected |
| `focused-mode-2283893.png` | Focused profile mode with optional language controls removed | Visually inspected |
| `regex-workbench-2283893.png` | Anchored regular-expression workbench | Visually inspected |
| `command-palette-2283893.png` | Keyboard-accessible command palette | Visually inspected |

The captures document only the states listed here. They do not imply that every inventory row has completed built-output verification.

## Source equivalence

The capture source commit is `22838938874c714df7d2981b577436da43770cfb`. The release commit is `61bd0d97f4856d227cc09064951c7d172b1515c9`. The exact source comparison for `src/App.tsx`, `src/styles.css`, `src/main.tsx`, and `index.html` is clean, so the captured rendering sources are equivalent between those commits. The later release changes are publication and evidence records. These images remain evidence for the listed states, but they are not described as captures taken from the final release commit.
