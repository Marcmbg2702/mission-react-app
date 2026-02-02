import React, { useState } from 'react';
import { TrendingUp, AlertCircle, CheckCircle, Clock, Filter, Search, Eye, Download, MoreVertical, ArrowUp, ArrowDown } from 'lucide-react';

export default function FollowupPage() {
  const [activeTab, setActiveTab] = useState('missions'); // missions, formations, congés
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('desc');

  // Mock data for mission followups
  const missionFollowups = [
    { id: 1, title: 'Audit DNS', status: 'En cours', progress: 75, startDate: '2024-11-15', endDate: '2025-01-15', responsible: 'M. Koné', daysLeft: 31 },
    { id: 2, title: 'Certificat SSL', status: 'Complété', progress: 100, startDate: '2024-10-01', endDate: '2024-12-10', responsible: 'Mme Diallo', daysLeft: 0 },
    { id: 3, title: 'Infrarouge IoT', status: 'En retard', progress: 45, startDate: '2024-10-15', endDate: '2024-12-20', responsible: 'M. Traoré', daysLeft: -5 },
    { id: 4, title: 'Sécurité réseau', status: 'Planifié', progress: 10, startDate: '2025-01-10', endDate: '2025-03-10', responsible: 'M. Sy', daysLeft: 26 },
    { id: 5, title: 'Base de données', status: 'En cours', progress: 60, startDate: '2024-11-20', endDate: '2025-02-20', responsible: 'Mme Bah', daysLeft: 67 },
  ];

  // Mock data for formation followups
  const formationFollowups = [
    { id: 1, title: 'Cybersécurité avancée', status: 'En cours', progress: 80, participants: 15, instructor: 'Dr. Camara', endDate: '2025-01-30' },
    { id: 2, title: 'Python pour DevOps', status: 'Complétée', progress: 100, participants: 22, instructor: 'Ing. Sow', endDate: '2024-12-15' },
    { id: 3, title: 'Gestion agile', status: 'En cours', progress: 50, participants: 18, instructor: 'M. Gueye', endDate: '2025-02-28' },
    { id: 4, title: 'Cloud AWS', status: 'Planifiée', progress: 0, participants: 20, instructor: 'Dr. Konate', endDate: '2025-03-15' },
  ];

  // Mock data for holiday followups
  const holidayFollowups = [
    { id: 1, name: 'Amadou Kone', type: 'Congé', days: 15, status: 'Approuvé', startDate: '2025-01-06', endDate: '2025-01-20', direction: 'DSI' },
    { id: 2, name: 'Faïmata Diallo', type: 'Congé', days: 7, status: 'En attente', startDate: '2025-01-15', endDate: '2025-01-22', direction: 'DFC' },
    { id: 3, name: 'Moussa Traoré', type: 'Congé', days: 10, status: 'Approuvé', startDate: '2025-02-01', endDate: '2025-02-10', direction: 'RH' },
    { id: 4, name: 'Aïssa Sy', type: 'Arrêt maladie', days: 3, status: 'Approuvé', startDate: '2024-12-20', endDate: '2024-12-23', direction: 'DAG' },
    { id: 5, name: 'Hawa Bah', type: 'Congé', days: 5, status: 'En attente', startDate: '2025-01-27', endDate: '2025-02-01', direction: 'DCC' },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Complété':
      case 'Approuvé':
        return 'bg-green-100 text-green-800';
      case 'En cours':
        return 'bg-blue-100 text-blue-800';
      case 'En retard':
      case 'Rejeté':
        return 'bg-red-100 text-red-800';
      case 'Planifié':
      case 'Planifiée':
        return 'bg-yellow-100 text-yellow-800';
      case 'En attente':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressColor = (progress) => {
    if (progress >= 75) return 'bg-green-500';
    if (progress >= 50) return 'bg-blue-500';
    if (progress >= 25) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // Filter and search logic
  const filterFollowups = (data, searchField = 'title') => {
    let filtered = data;
    
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item[searchField]?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.responsible?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(item => item.status === statusFilter);
    }

    return filtered;
  };

  const renderMissionFollowups = () => {
    const filtered = filterFollowups(missionFollowups);
    
    return (
      <div className="space-y-4">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Total</p>
                <p className="text-2xl font-bold text-blue-900">{missionFollowups.length}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Complétées</p>
                <p className="text-2xl font-bold text-green-900">{missionFollowups.filter(m => m.status === 'Complété').length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-100 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">En cours</p>
                <p className="text-2xl font-bold text-blue-900">{missionFollowups.filter(m => m.status === 'En cours').length}</p>
              </div>
              <Clock className="w-8 h-8 text-blue-400" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4 border border-red-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600 font-medium">En retard</p>
                <p className="text-2xl font-bold text-red-900">{missionFollowups.filter(m => m.status === 'En retard').length}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-400" />
            </div>
          </div>
        </div>

        {/* Mission Cards */}
        <div className="space-y-3">
          {filtered.map((mission) => (
            <div key={mission.id} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{mission.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">Responsable: {mission.responsible}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(mission.status)}`}>
                  {mission.status}
                </span>
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Progression</span>
                  <span className="font-semibold">{mission.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${getProgressColor(mission.progress)}`}
                    style={{ width: `${mission.progress}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs text-gray-600 mb-3">
                <div>
                  <p className="text-gray-500">Début</p>
                  <p className="font-medium">{mission.startDate}</p>
                </div>
                <div>
                  <p className="text-gray-500">Fin prévue</p>
                  <p className="font-medium">{mission.endDate}</p>
                </div>
                <div>
                  <p className="text-gray-500">Jours restants</p>
                  <p className={`font-medium ${mission.daysLeft < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {mission.daysLeft < 0 ? `${mission.daysLeft}` : `+${mission.daysLeft}`}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded transition-colors flex items-center justify-center gap-1">
                  <Eye className="w-4 h-4" /> Détails
                </button>
                <button className="flex-1 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded transition-colors flex items-center justify-center gap-1">
                  <Download className="w-4 h-4" /> Rapport
                </button>
                <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderFormationFollowups = () => {
    const filtered = filterFollowups(formationFollowups, 'title');
    
    return (
      <div className="space-y-4">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Total formations</p>
                <p className="text-2xl font-bold text-purple-900">{formationFollowups.length}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-400" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Complétées</p>
                <p className="text-2xl font-bold text-green-900">{formationFollowups.filter(f => f.status === 'Complétée').length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Participants total</p>
                <p className="text-2xl font-bold text-blue-900">{formationFollowups.reduce((sum, f) => sum + f.participants, 0)}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-400" />
            </div>
          </div>
        </div>

        {/* Formation Cards */}
        <div className="space-y-3">
          {filtered.map((formation) => (
            <div key={formation.id} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{formation.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">Formateur: {formation.instructor}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(formation.status)}`}>
                  {formation.status}
                </span>
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Progression</span>
                  <span className="font-semibold">{formation.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${getProgressColor(formation.progress)}`}
                    style={{ width: `${formation.progress}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-3">
                <div>
                  <p className="text-gray-500">Participants</p>
                  <p className="font-medium">{formation.participants}</p>
                </div>
                <div>
                  <p className="text-gray-500">Date de fin</p>
                  <p className="font-medium">{formation.endDate}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded transition-colors flex items-center justify-center gap-1">
                  <Eye className="w-4 h-4" /> Détails
                </button>
                <button className="flex-1 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded transition-colors flex items-center justify-center gap-1">
                  <Download className="w-4 h-4" /> Certificats
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderHolidayFollowups = () => {
    const filtered = filterFollowups(holidayFollowups, 'name');
    
    return (
      <div className="space-y-4">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg p-4 border border-indigo-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-indigo-600 font-medium">Total demandes</p>
                <p className="text-2xl font-bold text-indigo-900">{holidayFollowups.length}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-indigo-400" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Approuvées</p>
                <p className="text-2xl font-bold text-green-900">{holidayFollowups.filter(h => h.status === 'Approuvé').length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 font-medium">En attente</p>
                <p className="text-2xl font-bold text-orange-900">{holidayFollowups.filter(h => h.status === 'En attente').length}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-400" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Jours total</p>
                <p className="text-2xl font-bold text-blue-900">{holidayFollowups.reduce((sum, h) => sum + h.days, 0)}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-400" />
            </div>
          </div>
        </div>

        {/* Holiday Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Employé</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Type</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Jours</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Direction</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Période</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Statut</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filtered.map((holiday) => (
                <tr key={holiday.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{holiday.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{holiday.type}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">{holiday.days}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{holiday.direction}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {holiday.startDate} - {holiday.endDate}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(holiday.status)}`}>
                      {holiday.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <button className="text-blue-600 hover:text-blue-800 font-medium">
                      Voir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Suivis</h1>
          <p className="text-gray-600">Suivez l'avancement des missions, formations et congés</p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="all">Tous les statuts</option>
              <option value="En cours">En cours</option>
              <option value="Complété">Complété</option>
              <option value="En retard">En retard</option>
              <option value="Planifié">Planifié</option>
            </select>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg border border-gray-200 mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('missions')}
              className={`flex-1 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'missions'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Missions
            </button>
            <button
              onClick={() => setActiveTab('formations')}
              className={`flex-1 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'formations'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Formations
            </button>
            <button
              onClick={() => setActiveTab('congés')}
              className={`flex-1 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'congés'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Congés
            </button>
          </div>

          <div className="p-6">
            {activeTab === 'missions' && renderMissionFollowups()}
            {activeTab === 'formations' && renderFormationFollowups()}
            {activeTab === 'congés' && renderHolidayFollowups()}
          </div>
        </div>
      </div>
    </div>
  );
}
