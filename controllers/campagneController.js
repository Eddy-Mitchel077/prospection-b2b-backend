const campagneService = require('../services/campagneService');

async function lancerCampagne(req, res) {
  try {
    const campagne = await campagneService.creerCampagne(req.body);
    res.status(201).json(campagne);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: error.message });
  }
}

async function getCampagnes(req, res) {
  try {
    const campagnes = await campagneService.getAllCampagnes();
    res.json(campagnes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: error.message });
  }
}

module.exports = { lancerCampagne, getCampagnes };