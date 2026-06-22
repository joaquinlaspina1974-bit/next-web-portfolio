# Repository Guidelines

## Project Structure & Module Organization

This project is the public portfolio of demo landing pages. It should stay separate from `plantilla-landing-negocio-local`, which is the reusable base template.

- `app/page.tsx`: main portfolio page.
- `app/[slug]/page.tsx`: dynamic route for each demo.
- `components/demo/`: portfolio home and demo landing renderer.
- `data/demoSites.ts`: editable data for Bruma Cafe, Norte Barber Studio, Luma Skin, and Casa Oliva.
- `public/images/demos/`: demo-specific placeholder visuals.

Keep the four demo routes inside this single project:

- `/bruma-cafe`
- `/norte-barber-studio`
- `/luma-skin`
- `/casa-oliva`

## Build, Test, and Development Commands

Use npm in this project.

- `npm install`: install dependencies.
- `npm run dev -- -p 3002`: start local preview at `127.0.0.1:3002`.
- `npm run build`: build the production app.
- `npm run lint`: run TypeScript checks with `tsc --noEmit`.

## Demo Rules

Do not split demos into separate projects or ports. The portfolio should work as one deployable Next.js app with a main index and slug routes.

Preserve the distinct visual directions:

- Bruma Cafe: warm, editorial, author cafe.
- Norte Barber Studio: urban, dark, compact.
- Luma Skin: premium, clean, aesthetic.
- Casa Oliva: visual decor catalog/product feel.

Keep demo facts fictional or clearly demo-oriented. Do not replace placeholder business data with real-world claims unless the user provides verified client information.

## Validation Guidelines

Before handoff, run `npm run build` and `npm run lint`. For visual edits, check desktop and mobile widths, route loading, image loading, and horizontal overflow.
