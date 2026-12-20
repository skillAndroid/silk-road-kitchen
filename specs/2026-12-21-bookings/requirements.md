# Requirements

## Scope

Implement Phase 5 of `specs/roadmap.md`: persist local bookings with
AsyncStorage, show them on the Bookings tab, support whole-booking cancellation,
and show an empty state.

## Context

- `AsyncStorage` is explicitly selected in `specs/tech-stack.md`; no server or
  account is used.
- A booking stores its optional pre-order and confirmation number.
- Availability logic already ignores cancelled bookings, so cancellation
  makes that table available for the same date and time again.

## Decisions

- Store the whole booking list under one app-specific AsyncStorage key.
- Load saved bookings when the app starts; if storage is empty or unreadable,
  start with an empty list. Save whenever the in-memory list changes after load.
- Sort bookings by date and time ascending. Keep cancelled bookings visible
  with their cancelled status, but offer Cancel only for active bookings.
- Cancellation immediately changes the whole booking's status to `cancelled`.
- Show an empty state when no bookings have been made. Do not add a
  confirmation dialog or external notification.
- Use the already listed AsyncStorage package and existing UI components; no
  other library is added. Buttons are at least 56 pixels high and text at
  least 18 pt.
