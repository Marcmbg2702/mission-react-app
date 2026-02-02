import React, { useState } from 'react';
import {
  Plus, Calendar, Clock, AlertCircle, CheckCircle, FileText, X
} from 'lucide-react';
import { format, parseISO, differenceInDays } from 'date-fns';
import { fr } from 'date-fns/locale';
import { showSuccess, showError } from '../utils/alertUtils';

const UserAbsences = () => {
  const [absences, setAbsences] = useState([
    {
      id: 1,
      type: 'Maladie',
      dateDebut: '2024-12-01',
      dateFin: '2024-12-05',
      duree: 5,
      status: 'completed',
      motif: 'Grippe',
      justification: 'Certificat médical fourni'
    },
    {
      id: 2,
      type: 'Permission',
      dateDebut: '2024-12-10',
      dateFin: '2024-12-12',
      duree: 3,
      status: 'completed',
      motif: 'Affaire personnelle',
      justification: 'Permission approuvée'
    },
    {
      id: 3,
      type: 'Congé',
      dateDebut: '2024-12-20',
      dateFin: '2024-12-27',
      duree: 8,
      status: 'pending',
      motif: 'Congé annuel',
      justification: 'En attente d\'approbation'
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    type: 'Maladie',
    dateDebut: '',
    dateFin: '',
    motif: ''
  });

  // Soldes de l'utilisateur
  const soldes = {
    congeAnnuel: 30,
    congeUtilise: 13,
    congeRestant: 17,
    permissionExceptionnelle: 10,
    maladie: 'Illimitée'
  };

  const filteredAbsences = absences.filter(a => a.status === 'pending' || a.status === 'completed');

  // Statut badge
  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'rejected': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'rejected': return <AlertCircle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'completed': return 'Approuvé';
      case 'pending': return 'En attente';
      case 'rejected': return 'Rejeté';
      default: return status;
    }
  };

  // Créer une absence
  const handleCreateAbsence = () => {
    if (!formData.dateDebut || !formData.dateFin || !formData.motif) {
      showError('Veuillez remplir tous les champs');
      return;
    }

    const newAbsence = {
      id: Math.max(...absences.map(a => a.id), 0) + 1,
      type: formData.type,
      dateDebut: formData.dateDebut,
      dateFin: formData.dateFin,
      duree: differenceInDays(parseISO(formData.dateFin), parseISO(formData.dateDebut)) + 1,
      status: 'pending',
      motif: formData.motif,
      justification: 'En attente de validation'
    };

    setAbsences([newAbsence, ...absences]);
    setFormData({
      type: 'Maladie',
      dateDebut: '',
      dateFin: '',
      motif: ''
    });
    setShowModal(false);
    showSuccess('Demande d\'absence créée');
  };

  // Supprimer une absence (si en attente)
  const handleDeleteAbsence = (id) => {
    const absence = absences.find(a => a.id === id);
    if (absence.status !== 'pending') {
      showError('Impossible de supprimer une absence approuvée');
      return;
    }
    setAbsences(absences.filter(a => a.id !== id));
    showSuccess('Absence supprimée');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <p className="text-sm font-semibold text-blue-700 uppercase tracking-[0.15em]">MES ABSENCES</p>
          <h1 className="text-4xl lg:text-5xl font-black text-gray-900">Gestion des Absences</h1>
          <p className="text-gray-600 mt-2">Consultez vos soldes et gérez vos demandes d'absence</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-3 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.01] transition"
        >
          <Plus className="w-5 h-5" /> Nouvelle Demande
        </button>
      </div>

      {/* Soldes de l'utilisateur */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Congé Annuel */}
        <div className="bg-white border-2 border-blue-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Congé Annuel</h3>
            <Calendar className="w-6 h-6 text-blue-600" />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Jours attribués</span>
              <span className="font-bold text-gray-900">{soldes.congeAnnuel} j</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Jours utilisés</span>
              <span className="font-bold text-orange-600">{soldes.congeUtilise} j</span>
            </div>
            <div className="pt-3 border-t-2 border-gray-200 flex justify-between">
              <span className="font-semibold text-gray-900">Jours restants</span>
              <span className="text-2xl font-black text-green-600">{soldes.congeRestant} j</span>
            </div>
            {/* Barre de progression */}
            <div className="mt-4 bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-orange-500 to-orange-600 h-full transition-all duration-300"
                style={{ width: `${(soldes.congeUtilise / soldes.congeAnnuel) * 100}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 text-center mt-2">
              {Math.round((soldes.congeUtilise / soldes.congeAnnuel) * 100)}% utilisé
            </p>
          </div>
        </div>

        {/* Permission Exceptionnelle */}
        <div className="bg-white border-2 border-purple-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Permission Exceptionnelle</h3>
            <Clock className="w-6 h-6 text-purple-600" />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Jours attribués</span>
              <span className="font-bold text-gray-900">{soldes.permissionExceptionnelle} j</span>
            </div>
            <div className="pt-3 border-t-2 border-gray-200 flex justify-between">
              <span className="font-semibold text-gray-900">Jours restants</span>
              <span className="text-2xl font-black text-purple-600">{soldes.permissionExceptionnelle} j</span>
            </div>
            <div className="mt-4 bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-purple-500 to-purple-600 h-full"
                style={{ width: '100%' }}
              />
            </div>
            <p className="text-xs text-gray-500 text-center mt-2">Non utilisé</p>
          </div>
        </div>

        {/* Congé Maladie */}
        <div className="bg-white border-2 border-green-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Congé Maladie</h3>
            <AlertCircle className="w-6 h-6 text-green-600" />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Statut</span>
              <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 font-semibold text-sm">
                {soldes.maladie}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Aucune limite. Les justificatifs médicaux sont obligatoires.
            </p>
            <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="text-xs text-green-700">
                ✓ Certificat médical exigé à partir du 4e jour
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Historique des demandes */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-600" />
            Historique de vos demandes
          </h2>
        </div>

        <div className="space-y-4 p-6">
          {filteredAbsences.length > 0 ? (
            filteredAbsences.map(absence => (
              <div key={absence.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  {/* Infos */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
                        {absence.type}
                      </span>
                      <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border font-medium text-sm ${getStatusColor(absence.status)}`}>
                        {getStatusIcon(absence.status)}
                        {getStatusLabel(absence.status)}
                      </span>
                    </div>
                    
                    <p className="font-semibold text-gray-900 mb-2">{absence.motif}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-blue-600" />
                        {format(parseISO(absence.dateDebut), 'dd MMM', { locale: fr })} → {format(parseISO(absence.dateFin), 'dd MMM yyyy', { locale: fr })}
                      </div>
                      <div className="font-semibold text-gray-900">
                        {absence.duree} jour{absence.duree > 1 ? 's' : ''}
                      </div>
                    </div>

                    <p className="text-xs text-gray-500 italic">{absence.justification}</p>
                  </div>

                  {/* Actions */}
                  {absence.status === 'pending' && (
                    <button
                      onClick={() => handleDeleteAbsence(absence.id)}
                      className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg border border-red-200 font-medium transition text-sm whitespace-nowrap"
                    >
                      Supprimer
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">Aucune demande d'absence</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal de création */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-slideIn">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Nouvelle Demande d'Absence</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-white hover:bg-white/20 rounded-lg p-1 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Contenu */}
            <div className="p-6 space-y-4">
              {/* Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Type d'absence</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option>Maladie</option>
                  <option>Permission Exceptionnelle</option>
                  <option>Congé</option>
                  <option>Autre</option>
                </select>
              </div>

              {/* Date début */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Date de début</label>
                <input
                  type="date"
                  value={formData.dateDebut}
                  onChange={(e) => setFormData({ ...formData, dateDebut: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Date fin */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Date de fin</label>
                <input
                  type="date"
                  value={formData.dateFin}
                  onChange={(e) => setFormData({ ...formData, dateFin: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Motif */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Motif</label>
                <textarea
                  value={formData.motif}
                  onChange={(e) => setFormData({ ...formData, motif: e.target.value })}
                  placeholder="Précisez le motif de votre absence..."
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-20"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex gap-3 p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
              >
                Annuler
              </button>
              <button
                onClick={handleCreateAbsence}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Créer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserAbsences;
