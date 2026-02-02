# Guide d'Intégration des Modules ARTCI

## Vue d'ensemble

Votre application React est maintenant intégrée avec **5 modules Odoo** :

1. **Mission Planning** - Gestion des missions
2. **HR Holiday ARTCI** - Gestion des congés
3. **HR Training** - Gestion des formations
4. **HR Appraisal** - Évaluations des employés
5. **Quick Meetings** - Gestion des réunions

## Architecture

```
src/
├── services/
│   ├── odooService.js          # Service de base Odoo
│   └── artciModulesService.js  # Service étendu pour tous les modules
├── components/
│   ├── Dashboard.js            # Tableau de bord principal
│   ├── MissionManagementPlatform.js  # Gestion des missions
│   ├── HolidayManagement.js    # Gestion des congés
│   ├── TrainingManagement.js   # Gestion des formations
│   └── AppraisalManagement.js  # Gestion des évaluations
```

## Modules Disponibles

### 1. Missions (Mission Planning)

**Modèle Odoo :** `mission.planning`

**Fonctionnalités :**
- Création de missions
- Affectation d'employés
- Suivi des statuts (draft, in_progress, done)
- Calcul des budgets
- Calendrier des missions

**API :**
```javascript
// Récupérer toutes les missions
const missions = await artciModulesService.getMissions();

// Créer une mission
const newMission = await artciModulesService.createMission({
  name: 'Mission test',
  date_start: '2024-01-01',
  date_end: '2024-01-10',
  employee_id: 1,
  department_id: 2
});

// Mettre à jour une mission
await artciModulesService.updateMission(missionId, {
  state: 'in_progress'
});
```

### 2. Congés (HR Holiday ARTCI)

**Modèle Odoo :** `hr.leave`

**Fonctionnalités :**
- Demandes de congés
- Validation hiérarchique (approve/refuse)
- Calcul automatique des jours
- Suivi des soldes
- Types de congés (maladie, payé, etc.)

**API :**
```javascript
// Récupérer les congés
const holidays = await artciModulesService.getHolidays();

// Créer une demande
const holiday = await artciModulesService.createHolidayRequest({
  name: 'Congés été',
  date_from: '2024-07-01 00:00:00',
  date_to: '2024-07-15 00:00:00',
  employee_id: 1,
  holiday_status_id: 1
});

// Valider/Refuser
await artciModulesService.validateHoliday(holidayId, 'approve');
await artciModulesService.validateHoliday(holidayId, 'refuse');
```

**États des congés :**
- `draft` - Brouillon
- `confirm` - En attente de validation
- `validate` - Approuvé
- `refuse` - Refusé

### 3. Formations (HR Training)

**Modèle Odoo :** `hr.training`

**Fonctionnalités :**
- Planification de formations
- Gestion des formateurs
- Inscription des participants
- Suivi des durées
- Historique des formations

**API :**
```javascript
// Récupérer les formations
const trainings = await artciModulesService.getTrainings();

// Créer une formation
const training = await artciModulesService.createTraining({
  name: 'Formation Python',
  date_start: '2024-02-01',
  date_end: '2024-02-05',
  trainer_id: 5,
  employee_ids: [[6, 0, [1, 2, 3]]], // Liste d'employés
  duration: 40,
  location: 'Salle A'
});
```

**États des formations :**
- `draft` - Brouillon
- `ongoing` - En cours
- `done` - Terminée
- `cancelled` - Annulée

### 4. Évaluations (HR Appraisal)

**Modèle Odoo :** `hr.appraisal`

**Fonctionnalités :**
- Création d'évaluations
- Notes et commentaires
- Rating (étoiles)
- Suivi des objectifs
- Historique des performances

**API :**
```javascript
// Récupérer les évaluations
const appraisals = await artciModulesService.getAppraisals();

// Créer une évaluation
const appraisal = await artciModulesService.createAppraisal({
  employee_id: 1,
  manager_id: 2,
  date_close: '2024-12-31',
  rating: 4,
  note: 'Excellente performance',
  assessment_note: 'Détails de l\'évaluation...'
});
```

**États des évaluations :**
- `new` - Nouvelle
- `pending` - En attente
- `done` - Terminée

### 5. Réunions (Quick Meetings)

**Modèle Odoo :** `calendar.event`

**Fonctionnalités :**
- Planification de réunions
- Invitation de participants
- Gestion du calendrier
- Notifications

**API :**
```javascript
// Récupérer les réunions
const meetings = await artciModulesService.getMeetings();

// Créer une réunion
const meeting = await artciModulesService.createMeeting({
  name: 'Réunion hebdomadaire',
  start: '2024-01-15 09:00:00',
  stop: '2024-01-15 10:00:00',
  partner_ids: [[6, 0, [1, 2, 3]]],
  location: 'Salle de conférence'
});
```

## API Générique

Le service `artciModulesService` offre aussi des méthodes génériques pour n'importe quel modèle Odoo :

```javascript
// Récupérer des enregistrements
const records = await artciModulesService.getRecords(
  'hr.employee',
  [['active', '=', true]],
  ['name', 'job_id', 'department_id'],
  { limit: 50, order: 'name ASC' }
);

// Créer un enregistrement
const id = await artciModulesService.createRecord('hr.employee', {
  name: 'John Doe',
  job_id: 1,
  department_id: 2
});

// Mettre à jour
await artciModulesService.updateRecord('hr.employee', id, {
  mobile_phone: '+225 0123456789'
});

// Supprimer
await artciModulesService.deleteRecord('hr.employee', id);
```

## Filtres Odoo

Les filtres suivent la syntaxe de domaine Odoo :

```javascript
// Égalité
[['name', '=', 'John']]

// Opérateurs
[['age', '>', 18]]
[['age', '<=', 65]]
[['active', '!=', false]]

// Combinaisons (ET)
[['state', '=', 'done'], ['date', '>=', '2024-01-01']]

// OU logique
['|', ['state', '=', 'draft'], ['state', '=', 'in_progress']]

// IN
[['id', 'in', [1, 2, 3, 4]]]

// LIKE
[['name', 'ilike', 'john']]
```

## Statistiques Globales

```javascript
// Obtenir toutes les statistiques
const stats = await artciModulesService.getAllStats();

console.log(stats);
// {
//   missions: { total: 45, active: 12, completed: 30 },
//   holidays: { total: 120, approved: 100, pending: 20 },
//   trainings: { total: 15, ongoing: 3, completed: 10 },
//   appraisals: { total: 50, pending: 5, completed: 45 }
// }
```

## Navigation

L'application utilise un système de navigation par état (state-based routing) :

```javascript
// Dans App.js
const [currentView, setCurrentView] = useState('dashboard');

// Changer de vue
setCurrentView('missions');
setCurrentView('holidays');
setCurrentView('trainings');
setCurrentView('appraisals');
```

## Personnalisation

### Ajouter un nouveau module

1. **Créer le composant** dans `src/components/`
2. **Ajouter les méthodes API** dans `artciModulesService.js`
3. **Enregistrer dans App.js** :

```javascript
const menuItems = [
  // ... modules existants
  { 
    id: 'nouveaumodule', 
    name: 'Nouveau Module', 
    icon: YourIcon, 
    component: YourComponent 
  }
];
```

### Personnaliser les couleurs

Les couleurs sont définies dans `tailwind.config.js` :

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        500: '#3b82f6',
        600: '#2563eb',
      }
    }
  }
}
```

## Gestion des erreurs

Toutes les méthodes du service incluent la gestion d'erreurs :

```javascript
try {
  const data = await artciModulesService.getHolidays();
  setHolidays(data);
} catch (error) {
  console.error('Erreur:', error);
  // Afficher un message à l'utilisateur
  alert('Impossible de charger les congés');
}
```

## Configuration Odoo

Assurez-vous que les modules sont installés dans Odoo :

1. **Mission Planning** - Déjà installé
2. **HR Holiday ARTCI** - À installer depuis addons2
3. **HR Training** - À installer depuis addons2
4. **HR Appraisal** - À installer depuis addons2

### Installation des modules

```bash
# Dans votre conteneur Odoo
docker exec -it odoo_app bash
cd /mnt/extra-addons

# Mettre à jour la liste des modules
./odoo-bin -c /etc/odoo/odoo.conf -d artci_db -u all --stop-after-init

# Installer un module spécifique
./odoo-bin -c /etc/odoo/odoo.conf -d artci_db -i hr_holiday_artci --stop-after-init
```

## Sécurité

### Droits d'accès Odoo

Chaque module a ses propres règles de sécurité :

- **Missions** : Accès basé sur le département
- **Congés** : Validation hiérarchique requise
- **Formations** : Inscription contrôlée
- **Évaluations** : Manager uniquement

### API Token

Utilisez toujours les variables d'environnement :

```env
REACT_APP_ODOO_URL=http://localhost:8069
REACT_APP_ODOO_DB=artci_db
REACT_APP_ODOO_USERNAME=admin
REACT_APP_ODOO_PASSWORD=votre_mot_de_passe
```

## Tests

### Tester la connexion

```javascript
import artciModulesService from './services/artciModulesService';

// Dans une fonction async
const testConnection = async () => {
  try {
    const stats = await artciModulesService.getAllStats();
    console.log('✅ Connexion réussie:', stats);
  } catch (error) {
    console.error('❌ Erreur de connexion:', error);
  }
};
```

## Performance

### Chargement optimisé

```javascript
// Charger plusieurs ressources en parallèle
const [missions, holidays, trainings] = await Promise.all([
  artciModulesService.getMissions(),
  artciModulesService.getHolidays(),
  artciModulesService.getTrainings()
]);
```

### Pagination

```javascript
// Limiter les résultats
const records = await artciModulesService.getRecords(
  'hr.leave',
  [],
  [],
  { limit: 20, offset: 0 }
);
```

## Support

Pour toute question ou problème :

1. Vérifiez que tous les modules Odoo sont installés
2. Consultez les logs du navigateur (F12)
3. Vérifiez les logs Odoo : `docker logs odoo_app`
4. Testez l'API directement avec curl

---

**Dernière mise à jour :** Janvier 2024
**Version :** 2.0
