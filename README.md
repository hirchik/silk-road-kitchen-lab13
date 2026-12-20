# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Run the app

Use Node.js 24 LTS. From this directory run the following commands.

```sh
npm ci
npm start
```

Press **w** to launch the web app, or scan the QR code with a version of Expo Go that supports SDK 58. For the production web preview run `npm run build:web` followed by `node preview.cjs`. The preview listens only on [this computer](http://127.0.0.1:4173). The separate prebuilt Windows folder already includes the web export, so you can run **Start-Web.cmd** there directly.

## Reproduce the Friday booking

1. Select **Book a table**, set the guest count to four and select a future Friday at **19:00** in Tashkent. For the full-table branch try **20:30**, then choose one of the suggested times.
2. Press **Continue** and **Add dishes**. Add one Tashkent plov. Select **Salads**, add Achichuk salad and increase its quantity to two.
3. Press **Review pre-order**. Check that the total is **115,000 UZS**. Enter a sample name and phone number. Press **Confirm booking**.
4. Open **My bookings**. The same number and items remain after a reload. Choose **Cancel booking** to keep the visit or confirm its cancellation. Cancelled visits move to **History**.

For a table without food, skip the menu and enter the contact details. The menu also works before you select a table.

## Demo limits

The local fixtures include six tables for groups of one to eight. Each visit lasts 90 minutes. The app offers 14 days, half-hour starts and a two-hour pre-order cutoff. For the example dinner, the order is due by 17:00 and the kitchen starts at 18:00.

Bookings, contact details and the simulated kitchen queue stay in AsyncStorage on the current device or browser profile. Use fictional contact details. No payment, live restaurant reservation or notification takes place. Cancelled visits keep their receipt but leave the kitchen queue.

## Project guide

- [Design boards in Word](docs/Silk-Road-Kitchen.docx) and [editable diagrams.net file](docs/Silk-Road-Kitchen.drawio)
- [Wireframes and user flow](docs/wireframes/) and [UML diagrams](docs/uml/)
- [Mission](specs/mission.md), [technology choices](specs/tech-stack.md) and [roadmap](specs/roadmap.md)
- [Image descriptions and generation prompts](docs/image-credits.md)

## Verification

Run `npm run check` for TypeScript, `npm test` for the domain tests and `npx expo export -p all` for the three production bundles. The mobile bundles require a compatible runtime. The screenshots below are from the production web build at phone width.

<img src="docs/screenshots/home.png" width="280" alt="Home screen with hours and dishes"> <img src="docs/screenshots/confirmed.png" width="280" alt="Confirmed Friday dinner for four with plov and two salads">

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."
