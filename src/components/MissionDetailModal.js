import React from 'react';
import {
  XCircle, Target, Shield, Zap, Users, Calendar, MapPin, DollarSign,
  FileText, CheckCircle, MessageSquare, Edit, Download, Send
} from 'lucide-react';

const MissionDetailModal = ({
  mission,
  onClose,
  getStatusColor,
  getStatusIcon,
  getRiskColor,
  getPriorityColor
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-40 p-4 pt-20 md:pt-24" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{mission.title}</h2>
            <p className="text-sm text-gray-600 mt-1">{mission.description}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Target className="w-4 h-4" />
                Statut
              </div>
              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(mission.status)}`}>
                {getStatusIcon(mission.status)}
                {mission.status.replace('_', ' ').toUpperCase()}
              </span>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Shield className="w-4 h-4" />
                Niveau de Risque
              </div>
              <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(mission.riskLevel)}`}>
                {mission.riskLevel.toUpperCase()}
              </span>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Zap className="w-4 h-4" />
                Priorité
              </div>
              <span className={`${getPriorityColor(mission.priority)} text-sm font-bold uppercase`}>
                {mission.priority}
              </span>
            </div>
          </div>

          {/* Team & Schedule */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Team */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                Équipe Assignée
              </h3>
              <div className="space-y-2">
                {mission.team.map((member, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {mission.teamAvatars[idx]}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{member}</p>
                      <p className="text-xs text-gray-600">Membre d'équipe</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Schedule */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Informations Temporelles
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Date de début</span>
                  <span className="font-medium text-gray-900">{mission.startDate}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Date de fin</span>
                  <span className="font-medium text-gray-900">{mission.endDate}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Localisation</span>
                  <span className="font-medium text-gray-900 flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {mission.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Budget */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-blue-600" />
              Budget & Finances
            </h3>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Budget Total</p>
                  <p className="text-2xl font-bold text-gray-900">{mission.budget}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Budget Utilisé</p>
                  <p className="text-2xl font-bold text-blue-600">{mission.budgetUsed}</p>
                </div>
              </div>
              <div className="w-full bg-white rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-600 to-blue-700 h-3 rounded-full"
                  style={{ width: `${mission.progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <FileText className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{mission.documents}</p>
              <p className="text-sm text-gray-600">Documents</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{mission.tasksCompleted}/{mission.tasks}</p>
              <p className="text-sm text-gray-600">Tâches</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <MessageSquare className="w-6 h-6 text-orange-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{mission.comments}</p>
              <p className="text-sm text-gray-600">Commentaires</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Edit className="w-4 h-4" />
              Modifier
            </button>
            <button className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" />
              Exporter
            </button>
            <button className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Send className="w-4 h-4" />
              Partager
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionDetailModal;
