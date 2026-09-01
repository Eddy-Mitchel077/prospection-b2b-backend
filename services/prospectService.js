const pool = require('../config/pool');

async function getAllProspects() {
  const result = await pool.query(
    'SELECT * FROM prospect ORDER BY id_prospect DESC'
  );
  return result.rows;
}

module.exports = { getAllProspects };