# Technical choices

Use strict TypeScript with the Expo SDK 58 default template dependencies and Expo Router. React Native renders the Android, iOS and web interface. Use React state for drafts, bundled JPEGs and TypeScript fixtures for menu and table data. AsyncStorage keeps bookings on one device. No server, external database, payments or login.

Use React Native StyleSheet, safe areas, expo-linear-gradient, lucide-react-native with react-native-svg, and locally packaged DM Sans and Fraunces via expo-font. Use deep teal on ivory, a 16 px base and primary actions at least 56 px high with 18 px text. Provide text labels for icons. Adapt the tab bar to wide screens.

## Model

Follow docs/uml/class-diagram.png. Represent records with types and operations with pure functions.

- Customer has a name and phone. Table has a number and seat count. Free tables have sufficient seats and no overlapping reservation.
- Booking has a unique number, date, time, party size, customer, table and requested, confirmed or cancelled status. Its optional PreOrder owns one or more OrderItems.
- Each OrderItem stores a positive quantity and a MenuItem snapshot with ID, name, category, UZS price, description and prep minutes. Multiply quantity by price for a subtotal.
- Total the lines and subtract the longest cooking time from arrival. Assume parallel preparation. The local kitchen queue receives confirmed pre-orders only.
- Use ISO dates and 24-hour times in Tashkent (UTC+05:00). Check capacity again before saving.

## Run

Use Node 24 LTS and npm ci, then npx expo start. Open in a compatible Expo Go client or press w for web. Run npm run check before merging.
