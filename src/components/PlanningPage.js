import React, { useState, useEffect } from 'react';
import { Calendar, Users, Clock, CheckCircle, Filter, Plus, Edit2, Trash2, TrendingUp, Target, DollarSign } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import { fr } from 'date-fns/locale';

const PlanningPage = () => {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Audit Qualité de Service',
      type: 'mission',
      status: 'in_progress',
      startDate: new Date(2024, 11, 1),
      endDate: new Date(2024, 11, 20),
      progress: 65,
      team: ['Jean Kouassi', 'Marie Diallo', 'Kofi Mensah'],
      budget: '2,500,000',
      color: 'bg-blue-500'
    },
    {
      id: 2,
      name: 'Formation Agents Réseau',
      type: 'training',
      status: 'planned',
      startDate: new Date(2024, 11, 10),
      endDate: new Date(2024, 11, 15),
      progress: 0,
      team: ['Formateur Expert', 'Assistant'],
      budget: '800,000',
      color: 'bg-orange-500'
    },
    {
      id: 3,
      name: 'Inspection Infrastructure',
      type: 'mission',
      status: 'planned',
      startDate: new Date(2024, 11, 25),
      endDate: new Date(2024, 12, 8),
      progress: 0,
      team: ['Amara Traoré', 'Fatou Camara'],
      budget: '1,800,000',
      color: 'bg-red-500'
    },
    {
      id: 4,
      name: 'Conformité RGPD',
      type: 'mission',
      status: 'completed',
      startDate: new Date(2024, 10, 15),
      endDate: new Date(2024, 10, 30),
      progress: 100,
      team: ['Ibrahim Sanogo', 'Claire Bamba'],
      budget: '2,000,000',
      color: 'bg-green-500'
    }
  ]);

  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [timelineStart] = useState(new Date(2024, 9, 1));
  const [timelineEnd] = useState(new Date(2024, 12, 31));
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'mission',
    status: 'planned',
    startDate: '',
    endDate: '',
    progress: 0,
    team: '',
    budget: ''
  });

  const getStatusLabel = (status) => {
    switch (status) {
      case 'in_progress': return 'En cours';
      case 'planned': return 'Planifié';
      case 'completed': return 'Terminé';
      case 'on_hold': return 'En attente';
      default: return status;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'planned': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'on_hold': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'mission': return 'Mission';
      case 'training': return 'Formation';
      case 'evaluation': return 'Évaluation';
      default: return type;
    }
  };

  const calculateProjectPosition = (project) => {
    const totalDays = differenceInDays(timelineEnd, timelineStart);
    const projectStart = differenceInDays(project.startDate, timelineStart);
    const projectDays = differenceInDays(project.endDate, project.startDate);

    const startPercent = (projectStart / totalDays) * 100;
    const widthPercent = (projectDays / totalDays) * 100;

    return { startPercent, widthPercent };
  };

  const filteredProjects = projects.filter(p => {
    const typeMatch = filterType === 'all' || p.type === filterType;
    const statusMatch = filterStatus === 'all' || p.status === filterStatus;
    return typeMatch && statusMatch;
  });

  const handleOpenModal = (project = null) => {
    if (project) {
      setEditingId(project.id);
      setFormData({
        name: project.name,
        type: project.type,
        status: project.status,
        startDate: format(project.startDate, 'yyyy-MM-dd'),
        endDate: format(project.endDate, 'yyyy-MM-dd'),
        progress: project.progress,
        team: project.team.join(', '),
        budget: project.budget
      });
    } else {
      setEditingId(null);
      setFormData({
        name: '',
        type: 'mission',
        status: 'planned',
        startDate: '',
        endDate: '',
        progress: 0,
        team: '',
        budget: ''
      });
    }
    setShowModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setProjects(projects.map(p => 
        p.id === editingId 
          ? {
              ...p,
              name: formData.name,
              type: formData.type,
              status: formData.status,
              startDate: new Date(formData.startDate),
              endDate: new Date(formData.endDate),
              progress: parseInt(formData.progress),
              team: formData.team.split(',').map(t => t.trim()),
              budget: formData.budget
            }
          : p
      ));
    } else {
      const newProject = {
        id: Math.max(...projects.map(p => p.id), 0) + 1,
        name: formData.name,
        type: formData.type,
        status: formData.status,
        startDate: new Date(formData.startDate),
        endDate: new Date(formData.endDate),
        progress: parseInt(formData.progress),
        team: formData.team.split(',').map(t => t.trim()),
        budget: formData.budget,
        color: 'bg-purple-500'
      };
      setProjects([...projects, newProject]);
    }

    setShowModal(false);
  };

  const handleDelete = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const stats = {
    total: projects.length,
    inProgress: projects.filter(p => p.status === 'in_progress').length,
    completed: projects.filter(p => p.status === 'completed').length,
    avgProgress: Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)
  };

  const timelineMonths = [];
  let currentDate = new Date(timelineStart);
  while (currentDate <= timelineEnd) {
    timelineMonths.push(new Date(currentDate));
    currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6 lg:p-8">
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-40 p-4 pt-20 md:pt-24 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto my-8 shadow-2xl">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 p-6 flex items-center justify-between rounded-t-2xl">
              <h2 className="text-2xl font-bold text-white">{editingId ? 'Modifier le projet' : 'Ajouter un projet'}</h2>
              <button onClick={() => setShowModal(false)} className="text-blue-100 hover:text-white text-2xl">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Nom du projet *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  >
                    <option value="mission">Mission</option>
                    <option value="training">Formation</option>
                    <option value="evaluation">Évaluation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Statut</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  >
                    <option value="planned">Planifié</option>
                    <option value="in_progress">En cours</option>
                    <option value="completed">Terminé</option>
                    <option value="on_hold">En attente</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Date de début *</label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Date de fin *</label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">Progression (%)</label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    name="progress"
                    min="0"
                    max="100"
                    value={formData.progress}
                    onChange={handleFormChange}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-blue-600">{formData.progress}%</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Équipe (séparées par des virgules)</label>
                <input
                  type="text"
                  name="team"
                  value={formData.team}
                  onChange={handleFormChange}
                  placeholder="Jean Kouassi, Marie Diallo"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Budget</label>
                <input
                  type="text"
                  name="budget"
                  value={formData.budget}
                  onChange={handleFormChange}
                  placeholder="2,500,000"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg transition"
                >
                  {editingId ? 'Modifier' : 'Ajouter'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <p className="text-sm font-semibold text-blue-700 uppercase tracking-[0.15em]">ARTCI • Planning global</p>
          <h1 className="text-4xl lg:text-5xl font-black text-gray-900">Pilotage des projets & missions</h1>
          <p className="text-gray-600 mt-2">Vue unifiée des missions, formations et évaluations avec progression, budgets et équipes.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => handleOpenModal()}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-3 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.01] transition"
          >
            <Plus className="w-5 h-5" /> Nouveau projet
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-gray-800 font-semibold shadow-sm hover:shadow-md transition">
            <Filter className="w-5 h-5 text-blue-600" /> Préférences
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <KpiCard
          title="Projets actifs"
          value={stats.total}
          subtitle="En portefeuille"
          icon={Target}
          gradient="from-blue-500 via-blue-600 to-blue-700"
        />
        <KpiCard
          title="En cours"
          value={stats.inProgress}
          subtitle="Suivi temps-réel"
          icon={Clock}
          gradient="from-amber-500 via-amber-600 to-amber-700"
        />
        <KpiCard
          title="Terminés"
          value={stats.completed}
          subtitle={`${Math.round((stats.completed / stats.total * 100) || 0)}% de réussite`}
          icon={CheckCircle}
          gradient="from-emerald-500 via-emerald-600 to-emerald-700"
        />
        <KpiCard
          title="Progression moyenne"
          value={`${stats.avgProgress}%`}
          subtitle="Global projets"
          icon={TrendingUp}
          gradient="from-violet-500 via-violet-600 to-violet-700"
        />
      </div>

      <div className="bg-white border border-gray-200 shadow-lg rounded-2xl p-5 mb-8">
        <div className="flex flex-wrap items-center gap-4">
          <Filter className="w-5 h-5 text-blue-600" />
          <Select
            value={filterType}
            onChange={setFilterType}
            label="Type"
            options={[
              { value: 'all', label: 'Tous' },
              { value: 'mission', label: 'Missions' },
              { value: 'training', label: 'Formations' },
              { value: 'evaluation', label: 'Évaluations' },
            ]}
          />
          <Select
            value={filterStatus}
            onChange={setFilterStatus}
            label="Statut"
            options={[
              { value: 'all', label: 'Tous' },
              { value: 'planned', label: 'Planifiés' },
              { value: 'in_progress', label: 'En cours' },
              { value: 'completed', label: 'Terminés' },
              { value: 'on_hold', label: 'En attente' },
            ]}
          />
          <div className="ml-auto text-sm text-gray-600">
            <strong>{filteredProjects.length}</strong> projet{filteredProjects.length > 1 ? 's' : ''} affiché{filteredProjects.length > 1 ? 's' : ''}
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 shadow-xl rounded-2xl overflow-hidden mb-10">
        <div className="px-6 py-5 border-b border-gray-200 flex items-center gap-3 bg-gradient-to-r from-gray-50 to-blue-50">
          <Calendar className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">Timeline des projets</h2>
        </div>
        <div className="p-6 space-y-4">
          {filteredProjects.map((project) => {
            const { startPercent, widthPercent } = calculateProjectPosition(project);
            const totalDays = differenceInDays(project.endDate, project.startDate);

            return (
              <div key={project.id} className="rounded-xl border border-gray-200 p-4 hover:border-blue-300 hover:shadow-md transition">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900">{project.name}</span>
                      <Badge status={project.status} label={getStatusLabel(project.status)} />
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {format(project.startDate, 'dd MMM', { locale: fr })} → {format(project.endDate, 'dd MMM', { locale: fr })} • {totalDays} jours
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-600">{project.progress}%</p>
                    <p className="text-xs text-gray-500">complété</p>
                  </div>
                </div>

                <div className="relative h-12 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                  <div className="absolute inset-0 flex">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="flex-1 border-r border-gray-200/70" />
                    ))}
                  </div>

                  <div
                    className="absolute h-full bg-gray-300/40 rounded-lg"
                    style={{ left: `${startPercent}%`, width: `${widthPercent}%` }}
                  />

                  <div
                    className={`absolute h-full rounded-lg shadow-sm flex items-center justify-center text-white text-sm font-bold transition-all duration-500 ${
                      project.status === 'completed'
                        ? 'bg-gradient-to-r from-green-500 to-green-600'
                        : project.status === 'in_progress'
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600'
                        : project.status === 'planned'
                        ? 'bg-gradient-to-r from-yellow-400 to-yellow-500'
                        : 'bg-gradient-to-r from-red-500 to-red-600'
                    }`}
                    style={{
                      left: `${startPercent}%`,
                      width: `${(widthPercent * project.progress) / 100}%`,
                      minWidth: project.progress > 0 ? '24px' : '0px',
                    }}
                  >
                    {project.progress > 12 && `${project.progress}%`}
                  </div>

                  <div
                    className="absolute h-full border-2 border-dashed border-gray-400/60 rounded-lg"
                    style={{
                      left: `${startPercent + (widthPercent * project.progress) / 100}%`,
                      width: `${(widthPercent * (100 - project.progress)) / 100}%`,
                    }}
                  />
                </div>

                <div className="flex items-center justify-between mt-3 text-sm text-gray-700">
                  <div className="flex gap-5">
                    <span className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-600" /> {project.team.length} membres
                    </span>
                    <span className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-600" /> {project.budget}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <IconButton onClick={() => handleOpenModal(project)} icon={Edit2} variant="blue" />
                    <IconButton onClick={() => handleDelete(project.id)} icon={Trash2} variant="red" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white border border-gray-200 shadow-xl rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-blue-50 flex items-center gap-3">
          <Users className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">Détail des projets</h2>
        </div>
        <div className="p-6 grid grid-cols-1 gap-6">
          {filteredProjects.map((project) => (
            <DetailCard
              key={project.id}
              project={project}
              onEdit={() => handleOpenModal(project)}
              onDelete={() => handleDelete(project.id)}
              getTypeLabel={getTypeLabel}
              getStatusLabel={getStatusLabel}
              getStatusColor={getStatusColor}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const Badge = ({ status, label }) => {
  const classes = {
    completed: 'bg-green-100 text-green-800 border-green-200',
    in_progress: 'bg-blue-100 text-blue-800 border-blue-200',
    planned: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    on_hold: 'bg-red-100 text-red-800 border-red-200',
  }[status] || 'bg-gray-100 text-gray-800 border-gray-200';

  return <span className={`px-3 py-1 text-xs font-bold rounded-full border ${classes}`}>{label}</span>;
};

const IconButton = ({ onClick, icon: Icon, variant }) => {
  const palette = variant === 'red'
    ? 'text-red-600 hover:bg-red-50 border-red-200'
    : 'text-blue-600 hover:bg-blue-50 border-blue-200';
  return (
    <button
      onClick={onClick}
      className={`p-2 rounded-lg border bg-white shadow-sm hover:shadow-md transition ${palette}`}
    >
      <Icon className="w-4 h-4" />
    </button>
  );
};

const Select = ({ label, value, onChange, options }) => (
  <label className="flex flex-col gap-1 text-sm font-semibold text-gray-800">
    {label}
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  </label>
);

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

const DetailCard = ({ project, onEdit, onDelete, getTypeLabel, getStatusLabel, getStatusColor }) => (
  <div className="bg-gradient-to-br from-gray-50 via-white to-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition">
    <div className="flex items-start justify-between mb-4">
      <div>
        <h3 className="text-xl font-bold text-gray-900">{project.name}</h3>
        <div className="flex gap-2 mt-2">
          <span className="text-xs font-bold px-3 py-1 bg-blue-100 text-blue-700 rounded-full">{getTypeLabel(project.type)}</span>
          <span className={`text-xs font-bold px-3 py-1 rounded-full ${getStatusColor(project.status)}`}>{getStatusLabel(project.status)}</span>
        </div>
      </div>
      <div className="flex gap-2">
        <IconButton onClick={onEdit} icon={Edit2} variant="blue" />
        <IconButton onClick={onDelete} icon={Trash2} variant="red" />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
      <InfoChip icon={Calendar} title="Dates" value={`${format(project.startDate, 'dd MMM', { locale: fr })} → ${format(project.endDate, 'dd MMM', { locale: fr })}`} />
      <InfoChip icon={DollarSign} title="Budget" value={project.budget} accent="green" />
      <InfoChip icon={Users} title="Équipe" value={`${project.team.length} membres`} accent="purple" />
    </div>

    <div className="mb-4">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-bold text-gray-700">Progression</p>
        <p className="text-lg font-bold text-blue-600">{project.progress}%</p>
      </div>
      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600" style={{ width: `${project.progress}%` }} />
      </div>
    </div>

    <div className="flex flex-wrap gap-2">
      {project.team.map((member, idx) => (
        <span key={idx} className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-semibold border border-blue-200">
          {member}
        </span>
      ))}
    </div>
  </div>
);

const InfoChip = ({ icon: Icon, title, value, accent = 'blue' }) => {
  const colors = {
    blue: 'bg-blue-100 text-blue-700',
    green: 'bg-green-100 text-green-700',
    purple: 'bg-purple-100 text-purple-700',
  }[accent];

  return (
    <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
      <div className={`w-12 h-12 ${colors} rounded-lg flex items-center justify-center`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-xs text-gray-500 font-medium">{title}</p>
        <p className="font-bold text-gray-900 text-sm">{value}</p>
      </div>
    </div>
  );
};

export default PlanningPage;
