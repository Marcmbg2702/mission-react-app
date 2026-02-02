import React, { createContext, useContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // ❌ NE PAS charger automatiquement l'utilisateur du localStorage
  // On force l'utilisateur à se connecter à chaque démarrage
  useEffect(() => {
    setIsLoading(false);
  }, []);

  const login = (userData) => {
    setUser(userData);
    // La sauvegarde du localStorage est gérée dans LoginPage avec "Se souvenir de moi"
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('artci_user');
    localStorage.removeItem('rememberedEmail');
  };

  const isAdmin = () => user?.role === 'admin';
  const isSupervisor = () => user?.role === 'supervisor';
  const isUser = () => user?.role === 'user';

  const value = {
    user,
    isLoading,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin,
    isSupervisor,
    isUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};
