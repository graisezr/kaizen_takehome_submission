# Decisions

## Part 1 — Bug Fix (Price Filter)

The bug was caused by treating `priceMax === 100` as “no upper bound” by mapping it to `Number.MAX_SAFE_INTEGER`, while the UI slider was capped at $100. This made it impossible for users to filter vehicles ≤ $100, since higher-priced cars were still included.

I fixed this by removing the special-case logic and ensuring the max value is respected literally, and by increasing the slider range to reflect actual vehicle prices.

Tradeoff: I chose to interpret the max value strictly rather than introduce a separate “unlimited” state. With more time, I would make this configurable or add a clearer UX option.

---

## Part 2 — Discounts

I implemented a shared pricing helper (`calculateQuote`) to centralize all pricing and discount logic, ensuring consistency between search results and the review page.

Two discounts were supported:
- Holiday discount: 17% off total price when a holiday falls strictly between start and end dates (month/day based, year-agnostic)
- Long rental discount: $10/hr reduction when duration exceeds 72 hours

If both apply, I compute both totals and select the lower one.

Key decisions:
- Holiday detection ignores year and compares only month/day
- Start/end dates are excluded from holiday qualification
- Duration threshold is strictly `> 72 hours`
- Price filtering is based on pre-discount rates for predictability

---

## Part 3 — Refactor

I refactored pricing logic into a single helper to eliminate duplication and ensure a single source of truth across API and UI layers.

This improved:
- Readability (clear function boundaries and naming)
- Maintainability (future pricing rules can be added in one place)
- Consistency (no divergence between search and review calculations)

---

## What I Would Do With More Time

- Add unit tests for edge cases (holiday detection, duration thresholds)
- Improve timezone handling explicitly
- Introduce a more flexible pricing/discount configuration system
- Improve price filter UX (clearer max behavior and labeling)

---

## Bonus — UX Observation

The price filter UI was misleading due to the capped range and unclear labeling, which made it difficult for users to understand how to filter higher-priced vehicles.