# Software Engineer Portfolio

A premium, responsive portfolio built with Next.js App Router, TypeScript, Framer Motion and React Three Fiber.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```powershell
npx tsc --noEmit
npm run lint
npm run build
npm start
```

## Updating content

- Personal metadata and contact information are in `src/app/layout.tsx` and `src/components/sections/Contact.tsx`.
- Project names, descriptions, technologies and status labels are in `src/data/portfolio.ts`.
- About and skills content are in `src/components/sections/About.tsx` and `src/components/sections/Skills.tsx`.
- The color and typography system is in `src/app/globals.css`.

Replace placeholder name, email, GitHub and LinkedIn URLs before production deployment. Project cards intentionally do not claim live links or completed features that have not been supplied.

Project details are centralized in `src/data/portfolio.ts`. Each project is strongly typed by `src/types/project.ts`. Routes are generated automatically at `src/app/projects/[slug]/page.tsx`.

Project showcase artwork is created as illustrative inline SVGs in `src/components/projects/ProjectArtwork.tsx`; it is not actual product screenshot photography. The carousel respects the system reduced-motion preference and does not autoplay.

The homepage uses a lazy-loaded React Three Fiber workstation with a CSS fallback, route entrance fades, scroll reveals, a parallax process illustration, filterable/tilting skill cards and a desktop-only custom cursor. The cursor and motion effects are disabled or simplified for touch and reduced-motion users. Hero/contact links use pointer-based magnetic feedback on mouse devices.

## Structure

- `src/app`: route, global styles and metadata
- `src/components/layout`: navigation and footer
- `src/components/sections`: portfolio sections
- `src/components/animations`: reusable motion wrapper
- `src/components/three`: WebGL workstation scene and fallback
- `src/data`: editable portfolio content

## Deployment

Deploy with Vercel or any Node.js hosting platform that supports Next.js:

```powershell
npm run build
npm start
```
