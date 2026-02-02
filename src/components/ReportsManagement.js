import React, { useState, useRef } from 'react';
import { showSuccess, showError } from '../utils/alertUtils';
import {
  FileText, Download, Upload, Search, Plus, Eye, Trash2,
  Calendar, TrendingUp, AlertCircle, CheckCircle, Clock,
  Share2, Printer, MoreVertical, ArrowUp, ArrowDown, List, Grid3x3, LayoutGrid, Settings
} from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';

// Mock data pour tous les rapports
const allReportsData = [
  // Missions
  { id: 1, type: 'mission', name: 'Audit Qualité', agent: 'Jean Kouassi', date: '2024-12-15', status: 'completed', successRate: 95, department: 'Direction Technique' },
  { id: 2, type: 'mission', name: 'Formation Agents', agent: 'Marie Diallo', date: '2024-12-10', status: 'completed', successRate: 88, department: 'Direction Opérations' },
  { id: 3, type: 'mission', name: 'Inspection Infrastructure', agent: 'Amara Traoré', date: '2024-12-30', status: 'pending', successRate: 0, department: 'Direction Technique' },
  // Mensuels
  { id: 4, type: 'monthly', name: 'Rapport Décembre 2024', period: '12/2024', status: 'submitted', department: 'Direction Technique', observations: 'Bonne performance' },
  { id: 5, type: 'monthly', name: 'Rapport Novembre 2024', period: '11/2024', status: 'submitted', department: 'Direction Opérations', observations: 'Défis RH' },
  { id: 6, type: 'monthly', name: 'Rapport Octobre 2024', period: '10/2024', status: 'approved', department: 'DSI', observations: 'Excellents résultats' },
  // Annuels
  { id: 7, type: 'annual', name: 'Rapport Annuel 2024', year: '2024', status: 'in_progress', department: 'DG', totalMissions: 45, completedMissions: 38 },
  { id: 8, type: 'annual', name: 'Rapport Annuel 2023', year: '2023', status: 'approved', department: 'DG', totalMissions: 52, completedMissions: 50 },
  // Spéciaux
  { id: 9, type: 'special', name: 'Audit de Conformité', priority: 'haute', status: 'approved', createdBy: 'Alice Johnson', findings: 12 },
  { id: 10, type: 'special', name: 'Évaluation Impact', priority: 'moyenne', status: 'in_review', createdBy: 'Bob Wilson', findings: 8 },
  { id: 11, type: 'special', name: 'Inspection Spéciale', priority: 'critique', status: 'approved', createdBy: 'Charlie Davis', findings: 15 }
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

export default function ReportsManagement() {
  const [reports, setReports] = useState(allReportsData);
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [viewMode, setViewMode] = useState('list');
  const [showViewMenu, setShowViewMenu] = useState(false);
  const fileInputRef = useRef(null);

  // Filtrer les rapports
  const filteredReports = reports.filter(report => {
    const matchesType = filterType === 'all' || report.type === filterType;
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus;
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesStatus && matchesSearch;
  });

  // Trier les rapports
  const sortedReports = [...filteredReports].sort((a, b) => {
    let aVal, bVal;
    if (sortBy === 'date') {
      aVal = new Date(a.date || a.period || a.year || 0);
      bVal = new Date(b.date || b.period || b.year || 0);
    } else if (sortBy === 'name') {
      aVal = a.name;
      bVal = b.name;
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
    total: reports.length,
    missions: reports.filter(r => r.type === 'mission').length,
    monthly: reports.filter(r => r.type === 'monthly').length,
    annual: reports.filter(r => r.type === 'annual').length,
    special: reports.filter(r => r.type === 'special').length,
    approved: reports.filter(r => r.status === 'approved').length,
  };

  // Exporter en JSON
  const handleExport = () => {
    const dataStr = JSON.stringify(sortedReports, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rapports_${format(new Date(), 'dd-MM-yyyy', { locale: fr })}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Exporter en CSV
  const handleExportCSV = () => {
    const headers = ['Nom', 'Type', 'Statut', 'Date', 'Département'];
    const rows = sortedReports.map(r => [
      r.name,
      r.type,
      r.status,
      r.date || r.period || r.year || 'N/A',
      r.department || 'N/A'
    ]);
    
    const csv = [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `rapports_${format(new Date(), 'dd-MM-yyyy', { locale: fr })}.csv`;
    link.click();
  };

  // Importer depuis fichier
  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result;
        if (typeof content === 'string') {
          const imported = JSON.parse(content);
          setReports([...reports, ...imported]);
          showSuccess(`${imported.length} rapport(s) importé(s) avec succès!`);
        }
      } catch (error) {
        showError('Erreur lors de l\'import du fichier JSON');
      }
    };
    reader.readAsText(file);
  };

  const deleteReport = (id) => {
    setReports(reports.filter(r => r.id !== id));
    showSuccess('Rapport supprimé avec succès');
  };

  const getTypeLabel = (type) => {
    const labels = { mission: 'Mission', monthly: 'Mensuel', annual: 'Annuel', special: 'Spécial' };
    return labels[type] || type;
  };

  const getTypeColor = (type) => {
    const colors = {
      mission: 'bg-blue-100 text-blue-800',
      monthly: 'bg-green-100 text-green-800',
      annual: 'bg-purple-100 text-purple-800',
      special: 'bg-orange-100 text-orange-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    const colors = {
      approved: 'bg-green-100 text-green-800',
      completed: 'bg-green-100 text-green-800',
      submitted: 'bg-blue-100 text-blue-800',
      in_review: 'bg-yellow-100 text-yellow-800',
      in_progress: 'bg-yellow-100 text-yellow-800',
      pending: 'bg-orange-100 text-orange-800',
      rejected: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusLabel = (status) => {
    const labels = {
      approved: 'Approuvé',
      completed: 'Complété',
      submitted: 'Soumis',
      in_review: 'En révision',
      in_progress: 'En cours',
      pending: 'En attente',
      rejected: 'Rejeté'
    };
    return labels[status] || status;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Gestion des Rapports</h1>
          <p className="text-gray-600">Consultez, gérez, importez et exportez tous vos rapports</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <KpiCard title="Total" value={stats.total} icon={FileText} color="from-blue-500 to-blue-600" />
          <KpiCard title="Missions" value={stats.missions} icon={Calendar} color="from-cyan-500 to-cyan-600" />
          <KpiCard title="Mensuels" value={stats.monthly} icon={TrendingUp} color="from-green-500 to-green-600" />
          <KpiCard title="Annuels" value={stats.annual} icon={FileText} color="from-purple-500 to-purple-600" />
          <KpiCard title="Spéciaux" value={stats.special} icon={AlertCircle} color="from-orange-500 to-orange-600" />
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un rapport..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Filter by Type */}
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="all">Tous les types</option>
              <option value="mission">Missions</option>
              <option value="monthly">Mensuels</option>
              <option value="annual">Annuels</option>
              <option value="special">Spéciaux</option>
            </select>

            {/* Filter by Status */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="all">Tous les statuts</option>
              <option value="approved">Approuvé</option>
              <option value="submitted">Soumis</option>
              <option value="in_progress">En cours</option>
              <option value="pending">En attente</option>
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="date">Tri: Date</option>
              <option value="name">Tri: Nom</option>
              <option value="status">Tri: Statut</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Download className="w-4 h-4" />
              Exporter JSON
            </button>
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              <Download className="w-4 h-4" />
              Exporter CSV
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
            >
              <Upload className="w-4 h-4" />
              Importer
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="flex items-center gap-2 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition"
            >
              {sortOrder === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
              {sortOrder === 'asc' ? 'Croissant' : 'Décroissant'}
            </button>

            {/* View Mode Dropdown */}
            <div className="relative ml-auto">
              <button
                onClick={() => setShowViewMenu(!showViewMenu)}
                className="flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
              >
                <Settings className="w-4 h-4" />
                Afficher
              </button>
              {showViewMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                  <div className="p-2 space-y-1">
                    <button
                      onClick={() => {
                        setViewMode('list');
                        setShowViewMenu(false);
                      }}
                      className={`w-full flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-50 ${
                        viewMode === 'list' ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      <List className="w-4 h-4" />
                      Liste
                    </button>
                    <button
                      onClick={() => {
                        setViewMode('grid');
                        setShowViewMenu(false);
                      }}
                      className={`w-full flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-50 ${
                        viewMode === 'grid' ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      <Grid3x3 className="w-4 h-4" />
                      Mosaïques
                    </button>
                    <button
                      onClick={() => {
                        setViewMode('compact');
                        setShowViewMenu(false);
                      }}
                      className={`w-full flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-50 ${
                        viewMode === 'compact' ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      <LayoutGrid className="w-4 h-4" />
                      Compacte
                    </button>
                    <button
                      onClick={() => {
                        setViewMode('detailed');
                        setShowViewMenu(false);
                      }}
                      className={`w-full flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-50 ${
                        viewMode === 'detailed' ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      <Eye className="w-4 h-4" />
                      Détails
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reports List */}
        <div className="space-y-4">
          {sortedReports.length > 0 ? (
            viewMode === 'list' ? (
              // Vue Liste
              sortedReports.map(report => (
                <div key={report.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{report.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(report.type)}`}>
                          {getTypeLabel(report.type)}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(report.status)}`}>
                          {getStatusLabel(report.status)}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        {report.agent && <span>👤 {report.agent}</span>}
                        {report.createdBy && <span>👤 {report.createdBy}</span>}
                        {report.department && <span>🏢 {report.department}</span>}
                        {report.date && <span>📅 {format(parseISO(report.date), 'dd MMM yyyy', { locale: fr })}</span>}
                        {report.period && <span>📅 Période: {report.period}</span>}
                        {report.year && <span>📅 Année: {report.year}</span>}
                        {report.successRate !== undefined && <span>📊 Taux: {report.successRate}%</span>}
                        {report.totalMissions && <span>📋 {report.completedMissions}/{report.totalMissions} missions</span>}
                        {report.findings && <span>🔍 {report.findings} constatations</span>}
                        {report.priority && <span>⚡ Priorité: {report.priority}</span>}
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
                      <Download className="w-4 h-4" /> Télécharger
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 text-sm font-medium">
                      <Printer className="w-4 h-4" /> Imprimer
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-orange-100 text-orange-700 rounded hover:bg-orange-200 text-sm font-medium">
                      <Share2 className="w-4 h-4" /> Partager
                    </button>
                    <button
                      onClick={() => deleteReport(report.id)}
                      className="flex items-center gap-2 px-3 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm font-medium ml-auto"
                    >
                      <Trash2 className="w-4 h-4" /> Supprimer
                    </button>
                  </div>
                </div>
              ))
            ) : viewMode === 'grid' ? (
              // Vue Mosaïques
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sortedReports.map(report => (
                  <div key={report.id} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-bold text-gray-900 flex-1 pr-2">{report.name}</h3>
                        <MoreVertical className="w-4 h-4 text-gray-500 flex-shrink-0" />
                      </div>
                      <div className="flex gap-2 mb-4">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getTypeColor(report.type)}`}>
                          {getTypeLabel(report.type)}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(report.status)}`}>
                          {getStatusLabel(report.status)}
                        </span>
                      </div>
                      <div className="text-xs text-gray-600 space-y-1 mb-4">
                        {report.agent && <div>👤 {report.agent}</div>}
                        {report.createdBy && <div>👤 {report.createdBy}</div>}
                        {report.department && <div>🏢 {report.department}</div>}
                        {report.successRate !== undefined && <div>📊 {report.successRate}%</div>}
                      </div>
                      <div className="flex gap-2">
                        <button className="flex-1 px-2 py-2 bg-blue-100 text-blue-700 rounded text-xs font-medium hover:bg-blue-200">
                          <Eye className="w-3 h-3 inline mr-1" /> Voir
                        </button>
                        <button className="flex-1 px-2 py-2 bg-green-100 text-green-700 rounded text-xs font-medium hover:bg-green-200">
                          <Download className="w-3 h-3 inline mr-1" /> DL
                        </button>
                        <button
                          onClick={() => deleteReport(report.id)}
                          className="flex-1 px-2 py-2 bg-red-100 text-red-700 rounded text-xs font-medium hover:bg-red-200"
                        >
                          <Trash2 className="w-3 h-3 inline mr-1" /> Sup
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : viewMode === 'compact' ? (
              // Vue Compacte
              <div className="bg-white rounded-lg shadow overflow-hidden">
                {sortedReports.map((report, idx) => (
                  <div key={report.id} className={`flex items-center justify-between p-4 ${idx !== sortedReports.length - 1 ? 'border-b' : ''} hover:bg-gray-50`}>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900 truncate">{report.name}</p>
                          <p className="text-xs text-gray-500">{report.department || 'N/A'}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold whitespace-nowrap ${getTypeColor(report.type)}`}>
                        {getTypeLabel(report.type)}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs font-semibold whitespace-nowrap ${getStatusColor(report.status)}`}>
                        {getStatusLabel(report.status)}
                      </span>
                      <button className="p-1 hover:bg-gray-200 rounded">
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button
                        onClick={() => deleteReport(report.id)}
                        className="p-1 hover:bg-red-100 rounded"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Vue Détails
              <div className="bg-white rounded-lg shadow overflow-hidden">
                {sortedReports.map((report, idx) => (
                  <div key={report.id} className={`p-6 ${idx !== sortedReports.length - 1 ? 'border-b' : ''} hover:bg-blue-50 transition`}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{report.name}</h3>
                        <div className="flex gap-2 mb-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(report.type)}`}>
                            {getTypeLabel(report.type)}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(report.status)}`}>
                            {getStatusLabel(report.status)}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-2 text-sm">
                        {report.agent && <p><strong>Agent:</strong> {report.agent}</p>}
                        {report.createdBy && <p><strong>Créé par:</strong> {report.createdBy}</p>}
                        {report.department && <p><strong>Département:</strong> {report.department}</p>}
                        {report.date && <p><strong>Date:</strong> {format(parseISO(report.date), 'dd MMM yyyy', { locale: fr })}</p>}
                      </div>
                      <div className="space-y-2 text-sm">
                        {report.successRate !== undefined && <p><strong>Taux de succès:</strong> {report.successRate}%</p>}
                        {report.totalMissions && <p><strong>Missions:</strong> {report.completedMissions}/{report.totalMissions}</p>}
                        {report.findings && <p><strong>Constatations:</strong> {report.findings}</p>}
                        {report.priority && <p><strong>Priorité:</strong> {report.priority}</p>}
                      </div>
                    </div>
                    <div className="flex gap-2 pt-4 mt-4 border-t">
                      <button className="flex items-center gap-2 px-3 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm font-medium">
                        <Eye className="w-4 h-4" /> Voir
                      </button>
                      <button className="flex items-center gap-2 px-3 py-2 bg-green-100 text-green-700 rounded hover:bg-green-200 text-sm font-medium">
                        <Download className="w-4 h-4" /> Télécharger
                      </button>
                      <button className="flex items-center gap-2 px-3 py-2 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 text-sm font-medium">
                        <Printer className="w-4 h-4" /> Imprimer
                      </button>
                      <button className="flex items-center gap-2 px-3 py-2 bg-orange-100 text-orange-700 rounded hover:bg-orange-200 text-sm font-medium">
                        <Share2 className="w-4 h-4" /> Partager
                      </button>
                      <button
                        onClick={() => deleteReport(report.id)}
                        className="flex items-center gap-2 px-3 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm font-medium ml-auto"
                      >
                        <Trash2 className="w-4 h-4" /> Supprimer
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="text-center py-12 bg-white rounded-lg">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">Aucun rapport ne correspond à vos critères</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}