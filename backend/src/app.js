require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const errorMiddleware = require('./middleware/error.middleware');

const authRoutes = require('./modules/auth/auth.routes');
const usersRoutes = require('./modules/users/users.routes');
const tablesRoutes = require('./modules/tables/tables.routes');
const menuRoutes = require('./modules/menu/menu.routes');
const customersRoutes = require('./modules/customers/customers.routes');
const ordersRoutes = require('./modules/orders/orders.routes');
const kitchenRoutes = require('./modules/kitchen/kitchen.routes');
const billingRoutes = require('./modules/billing/billing.routes');
const paymentsRoutes = require('./modules/payments/payments.routes');
const inventoryRoutes = require('./modules/inventory/inventory.routes');
const reportsRoutes = require('./modules/reports/reports.routes');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: true }));
app.use(express.json());
if (process.env.NODE_ENV === 'development') app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ success: true, message: 'ORDIX API is running' }));

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/tables', tablesRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/customers', customersRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/kitchen', kitchenRoutes);
app.use('/api/bills', billingRoutes);
app.use('/api/payments', paymentsRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/reports', reportsRoutes);

app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));
app.use(errorMiddleware);

module.exports = app;
