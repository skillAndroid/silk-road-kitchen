# Validation

The Phase 6 work is ready to merge when:

1. `npx tsc --noEmit` completes without errors.
2. `npx expo export --platform web` bundles without route or module errors.
3. Every app button and selectable control has a height of at least 56 pixels
   and label text of at least 18 pt.
4. Every app content label is at least 18 pt, and the Home, Menu, Bookings,
   booking, pre-order, dish details, and confirmation screens can scroll when
   their content needs more room.
5. Tab labels read Home, Menu, and Bookings.
6. The roadmap records the app-size review and Android/iPhone Expo Go checks
   separately. A JS bundle export does not count as an Expo Go device check.
7. Capture the final screenshot in Expo Go for eClass; do not use a generated
   or web screenshot as a substitute.

## Physical-device steps

1. Run `npx expo start` and open the QR code in Expo Go on Android.
2. Repeat on iPhone. On each device, check the tab labels and sizes, open a
   dish, make a booking, try an eligible pre-order and an under-two-hour
   booking, confirm one, restart the app, and cancel it from Bookings.
3. Capture the final screen from Expo Go for eClass.

These physical-device steps remain pending until run on phones.
