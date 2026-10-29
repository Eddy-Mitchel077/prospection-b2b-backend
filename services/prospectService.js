const pool = require('../config/pool');

async function getAllProspects(emailEnvoye) {
  let query = `
    SELECT p.*, e.nom AS nom_entreprise
    FROM prospect p
    LEFT JOIN entreprise e ON p.id_entrepris = e.id_entrepris
  `;
  const params = [];

  if (emailEnvoye !== undefined) {
    query += ` WHERE p.email_envoye = $1`;
    params.push(emailEnvoye === 'true');
  }

  query += ` ORDER BY p.id_prospect DESC`;

  const result = await pool.query(query, params);
  return result.rows;
}

async function marquerCommeRepondu(idProspect) {
  const result = await pool.query(
    `UPDATE prospect
     SET relance_envoyee = true, statut = 'interesse'
     WHERE id_prospect = $1
     RETURNING *`,
    [idProspect]
  );
  return result.rows[0];
}

module.exports = { getAllProspects, marquerCommeRepondu };