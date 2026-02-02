import React, { useState, useContext } from 'react';
import { AuthProvider, AuthContext } from './context/UserAuthContext';
import SplashScreen from './components/SplashScreen';
import LoginPage from './components/LoginPage';
import MainApp from './components/MainApp';
import AlertSystem from './components/AlertSystem';
import './index.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  // Show splash screen first
  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

function AppContent() {
  const context = useContext(AuthContext);
  const { isAuthenticated, isLoading } = context || { isAuthenticated: false, isLoading: false };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
          <p className="text-white text-lg font-semibold">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <AlertSystem />
      {isAuthenticated ? <MainApp /> : <LoginPage />}
    </>
  );
}

export default App;
