# 🚀 DÉPLOIEMENT VERCEL - COMMANDES ESSENTIELLES

## PRÉREQUIS
```powershell
# 1. Installer Git: https://git-scm.com/download/win
# 2. Vérifier installation:
git --version    # Doit afficher une version
node --version   # Doit afficher une version
npm --version    # Doit afficher une version
```

## ÉTAPE 1: TESTER LE BUILD LOCAL
```powershell
cd "c:\Users\Marc M'Bengue\Desktop\ARTCI\Gestion de mission\My_interface\mission-react-app"
npm run build

# ✅ Si réussi: un dossier "build/" est créé
# ❌ Si erreur: corrigez le code avant de continuer
```

## ÉTAPE 2: CONFIGURER GIT
```powershell
# Remplacez "Votre Nom" et votre email
git config --global user.name "Votre Nom"
git config --global user.email "votre.email@artci.ci"

# Vérifier
git config --global user.name
git config --global user.email
```

## ÉTAPE 3: INITIALISER REPOSITORY LOCAL
```powershell
# Dans le dossier du projet
git init
git add .
git commit -m "feat: ARTCI Mission Manager - Ready for production"
git branch -M main
```

## ÉTAPE 4: CRÉER REPOSITORY GITHUB
```
1. Allez sur https://github.com/new
2. Remplissez:
   - Repository name: mission-react-app
   - Visibility: Public
   - ❌ NE cochéz PAS "Initialize repository"
3. Cliquez "Create repository"
4. Copiez l'URL affichée
```

## ÉTAPE 5: POUSSER SUR GITHUB
```powershell
# Remplacez USERNAME par votre username GitHub
git remote add origin https://github.com/USERNAME/mission-react-app.git
git branch -M main
git push -u origin main

# Entrez vos credentials GitHub si demandé
```

## ÉTAPE 6: CRÉER COMPTE VERCEL
```
1. Allez sur https://vercel.com
2. Cliquez "Sign up"
3. Choisissez "Continue with GitHub"
4. Autorisez Vercel
5. Confirmez votre email
```

## ÉTAPE 7: DÉPLOYER SUR VERCEL
```
1. Sur Vercel: cliquez "Add New..." → "Project"
2. Sélectionnez "mission-react-app"
3. Avant de cliquer Deploy, allez à "Environment Variables"
```

## ÉTAPE 8: AJOUTER VARIABLES D'ENVIRONNEMENT
```
Dans Vercel, avant de Deploy, ajouter:

REACT_APP_ODOO_URL
👉 https://votre-odoo.com

REACT_APP_ODOO_DB
👉 artci_production

REACT_APP_ODOO_USERNAME
👉 api_user

REACT_APP_ODOO_PASSWORD
👉 votre_password_production

REACT_APP_API_TIMEOUT
👉 30000

REACT_APP_DEBUG
👉 false

⚠️ Cochez: ☑️ Production ☑️ Preview ☑️ Development
```

## ÉTAPE 9: DÉPLOYER
```
Cliquez "Deploy" et attendez 2-3 minutes
Vercel affichera: https://mission-react-app.vercel.app
```

## ÉTAPE 10: VÉRIFIER
```
1. Cliquez sur l'URL Vercel
2. L'app doit charger
3. Testez les fonctionnalités
4. Testez la connexion Odoo
```

---

## 🔄 POUR LES DÉPLOIEMENTS FUTURS (Automatique!)

```powershell
# Modifier du code
nano src/components/Dashboard.js

# Commiter
git add .
git commit -m "feat: amélioration"

# Pousser
git push origin main

# ✅ Vercel redéploie automatiquement! (2-3 min)
```

---

## 📊 URLs IMPORTANTES

| Description | URL |
|-------------|-----|
| Votre App | https://mission-react-app.vercel.app |
| Vercel Dashboard | https://vercel.com/dashboard |
| Votre GitHub | https://github.com/USERNAME/mission-react-app |
| Vercel Logs | Vercel Dashboard → Deployments → Logs |

---

## 🆘 TROUBLESHOOTING RAPIDE

### Build échoue?
```powershell
npm run build   # Tester localement
# Corriger les erreurs
git add . && git commit -m "fix" && git push
# Vercel redéploiera
```

### CORS error?
- Vérifiez `REACT_APP_ODOO_URL` en HTTPS
- Vérifiez que Odoo accepte la requête

### Variables non reconnues?
- Vercel → Settings → Environment Variables
- Vérifiez les noms et valeurs
- Redéployez manuellement

### Page blanche?
- F12 → Console pour voir les erreurs
- Vérifiez Vercel Logs
- Vérifiez que Odoo est accessible

---

## ✅ QUICK CHECKLIST

- [ ] Git installé
- [ ] Build local réussit
- [ ] Code sur GitHub
- [ ] Vercel connecté
- [ ] Env vars configurées
- [ ] Déploiement réussi
- [ ] App fonctionne
- [ ] Équipe peut accéder

**Quand tout est ✅, vous êtes en production! 🎉**

---

## 📚 DOCUMENTATION COMPLÈTE

- `DEPLOYMENT_VERCEL.md` - Guide détaillé complet
- `SETUP_VERCEL_STEP_BY_STEP.md` - Étapes détaillées
- `DEPLOYMENT_CHECKLIST.md` - Checklist complète

---

**Besoin d'aide?**
- Vercel Support: https://vercel.com/support
- GitHub Help: https://docs.github.com
- Consultez les docs ci-dessus
