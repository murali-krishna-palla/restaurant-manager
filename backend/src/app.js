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

// Build allowed origins list from env or defaults
const defaultOrigins = [
	'https://restaurant-manager-pied-pi.vercel.app',
	'https://restaurant-manager-git-main-muralis-projects-53a36327.vercel.app',
	'https://restaurant-manager-o9e0318pn-muralis-projects-53a36327.vercel.app',
	'http://localhost:5173',
	'http://localhost:5174',
	'http://localhost:3000',
	'http://127.0.0.1:5173',
	'http://127.0.0.1:5174',
];
const envOrigins = process.env.CLIENT_URLS || process.env.CLIENT_URL || '';
const allowedOrigins = envOrigins
	.split(',')
	.map((s) => s.trim())
	.filter(Boolean);
if (allowedOrigins.length === 0) allowedOrigins.push(...defaultOrigins);

const corsOptions = {
	origin(origin, callback) {
		if (!origin) return callback(null, true);
		if (allowedOrigins.includes(origin)) return callback(null, true);
		return callback(new Error('Not allowed by CORS'));
	},
	credentials: true,
};

app.use(cors(corsOptions));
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
