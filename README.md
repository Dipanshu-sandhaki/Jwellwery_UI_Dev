# DION Fine Silver Jewellery

A static, single-page recreation of the supplied DION reference design. Built with Next.js App Router, TypeScript, Tailwind CSS and locally optimized images.

## Run locally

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

## Structure

- `src/app`: home route, metadata and responsive styles
- `src/components/home`: the sections shown in the reference
- `src/components/layout`: header and footer
- `src/components/ui`: shared brand and section-heading elements
- `src/lib/design-data.ts`: static navigation, categories, collections and products
- `public/images`: logo, hero artwork and optimized reference-derived images
- `design/reference.jpg`: original design reference
- `scripts`: asset preparation and responsive visual verification

## Design scope

The page includes the announcement bar, header, hero, benefits strip, eight categories, three curated collections, five best sellers, gifting banner, newsletter appearance and footer. Links navigate within this page. Shopping icons, pagination dots, product arrows and the newsletter appearance are visual elements of the supplied design. The only interactive overlay is the requested mobile/tablet navigation drawer. There are no shopping flows, account forms, checkout, additional authored pages, autoplay or backend integrations.

The page uses server components, with small client components for the navigation drawer and the initial page introduction. Desktop artwork covers the hero edge to edge; mobile and tablet receive an optimized crop through a responsive picture element. Tablet copy and artwork sit side by side; mobile artwork sits below the copy. Mobile layouts retain all reference content without horizontal page overflow, using a four-column category grid, stacked collections and a two-column product grid.

## Checks

```sh
npm run typecheck
npm run format:check
npm run verify:layout
npm run verify:navigation
npm run verify:motion
```

The visual verification command requires the development server on port 3000 and the installed Microsoft Edge browser. It checks nine viewport widths between 320px and 1920px, records image/runtime/overflow errors, and saves screenshots in `artifacts/design-review`.

To regenerate the image crops from the reference, run `npm run assets:prepare`. Product artwork is extracted from the supplied screenshot; original high-resolution photographs were not supplied.

The navigation verification checks eleven widths from 320px to 1920px, all seven menu links, keyboard and backdrop closing, focus restoration, scroll locking and cleanup after resizing. It also checks hero separation, aligned collection links and the left-aligned final mobile product.

A short DION introduction appears on each full page load or refresh. It exits when the critical hero image and fonts are ready, with a bounded timeout, immediate interaction dismissal and a CSS-only fallback if JavaScript is unavailable. Reduced-motion preferences skip the introduction and content animations. Hover effects are restricted to fine-pointer devices and do not change layout dimensions. Run `npm run verify:motion` to check refresh, slow loading, reduced motion, JavaScript-disabled rendering and hover alignment.
