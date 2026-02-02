# 🚀 Guide de Démarrage Rapide

Bienvenue dans **ARTCI Mission Manager** - Plateforme complète de gestion des missions !

## ⚡ 5 minutes pour démarrer

### Étape 1 : Prérequis

Assurez-vous que vous avez :
- ✅ Node.js 14+ ([télécharger](https://nodejs.org/))
- ✅ Odoo 17 en cours d'exécution sur `localhost:8069`
- ✅ Module `mission_planning` installé dans Odoo

### Étape 2 : Installation

```bash
# 1. Ouvrez un terminal dans le dossier mission-react-app
cd mission-react-app

# 2. Installez les dépendances
npm install

# 3. Configurez Odoo
# Modifiez le fichier .env.local
# REACT_APP_ODOO_URL=http://localhost:8069
# REACT_APP_ODOO_DB=artci_db
# REACT_APP_ODOO_USERNAME=admin
# REACT_APP_ODOO_PASSWORD=admin
```

### Étape 3 : Lancement

**Sous Windows :**
```bash
start.bat
```

**Sous Mac/Linux :**
```bash
bash start.sh
```

**Ou directement :**
```bash
npm start
```

L'application s'ouvrira automatiquement sur `http://localhost:3000`

### Étape 4 : Connexion

L'app se connecte automatiquement à Odoo avec les credentials du fichier `.env.local`

## 📋 Structure de l'application

```
mission-react-app/
├── src/
│   ├── components/           # Composants React
│   │   ├── MissionManagementPlatform.js    # Composant principal
│   │   ├── MissionDetailModal.js           # Détail d'une mission
│   │   └── MissionCreateModal.js           # Création de mission
│   ├── services/
│   │   └── odooService.js                  # API Odoo
│   ├── hooks/
│   │   ├── useAuth.js                      # Hook authentification
│   │   └── useMissions.js                  # Hook missions
│   ├── context/
│   │   └── AuthContext.js                  # Contexte auth
│   ├── App.js                              # App principal
│   └── index.js                            # Point d'entrée
├── public/                   # Fichiers statiques
├── package.json             # Dépendances
├── .env.local               # Configuration
└── README.md                # Documentation complète
```

## 🎯 Fonctionnalités principales

### 1. Tableau de Bord
- Vue d'ensemble des missions
- Statistiques en temps réel
- Graphiques de performance
- Gestionnaires de budget

### 2. Gestion des Missions
- Lister toutes les missions
- Créer une nouvelle mission
- Éditer une mission
- Supprimer une mission
- Changer l'état (workflow)

### 3. Filtrage & Recherche
- Filtrer par statut
- Filtrer par priorité
- Filtrer par équipe
- Recherche rapide

### 4. Gestion d'Équipes
- Affichage des collaborateurs
- Suivi de performance
- Notation des membres
- Statut de disponibilité

### 5. Rapports
- Générer les rapports
- Exporter les données
- Partager les missions
- Archivage automatique

## 🔧 Configuration

### Variables d'environnement (.env.local)

```env
# URL Odoo
REACT_APP_ODOO_URL=http://localhost:8069

# Base de données
REACT_APP_ODOO_DB=artci_db

# Identifiants
REACT_APP_ODOO_USERNAME=admin
REACT_APP_ODOO_PASSWORD=admin

# Timeout API
REACT_APP_API_TIMEOUT=30000
```

### Changer de base de données

```env
# Développement
REACT_APP_ODOO_DB=artci_dev

# Production
REACT_APP_ODOO_DB=artci_production
```

## 📱 Interface utilisateur

### Composants clés

1. **Header** - Navigation et notifications
2. **Sidebar** - Menu de navigation
3. **Dashboard** - Statistiques et graphiques
4. **Mission Cards** - Liste des missions
5. **Modals** - Détail et création

### Thème & Couleurs

```javascript
// Couleurs principales
Primary Blue: #2563EB
Dark Blue: #1E40AF
Success Green: #10B981
Warning Orange: #F59E0B
Danger Red: #EF4444
```

## 🐛 Dépannage courant

### Problème : "Cannot GET /"
**Solution :** Assurez-vous que `npm start` a démarré correctement

### Problème : "ERR_CONNECTION_REFUSED"
**Solution :** Vérifiez que Odoo est lancé sur le port 8069
```bash
docker ps  # Vérifier les conteneurs Docker
```

### Problème : "Module not found"
**Solution :** Réinstallez les dépendances
```bash
rm -rf node_modules package-lock.json
npm install
```

### Problème : ".env.local not found"
**Solution :** Créez le fichier
```bash
cp .env .env.local
# Puis modifiez-le
```

### Problème : Erreur d'authentification Odoo
**Solution :** Vérifiez les credentials dans .env.local
```bash
# Testez la connexion
curl http://localhost:8069/jsonrpc
```

## 📚 Ressources

### Documentation complète
- [README.md](./README.md) - Documentation générale
- [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md) - Intégration Odoo
- [Code Odoo](../addons2/addons2/mission_planning/) - Module Python

### Liens externes
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org)
- [Odoo API](https://www.odoo.com/documentation/17.0/developer/reference/external_api.html)

## 💡 Conseils utiles

### Développement

```bash
# Mode développement avec hot-reload
npm start

# Build production
npm run build

# Tests
npm test

# Lint
npm run lint
```

### Debugging

```javascript
// Dans le navigateur (DevTools F12)
// Voir les logs des services
console.log('Variable', value);

// Tester l'API directement
import odooService from './services/odooService';
odooService.getMissions().then(console.log);
```

### Performance

- Les missions sont paginees (100 par défaut)
- Les requêtes sont mises en cache
- Les composants utilisent React.memo
- Lazy loading des images

## 🚀 Prochaines étapes

### Après l'installation

1. ✅ Tester la connexion Odoo
2. ✅ Charger les missions existantes
3. ✅ Créer une première mission
4. ✅ Modifier et supprimer
5. ✅ Générer un rapport

### Améliorations possibles

- [ ] Ajouter des filtres avancés
- [ ] Exporter en PDF/Excel
- [ ] Notifications en temps réel
- [ ] Calendar intégré
- [ ] Mobile app
- [ ] Authentification OAuth2
- [ ] Dark mode
- [ ] Multi-langue

## 🤝 Support

**Besoin d'aide ?**

1. Consultez le [README.md](./README.md)
2. Vérifiez [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md)
3. Ouvrez une issue GitHub
4. Contactez le support ARTCI

## 📝 Notes importantes

- ⚠️ Les credentials ne doivent pas être en dur dans le code
- ⚠️ Utilisez `.env.local` pour la configuration locale
- ⚠️ Commitez pas `.env.local` sur Git
- ⚠️ HTTPS obligatoire en production
- ⚠️ Testez toujours en développement d'abord

## ✨ Bon développement !

```
  ╔═══════════════════════════════════════╗
  ║  ARTCI Mission Manager est prêt ! 🎉  ║
  ║  Accédez à http://localhost:3000     ║
  ╚═══════════════════════════════════════╝
```

---

**Dernière mise à jour:** Décembre 2024  
**Version:** 1.0.0  
**Licence:** ARTCI
