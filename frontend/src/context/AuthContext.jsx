import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';
import { initializeStorageData } from '../services/api';
import storage from '../utils/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => storage.get('user'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Initialize mock seed data for other modules (properties, leads, etc.)
    initializeStorageData();

    // 2. Verify and restore session from backend if token exists
    const restoreSession = async () => {
      const token = storage.get('auth_token');
      if (token) {
        try {
          const verifiedUser = await authService.getMe();
          setUser(verifiedUser);
        } catch (error) {
          console.warn('[Auth] Session restoration failed:', error.message);
          authService.logout();
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    restoreSession();
  }, []);

  const login = async (credentials) => {
    const res = await authService.login(credentials);
    setUser(res.user);
    return res;
  };

  const register = async (userData) => {
    const res = await authService.register(userData);
    setUser(res.user);
    return res;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const updateUser = (updated) => {
    setUser(updated);
    storage.set('user', updated);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    register,
    logout,
    updateUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
