# AI Log

## How I Used AI

I used Claude Code as a pair-programming assistant throughout this assignment.  
I relied on it to:
- Understand the repository structure and requirements
- Break down the problem into actionable steps
- Guide implementation for bug fixes and new features
- Debug build/runtime issues
- Validate assumptions and edge cases

I did not blindly accept outputs — I verified logic, ran builds, and tested behavior manually at each step.

---

## 1. Repository Understanding

**Prompt:**
Read the entire repository (README, source files, tests). Explain:
- what the assignment is asking
- what is already implemented
- what is missing

**Outcome:**
Claude identified:
- Price filter bug due to incorrect max handling
- Missing discount logic
- Need for shared pricing logic across search and review pages

This helped me form a clear plan before coding.

---

## 2. Planning & Task Breakdown

**Prompt:**
Create a step-by-step implementation plan with small testable steps.

**Outcome:**
Claude structured the work into:
1. Price filter fix
2. Discount logic
3. API integration
4. UI updates
5. Edge case handling
6. Final polish

I followed this plan sequentially.

---

## 3. Bug Fix — Price Filter

**Prompt:**
Explain the price filter bug and guide implementation of a fix.

**Outcome:**
Identified root cause:
- `priceMax === 100` was treated as "unlimited" using `MAX_SAFE_INTEGER`
- UI slider capped at 100, while vehicles exceeded that price

**Fix applied:**
- Increased slider max
- Removed special-case logic
- Ensured max filter is respected literally

**Verification:**
- Tested max = $100 → expensive cars hidden
- Tested max = $125 → correct filtering behavior

---

## 4. Discount Logic Implementation

**Prompt:**
Design a shared pricing helper to support discount logic.

**Outcome:**
Implemented:
- Centralized pricing function (`calculateQuote`)
- Inputs: start, end, hourlyRate
- Outputs: total, discounted total, discount type

Logic included:
- Holiday discount (17% off total)
- Long rental discount ($10/hr for > 72 hours)
- Conflict resolution → choose best discount

**Key design decision:**
Centralized logic to avoid duplication across search and review pages.

---

## 5. Debugging & Build Fix

**Issue:**
`useSearchParams()` caused a Next.js build error.

**Prompt:**
Fix this error with minimal changes.

**Outcome:**
- Wrapped component in `<Suspense>`
- Moved logic into child component

**Verification:**
- `npm run build` passed successfully

---

## 6. API Integration

**Prompt:**
Wire pricing helper into API layer without duplicating logic in UI.

**Outcome:**
- Integrated helper into `getQuote` and `searchVehicles`
- Ensured both search results and review page use same data source

---

## 7. UI Updates

**Prompt:**
Display discounts using API data without recomputing in components.

**Outcome:**
- Displayed discounted price and original price (strikethrough)
- Added discount labels ("Holiday discount", "Long rental")
- Ensured consistency between search card and review page

---

## 8. Edge Case Handling

**Prompt:**
List edge cases and ensure correct handling.

**Handled cases:**
- Exactly 72 hours → no long rental discount
- Holiday detection ignores year (month/day only)
- Excludes start/end dates from holiday qualification
- Multi-day and cross-year scenarios
- Prevent negative pricing
- Consistent rounding

---

## 9. Manual Testing

I verified functionality manually by running the app:

- Price filter correctly hides expensive vehicles
- Long rental discount applies for > 3 days
- Holiday discount applies only when conditions are met
- Discount values match between search results and review page

---

## 10. Observations

AI was most helpful for:
- Breaking down the problem into steps
- Identifying root causes quickly
- Suggesting clean structure for pricing logic

I still needed to:
- Validate correctness manually
- Handle edge cases thoughtfully
- Ensure consistency across components

---

## Summary

AI significantly accelerated development, but required careful prompting, validation, and iteration. I treated it as a collaborator rather than an oracle.