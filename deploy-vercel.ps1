# Script de Déploiement Vercel pour ARTCI Mission Manager
# Exécutez ce script dans PowerShell après avoir installé Git

param(
    [string]$GitHubUsername,
    [string]$GitEmail,
    [string]$GitName = "ARTCI Deployer"
)

$ErrorActionPreference = "Stop"

# Couleurs pour l'affichage
function Write-Success {
    Write-Host "✅ $($args -join ' ')" -ForegroundColor Green
}

function Write-Error-Custom {
    Write-Host "❌ $($args -join ' ')" -ForegroundColor Red
}

function Write-Info {
    Write-Host "ℹ️  $($args -join ' ')" -ForegroundColor Blue
}

function Write-Warning-Custom {
    Write-Host "⚠️  $($args -join ' ')" -ForegroundColor Yellow
}

# Vérifications préalables
Write-Info "=== VÉRIFICATION DES PRÉREQUIS ==="

# Vérifier Git
try {
    $gitVersion = git --version
    Write-Success "Git trouvé: $gitVersion"
} catch {
    Write-Error-Custom "Git n'est pas installé!"
    Write-Info "Téléchargez Git: https://git-scm.com/download/win"
    exit 1
}

# Vérifier Node.js
try {
    $nodeVersion = node --version
    Write-Success "Node.js trouvé: $nodeVersion"
} catch {
    Write-Error-Custom "Node.js n'est pas installé!"
    Write-Info "Téléchargez Node.js: https://nodejs.org"
    exit 1
}

# Vérifier npm
try {
    $npmVersion = npm --version
    Write-Success "npm trouvé: $npmVersion"
} catch {
    Write-Error-Custom "npm n'est pas installé!"
    exit 1
}

# Demander les infos si non fournies
if (-not $GitHubUsername) {
    $GitHubUsername = Read-Host "Entrez votre username GitHub"
}

if (-not $GitEmail) {
    $GitEmail = Read-Host "Entrez votre email GitHub"
}

Write-Info "Nom: $GitName"
Write-Info "Email: $GitEmail"
Write-Info "Username GitHub: $GitHubUsername"

# Aller au dossier du projet
$projectPath = "c:\Users\Marc M'Bengue\Desktop\ARTCI\Gestion de mission\My_interface\mission-react-app"
Set-Location $projectPath
Write-Info "Dossier du projet: $projectPath"

# ÉTAPE 1: Build
Write-Info "=== ÉTAPE 1: CRÉATION DU BUILD ==="
Write-Info "Création du build de production..."

try {
    npm run build
    Write-Success "Build créé avec succès!"
} catch {
    Write-Error-Custom "Erreur lors de la création du build"
    exit 1
}

# ÉTAPE 2: Git Config
Write-Info "=== ÉTAPE 2: CONFIGURATION GIT ==="

git config --global user.name $GitName
git config --global user.email $GitEmail
Write-Success "Configuration Git: $GitName <$GitEmail>"

# ÉTAPE 3: Git Init
Write-Info "=== ÉTAPE 3: INITIALISATION REPOSITORY ==="

if (-not (Test-Path ".git")) {
    git init
    Write-Success "Repository Git initialisé"
} else {
    Write-Success "Repository Git déjà existant"
}

# ÉTAPE 4: Git Add & Commit
Write-Info "=== ÉTAPE 4: AJOUT ET COMMIT ==="

$status = git status --short
if ($status) {
    git add .
    git commit -m "feat: ARTCI Mission Manager - Ready for production" -q
    Write-Success "Fichiers ajoutés et commités"
} else {
    Write-Success "Pas de changements à commiter"
}

# ÉTAPE 5: Branch
Write-Info "=== ÉTAPE 5: CONFIGURATION DE LA BRANCHE ==="

$currentBranch = git rev-parse --abbrev-ref HEAD
if ($currentBranch -eq "master") {
    git branch -M main
    Write-Success "Branche renommée en 'main'"
} else {
    Write-Success "Branche principal: $currentBranch"
}

# ÉTAPE 6: Remote GitHub
Write-Info "=== ÉTAPE 6: CONFIGURATION DU REMOTE GITHUB ==="

$repoUrl = "https://github.com/$GitHubUsername/mission-react-app.git"

$hasRemote = git remote get-url origin 2>$null
if ($hasRemote) {
    Write-Warning-Custom "Remote origin déjà configuré"
    git remote set-url origin $repoUrl
    Write-Info "Remote URL mise à jour: $repoUrl"
} else {
    git remote add origin $repoUrl
    Write-Success "Remote GitHub configuré: $repoUrl"
}

# ÉTAPE 7: Push GitHub
Write-Info "=== ÉTAPE 7: PUSH SUR GITHUB ==="

Write-Warning-Custom "Vérifiez que votre repository GitHub existe!"
Write-Info "1. Allez sur https://github.com/new"
Write-Info "2. Créez 'mission-react-app' (Public)"
Write-Info "3. NE cochéz PAS 'Initialize repository'"
Write-Info "4. Appuyez sur une touche pour continuer..."
Read-Host

try {
    git push -u origin main
    Write-Success "Code poussé sur GitHub avec succès!"
} catch {
    Write-Error-Custom "Erreur lors du push"
    Write-Info "Vérifiez que le repo GitHub existe et que vous êtes authentifié"
    exit 1
}

# ÉTAPE 8: Instructions Vercel
Write-Info "=== ÉTAPE 8: DÉPLOIEMENT SUR VERCEL ==="

Write-Success "Votre code est maintenant sur GitHub!"
Write-Info ""
Write-Info "Prochaines étapes pour Vercel:"
Write-Info "1. Allez sur https://vercel.com"
Write-Info "2. Cliquez 'Sign up' → 'Continue with GitHub'"
Write-Info "3. Autorisez Vercel"
Write-Info "4. Cliquez 'Add New Project'"
Write-Info "5. Sélectionnez 'mission-react-app'"
Write-Info "6. AVANT de Deploy, ajoutez les Environment Variables:"
Write-Info ""
Write-Info "   REACT_APP_ODOO_URL = https://votre-odoo.com"
Write-Info "   REACT_APP_ODOO_DB = artci_production"
Write-Info "   REACT_APP_ODOO_USERNAME = api_user"
Write-Info "   REACT_APP_ODOO_PASSWORD = votre_password"
Write-Info "   REACT_APP_API_TIMEOUT = 30000"
Write-Info ""
Write-Info "7. Cliquez 'Deploy'"
Write-Info ""

Write-Success "=== SCRIPT TERMINÉ ==="
Write-Success "Votre app sera disponible à: https://mission-react-app.vercel.app"

Write-Info ""
Write-Info "Liens utiles:"
Write-Info "  GitHub: https://github.com/$GitHubUsername/mission-react-app"
Write-Info "  Vercel: https://vercel.com/dashboard"
Write-Info "  Documentation: DEPLOYMENT_VERCEL.md"

Read-Host "Appuyez sur une touche pour fermer..."
