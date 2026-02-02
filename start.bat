@echo off
REM Script de démarrage du projet React pour Windows

echo.
echo 🚀 Démarrage de ARTCI Mission Manager...
echo.

REM Vérifier Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js n'est pas installé. Veuillez installer Node.js 14.0 ou supérieur.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js trouvé: %NODE_VERSION%

REM Vérifier npm
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ npm n'est pas installé.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✅ npm trouvé: %NPM_VERSION%
echo.

REM Installer les dépendances si node_modules n'existe pas
if not exist "node_modules" (
    echo 📦 Installation des dépendances...
    call npm install
    echo.
)

REM Vérifier le fichier .env.local
if not exist ".env.local" (
    echo ⚠️  Fichier .env.local non trouvé. Création du fichier par défaut...
    (
        echo REACT_APP_ODOO_URL=http://localhost:8069
        echo REACT_APP_ODOO_DB=artci_db
        echo REACT_APP_ODOO_USERNAME=admin
        echo REACT_APP_ODOO_PASSWORD=admin
        echo REACT_APP_API_TIMEOUT=30000
    ) > .env.local
    echo ✅ Fichier .env.local créé. Veuillez le configurer correctement.
    echo.
)

echo 🎯 Démarrage du serveur de développement...
call npm start
pause
