# Validation

The Phase 5 work is ready to merge when:

1. `npx tsc --noEmit` completes without errors.
2. `npx expo export --platform web` bundles without route or module errors.
3. Creating and confirming a booking shows it in the Bookings tab with its
   date, time, guests, status, and optional dish quantities.
4. Closing and reopening the app restores the saved booking list.
5. An active booking's Cancel action changes its status to `cancelled` and
   leaves it visible in the list.
6. A cancelled booking no longer blocks the same table/date/time in the
   availability function.
7. The empty state appears when storage contains no bookings.
8. Buttons are at least 56 pixels high, text is at least 18 pt, and no
   dependency outside `specs/tech-stack.md` is added.
