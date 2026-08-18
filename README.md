# ORDIX — Restaurant Operations Management System

A single-restaurant internal web app covering table management, menu, orders,
kitchen display, billing, payments (cash + Razorpay test mode), inventory,
and reporting.

- **Backend**: Node.js, Express, Sequelize, PostgreSQL/Neon, JWT auth, RBAC, Socket.IO
- **Frontend**: React, Vite, Tailwind CSS, React Router, Axios, Recharts, Socket.IO client

## Project structure

```
ordix/
├── backend/     Express API (modular monolith, layered architecture)
└── frontend/    React + Vite + Tailwind SPA
```

## Prerequisites

- Node.js 18+
- PostgreSQL 14+ or a Neon PostgreSQL connection string
- A Razorpay account in **Test Mode** if you want to try the online payment flow
  (https://dashboard.razorpay.com — Settings → API Keys → Generate Test Key)

## 1. Backend setup

```bash
cd backend
cp .env.example .env
```

Edit `.env` and set:
- `DATABASE_URL` to your Neon connection string.
- `JWT_SECRET` to a long random string.
- `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` to your own **test** keys.

Then install and run:

```bash
npm install
npm run seed             # creates roles, an admin user, sample tables/menu/ingredients
npm run dev               # starts the API on http://localhost:5000
```

If you are using a local Postgres instance instead of Neon, create the `ordix`
database first.

The seed script prints the admin login it created. By default it's:
- Email: `admin@ordix.local`
- Password: `Admin@12345`

(Change `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` in `.env` before seeding if
you want different credentials.)

From the Admin dashboard (Staff page) you can then create Manager, Cashier,
Waiter, Kitchen, and Inventory accounts.

## 2. Frontend setup

```bash
cd frontend
cp .env.example .env
```

Edit `.env` if your API isn't running on the default port, and set
`VITE_RAZORPAY_KEY_ID` to the same test key id you put in the backend `.env`.

```bash
npm install
npm run dev     # starts the app on http://localhost:5173
```

Log in with the admin credentials above. You'll land on the dashboard that
matches your role automatically:

| Role      | Landing page |
|-----------|--------------|
| Admin     | `/admin`     |
| Manager   | `/manager`   |
| Cashier   | `/frontdesk` |
| Waiter    | `/frontdesk` |
| Kitchen   | `/kitchen`   |
| Inventory | `/inventory` |

## 3. Trying the core flow

1. As **Admin/Manager**, add a menu category + a few menu items (Menu page).
2. As **Waiter** (`/frontdesk`), open Orders → New Order, pick a table, add
   items, place the order. The table flips to `OCCUPIED`.
3. As **Kitchen** (`/kitchen`), watch the order land on the Kitchen Display in
   real time (Socket.IO) and advance it through Preparing → Ready.
4. Back as **Waiter**, mark the order Served once food is delivered.
5. As **Cashier** (`/frontdesk` → Billing), generate the bill for the served
   order, then go to Payments and settle it with Cash or Razorpay Test Mode.
6. As **Admin/Manager**, check the Reports page for revenue, top items, table
   utilization, and payment breakdown.

## Notes

- Passwords are hashed with bcrypt; tokens are JWTs valid for `JWT_EXPIRES_IN`.
- `sequelize.sync({ alter: true })` is used for convenience in development —
  swap this for real Sequelize migrations before shipping to production.
- Razorpay is wired for **Test Mode only**; no real money moves. Replace the
  key id/secret in both `.env` files with your own test keys.
- Deleting menu items/users is intentionally avoided in favor of
  status flags (`ARCHIVED`, `INACTIVE`) since orders and history reference them.
