import React, { createContext, useState, useContext, useEffect } from 'react';
import { UserRepository } from '../repositories/UserRepository';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Carrega a sessão inicial do LocalStorage via UserRepository
  useEffect(() => {
    const activeUser = UserRepository.getCurrentUser();
    setUser(activeUser);
    setLoading(false);
  }, []);

  const login = (username, role) => {
    const loggedUser = UserRepository.login(username, role);
    setUser(loggedUser);
    return loggedUser;
  };

  const logout = () => {
    UserRepository.logout();
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};
