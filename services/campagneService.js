const pool = require('../config/pool');
const axios = require('axios');

async function creerCampagne(criteres) {
  const nomCampagne =
    criteres.nom_campagne ||
    `Campagne ${criteres.secteur} - ${criteres.ville}`;

  const result = await pool.query(
    `INSERT INTO campagne
      (nom_campagne, secteur, pays, ville, nombre_employes_min, chiffre_affaires_min, score_min, roles_cibles, id_offre)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING *`,
    [
      nomCampagne,
      criteres.secteur,
      criteres.pays,
      criteres.ville,
      criteres.nombre_employes_min,
      criteres.chiffre_affaires_min,
      criteres.score_min,
      JSON.stringify(criteres.roles_cibles || []),
      criteres.id_offre || null,
    ]
  );
  const campagne = result.rows[0];

  // Déclenche le workflow n8n
  await axios.post(process.env.N8N_WEBHOOK_URL, criteres);

  return campagne;
}

async function getAllCampagnes() {
  const result = await pool.query(
    'SELECT * FROM campagne ORDER BY id_campagne DESC'
  );
  return result.rows;
}

module.exports = { creerCampagne, getAllCampagnes };