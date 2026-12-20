# Plan

1. Add AsyncStorage hydration and saving to the shared booking provider, using
   one local storage key and a safe empty-list fallback.
2. Replace the Bookings tab placeholder with an empty state and a list sorted
   by date and time.
3. Show each booking's date, time, guest count, status, confirmation number
   when present, and dish-by-dish pre-order quantities when present.
4. Add a Cancel action for active bookings that changes status to `cancelled`;
   keep cancelled bookings visible and remove their table reservation from
   availability checks.
5. Check the persisted booking flow and cancellation rules in code, run
   `npx tsc --noEmit`, and export the web bundle.
