import { io } from 'socket.io-client';

let socket = null;

function getSocketUrl() {
  if (import.meta.env.VITE_SOCKET_URL) return import.meta.env.VITE_SOCKET_URL;
  if (typeof window !== 'undefined' && window.location) {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') return 'http://localhost:5000';
    return 'https://restaurant-manager-rfx7.onrender.com';
  }
  return 'https://restaurant-manager-rfx7.onrender.com';
}

export const connectSocket = () => {
  const token = localStorage.getItem('ordix_token');
  if (!token) return null;

  socket = io(getSocketUrl(), {
    auth: { token },
  });
  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  socket?.disconnect();
  socket = null;
};
