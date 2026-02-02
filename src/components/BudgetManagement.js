import React, { useState, useEffect } from 'react';
import {
  DollarSign, TrendingUp, TrendingDown, PieChart, BarChart3, Calendar,
  Filter, Search, Download, Plus, Edit2, Trash2, Eye, AlertCircle,
  CheckCircle, Clock, Activity, Zap, Target, Award, Briefcase,
  ArrowUp, ArrowDown, RefreshCw, ChevronDown, MoreVertical
} from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, PieChart as RechartPie, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';

const BudgetManagement = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [filterType, setFilterType] = useState('all');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('budget');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('create');
  const [selectedBudget, setSelectedBudget] = useState(null);

  // Données du budget
  const budgetOverview = {
    totalAllocated: 125000000,
    totalUsed: 87500000,
    totalRemaining: 37500000,
    percentageUsed: 70,
    missionsCount: 24,
    trainingsCount: 18,
    departmentsCount: 8
  };

  // Données des missions
  const missionsBudget = [
    {
      id: 1,
      name: 'Audit Qualité de Service',
      type: 'mission',
      department: 'Direction Technique',
      allocated: 2500000,
      used: 1800000,
      remaining: 700000,
      status: 'in_progress',
      startDate: '2024-12-01',
      endDate: '2024-12-20',
      percentage: 72,
      priority: 'haute',
      team: 3
    },
    {
      id: 2,
      name: 'Formation Agents Réseau',
      type: 'formation',
      department: 'Direction Opérations',
      allocated: 1500000,
      used: 1200000,
      remaining: 300000,
      status: 'completed',
      startDate: '2024-12-10',
      endDate: '2024-12-15',
      percentage: 80,
      priority: 'moyenne',
      team: 2
    },
    {
      id: 3,
      name: 'Inspection Infrastructure',
      type: 'mission',
      department: 'Direction Technique',
      allocated: 1800000,
      used: 450000,
      remaining: 1350000,
      status: 'planned',
      startDate: '2024-12-25',
      endDate: '2024-12-30',
      percentage: 25,
      priority: 'basse',
      team: 2
    },
    {
      id: 4,
      name: 'Formation RGPD',
      type: 'formation',
      department: 'Direction Technique',
      allocated: 2000000,
      used: 1900000,
      remaining: 100000,
      status: 'completed',
      startDate: '2024-11-15',
      endDate: '2024-11-30',
      percentage: 95,
      priority: 'très haute',
      team: 8
    },
    {
      id: 5,
      name: 'Mission Conformité',
      type: 'mission',
      department: 'Direction RH',
      allocated: 3200000,
      used: 3100000,
      remaining: 100000,
      status: 'completed',
      startDate: '2024-11-15',
      endDate: '2024-11-30',
      percentage: 97,
      priority: 'très haute',
      team: 5
    },
    {
      id: 6,
      name: 'Formation Management',
      type: 'formation',
      department: 'Direction RH',
      allocated: 1200000,
      used: 850000,
      remaining: 350000,
      status: 'in_progress',
      startDate: '2024-12-05',
      endDate: '2024-12-20',
      percentage: 71,
      priority: 'moyenne',
      team: 4
    }
  ];

  // Données par département
  const departmentBudgets = [
    { name: 'Direction Technique', allocated: 35000000, used: 28500000, budget_id: 1 },
    { name: 'Direction Opérations', allocated: 28000000, used: 19600000, budget_id: 2 },
    { name: 'Direction RH', allocated: 22000000, used: 15400000, budget_id: 3 },
    { name: 'Direction Financière', allocated: 18000000, used: 12600000, budget_id: 4 },
    { name: 'Direction Légale', allocated: 12000000, used: 7800000, budget_id: 5 },
    { name: 'Direction DSI', allocated: 10000000, used: 3600000, budget_id: 6 }
  ];

  // Données mensuelles
  const monthlyBudgetData = [
    { month: 'Jan', allocated: 10000000, used: 5200000, missions: 2, formations: 1 },
    { month: 'Fév', allocated: 10500000, used: 6800000, missions: 3, formations: 2 },
    { month: 'Mar', allocated: 11000000, used: 7300000, missions: 2, formations: 2 },
    { month: 'Avr', allocated: 10800000, used: 8900000, missions: 4, formations: 3 },
    { month: 'Mai', allocated: 11200000, used: 9100000, missions: 3, formations: 2 },
    { month: 'Juin', allocated: 10500000, used: 8200000, missions: 2, formations: 1 }
  ];

  // Données par type
  const budgetByType = [
    { name: 'Missions', value: 45000000, count: 24 },
    { name: 'Formations', value: 35000000, count: 18 },
    { name: 'Déplacements', value: 25000000, count: 12 },
    { name: 'Équipements', value: 20000000, count: 8 }
  ];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

  // Filtrer les budgets
  const filteredBudgets = missionsBudget
    .filter(b => {
      if (filterType !== 'all' && b.type !== filterType) return false;
      if (filterDepartment !== 'all' && b.department !== filterDepartment) return false;
      if (searchTerm && !b.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      let aVal, bVal;
      if (sortBy === 'budget') {
        aVal = a.allocated;
        bVal = b.allocated;
      } else if (sortBy === 'used') {
        aVal = a.used;
        bVal = b.used;
      } else if (sortBy === 'remaining') {
        aVal = a.remaining;
        bVal = b.remaining;
      } else if (sortBy === 'percentage') {
        aVal = a.percentage;
        bVal = b.percentage;
      }
      return sortOrder === 'desc' ? bVal - aVal : aVal - bVal;
    });

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'in_progress': return 'bg-blue-100 text-blue-700';
      case 'planned': return 'bg-yellow-100 text-yellow-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'completed': return 'Complété';
      case 'in_progress': return 'En cours';
      case 'planned': return 'Planifié';
      case 'cancelled': return 'Annulé';
      default: return status;
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'très haute': return 'text-red-600 bg-red-50';
      case 'haute': return 'text-orange-600 bg-orange-50';
      case 'moyenne': return 'text-yellow-600 bg-yellow-50';
      case 'basse': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <p className="text-sm font-semibold text-blue-700 uppercase tracking-[0.15em]">ARTCI • Gestion budgétaire</p>
          <h1 className="text-4xl lg:text-5xl font-black text-gray-900">Gestion du Budget</h1>
          <p className="text-gray-600 mt-2">Suivi complet des budgets des missions et formations</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-3 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.01] transition">
          <Plus className="w-5 h-5" /> Nouvelle Allocation
        </button>
      </div>

      {/* Vue d'ensemble */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <KpiCard
          title="Budget Total"
          value={formatCurrency(budgetOverview.totalAllocated)}
          subtitle="Alloué"
          icon={DollarSign}
          gradient="from-blue-500 to-blue-700"
        />
        <KpiCard
          title="Budget Utilisé"
          value={formatCurrency(budgetOverview.totalUsed)}
          subtitle={`${budgetOverview.percentageUsed}% du total`}
          icon={TrendingUp}
          gradient="from-orange-500 to-orange-700"
        />
        <KpiCard
          title="Budget Restant"
          value={formatCurrency(budgetOverview.totalRemaining)}
          subtitle="Disponible"
          icon={TrendingDown}
          gradient="from-green-500 to-green-700"
        />
        <KpiCard
          title="Projets Actifs"
          value={budgetOverview.missionsCount + budgetOverview.trainingsCount}
          subtitle={`${budgetOverview.missionsCount} missions, ${budgetOverview.trainingsCount} formations`}
          icon={Zap}
          gradient="from-purple-500 to-purple-700"
        />
      </div>

      {/* Onglets */}
      <div className="mb-8 border-b border-gray-200 bg-white rounded-t-2xl shadow-lg overflow-x-auto">
        <div className="flex gap-8 px-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-4 px-2 font-semibold border-b-2 transition whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Activity className="w-5 h-5 inline mr-2" />
            Vue d'ensemble
          </button>
          <button
            onClick={() => setActiveTab('missions')}
            className={`py-4 px-2 font-semibold border-b-2 transition whitespace-nowrap ${
              activeTab === 'missions'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Briefcase className="w-5 h-5 inline mr-2" />
            Missions & Formations
          </button>
          <button
            onClick={() => setActiveTab('departments')}
            className={`py-4 px-2 font-semibold border-b-2 transition whitespace-nowrap ${
              activeTab === 'departments'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Award className="w-5 h-5 inline mr-2" />
            Par Département
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`py-4 px-2 font-semibold border-b-2 transition whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <BarChart3 className="w-5 h-5 inline mr-2" />
            Analytique
          </button>
        </div>
      </div>

      {/* Contenu des onglets */}
      {activeTab === 'overview' && <OverviewTab budgetData={monthlyBudgetData} budgetByType={budgetByType} />}
      
      {activeTab === 'missions' && (
        <MissionsTab
          budgets={filteredBudgets}
          filterType={filterType}
          filterDepartment={filterDepartment}
          searchTerm={searchTerm}
          sortBy={sortBy}
          sortOrder={sortOrder}
          setFilterType={setFilterType}
          setFilterDepartment={setFilterDepartment}
          setSearchTerm={setSearchTerm}
          setSortBy={setSortBy}
          setSortOrder={setSortOrder}
          getStatusColor={getStatusColor}
          getStatusLabel={getStatusLabel}
          getPriorityColor={getPriorityColor}
          formatCurrency={formatCurrency}
        />
      )}

      {activeTab === 'departments' && (
        <DepartmentsTab
          departments={departmentBudgets}
          formatCurrency={formatCurrency}
        />
      )}

      {activeTab === 'analytics' && (
        <AnalyticsTab
          budgetByType={budgetByType}
          monthlyData={monthlyBudgetData}
          departmentBudgets={departmentBudgets}
          formatCurrency={formatCurrency}
        />
      )}
    </div>
  );
};

// Composant Vue d'ensemble
const OverviewTab = ({ budgetData, budgetByType }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <BarChart3 className="w-6 h-6 text-blue-600" /> Budget Mensuel
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={budgetData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="month" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip />
          <Legend />
          <Area type="monotone" dataKey="allocated" stackId="1" stroke="#3B82F6" fill="#BFDBFE" name="Alloué" />
          <Area type="monotone" dataKey="used" stackId="1" stroke="#F59E0B" fill="#FDE68A" name="Utilisé" />
        </AreaChart>
      </ResponsiveContainer>
    </div>

    <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <PieChart className="w-6 h-6 text-purple-600" /> Répartition par Type
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <RechartPie data={budgetByType}>
          <Pie
            data={budgetByType}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, count }) => `${name} (${count})`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {budgetByType.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={['#3B82F6', '#10B981', '#F59E0B', '#EF4444'][index % 4]} />
            ))}
          </Pie>
          <Tooltip />
        </RechartPie>
      </ResponsiveContainer>
    </div>
  </div>
);

// Composant Missions & Formations
const MissionsTab = ({
  budgets, filterType, filterDepartment, searchTerm, sortBy, sortOrder,
  setFilterType, setFilterDepartment, setSearchTerm, setSortBy, setSortOrder,
  getStatusColor, getStatusLabel, getPriorityColor, formatCurrency
}) => (
  <div className="space-y-6">
    {/* Filtres */}
    <div className="bg-white border border-gray-200 shadow-lg rounded-2xl p-5">
      <div className="flex flex-wrap items-center gap-4">
        <Filter className="w-5 h-5 text-blue-600" />
        
        <input
          type="text"
          placeholder="Rechercher..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Tous les types</option>
          <option value="mission">Missions</option>
          <option value="formation">Formations</option>
        </select>

        <select
          value={filterDepartment}
          onChange={(e) => setFilterDepartment(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Tous les départements</option>
          <option value="Direction Technique">Direction Technique</option>
          <option value="Direction Opérations">Direction Opérations</option>
          <option value="Direction RH">Direction RH</option>
          <option value="Direction Financière">Direction Financière</option>
          <option value="Direction Légale">Direction Légale</option>
          <option value="Direction DSI">Direction DSI</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 ml-auto"
        >
          <option value="budget">Tri: Budget</option>
          <option value="used">Tri: Utilisé</option>
          <option value="remaining">Tri: Restant</option>
          <option value="percentage">Tri: %</option>
        </select>

        <button
          onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50"
        >
          {sortOrder === 'asc' ? <ArrowUp className="w-5 h-5" /> : <ArrowDown className="w-5 h-5" />}
        </button>
      </div>
    </div>

    {/* Tableau */}
    <div className="bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Nom</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Département</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Budget Alloué</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Utilisé</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Restant</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Progression</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Statut</th>
              <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {budgets.map((budget) => (
              <tr key={budget.id} className="hover:bg-blue-50 transition">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-semibold text-gray-900">{budget.name}</p>
                    <p className="text-xs text-gray-500">
                      {budget.type === 'mission' ? '📋 Mission' : '📚 Formation'}
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{budget.department}</td>
                <td className="px-6 py-4 font-semibold text-gray-900">{formatCurrency(budget.allocated)}</td>
                <td className="px-6 py-4 font-semibold text-orange-600">{formatCurrency(budget.used)}</td>
                <td className="px-6 py-4 font-semibold text-green-600">{formatCurrency(budget.remaining)}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full"
                        style={{ width: `${budget.percentage}%` }}
                      />
                    </div>
                    <span className="font-bold text-blue-600 w-10">{budget.percentage}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-lg text-sm font-medium ${getStatusColor(budget.status)}`}>
                    {getStatusLabel(budget.status)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button className="p-2 hover:bg-blue-100 rounded-lg transition" title="Voir">
                      <Eye className="w-4 h-4 text-blue-600" />
                    </button>
                    <button className="p-2 hover:bg-green-100 rounded-lg transition" title="Éditer">
                      <Edit2 className="w-4 h-4 text-green-600" />
                    </button>
                    <button className="p-2 hover:bg-red-100 rounded-lg transition" title="Supprimer">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

// Composant Départements
const DepartmentsTab = ({ departments, formatCurrency }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    {departments.map((dept) => {
      const percentageUsed = (dept.used / dept.allocated) * 100;
      const remaining = dept.allocated - dept.used;
      
      return (
        <div key={dept.budget_id} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900">{dept.name}</h3>
              <p className="text-sm text-gray-600">Budget département</p>
            </div>
            <div className="p-2 bg-blue-100 rounded-lg">
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
          </div>

          <div className="space-y-4">
            {/* Budget Total */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <p className="text-sm text-gray-600">Budget Total</p>
                <p className="font-bold text-gray-900">{formatCurrency(dept.allocated)}</p>
              </div>
            </div>

            {/* Barre de progression */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <p className="text-sm text-gray-600">Utilisé</p>
                <p className="font-bold text-blue-600">{percentageUsed.toFixed(1)}%</p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${percentageUsed}%` }}
                />
              </div>
            </div>

            {/* Détails */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-200">
              <div>
                <p className="text-xs text-gray-600 mb-1">Utilisé</p>
                <p className="font-bold text-orange-600">{formatCurrency(dept.used)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Restant</p>
                <p className="font-bold text-green-600">{formatCurrency(remaining)}</p>
              </div>
            </div>

            {/* Alerte si dépassement */}
            {percentageUsed > 90 && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                <p className="text-sm text-red-700">Attention : Budget à {percentageUsed.toFixed(1)}%</p>
              </div>
            )}
          </div>
        </div>
      );
    })}
  </div>
);

// Composant Analytique
const AnalyticsTab = ({ budgetByType, monthlyData, departmentBudgets, formatCurrency }) => (
  <div className="space-y-6">
    {/* Graphique linéaire */}
    <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <LineChart className="w-6 h-6 text-blue-600" /> Évolution Budget (6 mois)
      </h3>
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={monthlyData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="month" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="allocated" stroke="#3B82F6" strokeWidth={2} name="Alloué" />
          <Line type="monotone" dataKey="used" stroke="#F59E0B" strokeWidth={2} name="Utilisé" />
        </LineChart>
      </ResponsiveContainer>
    </div>

    {/* Graphique barres comparatif */}
    <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <BarChart3 className="w-6 h-6 text-purple-600" /> Comparaison par Département
      </h3>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={departmentBudgets}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="name" stroke="#9CA3AF" angle={-45} textAnchor="end" height={100} />
          <YAxis stroke="#9CA3AF" />
          <Tooltip formatter={(value) => formatCurrency(value)} />
          <Legend />
          <Bar dataKey="allocated" fill="#3B82F6" radius={[6, 6, 0, 0]} name="Alloué" />
          <Bar dataKey="used" fill="#F59E0B" radius={[6, 6, 0, 0]} name="Utilisé" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

// Composant KPI Card
const KpiCard = ({ title, value, subtitle, icon: Icon, gradient }) => (
  <div className="relative overflow-hidden rounded-2xl shadow-lg bg-white border border-gray-200">
    <div className={`absolute inset-0 opacity-90 bg-gradient-to-br ${gradient}`} />
    <div className="relative p-6 text-white flex justify-between items-start">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-white/80 font-semibold">{title}</p>
        <div className="mt-2 text-2xl font-black leading-tight">{value}</div>
        <p className="text-sm text-white/80 mt-1">{subtitle}</p>
      </div>
      <div className="p-3 rounded-xl bg-white/20">
        <Icon className="w-7 h-7" />
      </div>
    </div>
  </div>
);

export default BudgetManagement;
