import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/UserAuthContext';
import { Mail, Lock, Eye, EyeOff, LogIn, X, Send, CheckCircle } from 'lucide-react';

const LoginPage = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [logoError, setLogoError] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [resetError, setResetError] = useState('');

  // Charger l'email sauvegardé si disponible
  useEffect(() => {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setRememberMe(true);
    }
  }, []);

  // Utilisateurs de demo
  const demoAccounts = [
    { 
      email: 'admin@artci.com', 
      password: 'admin123', 
      role: 'admin', 
      name: 'Admin ARTCI',
      direction: 'Direction Générale'
    },
    { 
      email: 'user@artci.com', 
      password: 'user123', 
      role: 'user', 
      name: 'Marc Mbengue',
      direction: 'Direction Technique'
    },
    { 
      email: 'supervisor@artci.com', 
      password: 'supervisor123', 
      role: 'supervisor', 
      name: 'Jean Superviseur',
      direction: 'Opérations'
    }
  ];

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulation d'une requête
    setTimeout(() => {
      const account = demoAccounts.find(
        acc => acc.email === email && acc.password === password
      );

      if (account) {
        const userData = {
          id: Math.random().toString(36).substr(2, 9),
          email: account.email,
          name: account.name,
          role: account.role,
          direction: account.direction,
          avatar: `https://ui-avatars.com/api/?name=${account.name}&background=random`
        };

        // Sauvegarder SEULEMENT si "Se souvenir de moi" est coché
        if (rememberMe) {
          localStorage.setItem('artci_user', JSON.stringify(userData));
          localStorage.setItem('rememberedEmail', email);
        } else {
          // Sinon, ne pas sauvegarder
          localStorage.removeItem('artci_user');
          localStorage.removeItem('rememberedEmail');
        }

        login(userData);
        setLoading(false);
      } else {
        setError('Email ou mot de passe incorrect');
        setLoading(false);
      }
    }, 500);
  };

  const handleDemoLogin = (role) => {
    const account = demoAccounts.find(acc => acc.role === role);
    if (account) {
      setEmail(account.email);
      setPassword(account.password);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setResetError('');
    setResetSuccess(false);
    
    if (!resetEmail) {
      setResetError('Veuillez entrer votre adresse email');
      return;
    }

    // Vérifier si l'email existe dans les comptes demo
    const accountExists = demoAccounts.some(acc => acc.email === resetEmail);
    
    setResetLoading(true);

    // Simulation d'une requête de réinitialisation
    setTimeout(() => {
      if (accountExists) {
        setResetSuccess(true);
        setResetError('');
        // Réinitialiser après 3 secondes
        setTimeout(() => {
          setShowForgotPassword(false);
          setResetEmail('');
          setResetSuccess(false);
        }, 3000);
      } else {
        setResetError('Aucun compte trouvé avec cet email');
        setResetSuccess(false);
      }
      setResetLoading(false);
    }, 1000);
  };

  const handleCloseForgotPassword = () => {
    setShowForgotPassword(false);
    setResetEmail('');
    setResetError('');
    setResetSuccess(false);
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-white"
    >
      <div className="w-full max-w-md relative z-10 animate-fade-in">
        {/* Logo avec effet glassmorphism */}
        <div className="text-center mb-8 transform transition-all duration-500 hover:scale-[1.02]">
          <div className="inline-flex items-center justify-center relative">
            {/* Glow effect subtil */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-3xl blur-2xl opacity-40 animate-pulse"></div>
            
            {/* Logo container */}
            <div className="relative bg-white rounded-3xl p-6 shadow-lg border border-gray-200">
              {!logoError ? (
                <img 
                  src="/artci-map-logo.png" 
                  alt="ARTCI Logo" 
                  className="h-32 w-auto object-contain mx-auto"
                  onError={() => setLogoError(true)}
                  onLoad={() => setLogoError(false)}
                />
              ) : (
                <div className="flex flex-col items-center justify-center py-2">
                  <div className="text-5xl font-extrabold tracking-tight">
                    <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                      ARTCI
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Login Form avec glassmorphism */}
        <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200 transform transition-all duration-300 hover:shadow-xl">
          {/* Header du formulaire */}
          <div className="mb-6">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
              Connexion
            </h2>
            <p className="text-gray-600 font-medium">Accédez à votre espace sécurisé</p>
          </div>

          {/* Error message avec animation */}
          {error && (
            <div className="mb-6 p-4 bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-500 rounded-lg animate-shake">
              <p className="text-red-700 text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                {error}
              </p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Input avec animation */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Adresse email
              </label>
              <div className="relative group">
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm ${focusedField === 'email' ? 'opacity-100' : ''}`}></div>
                <div className={`relative flex items-center bg-gray-50 rounded-xl border-2 transition-all duration-300 ${focusedField === 'email' ? 'border-blue-500 bg-white shadow-lg shadow-blue-500/20' : 'border-gray-200 hover:border-gray-300'}`}>
                  <Mail className={`absolute left-4 w-5 h-5 transition-colors duration-300 ${focusedField === 'email' ? 'text-blue-500' : 'text-gray-400'}`} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="votre.email@artci.com"
                    className="w-full pl-12 pr-4 py-4 bg-transparent border-none outline-none text-gray-900 placeholder-gray-400 font-medium"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Password Input avec animation */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Mot de passe
              </label>
              <div className="relative group">
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm ${focusedField === 'password' ? 'opacity-100' : ''}`}></div>
                <div className={`relative flex items-center bg-gray-50 rounded-xl border-2 transition-all duration-300 ${focusedField === 'password' ? 'border-blue-500 bg-white shadow-lg shadow-blue-500/20' : 'border-gray-200 hover:border-gray-300'}`}>
                  <Lock className={`absolute left-4 w-5 h-5 transition-colors duration-300 ${focusedField === 'password' ? 'text-blue-500' : 'text-gray-400'}`} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-4 bg-transparent border-none outline-none text-gray-900 placeholder-gray-400 font-medium"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 p-2 text-gray-400 hover:text-blue-500 transition-colors duration-200 rounded-lg hover:bg-blue-50"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 rounded-md border-2 transition-all duration-200 flex items-center justify-center ${
                    rememberMe 
                      ? 'bg-gradient-to-br from-blue-500 to-purple-500 border-transparent shadow-lg shadow-blue-500/50' 
                      : 'border-gray-300 group-hover:border-blue-400'
                  }`}>
                    {rememberMe && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
                <span className="text-sm text-gray-700 font-medium group-hover:text-gray-900 transition-colors">
                  Se souvenir de moi
                </span>
              </label>
              <button
                type="button"
                onClick={() => {
                  setShowForgotPassword(true);
                  setResetEmail(email); // Pré-remplir avec l'email actuel si disponible
                }}
                className="text-sm text-blue-600 hover:text-blue-700 font-semibold transition-all duration-200 hover:underline"
              >
                Mot de passe oublié ?
              </button>
            </div>

            {/* Login Button avec gradient et animation */}
            <button
              type="submit"
              disabled={loading}
              className="w-full relative group overflow-hidden py-4 px-6 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              
              <span className="relative flex items-center justify-center gap-3">
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Connexion en cours...</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    <span>Se connecter</span>
                  </>
                )}
              </span>
            </button>

            {/* Boutons de démo rapides */}
            <div className="pt-4 flex flex-wrap gap-2 justify-center border-t border-gray-100 mt-4">
              <button
                type="button"
                onClick={() => handleDemoLogin('user')}
                className="px-3 py-1 text-xs font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors border border-gray-200"
              >
                Démo User
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('admin')}
                className="px-3 py-1 text-xs font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors border border-gray-200"
              >
                Démo Admin
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('supervisor')}
                className="px-3 py-1 text-xs font-medium text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-colors border border-gray-200"
              >
                Démo Superviseur
              </button>
            </div>
          </form>

          {/* Footer avec style amélioré */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-center text-gray-500 font-medium">
              © 2025 ARTCI. Tous droits réservés.
            </p>
          </div>
        </div>
      </div>

      {/* Modal Mot de passe oublié */}
      {showForgotPassword && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 border border-gray-200 transform transition-all duration-300 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Réinitialiser le mot de passe
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  Entrez votre email pour recevoir les instructions
                </p>
              </div>
              <button
                onClick={handleCloseForgotPassword}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Messages */}
            {resetSuccess && (
              <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
                <p className="text-green-700 text-sm font-medium flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Instructions envoyées à {resetEmail}
                </p>
              </div>
            )}

            {resetError && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg animate-shake">
                <p className="text-red-700 text-sm font-medium flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                  {resetError}
                </p>
              </div>
            )}

            {/* Formulaire */}
            {!resetSuccess ? (
              <form onSubmit={handleForgotPassword} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Adresse email
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                    <div className="relative flex items-center bg-gray-50 rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-300">
                      <Mail className="absolute left-4 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        placeholder="votre.email@artci.com"
                        className="w-full pl-12 pr-4 py-4 bg-transparent border-none outline-none text-gray-900 placeholder-gray-400 font-medium"
                        required
                        autoFocus
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleCloseForgotPassword}
                    className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-all duration-200"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    disabled={resetLoading}
                    className="flex-1 relative group overflow-hidden py-3 px-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                    <span className="relative flex items-center justify-center gap-2">
                      {resetLoading ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Envoi...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Envoyer</span>
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </form>
            ) : (
              <button
                onClick={handleCloseForgotPassword}
                className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/50 hover:shadow-xl transition-all duration-300"
              >
                Fermer
              </button>
            )}
          </div>
        </div>
      )}

      {/* CSS pour les animations */}
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
        
        .delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
