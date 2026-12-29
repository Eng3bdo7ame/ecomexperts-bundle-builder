# Bundle Builder

A responsive 4-step security system bundle builder with a live review summary.

## Running locally

```bash
npm install
npm run dev
```

Run `npm test` for unit tests and `npm run build` followed by `npm run preview` to inspect the production build.

## Structure

- `src/data/products.ts` — steps, product catalog, prices, variant options, shipping, and currency formatting.
- `src/utils/pricing.ts` — integer-cents totals, hardware vs. monthly plan separation, required Sense Hub sync, and safe `localStorage` persistence.
- `src/components/StepAccordion.tsx` — smooth collapsible 4-step accordion with `<h2>` headings, `grid-template-rows` transitions, and rotating caret.
- `src/components/ProductCard.tsx` — clickable card toggle (`0 ↔ 1`, keeping required hardware synced to sensors), badge, product photo, color swatches, `Learn More` modal trigger, quantity stepper, and pricing.
- `src/components/ProductDetailModal.tsx` — accessible dialog showing product details, color swatches, and add/remove action.
- `src/components/QuantityStepper.tsx` — synced stepper controls for both product cards and review rows.
- `src/components/ReviewPanel.tsx` & `ReviewItemRow.tsx` — grouped summary (`Cameras`, `Sensors`, `Accessories`, `Plan`), shipping row, guarantee seal, financing estimate, separate recurring plan line, live savings/totals, checkout confirmation, and `localStorage` save/restore.
- `src/components/UtilityControls.tsx` — footer controls for Light/Dark theme and LTR/RTL direction.
- `src/components/ui/` — shared primitives (`Button`, `PriceDisplay`, `GuaranteeSeal`, `StepIcon`).
- `src/assets/images/` & `src/assets/icons/` — optimized WebP product images, color swatches, guarantee badge, and UI SVG icons.
- `tests/pricing.test.ts` — Node test suite covering pricing math, shipping rules, hub sync, and saved-state validation.

## Responsive breakpoints

- **Below `768px`:** single-column mobile view with the `"Let’s get started!"` heading, collapsed steps showing selected counts, edge-to-edge review panel below, and full-width buttons.
- **`768px–1535px` (`md:`–`xl:`):** two-column desktop view with the accordion builder on the left and the review summary on the right. Cards arrange into 2 columns (with the 5th camera centered) at `xl:`.
- **`1536px+` (`2xl:`):** wide single-row view with all 5 cameras across the top, collapsed steps beneath, and a wide 2-column review panel at the bottom.

## Pricing notes

- Totals are computed in integer cents from unit prices multiplied by quantity, separating one-time hardware (+ free Fast Shipping vs. `$5.99` when hardware is selected) from recurring monthly plans.
- `Wyze Sense Hub (Required)` is automatically included free (`qty: 1`) whenever a sensor is selected, and removed (`qty: 0`) when no sensors are selected.
- At default quantities, hardware total is **`$199.88`** (saving **`$53.91`** off **`$253.79`**, financing **`$16.66/mo`**) plus **`$9.99/mo`** for Cam Unlimited (saving **`$3.00/mo`**).

Built with React 19, TypeScript, Vite, Tailwind CSS 4, and `lucide-react`.
