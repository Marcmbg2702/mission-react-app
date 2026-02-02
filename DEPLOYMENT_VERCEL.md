# 🚀 Guide Déploiement Vercel - ARTCI Mission Manager

## Configuration Rapide pour Vercel

### 1. Préparation Local

```bash
# Vérifier que tout fonctionne
npm run build

# Aucune erreur? Continuez...
```

### 2. Initialiser Git

```bash
cd mission-react-app

# Initialiser le repo (si pas déjà fait)
git init

# Ajouter tous les fichiers (sauf ceux dans .gitignore)
git add .

# Premier commit
git commit -m "feat: ARTCI Mission Manager - Ready for production"

# Renommer branche principale
git branch -M main
```

### 3. Créer Repo GitHub

1. Allez sur https://github.com/new
2. Nommez le repo: **mission-react-app**
3. **NE cochéz PAS** "Initialize repository with README"
4. Cliquez "Create repository"

### 4. Pousser le Code sur GitHub

Après avoir créé le repo, GitHub vous affiche les commandes. Exécutez:

```bash
git remote add origin https://github.com/VOTRE_USERNAME/mission-react-app.git
git branch -M main
git push -u origin main
```

**Vérifiez** sur GitHub que votre code y est: https://github.com/VOTRE_USERNAME/mission-react-app

### 5. Déployer sur Vercel

1. Allez sur https://vercel.com/dashboard
2. Cliquez **"Add New..."** → **"Project"**
3. Sélectionnez votre repo **mission-react-app**
4. Configuration:
   - **Framework Preset**: React ✅
   - **Build Command**: `npm run build` ✅
   - **Output Directory**: `build` ✅
5. Cliquez **"Deploy"** (⏳ 2-3 minutes)

### 6. Configurer Variables d'Environnement

**Après le premier déploiement:**

1. Allez à **Settings** → **Environment Variables**
2. Ajoutez chaque variable:

```
REACT_APP_ODOO_URL = https://votre-odoo.com
REACT_APP_ODOO_DB = artci_production
REACT_APP_ODOO_USERNAME = api_user
REACT_APP_ODOO_PASSWORD = votre_password_production
REACT_APP_API_TIMEOUT = 30000
REACT_APP_DEBUG = false
```

3. Cliquez **"Save"**
4. Cliquez sur le dernier déploiement → **"Redeploy"**

### 7. Domaine Personnalisé (Optionnel)

Pour utiliser `mission.artci.ci` au lieu de `*.vercel.app`:

1. Settings → **Domains**
2. Ajoutez `mission.artci.ci`
3. Vercel affiche les DNS records
4. Chez votre registraire (Godaddy, etc):
   - Type: **CNAME**
   - Name: **mission**
   - Value: **cname.vercel.com**
5. Attendez 24-48h pour la propagation

### 8. Déploiement Automatique

Maintenant, **chaque push** déclenche un déploiement automatique:

```bash
# Modifier du code
vim src/components/Dashboard.js

# Commiter
git add .
git commit -m "feat: amélioration du design"

# Pousser
git push origin main

# ✅ Vercel redéploie automatiquement!
```

### 9. Monitoring des Déploiements

Vérifiez dans Vercel:
- **Deployments**: Historique de tous les déploiements
- **Logs**: Détails du build
- **Analytics**: Performance

## 🔒 Sécurité Requise en Production

### Dans Odoo:

1. **Créer utilisateur API dédié:**
   - Ne pas utiliser admin
   - Droits limités uniquement
   - Mot de passe fort

2. **Configurer URL:**
   - Settings → General Settings
   - `web.base.url = https://odoo.artci.ci`
   - Sauvegarder

3. **CORS (si nécessaire):**
   - Ajouter domaine React dans `allowed_cors_origins`

### Sur Vercel:

- ✅ HTTPS automatique
- ✅ Variables env sécurisées
- ✅ Pas de credentials en dur
- ✅ Rate limiting automatique

## 🆘 Dépannage

### Build échoue?

```bash
# Tester localement
npm run build

# Corriger les erreurs
# Puis pousser:
git add .
git commit -m "fix: build errors"
git push origin main
```

### CORS error?

```
Access to XMLHttpRequest blocked by CORS
```

→ Vérifiez que `REACT_APP_ODOO_URL` est défini en HTTPS et que Odoo accepte la requête

### Variables env non chargées?

- Vercel dashboard → Settings → Environment Variables
- Vérifiez les noms (sensibles à la casse)
- Redéployez manuellement

### Page blanche?

- Ouvrez DevTools (F12)
- Vérifiez la console pour les erreurs
- Vérifiez les Logs Vercel

## 📊 Performance

Après déploiement, vérifiez:

```bash
# Lighthouse score
https://pagespeed.web.dev/?url=https://mission-react-app.vercel.app

# Vérifier HTTPS
https://www.ssllabs.com/ssltest/

# Vérifier DNS
nslookup mission.artci.ci
```

## 📚 Ressources Utiles

- [Docs Vercel React](https://vercel.com/docs/frameworks/react)
- [Vercel Dashboard](https://vercel.com/dashboard)
- [GitHub Desktop](https://desktop.github.com/) (interface graphique Git)

## ✅ Checklist Final

- [ ] Code sur GitHub
- [ ] Vercel connecté au repo
- [ ] Env vars configurées
- [ ] Premier déploiement réussi
- [ ] App accessible au public
- [ ] Domaine personnalisé (optionnel)
- [ ] Équipe ARTCI peut accéder

---

**Besoin d'aide?** Consultez les logs Vercel ou contactez le support Vercel (live chat)

🎉 **Votre plateforme est maintenant EN LIGNE!**
