# Backend — Plateforme de prospection B2B

Backend Node.js/Express du projet de mémoire de Master 2 (IA — Gouvernance et Ingénierie des Données), pour une plateforme intelligente de prospection B2B automatisée.

## Architecture

Frontend React → Backend API REST → Base de données PostgreSQL (CRM)
Le backend déclenche le workflow n8n, qui orchestre ensuite le scraping, la qualification IA, le scoring et l'envoi des messages de prospection. n8n écrit directement les résultats dans PostgreSQL.

## Installation

1. `npm install`
2. Copier `.env.example` en `.env` et renseigner les valeurs (connexion PostgreSQL, URL du webhook n8n)
3. `npm run dev`

## Routes disponibles
Méthode	Route	Description
GET	/health	Vérifie la connexion à la base de données
GET	/entreprises	Liste des entreprises enregistrées
GET	/prospects	Liste des prospects enregistrés, avec le nom de l’entreprise et le statut dans le pipeline
PATCH	/prospects/:id/repondu	Marque un prospect comme ayant répondu : la relance est désactivée et le statut passe à « intéressé »
POST	/campagnes	Crée une campagne et déclenche le workflow n8n
GET	/campagnes	Historique des campagnes
GET	/offres	Liste des offres commerciales
POST	/offres	Crée une offre commerciale
GET	/dashboard	Statistiques agrégées (entreprises, prospects, emails envoyés, campagnes, taux d’envoi)
## Structure du projet

- `server.js` — point d'entrée de l'application
- `config/pool.js` — connexion PostgreSQL
- `routes/` — entrepriseRoutes.js, prospectRoutes.js, campagneRoutes.js, dashboardRoutes.js
- `controllers/` — logique de traitement des requêtes pour chaque ressource
- `services/` — accès à la base de données et appel au webhook n8n
- `middlewares/` — validateCampagne.js (validation Joi), gestion d'erreurs centralisée

## Tests

`npm test` lance les tests Jest et Supertest (deux scénarios fonctionnels :
GET /dashboard et POST /campagnes).

`npm test -- --coverage` affiche la couverture de code (55,75 % des instructions
lors de la dernière mesure).
