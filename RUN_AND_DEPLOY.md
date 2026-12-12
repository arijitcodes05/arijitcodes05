# Final run, verify, and deploy guide

This is a React + TypeScript + Vite static portfolio. The recommended primary deployment is the existing Vercel project; GitHub Pages is an optional second deployment. Keep the README and `src/data/contact.ts` portfolio URL pointed at the same primary production URL.

## 1. Requirements

- Node.js 20.19+ or 22.12+
- npm (the version bundled with the supported Node.js release)
- Git

## 2. Run locally

From the repository root:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. To inspect the 3D fallback behavior, try `?3d=off`; to force WebGL, try `?3d=on`. Check keyboard navigation and the operating system's reduced-motion setting.

## 3. Production verification

```bash
npm ci
npm run build
npm run preview
```

The build runs TypeScript checking before generating the static site in `dist/`. Open the preview URL and check: desktop and mobile layouts, hero fallback, project details, navigation, external links, and contact actions. Do not publish if the build fails.

## 4. Primary deployment: Vercel

The repository is already associated with the Vercel project `arijitcodes05-portfolio` (see `.vercel/project.json`). In Vercel, confirm the GitHub repository is connected and use these settings:

- Framework preset: Vite
- Root directory: `./`
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`

Production URL: <https://arijitcodes05-portfolio.vercel.app/>

After connecting the repository, pushes to the production branch can trigger automatic deployments. Open the Vercel deployment and confirm the latest deployment is marked Ready before sharing the URL.

If using the CLI instead, run `vercel login`, then `vercel` for a preview and `vercel --prod` for production from the repository root.

## 5. Optional deployment: GitHub Pages

The included workflow at `.github/workflows/deploy.yml` builds and deploys `dist/` whenever `main` is updated. To enable it:

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Push a commit to `main`, or manually run **Deploy portfolio to GitHub Pages** from the Actions tab.
5. Wait for both workflow jobs to complete successfully.
6. Open <https://arijitcodes05.github.io/arijitcodes05/> and test it on desktop and mobile.

The Vite configuration uses a relative asset base so the build supports both the Vercel root URL and this GitHub Pages project path. Keep Vercel as the README's primary portfolio link unless you intentionally change the primary deployment.

## 6. Update portfolio content

Most personal content is maintained in `src/data/`. See `UPDATE_GUIDE.md` before changing profile details, projects, research, education, skills, contact information, or activity. Update `README.md` when public project details or the primary portfolio URL change.

## 7. Final release checklist

- [ ] `npm ci` completes successfully.
- [ ] `npm run build` completes without TypeScript or Vite errors.
- [ ] Local production preview works.
- [ ] Hero works with WebGL and with the static fallback.
- [ ] Desktop, tablet, and mobile layouts are checked.
- [ ] Keyboard navigation and reduced-motion behavior are checked.
- [ ] All project, research, social, and contact links are verified.
- [ ] README image paths resolve in GitHub.
- [ ] Vercel production deployment is Ready and the live URL works.
- [ ] GitHub Pages is enabled and verified only if you intend to use it.
- [ ] No private keys, tokens, passwords, or `.env` secrets are committed.
