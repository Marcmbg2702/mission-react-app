import React, { useState, useEffect } from 'react';
import { X, AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';

const AlertSystem = () => {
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

    return id;
  };

  const removeAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  useEffect(() => {
    window.alertSystem = { addAlert, removeAlert };
  }, []);

  const getAlertConfig = (type) => {
    const configs = {
      success: {
        bgColor: 'bg-gradient-to-r from-green-50 to-emerald-50',
        borderColor: 'border-green-200',
        iconColor: 'text-green-600',
        textColor: 'text-green-800',
        icon: CheckCircle,
        dotColor: 'bg-green-600'
      },
      error: {
        bgColor: 'bg-gradient-to-r from-red-50 to-rose-50',
        borderColor: 'border-red-200',
        iconColor: 'text-red-600',
        textColor: 'text-red-800',
        icon: AlertCircle,
        dotColor: 'bg-red-600'
      },
      warning: {
        bgColor: 'bg-gradient-to-r from-orange-50 to-amber-50',
        borderColor: 'border-orange-200',
        iconColor: 'text-orange-600',
        textColor: 'text-orange-800',
        icon: AlertTriangle,
        dotColor: 'bg-orange-600'
      },
      info: {
        bgColor: 'bg-gradient-to-r from-blue-50 to-cyan-50',
        borderColor: 'border-blue-200',
        iconColor: 'text-blue-600',
        textColor: 'text-blue-800',
        icon: Info,
        dotColor: 'bg-blue-600'
      }
    };
    return configs[type] || configs.info;
  };

  return (
    <div className="fixed top-6 right-6 z-[9999] space-y-3 pointer-events-none">
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes slideOut {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(400px);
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

        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }

        .progress-bar {
          animation: progress 5s linear forwards;
        }
      `}</style>
      {alerts.map(alert => {
        const config = getAlertConfig(alert.type);
        const Icon = config.icon;

        return (
          <div
            key={alert.id}
            className={`${config.bgColor} ${config.borderColor} border-l-4 rounded-lg shadow-lg p-4 flex items-start gap-3 animate-slideIn pointer-events-auto max-w-sm backdrop-blur-sm relative overflow-hidden`}
          >
            {/* Indicateur coloré */}
            <div className={`${config.dotColor} w-2 h-2 rounded-full mt-1.5 flex-shrink-0 animate-pulse`} />

            {/* Icône */}
            <Icon className={`${config.iconColor} w-5 h-5 mt-0.5 flex-shrink-0`} />

            {/* Contenu */}
            <div className="flex-1 min-w-0">
              <p className={`${config.textColor} text-sm font-medium`}>{alert.message}</p>
            </div>

            {/* Bouton fermer */}
            <button
              onClick={() => removeAlert(alert.id)}
              className={`${config.iconColor} hover:opacity-70 transition-opacity flex-shrink-0 mt-0.5`}
              aria-label="Fermer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Barre de progression */}
            <div className={`absolute bottom-0 left-0 right-0 h-1 ${config.dotColor} opacity-30 progress-bar`} />
          </div>
        );
      })}
    </div>
  );
};

export default AlertSystem;
