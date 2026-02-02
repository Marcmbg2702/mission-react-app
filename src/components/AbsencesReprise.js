import React, { useState, useEffect } from 'react';
import { showSuccess, showError } from '../utils/alertUtils';
import {
  Plus,
  Search,
  Download,
  Filter,
  Edit2,
  Trash2,
  Eye,
  AlertCircle,
  CheckCircle,
  Clock,
  User,
  Building2,
  FileText,
  ChevronDown,
  X,
  Upload,
  Calendar
} from 'lucide-react';
import { format, parseISO, differenceInDays } from 'date-fns';
import { fr } from 'date-fns/locale';

const AbsencesReprise = () => {
  // States for absences
  const [absences, setAbsences] = useState([
    {
      id: 1,
      agent: 'Kofi Mensah',
      direction: 'Direction Technique',
      type: 'Maladie',
      dateDebut: '2025-12-01',
      dateFin: '2025-12-05',
      duree: 5,
      status: 'completed',
      justification: 'Certifcat médical fourni',
      motif: 'Grippe'
    },
    {
      id: 2,
      agent: 'Amara Diallo',
      direction: 'Opérations',
      type: 'Permisssion',
      dateDebut: '2025-12-10',
      dateFin: '2025-12-12',
      duree: 3,
      status: 'in_progress',
      justification: 'Permission approuvée',
      motif: 'Affaire personnelle'
    },
    {
      id: 3,
      agent: 'Fatima Ba',
      direction: 'RH',
      type: 'Maladie',
      dateDebut: '2025-12-08',
      dateFin: '2025-12-10',
      duree: 3,
      status: 'pending',
      justification: 'En attente de justificatif',
      motif: 'Accouchement'
    },
    {
      id: 4,
      agent: 'Michel Dupont',
      direction: 'Financière',
      type: 'Congé',
      dateDebut: '2025-11-20',
      dateFin: '2025-11-30',
      duree: 11,
      status: 'completed',
      justification: 'Congé annuel',
      motif: 'Vacances familiales'
    },
    {
      id: 5,
      agent: 'Awa Seck',
      direction: 'DSI',
      type: 'Non-justifiée',
      dateDebut: '2025-12-09',
      dateFin: '2025-12-09',
      duree: 1,
      status: 'completed',
      justification: 'Absence injustifiée',
      motif: 'Absent'
    },
    {
      id: 6,
      agent: 'Jean Nkomo',
      direction: 'Légale',
      type: 'Maladie',
      dateDebut: '2025-12-13',
      dateFin: '2025-12-15',
      duree: 3,
      status: 'in_progress',
      justification: 'Certifcat médical fourni',
      motif: 'Migraine chronique'
    }
  ]);

  // UI States
  const [filterType, setFilterType] = useState('all');
  const [filterDirection, setFilterDirection] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showImportMenu, setShowImportMenu] = useState(false);
  const [selectedAbsence, setSelectedAbsence] = useState(null);

  const [formData, setFormData] = useState({
    agent: '',
    direction: 'DG',
    type: 'Maladie',
    dateDebut: '',
    dateFin: '',
    motif: '',
    justification: ''
  });

  const directions = [
    'DG', 'CT', 'GU', 'DSI', 'DFC', 'DAG', 'DAI', 'DCC', 'DCS',
    'DPD', 'DEP', 'DRT', 'DRP', 'DRC', 'CJ', 'DCN', 'CG', 'CAM', 'DMG', 'RH'
  ];

  const absenceTypes = ['Maladie', 'Permission', 'Congé', 'Conge Maternité', 'Non-justifiée', 'Formation'];
  const statuses = [
    { value: 'pending', label: '🟡 En attente', color: 'bg-yellow-100' },
    { value: 'in_progress', label: '🔵 En cours', color: 'bg-blue-100' },
    { value: 'completed', label: '🟢 Complétée', color: 'bg-green-100' }
  ];

  // Filter and sort absences
  const filteredAbsences = absences
    .filter(absence => {
      if (filterType !== 'all' && absence.type !== filterType) return false;
      if (filterDirection !== 'all' && absence.direction !== filterDirection) return false;
      if (filterStatus !== 'all' && absence.status !== filterStatus) return false;
      if (searchTerm && !absence.agent.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      let aVal, bVal;
      switch (sortBy) {
        case 'date':
          aVal = new Date(a.dateDebut);
          bVal = new Date(b.dateDebut);
          break;
        case 'duration':
          aVal = a.duree;
          bVal = b.duree;
          break;
        case 'agent':
          aVal = a.agent;
          bVal = b.agent;
          break;
        default:
          aVal = a.id;
          bVal = b.id;
      }
      return sortOrder === 'asc' ? (aVal > bVal ? 1 : -1) : (aVal < bVal ? 1 : -1);
    });

  // KPI Data
  const kpis = {
    totalAbsences: absences.length,
    absencesEnCours: absences.filter(a => a.status === 'in_progress').length,
    joursAbsence: absences.reduce((sum, a) => sum + a.duree, 0),
    reprisesPrevues: absences.filter(a => a.status === 'completed').length
  };

  const handleCreateAbsence = () => {
    if (formData.agent && formData.dateDebut && formData.dateFin) {
      const newAbsence = {
        id: Math.max(...absences.map(a => a.id), 0) + 1,
        agent: formData.agent,
        direction: formData.direction,
        type: formData.type,
        dateDebut: formData.dateDebut,
        dateFin: formData.dateFin,
        duree: differenceInDays(parseISO(formData.dateFin), parseISO(formData.dateDebut)) + 1,
        status: 'pending',
        justification: formData.justification || 'En attente de justificatif',
        motif: formData.motif
      };
      setAbsences([newAbsence, ...absences]);
      setFormData({
        agent: '',
        direction: 'DG',
        type: 'Maladie',
        dateDebut: '',
        dateFin: '',
        motif: '',
        justification: ''
      });
      setShowCreateModal(false);
    }
  };

  const deleteAbsence = (id) => {
    setAbsences(absences.filter(a => a.id !== id));
    showSuccess('Absence supprimée avec succès');
  };

  const updateAbsenceStatus = (id, newStatus) => {
    setAbsences(absences.map(a => a.id === id ? { ...a, status: newStatus } : a));
  };

  const exportJSON = () => {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(filteredAbsences, null, 2)));
    element.setAttribute('download', `absences-export-${format(new Date(), 'dd-MM-yyyy')}.json`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const exportCSV = () => {
    if (filteredAbsences.length === 0) return;

    const headers = ['Agent', 'Direction', 'Type', 'Date Début', 'Date Fin', 'Durée', 'Status', 'Motif'];

    const rows = filteredAbsences.map(item => [
      item.agent,
      item.direction,
      item.type,
      item.dateDebut,
      item.dateFin,
      item.duree,
      item.status,
      item.motif
    ]);

    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
      csv += row.map(cell => `"${cell}"`).join(',') + '\n';
    });

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', `absences-export-${format(new Date(), 'dd-MM-yyyy')}.csv`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleImportJSON = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result);
          if (Array.isArray(data)) {
            setAbsences([...absences, ...data]);
            showSuccess('Importation réussie !');
          }
        } catch (error) {
          showError('Erreur lors de l\'importation du fichier JSON');
        }
      };
      reader.readAsText(file);
    }
  };

  const getStatusBadge = (status) => {
    const statusObj = statuses.find(s => s.value === status);
    return statusObj;
  };

  const getTypeColor = (type) => {
    const colors = {
      'Maladie': 'bg-red-100 text-red-800',
      'Permission': 'bg-purple-100 text-purple-800',
      'Congé': 'bg-blue-100 text-blue-800',
      'Conge Maternité': 'bg-pink-100 text-pink-800',
      'Non-justifiée': 'bg-gray-100 text-gray-800',
      'Formation': 'bg-green-100 text-green-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold text-slate-800">📋 Absences</h1>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all"
          >
            <Plus size={20} /> Nouvelle Absence
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <div className="text-gray-600 text-sm font-medium">Total Absences</div>
            <div className="text-3xl font-bold text-blue-600 mt-2">{kpis.totalAbsences}</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
            <div className="text-gray-600 text-sm font-medium">En Cours</div>
            <div className="text-3xl font-bold text-yellow-600 mt-2">{kpis.absencesEnCours}</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
            <div className="text-gray-600 text-sm font-medium">Total Jours</div>
            <div className="text-3xl font-bold text-orange-600 mt-2">{kpis.joursAbsence}</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="text-gray-600 text-sm font-medium">Reprises Prévues</div>
            <div className="text-3xl font-bold text-green-600 mt-2">{kpis.reprisesPrevues}</div>
          </div>
        </div>
      </div>

      {/* Absences Tab */}
      {/* Filters and Search */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex flex-wrap gap-4 mb-4">
              {/* Search */}
              <div className="flex-1 min-w-64 flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-2">
                <Search size={20} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un agent..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-transparent outline-none flex-1"
                />
              </div>

              {/* Filters */}
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:border-gray-400 focus:outline-none"
              >
                <option value="all">📂 Tous Types</option>
                {absenceTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>

              <select
                value={filterDirection}
                onChange={(e) => setFilterDirection(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:border-gray-400 focus:outline-none"
              >
                <option value="all">🏢 Tous Directions</option>
                {directions.map(dir => (
                  <option key={dir} value={dir}>{dir}</option>
                ))}
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:border-gray-400 focus:outline-none"
              >
                <option value="all">📊 Tous Status</option>
                {statuses.map(s => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:border-gray-400 focus:outline-none"
              >
                <option value="date">📅 Date</option>
                <option value="duration">⏱️ Durée</option>
                <option value="agent">👤 Agent</option>
              </select>

              {/* Export */}
              <div className="relative">
                <button
                  onClick={() => setShowImportMenu(!showImportMenu)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Download size={18} /> +
                </button>
                {showImportMenu && (
                  <div className="absolute right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                    <button
                      onClick={exportJSON}
                      className="w-full px-4 py-2 text-left hover:bg-gray-100 border-b"
                    >
                      📄 Exporter JSON
                    </button>
                    <button
                      onClick={exportCSV}
                      className="w-full px-4 py-2 text-left hover:bg-gray-100"
                    >
                      📊 Exporter CSV
                    </button>
                    <label className="w-full px-4 py-2 text-left hover:bg-gray-100 cursor-pointer border-t">
                      <input
                        type="file"
                        accept=".json"
                        onChange={handleImportJSON}
                        className="hidden"
                      />
                      📥 Importer JSON
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Sorting indicator */}
            <div className="text-sm text-gray-600">
              Résultats: <span className="font-semibold">{filteredAbsences.length}</span> absence(s)
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-slate-100 to-slate-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Agent</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Direction</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Type</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Période</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Durée</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredAbsences.map((absence) => (
                  <tr key={absence.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <User size={18} className="text-gray-400" />
                        <span className="font-medium text-gray-900">{absence.agent}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Building2 size={18} className="text-gray-400" />
                        <span className="text-gray-700">{absence.direction}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(absence.type)}`}>
                        {absence.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-700">
                        {format(parseISO(absence.dateDebut), 'dd MMM', { locale: fr })} →{' '}
                        {format(parseISO(absence.dateFin), 'dd MMM', { locale: fr })}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="font-semibold text-gray-900">{absence.duree}j</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <select
                        value={absence.status}
                        onChange={(e) => updateAbsenceStatus(absence.id, e.target.value)}
                        className={`px-3 py-1 rounded-full text-sm font-medium border-0 cursor-pointer ${
                          getStatusBadge(absence.status)?.color || 'bg-gray-100'
                        }`}
                      >
                        {statuses.map(s => (
                          <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedAbsence(absence);
                            setShowDetailModal(true);
                          }}
                          className="p-2 hover:bg-blue-100 rounded-lg text-blue-600 transition-colors"
                          title="Voir détails"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => deleteAbsence(absence.id)}
                          className="p-2 hover:bg-red-100 rounded-lg text-red-600 transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredAbsences.length === 0 && (
              <div className="text-center py-12">
                <AlertCircle size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 text-lg">Aucune absence trouvée</p>
              </div>
            )}
          </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Nouvelle Absence</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Nom de l'agent"
                value={formData.agent}
                onChange={(e) => setFormData({ ...formData, agent: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />

              <select
                value={formData.direction}
                onChange={(e) => setFormData({ ...formData, direction: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                {directions.map(dir => (
                  <option key={dir} value={dir}>{dir}</option>
                ))}
              </select>

              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                {absenceTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>

              <input
                type="date"
                value={formData.dateDebut}
                onChange={(e) => setFormData({ ...formData, dateDebut: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />

              <input
                type="date"
                value={formData.dateFin}
                onChange={(e) => setFormData({ ...formData, dateFin: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />

              <input
                type="text"
                placeholder="Motif"
                value={formData.motif}
                onChange={(e) => setFormData({ ...formData, motif: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />

              <textarea
                placeholder="Justification"
                value={formData.justification}
                onChange={(e) => setFormData({ ...formData, justification: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
                rows="3"
              />

              <button
                onClick={handleCreateAbsence}
                className="w-full px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all font-medium"
              >
                Enregistrer l'Absence
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedAbsence && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Détails</h2>
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  setSelectedAbsence(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600">Agent</p>
                <p className="font-semibold text-gray-900">{selectedAbsence.agent}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Direction</p>
                <p className="font-semibold text-gray-900">{selectedAbsence.direction}</p>
              </div>
              {selectedAbsence.type && (
                <div>
                  <p className="text-sm text-gray-600">Type</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(selectedAbsence.type)}`}>
                    {selectedAbsence.type}
                  </span>
                </div>
              )}
              {selectedAbsence.dateReprise && (
                <div>
                  <p className="text-sm text-gray-600">Date de Reprise</p>
                  <p className="font-semibold text-gray-900">
                    {format(parseISO(selectedAbsence.dateReprise), 'dd MMMM yyyy', { locale: fr })}
                  </p>
                </div>
              )}
              {selectedAbsence.dateDebut && (
                <div>
                  <p className="text-sm text-gray-600">Période</p>
                  <p className="font-semibold text-gray-900">
                    {format(parseISO(selectedAbsence.dateDebut), 'dd MMM', { locale: fr })} →{' '}
                    {format(parseISO(selectedAbsence.dateFin), 'dd MMM', { locale: fr })}
                  </p>
                </div>
              )}
              {selectedAbsence.duree && (
                <div>
                  <p className="text-sm text-gray-600">Durée</p>
                  <p className="font-semibold text-gray-900">{selectedAbsence.duree} jours</p>
                </div>
              )}
            </div>

            {selectedAbsence.motif && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600">Motif</p>
                <p className="text-gray-900">{selectedAbsence.motif}</p>
              </div>
            )}

            {selectedAbsence.justification && (
              <div className="mt-4">
                <p className="text-sm text-gray-600">Justification</p>
                <p className="text-gray-900">{selectedAbsence.justification}</p>
              </div>
            )}

            {selectedAbsence.notes && (
              <div className="mt-4">
                <p className="text-sm text-gray-600">Notes</p>
                <p className="text-gray-900">{selectedAbsence.notes}</p>
              </div>
            )}

            <button
              onClick={() => {
                setShowDetailModal(false);
                setSelectedAbsence(null);
              }}
              className="w-full mt-6 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AbsencesReprise;
