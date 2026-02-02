# ✅ Checklist Installation & Configuration

## 📋 Avant de démarrer

### Prérequis système
- [ ] Node.js 14+ installé
- [ ] npm ou yarn installé
- [ ] Odoo 17 installé et lancé
- [ ] Module `mission_planning` installé dans Odoo
- [ ] Accès à la base de données Odoo

### Vérifications
```bash
# Vérifier Node.js
node --version

# Vérifier npm
npm --version

# Vérifier Odoo
curl http://localhost:8069/jsonrpc

# Vérifier Docker (optionnel)
docker ps
```

## 🚀 Installation (Étape par étape)

### 1. Préparation
- [ ] Ouvrir un terminal/PowerShell
- [ ] Se placer dans le dossier `mission-react-app`
  ```bash
  cd mission-react-app
  ```
- [ ] Vérifier les fichiers créés
  ```bash
  ls -la  # Linux/Mac
  dir     # Windows
  ```

### 2. Configuration Odoo
- [ ] Modifier `.env.local`
  ```bash
  # Éditez avec votre éditeur préféré
  nano .env.local          # Linux/Mac
  code .env.local          # VS Code
  ```

- [ ] Remplacer les valeurs :
  ```env
  REACT_APP_ODOO_URL=http://localhost:8069
  REACT_APP_ODOO_DB=artci_db          ← ✏️ À remplacer
  REACT_APP_ODOO_USERNAME=admin       ← ✏️ À remplacer
  REACT_APP_ODOO_PASSWORD=admin       ← ✏️ À remplacer
  REACT_APP_API_TIMEOUT=30000
  ```

### 3. Installation des dépendances
- [ ] Installer npm packages
  ```bash
  npm install
  ```
- [ ] Attendre la fin de l'installation (~2-3 min)
- [ ] Vérifier `node_modules` créé
  ```bash
  ls node_modules   # Linux/Mac
  dir node_modules  # Windows
  ```

### 4. Tests de connexion
- [ ] Tester Odoo directement
  ```bash
  # Linux/Mac/PowerShell
  curl -X POST http://localhost:8069/jsonrpc \
    -H "Content-Type: application/json" \
    -d '{"jsonrpc":"2.0","method":"call","params":{"service":"common","method":"version","args":[]},"id":1}'
  
  # Réponse attendue : {"jsonrpc":"2.0","result":{...},"id":1}
  ```

- [ ] Tester l'authentification Odoo
  ```bash
  curl -X POST http://localhost:8069/jsonrpc \
    -H "Content-Type: application/json" \
    -d '{"jsonrpc":"2.0","method":"call","params":{"service":"common","method":"authenticate","args":["artci_db","admin","admin",{}]},"id":1}'
  
  # Réponse attendue : {"jsonrpc":"2.0","result":2,"id":1}
  ```

## 🎯 Démarrage

### Windows
- [ ] Double-cliquer `start.bat`
  OU
  ```powershell
  .\start.bat
  ```

### Linux/Mac
- [ ] Exécuter le script
  ```bash
  bash start.sh
  ```

### Tous les systèmes
- [ ] Ou lancer directement
  ```bash
  npm start
  ```

### Vérifications
- [ ] Terminal affiche : `webpack compiled successfully`
- [ ] Application s'ouvre sur `http://localhost:3000`
- [ ] Page charge sans erreurs

## 🔍 Diagnostiques

### Problème : "Port 3000 already in use"
```bash
# Tuer le processus (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Tuer le processus (Linux/Mac)
lsof -i :3000
kill -9 <PID>

# Ou utiliser un autre port
PORT=3001 npm start
```

### Problème : "ERR_CONNECTION_REFUSED"
- [ ] Vérifier que Odoo est lancé
  ```bash
  docker ps | grep odoo  # Si Docker
  curl http://localhost:8069  # Direct
  ```
- [ ] Vérifier l'URL dans `.env.local`
- [ ] Vérifier le port (8069 par défaut)

### Problème : "Module not found"
```bash
# Réinstaller les dépendances
rm -rf node_modules
npm install
```

### Problème : "CORS error"
- [ ] Vérifier l'URL Odoo dans `.env.local`
- [ ] Si distant, ajouter à la whitelist Odoo
- [ ] Configurer web.base.url dans Odoo

### Problème : "Authentication failed"
- [ ] Vérifier username/password dans `.env.local`
- [ ] Vérifier le nom de la base (REACT_APP_ODOO_DB)
- [ ] Tester directement avec curl

## 📝 Vérifications de l'interface

Une fois lancée, vérifier :

### Header
- [ ] Logo ARTCI visible
- [ ] Titre "ARTCI Mission Manager"
- [ ] Barre de recherche
- [ ] Cloche notifications
- [ ] Avatar utilisateur

### Sidebar
- [ ] Menu visible (desktop)
- [ ] Tableau de Bord
- [ ] Missions
- [ ] Équipes
- [ ] Calendrier
- [ ] Rapports

### Dashboard
- [ ] 4 statistiques en haut
- [ ] Graphiques (Aire + Camembert)
- [ ] Section "Missions en Cours"
- [ ] Filtres de statut
- [ ] Bouton "Nouvelle Mission"

### Données
- [ ] Missions affichées (données demo ou Odoo)
- [ ] Pagination fonctionne
- [ ] Filtres fonctionnent
- [ ] Modal détail s'ouvre au clic

## 🔧 Configuration avancée

### Variables d'environnement personnalisées
```bash
# .env.local
REACT_APP_ODOO_URL=https://odoo-prod.company.com
REACT_APP_ODOO_DB=production_db
REACT_APP_DEBUG=true
```

### Changer le port (si 3000 occupé)
```bash
# Windows
set PORT=3001 && npm start

# Linux/Mac
PORT=3001 npm start
```

### Build production
```bash
npm run build
# Résultat dans dossier 'build/'
```

## 📚 Documentation disponible

- [ ] Lire `README.md` - Vue d'ensemble
- [ ] Lire `QUICKSTART.md` - Démarrage rapide
- [ ] Lire `INTEGRATION_GUIDE.md` - Intégration Odoo
- [ ] Lire `PROJECT_SUMMARY.md` - Structure du projet

## ✅ Checklist finale

Avant d'utiliser en production :

- [ ] Configuration `.env.local` complète
- [ ] Connexion Odoo testée
- [ ] Missions affichées correctement
- [ ] CRUD (Create, Read, Update, Delete) fonctionne
- [ ] Filtres et recherche fonctionnent
- [ ] Responsive sur mobile testé
- [ ] Permissions Odoo configurées
- [ ] Backup de la base de données Odoo

## 🎊 Succès !

Si tout est coché, votre application est prête ! 🎉

### Commandes utiles à retenir

```bash
# Démarrer le développement
npm start

# Build production
npm run build

# Tests
npm test

# Tuer le processus React
# Windows: Ctrl+C
# Linux/Mac: Ctrl+C

# Réinstaller dépendances
npm install

# Mettre à jour dépendances
npm update
```

## 🆘 Support

Si vous avez un problème :

1. **Consultez les logs** - Vérifiez la console du navigateur (F12)
2. **Testez la connexion Odoo** - Utilisez curl
3. **Vérifiez `.env.local`** - Les credentials sont-ils corrects ?
4. **Lisez la documentation** - Les guides contiennent des réponses
5. **Demandez de l'aide** - Contact support ARTCI

---

**Bonne chance ! 🚀**

La plateforme ARTCI Mission Manager est maintenant prête à être utilisée.

Accédez à : **http://localhost:3000**
