# Development Guide

## Goal

This repository is a static portfolio. Keep changes focused on clarity, maintainability, and visual polish.

## Daily workflow

1. Install dependencies with `npm install`.
2. Start the dev server with `npm run dev`.
3. Validate the production build with `npm run build` before opening a PR.
4. Use `npm run preview` for a final local check of the built output.

## Code layout

- `src/App.tsx` orchestrates the page and global state.
- `src/components/` contains section components, the modal, navigation, and SEO.
- `src/data/` stores portfolio content.
- `src/types.ts` defines shared data models.
- `public/` contains static assets and crawlable files such as `robots.txt` and `sitemap.xml`.

## Content editing rules

- Prefer editing content in `src/data/projects.ts` instead of hardcoding text in components.
- Keep project entries consistent: short description, long description, evidence, stack, problem solved, learnings, and year.
- If a project has a demo or repo link, keep the links valid and reachable.

## Visual and UX rules

- Preserve the mobile menu, active-section tracking, and modal focus handling.
- Respect reduced-motion preferences when adding new animations.
- Avoid adding heavy dependencies unless the visual benefit is clear.

## SEO rules

- Update `src/components/SEOHead.tsx` when the site title or description changes.
- Keep `index.html` aligned with the default metadata.
- If the homepage preview image changes, update both the runtime SEO component and the fallback meta tags.

## Validation checklist

- Build succeeds with `npm run build`.
- Navigation works on desktop and mobile.
- Project modal opens, closes with Escape, and restores focus.
- `robots.txt` and `sitemap.xml` are served correctly in preview and production.
- Copy reads clearly and project evidence remains specific rather than generic.