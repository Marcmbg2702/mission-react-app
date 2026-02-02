import React, { useState } from 'react';
import {
  Users, Search, Mail, Phone, MapPin, Building2, Eye, MoreVertical
} from 'lucide-react';

const UserDirectories = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDirection, setFilterDirection] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);

  // Mock data
  const users = [
    { id: 1, name: 'Jean Kouassi', email: 'jean.kouassi@artci.ci', phone: '+225 01 23 45 67', position: 'Directeur', direction: 'DG', status: 'active' },
    { id: 2, name: 'Marie Diallo', email: 'marie.diallo@artci.ci', phone: '+225 01 23 45 68', position: 'Chef de Projet', direction: 'CT', status: 'active' },
    { id: 3, name: 'Amara Traoré', email: 'amara.traore@artci.ci', phone: '+225 01 23 45 69', position: 'Ingénieur', direction: 'DSI', status: 'active' },
    { id: 4, name: 'Fatima Camara', email: 'fatima.camara@artci.ci', phone: '+225 01 23 45 70', position: 'Comptable', direction: 'DFC', status: 'inactive' },
    { id: 5, name: 'Ali Toure', email: 'ali.toure@artci.ci', phone: '+225 01 23 45 71', position: 'Agent', direction: 'GU', status: 'active' },
    { id: 6, name: 'Sophie Martin', email: 'sophie.martin@artci.ci', phone: '+225 01 23 45 72', position: 'Responsable RH', direction: 'DRT', status: 'active' },
  ];

  const directions = ['DG', 'CT', 'GU', 'DSI', 'DFC', 'DAG', 'DAI', 'DCC', 'DCS', 'DPD', 'DEP', 'DRT', 'DRP', 'DRC', 'CJ', 'DCN', 'CG', 'CAM', 'DMG', 'RH'];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDirection = filterDirection === 'all' || user.direction === filterDirection;
    return matchesSearch && matchesDirection;
  });

  const getStatusBadge = (status) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-800'
      : 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Annuaire</h1>
        <p className="text-gray-600 mt-2">Consultez les informations des collaborateurs</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par nom ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Direction Filter */}
          <select
            value={filterDirection}
            onChange={(e) => setFilterDirection(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Toutes les directions</option>
            {directions.map(dir => (
              <option key={dir} value={dir}>{dir}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredUsers.map(user => (
          <div
            key={user.id}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-5"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
                <p className="text-sm text-gray-500">{user.position}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(user.status)}`}>
                {user.status === 'active' ? 'Actif' : 'Inactif'}
              </span>
            </div>

            {/* Info */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4 text-gray-400" />
                <a href={`mailto:${user.email}`} className="hover:text-blue-600">
                  {user.email}
                </a>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4 text-gray-400" />
                {user.phone}
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Building2 className="w-4 h-4 text-gray-400" />
                {user.direction}
              </div>
            </div>

            {/* Direction Badge */}
            <div className="pt-4 border-t border-gray-100">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                {user.direction}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Aucun utilisateur trouvé</p>
        </div>
      )}
    </div>
  );
};

export default UserDirectories;
