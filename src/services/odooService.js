/**
 * Service d'intégration API Odoo
 * Gère la communication avec le serveur Odoo via JSON-RPC
 */

import axios from 'axios';

class OdooService {
  constructor() {
    const isDev = process.env.NODE_ENV === 'development';
    
    // En production, HTTPS obligatoire
    let baseURL = process.env.REACT_APP_ODOO_URL || 'http://localhost:8069';
    
    if (!isDev && baseURL && !baseURL.startsWith('https://')) {
      console.warn('⚠️ WARNING: Odoo URL doit être HTTPS en production');
    }
    
    this.baseURL = baseURL;
    this.db = process.env.REACT_APP_ODOO_DB || 'artci_db';
    this.uid = null;
    this.sessionId = null;
    this.timeout = parseInt(process.env.REACT_APP_API_TIMEOUT || '30000');
    this.isDev = isDev;

    // Créer une instance axios avec configuration sécurisée
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: this.timeout,
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true, // Important pour les cookies de session
    });

    // Intercepteur pour les erreurs d'authentification
    this.client.interceptors.response.use(
      response => response,
      error => {
        if (error.response?.status === 401) {
          // Session expirée - rediriger vers login
          if (!isDev) {
            console.error('Session expirée');
            window.location.href = '/login';
          }
        } else if (error.response?.status === 403) {
          console.error('Accès refusé');
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Effectue un appel JSON-RPC à Odoo
   */
  async jsonrpc(method, params) {
    try {
      const response = await this.client.post('/jsonrpc', {
        jsonrpc: '2.0',
        method,
        params,
        id: Math.random(),
      });

      if (response.data.error) {
        throw new Error(response.data.error.message || 'Erreur Odoo');
      }

      return response.data.result;
    } catch (error) {
      console.error(`Erreur JSON-RPC (${method}):`, error);
      throw error;
    }
  }

  /**
   * Authentification utilisateur
   */
  async authenticate(username, password) {
    try {
      const result = await this.jsonrpc('call', {
        service: 'common',
        method: 'authenticate',
        args: [this.db, username, password, {}],
      });

      if (result) {
        this.uid = result;
        return { success: true, uid: result };
      }
      return { success: false, error: 'Identifiants invalides' };
    } catch (error) {
      console.error('Erreur d\'authentification:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Récupère toutes les missions
   */
  async getMissions(filters = [], fields = [], options = {}) {
    try {
      const domainFilters = filters.length > 0 ? filters : [];
      
      const result = await this.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          this.db,
          this.uid,
          process.env.REACT_APP_ODOO_PASSWORD || 'admin',
          'mission.planning',
          'search_read',
          [domainFilters],
          {
            fields: fields.length > 0 ? fields : [
              'id',
              'name',
              'state',
              'date_start',
              'date_end',
              'duration',
              'employee_id',
              'department_id',
              'type_mission',
              'priority',
              'destination',
              'success_rate',
              'transport_mode',
              'description',
              'company_id',
            ],
            limit: options.limit || 100,
            offset: options.offset || 0,
          },
        ],
      });

      return result || [];
    } catch (error) {
      console.error('Erreur lors de la récupération des missions:', error);
      throw error;
    }
  }

  /**
   * Récupère une mission spécifique
   */
  async getMission(missionId) {
    try {
      const result = await this.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          this.db,
          this.uid,
          process.env.REACT_APP_ODOO_PASSWORD || 'admin',
          'mission.planning',
          'read',
          [[missionId]],
        ],
      });

      return result && result.length > 0 ? result[0] : null;
    } catch (error) {
      console.error('Erreur lors de la récupération de la mission:', error);
      throw error;
    }
  }

  /**
   * Crée une nouvelle mission
   */
  async createMission(missionData) {
    try {
      const result = await this.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          this.db,
          this.uid,
          process.env.REACT_APP_ODOO_PASSWORD || 'admin',
          'mission.planning',
          'create',
          [missionData],
        ],
      });

      return result;
    } catch (error) {
      console.error('Erreur lors de la création de la mission:', error);
      throw error;
    }
  }

  /**
   * Met à jour une mission
   */
  async updateMission(missionId, missionData) {
    try {
      const result = await this.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          this.db,
          this.uid,
          process.env.REACT_APP_ODOO_PASSWORD || 'admin',
          'mission.planning',
          'write',
          [[missionId], missionData],
        ],
      });

      return result;
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la mission:', error);
      throw error;
    }
  }

  /**
   * Supprime une mission
   */
  async deleteMission(missionId) {
    try {
      const result = await this.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          this.db,
          this.uid,
          process.env.REACT_APP_ODOO_PASSWORD || 'admin',
          'mission.planning',
          'unlink',
          [[missionId]],
        ],
      });

      return result;
    } catch (error) {
      console.error('Erreur lors de la suppression de la mission:', error);
      throw error;
    }
  }

  /**
   * Change l'état d'une mission
   */
  async changeMissionState(missionId, action) {
    try {
      const actionMap = {
        'validate': 'action_validate',
        'start': 'action_start',
        'complete': 'action_done',
        'cancel': 'action_cancel',
        'draft': 'action_draft',
      };

      const result = await this.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          this.db,
          this.uid,
          process.env.REACT_APP_ODOO_PASSWORD || 'admin',
          'mission.planning',
          actionMap[action] || action,
          [[missionId]],
        ],
      });

      return result;
    } catch (error) {
      console.error(`Erreur lors du changement d'état (${action}):`, error);
      throw error;
    }
  }

  /**
   * Récupère les employés
   */
  async getEmployees(filters = []) {
    try {
      const result = await this.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          this.db,
          this.uid,
          process.env.REACT_APP_ODOO_PASSWORD || 'admin',
          'hr.employee',
          'search_read',
          [filters],
          {
            fields: ['id', 'name', 'job_title', 'department_id', 'user_id'],
            limit: 100,
          },
        ],
      });

      return result || [];
    } catch (error) {
      console.error('Erreur lors de la récupération des employés:', error);
      throw error;
    }
  }

  /**
   * Récupère les départements
   */
  async getDepartments(filters = []) {
    try {
      const result = await this.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          this.db,
          this.uid,
          process.env.REACT_APP_ODOO_PASSWORD || 'admin',
          'hr.department',
          'search_read',
          [filters],
          {
            fields: ['id', 'name', 'manager_id', 'company_id'],
            limit: 100,
          },
        ],
      });

      return result || [];
    } catch (error) {
      console.error('Erreur lors de la récupération des départements:', error);
      throw error;
    }
  }

  /**
   * Récupère les statistiques des missions
   */
  async getMissionStats() {
    try {
      const missions = await this.getMissions();
      
      const stats = {
        totalMissions: missions.length,
        activeMissions: missions.filter(m => m.state === 'in_progress').length,
        completedMissions: missions.filter(m => m.state === 'done').length,
        pendingMissions: missions.filter(m => m.state === 'waiting_validation').length,
        cancelledMissions: missions.filter(m => m.state === 'cancelled').length,
        averageSuccessRate: missions.length > 0 
          ? Math.round(missions.reduce((sum, m) => sum + (m.success_rate || 0), 0) / missions.length)
          : 0,
      };

      return stats;
    } catch (error) {
      console.error('Erreur lors du calcul des statistiques:', error);
      throw error;
    }
  }

  /**
   * Teste la connexion à Odoo
   */
  async testConnection() {
    try {
      const result = await this.jsonrpc('call', {
        service: 'common',
        method: 'version',
        args: [],
      });

      return { success: true, version: result };
    } catch (error) {
      console.error('Erreur de connexion à Odoo:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Récupère toutes les notifications de l'utilisateur
   */
  async getNotifications() {
    try {
      const result = await this.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          this.db,
          this.uid,
          process.env.REACT_APP_ODOO_PASSWORD || 'admin',
          'mail.notification',
          'search_read',
          [[['res_partner_id', '=', this.uid]]],
          {
            fields: ['id', 'notification_type', 'notification_status', 'mail_message_id', 'create_date'],
            order: 'create_date desc',
            limit: 100,
          },
        ],
      });

      // Transformer les données Odoo en format notification
      return result.map(notif => ({
        id: notif.id,
        title: this.getNotificationTitle(notif),
        message: this.getNotificationMessage(notif),
        type: this.getNotificationType(notif),
        category: this.getNotificationCategory(notif),
        categoryLabel: this.getCategoryLabel(notif),
        read: notif.notification_status === 'sent',
        time: this.formatNotificationTime(notif.create_date)
      }));
    } catch (error) {
      console.error('Erreur récupération notifications:', error);
      throw error;
    }
  }

  /**
   * Marque une notification comme lue
   */
  async markNotificationAsRead(notificationId) {
    try {
      await this.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          this.db,
          this.uid,
          process.env.REACT_APP_ODOO_PASSWORD || 'admin',
          'mail.notification',
          'write',
          [[notificationId], { notification_status: 'sent' }],
        ],
      });
    } catch (error) {
      console.error('Erreur marquage notification lue:', error);
      throw error;
    }
  }

  /**
   * Marque toutes les notifications comme lues
   */
  async markAllNotificationsAsRead() {
    try {
      const notifIds = await this.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          this.db,
          this.uid,
          process.env.REACT_APP_ODOO_PASSWORD || 'admin',
          'mail.notification',
          'search',
          [[
            ['res_partner_id', '=', this.uid],
            ['notification_status', '!=', 'sent']
          ]],
        ],
      });

      if (notifIds.length > 0) {
        await this.jsonrpc('call', {
          service: 'object',
          method: 'execute_kw',
          args: [
            this.db,
            this.uid,
            process.env.REACT_APP_ODOO_PASSWORD || 'admin',
            'mail.notification',
            'write',
            [notifIds, { notification_status: 'sent' }],
          ],
        });
      }
    } catch (error) {
      console.error('Erreur marquage toutes lues:', error);
      throw error;
    }
  }

  /**
   * Supprime une notification
   */
  async deleteNotification(notificationId) {
    try {
      await this.jsonrpc('call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          this.db,
          this.uid,
          process.env.REACT_APP_ODOO_PASSWORD || 'admin',
          'mail.notification',
          'unlink',
          [[notificationId]],
        ],
      });
    } catch (error) {
      console.error('Erreur suppression notification:', error);
      throw error;
    }
  }

  // Méthodes utilitaires pour transformer les données
  getNotificationTitle(notif) {
    if (notif.mail_message_id && Array.isArray(notif.mail_message_id) && notif.mail_message_id.length > 1) {
      return notif.mail_message_id[1];
    }
    return 'Notification';
  }

  getNotificationMessage(notif) {
    if (notif.mail_message_id && Array.isArray(notif.mail_message_id) && notif.mail_message_id.length > 1) {
      return notif.mail_message_id[1];
    }
    return '';
  }

  getNotificationType(notif) {
    if (notif.notification_type === 'email') return 'info';
    return 'info';
  }

  getNotificationCategory(notif) {
    // Déterminer la catégorie depuis le modèle Odoo
    const model = notif.mail_message_id?.model || '';
    if (model.includes('mission')) return 'missions';
    if (model.includes('holiday') || model.includes('leave')) return 'holidays';
    if (model.includes('training')) return 'training';
    if (model.includes('appraisal')) return 'appraisals';
    return 'team';
  }

  getCategoryLabel(notif) {
    const category = this.getNotificationCategory(notif);
    const labels = {
      missions: 'Missions',
      holidays: 'Congés',
      training: 'Formations',
      appraisals: 'Évaluations',
      team: 'Équipe'
    };
    return labels[category] || 'Général';
  }

  formatNotificationTime(dateStr) {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'À l\'instant';
    if (diffMins < 60) return `Il y a ${diffMins} minute${diffMins > 1 ? 's' : ''}`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `Il y a ${diffHours} heure${diffHours > 1 ? 's' : ''}`;
    
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'Hier';
    if (diffDays < 7) return `Il y a ${diffDays} jours`;
    
    return date.toLocaleDateString('fr-FR');
  }
}

export default new OdooService();
