import React, { useState, useEffect } from 'react';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

const AlertSystemAdvanced = () => {
  const [alerts, setAlerts] = useState([]);

  const addAlert = (message, type = 'info', duration = 5000) => {
    const id = Math.random();
    const newAlert = { id, message, type };
    
    setAlerts(prev => [...prev, newAlert]);

    if (duration) {
      setTimeout(() => {
        removeAlert(id);
      }, duration);
    }
  };

  const removeAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  useEffect(() => {
    window.alertSystem = { addAlert, removeAlert };
  }, []);

  const getConfig = (type) => {
    const configs = {
      success: {
        bg: 'from-green-500 to-emerald-500',
        icon: CheckCircle,
        title: 'Succès'
      },
      error: {
        bg: 'from-red-500 to-rose-500',
        icon: AlertCircle,
        title: 'Erreur'
      },
      warning: {
        bg: 'from-orange-500 to-amber-500',
        icon: AlertTriangle,
        title: 'Attention'
      },
      info: {
        bg: 'from-blue-500 to-cyan-500',
        icon: Info,
        title: 'Information'
      }
    };
    return configs[type] || configs.info;
  };

  return (
    <div className="fixed top-6 right-6 z-[9999] space-y-3 pointer-events-none">
      <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(400px) scale(0.9);
            opacity: 0;
          }
          to {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
        }

        @keyframes slideOutRight {
          from {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
          to {
            transform: translateX(400px) scale(0.9);
            opacity: 0;
          }
        }

        @keyframes progress {
          from { 
            width: 100%; 
          }
          to { 
            width: 0%; 
          }
        }

        .animate-slideInRight {
          animation: slideInRight 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .progress-bar {
          animation: progress 5s linear forwards;
        }

        .alert-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
      {alerts.map(alert => {
        const config = getConfig(alert.type);
        const Icon = config.icon;

        return (
          <div
            key={alert.id}
            className={`bg-gradient-to-r ${config.bg} rounded-xl shadow-2xl p-4 flex items-start gap-3 animate-slideInRight pointer-events-auto max-w-sm text-white overflow-hidden group relative`}
          >
            {/* Gradient background effect */}
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 transition-opacity" />

            {/* Icône avec animation */}
            <Icon className="w-6 h-6 flex-shrink-0 alert-pulse" />

            {/* Contenu */}
            <div className="flex-1 min-w-0 relative z-10">
              <p className="font-semibold text-sm">{config.title}</p>
              <p className="text-sm opacity-95 mt-1">{alert.message}</p>
            </div>

            {/* Bouton fermer */}
            <button
              onClick={() => removeAlert(alert.id)}
              className="text-white hover:bg-white/20 transition-colors p-1 rounded flex-shrink-0 relative z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Barre de progression */}
            <div 
              className="absolute bottom-0 left-0 h-1 bg-white/50 progress-bar"
              style={{
                width: '100%'
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

export default AlertSystemAdvanced;
