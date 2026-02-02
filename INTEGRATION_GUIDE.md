# Guide d'Intégration React avec Odoo

## 🔗 Intégration Complète

Ce document explique comment l'application React communique avec le module Odoo `mission_planning`.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   React Application                          │
│  (Port 3000 - http://localhost:3000)                        │
├─────────────────────────────────────────────────────────────┤
│  Components │ Services │ Hooks │ Context                    │
├─────────────────────────────────────────────────────────────┤
│              odooService (JSON-RPC Client)                  │
├─────────────────────────────────────────────────────────────┤
│                    HTTP/HTTPS Requests                       │
├─────────────────────────────────────────────────────────────┤
│           Odoo JSON-RPC API (Port 8069)                     │
│  (http://localhost:8069/jsonrpc)                           │
├─────────────────────────────────────────────────────────────┤
│         mission.planning Module (Python/PostgreSQL)         │
└─────────────────────────────────────────────────────────────┘
```

## Communication Odoo

### 1. Authentification

```javascript
// Dans AuthContext.js
const result = await odooService.authenticate('admin', 'password');
```

Le service envoie une requête JSON-RPC à :
```
POST http://localhost:8069/jsonrpc
{
  "jsonrpc": "2.0",
  "method": "call",
  "params": {
    "service": "common",
    "method": "authenticate",
    "args": ["artci_db", "admin", "password", {}]
  },
  "id": 1
}
```

**Réponse attendue :**
```json
{
  "jsonrpc": "2.0",
  "result": 2,
  "id": 1
}
```

### 2. Récupération des missions

```javascript
const missions = await odooService.getMissions();
```

Envoie une requête :
```
POST http://localhost:8069/jsonrpc
{
  "jsonrpc": "2.0",
  "method": "call",
  "params": {
    "service": "object",
    "method": "execute_kw",
    "args": [
      "artci_db",
      2,
      "password",
      "mission.planning",
      "search_read",
      [[]],
      {
        "fields": ["id", "name", "state", "date_start", ...],
        "limit": 100,
        "offset": 0
      }
    ]
  },
  "id": 1
}
```

### 3. Création d'une mission

```javascript
const id = await odooService.createMission({
  name: 'Nouvelle Mission',
  date_start: '2024-12-10 08:00:00',
  date_end: '2024-12-15 17:00:00',
  employee_id: 1,
  department_id: 2,
  type_mission: 'audit',
  priority: '2',
  transport_mode: 'voiture',
  destination: 'Abidjan',
  description: 'Description de la mission'
});
```

Envoie une requête :
```
POST http://localhost:8069/jsonrpc
{
  "jsonrpc": "2.0",
  "method": "call",
  "params": {
    "service": "object",
    "method": "execute_kw",
    "args": [
      "artci_db",
      2,
      "password",
      "mission.planning",
      "create",
      [{...missionData}]
    ]
  },
  "id": 1
}
```

## Modèles de données

### Mission (mission.planning)

```python
{
  'id': 1,
  'name': 'Audit Qualité',
  'state': 'in_progress',  # draft, waiting_validation, validated, in_progress, done, cancelled
  'date_start': '2024-12-01 08:00:00',
  'date_end': '2024-12-15 17:00:00',
  'duration': 14.0,  # jours
  'company_id': [1, 'ARTCI'],
  'department_id': [1, 'Direction Générale'],
  'employee_id': [1, 'Jean Kouassi'],
  'other_employees_ids': [[2, 'Marie Diallo'], [3, 'Kofi Mensah']],
  'type_mission': 'audit',
  'priority': '2',  # 0=Basse, 1=Normale, 2=Haute, 3=Très haute
  'transport_mode': 'voiture',
  'destination': 'Abidjan, Plateau',
  'success_rate': 75,
  'description': 'Description...',
}
```

### Employé (hr.employee)

```python
{
  'id': 1,
  'name': 'Jean Kouassi',
  'job_title': 'Chef de Projet',
  'department_id': [1, 'Direction Générale'],
  'user_id': [2, 'jkouassi'],
}
```

### Département (hr.department)

```python
{
  'id': 1,
  'name': 'Direction Générale',
  'manager_id': [1, 'Jean Kouassi'],
  'company_id': [1, 'ARTCI'],
}
```

## Tests de connexion

### Test basique

```bash
# Testez la connexion Odoo
curl -X POST http://localhost:8069/jsonrpc \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "method": "call",
    "params": {
      "service": "common",
      "method": "version",
      "args": []
    },
    "id": 1
  }'
```

**Réponse attendue :**
```json
{
  "jsonrpc": "2.0",
  "result": {
    "server_version": "17.0.1.0.0",
    "server_version_info": [17, 0, 1, 0, 0],
    ...
  },
  "id": 1
}
```

### Test d'authentification

```bash
curl -X POST http://localhost:8069/jsonrpc \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "method": "call",
    "params": {
      "service": "common",
      "method": "authenticate",
      "args": ["artci_db", "admin", "admin", {}]
    },
    "id": 1
  }'
```

## Gestion des erreurs

### Erreur d'authentification

```json
{
  "jsonrpc": "2.0",
  "error": {
    "code": 200,
    "message": "Odoo Server Error",
    "data": {
      "type": "except_orm",
      "arguments": ["AccessError", "Invalid credentials"],
      "debug": "..."
    }
  },
  "id": 1
}
```

**Solution :** Vérifiez username/password dans .env.local

### Erreur de base de données

```json
{
  "error": {
    "message": "Database not found"
  }
}
```

**Solution :** Vérifiez le nom de la base dans REACT_APP_ODOO_DB

### Erreur CORS

```
Access to XMLHttpRequest at 'http://localhost:8069/jsonrpc'
from origin 'http://localhost:3000' has been blocked by CORS policy
```

**Solution 1 :** Configurer CORS dans Odoo (`web.base.url`)

**Solution 2 :** Utiliser un proxy de développement (déjà configuré dans `package.json`)

## Variables d'environnement

Fichier `.env.local` :

```env
# Odoo Configuration
REACT_APP_ODOO_URL=http://localhost:8069
REACT_APP_ODOO_DB=artci_db
REACT_APP_ODOO_USERNAME=admin
REACT_APP_ODOO_PASSWORD=admin

# API Configuration
REACT_APP_API_TIMEOUT=30000

# Feature Flags
REACT_APP_DEBUG=true
REACT_APP_ENABLE_ANALYTICS=false
```

## Workflow d'une mission

```
┌──────────────────────────────────────────────────────────────┐
│ État: DRAFT (Brouillon)                                      │
│ - Édition complète de la mission                             │
│ - Pas encore en workflow                                     │
└──────────┬───────────────────────────────────────────────────┘
           │ Action: Confirmer (action_confirm)
           ▼
┌──────────────────────────────────────────────────────────────┐
│ État: WAITING_VALIDATION (En attente de validation)          │
│ - La mission attend l'approbation du responsable             │
│ - Édition limitée                                            │
└──────────┬───────────────────────────────────────────────────┘
           │ Action: Valider (action_validate)
           ▼
┌──────────────────────────────────────────────────────────────┐
│ État: VALIDATED (Validée)                                    │
│ - Mission approuvée                                          │
│ - Prête à démarrer                                           │
└──────────┬───────────────────────────────────────────────────┘
           │ Action: Démarrer (action_start)
           ▼
┌──────────────────────────────────────────────────────────────┐
│ État: IN_PROGRESS (En cours)                                 │
│ - Mission en exécution                                       │
│ - Suivi de la progression                                    │
└──────────┬───────────────────────────────────────────────────┘
           │ Action: Terminer (action_done)
           ▼
┌──────────────────────────────────────────────────────────────┐
│ État: DONE (Terminée)                                        │
│ - Mission complétée                                          │
│ - Génération du rapport final                                │
└──────────────────────────────────────────────────────────────┘

À tout moment: Action: Annuler (action_cancel)
└─────────────────────────────────────────────┬────────────────┘
                                              ▼
                    ┌───────────────────────────────────────────┐
                    │ État: CANCELLED (Annulée)                  │
                    │ - Mission annulée                          │
                    └───────────────────────────────────────────┘
```

## Permissions Odoo

Les utilisateurs doivent avoir les droits suivants :

```xml
<!-- Dans mission_security.xml -->
<record id="group_mission_user" model="res.groups">
    <field name="name">Mission User</field>
    <field name="comment">Basic access to missions</field>
</record>

<record id="group_mission_manager" model="res.groups">
    <field name="name">Mission Manager</field>
    <field name="comment">Full access to missions</field>
</record>
```

## Débogage

### Activer les logs

Dans `odooService.js`, les logs sont actifs par défaut :

```javascript
console.log(`Erreur JSON-RPC (${method}):`, error);
```

### Console du navigateur

Ouvrez la console (F12) et recherchez les logs :

```javascript
// Dans React DevTools
localStorage.setItem('debug', 'odoo-service:*');
```

### Vérifier les requêtes réseau

1. Ouvrez DevTools (F12)
2. Allez à l'onglet **Network**
3. Cherchez les requêtes vers `http://localhost:8069/jsonrpc`
4. Vérifiez la réponse et les données

## Performance

### Optimisations intégrées

- ✅ Lazy loading des missions
- ✅ Cache local (localStorage)
- ✅ Pagination (limit/offset)
- ✅ Requêtes filtrées
- ✅ Memoization des composants

### Bonnes pratiques

```javascript
// ✅ BON - Filtrer côté Odoo
const missions = await odooService.getMissions([
  ['state', '=', 'in_progress'],
  ['employee_id.id', '=', userId]
]);

// ❌ MAUVAIS - Filtrer côté JavaScript
const missions = await odooService.getMissions();
const filtered = missions.filter(m => m.state === 'in_progress');
```

## Sécurité

### Bonnes pratiques

1. **Ne pas hardcoder les credentials**
   - Utiliser `.env.local` (non versionné)
   - Utiliser des variables d'environnement en production

2. **HTTPS obligatoire en production**
   - `REACT_APP_ODOO_URL=https://...`

3. **Tokens et sessions**
   - Odoo gère automatiquement les sessions
   - Les tokens sont valides 24h par défaut

4. **CORS**
   - Configurer correctement en production
   - Utiliser des domaines spécifiques

## Support et Documentation

- [Odoo JSON-RPC API](https://www.odoo.com/documentation/17.0/developer/reference/external_api.html)
- [Odoo Fields Documentation](https://www.odoo.com/documentation/17.0/developer/reference/fields.html)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)

---

**Questions ou problèmes ?** Consultez les logs ou contactez l'équipe support.
