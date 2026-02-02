import React, { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import {
  LayoutDashboard,
  Bell,
  Plus,
  Filter,
  Target,
  Clock,
  BookOpen,
  Award,
  BarChart3,
  Search,
  AlertCircle,
  FileText,
  DollarSign,
} from 'lucide-react';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);

  // Navigation vers la page de notifications
  const navigateToNotifications = () => {
    window.dispatchEvent(new CustomEvent('navigate', { detail: 'notifications' }));
  };

  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(id);
  }, []);

  const stats = {
    missions: { total: 45, active: 12, completed: 28, delayed: 5 },
    holidays: { total: 89, approved: 72, pending: 12, rejected: 5 },
    trainings: { total: 23, ongoing: 4, completed: 19 },
    appraisals: { total: 156, completed: 142, pending: 14 },
  };

  const notifications = [
    {
      id: 1,
      type: 'mission',
      title: 'Nouvelle mission assignée',
      message: 'Mission "Audit DSI" vous a été assignée',
      time: 'Il y a 2h',
      read: false,
      icon: Target,
      color: 'blue',
    },
    {
      id: 2,
      type: 'holiday',
      title: 'Demande de congé approuvée',
      message: 'Votre demande de congé du 15-20 Jan a été approuvée',
      time: 'Il y a 5h',
      read: false,
      icon: Clock,
      color: 'green',
    },
    {
      id: 3,
      type: 'training',
      title: 'Formation à venir',
      message: 'Formation "Cybersécurité" commence demain à 9h',
      time: 'Il y a 1j',
      read: true,
      icon: BookOpen,
      color: 'purple',
    },
    {
      id: 4,
      type: 'appraisal',
      title: 'Évaluation en attente',
      message: 'Votre évaluation annuelle nécessite votre attention',
      time: 'Il y a 2j',
      read: true,
      icon: Award,
      color: 'amber',
    },
    {
      id: 5,
      type: 'alert',
      title: 'Mission en retard',
      message: 'La mission "Audit DFC" a dépassé sa date limite',
      time: 'Il y a 3j',
      read: true,
      icon: AlertCircle,
      color: 'red',
    },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const monthlyData = [
    { month: 'Jan', missions: 8, congés: 12, formations: 3 },
    { month: 'Fév', missions: 10, congés: 14, formations: 4 },
    { month: 'Mar', missions: 12, congés: 11, formations: 5 },
    { month: 'Avr', missions: 15, congés: 13, formations: 6 },
    { month: 'Mai', missions: 14, congés: 15, formations: 7 },
    { month: 'Juin', missions: 18, congés: 18, formations: 8 },
  ];

  const departmentData = [
    { name: 'DG', missions: 8, performance: 92 },
    { name: 'DSI', missions: 12, performance: 88 },
    { name: 'DFC', missions: 9, performance: 85 },
    { name: 'DAG', missions: 10, performance: 90 },
    { name: 'RH', missions: 6, performance: 87 },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-blue-400 border-t-blue-600 animate-spin" />
          <div
            className="absolute inset-0 w-16 h-16 rounded-full border-4 border-purple-300 border-b-purple-600 animate-spin"
            style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-blue-700 uppercase tracking-[0.15em]">ARTCI • Tableau de bord</p>
              <h1 className="text-3xl md:text-4xl font-black text-gray-900">Vue d’ensemble des modules</h1>
              <p className="text-gray-600">Suivi global des missions, congés, formations et évaluations.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-800 shadow-sm hover:shadow-md transition-all duration-200 hover:border-blue-300"
              >
                <Bell className="w-4 h-4 text-blue-600" /> 
                Notifications
                {unreadCount > 0 && (
                  <>
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs font-bold z-10">
                      {unreadCount}
                    </span>
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 animate-ping" />
                  </>
                )}
              </button>
              
              {showNotifications && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowNotifications(false)}
                  />
                  <div className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 max-h-[600px] overflow-hidden">
                    <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-blue-100">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-gray-900">Notifications</h3>
                        {unreadCount > 0 && (
                          <span className="px-2 py-1 rounded-full bg-red-500 text-white text-xs font-bold">
                            {unreadCount} non lue{unreadCount > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="overflow-y-auto max-h-[500px]">
                      {notifications.map((notif) => (
                        <NotificationItem key={notif.id} notification={notif} />
                      ))}
                    </div>
                    <div className="p-3 border-t border-gray-200 bg-gray-50">
                      <button 
                        onClick={navigateToNotifications}
                        className="w-full text-center text-sm text-blue-600 hover:text-blue-800 font-semibold"
                      >
                        Voir toutes les notifications
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl">
              <Plus className="w-4 h-4" /> Nouvelle action
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <KpiCard title="Missions actives" value={stats.missions.active} subtitle={`${stats.missions.total} au total`} icon={Target} gradient="from-blue-500 via-blue-600 to-blue-700" />
          <KpiCard title="Congés approuvés" value={stats.holidays.approved} subtitle={`${stats.holidays.total} demandes`} icon={Clock} gradient="from-amber-500 via-amber-600 to-amber-700" />
          <KpiCard title="Formations en cours" value={stats.trainings.ongoing} subtitle={`${stats.trainings.total} planifiées`} icon={BookOpen} gradient="from-emerald-500 via-emerald-600 to-emerald-700" />
          <KpiCard title="Évaluations complétées" value={stats.appraisals.completed} subtitle={`${stats.appraisals.total} au total`} icon={Award} gradient="from-violet-500 via-violet-600 to-violet-700" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Performance mensuelle</h2>
                <p className="text-sm text-gray-500">Missions, congés et formations</p>
              </div>
              <Filter className="w-5 h-5 text-blue-600" />
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={monthlyData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip />
                <Area type="monotone" dataKey="missions" stackId="1" stroke="#3B82F6" fill="#BFDBFE" />
                <Area type="monotone" dataKey="congés" stackId="1" stroke="#F59E0B" fill="#FDE68A" />
                <Area type="monotone" dataKey="formations" stackId="1" stroke="#10B981" fill="#A7F3D0" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Répartition & performance</h2>
                <p className="text-sm text-gray-500">Par département</p>
              </div>
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip />
                <Legend />
                <Bar dataKey="missions" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="performance" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Synthèse rapide</h2>
            <Search className="w-5 h-5 text-blue-600" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoCard title="Alertes" value="5" icon={AlertCircle} color="red" />
            <InfoCard title="Rapports à générer" value="3" icon={FileText} color="amber" />
          </div>
        </div>
      </div>
    </div>
  );
};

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

const InfoCard = ({ title, value, icon: Icon, color }) => {
  const colors = {
    red: 'bg-red-50 text-red-700 border-red-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  }[color] || 'bg-gray-50 text-gray-700 border-gray-200';

  return (
    <div className={`flex items-center gap-3 rounded-xl p-4 border ${colors} shadow-sm`}>
      <div className="p-3 rounded-lg bg-white shadow-inner">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-xs font-semibold text-gray-500">{title}</p>
        <p className="text-xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
};

const NotificationItem = ({ notification }) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
    amber: 'bg-amber-100 text-amber-600',
    red: 'bg-red-100 text-red-600',
  };

  const Icon = notification.icon;

  return (
    <div className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer ${!notification.read ? 'bg-blue-50/30' : ''}`}>
      <div className="flex gap-3">
        <div className={`p-2 rounded-lg ${colorClasses[notification.color]} flex-shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="font-semibold text-gray-900 text-sm">{notification.title}</p>
            {!notification.read && (
              <span className="flex h-2 w-2 rounded-full bg-blue-600 mt-1 flex-shrink-0" />
            )}
          </div>
          <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
          <p className="text-xs text-gray-400 mt-2">{notification.time}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
