# Ibrahima Baldé Cissé

A statically generated Next.js App Router portfolio. The editorial grid and linked margin notes follow the Annotated mockups. All content is local. No service credentials are required.

## Local development

Use Node.js 22.20 or newer and npm. Run `npm ci`, then `npm run dev` and open [localhost](http://localhost:3000). Run `npm run typecheck`, `npm run lint` and `npm run build` before publishing.

## Editing

- [Profile](content/profile.ts) holds contact details, availability, role, studies and skills. To enable the résumé, add a PDF at `public/resume.pdf` and set `resume` to `"/resume.pdf"`. Leave it null to hide both links.
- [Work](content/work.ts) contains the professional and academic case studies, repository URLs and plotted values. Adding a new project also requires a slug, preview and case figure in [diagrams](components/diagrams.tsx). The routes and sitemap derive from the content.
- [Homepage](app/page.tsx) contains the introduction. [Annotations](components/annotations.tsx) pairs each keyword with a permanent note. Keep the corresponding focus selectors in [globals.css](app/globals.css) when changing IDs.
- The two variable fonts and their licences live in `app/fonts`. To refresh the social preview after a profile or visual change, run `node tests/social.mjs` against the built site below, update the alt text and rebuild.

## Browser checks

After building, start `npm run start -- --hostname 127.0.0.1 --port 3178`. In another terminal run `npm test`. The suite uses Google Chrome, or install Chromium with `npx playwright install chromium` and set `CHROME_CHANNEL=chromium`. Set `BASE_URL` to test another local origin. Run `CAPTURE=1 npm test` to replace the review screenshots.

## Vercel

When you are ready to publish, import the project root using the Next.js preset. Use npm, the default build and output settings and a supported Node version. Set `SITE_URL` to the final HTTPS origin before building to generate canonical, Open Graph, sitemap and robots URLs. The fallback is Vercel’s production host, then localhost. Check the preview and the current availability dates before promoting to production.

[Implementation review and screenshots](docs/implementation/README.md) · [Original research](docs/design-research/00-summary.md)
