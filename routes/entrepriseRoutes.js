const express = require('express');
const router = express.Router();
const entrepriseController = require('../controllers/entrepriseController');

router.get('/', entrepriseController.getEntreprises);

module.exports = router;