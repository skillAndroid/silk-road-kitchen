# Requirements

## Scope

Implement Phase 1 of `specs/roadmap.md`: remove the Expo example app, provide
Home, Menu, and Bookings tabs, and build the Home screen from the available
wireframe and stakeholder decisions.

## Context

- The app uses TypeScript, React Native with Expo, and Expo Router.
- The app should be simple for older guests, with large buttons and clear text.
- The Home wireframe shows the restaurant identity and entry points to booking
  and menu flows. The other booking and menu behavior is planned for later
  roadmap phases.
- Use React Native `StyleSheet` and no new library.

## Decisions

- The tab labels are **Home**, **Menu**, and **Bookings**; Home opens first.
- Display the name **Silk Road Kitchen** and the hours **Open daily
  11:00–23:00**.
- Use a placeholder box for the restaurant photo; no photo asset is required.
- **View menu** navigates to the Menu tab. Menu content is deferred to Phase 2.
- **Book a table** navigates to a simple placeholder screen displaying
  **Booking comes in Phase 3**.
- Until later phases are implemented, the Menu and Bookings tabs show
  “Menu comes in Phase 2” and “Bookings come in Phase 5”.
- Answer to the reset script prompt: preserve the starter files under `/example`
  instead of deleting them.
- Follow the constitution's visual minimums: buttons at least 56 pixels high
  and text at least 18 pt, with deep red and gold brand colors.
- This phase does not implement menu browsing, booking, pre-order, or booking
  persistence.
