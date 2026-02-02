# 🚀 ARTCI Management Platform - Application React

Application React complète pour la gestion des ressources humaines d'ARTCI, intégrée avec Odoo 17.

## 📦 Modules Disponibles

| Module | Description | Statut |
|--------|-------------|--------|
| 🎯 **Dashboard** | Tableau de bord avec statistiques globales | ✅ Actif |
| 📅 **Missions** | Planification et suivi des missions | ✅ Actif |
| 🏖️ **Congés** | Gestion des demandes de congés | ✅ Actif |
| 📚 **Formations** | Suivi des formations et développement | ✅ Actif |
| ⭐ **Évaluations** | Évaluation des performances | ✅ Actif |

## 🎨 Captures d'écran

### Dashboard Principal
Visualisation complète avec statistiques de tous les modules, graphiques interactifs et alertes.

### Modules RH
- **Missions** : Création, planification, affectation d'équipes
- **Congés** : Demandes, validation hiérarchique, soldes
- **Formations** : Planning, inscriptions, suivi des compétences
- **Évaluations** : Notes, commentaires, historique des performances

## 🛠️ Installation

### Prérequis

- Node.js 16+ et npm
- Docker et Docker Compose
- Odoo 17 avec les modules ARTCI

### Installation rapide

```bash
# 1. Cloner et installer
cd mission-react-app
npm install

# 2. Configurer l'environnement
cp .env.example .env.local

# Éditer .env.local avec vos paramètres
REACT_APP_ODOO_URL=http://localhost:8069
REACT_APP_ODOO_DB=artci_db
REACT_APP_ODOO_USERNAME=admin
REACT_APP_ODOO_PASSWORD=votre_mot_de_passe

# 3. Vérifier les modules Odoo
npm run check-modules

# 4. Démarrer l'application
npm start
```

L'application sera accessible sur http://localhost:3000

## 📚 Documentation

- [Guide d'Installation](./QUICKSTART.md)
- [Intégration des Modules](./MODULES_INTEGRATION.md)
- [Guide de Développement](./INTEGRATION_GUIDE.md)
- [Résumé du Projet](./PROJECT_SUMMARY.md)

## 🏗️ Architecture

```
mission-react-app/
├── src/
│   ├── components/          # Composants React
│   │   ├── Dashboard.js            # Tableau de bord principal
│   │   ├── MissionManagement.js    # Gestion des missions
│   │   ├── HolidayManagement.js    # Gestion des congés
│   │   ├── TrainingManagement.js   # Gestion des formations
│   │   └── AppraisalManagement.js  # Gestion des évaluations
│   │
│   ├── services/            # Services API
│   │   ├── odooService.js          # Service Odoo de base
│   │   └── artciModulesService.js  # Service étendu
│   │
│   ├── hooks/               # Custom Hooks
│   │   ├── useAuth.js
│   │   └── useMissions.js
│   │
│   ├── context/             # Context API
│   │   └── AuthContext.js
│   │
│   └── App.js               # Application principale
│
├── scripts/
│   └── check-modules.js     # Vérification des modules Odoo
│
└── docs/                    # Documentation complète
```

## 🔌 API Odoo

### Modèles disponibles

```javascript
// Missions
artciModulesService.getMissions()
artciModulesService.createMission(data)
artciModulesService.updateMission(id, data)

// Congés
artciModulesService.getHolidays()
artciModulesService.createHolidayRequest(data)
artciModulesService.validateHoliday(id, action)

// Formations
artciModulesService.getTrainings()
artciModulesService.createTraining(data)

// Évaluations
artciModulesService.getAppraisals()
artciModulesService.createAppraisal(data)

// Statistiques globales
artciModulesService.getAllStats()
```

### API générique

```javascript
// Pour n'importe quel modèle Odoo
artciModulesService.getRecords(modelName, filters, fields, options)
artciModulesService.createRecord(modelName, data)
artciModulesService.updateRecord(modelName, id, data)
artciModulesService.deleteRecord(modelName, id)
```

## ⚙️ Configuration Odoo

### Modules requis

Les modules suivants doivent être installés dans Odoo :

1. **mission_planning** (addons2)
2. **hr_holiday_artci** (addons2)
3. **hr_training** (addons2)
4. **hr_appraisal** (addons2)
5. **calendar** (Odoo standard)

### Installation des modules

```bash
# Dans le conteneur Odoo
docker exec -it odoo_app bash

# Installer tous les modules ARTCI
./odoo-bin -c /etc/odoo/odoo.conf -d artci_db \
  -i mission_planning,hr_holiday_artci,hr_training,hr_appraisal \
  --stop-after-init
```

### Vérification

```bash
# Vérifier les modules installés
npm run check-modules
```

## 🎯 Utilisation

### Navigation

L'application utilise une barre latérale pour naviguer entre les modules :

- **Tableau de Bord** : Vue d'ensemble
- **Missions** : Gestion des missions
- **Congés** : Demandes et validations
- **Formations** : Planning de formations
- **Évaluations** : Performances

### Fonctionnalités principales

#### Dashboard
- Statistiques en temps réel
- Graphiques interactifs (PieChart, BarChart)
- Alertes et notifications
- Vue d'ensemble de tous les modules

#### Missions
- Création de missions
- Affectation d'équipes
- Suivi des statuts
- Calcul des budgets
- Calendrier

#### Congés
- Demandes de congés
- Validation hiérarchique
- Calcul automatique des jours
- Historique
- Filtres par statut

#### Formations
- Planning des formations
- Gestion des formateurs
- Inscription des participants
- Suivi des durées
- Certificats

#### Évaluations
- Création d'évaluations
- Système de notation (étoiles)
- Commentaires détaillés
- Historique des performances
- Notes managériales

## 🔐 Sécurité

### Variables d'environnement

Ne jamais commiter le fichier `.env.local` avec vos identifiants.

```env
# .env.local (GARDEZ CE FICHIER SECRET)
REACT_APP_ODOO_URL=http://localhost:8069
REACT_APP_ODOO_DB=artci_db
REACT_APP_ODOO_USERNAME=admin
REACT_APP_ODOO_PASSWORD=********
```

### Droits d'accès Odoo

Les droits sont gérés côté Odoo. Assurez-vous que :
- Les utilisateurs ont les groupes appropriés
- Les règles de sécurité sont configurées
- L'accès API est autorisé

## 🐛 Dépannage

### Erreur de connexion

```bash
# Vérifier qu'Odoo est démarré
docker ps

# Vérifier les logs
docker logs odoo_app

# Tester la connexion
curl http://localhost:8069
```

### Modules non trouvés

```bash
# Vérifier les modules installés
npm run check-modules

# Installer les modules manquants
docker exec -it odoo_app bash
./odoo-bin -c /etc/odoo/odoo.conf -d artci_db -i module_name --stop-after-init
```

### Erreurs de compilation React

```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install

# Redémarrer
npm start
```

## 📊 Performances

### Optimisations

- Chargement parallèle des données
- Pagination des résultats
- Cache des statistiques
- Lazy loading des composants

### Bonnes pratiques

```javascript
// Charger plusieurs ressources en parallèle
const [missions, holidays] = await Promise.all([
  artciModulesService.getMissions(),
  artciModulesService.getHolidays()
]);

// Limiter les résultats
const records = await artciModulesService.getRecords(
  'hr.leave',
  [],
  [],
  { limit: 20, offset: 0 }
);
```

## 🧪 Tests

```bash
# Lancer les tests
npm test

# Tests avec coverage
npm test -- --coverage

# Tester la connexion Odoo
npm run check-modules
```

## 🚀 Déploiement

### Build de production

```bash
# Créer le build
npm run build

# Le dossier build/ contient l'application prête
```

### Variables d'environnement production

```env
REACT_APP_ODOO_URL=https://votre-odoo.com
REACT_APP_ODOO_DB=production_db
REACT_APP_ODOO_USERNAME=api_user
REACT_APP_ODOO_PASSWORD=********
```

## 📝 Scripts disponibles

| Script | Description |
|--------|-------------|
| `npm start` | Démarre le serveur de développement |
| `npm run build` | Crée le build de production |
| `npm test` | Lance les tests |
| `npm run check-modules` | Vérifie les modules Odoo |

## 🤝 Contribution

1. Forkez le projet
2. Créez votre branche (`git checkout -b feature/AmazingFeature`)
3. Committez (`git commit -m 'Add AmazingFeature'`)
4. Pushez (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est propriété d'ARTCI.

## 👥 Équipe

Développé pour ARTCI - Autorité de Régulation des Télécommunications de Côte d'Ivoire

## 📞 Support

Pour toute question ou problème :
1. Consultez la [documentation complète](./MODULES_INTEGRATION.md)
2. Vérifiez les [issues](https://github.com/votre-repo/issues)
3. Contactez l'équipe de développement

---

**Version :** 2.0  
**Dernière mise à jour :** Janvier 2024  
**Technologies :** React 18.2, Odoo 17, Tailwind CSS 3.3
