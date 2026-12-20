# Plan

1. Add `Table`, `Customer`, and `Booking` types and a small mock table list.
2. Add booking availability helpers that choose the first table with enough
   seats and no booking at the same date and time; expose alternate available
   times for a full slot.
3. Add in-memory booking context so draft bookings can pass into Phase 4.
4. Replace the Home booking placeholder with a date, time, and guest-count
   form, availability feedback, alternate times, and name/phone fields.
5. Save a new booking with status `requested` and navigate to the Phase 4
   placeholder.
6. Check each flow in code, run `npx tsc --noEmit`, and export the web bundle.
