# Taskly Frontend Project Guidance

Follow these rules for every task in this repository.

## Technology

- Use Next.js with the App Router.
- Use TypeScript.
- Use Tailwind CSS for the UI.
- Use React Hook Form for forms when appropriate.
- Use Zod when form or data validation is required.
- Use Redux Toolkit and Thunk only for genuinely shared or asynchronous global state.

## Forbidden technologies

Never use:

- Material UI
- `@mui/material`
- `@mui/icons-material`
- MUI `sx`
- MUI theme utilities
- Styled Components
- CSS-in-JS libraries
- React Router
- Next.js Pages Router

Next.js App Router is the only routing system allowed.

## Architecture

- Prefer Server Components by default.
- Add `"use client"` only when interactivity, state, effects, event handlers, browser APIs, or client-only libraries require it.
- Keep Client Components small.
- Keep route `page.tsx` files limited to route-level work, data fetching, and page composition.
- Do not implement large interfaces directly inside `page.tsx`.
- Keep feature-specific components near their feature.
- Create shared components only when they are genuinely reusable and project-neutral.
- Inspect existing project patterns before creating new architecture.

## Components

- Reuse existing components before creating new ones.
- Keep components small and focused.
- Use typed props.
- Never use `any`.
- Render repeated UI from typed data arrays using `.map()`.
- Use stable IDs as React keys when available.
- Avoid duplicate JSX.
- Avoid unnecessary abstractions.
- Avoid deeply nested JSX.
- Do not create one-off helpers or wrappers unless they improve readability.

## Styling

- Use Tailwind CSS classes.
- Reuse existing CSS variables, theme values, and Tailwind configuration.
- Map Figma values to existing design tokens before using arbitrary Tailwind values.
- Use arbitrary values only when no suitable token exists.
- Do not add unnecessary default, reset, defensive, or ineffective classes.
- Use fluid and responsive layouts.
- Avoid fixed page widths that break on smaller screens.
- Preserve the project's existing class composition conventions.

## Responsive design

- Study both desktop and mobile Figma frames.
- Implement intentional responsive behavior for containers, grids, navigation, cards, forms, typography, spacing, and overflow.
- Use Tailwind breakpoints intentionally.
- Prefer `w-full`, responsive grids, flexible spacing, wrapping, and suitable maximum-width containers.
- Do not optimize for only one screenshot size.
- Do not invent complex responsive behavior when the existing project or Figma already provides a pattern.

## Accessibility

- Use semantic HTML.
- Use real `<button>` elements for actions.
- Use Next.js `<Link>` for navigation.
- Associate labels with form fields.
- Give icon-only controls an accessible `aria-label`.
- Give meaningful images appropriate `alt` text.
- Use `alt=""` only for decorative images.
- Preserve keyboard navigation and visible focus states.
- Use a logical heading hierarchy.
- Do not communicate state through color alone.

## Icons and assets

- Never use Material UI icons.
- Inspect and reuse the project's existing icon solution.
- Prefer existing local SVG assets or the existing approved icon library.
- Do not draw replacement icons with CSS when an asset already exists.
- Use `next/image` for suitable images.
- Preserve image aspect ratios.
- Use descriptive asset filenames.

## Forms and state

- Use React Hook Form when appropriate.
- Use Zod for validation when required.
- Display accessible validation messages.
- Keep isolated UI state local.
- Do not place every value in Redux.
- Do not use Redux for simple fields, tabs, dropdowns, or isolated modal state.
- Use Redux Toolkit only when multiple distant parts of the application genuinely share the state.

## Scope and quality

- Modify only files required for the current task.
- Do not refactor unrelated code.
- Do not install packages unnecessarily.
- Do not change configuration without a demonstrated requirement.
- Preserve existing working behavior.
- Keep the implementation understandable for a junior frontend developer.
- Avoid generated-looking over-engineering.
- Use meaningful names.
- Do not claim commands passed unless they were actually run.

## Validation

After implementation, run the relevant available checks:

```bash
pnpm exec prettier --write <changed-files>
pnpm lint
pnpm build
```

Also inspect:

- TypeScript errors
- Browser console errors
- Responsive layout
- Overflow
- Keyboard navigation
- Loading states
- Empty states
- Error states
- Visual consistency
