# Validation

The Phase 4 work is ready to merge when:

1. `npx tsc --noEmit` completes without errors.
2. `npx expo export --platform web` bundles without route or module errors.
3. A booking at least two hours away can add dishes from dish details; its
   pre-order screen shows the right dish quantities and total in UZS.
4. Quantity controls increment and decrement, and removing the last item
   leaves no pre-order.
5. Kitchen start time is booking time minus the longest ordered preparation
   time.
6. A booking less than two hours away shows the cutoff message, offers no dish
   controls, and can still be confirmed.
7. Skip pre-order confirms with no dishes. Confirm booking confirms with the
   current order, including an empty order.
8. Confirmed bookings have status `confirmed`, keep their internal id, receive
   a distinct `SRK-####` confirmation number, and retain each dish and quantity.
9. The confirmation screen shows the confirmation number and booking details.
10. Buttons are at least 56 pixels high and labels at least 18 pt; no
    unapproved dependency is added.
