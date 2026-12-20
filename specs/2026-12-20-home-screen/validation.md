# Validation

The Phase 1 work is ready to merge when all of the following are true:

1. `npx tsc --noEmit` completes without errors.
2. The app starts with `npx expo start` and opens in Expo Go on one available
   phone platform (Android or iPhone).
3. Home is the initial screen and the tab bar shows Home, Menu, and Bookings.
4. Home displays “Silk Road Kitchen”, a photo placeholder box, “Open daily
   11:00–23:00”, and two buttons labelled “Book a table” and “View menu”.
   Each button is at least 56 pixels high and its label is at least 18 pt.
5. **View menu** opens the Menu tab; **Book a table** opens the placeholder
   screen with the Phase 3 message.
6. Menu shows “Menu comes in Phase 2” and Bookings shows “Bookings comes in
   Phase 5”.
7. Capture and retain a screenshot of the app for eClass.
8. Review the diff to confirm the Expo starter examples were removed as planned
   and no dependency outside `specs/tech-stack.md` was added.
