require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');

const app = require('./app');
const sequelize = require('./config/database');
require('./models'); // register associations
const registerKitchenSocket = require('./sockets/kitchen.socket');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || '*', credentials: true },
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
