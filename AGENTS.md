<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project context

This project is the frontend for an authentication microservice. Keep this guidance foundational; follow requirements supplied for specific auth flows and avoid assuming backend behavior or product details that have not been defined.

## Visual design

For design tasks, use the `design` skill before making interface changes.

Use a clean, calm, editorial, and functional visual language:

- Prefer white and pale neutral surfaces, readable dark text, and generous whitespace.
- Use blue selectively for primary actions, links, selected states, and focus indicators. Reserve navy for occasional stronger emphasis.
- Use a consistent sans-serif for interface text, with a restrained light serif accent for prominent display headings where appropriate.
- Favor clear hierarchy, fine low-contrast borders, restrained geometry, and little to no shadow. Avoid decorative gradients, heavy cards, and ornamental effects.
- Keep layouts aligned and content comfortably constrained. Reflow cleanly on narrow screens without hiding essential information or introducing horizontal overflow.

## Forms and accessibility

- Give every field a persistent, explicit label; do not rely on placeholders as labels.
- Make primary and secondary actions visually distinct, and make focus, disabled, loading, validation, error, and success states clear without relying on color alone.
- Use semantic structure and accessible names, maintain readable contrast and comfortable target sizes, and ensure keyboard-operable controls with visible focus.
- Keep motion purposeful and respect reduced-motion preferences.

## Implementation guidance

Inspect and reuse existing theme tokens and shared components before introducing new ones. Adapt the visual guidance to the actual auth workflow and preserve its usability; avoid adding screens, flows, or behaviors that have not been requested.
