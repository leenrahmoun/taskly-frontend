---
name: taskly-frontend
description: Implement, review, or improve Taskly frontend pages and components from Figma using Next.js App Router, TypeScript, and Tailwind CSS. Use for Taskly UI implementation, responsive fixes, component architecture, accessibility reviews, forms, and frontend code reviews. Never use Material UI.
---

# Taskly frontend workflow

## 1. Understand the task

- Identify the exact requested page, component, state, or bug.
- Identify the relevant Figma node or frame.
- Do not implement unrelated screens.
- List any material missing design information instead of silently inventing it.

## 2. Inspect the project

Before implementation, inspect:

- The relevant route.
- Similar pages.
- Existing feature folders.
- Shared components.
- Tailwind configuration.
- Global styles.
- CSS variables.
- Asset folders.
- The icon solution.
- Form patterns.
- State-management patterns.

Use the closest existing project implementation as the primary code reference.

## 3. Inspect Figma

When Figma access is available:

- Inspect the exact requested frame.
- Inspect desktop and mobile variants.
- Inspect component states.
- Inspect spacing, typography, colors, radii, borders, shadows, assets, and layout behavior.
- Reuse project tokens whenever possible.

Do not infer measurements only from screenshots when inspectable Figma properties are available.

## 4. Plan the smallest implementation

Before editing:

- Summarize the existing relevant structure.
- List the exact files expected to change.
- Explain Server and Client Component boundaries.
- Identify reusable existing components.
- Identify any new components that are genuinely necessary.

Keep the plan scoped to the task.

## 5. Implement

During implementation:

- Follow `AGENTS.md`.
- Use Next.js App Router.
- Use TypeScript.
- Use Tailwind CSS.
- Never use Material UI.
- Keep `page.tsx` focused on route-level composition.
- Create small, focused components.
- Reuse existing patterns.
- Use typed data and `.map()` for repeated elements.
- Maintain accessibility.
- Implement responsive behavior.
- Avoid unrelated refactors.
- Do not add packages unless necessary.

## 6. Review the implementation

Review for:

- Figma accuracy.
- Responsive behavior.
- Component responsibilities.
- Unnecessary `"use client"`.
- Duplicated JSX.
- Weak TypeScript types.
- Accessibility.
- Semantic HTML.
- Overflow.
- Unnecessary Tailwind classes.
- Arbitrary values that should use tokens.
- Accidental Material UI usage.
- Unnecessary dependencies.
- Unrelated changes.

## 7. Validate

Run the available formatting, linting, type-checking, and build commands.

Report the actual result of every command.

Never say validation passed if a command was not run or failed.

## 8. Final report

At the end, report:

1. What was implemented.
2. Files created or modified.
3. The responsibility of each file.
4. Important architecture decisions.
5. Responsive behavior.
6. Accessibility considerations.
7. Validation commands and actual results.
8. Remaining ambiguity or unresolved issues.

## Important Skill boundary

Apply this Skill only to the Taskly frontend project.

Do not import Ministry-specific implementation details such as:

- Material UI components.
- MUI icons.
- `sx`.
- MUI theme tokens.
- Ministry shared Button or IconButton components.
- Ministry-specific folders.
- Ministry-specific translations.
- Ministry-specific API patterns.

Reuse only the general engineering principles: clean architecture, intentional styling, responsive behavior, accessibility, type safety, narrow scope, and proper validation.
