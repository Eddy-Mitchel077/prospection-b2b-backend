const pool = require('../config/pool');

async function getAllEntreprises() {
  const result = await pool.query(
    'SELECT * FROM entreprise ORDER BY id_entrepris DESC'
  );
  return result.rows;
}

module.exports = { getAllEntreprises };