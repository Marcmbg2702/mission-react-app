import React, { useState } from 'react';
import { showSuccess } from '../utils/alertUtils';
import {
  Search,
  Download,
  Eye,
  CheckCircle,
  Calendar,
  FileText,
  X,
  User
} from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';

const ReprisesManagement = () => {
  const [reprises, setReprises] = useState([
    {
      id: 1,
      agent: 'Kofi Mensah',
      direction: 'Direction Technique',
      dateReprise: '2025-12-06',
      absenceId: 1,
      status: 'confirmed',
      notes: 'Reprise normale, mis à jour sur les tâches',
      type: 'Maladie',
      dateAbsence: '2025-12-01 à 2025-12-05'
    },
    {
      id: 2,
      agent: 'Michel Dupont',
      direction: 'Financière',
      dateReprise: '2025-12-01',
      absenceId: 4,
      status: 'confirmed',
      notes: 'Retour prévu, backlog préparé',
      type: 'Congé',
      dateAbsence: '2025-11-20 à 2025-11-30'
    },
    {
      id: 3,
      agent: 'Awa Seck',
      direction: 'DSI',
      dateReprise: '2025-12-10',
      absenceId: 5,
      status: 'pending',
      notes: 'Reprise à confirmer avec manager',
      type: 'Non-justifiée',
      dateAbsence: '2025-12-09'
    },
    {
      id: 4,
      agent: 'Amara Diallo',
      direction: 'Opérations',
      dateReprise: '2025-12-13',
      absenceId: 2,
      status: 'pending',
      notes: 'En attente de confirmation RH',
      type: 'Permission',
      dateAbsence: '2025-12-10 à 2025-12-12'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showImportMenu, setShowImportMenu] = useState(false);
  const [selectedReprise, setSelectedReprise] = useState(null);

  // Filter reprises
  const filteredReprises = reprises.filter(reprise => {
    if (searchTerm && !reprise.agent.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  // KPI Data
  const kpis = {
    totalReprises: reprises.length,
    reprisesCofirmees: reprises.filter(r => r.status === 'confirmed').length,
    enAttente: reprises.filter(r => r.status === 'pending').length,
    tauxCompletion: Math.round((reprises.filter(r => r.status === 'confirmed').length / reprises.length) * 100)
  };

  const confirmReprise = (id) => {
    setReprises(reprises.map(r => r.id === id ? { ...r, status: 'confirmed' } : r));
  };

  const deleteReprise = (id) => {
    setReprises(reprises.filter(r => r.id !== id));
    showSuccess('Reprise supprimée avec succès');
  };

  const exportJSON = () => {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(filteredReprises, null, 2)));
    element.setAttribute('download', `reprises-export-${format(new Date(), 'dd-MM-yyyy')}.json`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const exportCSV = () => {
    if (filteredReprises.length === 0) return;

    const headers = ['Agent', 'Direction', 'Type Absence', 'Date Absence', 'Date Reprise', 'Status', 'Notes'];
    const rows = filteredReprises.map(item => [
      item.agent,
      item.direction,
      item.type,
      item.dateAbsence,
      item.dateReprise,
      item.status,
      item.notes
    ]);

    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
      csv += row.map(cell => `"${cell}"`).join(',') + '\n';
    });

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', `reprises-export-${format(new Date(), 'dd-MM-yyyy')}.csv`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold text-slate-800">✅ Reprises</h1>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <div className="text-gray-600 text-sm font-medium">Total Reprises</div>
            <div className="text-3xl font-bold text-blue-600 mt-2">{kpis.totalReprises}</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="text-gray-600 text-sm font-medium">Confirmées</div>
            <div className="text-3xl font-bold text-green-600 mt-2">{kpis.reprisesCofirmees}</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
            <div className="text-gray-600 text-sm font-medium">En Attente</div>
            <div className="text-3xl font-bold text-yellow-600 mt-2">{kpis.enAttente}</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <div className="text-gray-600 text-sm font-medium">Taux Complétude</div>
            <div className="text-3xl font-bold text-purple-600 mt-2">{kpis.tauxCompletion}%</div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-wrap gap-4 mb-4">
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
              </div>
            )}
          </div>
        </div>
        <div className="text-sm text-gray-600">
          Résultats: <span className="font-semibold">{filteredReprises.length}</span> reprise(s)
        </div>
      </div>

      {/* Reprises Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReprises.map((reprise) => (
          <div key={reprise.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <User size={24} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{reprise.agent}</p>
                  <p className="text-sm text-gray-500">{reprise.direction}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                reprise.status === 'confirmed'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {reprise.status === 'confirmed' ? '✅ Confirmée' : '⏳ En attente'}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Type d'Absence</p>
                  <p className="font-semibold text-gray-900">{reprise.type}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Date d'Absence</p>
                  <p className="text-sm text-gray-900">{reprise.dateAbsence}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-blue-400" />
                <div>
                  <p className="text-sm text-gray-600">Date de Reprise</p>
                  <p className="font-semibold text-gray-900">
                    {format(parseISO(reprise.dateReprise), 'dd MMMM yyyy', { locale: fr })}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <FileText size={18} className="text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-600">Notes</p>
                  <p className="text-gray-700">{reprise.notes}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 flex gap-2">
              <button
                onClick={() => {
                  setSelectedReprise(reprise);
                  setShowDetailModal(true);
                }}
                className="flex-1 px-3 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
              >
                <Eye size={16} className="inline mr-2" /> Détails
              </button>
              {reprise.status !== 'confirmed' ? (
                <button
                  onClick={() => confirmReprise(reprise.id)}
                  className="flex-1 px-3 py-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors text-sm font-medium"
                >
                  ✅ Confirmer
                </button>
              ) : (
                <button
                  onClick={() => deleteReprise(reprise.id)}
                  className="flex-1 px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium"
                >
                  🗑️ Supprimer
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredReprises.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg">
          <CheckCircle size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 text-lg">Aucune reprise enregistrée</p>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedReprise && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Détails de la Reprise</h2>
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  setSelectedReprise(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600">Agent</p>
                <p className="font-semibold text-gray-900">{selectedReprise.agent}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Direction</p>
                <p className="font-semibold text-gray-900">{selectedReprise.direction}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Type d'Absence</p>
                <p className="font-semibold text-gray-900">{selectedReprise.type}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Période d'Absence</p>
                <p className="font-semibold text-gray-900">{selectedReprise.dateAbsence}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date de Reprise</p>
                <p className="font-semibold text-gray-900">
                  {format(parseISO(selectedReprise.dateReprise), 'dd MMMM yyyy', { locale: fr })}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  selectedReprise.status === 'confirmed'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {selectedReprise.status === 'confirmed' ? '✅ Confirmée' : '⏳ En attente'}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600">Notes</p>
              <p className="text-gray-900">{selectedReprise.notes}</p>
            </div>

            <button
              onClick={() => {
                setShowDetailModal(false);
                setSelectedReprise(null);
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

export default ReprisesManagement;
