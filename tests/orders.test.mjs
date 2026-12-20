import test from 'node:test';
import assert from 'node:assert/strict';
import { cancel, request, confirm, arrival, kitchenQueue } from '../src/reservations.ts';
import { dishes } from '../src/menu.ts';

const slot = { date: '2026-12-25', time: '19:00', guests: 4 };
const contact = { name: 'Demo Guest', phone: '+998 90 000 00 00' };
const items = [
  { item: dishes[0], quantity: 1 },
  { item: dishes[1], quantity: 2 },
];
const now = arrival(slot) - 7200000;
test('One plov, two salads and kitchen acknowledgement', () => {
  const pending = request(slot, contact, items, [], now);
  assert.equal(pending.status, 'requested');
  assert.deepEqual(kitchenQueue([pending]), []);
  const booking = confirm(pending);
  assert.equal(booking.preOrder.amountUZS, 115000);
  assert.equal(booking.preOrder.startAt, Date.parse('2026-12-25T18:00:00+05:00'));
  const tickets = kitchenQueue([booking]);
  assert.deepEqual(
    tickets[0].dishes.map((i) => i.quantity),
    [1, 2],
  );
  assert.throws(() => confirm(booking));
});
test('Late food rejected, table-only still accepted', () => {
  assert.throws(() => request(slot, contact, items, [], now + 1));
  assert.equal(request(slot, contact, [], [], now + 1).preOrder, undefined);
});
test('Invalid contacts and quantities do not create a booking', () => {
  for (const phone of ['', '123', '+abcdef1234567'])
    assert.throws(() => request(slot, { ...contact, phone }, items, [], now));
  assert.throws(() => request(slot, { ...contact, name: ' ' }, items, [], now));
  assert.throws(() => request(slot, contact, [{ ...items[0], quantity: 0 }], [], now));
});
test('Cancellation releases capacity, keeps history and withdraws the kitchen ticket', () => {
  const party = { ...slot, guests: 8 };
  const b = confirm(request(party, contact, items, [], now));
  assert.throws(() => request(party, contact, items, [b], now));
  const cancelled = cancel([b], b.number, now);
  assert.equal(cancelled[0].status, 'cancelled');
  assert.equal(kitchenQueue(cancelled).length, 0);
  assert.equal(request(party, contact, items, cancelled, now).table.number, b.table.number);
  assert.throws(() => cancel([b], b.number, arrival(party)));
  assert.throws(() => cancel(cancelled, b.number, now));
});
