# Validation

The Phase 2 work is ready to merge when:

1. `npx tsc --noEmit` completes without errors.
2. `npx expo export --platform web` bundles the app without route or module
   errors.
3. The Menu tab shows the three categories and each dish's photo placeholder,
   name, and UZS price.
4. Tapping each dish opens details for that same dish, including its category
   and preparation time.
5. Back to Menu returns to the Menu tab.
6. Tappable controls are at least 56 pixels high and their labels are at least
   18 pt.
7. No dependency outside `specs/tech-stack.md` is added.
