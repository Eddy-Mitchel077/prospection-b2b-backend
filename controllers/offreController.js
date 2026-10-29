const offreService = require('../services/offreService');

async function getOffres(req, res) {
  try {
    const offres = await offreService.getAllOffres();
    res.json(offres);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: error.message });
  }
}

async function creerOffre(req, res) {
  try {
    const offre = await offreService.creerOffre(req.body);
    res.status(201).json(offre);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: error.message });
  }
}

module.exports = { getOffres, creerOffre };