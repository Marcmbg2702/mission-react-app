/**
 * Contexte d'authentification pour gérer l'état utilisateur
 */

import React, { createContext, useState, useCallback } from 'react';
import odooService from '../services/odooService';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = useCallback(async (username, password) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await odooService.authenticate(username, password);
      
      if (result.success) {
        setUser({
          id: result.uid,
          username: username,
          name: 'Admin ARTCI',
          role: 'Superviseur',
          avatar: 'AA',
        });
        return result;
      } else {
        setError(result.error);
        return result;
      }
    } catch (err) {
      const errorMsg = err.message || 'Erreur de connexion';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setError(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, error, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
