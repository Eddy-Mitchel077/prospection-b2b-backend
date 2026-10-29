const express = require('express');
const router = express.Router();
const campagneController = require('../controllers/campagneController');
const validateCampagne = require('../middlewares/validateCampagne');

router.post('/', validateCampagne, campagneController.lancerCampagne);
router.get('/', campagneController.getCampagnes);

module.exports = router;