#!/bin/bash
# Checklist de déploiement - ARTCI Mission Manager
# Vérifiez chaque étape avant de déployer

## 🎯 PRÉ-DÉPLOIEMENT (Local)

# [ ] Code testé localement
npm run build
npm start

# [ ] Pas d'erreurs dans la console
# [ ] App fonctionne correctement
# [ ] Connexion Odoo fonctionne

# [ ] .env.local existe et est complet
cat .env.local

# [ ] .gitignore inclut .env.local
grep ".env.local" .gitignore

# [ ] Pas de credentials en dur dans le code
grep -r "password.*=" src/ --include="*.js" | grep -v ".env"
grep -r "api_key" src/ --include="*.js" | grep -v ".env"

# [ ] Dépendances à jour
npm audit
npm outdated

# [ ] Build production réussit
npm run build
ls -la build/

---

## 🔐 SÉCURITÉ

# [ ] Pas de fichiers sensibles dans Git
git status

# [ ] .gitignore correctement configuré
cat .gitignore | grep -E "env|credentials|secrets|key"

# [ ] Variables d'env utilisées (pas hardcoded)
grep "process.env.REACT_APP" src/services/odooService.js

# [ ] HTTPS activé en production
grep "https://" DEPLOYMENT_VERCEL.md

---

## 📦 GIT & GITHUB

# [ ] Repo GitHub créé (public)
# https://github.com/USERNAME/mission-react-app

# [ ] Code commité
git log --oneline | head -5

# [ ] Code poussé sur GitHub
git remote -v

# [ ] Branch principal est 'main'
git branch

---

## 🚀 VERCEL

# [ ] Compte Vercel créé
# https://vercel.com/dashboard

# [ ] Projet importé depuis GitHub
# Vercel dashboard → Projects

# [ ] Variables d'env configurées:
# - REACT_APP_ODOO_URL (HTTPS)
# - REACT_APP_ODOO_DB
# - REACT_APP_ODOO_USERNAME
# - REACT_APP_ODOO_PASSWORD
# - REACT_APP_API_TIMEOUT

# [ ] Déploiement réussi (statut vert)
# https://vercel.com/dashboard/project_name

# [ ] App accessible au public
# https://mission-react-app.vercel.app

---

## ✅ POST-DÉPLOIEMENT

# [ ] App charge sans erreurs
# Ouvrez: https://mission-react-app.vercel.app

# [ ] Console navigateur sans erreurs (F12)
# Vérifiez que pas d'erreurs rouges

# [ ] Connexion Odoo fonctionne
# Testez login avec credentials

# [ ] Fonctionnalités principales testées
# - [ ] Voir missions
# - [ ] Créer mission
# - [ ] Voir notifications
# - [ ] Dashboard charge

# [ ] Performance acceptable
# Google PageSpeed: https://pagespeed.web.dev

# [ ] HTTPS valide
# SSLLabs: https://www.ssllabs.com/ssltest/

# [ ] DNS résolvé (si domaine personnalisé)
nslookup mission.artci.ci

---

## 📊 MONITORING

# [ ] Logs Vercel vérifiés
# Vercel → project → Deployments → Logs

# [ ] Erreurs de build résolues
# En cas d'erreur, vérifiez:
npm run build

# [ ] Erreurs runtime résolues
# F12 → Console pour voir les erreurs

# [ ] Performance monitoriée
# Vercel Analytics → Dashboard

---

## 🔄 CI/CD & DÉPLOIEMENTS FUTURS

# [ ] Auto-déploiement configuré
# Chaque push → nouveau déploiement

# [ ] Test local avant push
npm run build

# [ ] Commit message clair
git commit -m "feat: description courte"

# [ ] Push sur main
git push origin main

# [ ] Vérifier Vercel redéploie
# Vercel dashboard → Deployments

---

## 📱 PARTAGE AVEC L'ÉQUIPE

# [ ] URL partagée avec ARTCI
# https://mission-react-app.vercel.app

# [ ] Instructions d'accès fournies
# Voir: DEPLOYMENT_VERCEL.md

# [ ] Credentials API fournies
# Authentification Odoo ok

# [ ] Support setup
# Lien vers docs inclus

---

## 🎉 FINAL CHECKLIST

# [ ] Code en production ✅
# [ ] Utilisateurs peuvent accéder ✅
# [ ] Performances acceptables ✅
# [ ] Sécurité vérifiée ✅
# [ ] Monitoring en place ✅
# [ ] Documentation complète ✅

**Plateforme ARTCI Mission Manager déployée avec succès! 🚀**

---

## 📞 SUPPORT

Si problème:
1. Vérifiez les logs Vercel
2. Consultez DEPLOYMENT_VERCEL.md
3. Testez npm run build localement
4. Vérifiez les variables d'env
5. Contactez support Vercel: https://vercel.com/support
