import { io } from 'socket.io-client';

let socket = null;

export const connectSocket = () => {
  const token = localStorage.getItem('ordix_token');
  if (!token) return null;

  socket = io(
    import.meta.env.VITE_SOCKET_URL || 'https://restaurant-manager-rfx7.onrender.com',
    {
    auth: { token },
  });
  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  socket?.disconnect();
  socket = null;
};
