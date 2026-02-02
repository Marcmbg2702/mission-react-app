import React, { useState } from 'react';
import { XCircle, Plus, Trash2 } from 'lucide-react';

const MissionCreateModal = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    date_start: '',
    date_end: '',
    department_id: '',
    employee_id: '',
    type_mission: 'autre',
    priority: '1',
    transport_mode: 'voiture',
    destination: '',
    description: '',
  });

  const [teamMembers, setTeamMembers] = useState([]);
  const [newMember, setNewMember] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddMember = () => {
    if (newMember && !teamMembers.includes(newMember)) {
      setTeamMembers([...teamMembers, newMember]);
      setNewMember('');
    }
  };

  const handleRemoveMember = (member) => {
    setTeamMembers(teamMembers.filter(m => m !== member));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Envoyer les données à Odoo via le service
    console.log('Nouvelle mission:', { ...formData, teamMembers });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-40 p-4 pt-20 md:pt-24" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Créer une Nouvelle Mission</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Titre */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">Titre de la mission *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ex: Audit Qualité de Service"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Date de début *</label>
              <input
                type="datetime-local"
                name="date_start"
                value={formData.date_start}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Date de fin *</label>
              <input
                type="datetime-local"
                name="date_end"
                value={formData.date_end}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">Destination *</label>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="Ex: Abidjan, Plateau"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Department & Employee */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Direction *</label>
              <select
                name="department_id"
                value={formData.department_id}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Sélectionner une direction</option>
                <option value="1">Direction Générale</option>
                <option value="2">Direction Technique</option>
                <option value="3">Direction Ressources Humaines</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Agent Principal *</label>
              <select
                name="employee_id"
                value={formData.employee_id}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Sélectionner un agent</option>
                <option value="1">Jean Kouassi</option>
                <option value="2">Marie Diallo</option>
                <option value="3">Amara Traoré</option>
              </select>
            </div>
          </div>

          {/* Type & Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Type de mission *</label>
              <select
                name="type_mission"
                value={formData.type_mission}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="formation">Formation</option>
                <option value="reunion">Réunion</option>
                <option value="audit">Audit</option>
                <option value="autre">Autre</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Priorité *</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="0">Basse</option>
                <option value="1">Normale</option>
                <option value="2">Haute</option>
                <option value="3">Très haute</option>
              </select>
            </div>
          </div>

          {/* Transport Mode */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">Moyen de transport *</label>
            <select
              name="transport_mode"
              value={formData.transport_mode}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="avion">Avion</option>
              <option value="train">Train</option>
              <option value="voiture">Voiture</option>
              <option value="bus">Bus</option>
              <option value="taxi">Taxi</option>
              <option value="autre">Autre</option>
            </select>
          </div>

          {/* Team Members */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">Autres agents</label>
            <div className="flex gap-2 mb-3">
              <select
                value={newMember}
                onChange={(e) => setNewMember(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Sélectionner un agent</option>
                <option value="Jean Kouassi">Jean Kouassi</option>
                <option value="Marie Diallo">Marie Diallo</option>
                <option value="Amara Traoré">Amara Traoré</option>
                <option value="Claire Bamba">Claire Bamba</option>
              </select>
              <button
                type="button"
                onClick={handleAddMember}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {teamMembers.map((member, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-900">{member}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveMember(member)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Décrire les détails de la mission..."
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Créer la Mission
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MissionCreateModal;
