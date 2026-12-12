# Verification notes (12 Dec 2026)

- `npm ci` installed the locked dependencies; npm reported 0 vulnerabilities.
- `npm run build` passed (TypeScript and Vite production build).
- Browser review: desktop 1440×900 and mobile 390×844 previews rendered; at mobile width, document width stayed within the viewport and the console had no errors.
- Interactions checked: case-study expand/collapse, repository language filtering, responsive menu toggle and Escape-to-close.
- Every README local image path exists; all 11 repository URLs returned HTTP 200.
- The README's GitHub Pages CTA returned HTTP 404 during this check. The deployment workflow and setup guide are present; Pages still needs enabling and a published workflow run.
- The IEEE DOI, GNIT research-directory PDF and LinkedIn URL were not independently checked in this pass.
- Not checked: real GPU performance on phones, Safari/Firefox, or reduced-motion behavior in a browser.

Desktop and mobile screenshots were captured during the browser review. A rendered README screenshot could not be captured because the browser environment blocks direct local-file URLs.
