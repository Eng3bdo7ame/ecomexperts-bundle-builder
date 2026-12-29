# Bundle Builder

A responsive 4-step security system bundle builder with a live review summary.

## Running locally

```bash
npm install
npm run dev
```

Run `npm test` for unit tests and `npm run build` followed by `npm run preview` to inspect the production build.

## Structure

- `src/data/products.ts` — steps, product catalog, standalone & bundle prices, variant options/images, and shipping.
- `src/utils/pricing.ts` — integer-cents bundle totals, financing estimate, required Sense Hub sync, and `localStorage` save helper.
- `src/components/StepAccordion.tsx` — smooth collapsible 4-step accordion with `<h2>` headings, `grid-template-rows` transitions, and rotating caret.
- `src/components/ProductCard.tsx` — product card with badge, photo, color swatches, `Learn More` modal trigger, stepper-only quantity control, and standalone card price.
- `src/components/ProductDetailModal.tsx` — accessible dialog showing product details, color swatches, and add/remove action.
- `src/components/QuantityStepper.tsx` — synced stepper controls for both product cards and review rows.
- `src/components/ReviewPanel.tsx` & `ReviewItemRow.tsx` — grouped summary (`Cameras`, `Sensors`, `Accessories`, `Plan`), shipping row, guarantee seal, financing badge, live savings/totals, checkout confirmation, and `localStorage` save.
- `src/components/ui/` — shared primitives (`Button`, `PriceDisplay`, `GuaranteeSeal`, `StepIcon`).
- `src/assets/images/` & `src/assets/icons/` — optimized WebP product images, color swatches, guarantee badge, and UI SVG icons.
- `tests/pricing.test.ts` — Node test suite covering default design totals, bundle pricing updates, plan-only/empty bundles, and hub sync.

## Responsive breakpoints

- **Below `768px`:** single-column mobile view with the `"Let’s get started!"` heading, collapsed steps showing selected counts, edge-to-edge review panel below, and full-width buttons.
- **`768px–1535px` (`md:`–`xl:`):** two-column desktop view with the accordion builder on the left and the review summary on the right. Product cards render in **2 columns from `768px` up** (with the 5th camera centered), switching from compact vertical cards (`md:`–`lg:`) to horizontal cards (`xl:`).
- **`1536px+` (`2xl:`):** wide single-row view with all 5 cameras across the top, collapsed steps beneath, and a wide 2-column review panel at the bottom.

## Pricing decisions

- **Exact design bundle totals:** In the design, `Wyze Cam Pan v3` shows `$34.98` (compare `$39.98`) standalone on the card, while the review line for `×2` totals `$47.98` (compare `$57.98` — note this is `$0.02` higher than `$57.96` so the column sums match the headline compare-at exactly). To match the design without hardcoding totals, `Product` supports optional per-unit `bundlePrice` (`$23.99`) and `bundleCompareAt` (`$28.99`) applied consistently in the review row and bundle totals whenever quantities change.
- **Headline total & savings:** All calculations run in integer cents and include the selected items (`Cam Unlimited` `$9.99` / compare `$12.99` included in the bundle summary total). `Fast Shipping` displays `$5.99 → FREE` on its own row when hardware is selected, and its `$5.99` compare value is excluded from the headline compare-at so the default summary matches exactly:
  - **Total:** `$187.89` (`$27.98 + 2×$23.99 + $59.98 + $0 + $41.96 + $9.99`)
  - **Compare-at:** `$238.81` (`$35.98 + 2×$28.99 + $59.98 + $29.92 + $41.96 + $12.99`)
  - **Savings:** `$50.92` (`$238.81 − $187.89`)
- **Financing badge:** Computed proportionally from the design's ratio (`$19.19/mo` on `$187.89`, i.e. `Math.round(totalCents * 1919 / 18789)`), so it shows **`$19.19/mo`** at default state and scales smoothly as quantities change.
- **Required Sense Hub:** Automatically included free (`qty: 1`) when any sensor is selected, and removed (`qty: 0`) when no sensors are selected.
- **Initial state:** The page always opens with the design defaults (`localStorage` is written only when clicking `"Save my system for later"`, never auto-loaded on open).

## Variant asset note

`Wyze Cam Floodlight v2` and `Wyze Battery Cam Pro` swap full-resolution WebP photos for White/Black. `Wyze Cam v4` (`Grey`, `Black`) and `Wyze Cam Pan v3` (`Black`) swap to their downloaded color assets in both card and review thumbnails; those three source swatch assets are `48×48` px, so dropping in higher-resolution photos later only requires replacing the files in `src/assets/images/`.

Built with React 19, TypeScript, Vite, Tailwind CSS 4, and `lucide-react`.
