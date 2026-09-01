const prospectService = require('../services/prospectService');

async function getProspects(req, res) {
  try {
    const prospects = await prospectService.getAllProspects();
    res.json(prospects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: error.message });
  }
}

module.exports = { getProspects };