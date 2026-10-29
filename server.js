require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./config/pool');
const PORT = process.env.PORT || 3000;
const app = express();
app.use(cors());
app.use(express.json());
const entrepriseRoutes = require('./routes/entrepriseRoutes');
const prospectRoutes = require('./routes/prospectRoutes');
const campagneRoutes = require('./routes/campagneRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const offreRoutes = require('./routes/offreRoutes');

// Route de test pour vérifier la connexion à PostgreSQL
app.use('/dashboard', dashboardRoutes);
app.use('/campagnes', campagneRoutes);
app.use('/prospects', prospectRoutes);
app.use('/entreprises', entrepriseRoutes);
app.use('/offres', offreRoutes);
app.get('/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ status: 'ok', db_time: result.rows[0].now });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: error.message });
  }
});
// Middleware global de gestion des erreurs
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ status: 'error', message: 'Erreur interne du serveur' });
  });

  if (require.main === module) {
    app.listen(PORT, () => {
      console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
  }
  
  module.exports = app;