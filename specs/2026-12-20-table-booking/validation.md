# Validation

The Phase 3 work is ready to merge when:

1. `npx tsc --noEmit` completes without errors.
2. `npx expo export --platform web` bundles without route or module errors.
3. The Home **Book a table** button opens the booking form.
4. Date and time can be selected, and minus/plus controls keep guests between
   1 and 12.
5. A free slot reports an available table with enough seats.
6. A full slot lists available alternative times on the same date; selecting
   one updates the selected time. If no time is free, the screen says that no
   table is available for this guest count on this date.
7. Name and phone are required before a requested booking is created.
8. The created booking contains date, time, guest count, customer, table, and
   `requested` status, and its internal id reaches the Phase 4 placeholder.
9. Buttons are at least 56 pixels high and labels at least 18 pt.
10. No dependency outside `specs/tech-stack.md` is added.
