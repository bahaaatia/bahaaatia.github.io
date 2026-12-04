# Bahaa Atia, Motion Designer (portfolio)

Single-page portfolio built with React, TypeScript and Vite.

## Run locally

Requires Node 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # serve the built site locally
```

`dist/` is a static site. Upload it to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages).

## Edit content

- All text and links: `src/App.tsx` (the `works`, `index`, `facts` arrays and the contact link).
- Styles: `src/style.css`.
- Images: `src/photos/`.
- Page title and description: `index.html`.

## Notes on the export

This was exported from a hosted site. The hosted version used two host-only components (`FileCard` and `Closing`). They are replaced here with a plain `<main>` and `<p>`, so nothing depends on the host.
The hosted version also loaded the font "KMR Melange Grotesk" from the host. It is not included, so the site falls back to Helvetica Neue / Arial. To keep the original look, add a licensed copy of that font with an `@font-face` rule in `src/style.css`, or pick another font.

## GitHub Pages

If you publish at `https://<user>.github.io/<repo>/`, set `base: '/<repo>/'` in `vite.config.ts`.
