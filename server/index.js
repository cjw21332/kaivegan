import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import mysql from 'mysql2/promise';
import { buildOrder, fromCents, OrderError } from './order.js';

const pool = mysql.createPool({
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER ?? 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME ?? 'Kaivegan',
  dateStrings: true,
  connectionLimit: 5,
});

const app = express();
app.use(express.json({ limit: '50kb' }));

app.get('/api/health', async (_req, res) => {
  await pool.query('SELECT 1');
  res.json({ ok: true });
});

app.get('/api/products', async (_req, res) => {
  const [rows] = await pool.query(
    'SELECT id, code, name, category, description, price FROM products WHERE active = 1 ORDER BY sort_order, id',
  );
  res.json(rows);
});

app.post('/api/transactions', async (req, res) => {
  const [rows] = await pool.query('SELECT id, name, price FROM products WHERE active = 1');
  const order = buildOrder(req.body, new Map(rows.map((r) => [r.id, r])));

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [r] = await conn.execute(
      'INSERT INTO transactions (order_type, total_price, amount_paid, cash_change) VALUES (?, ?, ?, ?)',
      [order.order_type, fromCents(order.totalCents), fromCents(order.paidCents), fromCents(order.changeCents)],
    );
    const id = r.insertId;
    // Number derived from the auto-increment id, so two orders in the same second never collide.
    await conn.execute(
      "UPDATE transactions SET transaction_number = CONCAT('TXN-', DATE_FORMAT(created_at, '%Y%m%d'), '-', LPAD(id, 6, '0')) WHERE id = ?",
      [id],
    );
    for (const l of order.lines) {
      await conn.execute(
        'INSERT INTO transaction_items (transaction_id, product_id, product_name, unit_price, quantity, line_total) VALUES (?, ?, ?, ?, ?, ?)',
        [id, l.product_id, l.product_name, fromCents(l.unit_cents), l.quantity, fromCents(l.line_cents)],
      );
    }
    await conn.commit();
    res.status(201).json(await getTransaction(id));
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    conn.release();
  }
});

app.get('/api/transactions', async (req, res) => {
  const date = String(req.query.date ?? '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new OrderError('Use ?date=YYYY-MM-DD.');
  const [txns] = await pool.execute(
    'SELECT * FROM transactions WHERE created_at >= ? AND created_at < ? + INTERVAL 1 DAY ORDER BY id DESC',
    [date, date],
  );
  const ids = txns.map((t) => t.id);
  const [items] = ids.length
    ? await pool.query('SELECT * FROM transaction_items WHERE transaction_id IN (?) ORDER BY id', [ids])
    : [[]];
  const byTxn = Map.groupBy(items, (i) => i.transaction_id);
  const list = txns.map((t) => ({ ...t, items: byTxn.get(t.id) ?? [] }));
  const totalCents = list.reduce((s, t) => s + Math.round(Number(t.total_price) * 100), 0);
  res.json({
    date,
    summary: { orders: list.length, sales: fromCents(totalCents), items: items.reduce((s, i) => s + i.quantity, 0) },
    transactions: list,
  });
});

app.get('/api/transactions/:id', async (req, res) => {
  const t = await getTransaction(Number(req.params.id));
  if (!t) return res.status(404).json({ error: 'Transaction not found.' });
  res.json(t);
});

async function getTransaction(id) {
  const [[t]] = await pool.execute('SELECT * FROM transactions WHERE id = ?', [id]);
  if (!t) return null;
  const [items] = await pool.execute('SELECT * FROM transaction_items WHERE transaction_id = ? ORDER BY id', [id]);
  return { ...t, items };
}

// Production: serve the built React app from the same port.
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../web/dist');
app.use(express.static(dist));
app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));

app.use((err, _req, res, _next) => {
  if (err instanceof OrderError) return res.status(400).json({ error: err.message });
  if (err?.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON.' });
  console.error(err);
  const dbDown = ['ECONNREFUSED', 'ER_BAD_DB_ERROR', 'ER_NO_SUCH_TABLE'].includes(err?.code);
  res.status(dbDown ? 503 : 500).json({
    error: dbDown ? 'Database unavailable. Start MySQL in XAMPP and run "npm run db:setup".' : 'Server error.',
  });
});

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`Kai-Vegan API on http://localhost:${port}`));
