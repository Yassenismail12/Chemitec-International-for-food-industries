# Chemitec International — Next.js site

A rebuild of the original static Chemitec website (`../*.html`, `style.css`, `script.js`) in
**Next.js (App Router) + React + TypeScript**, exported as a fully static site.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the deployable static site to ./out
npm start        # serves ./out locally
```

`./out` can be uploaded to any static host (Vercel, Netlify, cPanel, S3, GitHub Pages…).

## Structure

| Path | What it is |
| --- | --- |
| `app/` | Routes: `/`, `/about`, `/products`, `/laboratory`, `/contact`, plus `sitemap.xml`, `robots.txt`, 404 |
| `app/globals.css` | The original stylesheet (fonts and dead Arabic/RTL rules removed) |
| `app/fonts/` | Lufga, converted to WOFF2 and subset to Latin (≈16 KB per weight) |
| `components/` | Header + mobile drawer, Footer, CTA banner, certifications marquee, product catalog, lab catalog, inquiry modal, contact form, timeline, smooth scroll / GSAP animations |
| `data/products.json` | The 62 CILA® / MONTANA® products (edit here instead of HTML) |
| `data/lab-devices.json` | The 8 CHOPIN / PERTEN / lab-service cards |
| `lib/site.ts` | Phone, emails, addresses, nav links and certifications in one place |
| `public/images`, `public/videos` | Optimized WebP images and re-encoded H.264 videos |

## Editing content

- **Add or change a product:** edit `data/products.json` (category `b2b`/`b2c`, subcategory id, image, text).
  Counts on the filter tabs update automatically.
- **Contact details:** `lib/site.ts`.
- **New image:** export it as WebP around 1600–1920 px wide for full-width photos, 720 px for cards.
