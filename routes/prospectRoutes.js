const express = require('express');
const router = express.Router();
const prospectController = require('../controllers/prospectController');

router.get('/', prospectController.getProspects);
router.patch('/:id/repondu', prospectController.marquerRepondu);

module.exports = router;