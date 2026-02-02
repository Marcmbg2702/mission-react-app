# ARTCI Mission Management Platform - React App

Une application React moderne pour la gestion complète des missions avec intégration Odoo.

## 🚀 Fonctionnalités

- ✅ Tableau de bord avec statistiques en temps réel
- ✅ Gestion complète des missions (CRUD)
- ✅ Suivi de la progression et du budget
- ✅ Gestion des équipes et des collaborateurs
- ✅ Calendrier des missions
- ✅ Génération de rapports
- ✅ Intégration seamless avec Odoo via JSON-RPC
- ✅ Interface responsive et moderne avec Tailwind CSS
- ✅ Graphiques et visualisations avec Recharts
- ✅ Authentification sécurisée

## 📋 Prérequis

- **Node.js** 14.0 ou supérieur
- **npm** ou **yarn**
- **Odoo 17.0** avec le module `mission_planning` installé
- **Docker** (optionnel, pour Odoo en conteneur)

## 🔧 Installation

### 1. Cloner le projet

```bash
git clone <votre-repo>
cd mission-react-app
```

### 2. Installer les dépendances

```bash
npm install
```

Ou avec yarn :
```bash
yarn install
```

### 3. Configurer les variables d'environnement

Créez ou modifiez le fichier `.env.local` :

```env
REACT_APP_ODOO_URL=http://localhost:8069
REACT_APP_ODOO_DB=artci_db
REACT_APP_ODOO_USERNAME=admin
REACT_APP_ODOO_PASSWORD=admin
REACT_APP_API_TIMEOUT=30000
```

**Remarques importantes :**
- `REACT_APP_ODOO_URL` : URL de votre instance Odoo
- `REACT_APP_ODOO_DB` : Nom de la base de données Odoo
- `REACT_APP_ODOO_USERNAME` : Nom d'utilisateur pour l'authentification
- `REACT_APP_ODOO_PASSWORD` : Mot de passe (à sécuriser en production)

### 4. Démarrer l'application

```bash
npm start
```

L'app s'ouvrira sur `http://localhost:3000`

## 🏗️ Structure du projet

```
mission-react-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── MissionManagementPlatform.js
│   │   ├── MissionDetailModal.js
│   │   ├── MissionCreateModal.js
│   │   └── MissionManagementPlatform.css
│   ├── services/
│   │   └── odooService.js              # Service API Odoo
│   ├── hooks/
│   │   ├── useAuth.js                  # Hook d'authentification
│   │   └── useMissions.js              # Hook pour les missions
│   ├── context/
│   │   └── AuthContext.js              # Contexte d'authentification
│   ├── utils/
│   ├── pages/
│   ├── styles/
│   ├── App.js
│   ├── index.js
│   ├── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── .env.local
```

## 🔌 Intégration Odoo

### Service API (`src/services/odooService.js`)

Le service gère la communication JSON-RPC avec Odoo :

```javascript
// Récupérer toutes les missions
const missions = await odooService.getMissions();

// Créer une nouvelle mission
const id = await odooService.createMission({
  name: 'Ma Mission',
  date_start: '2024-12-10 08:00:00',
  date_end: '2024-12-15 17:00:00',
  employee_id: 1,
  department_id: 1,
});

// Mettre à jour une mission
await odooService.updateMission(id, { state: 'in_progress' });

// Changer l'état d'une mission
await odooService.changeMissionState(id, 'validate');

// Récupérer les statistiques
const stats = await odooService.getMissionStats();
```

### Modèles Odoo supportés

- `mission.planning` - Gestion des missions
- `hr.employee` - Employés
- `hr.department` - Départements

## 🎨 Personnalisation UI

### Tailwind CSS

L'app utilise **Tailwind CSS** pour le styling. Configurez dans `tailwind.config.js` :

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        secondary: '#1E40AF',
      },
    },
  },
}
```

### Composants réutilisables

Les composants modaux sont modulaires :

```javascript
// Modal détail mission
<MissionDetailModal
  mission={selectedMission}
  onClose={() => setSelectedMission(null)}
/>

// Modal création mission
<MissionCreateModal onClose={() => setShowMissionModal(false)} />
```

## 🔐 Authentification

L'authentification est gérée via le contexte `AuthContext` :

```javascript
import { useAuth } from './hooks/useAuth';

function MyComponent() {
  const { user, login, logout, loading } = useAuth();
  
  const handleLogin = async () => {
    const result = await login('admin', 'password');
    if (result.success) {
      console.log('Connecté !');
    }
  };
}
```

## 📊 Visualisations

L'app utilise **Recharts** pour les graphiques :

- Graphiques en aire (Performance mensuelle)
- Graphiques en camembert (Utilisation du budget)
- Statistiques en temps réel

## 🚢 Déploiement

### Build pour la production

```bash
npm run build
```

Les fichiers compilés sont dans le dossier `build/`.

### Docker

Créer un `Dockerfile` :

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Lancer :
```bash
docker build -t mission-app .
docker run -p 3000:8080 mission-app
```

## 🐛 Dépannage

### Erreur de connexion à Odoo

```
ERR_CONNECTION_REFUSED
```

**Solutions :**
- Vérifiez que Odoo est lancé sur le port 8069
- Vérifiez l'URL dans `.env.local`
- Vérifiez les identifiants (username/password)

### Module mission_planning non trouvé

Assurez-vous que le module est installé dans Odoo :
```bash
# Dans Odoo, allez à : Apps → Recherchez "Mission" → Installer
```

### CORS errors

Si vous avez des erreurs CORS, modifiez la configuration Odoo ou utilisez un proxy.

## 📚 Documentation API Odoo

- [Odoo JSON-RPC Documentation](https://www.odoo.com/documentation/17.0/developer/reference/external_api.html)
- [Module Mission Planning](./addons2/addons2/mission_planning/README.md)

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Reporter des bugs
- Proposer des améliorations
- Créer des PRs

## 📄 Licence

Ce projet est licencié sous ARTCI.

## 💬 Support

Pour toute question ou problème :
- Consultez la documentation Odoo
- Vérifiez les logs de la console
- Testez la connexion Odoo avec le service d'authentification

---

**Dernière mise à jour:** Décembre 2024
**Version:** 1.0.0
