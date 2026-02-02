import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  Calendar,
  Users,
  FileText,
  Award,
  Trash2,
  Check,
  Filter,
  Search,
  X,
  Clock,
  MapPin,
  Target,
  BookOpen
} from 'lucide-react';
import odooService from '../services/odooService';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all'); // all, unread, read
  const [dateFilter, setDateFilter] = useState('all'); // all, today, week, month
  const [sortOrder, setSortOrder] = useState('newest'); // newest, oldest

  // Catégories de notifications
  const categories = [
    { id: 'all', label: 'Toutes', icon: Bell, color: 'blue' },
    { id: 'missions', label: 'Missions', icon: MapPin, color: 'purple' },
    { id: 'holidays', label: 'Congés', icon: Calendar, color: 'green' },
    { id: 'training', label: 'Formations', icon: Award, color: 'orange' },
    { id: 'appraisals', label: 'Évaluations', icon: FileText, color: 'red' },
    { id: 'team', label: 'Équipe', icon: Users, color: 'indigo' }
  ];

  // Chargement des notifications
  useEffect(() => {
    loadNotifications();
  }, []);

  // Filtrage et recherche
  useEffect(() => {
    filterNotifications();
  }, [selectedFilter, searchQuery, notifications, statusFilter, dateFilter, sortOrder]);

  const loadNotifications = async () => {
    setLoading(true);
    try {
      // Récupération depuis Odoo (adapter selon votre modèle)
      const notifs = await odooService.getNotifications();
      setNotifications(notifs);
    } catch (error) {
      console.error('Erreur chargement notifications:', error);
      // Données de démonstration
      setNotifications(generateMockNotifications());
    } finally {
      setLoading(false);
    }
  };

  const filterNotifications = () => {
    let filtered = [...notifications];

    // Filtre par catégorie
    if (selectedFilter !== 'all') {
      filtered = filtered.filter(n => n.category === selectedFilter);
    }

    // Filtre par statut (lu/non lu)
    if (statusFilter === 'unread') {
      filtered = filtered.filter(n => !n.read);
    } else if (statusFilter === 'read') {
      filtered = filtered.filter(n => n.read);
    }

    // Filtre par date
    if (dateFilter !== 'all') {
      const now = new Date();
      filtered = filtered.filter(n => {
        const notifDate = parseNotificationDate(n.time);
        if (!notifDate) return true;

        const diffMs = now - notifDate;
        const diffDays = diffMs / (1000 * 60 * 60 * 24);

        if (dateFilter === 'today') return diffDays < 1;
        if (dateFilter === 'week') return diffDays < 7;
        if (dateFilter === 'month') return diffDays < 30;
        return true;
      });
    }

    // Filtre par recherche
    if (searchQuery) {
      filtered = filtered.filter(n => 
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.message.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Tri
    filtered.sort((a, b) => {
      const dateA = parseNotificationDate(a.time);
      const dateB = parseNotificationDate(b.time);
      
      if (!dateA || !dateB) return 0;
      
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

    setFilteredNotifications(filtered);
  };

  // Parse la date relative en objet Date
  const parseNotificationDate = (timeStr) => {
    const now = new Date();
    
    if (timeStr.includes('minute')) {
      const mins = parseInt(timeStr.match(/\d+/)?.[0] || 0);
      return new Date(now - mins * 60 * 1000);
    }
    if (timeStr.includes('heure')) {
      const hours = parseInt(timeStr.match(/\d+/)?.[0] || 0);
      return new Date(now - hours * 60 * 60 * 1000);
    }
    if (timeStr.includes('jour')) {
      const days = parseInt(timeStr.match(/\d+/)?.[0] || 0);
      return new Date(now - days * 24 * 60 * 60 * 1000);
    }
    if (timeStr.includes('semaine')) {
      const weeks = parseInt(timeStr.match(/\d+/)?.[0] || 0);
      return new Date(now - weeks * 7 * 24 * 60 * 60 * 1000);
    }
    if (timeStr === 'Hier') {
      return new Date(now - 24 * 60 * 60 * 1000);
    }
    if (timeStr === 'À l\'instant') {
      return now;
    }
    
    return null;
  };

  const markAsRead = async (id) => {
    try {
      await odooService.markNotificationAsRead(id);
      setNotifications(prev => 
        prev.map(n => n.id === id ? { ...n, read: true } : n)
      );
    } catch (error) {
      console.error('Erreur marquage lu:', error);
      // Fallback en mode démo
      setNotifications(prev => 
        prev.map(n => n.id === id ? { ...n, read: true } : n)
      );
    }
  };

  const markAllAsRead = async () => {
    try {
      await odooService.markAllNotificationsAsRead();
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    } catch (error) {
      console.error('Erreur marquage tous lus:', error);
      // Fallback en mode démo
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    }
  };

  const deleteNotification = async (id) => {
    try {
      await odooService.deleteNotification(id);
      setNotifications(prev => prev.filter(n => n.id !== id));
    } catch (error) {
      console.error('Erreur suppression:', error);
      // Fallback en mode démo
      setNotifications(prev => prev.filter(n => n.id !== id));
    }
  };

  const deleteSelected = async () => {
    try {
      await Promise.all(
        selectedNotifications.map(id => odooService.deleteNotification(id))
      );
      setNotifications(prev => 
        prev.filter(n => !selectedNotifications.includes(n.id))
      );
      setSelectedNotifications([]);
    } catch (error) {
      console.error('Erreur suppression multiple:', error);
      // Fallback en mode démo
      setNotifications(prev => 
        prev.filter(n => !selectedNotifications.includes(n.id))
      );
      setSelectedNotifications([]);
    }
  };

  const toggleSelectNotification = (id) => {
    setSelectedNotifications(prev => 
      prev.includes(id) 
        ? prev.filter(nId => nId !== id)
        : [...prev, id]
    );
  };

  const selectAll = () => {
    if (selectedNotifications.length === filteredNotifications.length) {
      setSelectedNotifications([]);
    } else {
      setSelectedNotifications(filteredNotifications.map(n => n.id));
    }
  };

  const getNotificationIcon = (type) => {
    const icons = {
      success: CheckCircle,
      warning: AlertCircle,
      info: Info,
      error: AlertCircle
    };
    return icons[type] || Info;
  };

  const getNotificationColor = (type) => {
    const colors = {
      success: 'text-green-600 bg-green-50',
      warning: 'text-orange-600 bg-orange-50',
      info: 'text-blue-600 bg-blue-50',
      error: 'text-red-600 bg-red-50'
    };
    return colors[type] || 'text-gray-600 bg-gray-50';
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Chargement des notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* En-tête */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg relative">
                <Bell className="w-6 h-6" />
                {unreadCount > 0 && (
                  <>
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs font-bold z-10">
                      {unreadCount}
                    </span>
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 animate-ping" />
                  </>
                )}
              </div>
              <div>
                <h1 className="text-3xl font-black text-gray-900">Notifications</h1>
                <p className="text-gray-600">
                  {unreadCount > 0 
                    ? `${unreadCount} notification${unreadCount > 1 ? 's' : ''} non lue${unreadCount > 1 ? 's' : ''}`
                    : 'Aucune notification non lue'
                  }
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {selectedNotifications.length > 0 && (
                <button
                  onClick={deleteSelected}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl"
                >
                  <Trash2 className="w-4 h-4" />
                  Supprimer ({selectedNotifications.length})
                </button>
              )}
              
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                >
                  <Check className="w-4 h-4" />
                  Tout marquer comme lu
                </button>
              )}
            </div>
          </div>

          {/* Barre de recherche */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher dans les notifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-10 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Filtres par catégorie */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedFilter === category.id;
              const count = category.id === 'all' 
                ? notifications.length 
                : notifications.filter(n => n.category === category.id).length;

              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedFilter(category.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200
                    ${isActive 
                      ? 'bg-blue-600 text-white shadow-lg scale-105' 
                      : 'bg-white border border-gray-200 text-gray-700 hover:border-gray-300 hover:shadow-md'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  {category.label}
                  <span className={`
                    px-2 py-0.5 rounded-full text-xs font-bold
                    ${isActive ? 'bg-white/20' : 'bg-gray-100'}
                  `}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Filtres d'affichage avancés */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2 mb-3">
              <Filter className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-semibold text-gray-700">Filtres d'affichage</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Filtre par statut */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Statut</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="all">Toutes les notifications</option>
                  <option value="unread">Non lues uniquement</option>
                  <option value="read">Lues uniquement</option>
                </select>
              </div>

              {/* Filtre par période */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Période</label>
                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="all">Toutes les périodes</option>
                  <option value="today">Aujourd'hui</option>
                  <option value="week">Cette semaine</option>
                  <option value="month">Ce mois</option>
                </select>
              </div>

              {/* Tri */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Trier par</label>
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="newest">Plus récentes</option>
                  <option value="oldest">Plus anciennes</option>
                </select>
              </div>
            </div>

            {/* Bouton réinitialiser les filtres */}
            {(statusFilter !== 'all' || dateFilter !== 'all' || sortOrder !== 'newest' || selectedFilter !== 'all' || searchQuery !== '') && (
              <div className="mt-3">
                <button
                  onClick={() => {
                    setStatusFilter('all');
                    setDateFilter('all');
                    setSortOrder('newest');
                    setSelectedFilter('all');
                    setSearchQuery('');
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
                >
                  <X className="w-4 h-4" />
                  Réinitialiser tous les filtres
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Actions de sélection */}
        {filteredNotifications.length > 0 && (
          <div className="bg-white rounded-xl shadow-md p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedNotifications.length === filteredNotifications.length}
                  onChange={selectAll}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-gray-700 font-medium">
                  {selectedNotifications.length === filteredNotifications.length 
                    ? 'Tout désélectionner' 
                    : 'Tout sélectionner'
                  }
                </span>
              </label>

              <div className="flex items-center gap-3">
                <p className="text-sm text-gray-600">
                  {filteredNotifications.length} notification{filteredNotifications.length > 1 ? 's' : ''} affichée{filteredNotifications.length > 1 ? 's' : ''}
                </p>
                {filteredNotifications.length !== notifications.length && (
                  <span className="text-xs text-blue-600 font-medium">
                    (sur {notifications.length} au total)
                  </span>
                )}
              </div>
            </div>

            {/* Indicateurs de filtres actifs */}
            {(statusFilter !== 'all' || dateFilter !== 'all' || selectedFilter !== 'all' || searchQuery !== '') && (
              <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-100">
                <span className="text-xs text-gray-500 font-medium">Filtres actifs:</span>
                
                {selectedFilter !== 'all' && (
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium flex items-center gap-1">
                    Catégorie: {categories.find(c => c.id === selectedFilter)?.label}
                  </span>
                )}
                
                {statusFilter !== 'all' && (
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium flex items-center gap-1">
                    {statusFilter === 'unread' ? 'Non lues' : 'Lues'}
                  </span>
                )}
                
                {dateFilter !== 'all' && (
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium flex items-center gap-1">
                    {dateFilter === 'today' ? 'Aujourd\'hui' : dateFilter === 'week' ? 'Cette semaine' : 'Ce mois'}
                  </span>
                )}
                
                {searchQuery !== '' && (
                  <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium flex items-center gap-1">
                    Recherche: "{searchQuery}"
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* Liste des notifications */}
        <div className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {searchQuery ? 'Aucun résultat' : 'Aucune notification'}
              </h3>
              <p className="text-gray-600">
                {searchQuery 
                  ? 'Essayez avec d\'autres mots-clés' 
                  : 'Vous êtes à jour ! Aucune nouvelle notification.'
                }
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                isSelected={selectedNotifications.includes(notification.id)}
                onSelect={() => toggleSelectNotification(notification.id)}
                onMarkAsRead={() => markAsRead(notification.id)}
                onDelete={() => deleteNotification(notification.id)}
                getIcon={getNotificationIcon}
                getColor={getNotificationColor}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// Composant carte de notification
const NotificationCard = ({ 
  notification, 
  isSelected, 
  onSelect, 
  onMarkAsRead, 
  onDelete,
  getIcon,
  getColor
}) => {
  const Icon = getIcon(notification.type);
  const colorClass = getColor(notification.type);

  return (
    <div 
      className={`
        bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-200 p-5
        ${!notification.read ? 'border-l-4 border-blue-600' : ''}
        ${isSelected ? 'ring-2 ring-blue-500' : ''}
      `}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onSelect}
          className="mt-1 w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
        />

        {/* Icône */}
        <div className={`p-3 rounded-xl ${colorClass}`}>
          <Icon className="w-5 h-5" />
        </div>

        {/* Contenu */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-bold text-gray-900 mb-1">
                {notification.title}
                {!notification.read && (
                  <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full">
                    Nouveau
                  </span>
                )}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {notification.message}
              </p>
            </div>
          </div>

          {/* Métadonnées */}
          <div className="flex items-center gap-4 text-xs text-gray-500 mt-3">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {notification.time}
            </div>
            {notification.category && (
              <span className="px-2 py-1 bg-gray-100 rounded-full">
                {notification.categoryLabel}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 mt-4">
            {!notification.read && (
              <button
                onClick={onMarkAsRead}
                className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
              >
                <Check className="w-4 h-4" />
                Marquer comme lu
              </button>
            )}
            <button
              onClick={onDelete}
              className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
            >
              <Trash2 className="w-4 h-4" />
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Génération de notifications de démonstration
const generateMockNotifications = () => {
  return [
    {
      id: 1,
      title: 'Nouvelle mission assignée',
      message: 'Vous avez été assigné à la mission "Maintenance réseau Abidjan" prévue pour le 20 janvier 2026',
      type: 'info',
      category: 'missions',
      categoryLabel: 'Missions',
      read: false,
      time: 'Il y a 5 minutes'
    },
    {
      id: 2,
      title: 'Demande de congé approuvée',
      message: 'Votre demande de congé du 15 au 20 janvier a été approuvée par votre responsable',
      type: 'success',
      category: 'holidays',
      categoryLabel: 'Congés',
      read: false,
      time: 'Il y a 1 heure'
    },
    {
      id: 3,
      title: 'Formation obligatoire',
      message: 'Inscription requise pour la formation "Sécurité en hauteur" avant le 30 janvier 2026',
      type: 'warning',
      category: 'training',
      categoryLabel: 'Formations',
      read: false,
      time: 'Il y a 2 heures'
    },
    {
      id: 4,
      title: 'Évaluation annuelle disponible',
      message: 'Votre évaluation annuelle 2025 est prête à être complétée. Merci de la remplir avant le 31 janvier',
      type: 'info',
      category: 'appraisals',
      categoryLabel: 'Évaluations',
      read: true,
      time: 'Hier à 14:30'
    },
    {
      id: 5,
      title: 'Mission terminée avec succès',
      message: 'La mission "Installation antenne San Pedro" a été marquée comme terminée. Rapport final disponible',
      type: 'success',
      category: 'missions',
      categoryLabel: 'Missions',
      read: true,
      time: 'Il y a 2 jours'
    },
    {
      id: 6,
      title: 'Nouveau membre dans l\'équipe',
      message: 'Jean Kouassi a rejoint votre équipe en tant qu\'ingénieur réseau',
      type: 'info',
      category: 'team',
      categoryLabel: 'Équipe',
      read: true,
      time: 'Il y a 3 jours'
    },
    {
      id: 7,
      title: 'Rappel: Formation à venir',
      message: 'La formation "Cybersécurité avancée" commence demain à 9h00 en salle de conférence A',
      type: 'warning',
      category: 'training',
      categoryLabel: 'Formations',
      read: true,
      time: 'Il y a 3 jours'
    },
    {
      id: 8,
      title: 'Mission en retard',
      message: 'ATTENTION: La mission "Audit DFC" a dépassé sa date limite prévue. Action requise',
      type: 'error',
      category: 'missions',
      categoryLabel: 'Missions',
      read: true,
      time: 'Il y a 5 jours'
    },
    {
      id: 9,
      title: 'Demande de congé en attente',
      message: 'Votre demande de congé du 1er au 5 février est en attente de validation',
      type: 'info',
      category: 'holidays',
      categoryLabel: 'Congés',
      read: true,
      time: 'Il y a 1 semaine'
    },
    {
      id: 10,
      title: 'Certificat de formation disponible',
      message: 'Votre certificat pour la formation "Gestion de projet" est disponible au téléchargement',
      type: 'success',
      category: 'training',
      categoryLabel: 'Formations',
      read: true,
      time: 'Il y a 1 semaine'
    }
  ];
};

export default NotificationsPage;
