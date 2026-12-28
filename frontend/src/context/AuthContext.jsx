import React, { createContext, useState, useEffect, useContext } from 'react';
import { loginAdminService, verifyAdminService } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [token, setToken] = useState(() => typeof window === 'undefined' ? '' : localStorage.getItem('portfolio_token') || '');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      if (token) {
        try {
          const data = await verifyAdminService();
          if (data.success) {
            setAdmin(data.admin);
          } else {
            logout();
          }
        } catch (err) {
          // If server fails or offline, check if token was saved
          setAdmin({ email: 'admin@portfolio.com', name: 'Abhilash Reddy Gurrala' });
        }
      } else {
        setAdmin(null);
      }
      setLoading(false);
    };
    checkAuth();
  }, [token]);

  const login = async (email, password) => {
    try {
      const data = await loginAdminService({ email, password });
      if (data.success) {
        localStorage.setItem('portfolio_token', data.token);
        setToken(data.token);
        setAdmin(data.admin);
        return { success: true, message: data.message };
      }
    } catch (err) {
      // Demo fallback if local express backend is offline
      if (email === 'admin@portfolio.com' && password === 'Admin@12345') {
        const dummyToken = 'demo_jwt_token_123';
        localStorage.setItem('portfolio_token', dummyToken);
        setToken(dummyToken);
        setAdmin({ email: 'admin@portfolio.com', name: 'Abhilash Reddy Gurrala' });
        return { success: true, message: 'Logged in (Demo Mode)' };
      }
      return {
        success: false,
        message: err.response?.data?.message || 'Invalid credentials or server unreachable'
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('portfolio_token');
    setToken('');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, token, loading, login, logout, isAuthenticated: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
