# thaibeta-supply
From ThaiBeta website to a real store selling outdoor equipment

## Run it

Static site, no build step. Open `index.html`, or serve the folder (`python3 -m http.server`) and visit http://localhost:8000. Fonts load correctly only when served over HTTP.

## Files

- `index.html`, `store.css`, `store.js`: the storefront (map-sheet design): pinned gear on the hero, gear index with filters, starter kits, rentals, cart, LINE / PromptPay checkout.
- `products.js`: catalogue, bundles, rentals, LINE ID and PromptPay number. **All sample data.** Replace before launch, then remove the "Preview store" banner in `index.html`.
- `assets/terrain.svg`: generated contour terrain (illustrative, not to scale). `fonts/`: self-hosted Barlow, Barlow Condensed and Anuphan (Thai).
- `docs/BUSINESS_MODEL.md`: business model, unit economics, break-even and the validation plan.
- `.agents/product-marketing.md`: positioning and customer context for marketing work.

Checkout does not take payment. It sends the order through LINE or shows PromptPay transfer instructions.
