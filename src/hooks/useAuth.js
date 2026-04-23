import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { storage } from '../services/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(false);
  const [booting, setBooting] = useState(true); // true while checking persisted session

  // On mount — always start fresh at login (no session restore)
  useEffect(() => {
    storage.remove('reliefai_user');
    setBooting(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const userData = await authService.login(email, password);
      setUser(userData);
      storage.set('reliefai_user', userData);
      return userData;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (data) => {
    setLoading(true);
    try {
      const userData = await authService.signup(data);
      setUser(userData);
      storage.set('reliefai_user', userData);
      return userData;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await authService.logout();
    storage.remove('reliefai_user');
    setUser(null);
  };

  // Update user fields and persist
  const updateUser = (data) => {
    setUser(prev => {
      const updated = { ...prev, ...data };
      storage.set('reliefai_user', updated);
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ user, loading, booting, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
