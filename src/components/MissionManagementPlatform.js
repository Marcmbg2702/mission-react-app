import React, { useState, useEffect } from 'react';
import { useActions } from '../context/ActionsContext';
import { useAuth } from '../context/UserAuthContext';
import {
  Calendar, Users, MapPin, Clock, FileText, TrendingUp, AlertCircle,
  CheckCircle, XCircle, MoreVertical, Plus, Search, Filter, Download,
  Bell, Settings, User, LogOut, BarChart3, PieChart, Activity, DollarSign,
  Target, Briefcase, Send, Paperclip, MessageSquare, Eye, Edit, Trash2,
  ChevronRight, Star, Award, Zap, Shield, Map, Home, LayoutGrid, List
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, PieChart as RechartPie, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import MissionDetailModal from './MissionDetailModal';
import MissionCreateModal from './MissionCreateModal';
import './MissionManagementPlatform.css';

const MissionManagementPlatform = () => {
  const actions = useActions();
  const { user } = useAuth();
  const isUser = user?.role === 'user';
  const [activeTab, setActiveTab] = useState(isUser ? 'missions' : 'dashboard');
  const [selectedMission, setSelectedMission] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMissionModal, setShowMissionModal] = useState(actions.showNewMission || false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // Listen to context changes
  useEffect(() => {
    if (actions.showNewMission) {
      setShowMissionModal(true);
    }
  }, [actions.showNewMission]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Données de démonstration (à remplacer par des données Odoo)
  const missions = [
    {
      id: 1,
      title: "Audit Qualité de Service - Opérateurs Mobiles",
      status: "in_progress",
      priority: "haute",
      team: ["Jean Kouassi", "Marie Diallo", "Kofi Mensah"],
      teamAvatars: ["JK", "MD", "KM"],
      location: "Abidjan, Plateau",
      startDate: "2024-12-01",
      endDate: "2024-12-15",
      progress: 65,
      budget: "2,500,000 FCFA",
      budgetUsed: "1,625,000 FCFA",
      description: "Évaluation de la qualité de service des principaux opérateurs mobiles",
      tasks: 12,
      tasksCompleted: 8,
      comments: 24,
      documents: 8,
      riskLevel: "moyen"
    },
    {
      id: 2,
      title: "Inspection Infrastructure Réseau - San Pedro",
      status: "planned",
      priority: "moyenne",
      team: ["Amara Traoré", "Fatou Camara"],
      teamAvatars: ["AT", "FC"],
      location: "San Pedro",
      startDate: "2024-12-10",
      endDate: "2024-12-20",
      progress: 0,
      budget: "1,800,000 FCFA",
      budgetUsed: "0 FCFA",
      description: "Vérification des infrastructures télécoms dans la région",
      tasks: 8,
      tasksCompleted: 0,
      comments: 5,
      documents: 3,
      riskLevel: "faible"
    },
    {
      id: 3,
      title: "Conformité RGPD - Entreprises Télécoms",
      status: "completed",
      priority: "haute",
      team: ["Ibrahim Sanogo", "Claire Bamba", "Yao N'Guessan"],
      teamAvatars: ["IS", "CB", "YN"],
      location: "Abidjan",
      startDate: "2024-11-15",
      endDate: "2024-11-30",
      progress: 100,
      budget: "3,200,000 FCFA",
      budgetUsed: "3,100,000 FCFA",
      description: "Audit de conformité aux normes de protection des données",
      tasks: 15,
      tasksCompleted: 15,
      comments: 42,
      documents: 15,
      riskLevel: "faible"
    }
  ];

  const performanceData = [
    { month: 'Juil', missions: 8, budget: 85 },
    { month: 'Août', missions: 12, budget: 78 },
    { month: 'Sept', missions: 10, budget: 92 },
    { month: 'Oct', missions: 15, budget: 88 },
    { month: 'Nov', missions: 14, budget: 95 },
    { month: 'Déc', missions: 12, budget: 68 }
  ];

  const budgetData = [
    { name: 'Utilisé', value: 68, color: '#3B82F6' },
    { name: 'Disponible', value: 32, color: '#E5E7EB' }
  ];

  const teamMembers = [
    { name: "Jean Kouassi", role: "Chef de Projet", missions: 5, avatar: "JK", rating: 4.8, status: "actif" },
    { name: "Marie Diallo", role: "Inspectrice Technique", missions: 4, avatar: "MD", rating: 4.9, status: "actif" },
    { name: "Amara Traoré", role: "Auditeur Senior", missions: 3, avatar: "AT", rating: 4.7, status: "congé" },
    { name: "Claire Bamba", role: "Juriste Réglementaire", missions: 6, avatar: "CB", rating: 5.0, status: "actif" },
  ];

  const upcomingDeadlines = [
    { mission: "Audit Qualité de Service", date: "2024-12-15", daysLeft: 11, priority: "haute" },
    { mission: "Formation Agents", date: "2024-12-08", daysLeft: 4, priority: "moyenne" },
    { mission: "Inspection San Pedro", date: "2024-12-20", daysLeft: 16, priority: "basse" }
  ];

  const notifications = [
    { id: 1, type: "urgent", message: "Rapport d'audit à valider pour la mission #1", time: "Il y a 5 min" },
    { id: 2, type: "info", message: "Nouvelle mission assignée à votre équipe", time: "Il y a 1h" },
    { id: 3, type: "success", message: "Mission San Pedro validée avec succès", time: "Il y a 3h" }
  ];

  const filteredMissions = missions.filter(mission => {
    const matchesStatus = filterStatus === 'all' || mission.status === filterStatus;
    const matchesSearch = searchQuery === '' || 
      mission.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mission.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mission.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const stats = [
    {
      label: "Missions Actives",
      value: missions.filter(m => m.status === 'in_progress').length,
      icon: Activity,
      color: "text-blue-600",
      bg: "bg-blue-50",
      trend: "+2 cette semaine",
      trendUp: true
    },
    {
      label: "Taux de Réussite",
      value: "94%",
      icon: TrendingUp,
      color: "text-green-600",
      bg: "bg-green-50",
      trend: "+3% ce mois",
      trendUp: true
    },
    {
      label: "Équipes Mobilisées",
      value: teamMembers.filter(t => t.status === 'actif').length,
      icon: Users,
      color: "text-purple-600",
      bg: "bg-purple-50",
      trend: "1 en congé",
      trendUp: false
    },
    {
      label: "Budget Utilisé",
      value: "68%",
      icon: DollarSign,
      color: "text-orange-600",
      bg: "bg-orange-50",
      trend: "Dans la cible",
      trendUp: true
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'planned': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'suspended': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'in_progress': return <Clock className="w-4 h-4" />;
      case 'planned': return <Calendar className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'suspended': return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'élevé': return 'text-red-600 bg-red-50';
      case 'moyen': return 'text-orange-600 bg-orange-50';
      case 'faible': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'haute': return 'text-red-600';
      case 'moyenne': return 'text-orange-600';
      case 'basse': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const renderMissionsList = () => (
    <div className="space-y-6">
      {/* Header avec recherche et filtres */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Mes Missions</h1>
            <p className="text-sm text-gray-600">Gérez et créez vos missions</p>
          </div>
          <button
            onClick={() => setShowMissionModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all shadow-md"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Nouvelle Mission</span>
          </button>
        </div>

        {/* Barre de recherche */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher une mission..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Filtres et Toggle d'affichage */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {['all', 'in_progress', 'planned', 'completed'].map(status => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filterStatus === status
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status === 'all' ? 'Toutes' : status === 'in_progress' ? 'En cours' : status === 'planned' ? 'Planifiées' : 'Terminées'}
              </button>
            ))}
          </div>

          <div className="flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'grid' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              title="Affichage Grille"
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'list' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              title="Affichage Liste"
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Liste des missions */}
      {filteredMissions.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucune mission trouvée</h3>
          <p className="text-gray-600 mb-6">
            {searchQuery ? 'Aucune mission ne correspond à votre recherche.' : 'Vous n\'avez pas encore de missions.'}
          </p>
          <button
            onClick={() => setShowMissionModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Créer ma première mission
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredMissions.map(mission => (
            <div
              key={mission.id}
              className="border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-lg transition-all cursor-pointer bg-gradient-to-br from-white to-gray-50"
              onClick={() => setSelectedMission(mission)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">{mission.title}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(mission.status)}`}>
                      {getStatusIcon(mission.status)}
                      {mission.status === 'in_progress' ? 'En cours' : mission.status === 'planned' ? 'Planifiée' : mission.status === 'completed' ? 'Terminée' : mission.status}
                    </span>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getRiskColor(mission.riskLevel)}`}>
                      <Shield className="w-3 h-3 inline mr-1" />
                      {mission.riskLevel}
                    </span>
                  </div>
                </div>
                <span className={`${getPriorityColor(mission.priority)} text-xs font-bold uppercase`}>
                  ● {mission.priority}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-4">{mission.description}</p>

              <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {mission.location}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {mission.endDate}
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex -space-x-2">
                  {mission.teamAvatars.slice(0, 3).map((avatar, idx) => (
                    <div key={idx} className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white text-xs font-semibold border-2 border-white">
                      {avatar}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-gray-600">+{mission.team.length} membres</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Progression</span>
                  <span className="font-semibold text-gray-900">{mission.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-blue-700 h-2.5 rounded-full transition-all"
                    style={{ width: `${mission.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                <div className="flex gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <FileText className="w-4 h-4" />
                    {mission.documents}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-4 h-4" />
                    {mission.comments}
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    {mission.tasksCompleted}/{mission.tasks}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Mission</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Statut / Risque</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Lieu / Date</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Progression</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredMissions.map(mission => (
                  <tr 
                    key={mission.id} 
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedMission(mission)}
                  >
                    <td className="px-6 py-4">
                      <p className="font-semibold text-gray-900 truncate max-w-xs">{mission.title}</p>
                      <p className="text-xs text-gray-500 mt-1 truncate max-w-xs">{mission.description}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1.5">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold w-fit ${getStatusColor(mission.status)}`}>
                          {getStatusIcon(mission.status)}
                          {mission.status === 'in_progress' ? 'En cours' : mission.status === 'planned' ? 'Planifiée' : 'Terminée'}
                        </span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold w-fit ${getRiskColor(mission.riskLevel)}`}>
                          <Shield className="w-3 h-3" />
                          {mission.riskLevel}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {mission.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {mission.endDate}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-32">
                        <div className="flex items-center justify-between text-[10px] mb-1">
                          <span className="font-bold text-gray-900">{mission.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div
                            className="bg-blue-600 h-1.5 rounded-full"
                            style={{ width: `${mission.progress}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                        <Eye className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}}
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className={`text-xs font-medium ${stat.trendUp ? 'text-green-600' : 'text-gray-600'}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-sm text-gray-600 font-medium mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Performance Mensuelle
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorMissions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" style={{ fontSize: '12px' }} />
              <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
              <Tooltip />
              <Area type="monotone" dataKey="missions" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorMissions)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-blue-600" />
            Utilisation du Budget
          </h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <RechartPie>
                <Pie
                  data={budgetData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {budgetData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartPie>
            </ResponsiveContainer>
          </div>
          <div className="text-center mt-4">
            <p className="text-3xl font-bold text-blue-600">68%</p>
            <p className="text-sm text-gray-600">Budget consommé</p>
          </div>
        </div>
      </div>

      {/* Missions Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <h2 className="text-xl font-bold text-gray-900">Missions en Cours</h2>
          <div className="flex flex-wrap gap-3">
            <div className="flex gap-2">
              {['all', 'in_progress', 'planned', 'completed'].map(status => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    filterStatus === status
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status === 'all' ? 'Toutes' : status.replace('_', ' ')}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowMissionModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
            >
              <Plus className="w-4 h-4" />
              Nouvelle Mission
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredMissions.map(mission => (
            <div
              key={mission.id}
              className="border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-lg transition-all cursor-pointer bg-gradient-to-br from-white to-gray-50"
              onClick={() => setSelectedMission(mission)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">{mission.title}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(mission.status)}`}>
                      {getStatusIcon(mission.status)}
                      {mission.status.replace('_', ' ')}
                    </span>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getRiskColor(mission.riskLevel)}`}>
                      <Shield className="w-3 h-3 inline mr-1" />
                      {mission.riskLevel}
                    </span>
                  </div>
                </div>
                <span className={`${getPriorityColor(mission.priority)} text-xs font-bold uppercase`}>
                  ● {mission.priority}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-4">{mission.description}</p>

              <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {mission.location}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {mission.endDate}
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex -space-x-2">
                  {mission.teamAvatars.slice(0, 3).map((avatar, idx) => (
                    <div key={idx} className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white text-xs font-semibold border-2 border-white">
                      {avatar}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-gray-600">+{mission.team.length} membres</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Progression</span>
                  <span className="font-semibold text-gray-900">{mission.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-blue-700 h-2.5 rounded-full transition-all"
                    style={{ width: `${mission.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                <div className="flex gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <FileText className="w-4 h-4" />
                    {mission.documents}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-4 h-4" />
                    {mission.comments}
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    {mission.tasksCompleted}/{mission.tasks}
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Team Performance */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Performance de l'Équipe
          </h3>
          <div className="space-y-3">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-semibold">
                    {member.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{member.name}</p>
                    <p className="text-sm text-gray-600">{member.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">{member.missions} missions</p>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-medium">{member.rating}</span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    member.status === 'actif' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {member.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            Échéances Proches
          </h3>
          <div className="space-y-3">
            {upcomingDeadlines.map((deadline, idx) => (
              <div key={idx} className="p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg border border-orange-200">
                <p className="font-medium text-gray-900 mb-2">{deadline.mission}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{deadline.date}</span>
                  <span className={`font-bold ${
                    deadline.daysLeft <= 5 ? 'text-red-600' : 'text-orange-600'
                  }`}>
                    {deadline.daysLeft} jours
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${isUser ? 'bg-gray-100' : 'bg-white'}`}>
      {selectedMission && (
        <MissionDetailModal
          mission={selectedMission}
          onClose={() => setSelectedMission(null)}
          getStatusColor={getStatusColor}
          getStatusIcon={getStatusIcon}
          getRiskColor={getRiskColor}
          getPriorityColor={getPriorityColor}
        />
      )}

      {showMissionModal && (
        <MissionCreateModal onClose={() => {
          setShowMissionModal(false);
          actions.closeNewMission();
        }} />
      )}

      {/* Header (unpinned for scroll) */}
      {!isUser && (
        <header className="bg-white border-b border-gray-200 shadow-sm relative z-10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-2.5 rounded-lg">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">ARTCI Mission Manager</h1>
                  <p className="text-sm text-gray-600">Plateforme de Gestion des Missions</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative hidden md:block">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Rechercher une mission..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                  />
                </div>

                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                  </button>

                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <h3 className="font-semibold text-gray-900">Notifications</h3>
                      </div>
                      {notifications.map(notif => (
                        <div key={notif.id} className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                          <p className="text-sm text-gray-900">{notif.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                  <div className="text-right hidden md:block">
                    <p className="text-sm font-medium text-gray-900">{user?.name || 'Admin ARTCI'}</p>
                    <p className="text-xs text-gray-600 capitalize">{user?.role || 'Superviseur'}</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white font-semibold">
                    {user?.name?.split(' ').map(n => n[0]).join('').substring(0, 2) || 'AD'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="w-full p-6">
        {isUser ? renderMissionsList() : renderDashboard()}
      </main>
    </div>
  );
};

export default MissionManagementPlatform;
