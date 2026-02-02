import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Users, Plus, X, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const CalendarPage = () => {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Audit Qualité de Service',
      type: 'mission',
      startDate: new Date(2024, 11, 15),
      endDate: new Date(2024, 11, 20),
      location: 'Abidjan, Plateau',
      team: ['Jean Kouassi', 'Marie Diallo'],
      color: 'bg-blue-100 border-blue-300 text-blue-800'
    },
    {
      id: 2,
      title: 'Formation Agents',
      type: 'training',
      startDate: new Date(2024, 11, 10),
      endDate: new Date(2024, 11, 12),
      location: 'Siège ARTCI',
      team: ['Formateur Expert'],
      color: 'bg-orange-100 border-orange-300 text-orange-800'
    },
    {
      id: 3,
      title: 'Congé annuel - Jean',
      type: 'holiday',
      startDate: new Date(2024, 11, 24),
      endDate: new Date(2024, 12, 5),
      location: '-',
      team: ['Jean Kouassi'],
      color: 'bg-green-100 border-green-300 text-green-800'
    }
  ]);

  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date(2024, 11));
  const [formData, setFormData] = useState({
    title: '',
    type: 'mission',
    startDate: '',
    endDate: '',
    location: '',
    team: ''
  });
  const [error, setError] = useState('');

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handleDateClick = (day) => {
    const selected = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    setSelectedDate(selected);
    setFormData(prev => ({
      ...prev,
      startDate: format(selected, 'yyyy-MM-dd'),
      endDate: format(selected, 'yyyy-MM-dd')
    }));
    setShowEventModal(true);
    setError('');
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      setError('Le titre est requis');
      return false;
    }
    if (!formData.startDate || !formData.endDate) {
      setError('Les dates sont requises');
      return false;
    }
    if (new Date(formData.startDate) > new Date(formData.endDate)) {
      setError('La date de fin doit être après la date de début');
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const newEvent = {
      id: Math.max(...events.map(e => e.id), 0) + 1,
      title: formData.title,
      type: formData.type,
      startDate: new Date(formData.startDate),
      endDate: new Date(formData.endDate),
      location: formData.location || '-',
      team: formData.team ? formData.team.split(',').map(t => t.trim()) : [],
      color: getColorByType(formData.type)
    };

    setEvents([...events, newEvent]);
    setShowEventModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      type: 'mission',
      startDate: '',
      endDate: '',
      location: '',
      team: ''
    });
  };

  const getColorByType = (type) => {
    switch (type) {
      case 'mission': return 'bg-blue-100 border-blue-300 text-blue-800';
      case 'training': return 'bg-orange-100 border-orange-300 text-orange-800';
      case 'holiday': return 'bg-green-100 border-green-300 text-green-800';
      case 'evaluation': return 'bg-purple-100 border-purple-300 text-purple-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'mission': return 'Mission';
      case 'training': return 'Formation';
      case 'holiday': return 'Congé';
      case 'evaluation': return 'Évaluation';
      default: return 'Événement';
    }
  };

  const isEventOnDay = (day) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return events.filter(event => {
      return date >= event.startDate && date <= event.endDate;
    });
  };

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const days = [];

  // Jours vides du mois précédent
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // Jours du mois actuel
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const stats = {
    missions: events.filter(e => e.type === 'mission').length,
    trainings: events.filter(e => e.type === 'training').length,
    holidays: events.filter(e => e.type === 'holiday').length,
    total: events.length
  };

  return (
    <div className="p-6">
      {showEventModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-40 p-4 pt-20 md:pt-24 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto my-8" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Ajouter un événement</h2>
              <button onClick={() => setShowEventModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Titre *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleFormChange}
                  placeholder="Nom de l'événement"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Type *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleFormChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="mission">Mission</option>
                  <option value="training">Formation</option>
                  <option value="holiday">Congé</option>
                  <option value="evaluation">Évaluation</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Date de début *</label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Date de fin *</label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Localisation</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleFormChange}
                  placeholder="Lieu de l'événement"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Participants (séparés par des virgules)</label>
                <input
                  type="text"
                  name="team"
                  value={formData.team}
                  onChange={handleFormChange}
                  placeholder="Ex: Jean Kouassi, Marie Diallo"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowEventModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
                >
                  Ajouter l'événement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Calendrier</h1>
        <p className="text-gray-600">Planifiez missions, formations, congés et évaluations</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-500 text-sm">Total</p>
          <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-500 text-sm">Missions</p>
          <p className="text-3xl font-bold text-blue-600">{stats.missions}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-500 text-sm">Formations</p>
          <p className="text-3xl font-bold text-orange-600">{stats.trainings}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-500 text-sm">Congés</p>
          <p className="text-3xl font-bold text-green-600">{stats.holidays}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendrier */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6">
            {/* Header du calendrier */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {format(currentMonth, 'MMMM yyyy', { locale: fr })}
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={prevMonth}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ←
                </button>
                <button
                  onClick={nextMonth}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  →
                </button>
              </div>
            </div>

            {/* Jours de la semaine */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(day => (
                <div key={day} className="text-center font-semibold text-gray-600 py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Jours du mois */}
            <div className="grid grid-cols-7 gap-2">
              {days.map((day, index) => {
                const dayEvents = day ? isEventOnDay(day) : [];
                return (
                  <div
                    key={index}
                    onClick={() => day && handleDateClick(day)}
                    className={`p-3 border rounded-lg min-h-24 ${
                      day
                        ? 'cursor-pointer bg-white hover:bg-gray-50 border-gray-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    {day && (
                      <>
                        <p className="font-semibold text-gray-900 mb-2">{day}</p>
                        <div className="space-y-1">
                          {dayEvents.slice(0, 2).map(event => (
                            <div
                              key={event.id}
                              className={`text-xs px-2 py-1 rounded border ${event.color}`}
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-gray-500 px-2">
                              +{dayEvents.length - 2} autre(s)
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Événements à venir */}
        <div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Événements à venir</h3>
              <button
                onClick={() => {
                  setSelectedDate(new Date());
                  setShowEventModal(true);
                }}
                className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {events.sort((a, b) => a.startDate - b.startDate).map(event => (
                <div key={event.id} className={`p-3 rounded-lg border-l-4 ${event.color}`}>
                  <div className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-900">{event.title}</p>
                      <p className="text-xs text-gray-600 mt-1">
                        {format(event.startDate, 'dd MMM', { locale: fr })} - {format(event.endDate, 'dd MMM yyyy', { locale: fr })}
                      </p>
                      {event.location !== '-' && (
                        <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {event.location}
                        </p>
                      )}
                      {event.team.length > 0 && (
                        <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {event.team.join(', ')}
                        </p>
                      )}
                      <span className={`inline-block text-xs font-medium mt-2 px-2 py-1 rounded ${event.color}`}>
                        {getTypeLabel(event.type)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
