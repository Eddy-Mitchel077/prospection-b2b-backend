const express = require('express');
const router = express.Router();
const offreController = require('../controllers/offreController');

router.get('/', offreController.getOffres);
router.post('/', offreController.creerOffre);

module.exports = router;