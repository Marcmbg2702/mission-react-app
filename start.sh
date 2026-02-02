#!/bin/bash
# Script de démarrage du projet React

echo "🚀 Démarrage de ARTCI Mission Manager..."
echo ""

# Vérifier Node.js
if ! command -v node &> /dev/null
then
    echo "❌ Node.js n'est pas installé. Veuillez installer Node.js 14.0 ou supérieur."
    exit 1
fi

echo "✅ Node.js trouvé: $(node --version)"

# Vérifier npm
if ! command -v npm &> /dev/null
then
    echo "❌ npm n'est pas installé."
    exit 1
fi

echo "✅ npm trouvé: $(npm --version)"
echo ""

# Installer les dépendances si node_modules n'existe pas
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm install
    echo ""
fi

# Vérifier le fichier .env.local
if [ ! -f ".env.local" ]; then
    echo "⚠️  Fichier .env.local non trouvé. Création du fichier par défaut..."
    cat > .env.local << EOF
REACT_APP_ODOO_URL=http://localhost:8069
REACT_APP_ODOO_DB=artci_db
REACT_APP_ODOO_USERNAME=admin
REACT_APP_ODOO_PASSWORD=admin
REACT_APP_API_TIMEOUT=30000
EOF
    echo "✅ Fichier .env.local créé. Veuillez le configurer correctement."
    echo ""
fi

echo "🎯 Démarrage du serveur de développement..."
npm start
