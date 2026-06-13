# ruisuhq Portfolio

Portfolio personal de Luis Gerardo Briceno Caguado, construido como una SPA estatica con React, Vite, TypeScript, Tailwind CSS y Framer Motion.

El objetivo del sitio es mostrar perfil tecnico, proyectos, experiencia y valores de ingenieria con una presentacion limpia, moderna y facil de mantener.

## Features

- Hero with calls to action and social links.
- Sections for About, Technical Stack, Projects, Timeline, Values, and Contact.
- Project cards with short evidence and an accessible modal with more detail.
- Sticky navigation with active section state and a mobile menu.
- SEO base with dynamic metadata, Open Graph, Twitter cards, canonical, and JSON-LD.
- Static assets for `robots.txt`, `sitemap.xml`, and social preview.

## Stack

- React 18
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react

## Requirements

- Node.js 20 or newer
- npm 9 or newer

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the URL printed by Vite to view the site in development.

## Production build

```bash
npm run build
```

## Local preview

```bash
npm run preview
```

## Project structure

- `src/App.tsx` - main page composition.
- `src/components/` - sections and reusable UI components.
- `src/data/` - editable project, experience, and values content.
- `src/styles/` - global styles and utilities.
- `public/` - static assets, SEO files, and deployment resources.

## Content and maintenance

- Projects are edited in `src/data/projects.ts`.
- The shared model lives in `src/types.ts`.
- If you add a new project, include at least short description, long description, evidence, stack, and year.

## SEO and deployment

- Main metadata is rendered from `src/components/SEOHead.tsx`.
- `public/robots.txt` and `public/sitemap.xml` are served statically.
- Deployment configuration lives in `vercel.json`.

## CI

Automated verification runs in GitHub Actions with `npm ci` and `npm run build`.

## License

Personal project. If you want to reuse parts of the code, ask before copying content or branding.