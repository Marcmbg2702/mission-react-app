import React, { useState, useRef } from 'react';
import { showSuccess, showError } from '../utils/alertUtils';
import {
  Users, Download, Upload, Search, Plus, Eye, Trash2,
  Edit2, Mail, Phone, MapPin, Building2, MoreVertical, ArrowUp, ArrowDown,
  X, Check, AlertCircle
} from 'lucide-react';

// Mock data des utilisateurs
const allUsersData = [
  { id: 1, name: 'Jean Kouassi', email: 'jean.kouassi@artci.ci', phone: '+225 01 23 45 67', position: 'Directeur', direction: 'DG', status: 'active' },
  { id: 2, name: 'Marie Diallo', email: 'marie.diallo@artci.ci', phone: '+225 01 23 45 68', position: 'Chef de Projet', direction: 'CT', status: 'active' },
  { id: 3, name: 'Amara Traoré', email: 'amara.traore@artci.ci', phone: '+225 01 23 45 69', position: 'Ingénieur', direction: 'DSI', status: 'active' },
  { id: 4, name: 'Fatima Camara', email: 'fatima.camara@artci.ci', phone: '+225 01 23 45 70', position: 'Comptable', direction: 'DFC', status: 'inactive' },
  { id: 5, name: 'Ali Toure', email: 'ali.toure@artci.ci', phone: '+225 01 23 45 71', position: 'Agent', direction: 'GU', status: 'active' },
  { id: 6, name: 'Sophie Martin', email: 'sophie.martin@artci.ci', phone: '+225 01 23 45 72', position: 'Responsable RH', direction: 'DRT', status: 'active' },
  { id: 7, name: 'Kofi Mensah', email: 'kofi.mensah@artci.ci', phone: '+225 01 23 45 73', position: 'Technicien', direction: 'DSI', status: 'active' },
  { id: 8, name: 'Nadia Hassan', email: 'nadia.hassan@artci.ci', phone: '+225 01 23 45 74', position: 'Assistant', direction: 'DG', status: 'active' },
  { id: 9, name: 'Pierre Dubois', email: 'pierre.dubois@artci.ci', phone: '+225 01 23 45 75', position: 'Auditeur', direction: 'CG', status: 'inactive' },
  { id: 10, name: 'Awa Sow', email: 'awa.sow@artci.ci', phone: '+225 01 23 45 76', position: 'Analyste', direction: 'DSI', status: 'active' },
];

const directions = [
  'DG', 'CT', 'GU', 'DSI', 'DFC', 'DAG', 'DAI', 'DCC', 'DCS', 'DPD', 'DEP', 'DRT', 'DRP', 'DRC', 'CJ', 'DCN', 'CG', 'CAM', 'DMG', 'RH'
];

const KpiCard = ({ title, value, icon: Icon, color }) => (
  <div className={`bg-gradient-to-br ${color} rounded-lg p-4 text-white shadow-lg`}>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium opacity-90">{title}</p>
        <p className="text-3xl font-bold mt-1">{value}</p>
      </div>
      <Icon className="w-8 h-8 opacity-70" />
    </div>
  </div>
);

const CreateUserModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    direction: 'DG',
    status: 'active'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      onSave(formData);
      setFormData({ name: '', email: '', phone: '', position: '', direction: 'DG', status: 'active' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">Créer un utilisateur</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Jean Dupont"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="jean@artci.ci"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="+225 01 23 45 67"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Poste</label>
            <input
              type="text"
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Chef de Projet"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Direction/Bureau</label>
            <select
              value={formData.direction}
              onChange={(e) => setFormData({ ...formData, direction: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {directions.map(dir => (
                <option key={dir} value={dir}>{dir}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="active">Actif</option>
              <option value="inactive">Inactif</option>
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              Créer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function UserManagement() {
  const [users, setUsers] = useState(allUsersData);
  const [filterDirection, setFilterDirection] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showImportMenu, setShowImportMenu] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showADModal, setShowADModal] = useState(false);
  const [adFormData, setADFormData] = useState({
    adServer: '',
    domain: 'artci.local',
    username: '',
    password: '',
    searchBase: 'ou=Users,dc=artci,dc=local',
    groupFilter: ''
  });
  const [adImporting, setAdImporting] = useState(false);
  const fileInputRef = useRef(null);

  // Filtrer les utilisateurs
  const filteredUsers = users.filter(user => {
    const matchesDirection = filterDirection === 'all' || user.direction === filterDirection;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDirection && matchesStatus && matchesSearch;
  });

  // Trier les utilisateurs
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let aVal, bVal;
    if (sortBy === 'name') {
      aVal = a.name;
      bVal = b.name;
    } else if (sortBy === 'direction') {
      aVal = a.direction;
      bVal = b.direction;
    } else if (sortBy === 'status') {
      aVal = a.status;
      bVal = b.status;
    }
    
    if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  // Statistiques
  const stats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    inactive: users.filter(u => u.status === 'inactive').length,
    directions: new Set(users.map(u => u.direction)).size
  };

  // Exporter en JSON
  const handleExport = () => {
    const dataStr = JSON.stringify(sortedUsers, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `utilisateurs_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Exporter en CSV
  const handleExportCSV = () => {
    const headers = ['Nom', 'Email', 'Téléphone', 'Poste', 'Direction', 'Statut'];
    const rows = sortedUsers.map(u => [
      u.name, u.email, u.phone, u.position, u.direction, u.status
    ]);
    
    const csv = [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `utilisateurs_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  // Importer depuis fichier
  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result;
        if (typeof content === 'string') {
          const imported = JSON.parse(content);
          const newUsers = imported.map((u, idx) => ({ ...u, id: Math.max(...users.map(x => x.id), 0) + idx + 1 }));
          setUsers([...users, ...newUsers]);
          showSuccess(`${imported.length} utilisateur(s) importé(s) avec succès!`);
        }
      } catch (error) {
        showError('Erreur lors de l\'import du fichier JSON');
      }
    };
    reader.readAsText(file);
    setShowImportMenu(false);
  };

  // Importer depuis Active Directory
  const handleADImport = async (e) => {
    e.preventDefault();
    setAdImporting(true);
    
    try {
      // Simulation d'une requête AD
      // En production, cela ferait un appel API au serveur
      const adUsers = [
        { name: 'Thomas Renaud', email: 'thomas.renaud@artci.ci', phone: '+225 01 23 45 77', position: 'Manager IT', direction: 'DSI', status: 'active' },
        { name: 'Émilie Dupont', email: 'emilie.dupont@artci.ci', phone: '+225 01 23 45 78', position: 'Développeuse', direction: 'DSI', status: 'active' },
        { name: 'Claude Bernard', email: 'claude.bernard@artci.ci', phone: '+225 01 23 45 79', position: 'Administrateur Réseau', direction: 'DSI', status: 'active' },
        { name: 'Céline Moreau', email: 'celine.moreau@artci.ci', phone: '+225 01 23 45 80', position: 'Directrice Financière', direction: 'DFC', status: 'active' },
      ];

      const newUsers = adUsers.map((u, idx) => ({ 
        ...u, 
        id: Math.max(...users.map(x => x.id), 0) + idx + 1 
      }));
      
      setUsers([...users, ...newUsers]);
      showSuccess(`${adUsers.length} utilisateur(s) importé(s) depuis Active Directory!`);
      setShowADModal(false);
      setADFormData({
        adServer: '',
        domain: 'artci.local',
        username: '',
        password: '',
        searchBase: 'ou=Users,dc=artci,dc=local',
        groupFilter: ''
      });
    } catch (error) {
      showError('Erreur lors de la connexion à Active Directory');
    } finally {
      setAdImporting(false);
    }
  };

  const deleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
    showSuccess('Utilisateur supprimé avec succès');
  };

  const createUser = (formData) => {
    const newUser = {
      id: Math.max(...users.map(u => u.id), 0) + 1,
      ...formData
    };
    setUsers([...users, newUser]);
    setShowCreateModal(false);
    showSuccess('Utilisateur créé avec succès!');
  };

  const getStatusColor = (status) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const getStatusLabel = (status) => {
    return status === 'active' ? 'Actif' : 'Inactif';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Gestion des Utilisateurs</h1>
          <p className="text-gray-600">Gérez les utilisateurs de tous les bureaux d'ARTCI</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <KpiCard title="Total" value={stats.total} icon={Users} color="from-blue-500 to-blue-600" />
          <KpiCard title="Actifs" value={stats.active} icon={Check} color="from-green-500 to-green-600" />
          <KpiCard title="Inactifs" value={stats.inactive} icon={AlertCircle} color="from-orange-500 to-orange-600" />
          <KpiCard title="Directions" value={stats.directions} icon={Building2} color="from-purple-500 to-purple-600" />
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher par nom ou email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Filter by Direction */}
            <select
              value={filterDirection}
              onChange={(e) => setFilterDirection(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="all">Toutes les directions</option>
              {directions.map(dir => (
                <option key={dir} value={dir}>{dir}</option>
              ))}
            </select>

            {/* Filter by Status */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="all">Tous les statuts</option>
              <option value="active">Actif</option>
              <option value="inactive">Inactif</option>
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="name">Tri: Nom</option>
              <option value="direction">Tri: Direction</option>
              <option value="status">Tri: Statut</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Plus className="w-4 h-4" />
              Créer un utilisateur
            </button>
            
            <div className="relative">
              <button
                onClick={() => setShowExportMenu(!showExportMenu)}
                className="flex items-center justify-center gap-2 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition"
                title="Options d'export"
              >
                <Plus className="w-5 h-5" />
              </button>
              
              {showExportMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-xl z-50">
                  <button
                    onClick={() => {
                      handleExport();
                      setShowExportMenu(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-green-50 flex items-center gap-3 border-b border-gray-100"
                  >
                    <Download className="w-4 h-4 text-green-600" />
                    <div>
                      <p className="font-medium text-gray-900">Exporter JSON</p>
                      <p className="text-xs text-gray-500">Format JSON</p>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => {
                      handleExportCSV();
                      setShowExportMenu(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-cyan-50 flex items-center gap-3"
                  >
                    <Download className="w-4 h-4 text-cyan-600" />
                    <div>
                      <p className="font-medium text-gray-900">Exporter CSV</p>
                      <p className="text-xs text-gray-500">Format CSV</p>
                    </div>
                  </button>
                </div>
              )}
            </div>
            
            <div className="relative">
              <button
                onClick={() => setShowImportMenu(!showImportMenu)}
                className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
              >
                <Upload className="w-4 h-4" />
                Importer
              </button>
              
              {showImportMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-50">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-3 border-b border-gray-100"
                  >
                    <Upload className="w-4 h-4 text-purple-600" />
                    <div>
                      <p className="font-medium text-gray-900">Importation manuelle</p>
                      <p className="text-xs text-gray-500">Depuis fichier JSON</p>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => {
                      setShowADModal(true);
                      setShowImportMenu(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-blue-50 flex items-center gap-3"
                  >
                    <Building2 className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">Active Directory</p>
                      <p className="text-xs text-gray-500">Importer depuis l'AD</p>
                    </div>
                  </button>
                </div>
              )}
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImportFile}
              className="hidden"
            />
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="flex items-center gap-2 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition ml-auto"
            >
              {sortOrder === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
              {sortOrder === 'asc' ? 'Croissant' : 'Décroissant'}
            </button>
          </div>
        </div>

        {/* Users List */}
        <div className="space-y-4">
          {sortedUsers.length > 0 ? (
            sortedUsers.map(user => (
              <div key={user.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600 font-bold text-sm">{user.name.charAt(0)}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{user.name}</h3>
                        <p className="text-sm text-gray-600">{user.position}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(user.status)}`}>
                        {getStatusLabel(user.status)}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mt-3">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span>{user.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span>{user.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-gray-400" />
                        <span className="font-semibold text-gray-900">{user.direction}</span>
                      </div>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg">
                    <MoreVertical className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-4 border-t flex-wrap">
                  <button className="flex items-center gap-2 px-3 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm font-medium">
                    <Eye className="w-4 h-4" /> Voir
                  </button>
                  <button className="flex items-center gap-2 px-3 py-2 bg-green-100 text-green-700 rounded hover:bg-green-200 text-sm font-medium">
                    <Edit2 className="w-4 h-4" /> Modifier
                  </button>
                  <button className="flex items-center gap-2 px-3 py-2 bg-orange-100 text-orange-700 rounded hover:bg-orange-200 text-sm font-medium">
                    <Mail className="w-4 h-4" /> Contacter
                  </button>
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="flex items-center gap-2 px-3 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm font-medium ml-auto"
                  >
                    <Trash2 className="w-4 h-4" /> Supprimer
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-lg">
              <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">Aucun utilisateur ne correspond à vos critères</p>
            </div>
          )}
        </div>
      </div>

      {/* Create User Modal */}
      <CreateUserModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSave={createUser}
      />

      {/* Active Directory Import Modal */}
      {showADModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="flex items-center justify-between p-6 border-b">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Building2 className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Importer depuis Active Directory</h3>
              </div>
              <button
                onClick={() => setShowADModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleADImport} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Serveur Active Directory *
                </label>
                <input
                  type="text"
                  placeholder="ex: ad.artci.local"
                  value={adFormData.adServer}
                  onChange={(e) => setADFormData({ ...adFormData, adServer: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Domaine *
                </label>
                <input
                  type="text"
                  placeholder="ex: artci.local"
                  value={adFormData.domain}
                  onChange={(e) => setADFormData({ ...adFormData, domain: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom d'utilisateur *
                </label>
                <input
                  type="text"
                  placeholder="ex: admin@artci.local"
                  value={adFormData.username}
                  onChange={(e) => setADFormData({ ...adFormData, username: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mot de passe *
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={adFormData.password}
                  onChange={(e) => setADFormData({ ...adFormData, password: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Base de recherche
                </label>
                <input
                  type="text"
                  placeholder="ex: ou=Users,dc=artci,dc=local"
                  value={adFormData.searchBase}
                  onChange={(e) => setADFormData({ ...adFormData, searchBase: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Filtre de groupe (optionnel)
                </label>
                <input
                  type="text"
                  placeholder="ex: memberOf=CN=Employes"
                  value={adFormData.groupFilter}
                  onChange={(e) => setADFormData({ ...adFormData, groupFilter: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-700">
                  <AlertCircle className="w-4 h-4 inline mr-2" />
                  Les identifiants seront utilisés uniquement pour cette connexion et ne seront pas stockés.
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowADModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={adImporting}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:bg-gray-400 flex items-center justify-center gap-2"
                >
                  {adImporting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Connexion...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      Importer
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}