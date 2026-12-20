# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Tab bar with Home, Menu and Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with photo, name and price in UZS
- [x] Dish details screen

## Phase 3 — Book a table
- [x] Mock data for tables, following the `Table` class (number and seats)
- [x] "Book a table" screen: date, time, and number of guests (− and + buttons)
- [x] Function `isTableFree(table, date, time)` and a function that finds a free table for the guests
- [x] Show "time available" if a table is free; if not, suggest other times (as in the user flow decision)
- [x] Ask for the guest's name and phone, and create a `Booking` with status `requested`

## Phase 4 — Pre-order
- [x] "Add to order" button on the Dish details screen
- [x] Pre-order screen: dishes, quantities (− and +), subtotal and total in UZS
- [x] Rule: a pre-order is allowed only if the booking is at least 2 hours away
- [x] Function for the time when the kitchen must start cooking
- [x] If the booking is less than 2 hours away, show a short message that
      pre-ordering is unavailable; allow the guest to continue with the table booking
- [x] "Skip pre-order" button so a guest can confirm a table without dishes
- [x] Confirm button: booking becomes `confirmed`; an optional pre-order is
      attached to it, and a confirmation number is generated separately from
      the internal booking id
- [x] When there is a pre-order, mock "send to kitchen" saves each dish and quantity
- [x] "Booking confirmed" screen with a confirmation number

## Phase 5 — Bookings
- [ ] Save bookings on the phone with AsyncStorage
- [ ] Bookings screen: list with date, time, guests, status and optional pre-order
- [ ] "Cancel" button: status becomes `cancelled`, and the table is free again
- [ ] Empty state: a clear message when there are no bookings

## Phase 6 — Polish
- [ ] Check big buttons (at least 56 pixels high) and text size on every screen
- [ ] Check the app on Android and on iPhone (Expo Go)
- [ ] Take the final screenshot for eClass

Ideas for after version 1 (not part of version 1): online payment, reviews,
loyalty points.
