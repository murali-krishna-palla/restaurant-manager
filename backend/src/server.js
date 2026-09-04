require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');

const app = require('./app');
const sequelize = require('./config/database');
require('./models'); // register associations
const registerKitchenSocket = require('./sockets/kitchen.socket');

const PORT = process.env.PORT || 5000;

// Build allowed origins (matches app.js behavior)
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

console.log('Allowed client origins:', allowedOrigins);

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  },
});
app.set('io', io);
registerKitchenSocket(io);

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Database connection established');

    // Use plain sync to avoid destructive or invalid ALTER statements on hosted Postgres.
    await sequelize.sync();
    console.log('Models synchronized');

    server.listen(PORT, () => console.log(`ORDIX API listening on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
