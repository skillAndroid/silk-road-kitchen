# Requirements

## Scope

Implement Phase 3 of `specs/roadmap.md`: mock tables, guest date/time/party
size selection, availability with alternatives, and a requested booking with
guest contact details.

## Context

- Follow `Table`, `Customer`, and `Booking` in `specs/tech-stack.md`.
- The user flow shows date, time, guest count, availability, alternative times,
  and then name and phone.
- There is no server. Phase 3 keeps bookings in app memory; Phase 5 adds
  AsyncStorage.

## Decisions

- Dates are entered as `YYYY-MM-DD`, defaulting to today. Time choices are
  hourly from 11:00 through 22:00. Guest count starts at 2 and is limited to
  1–12 using minus and plus buttons.
- Mock tables have 2, 4, 4, 6, and 8 seats. A table is unavailable when an
  existing in-memory booking has the same date and time. Choose the first
  free table with enough seats.
- When the selected slot is full, show the next available times on the same
  date in chronological order. If none are free, say no table is available for
  that guest count on the selected date.
- Require a non-empty name and phone number; no phone format validation is
  added to this demo.
- Create a `requested` booking after a guest selects an available table and
  submits their contact details. Pass its internal id to the Phase 4 screen.
- Keep pre-order cutoff and final confirmation behavior for Phase 4.
- Use React state/context and existing React Native components; no new library.
- All visible buttons are at least 56 pixels high with labels at least 18 pt.
