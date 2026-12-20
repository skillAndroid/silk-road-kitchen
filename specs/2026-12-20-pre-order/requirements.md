# Requirements

## Scope

Implement Phase 4 of `specs/roadmap.md`: optional pre-orders, the two-hour
cutoff, kitchen start time, booking confirmation with a separate number, and a
confirmation screen.

## Context

- Pre-order data uses `PreOrder` and `OrderItem` from `specs/tech-stack.md`.
- Guests can confirm a table with or without dishes.
- A pre-order stays attached to the booking as a local mock “send to kitchen”.
- The Menu and dish details screens from Phase 2 are reused.

## Decisions

- A pre-order is allowed when the selected booking is at least 120 minutes in
  the future. If it is sooner, show a short explanation, hide order controls,
  and keep table confirmation available.
- The pre-order screen lists the demo menu and existing order quantities. A
  guest opens a dish details screen to add one of that dish; quantity controls
  on the order screen adjust or remove items.
- The kitchen start time is booking time minus the longest preparation time
  among ordered dishes. With no dishes, there is no kitchen start time.
- **Skip pre-order** confirms the table immediately without dishes. **Confirm
  booking** confirms the table with its current order, which may be empty.
- Generate the separate confirmation number locally as `SRK-1000` upward,
  skipping numbers already used by existing bookings. Keep the internal id.
- Confirmation changes status to `confirmed`; the attached dishes and
  quantities are the mock send-to-kitchen record.
- Use React state/context and existing libraries only. Buttons remain at least
  56 pixels high with labels at least 18 pt.
