const pool = require('../config/pool');

async function getStatistiques() {
  const entreprises = await pool.query('SELECT COUNT(*) FROM entreprise');
  const prospects = await pool.query('SELECT COUNT(*) FROM prospect');
  const emailsEnvoyes = await pool.query(
    'SELECT COUNT(*) FROM prospect WHERE email_envoye = true'
  );
  const campagnes = await pool.query('SELECT COUNT(*) FROM campagne');

  const nbProspects = parseInt(prospects.rows[0].count, 10);
  const nbEmailsEnvoyes = parseInt(emailsEnvoyes.rows[0].count, 10);

  return {
    nb_entreprises: parseInt(entreprises.rows[0].count, 10),
    nb_prospects: nbProspects,
    nb_emails_envoyes: nbEmailsEnvoyes,
    nb_campagnes: parseInt(campagnes.rows[0].count, 10),
    taux_envoi:
      nbProspects > 0
        ? Math.round((nbEmailsEnvoyes / nbProspects) * 100)
        : 0,
  };
}

module.exports = { getStatistiques };