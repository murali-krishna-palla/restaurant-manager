const { verifyToken } = require('../utils/jwt');

// Rooms:
//   'kitchen'   — Kitchen Display System clients
//   'frontdesk' — Waiter/Cashier clients that need live order-status updates
module.exports = (io) => {
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error('Authentication required'));
      const decoded = verifyToken(token);
      socket.user = decoded;
      next();
    } catch (err) {
      next(new Error('Invalid or expired token'));
    }
  });

  io.on('connection', (socket) => {
    const role = socket.user?.role;

    if (role === 'KITCHEN' || role === 'ADMIN' || role === 'MANAGER') {
      socket.join('kitchen');
    }
    if (['WAITER', 'CASHIER', 'ADMIN', 'MANAGER'].includes(role)) {
      socket.join('frontdesk');
    }

    socket.on('disconnect', () => {
      // no-op: rooms are cleaned up automatically on disconnect
    });
  });
};
