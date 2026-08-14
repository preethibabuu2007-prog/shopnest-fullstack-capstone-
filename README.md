# Frame & Grain — Web Development Capstone

A demo e-commerce product catalog (analog cameras, film, and darkroom supplies)
built to demonstrate a modular frontend architecture, client-side routing, and
an optimized static production build.

## Architecture

```
src/
  index.html            # single entry point
  css/styles.css         # design system (tokens, components, responsive rules)
  js/
    app.js               # composition root — wires routes to pages
    router.js             # hash-based client-side router (no server config needed)
    cart.js                # cart state module (localStorage-backed pub/sub)
    data.js                 # product catalog data + query helpers
    icons.js                 # inline SVG icon set (see "asset optimization" below)
    components/
      header.js               # nav, mobile menu, live cart badge
      footer.js                 # site footer
      productCard.js             # reusable "contact sheet" product card
    pages/
      home.js                     # catalog grid + category filters
      product.js                   # product detail + add-to-cart
      cart.js                       # cart view, qty controls, totals
      about.js                       # about page
build.mjs               # production build script (bundle, minify, report)
vercel.json / netlify.toml / render.yaml   # one-file deploy config per platform
```

Each UI piece (header, footer, product card, each page) is its own ES module
with a `render*()` function that returns HTML and a `mount*()` function that
attaches event listeners after the router injects that HTML — so components
can be reused, tested, or swapped independently.

## Routing

`router.js` implements a small hash-based router (`#/`, `#/product/:id`,
`#/cart`, `#/about`). Hash routing was chosen deliberately: it requires **zero
server rewrite rules**, so the exact same `dist/` folder deploys correctly on
Vercel, Netlify, Render, GitHub Pages, or a plain S3 bucket with no
platform-specific routing config. (If you'd rather have clean `/product/x`
URLs with the History API, swap `router.js` for a `pushState` version — the
route table and page modules don't need to change — but you'll then need the
rewrite rule already included in `vercel.json`/`netlify.toml`/`render.yaml`.)

## Asset optimization

- **No raster images.** Every product "photo" is an inline SVG icon
  (`icons.js`), so the catalog ships with zero image network requests instead
  of 12+ JPEG/PNG downloads.
- **Bundled + minified JS.** `build.mjs` uses esbuild to bundle all ES modules
  into a single tree-shaken, minified file.
- **Minified CSS and HTML** via `clean-css` and `html-minifier-terser`.
- **Cache headers** for hashed static assets are set to `max-age=31536000,
  immutable` in all three deploy configs.

Real numbers from the last build (see `npm run build` output):

| Asset | Source | Minified | Saved |
|---|---|---|---|
| HTML | 0.9 KB | 0.9 KB | 5% |
| CSS | 11.7 KB | 9.8 KB | 16% |
| JS (bundled) | 25.7 KB | 19.4 KB | 24% |
| **Total** | **38.3 KB** | **30.1 KB** | **21%** |

The whole production build is under 31 KB total — smaller than a single
unoptimized product photo on most stores.

## Run it locally

```bash
npm install
npm run dev       # serves src/ unminified at http://localhost:5173
npm run build      # bundles + minifies into dist/
npm run preview     # serves the production dist/ build at http://localhost:4173
```

## Deploy

The `dist/` folder is a fully static site — any static host works. Config
files are included for the three most common platforms; each just needs
`npm run build` pointed at `dist` as the publish directory (already set in the
config files below, so it's usually zero extra setup).

### Vercel
```bash
npm i -g vercel
vercel --prod
```
`vercel.json` already sets the build command and output directory, so the CLI
(or the Vercel dashboard's Git integration) will pick everything up
automatically.

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod
```
`netlify.toml` sets `command = "npm run build"` and `publish = "dist"`.

### Render
Push this repo to GitHub/GitLab, then in the Render dashboard choose
**New → Static Site** and point it at the repo — `render.yaml` (Render's
"infrastructure as code" file) already defines the build command, publish
path, and cache headers, so Render will configure the service from the repo
alone (Blueprint deploy), or you can copy the same two settings in by hand.

### Any other static host (GitHub Pages, S3 + CloudFront, Cloudflare Pages, etc.)
Just run `npm run build` and upload the contents of `dist/` — there's no
server-side logic anywhere in this app.

## Notes on scope

This is a demo storefront for a capstone project: the "Checkout" button shows
a toast rather than processing a real payment, and product data lives in a
static JS file rather than a backend/database. The architecture (router,
cart state module, component boundaries) is structured so a real backend or
payment provider could be dropped in behind `data.js` and the checkout handler
in `pages/cart.js` without touching the rest of the app.
