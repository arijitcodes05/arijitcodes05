# Portfolio update guide

This repository contains two related pieces: the GitHub profile README and a responsive portfolio website built with React, TypeScript, and Vite. The website is not deployed yet.

## Preview the website

See [RUN_AND_DEPLOY.md](RUN_AND_DEPLOY.md) for full setup, deployment, and troubleshooting instructions. Install Node.js (version 20.19+ or 22.12+) and npm, then run these commands from the repository folder:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. To verify a production build, run:

```powershell
npm run build
npm run preview
```

The compiled site is written to `dist/`. Vite's development server and preview server bind to `127.0.0.1`.

## Update common information

The content modules are in `src/data/`:

- `profile.ts`: name, study stage, short introduction, focus, and engineering approach.
- `projects.ts`: the repository directory and the four detailed case studies. Keep each repository URL and project description aligned with its source and README. Add a `featuredOrder` only when you want a project in the case-study section.
- `skills.ts`: the technologies and topics shown in the capabilities section. Add only items supported by project work or other verifiable experience.
- `education.ts`: degree/program and study stage. Institution and dates are optional and should be added only when confirmed.
- `research.ts`: paper title, co-author role, venue, year, pages, and source links. Do not add indexing or publication claims without a source.
- `contact.ts`: email and profile links. Preserve the exact contact values unless the profile owner supplies replacements.
- `experience.ts`, `certifications.ts`, `achievements.ts`, and `contributions.ts`: optional sections. They are hidden automatically while their data arrays are empty.

Each content record uses a unique `id`. `validatePortfolio.ts` checks IDs, required fields, URLs, and contact formatting at startup. The page reports validation errors in the browser console.

## Update images

- `assets/github-banner.png` is the original GitHub README banner. Keep its contents and proportions intact when replacing it; the README displays it at full width.
- `assets/profile-photo.png` is the source portrait used by the README.
- `assets/portfolio-portrait.jpg` is a compressed copy of that portrait used by the website hero.
- `assets/circuit-divider.svg` is the thin section divider used in the README.

If you replace the site portrait, keep the `<img>` dimensions in `src/App.tsx` accurate and retain a square crop that keeps the face visible at phone widths. Use descriptive alt text for meaningful images.

## Update the GitHub profile README

Edit `README.md`. Its relative image links are intended for GitHub rendering. Keep the selected-project descriptions factual, the full repository directory complete, and contact links consistent with `src/data/contact.ts`. `README.backup.md` is the preserved original backup; do not use it as the working README.

## Responsive layout and styling

`src/App.tsx` contains the page structure and interactions. `src/styles.css` contains the visual system and responsive breakpoints. The project uses CSS and inline SVG icons, with no remote font or icon dependency. Check a desktop viewport and a narrow phone viewport after substantial layout changes, including the mobile navigation, image crop, repository filters, and contact actions.

## Files at a glance

```text
README.md                 GitHub profile README
README.backup.md          preserved original README backup
UPDATE_GUIDE.md           this guide
assets/                   banner, portraits, and README divider
src/App.tsx               website layout and interactions
src/styles.css            colors, layout, responsive rules
src/data/                 editable profile, project, skill, and record data
```
