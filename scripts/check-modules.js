/**
 * Script de vérification des modules Odoo
 * Vérifie quels modules sont installés et disponibles
 */

const axios = require('axios');

const ODOO_URL = process.env.REACT_APP_ODOO_URL || 'http://localhost:8069';
const ODOO_DB = process.env.REACT_APP_ODOO_DB || 'artci_db';
const ODOO_USERNAME = process.env.REACT_APP_ODOO_USERNAME || 'admin';
const ODOO_PASSWORD = process.env.REACT_APP_ODOO_PASSWORD || 'admin';

const REQUIRED_MODULES = [
  'mission_planning',
  'hr_holiday_artci',
  'hr_training',
  'hr_appraisal',
  'calendar'
];

async function jsonrpc(url, method, params) {
  const response = await axios.post(url, {
    jsonrpc: '2.0',
    method: method,
    params: params,
    id: Math.floor(Math.random() * 1000000)
  }, {
    headers: {
      'Content-Type': 'application/json'
    }
  });
  
  if (response.data.error) {
    throw new Error(response.data.error.data.message);
  }
  
  return response.data.result;
}

async function authenticate() {
  try {
    const uid = await jsonrpc(`${ODOO_URL}/jsonrpc`, 'call', {
      service: 'common',
      method: 'authenticate',
      args: [ODOO_DB, ODOO_USERNAME, ODOO_PASSWORD, {}]
    });
    return uid;
  } catch (error) {
    console.error('❌ Erreur d\'authentification:', error.message);
    return null;
  }
}

async function checkModule(uid, moduleName) {
  try {
    const modules = await jsonrpc(`${ODOO_URL}/jsonrpc`, 'call', {
      service: 'object',
      method: 'execute_kw',
      args: [
        ODOO_DB,
        uid,
        ODOO_PASSWORD,
        'ir.module.module',
        'search_read',
        [[['name', '=', moduleName]]],
        { fields: ['name', 'state', 'summary'] }
      ]
    });

    return modules.length > 0 ? modules[0] : null;
  } catch (error) {
    console.error(`❌ Erreur vérification ${moduleName}:`, error.message);
    return null;
  }
}

async function checkModels(uid) {
  const models = [
    'mission.planning',
    'hr.leave',
    'hr.training',
    'hr.appraisal',
    'calendar.event'
  ];

  console.log('\n📋 Vérification des modèles disponibles:\n');

  for (const model of models) {
    try {
      const result = await jsonrpc(`${ODOO_URL}/jsonrpc`, 'call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          ODOO_DB,
          uid,
          ODOO_PASSWORD,
          model,
          'search_read',
          [[]],
          { fields: ['id'], limit: 1 }
        ]
      });
      console.log(`  ✅ ${model} - Disponible`);
    } catch (error) {
      console.log(`  ❌ ${model} - Indisponible (${error.message})`);
    }
  }
}

async function getStats(uid) {
  console.log('\n📊 Statistiques:\n');

  const queries = [
    { model: 'mission.planning', name: 'Missions' },
    { model: 'hr.leave', name: 'Congés' },
    { model: 'hr.training', name: 'Formations' },
    { model: 'hr.appraisal', name: 'Évaluations' },
    { model: 'calendar.event', name: 'Réunions' }
  ];

  for (const query of queries) {
    try {
      const count = await jsonrpc(`${ODOO_URL}/jsonrpc`, 'call', {
        service: 'object',
        method: 'execute_kw',
        args: [
          ODOO_DB,
          uid,
          ODOO_PASSWORD,
          query.model,
          'search_count',
          [[]]
        ]
      });
      console.log(`  ${query.name}: ${count} enregistrements`);
    } catch (error) {
      console.log(`  ${query.name}: ❌ Modèle non disponible`);
    }
  }
}

async function main() {
  console.log('🔍 Vérification des modules Odoo ARTCI\n');
  console.log(`📡 Connexion à: ${ODOO_URL}`);
  console.log(`🗄️  Base de données: ${ODOO_DB}`);
  console.log(`👤 Utilisateur: ${ODOO_USERNAME}\n`);

  // Authentification
  console.log('🔐 Authentification...');
  const uid = await authenticate();
  
  if (!uid) {
    console.log('\n❌ Impossible de se connecter à Odoo');
    console.log('Vérifiez que:');
    console.log('  1. Odoo est démarré (docker ps)');
    console.log('  2. Les identifiants dans .env.local sont corrects');
    console.log('  3. L\'URL est accessible');
    process.exit(1);
  }

  console.log(`✅ Connecté avec UID: ${uid}\n`);

  // Vérification des modules
  console.log('📦 Modules Odoo:\n');
  
  for (const moduleName of REQUIRED_MODULES) {
    const module = await checkModule(uid, moduleName);
    
    if (module) {
      const stateEmoji = module.state === 'installed' ? '✅' : '⚠️';
      const stateText = module.state === 'installed' ? 'Installé' : module.state;
      console.log(`  ${stateEmoji} ${moduleName} - ${stateText}`);
      if (module.summary) {
        console.log(`     ${module.summary}`);
      }
    } else {
      console.log(`  ❌ ${moduleName} - Non trouvé`);
    }
  }

  // Vérification des modèles
  await checkModels(uid);

  // Statistiques
  await getStats(uid);

  console.log('\n✅ Vérification terminée\n');
}

// Exécution
main().catch(error => {
  console.error('\n❌ Erreur:', error.message);
  process.exit(1);
});
