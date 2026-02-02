# 📋 Étapes de Configuration pour Vercel Deployment

## ⚠️ PRÉREQUIS: Installer Git et Node.js

### 1️⃣ Installer Git pour Windows

1. **Allez sur** https://git-scm.com/download/win
2. **Téléchargez** "Git for Windows Setup"
3. **Exécutez** l'installateur
4. **Acceptez** les paramètres par défaut
5. **Redémarrez** PowerShell/Terminal

**Vérifier l'installation:**
```powershell
git --version
# Doit afficher: git version 2.x.x
```

### 2️⃣ Vérifier Node.js

```powershell
node --version
npm --version
# Doivent afficher des versions
```

---

## 🔧 ÉTAPES DE DÉPLOIEMENT (À EXÉCUTER DANS POWERSHELL)

### ÉTAPE 1: Vérifier le Build

```powershell
cd "c:\Users\Marc M'Bengue\Desktop\ARTCI\Gestion de mission\My_interface\mission-react-app"

# Créer le build de production
npm run build

# Cela va créer un dossier "build/"
# ✅ Si réussi, continuez
# ❌ Si erreur, corrigez le code d'abord
```

### ÉTAPE 2: Configurer Git Localement

```powershell
# Se placer dans le dossier du projet
cd "c:\Users\Marc M'Bengue\Desktop\ARTCI\Gestion de mission\My_interface\mission-react-app"

# Initialiser Git (si première fois)
git init

# Configurer votre identité Git
git config --global user.name "Votre Nom"
git config --global user.email "votre.email@artci.ci"

# Vérifier
git config --list
```

### ÉTAPE 3: Ajouter les Fichiers et Premier Commit

```powershell
# Ajouter TOUS les fichiers (sauf ceux dans .gitignore)
git add .

# Vérifier ce qui sera commité
git status

# Créer le premier commit
git commit -m "feat: ARTCI Mission Manager - Ready for production"
```

### ÉTAPE 4: Créer un Compte GitHub

1. **Allez sur** https://github.com
2. **Cliquez** "Sign up"
3. **Remplissez** les informations:
   - Email: votre_email@artci.ci
   - Password: Mot de passe fort
   - Username: artci-mission (ou autre)
4. **Vérifiez** votre email
5. **Connectez-vous**

### ÉTAPE 5: Créer un Repository GitHub

1. **Sur GitHub**, cliquez **"+"** (en haut à droite)
2. **Cliquez** "New repository"
3. **Remplissez:**
   - Repository name: **mission-react-app**
   - Description: "ARTCI Mission Management Platform"
   - Visibility: **Public** (pour accès externe)
   - **NE cochéz PAS** "Initialize with README"
4. **Cliquez** "Create repository"

### ÉTAPE 6: Pousser le Code sur GitHub

GitHub va vous afficher les commandes. Exécutez-les dans PowerShell:

```powershell
# Remplacez USERNAME par votre username GitHub
git remote add origin https://github.com/USERNAME/mission-react-app.git
git branch -M main
git push -u origin main

# Entrez vos identifiants GitHub si demandé
```

**Vérifiez** que le code est sur GitHub:
- Allez sur https://github.com/USERNAME/mission-react-app
- Vous devriez voir tous vos fichiers

### ÉTAPE 7: Créer un Compte Vercel

1. **Allez sur** https://vercel.com
2. **Cliquez** "Sign up"
3. **Choisissez** "Continue with GitHub"
4. **Autorisez** Vercel à accéder à votre GitHub
5. **Confirmez** votre email

### ÉTAPE 8: Importer le Projet sur Vercel

1. **Sur Vercel**, cliquez **"Add New..."** → **"Project"**
2. **Sous "Import Git Repository"**, vous verrez votre repo
3. **Cliquez** sur **mission-react-app**
4. **Configuration du Projet:**
   - Framework Preset: **React** ✅
   - Build Command: **npm run build** ✅
   - Output Directory: **build** ✅
   - Install Command: **npm install** ✅
5. **AVANT de cliquer Deploy**, allez à "Environment Variables"

### ÉTAPE 9: Configurer les Variables d'Environnement

**IMPORTANT**: Avant de déployer, ajouter les variables!

Sur la page Vercel (avant Deploy):
1. **Cliquez** "Environment Variables"
2. **Ajoutez chaque variable:**

```
Nom: REACT_APP_ODOO_URL
Valeur: https://votre-odoo.com
☑️ Production ☑️ Preview ☑️ Development
Cliquez "Add"

Nom: REACT_APP_ODOO_DB
Valeur: artci_production
☑️ Production ☑️ Preview ☑️ Development
Cliquez "Add"

Nom: REACT_APP_ODOO_USERNAME
Valeur: api_user
☑️ Production ☑️ Preview ☑️ Development
Cliquez "Add"

Nom: REACT_APP_ODOO_PASSWORD
Valeur: votre_password_production
☑️ Production ☑️ Preview ☑️ Development
Cliquez "Add"

Nom: REACT_APP_API_TIMEOUT
Valeur: 30000
☑️ Production ☑️ Preview ☑️ Development
Cliquez "Add"
```

3. **MAINTENANT**, cliquez **"Deploy"** ⏳ (2-3 minutes)

### ÉTAPE 10: Vérifier le Déploiement

1. **Vercel affiche** une URL comme: `https://mission-react-app.vercel.app`
2. **Attendez** que le déploiement se termine (statut vert ✅)
3. **Cliquez** sur l'URL pour visiter votre app
4. **Testez** la connexion Odoo

---

## 🎯 Résumé des URLs

| Item | URL |
|------|-----|
| **Votre App** | https://mission-react-app.vercel.app |
| **Vercel Dashboard** | https://vercel.com/dashboard |
| **Votre GitHub** | https://github.com/USERNAME/mission-react-app |
| **Logs Vercel** | Cliquez sur dernier déploiement → Logs |

---

## 📞 En Cas de Problème

### Build échoue?
```powershell
# Testé localement
npm run build

# S'il y a erreurs, corrigez-les
# Puis pushez à nouveau:
git add .
git commit -m "fix: build errors"
git push origin main

# Vercel redéploiera automatiquement
```

### "Module not found"?
- Vérifiez que tous les imports sont corrects
- Vérifiez que les fichiers existent
- `npm install` localement et vérifiez

### Variables d'env non reconnues?
1. Allez à Vercel → Settings → Environment Variables
2. Vérifiez les noms (sensibles à la casse)
3. Vercel → dernier déploiement → "Redeploy"

### CORS error?
- Vérifiez `REACT_APP_ODOO_URL` est en HTTPS
- Configurez Odoo pour accepter la requête
- Vérifiez que Odoo est accessible publiquement

---

## ✅ Checklist

- [ ] Git installé
- [ ] Code commité localement
- [ ] Repo GitHub créé
- [ ] Code poussé sur GitHub
- [ ] Compte Vercel créé
- [ ] Repo importé sur Vercel
- [ ] Variables d'env configurées
- [ ] Déploiement réussi
- [ ] URL Vercel accessible
- [ ] App fonctionne

**Quand vous avez complété tout cela, votre app est EN LIGNE!** 🎉

---

## 🚀 Déploiements Futurs (Automatique!)

Maintenant, chaque fois que vous poussez du code:

```powershell
# Modifier du code
git add .
git commit -m "feat: amélioration du dashboard"
git push origin main

# ✅ Vercel redéploie automatiquement en 2-3 min!
```

C'est tout! Pas besoin de faire quoi que ce soit d'autre. Vercel détecte les pushs et redéploie automatiquement.

---

**Besoin d'aide?** Contactez le support:
- Vercel: https://vercel.com/support
- GitHub: https://github.com/support
