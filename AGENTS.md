# Commit Rules

- Use Conventional Commits.
- One commit per logical change.
- Do not mix formatting changes with logical changes.
- Use the imperative mood.
- Never auto-commit changes.
- Commit requests apply only to current worktree changes, not future ones.

# Project

Portfolio application.

## Stack

React, Vite, Tailwind CSS, DaisyUI

## Folder Structure

```text
.
└── root/
    └── src/                 # Codebase
        ├── components/
        │   ├── icons/       # Icon components
        │   ├── layout/      # Structural, typically non-reusable components
        │   └── sections/    # Section components
        ├── hooks/           # Custom hooks
        ├── types/           # Interfaces, types, contracts, and Zod schemas
        ├── i18n/            # App translation setup
        │   └── locales/     # Localization files
        └── App.tsx          # Main component
```
