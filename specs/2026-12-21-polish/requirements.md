# Requirements

## Scope

Implement Phase 6 of `specs/roadmap.md`: check and polish the screens built in
Phases 1–5, keep the app simple for older guests, and prepare a final screenshot
for eClass.

## Context

- `specs/mission.md` calls for a simple app for older guests.
- `specs/tech-stack.md` sets deep red and gold brand colors, buttons at least
  56 pixels high, and text at least 18 pt.
- The app uses Expo Router native tabs and no additional UI library.

## Decisions

- Use the same minimum button and text sizes on every app screen, including
  tab labels and quantity controls.
- Keep content scrollable on smaller screens where booking/order details may
  exceed the available height.
- Use deep red, gold, cream, and dark readable text consistently.
- Run the TypeScript and Expo bundle checks locally. Android/iPhone Expo Go
  checks and the eClass screenshot are physical-device tasks; document exact
  steps if no phone is connected to the development environment.
- Add no library.
