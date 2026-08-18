import { createContext, useContext, useEffect, useState } from 'react';
import * as authApi from '../services/auth.api';
import { connectSocket, disconnectSocket } from '../services/socket';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('ordix_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('ordix_token');
    if (token) connectSocket();
    setLoading(false);
    return () => disconnectSocket();
  }, []);

  const login = async (email, password) => {
    const { data } = await authApi.login(email, password);
    localStorage.setItem('ordix_token', data.data.token);
    localStorage.setItem('ordix_user', JSON.stringify(data.data.user));
    setUser(data.data.user);
    connectSocket();
    return data.data.user;
  };

  const logout = () => {
    localStorage.removeItem('ordix_token');
    localStorage.removeItem('ordix_user');
    disconnectSocket();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
