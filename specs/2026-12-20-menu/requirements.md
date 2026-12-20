# Requirements

## Scope

Implement Phase 2 of `specs/roadmap.md`: local mock menu data, a menu grouped
by category, and a dish details screen.

## Context

- Follow `MenuItem` in `specs/tech-stack.md`: name, category, price in UZS,
  and preparation time in minutes.
- The design photos show plov at 65,000 UZS, samsa at 20,000 UZS, and
  achichuk at 40,000 UZS. They show a dish photo, name, price, and cooking
  time on the details view.
- No dish photo assets are present in `docs/` or `assets/`, so use labeled
  photo placeholder boxes for this demo.

## Decisions

- Use three demo dishes from the design: Plov (Main dishes, 65,000 UZS,
  60 minutes), Samsa (Snacks, 20,000 UZS, 25 minutes), and Achichuk (Salads,
  40,000 UZS, 15 minutes). Values are mock data for the demo.
- Tapping a dish opens its details screen. A Back to Menu button returns to
  the Menu tab.
- Do not add pre-order controls yet; those are part of Phase 4.
- Use existing React Native components and `StyleSheet`; add no libraries.
- Follow the project-wide minimums: buttons at least 56 pixels high and text
  at least 18 pt.
