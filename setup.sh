#!/bin/bash
# Configuration initiale du projet

echo "🔧 Configuration initiale du projet ARTCI Mission Manager"
echo ""

# Créer les dossiers s'ils n'existent pas
mkdir -p src/components
mkdir -p src/services
mkdir -p src/hooks
mkdir -p src/context
mkdir -p src/pages
mkdir -p src/utils
mkdir -p src/styles
mkdir -p public

# Copier les fichiers de configuration s'ils n'existent pas
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✅ Fichier .env créé"
fi

if [ ! -f ".env.local" ]; then
    echo "⚠️  Veuillez créer/modifier .env.local avec vos paramètres Odoo"
fi

echo ""
echo "✅ Configuration complétée !"
echo ""
echo "📖 Prochaines étapes :"
echo "1. Modifiez .env.local avec vos paramètres Odoo"
echo "2. Lancez 'npm install'"
echo "3. Lancez 'npm start'"
