import React, { useState, useEffect } from 'react';

export default function SplashScreen({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onComplete();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center overflow-hidden">
      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center space-y-6">
        <style>{`
          @keyframes bounce-custom {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-15px);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes slideInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes progress {
            from {
              width: 0%;
            }
            to {
              width: 100%;
            }
          }

          .bounce-logo {
            animation: bounce-custom 2s ease-in-out infinite;
          }

          .fade-in {
            animation: fadeIn 1s ease-out forwards;
          }

          .slide-up {
            animation: slideInUp 0.8s ease-out forwards;
          }

          .progress-bar {
            animation: progress 5s linear forwards;
          }
        `}</style>

        {/* Logo Container with Bounce Animation and 3D Effect */}
        <div className="bounce-logo" style={{
          perspective: '1000px',
          transformStyle: 'preserve-3d'
        }}>
          {/* ARTCI Logo 3D SVG */}
          <svg
            width="320"
            height="240"
            viewBox="0 0 280 200"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.3)) drop-shadow(0 10px 20px rgba(0, 0, 0, 0.2))',
              transformStyle: 'preserve-3d'
            }}
          >
            <defs>
              {/* 3D Gradient Effects */}
              <linearGradient id="arcGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#D4A574', stopOpacity: 1 }} />
                <stop offset="50%" style={{ stopColor: '#C4956D', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#B0805F', stopOpacity: 1 }} />
              </linearGradient>
              
              <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#2D2D2D', stopOpacity: 1 }} />
                <stop offset="50%" style={{ stopColor: '#4A4A4A', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#1A1A1A', stopOpacity: 1 }} />
              </linearGradient>

              {/* Shadow filter */}
              <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="2" dy="3" stdDeviation="3" floodOpacity="0.4" />
              </filter>
            </defs>

            {/* Shadow behind arcs */}
            <g opacity="0.1">
              <path d="M 113 53 Q 140 23 167 53" stroke="#000000" strokeWidth="10" fill="none" strokeLinecap="round" />
              <path d="M 123 68 Q 140 48 157 68" stroke="#000000" strokeWidth="10" fill="none" strokeLinecap="round" />
            </g>

            {/* Large arc (3D effect) */}
            <g fill="none" stroke="url(#arcGradient1)" strokeWidth="9" strokeLinecap="round" filter="url(#shadow)">
              <path d="M 110 50 Q 140 20 170 50" />
            </g>

            {/* Small arc highlight (3D lighting) */}
            <g fill="none" stroke="#E8C5A0" strokeWidth="2.5" strokeLinecap="round" opacity="0.7">
              <path d="M 110 50 Q 140 20 170 50" />
            </g>

            {/* Medium arc */}
            <g fill="none" stroke="url(#arcGradient1)" strokeWidth="8" strokeLinecap="round" filter="url(#shadow)">
              <path d="M 120 65 Q 140 45 160 65" />
            </g>

            {/* Medium arc highlight */}
            <g fill="none" stroke="#E8C5A0" strokeWidth="2" strokeLinecap="round" opacity="0.6">
              <path d="M 120 65 Q 140 45 160 65" />
            </g>

            {/* Main ARTCI Text with 3D shadow effect */}
            <text
              x="140"
              y="118"
              textAnchor="middle"
              fontSize="78"
              fontWeight="900"
              fill="#1A1A1A"
              fontFamily="Arial, Helvetica, sans-serif"
              letterSpacing="3"
              filter="url(#shadow)"
            >
              ARTCI
            </text>

            {/* Text highlight (3D lighting effect) */}
            <text
              x="139"
              y="117"
              textAnchor="middle"
              fontSize="78"
              fontWeight="900"
              fill="url(#textGradient)"
              fontFamily="Arial, Helvetica, sans-serif"
              letterSpacing="3"
              opacity="0.9"
            >
              ARTCI
            </text>

            {/* Green line separator with 3D effect */}
            <line x1="35" y1="133" x2="245" y2="133" stroke="#22C55E" strokeWidth="5" filter="url(#shadow)" />
            
            {/* Green line highlight */}
            <line x1="35" y1="131" x2="245" y2="131" stroke="#4ADE80" strokeWidth="1.5" opacity="0.8" />
            
            {/* Inner shadow on green line */}
            <line x1="35" y1="135" x2="245" y2="135" stroke="#16A34A" strokeWidth="1.5" opacity="0.5" />
          </svg>
        </div>

        {/* Status Text */}
        <div className="slide-up text-gray-700 text-center space-y-2 mt-6">
          <p className="text-sm font-medium">Chargement de la plateforme...</p>
          <p className="text-xs text-gray-500">Gestion de Missions</p>
        </div>

        {/* Progress Bar Container */}
        <div className="w-64 mt-6">
          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div className="progress-bar h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"></div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="mt-4 text-gray-500 text-xs tracking-widest animate-pulse">
          INITIALISATION...
        </div>
      </div>
    </div>
  );
}