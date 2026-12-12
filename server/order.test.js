import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildOrder, OrderError } from './order.js';

const products = new Map([
  [1, { id: 1, name: 'Margherita', price: '220.00' }],
  [9, { id: 9, name: 'Vegan Cheese', price: '20.00' }],
  [13, { id: 13, name: 'Orange Juice', price: '15.00' }],
]);
const ok = (over = {}) => ({
  order_type: 'dine_in',
  items: [{ product_id: 1, quantity: 2 }, { product_id: 13, quantity: 1 }],
  amount_paid: '500',
  ...over,
});

test('computes total and change in centavos', () => {
  const o = buildOrder(ok(), products);
  assert.equal(o.totalCents, 45500);
  assert.equal(o.changeCents, 4500);
  assert.equal(o.lines.length, 2);
});

test('merges duplicate lines and accepts exact payment', () => {
  const o = buildOrder(ok({ items: [{ product_id: 9, quantity: 1 }, { product_id: 9, quantity: 2 }], amount_paid: '60.00' }), products);
  assert.deepEqual(o.lines.map((l) => [l.product_id, l.quantity]), [[9, 3]]);
  assert.equal(o.changeCents, 0);
});

test('rejects bad input', () => {
  for (const bad of [
    ok({ amount_paid: '454.99' }),
    ok({ amount_paid: '-5' }),
    ok({ amount_paid: '1e3' }),
    ok({ amount_paid: '' }),
    ok({ order_type: 'delivery' }),
    ok({ items: [] }),
    ok({ items: [{ product_id: 99, quantity: 1 }] }),
    ok({ items: [{ product_id: 1, quantity: 0 }] }),
    ok({ items: [{ product_id: 1, quantity: 1.5 }] }),
  ]) assert.throws(() => buildOrder(bad, products), OrderError, JSON.stringify(bad));
});
