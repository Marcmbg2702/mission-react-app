import React from 'react';
import { LogOut, User, Settings, HelpCircle } from 'lucide-react';
import { showInfo } from '../utils/alertUtils';

function UserProfileMenu({ user, onLogout, onClose }) {
  return (
    <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-[70]">
      {/* User Info Header */}
      <div className="px-4 py-3 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center gap-3 mb-3">
          <img 
            src={user?.avatar} 
            alt={user?.name}
            className="w-10 h-10 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{user?.name}</p>
            <p className="text-xs text-gray-600 truncate">{user?.email}</p>
          </div>
        </div>
        <div className="text-xs">
          <p className="text-gray-600">
            <span className="font-medium">Direction:</span> {user?.direction}
          </p>
          <p className="text-gray-600 capitalize mt-1">
            <span className="font-medium">Rôle:</span> {user?.role}
          </p>
        </div>
      </div>

      {/* Menu Items */}
      <button 
        onClick={() => {
          showInfo('Gestion du profil utilisateur - En cours de développement');
          onClose();
        }}
        className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700 flex items-center gap-3 group"
      >
        <User className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
        <span>Mon profil</span>
      </button>

      <button 
        onClick={() => {
          showInfo('Paramétres du profil - En cours de développement');
          onClose();
        }}
        className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700 flex items-center gap-3 group"
      >
        <Settings className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
        <span>Paramétrages</span>
      </button>

      <button 
        onClick={() => {
          showInfo('Besoin d\'aide? Consultez la documentation');
          onClose();
        }}
        className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700 flex items-center gap-3 group"
      >
        <HelpCircle className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
        <span>Aide</span>
      </button>

      {/* Logout Button */}
      <div className="border-t border-gray-100 mt-2 pt-2">
        <button 
          onClick={onLogout}
          className="w-full text-left px-4 py-2 hover:bg-red-50 text-sm text-red-700 font-medium flex items-center gap-3 group"
        >
          <LogOut className="w-4 h-4 group-hover:text-red-800" />
          <span>Déconnexion</span>
        </button>
      </div>
    </div>
  );
}

export default UserProfileMenu;
