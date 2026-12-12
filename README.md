# Kai-Vegan POS

A point-of-sale web app for **Kai-Vegan**, a plant-based pizza and food stall. The cashier taps menu items, picks Dine-In or Take-Out, takes cash, and prints a receipt. Every sale is saved to a MySQL database that runs on XAMPP.

It is a rewrite of the original VB.NET Windows Forms ordering system, which is kept unchanged in [`legacy-vbnet/`](legacy-vbnet/).

![Register screen: photo menu on the left, current order with payment on the right](docs/screenshots/register.png)

| Orders and daily sales | Receipt | Mobile |
|---|---|---|
| ![Orders page](docs/screenshots/orders.png) | ![Receipt dialog](docs/screenshots/receipt.png) | ![Mobile layout](docs/screenshots/mobile.png) |

## Features

- **Photo menu.** All 15 items, filtered by category (Pizzas, Gulay Set, Add-ons, Drinks) or by search. Tap a card to add it; a badge shows how many are in the order.
- **Current order.** Change quantities with − / + or by typing. Each line shows a thumbnail and its line total, and the order total updates as you go.
- **Dine-In / Take-Out.** You must choose one, and it is saved with the sale.
- **Cash payment.**
  - The amount-paid field accepts only numbers, with up to 2 decimal places.
  - Quick-cash buttons: Exact, ₱100, ₱200, ₱500, ₱1000.
  - Change is shown live, or a red "Short by" amount when the cash is too little. Press **Enter** to charge.
- **Clear error messages.** Charging an empty order, a missing order type or a short payment shows a toast that says what's missing.
- **Printable receipt.** It appears after every sale. **Print receipt** prints only the receipt, sized for 80 mm thermal paper.
- **Orders page.** Pick any date to see its sales total, order count, items sold and every transaction. Click a row to reopen and reprint its receipt.
- **Phone and tablet layout.** On small screens a sticky bar keeps the total and a "View order" button in reach.
- **Accessibility.** Works with the keyboard, labels every control for screen readers, and respects reduced-motion settings.

## Tech stack

| Part | Stack |
|---|---|
| [`web/`](web/) | React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui (Base UI), lucide icons, sonner toasts |
| [`server/`](server/) | Node.js 20+, Express 5, mysql2 |
| [`database/`](database/) | MySQL / MariaDB schema and menu data (XAMPP) |

## Getting started

### Requirements

- [XAMPP](https://www.apachefriends.org/) (only its **MySQL** module is used)
- [Node.js](https://nodejs.org/) 20 or newer

### Run it

1. Open the **XAMPP Control Panel** and click **Start** next to **MySQL**. Apache is not needed.
2. In a terminal in the project folder:

   ```bash
   npm run install:all   # first time only: installs root, server and web packages
   npm run db:setup      # creates the Kaivegan database and menu (safe to re-run; keeps orders)
   npm run dev           # starts the API (port 4000) and the web app
   ```

3. Open **http://localhost:5173**.

`npm run db:setup` expects XAMPP in `C:\xampp`. If yours is elsewhere, import [`database/schema.sql`](database/schema.sql) with phpMyAdmin (Import tab) or your own `mysql` client instead.

### Single-port run (for the shop PC)

```bash
npm run build   # builds the web app into web/dist
npm start       # the API serves the app and the API on http://localhost:4000
```

### Configuration

The server connects to XAMPP's defaults: user `root`, no password, `localhost:3306`, database `Kaivegan`. To change these, set environment variables before starting:

| Variable | Default |
|---|---|
| `DB_HOST` | `localhost` |
| `DB_PORT` | `3306` |
| `DB_USER` | `root` |
| `DB_PASSWORD` | *(empty)* |
| `DB_NAME` | `Kaivegan` |
| `PORT` | `4000` (API / production server) |

### Tests

```bash
npm test
```

These tests cover the order math: totals and change are calculated in centavos, duplicate lines are merged, and bad payments, quantities, items and order types are rejected.

## Project structure

```text
.
├── database/
│   └── schema.sql          # tables + the 15-item menu
├── server/
│   ├── index.js            # Express API (also serves web/dist in production)
│   ├── order.js            # order validation and money math (pure, tested)
│   └── order.test.js
├── web/
│   ├── public/products/    # product photos + CREDITS.md
│   └── src/
│       ├── App.tsx         # header, navigation, menu loading
│       ├── pages/Register.tsx
│       ├── pages/Orders.tsx
│       ├── components/Receipt.tsx
│       ├── components/ui/  # shadcn/ui components
│       └── lib/api.ts      # API client, types, peso formatting
├── docs/screenshots/
├── legacy-vbnet/           # the original VB.NET app, unchanged
└── package.json            # root scripts: install:all, db:setup, dev, build, start, test
```

## How it works

- **Data flow:** the browser talks only to the Express API (`/api/*`; in development Vite forwards these requests to port 4000). The API is the only part that talks to MySQL.
- **Money:** amounts are stored as `DECIMAL(10,2)` and calculated as whole centavos, so there are no floating-point rounding errors.
- **Server checks every sale:** it recomputes the total from the prices in the database and rejects underpayment, so a tampered browser request can't change prices.
- **One transaction per sale:** the sale and its line items are saved together or not at all.
- **Receipt snapshot:** line items store the product name and unit price at the time of sale, so old receipts stay correct after menu changes.

### Database

| Table | Purpose |
|---|---|
| `products` | Menu: code, name, category (`pizza`, `gulay`, `addon`, `drink`), description, price, active flag, sort order |
| `transactions` | One row per sale: transaction number, order type, total, amount paid, change, time |
| `transaction_items` | The lines of each sale: product, name, unit price, quantity, line total |

To change prices or add menu items, edit the `products` table (for example in phpMyAdmin). The menu reloads when the page is refreshed. A new item needs a photo at `web/public/products/<code>.jpg`.

### API

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/health` | Checks the database connection |
| `GET` | `/api/products` | Active menu items |
| `POST` | `/api/transactions` | Saves a sale. Body: `{ "order_type": "dine_in" \| "take_out", "items": [{ "product_id": 1, "quantity": 2 }], "amount_paid": "500" }`. Returns the saved transaction with its items. |
| `GET` | `/api/transactions?date=YYYY-MM-DD` | That day's transactions with items, plus totals |
| `GET` | `/api/transactions/:id` | One transaction with its items |

Invalid requests get `400` with a readable `error` message. If MySQL is not running, the API returns `503` with instructions.

## What changed from the VB.NET version

| Original (VB.NET + PHP) | This version |
|---|---|
| Windows-only desktop form | Runs in any modern browser, on desktop or phone |
| `insert_transaction.php` built SQL from raw POST values (SQL injection) | All queries are parameterized |
| The total was trusted from the client | The server recomputes the total from database prices |
| Only totals were saved | Every line item is saved too |
| `TXN` + timestamp numbers could repeat within the same second | `TXN-YYYYMMDD-000001`, derived from the database id |
| Dine-In / Take-Out buttons did nothing | Required and saved with each sale |
| No database schema in the repo | `database/schema.sql` creates everything |
| No order history | Orders page with daily totals and receipt reprints |

The original group headings ("Gulay 1 Set – P1120", "Gulay Set 2 – P990") didn't match the per-item prices the old code charged. This version keeps the prices the old code charged.

## Troubleshooting

- **"Menu unavailable – Database unavailable":** MySQL isn't running, or the database hasn't been created. Start MySQL in XAMPP and run `npm run db:setup`.
- **XAMPP says port 3306 is busy:** MySQL is already running (for example, started from a terminal). You can use it as is.
- **`npx shadcn add …` fails with `EALLOWSCRIPTS`:** a global npm `allow-scripts` setting blocks it. Use `web/node_modules/.bin/shadcn add <name>` instead.

## Credits

Product photos are from [Unsplash](https://unsplash.com/), used under the Unsplash License. Each photo's source page is listed in [`web/public/products/CREDITS.md`](web/public/products/CREDITS.md). They are stock photos of similar dishes, not photos of Kai-Vegan's own food.
