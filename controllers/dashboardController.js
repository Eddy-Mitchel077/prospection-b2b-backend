const dashboardService = require('../services/dashboardService');

async function getDashboard(req, res) {
  try {
    const stats = await dashboardService.getStatistiques();
    res.json(stats);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: error.message });
  }
}

module.exports = { getDashboard };