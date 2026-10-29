const pool = require('../config/pool');

async function getAllOffres() {
  const result = await pool.query(
    'SELECT * FROM offre ORDER BY id_offre DESC'
  );
  return result.rows;
}

async function creerOffre({ nom, description }) {
  const result = await pool.query(
    'INSERT INTO offre (nom, description) VALUES ($1, $2) RETURNING *',
    [nom, description]
  );
  return result.rows[0];
}

module.exports = { getAllOffres, creerOffre };