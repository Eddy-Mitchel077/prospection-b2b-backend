const entrepriseService = require('../services/entrepriseService');

async function getEntreprises(req, res) {
  try {
    const entreprises = await entrepriseService.getAllEntreprises();
    res.json(entreprises);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: error.message });
  }
}

module.exports = { getEntreprises };