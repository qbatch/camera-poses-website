# Posenote website

Static marketing site built with Astro. Pages: `/`, `/support`, `/privacy-policy`.

```bash
nvm use
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

Set the domain at build time so canonical URLs and the social image are emitted:

```bash
SITE_URL=https://your-domain npm run build
```

## Before publishing

- Fill every `[bracketed]` placeholder in `src/pages/privacy-policy.astro`, remove the draft notice, and get legal review.
- Add the App Store link to `appStoreUrl` in `src/data/site.ts` (this switches on the download buttons).
- The phone screens are code-drawn illustrations (`src/components/PhoneMock.astro`), not screenshots.
- Catalog images in `src/assets/poses/` are recorded for website use (`marketing-website`) in
  `Resources/Catalog/rights-register.json`. Record any image you add there too.
- App Store review expects a way to contact support. Add a real channel to `/support` once one exists.
