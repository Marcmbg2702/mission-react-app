import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/UserAuthContext';
import { showSuccess, showError, showWarning } from '../utils/alertUtils';
import {
  Calendar, Clock, Users, DollarSign, Plus, Filter, Edit2, Trash2,
  CheckCircle, XCircle, AlertCircle, Eye, Download, Send, ChevronDown,
  MoreVertical, TrendingUp, Zap, MapPin, FileText, User, Phone, Mail,
  Home, Building2, Badge
} from 'lucide-react';
import { format, differenceInDays, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';

const HolidayManagement = () => {
  const { user } = useAuth();
  const isUserRole = user?.role === 'user';
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('create');
  const [selectedHoliday, setSelectedHoliday] = useState(null);
  const [expandedRow, setExpandedRow] = useState(null);
  const [sortBy, setSortBy] = useState('date_from');
  const [sortOrder, setSortOrder] = useState('asc');

  const [formData, setFormData] = useState({
    employee_name: '',
    employee_id: '',
    holiday_type: 'annual',
    date_start: '',
    date_end: '',
    motif: '',
    has_motifs: false,
    should_deduct: true,
    imputation: 'on_leave'
  });

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    totalDays: 0
  });

  // Charger les congés au montage
  useEffect(() => {
    loadHolidays();
  }, []);

  // Charger les congés depuis Odoo
  const loadHolidays = async () => {
    try {
      setLoading(true);
      // Données de démonstration
      const mockData = [
        {
          id: 1,
          employee_name: 'Jean Kouassi',
          employee_id: 1,
          holiday_type: 'annual',
          date_from: '2025-12-20',
          date_to: '2025-12-27',
          duration: 8,
          state: 'validate',
          motif: 'Congé annuel',
          has_motifs: false,
          should_deduct: true,
          imputation: 'on_leave',
          department_id: 'DG'
        },
        {
          id: 2,
          employee_name: 'Marie Dupont',
          employee_id: 2,
          holiday_type: 'sick',
          date_from: '2025-12-16',
          date_to: '2025-12-18',
          duration: 3,
          state: 'confirm',
          motif: 'Congé maladie',
          has_motifs: false,
          should_deduct: true,
          imputation: 'on_leave',
          department_id: 'DSI'
        },
        {
          id: 3,
          employee_name: 'Ahmed Ibrahim',
          employee_id: 3,
          holiday_type: 'paternity',
          date_from: '2026-01-10',
          date_to: '2026-01-20',
          duration: 11,
          state: 'validate',
          motif: 'Congé paternité',
          has_motifs: false,
          should_deduct: true,
          imputation: 'on_leave',
          department_id: 'DFC'
        },
        {
          id: 4,
          employee_name: 'Sophie Martin',
          employee_id: 4,
          holiday_type: 'maternity',
          date_from: '2026-02-01',
          date_to: '2026-04-30',
          duration: 88,
          state: 'validate',
          motif: 'Congé maternité',
          has_motifs: false,
          should_deduct: true,
          imputation: 'on_leave',
          department_id: 'RH'
        },
        {
          id: 5,
          employee_name: 'Pierre Laurent',
          employee_id: 5,
          holiday_type: 'unpaid',
          date_from: '2025-12-25',
          date_to: '2025-12-31',
          duration: 7,
          state: 'refuse',
          motif: 'Congé sans solde',
          has_motifs: false,
          should_deduct: false,
          imputation: 'unpaid',
          department_id: 'DAG'
        }
      ];

      setHolidays(mockData);
      calculateStats(mockData);
    } catch (error) {
      console.error('Erreur chargement congés:', error);
      setHolidays([]);
    } finally {
      setLoading(false);
    }
  };

  // Calculer les statistiques
  const calculateStats = (data) => {
    setStats({
      total: data.length,
      pending: data.filter(h => h.state === 'confirm').length,
      approved: data.filter(h => h.state === 'validate').length,
      rejected: data.filter(h => h.state === 'refuse').length,
      totalDays: data.reduce((sum, h) => sum + (h.duration || 0), 0)
    });
  };

  const userHolidays = isUserRole 
    ? holidays.filter(h => h.employee_name === user?.name)
    : holidays;

  // Filtrer et trier les congés
  const filteredHolidays = userHolidays
    .filter(h => {
      if (filterStatus !== 'all' && h.state !== filterStatus) return false;
      if (filterType !== 'all' && h.holiday_type !== filterType) return false;
      if (searchTerm && !h.employee_name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      
      if (sortBy === 'date_from' || sortBy === 'date_to') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }
      
      return sortOrder === 'asc' ? (aVal > bVal ? 1 : -1) : (aVal < bVal ? 1 : -1);
    });

  // Gérer le changement de formulaire
  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Ouvrir le modal
  const handleOpenModal = (holiday = null, type = 'create') => {
    if (type === 'view' && holiday) {
      setSelectedHoliday(holiday);
      setModalType('view');
    } else {
      resetForm();
      setModalType('create');
    }
    setShowModal(true);
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setFormData({
      employee_name: '',
      employee_id: '',
      holiday_type: 'annual',
      date_start: '',
      date_end: '',
      motif: '',
      has_motifs: false,
      should_deduct: true,
      imputation: 'on_leave'
    });
  };

  // Soumettre une demande
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const dateStart = new Date(formData.date_start);
      const dateEnd = new Date(formData.date_end);
      const duration = differenceInDays(dateEnd, dateStart) + 1;

      const newHoliday = {
        id: holidays.length + 1,
        employee_name: formData.employee_name,
        employee_id: formData.employee_id || holidays.length + 1,
        holiday_type: formData.holiday_type,
        date_from: formData.date_start,
        date_to: formData.date_end,
        duration: duration,
        state: 'confirm',
        motif: formData.motif || formData.holiday_type,
        has_motifs: formData.has_motifs,
        should_deduct: formData.should_deduct,
        imputation: formData.imputation,
        department_id: 'DSI'
      };

      setHolidays([...holidays, newHoliday]);
      calculateStats([...holidays, newHoliday]);
      showSuccess('Demande de congé créée avec succès');
      setShowModal(false);
    } catch (error) {
      console.error('Erreur création congé:', error);
      showError('Erreur lors de la création de la demande');
    }
  };

  // Valider/Refuser une demande
  const handleValidate = (id, action) => {
    try {
      const updatedHolidays = holidays.map(h => {
        if (h.id === id) {
          return { ...h, state: action === 'approve' ? 'validate' : 'refuse' };
        }
        return h;
      });
      setHolidays(updatedHolidays);
      calculateStats(updatedHolidays);
      showSuccess(`Demande ${action === 'approve' ? 'approuvée' : 'refusée'}`);
    } catch (error) {
      console.error('Erreur validation:', error);
      showError('Erreur lors de la validation');
    }
  };

  // Supprimer une demande
  const handleDelete = (id) => {
    const updatedHolidays = holidays.filter(h => h.id !== id);
    setHolidays(updatedHolidays);
    calculateStats(updatedHolidays);
    showSuccess('Demande supprimée');
  };

  // Exporter en PDF
  const handleExport = (holiday) => {
    const content = `
ATTESTATION DE CONGÉ
═══════════════════════════════════════════════════════════════
Employé: ${holiday.employee_name}
Département: ${holiday.department_id}
Type: ${getHolidayTypeLabel(holiday.holiday_type)}
Statut: ${getStatusLabel(holiday.state)}

Dates:
- Du: ${format(parseISO(holiday.date_from), 'dd MMMM yyyy', { locale: fr })}
- Au: ${format(parseISO(holiday.date_to), 'dd MMMM yyyy', { locale: fr })}
- Durée: ${holiday.duration} jours

Motif: ${holiday.motif}

Généré le: ${new Date().toLocaleString('fr-FR')}
═══════════════════════════════════════════════════════════════`;
    
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `congé_${holiday.employee_name}_${holiday.date_from}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Etiquettes et couleurs
  const getStatusLabel = (status) => {
    const labels = {
      'draft': 'Brouillon',
      'confirm': 'En attente',
      'validate': 'Approuvé',
      'refuse': 'Refusé',
      'cancel': 'Annulé'
    };
    return labels[status] || status;
  };

  const getStatusColor = (status) => {
    const colors = {
      'draft': 'bg-gray-100 text-gray-700 border-gray-200',
      'confirm': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'validate': 'bg-green-100 text-green-700 border-green-200',
      'refuse': 'bg-red-100 text-red-700 border-red-200',
      'cancel': 'bg-gray-100 text-gray-500 border-gray-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const getHolidayTypeLabel = (type) => {
    const labels = {
      'annual': 'Congé annuel',
      'sick': 'Congé maladie',
      'maternity': 'Congé maternité',
      'paternity': 'Congé paternité',
      'unpaid': 'Congé sans solde',
      'special': 'Congé spécial',
      'exceptional': 'Permission exceptionnelle'
    };
    return labels[type] || type;
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'validate': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'refuse': return <XCircle className="w-5 h-5 text-red-600" />;
      case 'confirm': return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      default: return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const renderUserView = () => (
    <div className="space-y-6">
      {/* Solde Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-white/20 rounded-2xl">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2 py-1 rounded-full">Annuel</span>
          </div>
          <p className="text-blue-100 text-sm font-medium">Solde restant</p>
          <div className="flex items-baseline gap-2 mt-1">
            <h2 className="text-4xl font-black">22</h2>
            <span className="text-lg text-blue-100">jours</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-yellow-50 rounded-2xl">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <p className="text-gray-500 text-sm font-medium">En attente</p>
          <div className="flex items-baseline gap-2 mt-1">
            <h2 className="text-4xl font-black text-gray-900">{stats.pending}</h2>
            <span className="text-lg text-gray-500">demandes</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-green-50 rounded-2xl">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-gray-500 text-sm font-medium">Consommés</p>
          <div className="flex items-baseline gap-2 mt-1">
            <h2 className="text-4xl font-black text-gray-900">{stats.approved}</h2>
            <span className="text-lg text-gray-500">demandes</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-900">Historique des demandes</h3>
        <button
          onClick={() => handleOpenModal(null, 'create')}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
        >
          <Plus className="w-5 h-5" />
          Nouvelle Demande
        </button>
      </div>

      {/* List of holidays */}
      <div className="space-y-4">
        {filteredHolidays.length > 0 ? (
          filteredHolidays.map((holiday) => (
            <div 
              key={holiday.id}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer"
              onClick={() => handleOpenModal(holiday, 'view')}
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className={`p-3 rounded-xl ${
                    holiday.holiday_type === 'sick' ? 'bg-red-50 text-red-600' :
                    holiday.holiday_type === 'annual' ? 'bg-blue-50 text-blue-600' :
                    'bg-purple-50 text-purple-600'
                  }`}>
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{getHolidayTypeLabel(holiday.holiday_type)}</h4>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                      <Clock className="w-4 h-4" />
                      <span>{format(parseISO(holiday.date_from), 'dd MMM yyyy', { locale: fr })} - {format(parseISO(holiday.date_to), 'dd MMM yyyy', { locale: fr })}</span>
                      <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                      <span className="font-bold text-gray-700">{holiday.duration} jours</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(holiday.state)}`}>
                    {getStatusIcon(holiday.state)}
                    {getStatusLabel(holiday.state)}
                  </span>
                  <p className="text-xs text-gray-400 italic truncate max-w-[150px]">{holiday.motif}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-gray-300">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Aucune demande</h3>
            <p className="text-gray-500 max-w-xs mx-auto mt-2">Vous n'avez pas encore effectué de demande de congé.</p>
            <button
              onClick={() => handleOpenModal(null, 'create')}
              className="mt-6 text-blue-600 font-bold hover:underline"
            >
              Faire ma première demande
            </button>
          </div>
        )}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen p-6 lg:p-8 ${isUserRole ? 'bg-gray-100' : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50'}`}>
      {!isUserRole ? (
        <>
          {/* Header Admin */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <p className="text-sm font-semibold text-blue-700 uppercase tracking-[0.15em]">ARTCI • Gestion des congés</p>
              <h1 className="text-4xl lg:text-5xl font-black text-gray-900">Demandes de Congé</h1>
              <p className="text-gray-600 mt-2">Gérez et validez toutes les demandes de congé de vos équipes</p>
            </div>
            <button
              onClick={() => handleOpenModal(null, 'create')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-3 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.01] transition"
            >
              <Plus className="w-5 h-5" /> Nouvelle demande
            </button>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 mb-8">
            <KpiCard
              title="Total"
              value={stats.total}
              subtitle="Demandes"
              icon={Users}
              gradient="from-blue-500 to-blue-700"
            />
            <KpiCard
              title="En attente"
              value={stats.pending}
              subtitle="À valider"
              icon={Clock}
              gradient="from-yellow-500 to-yellow-700"
            />
            <KpiCard
              title="Approuvées"
              value={stats.approved}
              subtitle="Confirmées"
              icon={CheckCircle}
              gradient="from-green-500 to-green-700"
            />
            <KpiCard
              title="Refusées"
              value={stats.rejected}
              subtitle="Non acceptées"
              icon={XCircle}
              gradient="from-red-500 to-red-700"
            />
            <KpiCard
              title="Total jours"
              value={stats.totalDays}
              subtitle="Cumulé"
              icon={TrendingUp}
              gradient="from-purple-500 to-purple-700"
            />
          </div>

          {/* Filtres */}
          <div className="bg-white border border-gray-200 shadow-lg rounded-2xl p-5 mb-8">
            <div className="flex flex-wrap items-center gap-4">
              <Filter className="w-5 h-5 text-blue-600" />
              
              <input
                type="text"
                placeholder="Rechercher un employé..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Tous les statuts</option>
                <option value="confirm">En attente</option>
                <option value="validate">Approuvés</option>
                <option value="refuse">Refusés</option>
                <option value="draft">Brouillons</option>
              </select>

              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Tous les types</option>
                <option value="annual">Congé annuel</option>
                <option value="sick">Congé maladie</option>
                <option value="special">Congé spécial</option>
                <option value="maternity">Congé maternité</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 ml-auto"
              >
                <option value="date_from">Tri: Date de début</option>
                <option value="employee_name">Tri: Nom</option>
                <option value="state">Tri: Statut</option>
                <option value="duration">Tri: Durée</option>
              </select>

              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                {sortOrder === 'asc' ? '↑' : '↓'}
              </button>
            </div>
          </div>

          {/* Tableau des congés */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Employé</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Type</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Dates</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Durée</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Statut</th>
                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredHolidays.length > 0 ? (
                    filteredHolidays.map((holiday) => (
                      <React.Fragment key={holiday.id}>
                        <tr className="hover:bg-blue-50 transition">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold">
                                {holiday.employee_name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <p className="font-semibold text-gray-900">{holiday.employee_name}</p>
                                <p className="text-xs text-gray-500">{holiday.department_id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-100 text-blue-700 font-medium text-sm">
                              <Calendar className="w-4 h-4" />
                              {getHolidayTypeLabel(holiday.holiday_type)}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm">
                              <p className="font-medium text-gray-900">
                                {format(parseISO(holiday.date_from), 'dd MMM', { locale: fr })}
                              </p>
                              <p className="text-xs text-gray-500">
                                → {format(parseISO(holiday.date_to), 'dd MMM', { locale: fr })}
                              </p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-purple-100 text-purple-700 font-bold">
                              {holiday.duration}
                              <span className="text-xs font-normal">j</span>
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border font-medium text-sm ${getStatusColor(holiday.state)}`}>
                              {getStatusIcon(holiday.state)}
                              {getStatusLabel(holiday.state)}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => setExpandedRow(expandedRow === holiday.id ? null : holiday.id)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition"
                              >
                                <Eye className="w-4 h-4 text-blue-600" />
                              </button>
                              {holiday.state === 'confirm' && (
                                <>
                                  <button
                                    onClick={() => handleValidate(holiday.id, 'approve')}
                                    className="p-2 hover:bg-green-100 rounded-lg transition"
                                    title="Approuver"
                                  >
                                    <CheckCircle className="w-4 h-4 text-green-600" />
                                  </button>
                                  <button
                                    onClick={() => handleValidate(holiday.id, 'refuse')}
                                    className="p-2 hover:bg-red-100 rounded-lg transition"
                                    title="Refuser"
                                  >
                                    <XCircle className="w-4 h-4 text-red-600" />
                                  </button>
                                </>
                              )}
                              <button
                                onClick={() => handleExport(holiday)}
                                className="p-2 hover:bg-blue-100 rounded-lg transition"
                                title="Exporter"
                              >
                                <Download className="w-4 h-4 text-blue-600" />
                              </button>
                              <button
                                onClick={() => handleDelete(holiday.id)}
                                className="p-2 hover:bg-red-100 rounded-lg transition"
                                title="Supprimer"
                              >
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </button>
                            </div>
                          </td>
                        </tr>
                        
                        {/* Détails développables */}
                        {expandedRow === holiday.id && (
                          <tr className="bg-blue-50 border-t border-blue-200">
                            <td colSpan="6" className="px-6 py-4">
                              <HolidayDetailsPanel holiday={holiday} />
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="px-6 py-12 text-center">
                        <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 font-medium">Aucune demande de congé trouvée</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        renderUserView()
      )}

      {/* Modal de création/modification */}
      {showModal && modalType === 'create' && (
        <HolidayCreateModal
          formData={formData}
          onFormChange={handleFormChange}
          onSubmit={handleSubmit}
          onClose={() => setShowModal(false)}
        />
      )}

      {/* Modal de visualisation */}
      {showModal && modalType === 'view' && selectedHoliday && (
        <HolidayViewModal
          holiday={selectedHoliday}
          onClose={() => setShowModal(false)}
          onValidate={handleValidate}
          onExport={handleExport}
        />
      )}
    </div>
  );
};

// Composant: Panneau de détails
const HolidayDetailsPanel = ({ holiday }) => {
  const dateStart = parseISO(holiday.date_from);
  const dateEnd = parseISO(holiday.date_to);
  const nbJours = differenceInDays(dateEnd, dateStart) + 1;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white rounded-lg p-4 border border-blue-200">
        <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-600" /> Calendrier
        </h4>
        <div className="space-y-2 text-sm">
          <p><span className="text-gray-600">Début:</span> <span className="font-semibold">{format(dateStart, 'EEEE dd MMMM yyyy', { locale: fr })}</span></p>
          <p><span className="text-gray-600">Fin:</span> <span className="font-semibold">{format(dateEnd, 'EEEE dd MMMM yyyy', { locale: fr })}</span></p>
          <p><span className="text-gray-600">Jours ouvrables:</span> <span className="font-semibold text-blue-600">{nbJours}</span></p>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 border border-purple-200">
        <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
          <FileText className="w-5 h-5 text-purple-600" /> Détails
        </h4>
        <div className="space-y-2 text-sm">
          <p><span className="text-gray-600">Type:</span> <span className="font-semibold">{holiday.holiday_type}</span></p>
          <p><span className="text-gray-600">Motif:</span> <span className="font-semibold">{holiday.motif || 'Non spécifié'}</span></p>
          <p><span className="text-gray-600">Imputation:</span> <span className="font-semibold text-purple-600 uppercase">{holiday.imputation}</span></p>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 border border-green-200">
        <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-600" /> Validation
        </h4>
        <div className="space-y-2 text-sm">
          <p><span className="text-gray-600">Statut:</span> <span className="font-semibold text-green-600 uppercase">{holiday.state}</span></p>
          <p><span className="text-gray-600">À déduire:</span> <span className="font-semibold">{holiday.should_deduct ? 'Oui' : 'Non'}</span></p>
          <p><span className="text-gray-600">Département:</span> <span className="font-semibold">{holiday.department_id}</span></p>
        </div>
      </div>
    </div>
  );
};

// Composant: Modal de création
const HolidayCreateModal = ({ formData, onFormChange, onSubmit, onClose }) => {
  const [dateStart, dateEnd] = [formData.date_start, formData.date_end];
  const nbJours = dateStart && dateEnd 
    ? differenceInDays(new Date(dateEnd), new Date(dateStart)) + 1 
    : 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Nouvelle Demande de Congé</h2>
            <p className="text-blue-100 text-sm mt-1">Remplissez tous les champs obligatoires</p>
          </div>
          <button onClick={onClose} className="text-blue-200 hover:text-white">
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="p-6 space-y-6">
          {/* Informations Employé */}
          <div className="border-l-4 border-blue-600 pl-4 py-2">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" /> Informations Employé
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Nom de l'employé *
                </label>
                <input
                  type="text"
                  name="employee_name"
                  value={formData.employee_name}
                  onChange={onFormChange}
                  placeholder="Ex: Jean Kouassi"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  ID Employé
                </label>
                <input
                  type="text"
                  name="employee_id"
                  value={formData.employee_id}
                  onChange={onFormChange}
                  placeholder="Ex: 1"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Type et Dates */}
          <div className="border-l-4 border-purple-600 pl-4 py-2">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-600" /> Type et Dates
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Type de congé *
                </label>
                <select
                  name="holiday_type"
                  value={formData.holiday_type}
                  onChange={onFormChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="annual">Congé annuel</option>
                  <option value="sick">Congé maladie</option>
                  <option value="maternity">Congé maternité</option>
                  <option value="paternity">Congé paternité</option>
                  <option value="unpaid">Congé sans solde</option>
                  <option value="special">Congé spécial</option>
                  <option value="exceptional">Permission exceptionnelle</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Date de début *
                  </label>
                  <input
                    type="date"
                    name="date_start"
                    value={formData.date_start}
                    onChange={onFormChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Date de fin *
                  </label>
                  <input
                    type="date"
                    name="date_end"
                    value={formData.date_end}
                    onChange={onFormChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {nbJours > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-sm text-blue-700">
                    <span className="font-bold text-lg text-blue-600">{nbJours}</span> jour{nbJours > 1 ? 's' : ''} de congé
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Détails supplémentaires */}
          <div className="border-l-4 border-green-600 pl-4 py-2">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-green-600" /> Détails Supplémentaires
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Motif / Raison
                </label>
                <textarea
                  name="motif"
                  value={formData.motif}
                  onChange={onFormChange}
                  placeholder="Décrivez le motif de votre congé..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="3"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-blue-50 transition">
                  <input
                    type="checkbox"
                    name="has_motifs"
                    checked={formData.has_motifs}
                    onChange={onFormChange}
                    className="w-4 h-4 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">Motif exceptionnelle</span>
                </label>

                <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-blue-50 transition">
                  <input
                    type="checkbox"
                    name="should_deduct"
                    checked={formData.should_deduct}
                    onChange={onFormChange}
                    className="w-4 h-4 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">À déduire du solde</span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Mode d'imputation
                </label>
                <select
                  name="imputation"
                  value={formData.imputation}
                  onChange={onFormChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="on_leave">Sur les congés</option>
                  <option value="on_pay">Sur la paie</option>
                  <option value="unpaid">Non payé</option>
                </select>
              </div>
            </div>
          </div>

          {/* Boutons */}
          <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium hover:shadow-lg transition flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Soumettre la demande
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Composant: Modal de visualisation
const HolidayViewModal = ({ holiday, onClose, onValidate, onExport }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gradient-to-r from-green-600 to-green-700 text-white p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Détail de la Demande</h2>
          <button onClick={onClose} className="text-green-200 hover:text-white">
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <HolidayDetailsPanel holiday={holiday} />
          
          {holiday.state === 'confirm' && (
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => {
                  onValidate(holiday.id, 'approve');
                  onClose();
                }}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" /> Approuver
              </button>
              <button
                onClick={() => {
                  onValidate(holiday.id, 'refuse');
                  onClose();
                }}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition flex items-center justify-center gap-2"
              >
                <XCircle className="w-4 h-4" /> Refuser
              </button>
              <button
                onClick={() => onExport(holiday)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Exporter
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Composant: Carte KPI
const KpiCard = ({ title, value, subtitle, icon: Icon, gradient }) => (
  <div className="relative overflow-hidden rounded-2xl shadow-lg bg-white border border-gray-200">
    <div className={`absolute inset-0 opacity-90 bg-gradient-to-br ${gradient}`} />
    <div className="relative p-6 text-white flex justify-between items-start">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-white/80 font-semibold">{title}</p>
        <div className="mt-2 text-4xl font-black leading-tight">{value}</div>
        <p className="text-sm text-white/80 mt-1">{subtitle}</p>
      </div>
      <div className="p-3 rounded-xl bg-white/20">
        <Icon className="w-7 h-7" />
      </div>
    </div>
  </div>
);

export default HolidayManagement;
