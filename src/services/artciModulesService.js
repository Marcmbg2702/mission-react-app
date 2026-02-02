/**
 * Service d'intégration des modules ARTCI
 * Gère tous les modules Odoo disponibles dans addons2 et tacheARTCI
 */

import odooService from './odooService';

class ARTCIModulesService {
  
  // ==================== MISSION PLANNING ====================
  
  /**
   * Récupérer toutes les missions
   */
  async getMissions(filters = []) {
    return await odooService.getMissions(filters);
  }

  /**
   * Créer une nouvelle mission
   */
  async createMission(data) {
    return await odooService.createMission(data);
  }

  /**
   * Mettre à jour une mission
   */
  async updateMission(id, data) {
    return await odooService.updateMission(id, data);
  }

  // ==================== HR HOLIDAY ARTCI ====================
  
  /**
   * Récupérer les congés
   */
  async getHolidays(filters = []) {
    try {
      const result = await odooService.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          odooService.db,
          odooService.uid,
          process.env.REACT_APP_ODOO_PASSWORD,
          'hr.leave',
          'search_read',
          [filters],
          {
            fields: [
              'id', 'name', 'employee_id', 'holiday_status_id',
              'date_from', 'date_to', 'number_of_days',
              'state', 'holiday_type', 'department_id'
            ],
            limit: 100
          }
        ]
      });
      return result || [];
    } catch (error) {
      console.error('Erreur récupération congés:', error);
      throw error;
    }
  }

  /**
   * Créer une demande de congé
   */
  async createHolidayRequest(data) {
    try {
      const result = await odooService.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          odooService.db,
          odooService.uid,
          process.env.REACT_APP_ODOO_PASSWORD,
          'hr.leave',
          'create',
          [data]
        ]
      });
      return result;
    } catch (error) {
      console.error('Erreur création congé:', error);
      throw error;
    }
  }

  /**
   * Valider/Refuser une demande de congé
   */
  async validateHoliday(id, action) {
    try {
      const actionMap = {
        'approve': 'action_approve',
        'validate': 'action_validate',
        'refuse': 'action_refuse'
      };

      const result = await odooService.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          odooService.db,
          odooService.uid,
          process.env.REACT_APP_ODOO_PASSWORD,
          'hr.leave',
          actionMap[action] || action,
          [[id]]
        ]
      });
      return result;
    } catch (error) {
      console.error('Erreur validation congé:', error);
      throw error;
    }
  }

  // ==================== HR TRAINING ====================
  
  /**
   * Récupérer les formations
   */
  async getTrainings(filters = []) {
    try {
      const result = await odooService.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          odooService.db,
          odooService.uid,
          process.env.REACT_APP_ODOO_PASSWORD,
          'hr.training',
          'search_read',
          [filters],
          {
            fields: [
              'id', 'name', 'date_start', 'date_end',
              'trainer_id', 'employee_ids', 'state',
              'description', 'location', 'duration'
            ],
            limit: 100
          }
        ]
      });
      return result || [];
    } catch (error) {
      console.error('Erreur récupération formations:', error);
      throw error;
    }
  }

  /**
   * Créer une formation
   */
  async createTraining(data) {
    try {
      const result = await odooService.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          odooService.db,
          odooService.uid,
          process.env.REACT_APP_ODOO_PASSWORD,
          'hr.training',
          'create',
          [data]
        ]
      });
      return result;
    } catch (error) {
      console.error('Erreur création formation:', error);
      throw error;
    }
  }

  // ==================== HR APPRAISAL ====================
  
  /**
   * Récupérer les évaluations
   */
  async getAppraisals(filters = []) {
    try {
      const result = await odooService.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          odooService.db,
          odooService.uid,
          process.env.REACT_APP_ODOO_PASSWORD,
          'hr.appraisal',
          'search_read',
          [filters],
          {
            fields: [
              'id', 'name', 'employee_id', 'manager_id',
              'date_close', 'state', 'note',
              'assessment_note', 'rating'
            ],
            limit: 100
          }
        ]
      });
      return result || [];
    } catch (error) {
      console.error('Erreur récupération évaluations:', error);
      throw error;
    }
  }

  /**
   * Créer une évaluation
   */
  async createAppraisal(data) {
    try {
      const result = await odooService.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          odooService.db,
          odooService.uid,
          process.env.REACT_APP_ODOO_PASSWORD,
          'hr.appraisal',
          'create',
          [data]
        ]
      });
      return result;
    } catch (error) {
      console.error('Erreur création évaluation:', error);
      throw error;
    }
  }

  // ==================== QUICK MEETINGS ====================
  
  /**
   * Récupérer les réunions
   */
  async getMeetings(filters = []) {
    try {
      const result = await odooService.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          odooService.db,
          odooService.uid,
          process.env.REACT_APP_ODOO_PASSWORD,
          'calendar.event',
          'search_read',
          [filters],
          {
            fields: [
              'id', 'name', 'start', 'stop',
              'partner_ids', 'location', 'description',
              'state', 'user_id', 'allday'
            ],
            limit: 100
          }
        ]
      });
      return result || [];
    } catch (error) {
      console.error('Erreur récupération réunions:', error);
      throw error;
    }
  }

  /**
   * Créer une réunion
   */
  async createMeeting(data) {
    try {
      const result = await odooService.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          odooService.db,
          odooService.uid,
          process.env.REACT_APP_ODOO_PASSWORD,
          'calendar.event',
          'create',
          [data]
        ]
      });
      return result;
    } catch (error) {
      console.error('Erreur création réunion:', error);
      throw error;
    }
  }

  // ==================== GENERIC METHOD ====================
  
  /**
   * Méthode générique pour récupérer des données de n'importe quel modèle
   */
  async getRecords(modelName, filters = [], fields = [], options = {}) {
    try {
      const result = await odooService.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          odooService.db,
          odooService.uid,
          process.env.REACT_APP_ODOO_PASSWORD,
          modelName,
          'search_read',
          [filters],
          {
            fields: fields.length > 0 ? fields : undefined,
            limit: options.limit || 100,
            offset: options.offset || 0,
            order: options.order || undefined
          }
        ]
      });
      return result || [];
    } catch (error) {
      console.error(`Erreur récupération ${modelName}:`, error);
      throw error;
    }
  }

  /**
   * Méthode générique pour créer un enregistrement
   */
  async createRecord(modelName, data) {
    try {
      const result = await odooService.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          odooService.db,
          odooService.uid,
          process.env.REACT_APP_ODOO_PASSWORD,
          modelName,
          'create',
          [data]
        ]
      });
      return result;
    } catch (error) {
      console.error(`Erreur création ${modelName}:`, error);
      throw error;
    }
  }

  /**
   * Méthode générique pour mettre à jour un enregistrement
   */
  async updateRecord(modelName, id, data) {
    try {
      const result = await odooService.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          odooService.db,
          odooService.uid,
          process.env.REACT_APP_ODOO_PASSWORD,
          modelName,
          'write',
          [[id], data]
        ]
      });
      return result;
    } catch (error) {
      console.error(`Erreur mise à jour ${modelName}:`, error);
      throw error;
    }
  }

  /**
   * Méthode générique pour supprimer un enregistrement
   */
  async deleteRecord(modelName, id) {
    try {
      const result = await odooService.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          odooService.db,
          odooService.uid,
          process.env.REACT_APP_ODOO_PASSWORD,
          modelName,
          'unlink',
          [[id]]
        ]
      });
      return result;
    } catch (error) {
      console.error(`Erreur suppression ${modelName}:`, error);
      throw error;
    }
  }

  // ==================== STATISTIQUES GLOBALES ====================
  
  /**
   * Récupérer les statistiques de tous les modules
   */
  async getAllStats() {
    try {
      const [missions, holidays, trainings, appraisals] = await Promise.all([
        this.getMissions(),
        this.getHolidays(),
        this.getTrainings(),
        this.getAppraisals()
      ]);

      return {
        missions: {
          total: missions.length,
          active: missions.filter(m => m.state === 'in_progress').length,
          completed: missions.filter(m => m.state === 'done').length
        },
        holidays: {
          total: holidays.length,
          approved: holidays.filter(h => h.state === 'validate').length,
          pending: holidays.filter(h => h.state === 'confirm').length
        },
        trainings: {
          total: trainings.length,
          ongoing: trainings.filter(t => t.state === 'ongoing').length,
          completed: trainings.filter(t => t.state === 'done').length
        },
        appraisals: {
          total: appraisals.length,
          pending: appraisals.filter(a => a.state === 'new').length,
          completed: appraisals.filter(a => a.state === 'done').length
        }
      };
    } catch (error) {
      console.error('Erreur récupération statistiques:', error);
      throw error;
    }
  }
}

export default new ARTCIModulesService();
