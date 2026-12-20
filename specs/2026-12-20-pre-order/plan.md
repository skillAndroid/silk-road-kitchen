# Plan

1. Add booking rules for the two-hour pre-order cutoff, order totals, kitchen
   start time, confirmation number generation, and booking confirmation.
2. Replace the Phase 4 placeholder with an order screen that shows menu dishes,
   quantities, total price, and the two-hour cutoff message where needed.
3. Make dish details add a dish to the active booking's pre-order, then return
   to the order screen.
4. Add Skip pre-order and Confirm booking actions. Confirm with or without a
   pre-order, generate a confirmation number, and show a confirmation screen.
5. Keep a pre-order attached to its booking as the mock send-to-kitchen action.
6. Check all paths, run `npx tsc --noEmit`, and export the web bundle.
