import test from 'node:test';
import assert from 'node:assert/strict';
import { arrival, canOrder, days, findFreeTable, alternatives } from '../src/reservations.ts';

const slot = { date: '2026-12-25', time: '19:00', guests: 4 };
const now = arrival(slot) - 86400000;
test('Tashkent date rollover and last valid booking', () => {
  assert.equal(days(Date.parse('2026-12-24T19:01Z'))[0], slot.date);
  assert.equal(findFreeTable(slot, [], arrival(slot)), undefined);
  assert.equal(findFreeTable({ ...slot, time: '22:00' }, [], now), undefined);
  assert.equal(findFreeTable({ ...slot, guests: 9 }, [], now), undefined);
});
test('Friday dinner allocates the smallest free table and blocks overlapping visits', () => {
  const table = findFreeTable(slot, [], now);
  assert.equal(table.seats, 4);
  const visits = [{ ...slot, table, status: 'confirmed' }];
  assert.notEqual(findFreeTable({ ...slot, time: '19:30' }, visits, now).number, table.number);
  assert.equal(findFreeTable({ ...slot, time: '17:30' }, visits, now).number, table.number);
  visits[0].status = 'cancelled';
  assert.equal(findFreeTable(slot, visits, now).number, table.number);
});
test('Full service offers nearest alternatives, respecting the party size', () => {
  const full = { ...slot, time: '20:30' };
  assert.equal(findFreeTable(full, [], now), undefined);
  assert.deepEqual(alternatives(full, [], now), ['20:00', '21:00', '19:30']);
});
test('Pre-order cutoff includes exactly two hours', () => {
  assert.equal(canOrder(slot, arrival(slot) - 7200000), true);
  assert.equal(canOrder(slot, arrival(slot) - 7199999), false);
});
