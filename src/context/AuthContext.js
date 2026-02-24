import React, { createContext, useState, useCallback } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Mock authentication - replace with real API call
  const login = useCallback((username, password) => {
    setLoading(true);
    try {
      // Mock users with different roles
      const mockUsers = {
        admin: {
          id: '1',
          username: 'admin',
          password: 'admin123',
          fullName: 'Admin User',
          role: 'Administrator',
          email: 'admin@molina.com'
        },
        dispatcher: {
          id: '2',
          username: 'dispatcher',
          password: 'dispatcher123',
          fullName: 'Dispatcher User',
          role: 'Dispatcher',
          email: 'dispatcher@molina.com'
        },
        supervisor: {
          id: '3',
          username: 'supervisor',
          password: 'supervisor123',
          fullName: 'Supervisor User',
          role: 'Supervisor',
          email: 'supervisor@molina.com'
        }
      };

      const user = Object.values(mockUsers).find(
        u => u.username === username && u.password === password
      );

      if (user) {
        const userData = { ...user };
        delete userData.password;
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', 'mock-token-' + Date.now());
        return { success: true, user: userData };
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }, []);

  const checkAuth = useCallback(() => {
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (userData && token) {
      setUser(JSON.parse(userData));
      setIsAuthenticated(true);
    }
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    checkAuth
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
