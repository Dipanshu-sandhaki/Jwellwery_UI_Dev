# DION Fine Silver Jewellery

A responsive jewellery storefront built with Next.js App Router, TypeScript, Tailwind CSS and Lucide icons, based on the supplied DION design.

## Development

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Production

```sh
npm run build
npm start
```

## Project structure

- `src/app`: routes, metadata and responsive design styles
- `src/components`: interactive storefront
- `src/lib/catalog.ts`: typed products, collections and informational content
- `public/images`: supplied branding, hero and reference-derived jewellery artwork
- `design`: original storefront reference
- `tests`: browser checks for shopping flows and mobile navigation

## Included

Responsive navigation, collection slides, category filtering, sorting, product search, product details, ring sizing, persistent wishlist, persistent shopping bag, quantity controls, newsletter form, account preview and validated checkout preview. Dialogs support Escape, keyboard focus containment and focus restoration. Reduced motion preferences are respected.

## Integration boundaries

This is a functional frontend. Checkout, account and newsletter forms are clearly labelled previews; no payment, order, email or account is sent to a backend. Product descriptions and prices are sample catalog data. Social controls explain that official brand profiles are not connected yet. Before launch, connect commerce, authentication, email, live policies and brand social profiles.

Jewellery thumbnails are extracted from the supplied design because original product photographs were not supplied. Replace them with high-resolution catalog assets for production photography quality.

## Verification

```sh
npm run typecheck
npx playwright test
```

Browser checks use the installed Microsoft Edge browser.

## Audit tools

With the development server running, `npm run audit:ui` checks eleven viewport widths from 320px to 1920px and saves screenshots and results in `artifacts/audit`. `npm run audit:accessibility` runs axe against the home page and shopping dialogs. Run `npm run format:check` to verify source formatting.

The browser suite covers hero fade continuity, catalog sorting, whole-word prefix search, carousel boundaries, keyboard focus, mobile account access, size-guide context, malformed saved data, unavailable browser storage, checkout validation and the branded 404 page. Automated accessibility checks complement the manual screenshot and keyboard review; they do not establish complete accessibility conformance.
