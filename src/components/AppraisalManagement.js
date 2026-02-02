import React, { useState, useEffect } from 'react';
import { Star, User, Calendar, Award, TrendingUp } from 'lucide-react';
import artciModulesService from '../services/artciModulesService';

const AppraisalManagement = () => {
  const [appraisals, setAppraisals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAppraisals();
  }, []);

  const loadAppraisals = async () => {
    try {
      setLoading(true);
      const data = await artciModulesService.getAppraisals();
      setAppraisals(data);
    } catch (error) {
      console.error('Erreur chargement évaluations:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (state) => {
    switch (state) {
      case 'done': return 'bg-green-100 text-green-800';
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= (rating || 0)
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-14 h-14 rounded-full border-4 border-blue-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Évaluations des Employés
        </h1>
        <p className="text-gray-600">
          Suivez les performances et le développement de votre équipe
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total</p>
              <p className="text-2xl font-bold">{appraisals.length}</p>
            </div>
            <Award className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">En attente</p>
              <p className="text-2xl font-bold">
                {appraisals.filter(a => a.state === 'new').length}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-yellow-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Terminées</p>
              <p className="text-2xl font-bold">
                {appraisals.filter(a => a.state === 'done').length}
              </p>
            </div>
            <Award className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Note moyenne</p>
              <p className="text-2xl font-bold">
                {(appraisals.reduce((acc, a) => acc + (a.rating || 0), 0) / appraisals.length || 0).toFixed(1)}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Liste des évaluations */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Employé
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Manager
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Note
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Statut
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {appraisals.map((appraisal) => (
              <tr key={appraisal.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <User className="w-5 h-5 text-gray-400 mr-2" />
                    <div>
                      <div className="font-medium">
                        {appraisal.employee_id?.[1] || 'N/A'}
                      </div>
                      {appraisal.name && (
                        <div className="text-sm text-gray-500">
                          {appraisal.name}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {appraisal.manager_id?.[1] || 'N/A'}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {appraisal.date_close 
                    ? new Date(appraisal.date_close).toLocaleDateString()
                    : 'N/A'}
                </td>
                <td className="px-6 py-4">
                  {renderStars(appraisal.rating)}
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appraisal.state)}`}>
                    {appraisal.state === 'done' ? 'Terminée' :
                     appraisal.state === 'new' ? 'Nouvelle' :
                     appraisal.state === 'pending' ? 'En attente' : appraisal.state}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    Voir détails
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Notes d'évaluation */}
      {appraisals.length > 0 && (
        <div className="mt-6 bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Notes récentes</h2>
          <div className="space-y-4">
            {appraisals
              .filter(a => a.assessment_note || a.note)
              .slice(0, 5)
              .map((appraisal) => (
                <div key={appraisal.id} className="border-l-4 border-blue-500 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">
                      {appraisal.employee_id?.[1]}
                    </span>
                    {renderStars(appraisal.rating)}
                  </div>
                  <p className="text-sm text-gray-600">
                    {appraisal.assessment_note || appraisal.note}
                  </p>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AppraisalManagement;
