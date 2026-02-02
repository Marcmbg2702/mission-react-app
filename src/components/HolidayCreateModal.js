import React, { useState } from 'react';
import { XCircle, Calendar, User, FileText, Clock } from 'lucide-react';

const HolidayCreateModal = ({ onClose }) => {
  const [formData, setFormData] = useState({
    employee_name: '',
    date_start: '',
    date_end: '',
    holiday_type: 'annual',
    reason: '',
    contact_info: '',
    notes: ''
  });

  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const validateForm = () => {
    if (!formData.employee_name.trim()) {
      setError('Le nom de l\'employé est requis');
      return false;
    }
    if (!formData.date_start) {
      setError('La date de début est requise');
      return false;
    }
    if (!formData.date_end) {
      setError('La date de fin est requise');
      return false;
    }
    if (new Date(formData.date_start) > new Date(formData.date_end)) {
      setError('La date de fin doit être après la date de début');
      return false;
    }
    if (!formData.reason.trim()) {
      setError('Le motif est requis');
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Simuler l'envoi du formulaire
    console.log('Demande de congé soumise:', formData);
    setSubmitted(true);
    
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-40 p-4 pt-20 md:pt-24" onClick={onClose}>
        <div className="bg-white rounded-2xl max-w-md w-full p-8" onClick={(e) => e.stopPropagation()}>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Demande soumise</h2>
            <p className="text-gray-600 mb-4">Votre demande de congé a été enregistrée avec succès.</p>
            <p className="text-sm text-gray-500">Vous serez redirigé dans quelques secondes...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-40 p-4 pt-20 md:pt-24 overflow-y-auto" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto my-8" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Demande de Congé</h2>
            <p className="text-sm text-gray-600 mt-1">Remplissez le formulaire pour soumettre une demande de congé</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Nom de l'employé */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              <User className="w-4 h-4 inline mr-2" />
              Nom de l'employé *
            </label>
            <input
              type="text"
              name="employee_name"
              value={formData.employee_name}
              onChange={handleChange}
              placeholder="Ex: Jean Kouassi"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Type de congé */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              <Calendar className="w-4 h-4 inline mr-2" />
              Type de congé *
            </label>
            <select
              name="holiday_type"
              value={formData.holiday_type}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="annual">Congé annuel</option>
              <option value="sick">Congé maladie</option>
              <option value="maternity">Congé maternité</option>
              <option value="paternity">Congé paternité</option>
              <option value="unpaid">Congé sans solde</option>
              <option value="special">Congé spécial</option>
            </select>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                <Clock className="w-4 h-4 inline mr-2" />
                Date de début *
              </label>
              <input
                type="date"
                name="date_start"
                value={formData.date_start}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                <Calendar className="w-4 h-4 inline mr-2" />
                Date de fin *
              </label>
              <input
                type="date"
                name="date_end"
                value={formData.date_end}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Motif */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              <FileText className="w-4 h-4 inline mr-2" />
              Motif *
            </label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Décrivez le motif de votre demande de congé"
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Contact info */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Coordonnées de contact
            </label>
            <input
              type="text"
              name="contact_info"
              value={formData.contact_info}
              onChange={handleChange}
              placeholder="Numéro de téléphone ou email de remplacement"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Notes supplémentaires */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Notes supplémentaires
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Informations additionnelles si nécessaire"
              rows="2"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> Cette demande sera transmise à votre responsable pour approbation. Vous recevrez une notification une fois la demande traitée.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Soumettre la demande
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HolidayCreateModal;
