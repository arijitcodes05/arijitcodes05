# Run and deploy

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Install and preview

```bash
npm ci
npm run dev
```

Open the exact local URL printed by Vite. Do not open `index.html` by double-clicking it; this is a React/Vite application and needs the development server.

## Production build

```bash
npm run build
npm run preview
```

The build command runs TypeScript checks and creates a fresh `dist/` directory. Preview the production build locally before publishing.

## GitHub Pages

The Vite configuration uses `/` as its base path for the intended `arijitcodes05.github.io` user-site repository. Push the source to that repository, configure GitHub Pages to deploy the repository's `dist/` artifact using your preferred GitHub Actions workflow, and verify the live site after deployment. Do not publish the included source until the fresh local production build has passed.

## Updating content

Edit the data modules in `src/data/` for profile, projects, skills, education, research, and contact information. Keep project claims aligned with what the repositories actually implement. See `UPDATE_GUIDE.md` for the content map.
