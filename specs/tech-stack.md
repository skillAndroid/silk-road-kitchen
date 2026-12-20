# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock data in TypeScript files (menu items and tables), no server yet | Fast to build, and easy to replace with a server later |
| Saving bookings | AsyncStorage on the phone | Bookings stay after the app closes, with no server needed |
| Styling | React Native `StyleSheet` | Simple and no extra library. Warm brand colours (deep red and gold), buttons at least 56 pixels high, text at least 18 pt for Aziza's parents |

## Data model
The data model follows the class diagram in `docs/uml/`. Main types and fields:

- `Customer`: name (string), phone (string)
- `Table`: number (number), seats (number)
- `Booking`: internal id, confirmationNumber (string, for example `SRK-1042`, assigned when confirmed), date, time, guests (number), status (`requested` | `confirmed` | `cancelled`), customer, table, optional preOrder
- `PreOrder`: list of order items
- `OrderItem`: menuItem, quantity (number)
- `MenuItem`: name, category, price in UZS (number), preparationMinutes (number)

Functions that follow the diagram:
- `isTableFree(table, date, time)`
- `preOrderTotal(preOrder)` and `kitchenStartTime(booking)`
- `confirmBooking(booking)` and `cancelBooking(booking)`

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.

## What we are not using
- No backend server or database in the first version
- No online payment library
- No state library (like Redux): React state and context are enough
- No extra UI library: we build our own simple buttons and cards
