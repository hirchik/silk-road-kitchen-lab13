import type { MenuItem } from './menu';
export type Slot = { date: string; time: string; guests: number };
export type Table = { number: number; seats: number };
export type Occupancy = Slot & { table: Table; status: 'requested' | 'confirmed' | 'cancelled' };
const tables: Table[] = [2, 2, 4, 4, 6, 8].map((seats, i) => ({ number: i + 1, seats }));
const minutes = 60_000;
export const visit = 90 * minutes;
export const times = Array.from(
  { length: 22 },
  (_, i) => String(11 + Math.floor(i / 2)) + ':' + (i % 2 ? '30' : '00'),
);

export function localDate(now: number) {
  return new Date(now + 5 * 60 * minutes).toISOString().slice(0, 10);
}
export function days(now: number) {
  return Array.from({ length: 14 }, (_, i) => localDate(now + i * 86400000));
}
export function dateLabel(date: string) {
  const day = new Date(date + 'T12:00:00Z');
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][day.getUTCDay()];
  const month = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ][day.getUTCMonth()];
  return [weekday, day.getUTCDate(), month].join(' ');
}
export function arrival(slot: Slot) {
  return Date.parse(slot.date + 'T' + slot.time + ':00+05:00');
}
export function canOrder(slot: Slot, now: number) {
  return arrival(slot) - now >= 120 * minutes;
}
export function isFree(table: Table, slot: Slot, bookings: Occupancy[]) {
  // One fully subscribed start time in the demo makes alternatives easy to try.
  return (
    slot.time !== '20:30' &&
    !bookings.some(
      (b) =>
        b.status !== 'cancelled' &&
        b.table.number === table.number &&
        Math.abs(arrival(b) - arrival(slot)) < visit,
    )
  );
}
export function findFreeTable(slot: Slot, bookings: Occupancy[], now: number) {
  if (
    !days(now).includes(slot.date) ||
    !times.includes(slot.time) ||
    arrival(slot) <= now ||
    !Number.isInteger(slot.guests) ||
    slot.guests < 1
  )
    return;
  return tables.find((t) => t.seats >= slot.guests && isFree(t, slot, bookings));
}
export function alternatives(slot: Slot, bookings: Occupancy[], now: number) {
  const distance = (time: string) => Math.abs(arrival({ ...slot, time }) - arrival(slot));
  return times
    .filter((time) => findFreeTable({ ...slot, time }, bookings, now))
    .sort((a, b) => distance(a) - distance(b))
    .slice(0, 3);
}

export type Customer = { name: string; phone: string };
export type OrderItem = { item: MenuItem; quantity: number };
export type PreOrder = { items: OrderItem[]; amountUZS: number; startAt: number };
export type Booking = Occupancy & { number: string; customer: Customer; preOrder?: PreOrder };

export function subtotal(line: OrderItem) {
  return line.item.priceUZS * line.quantity;
}
export function total(items: OrderItem[]) {
  return items.reduce((sum, line) => sum + subtotal(line), 0);
}
export function kitchenStart(slot: Slot, items: OrderItem[]) {
  const longest = Math.max(...items.map((line) => line.item.prepMinutes));
  return arrival(slot) - longest * minutes;
}
export function kitchenQueue(bookings: Booking[]) {
  return bookings
    .flatMap((b) =>
      b.status === 'confirmed' && b.preOrder
        ? [
            {
              number: b.number,
              table: b.table.number,
              startAt: b.preOrder.startAt,
              dishes: b.preOrder.items.map(({ item, quantity }) => ({ name: item.name, quantity })),
            },
          ]
        : [],
    )
    .sort((a, b) => a.startAt - b.startAt);
}
export function contactError({ name, phone }: Customer) {
  if (name.trim().length < 2) return 'Enter your name.';
  if (!/^\+?[0-9 ()-]+$/.test(phone.trim()) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))
    return 'Enter a phone number with 7 to 15 digits.';
  return '';
}
export function request(
  slot: Slot,
  contact: Customer,
  items: OrderItem[],
  bookings: Booking[],
  now: number,
): Booking {
  const issue = contactError(contact);
  if (issue) throw new Error(issue);
  const table = findFreeTable(slot, bookings, now);
  if (!table) throw new Error('This time is unavailable. Choose another time.');
  if (items.length && !canOrder(slot, now))
    throw new Error('Choose a later time or remove the dishes.');
  if (items.some((i) => !Number.isInteger(i.quantity) || i.quantity < 1 || i.quantity > 99))
    throw new Error('Check the portions.');
  const preOrder = items.length
    ? { items, amountUZS: total(items), startAt: kitchenStart(slot, items) }
    : undefined;
  const customer = { name: contact.name.trim(), phone: contact.phone.trim() };
  const number = 'SRK-' + (now.toString(36).slice(-5) + bookings.length.toString(36)).toUpperCase();
  return { ...slot, customer, table, preOrder, number, status: 'requested' };
}
export function confirm(booking: Booking): Booking {
  if (booking.status !== 'requested') throw new Error('Booking already processed.');
  return { ...booking, status: 'confirmed' };
}
export function cancel(list: Booking[], number: string, now: number): Booking[] {
  const booking = list.find((b) => b.number === number);
  if (!booking || booking.status !== 'confirmed' || arrival(booking) <= now)
    throw new Error('This visit can no longer be cancelled.');
  return list.map((b) => (b.number === number ? { ...b, status: 'cancelled' } : b));
}
