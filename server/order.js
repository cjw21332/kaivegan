// Pure order math. All money is integer centavos to avoid float rounding.
export const toCents = (v) => Math.round(Number(v) * 100);
export const fromCents = (c) => (c / 100).toFixed(2);

export class OrderError extends Error {}

const MAX_QTY = 999;

/**
 * Validate a checkout request against server-side prices.
 * @param {{order_type:string, items:{product_id:number, quantity:number}[], amount_paid:unknown}} body
 * @param {Map<number,{id:number,name:string,price:string|number}>} products active products by id
 */
export function buildOrder(body, products) {
  if (!body || typeof body !== 'object') throw new OrderError('Invalid request body.');
  const { order_type, items, amount_paid } = body;

  if (order_type !== 'dine_in' && order_type !== 'take_out')
    throw new OrderError('Choose Dine-In or Take-Out.');
  if (!Array.isArray(items) || items.length === 0) throw new OrderError('The order is empty.');

  const merged = new Map();
  for (const it of items) {
    const id = Number(it?.product_id);
    const qty = Number(it?.quantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY)
      throw new OrderError(`Quantity must be a whole number from 1 to ${MAX_QTY}.`);
    const p = products.get(id);
    if (!p) throw new OrderError('An item in the order is no longer on the menu.');
    merged.set(id, (merged.get(id) ?? 0) + qty);
  }

  const lines = [...merged].map(([id, quantity]) => {
    const p = products.get(id);
    const unit = toCents(p.price);
    return { product_id: id, product_name: p.name, unit_cents: unit, quantity, line_cents: unit * quantity };
  });
  const totalCents = lines.reduce((s, l) => s + l.line_cents, 0);

  const paidStr = String(amount_paid ?? '').trim();
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(paidStr)) throw new OrderError('Enter a valid amount paid.');
  const paidCents = toCents(paidStr);
  if (paidCents < totalCents) throw new OrderError('Insufficient payment. Please pay the full amount.');

  return { order_type, lines, totalCents, paidCents, changeCents: paidCents - totalCents };
}
