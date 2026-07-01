# Tax Loss Harvesting — KoinX Frontend Assignment

A responsive React app that shows a crypto investor's capital gains before and
after "harvesting" (selling) underperforming holdings, updating both figures
and the tax-saving message in real time as holdings are selected.

## Stack

- React 19 + Vite
- Tailwind CSS 3 (custom design tokens — see `tailwind.config.js`)
- No external state library — the harvesting logic lives in one custom hook
  (`useContext`/Redux weren't needed at this scale; see *Assumptions*)

## Getting started

```bash
npm install
npm run dev       # starts a local dev server, printed in the terminal
npm run build     # production build → dist/
npm run preview   # serve the production build locally
```

No environment variables or backend are required — both APIs are mocked.

## Project structure

```
src/
  api/mockApi.js           # mock Holdings + Capital Gains endpoints
                            # (real Promise + setTimeout, so loading/error
                            # states are genuine, not simulated in the UI)
  utils/calculations.js    # pure functions: net gains, realised gains,
                            # applyHarvesting() — the core business logic
  hooks/useHarvesting.js   # owns all state: fetching, selection, derived
                            # pre/after figures and savings
  components/
    CapitalGainsCard.jsx   # the dark "before" and blue "after" cards
    HoldingsTable.jsx      # sortable, selectable holdings table
    LedgerRow.jsx          # small label/value row used inside the cards
    StatusStates.jsx       # loading skeleton + error/retry state
  App.jsx
```

Business logic is kept out of components on purpose: `calculations.js` is
plain, dependency-free JS, so the harvesting math (matching the worked
example in the brief) can be reasoned about — or unit tested — without
touching React at all.

## Features implemented

- Pre-harvesting card driven entirely by the Capital Gains API response.
- After-harvesting card that mirrors it initially, then recalculates
  short/long-term profits, losses, net gains, and realised gains as holdings
  are checked/unchecked, per the rule in the brief (a positive per-asset gain
  adds to that bucket's profits, a negative one adds its magnitude to that
  bucket's losses).
- "You're going to save ₹X" banner, shown only when the post-harvesting
  realised gain is lower than the pre-harvesting one.
- Holdings table with per-row and select-all checkboxes, an "Amount to sell"
  column populated only for selected rows, and rows sorted with the biggest
  loss-makers first (the ones actually worth harvesting).
- Loading skeleton and an error state with retry (toggle
  `SIMULATE_ERROR` in `src/api/mockApi.js` to see it).
- Responsive down to mobile (cards stack, table scrolls horizontally).
- Bonus: "View all N holdings" expand/collapse toggle on the table.

## Assumptions

- The brief's worked example applies each selected asset's short-term and
  long-term gain to its own bucket independently (not the asset's total
  gain) — implemented exactly as shown in the example.
- "Amount to sell" for a selected holding is its full position
  (`holdings × currentPrice`); the brief didn't specify partial harvesting,
  so full liquidation of a selected asset is assumed.
- Mock holdings data (8 assets, a mix of ST/LT gains and losses) was authored
  by me to exercise every code path, since no literal API payload was
  attached to the brief text I received — column shape follows the format
  the brief specifies.
- Holdings are sorted by ascending total gain (biggest combined loss first)
  as the "logical order" the brief allows me to choose.

## Deployment

Deploy the `dist/` output (after `npm run build`) to Vercel or Netlify — no
special configuration is needed since this is a static SPA with no backend.
