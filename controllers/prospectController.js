const prospectService = require('../services/prospectService');

async function getProspects(req, res) {
  try {
    const prospects = await prospectService.getAllProspects(req.query.email_envoye);
    res.json(prospects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: error.message });
  }
}

async function marquerRepondu(req, res) {
  try {
    const prospect = await prospectService.marquerCommeRepondu(req.params.id);
    if (!prospect) {
      return res.status(404).json({ status: 'error', message: 'Prospect introuvable.' });
    }
    res.json(prospect);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: error.message });
  }
}

module.exports = { getProspects, marquerRepondu };