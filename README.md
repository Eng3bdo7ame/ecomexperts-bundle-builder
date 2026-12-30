# Bundle Builder

React take-home: a 4-step security system bundle builder with a live
review panel, rebuilt from the Figma design in the brief.

## Running it

```bash
npm install
npm run dev
```

Vite prints the local URL (usually http://localhost:5173).
`npm run build` + `npm run preview` for the production build.

## How it's put together

- `src/data/products.ts` — the catalog: steps, products, prices, variants,
  default quantities. Everything renders from this.
- `StepAccordion` — the 4 steps. One open at a time, cameras open first,
  "Next: …" moves you down the list.
- `ProductCard` — badge, artwork, description, color picker (only on
  products that have colors), quantity stepper, pricing. Quantity above
  zero gets the purple border.
- `ReviewPanel` — selected items grouped by Cameras / Sensors /
  Accessories / Plan, with their own steppers synced to the cards, shipping,
  guarantee seal, financing line, total, savings, Checkout (just shows a
  confirmation) and "Save my system for later" (localStorage).

State is plain `useState` in `App` — quantities and chosen variants keyed by
product id. No store needed at this size.

## Decisions and assumptions

- Steps 2–4 are only collapsed headers in the Figma file, so I built those
  cards from what the review panel shows for them (Cam Unlimited; Sense
  Motion Sensor + Sense Hub; MicroSD card). Their descriptions are mine.
- The design's review math doesn't match its own card prices — Cam Pan v3 is
  $34.98 on the card, but the review line shows ×2 as $47.98, and the
  $187.89 total follows the review lines. I compute everything from unit
  prices instead, so the panel stays correct when quantities change. That
  makes the default total $209.87 rather than the mock's $187.89.
- Sense Motion Sensor ($59.98 for 2) and the MicroSD card ($41.96 for 2)
  only appear as line totals in the design, so their unit prices are half
  of those: $29.99 and $20.98.
- The Sense Hub says "(Required)", so its stepper can't go below 1.
- No product photos came with the brief, so the artwork is small inline
  SVGs in the design's palette. Swapping in real images is a one-file change
  in `ProductArt.tsx`.

## With more time

- Real product photography and a proper Learn More modal.
- Persist the whole configuration (not just on "Save for later") and restore
  it on load.
- A few component tests around the totals and the stepper sync.

React 19, TypeScript, Vite, Tailwind CSS 4, lucide-react.
