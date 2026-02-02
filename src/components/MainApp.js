import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/UserAuthContext';
import { ActionsProvider, useActions } from '../context/ActionsContext';
import { showSuccess, showError, showWarning, showInfo } from '../utils/alertUtils';
import Dashboard from './Dashboard';
import MissionManagementPlatform from './MissionManagementPlatform';
import HolidayManagement from './HolidayManagement';
import ReportsManagement from './ReportsManagement';
import UserManagement from './UserManagement';
import UserDirectories from './UserDirectories';
import TrainingManagement from './TrainingManagement';
import AppraisalManagement from './AppraisalManagement';
import CalendarPage from './CalendarPage';
import PlanningPage from './PlanningPage';
import FollowupPage from './FollowupPage';
import AbsencesReprise from './AbsencesReprise';
import ReprisesManagement from './ReprisesManagement';
import UserAbsences from './UserAbsences';
import NotificationsPage from './NotificationsPage';
import UserProfileMenu from './UserProfileMenu';
import { LayoutDashboard, Calendar, Clock, BookOpen, Award, Menu, X, Settings, Wrench, Building2, FileText, BarChart3, CalendarDays, GanttChart, Users, TrendingUp, Plus, ClipboardList, CheckCircle, Lock } from 'lucide-react';
import '../index.css';

function MainAppContent() {
  const actions = useActions();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [navbarVisible, setNavbarVisible] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const [showNewActionMenu, setShowNewActionMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const lastScrollRef = useRef(0);
  const contentRef = useRef(null);

  // ============ DÉTERMINER LE RÔLE DE L'UTILISATEUR ============
  const userRole = user?.role || 'user';
  const isAdmin = userRole === 'admin';
  const isSupervisor = userRole === 'supervisor';
  const isUser = userRole === 'user';

  // ============ MENU POUR LES USERS STANDARDS ============
  const userMenuItems = [
    { id: 'missions', name: 'Missions', icon: Calendar, component: MissionManagementPlatform },
    { id: 'absences', name: 'Absences', icon: ClipboardList, component: UserAbsences },
    { id: 'holidays', name: 'Congés', icon: Clock, component: HolidayManagement },
    { id: 'trainings', name: 'Formations', icon: BookOpen, component: TrainingManagement },
    { id: 'calendar', name: 'Calendrier', icon: CalendarDays, component: CalendarPage }
  ];

  // ============ MENU POUR LES SUPERVISEURS ET ADMINS ============
  const supervisorMenuItems = [
    { id: 'dashboard', name: 'Tableau de Bord', icon: LayoutDashboard, component: Dashboard },
    { id: 'missions', name: 'Missions', icon: Calendar, component: MissionManagementPlatform },
    { id: 'holidays', name: 'Congés', icon: Clock, component: HolidayManagement },
    { id: 'rapports', name: 'Rapports', icon: FileText, component: ReportsManagement },
    { id: 'directions', name: 'Annuaire', icon: Users, component: UserDirectories },
    { id: 'trainings', name: 'Formations', icon: BookOpen, component: TrainingManagement },
    { id: 'appraisals', name: 'Évaluations', icon: Award, component: AppraisalManagement },
    { id: 'followups', name: 'Suivis', icon: GanttChart, component: FollowupPage },
    { id: 'calendar', name: 'Calendrier', icon: CalendarDays, component: CalendarPage },
    { id: 'planning', name: 'Planning', icon: GanttChart, component: PlanningPage }
  ];

  // ============ VUES ADDITIONNELLES (accessibles via navigation, non dans le menu) ============
  const additionalViews = [
    { id: 'notifications', name: 'Notifications', component: NotificationsPage }
  ];

  // ============ SÉLECTIONNER LES ITEMS DE MENU SELON LE RÔLE ============
  const menuItems = isUser ? userMenuItems : supervisorMenuItems;

  // ============ TOUTES LES VUES DISPONIBLES ============
  const allViews = [...menuItems, ...additionalViews];

  // ============ DÉTERMINER LA VUE PAR DÉFAUT SELON LE RÔLE ============
  const defaultView = isUser ? 'missions' : 'dashboard';

  // ============ INITIALISER LA VUE AVEC LA VALEUR PAR DÉFAUT SELON LE RÔLE ============
  const [currentView, setCurrentView] = useState(defaultView);

  // ============ VÉRIFIER L'ACCÈS À LA VUE ACTUELLE ============
  const hasAccessToView = allViews.some(item => item.id === currentView);

  // ============ GÉRER LA NAVIGATION DEPUIS D'AUTRES COMPOSANTS ============
  useEffect(() => {
    const handleNavigate = (event) => {
      const viewId = event.detail;
      if (allViews.some(item => item.id === viewId)) {
        setCurrentView(viewId);
        // Fermer la sidebar sur mobile après navigation
        if (window.innerWidth < 768) {
          setSidebarOpen(false);
        }
      }
    };

    window.addEventListener('navigate', handleNavigate);
    return () => window.removeEventListener('navigate', handleNavigate);
  }, [allViews]);

  // ============ REDIRECTION AUTOMATIQUE SI ACCÈS REFUSÉ OU CHANGEMENT DE RÔLE ============
  useEffect(() => {
    if (!hasAccessToView) {
      setCurrentView(defaultView);
    }
  }, [userRole, currentView, hasAccessToView, defaultView]);

  const CurrentComponent = allViews.find(item => item.id === currentView)?.component || Dashboard;

  useEffect(() => {
    const handleScroll = () => {
      const el = contentRef.current;
      if (!el) return;

      const current = el.scrollTop;
      const last = lastScrollRef.current;

      if (current < last || current < 50) {
        setNavbarVisible(true);
      } else if (current > last && current > 100) {
        setNavbarVisible(false);
      }

      lastScrollRef.current = current;
    };

    const el = contentRef.current;
    if (!el) return undefined;

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`flex h-screen ${user?.role === 'user' ? 'bg-gray-100' : 'bg-white'}`}>
      {/* Sidebar */}
      <div className={`bg-gray-900 text-white transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-0'} overflow-hidden`}>
        {/* Info utilisateur */}
        {sidebarOpen && (
          <div className="px-6 py-4 border-b border-gray-700 bg-gray-800/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{user?.name || 'Utilisateur'}</p>
                <p className="text-xs text-gray-400 capitalize">
                  {isAdmin ? '👨‍💼 Admin' : isSupervisor ? '👔 Superviseur' : '👤 Utilisateur'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
                  currentView === item.id
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
                title={item.name}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="font-medium text-sm">{item.name}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div ref={contentRef} className="flex-1 overflow-auto flex flex-col">
        {/* Top Bar fixed */}
        <div className="relative z-[60] bg-white/95 backdrop-blur border-b border-gray-200 px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-600 hover:text-gray-900"
              aria-label="Ouvrir/fermer le menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            <span className="hidden sm:block text-sm font-medium text-gray-800">ARTCI Mission Manager</span>
          </div>
          
          {/* Right side buttons */}
          <div className="flex items-center gap-2 sm:gap-4 ml-auto">
            {/* Outils Button - Only for Admin/Supervisor */}
            {user?.role !== 'user' && (
            <div className="relative">
              <button
                onClick={() => {
                  setShowServices(!showServices);
                  setShowSettings(false);
                  setShowUserMenu(false);
                }}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Outils"
                title="Outils"
              >
                <Wrench className="w-5 h-5" />
              </button>
              
              {showServices && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-[70]">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-900 text-sm">Outils</h3>
                  </div>
                  <button 
                    onClick={() => {
                      showInfo('Export des données - Fonction en cours de développement');
                      setShowServices(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700">
                    Export des données
                  </button>
                  <button 
                    onClick={() => {
                      showInfo('Génération de rapports - Fonction en cours de développement');
                      setShowServices(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700">
                    Génération de rapports
                  </button>
                  <button 
                    onClick={() => {
                      showInfo('Intégrations externes - Fonction en cours de développement');
                      setShowServices(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700">
                    Intégrations externes
                  </button>
                  <button 
                    onClick={() => {
                      showInfo('Support technique - Nous contacter à support@artci.com');
                      setShowServices(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700">
                    Support technique
                  </button>
                </div>
              )}
            </div>
            )}

            {/* Settings Button - Only for Admin/Supervisor */}
            {user?.role !== 'user' && (
            <div className="relative">
              <button
                onClick={() => {
                  setShowSettings(!showSettings);
                  setShowServices(false);
                  setShowUserMenu(false);
                }}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Paramètres"
                title="Paramètres"
              >
                <Settings className="w-5 h-5" />
              </button>

              {showSettings && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-[70]">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-900 text-sm">Paramètres</h3>
                  </div>
                  <button 
                    onClick={() => {
                      showInfo('Ouvrir les préférences utilisateur');
                      setShowSettings(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700">
                    Préférences utilisateur
                  </button>
                  <button 
                    onClick={() => {
                      showInfo('Gérer la confidentialité et la sécurité');
                      setShowSettings(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700">
                    Confidentialité et sécurité
                  </button>
                  <button 
                    onClick={() => {
                      showInfo('Configurer les notifications');
                      setShowSettings(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700">
                    Notifications
                  </button>
                  <button 
                    onClick={() => {
                      showInfo('Gérer les intégrations');
                      setShowSettings(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700">
                    Intégrations
                  </button>
                </div>
              )}
            </div>
            )}

            {/* Nouvelle Action Button */}
            <div className="relative">
              <button
                onClick={() => setShowNewActionMenu(!showNewActionMenu)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl transition-shadow"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline text-sm font-medium">Nouvelle action</span>
              </button>

              {showNewActionMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-[70]">
                  <button
                    onClick={() => {
                      actions.openNewMission();
                      setCurrentView('missions');
                      setShowNewActionMenu(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-blue-50 text-sm text-gray-700 flex items-center gap-3 group"
                  >
                    <Calendar className="w-4 h-4 text-blue-600 group-hover:text-blue-700" />
                    <span className="font-medium">Nouvelle mission</span>
                  </button>
                  <button
                    onClick={() => {
                      actions.openNewHoliday();
                      setCurrentView('holidays');
                      setShowNewActionMenu(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-orange-50 text-sm text-gray-700 flex items-center gap-3 group"
                  >
                    <Clock className="w-4 h-4 text-orange-600 group-hover:text-orange-700" />
                    <span className="font-medium">Nouvelle demande de congé</span>
                  </button>
                  {user?.role !== 'user' && (
                    <button
                      onClick={() => {
                        actions.openNewUser();
                        setCurrentView('directions');
                        setShowNewActionMenu(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-purple-50 text-sm text-gray-700 flex items-center gap-3 group"
                    >
                      <Users className="w-4 h-4 text-purple-600 group-hover:text-purple-700" />
                      <span className="font-medium">Créer un utilisateur</span>
                    </button>
                  )}
                  <button
                    onClick={() => {
                      actions.openNewTraining();
                      setCurrentView('trainings');
                      setShowNewActionMenu(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-green-50 text-sm text-gray-700 flex items-center gap-3 group"
                  >
                    <BookOpen className="w-4 h-4 text-green-600 group-hover:text-green-700" />
                    <span className="font-medium">Nouvelle formation</span>
                  </button>
                  <button
                    onClick={() => {
                      actions.openNewPlanning();
                      setCurrentView('planning');
                      setShowNewActionMenu(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-indigo-50 text-sm text-gray-700 flex items-center gap-3 group border-t border-gray-100 mt-1 pt-3"
                  >
                    <GanttChart className="w-4 h-4 text-indigo-600 group-hover:text-indigo-700" />
                    <span className="font-medium">Nouveau planning</span>
                  </button>
                </div>
              )}
            </div>

            {/* User Profile Menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowUserMenu(!showUserMenu);
                  setShowServices(false);
                  setShowSettings(false);
                }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <img 
                  src={user?.avatar} 
                  alt={user?.name}
                  className="w-7 h-7 rounded-full"
                />
                <div className="hidden sm:flex flex-col items-start">
                  <span className="text-sm font-medium text-gray-900">{user?.name}</span>
                  <span className="text-xs text-gray-500 capitalize">{user?.role}</span>
                </div>
              </button>

              {showUserMenu && (
                <UserProfileMenu 
                  user={user}
                  onLogout={() => {
                    showWarning('Déconnexion en cours...');
                    setTimeout(() => {
                      logout();
                      setShowUserMenu(false);
                    }, 800);
                  }}
                  onClose={() => setShowUserMenu(false)}
                />
              )}
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          <div key={currentView} className="animate-fade-in min-h-full">
            <CurrentComponent />
          </div>
        </div>
      </div>
    </div>
  );
}

function MainApp() {
  return (
    <ActionsProvider>
      <MainAppContent />
    </ActionsProvider>
  );
}

export default MainApp;
