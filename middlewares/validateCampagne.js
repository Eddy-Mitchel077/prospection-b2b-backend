const Joi = require('joi');

const campagneSchema = Joi.object({
  nom_campagne: Joi.string().trim().max(255).allow('', null),
  secteur: Joi.string().trim().max(100).required(),
  pays: Joi.string().trim().max(100).required(),
  ville: Joi.string().trim().max(100).required(),
  nombre_employes_min: Joi.number().integer().min(0).allow(null),
  chiffre_affaires_min: Joi.number().min(0).allow(null),
  roles_cibles: Joi.array().items(Joi.string().trim()).allow(null),
  score_min: Joi.number().integer().min(0).max(100).allow(null),
  id_offre: Joi.number().integer().min(1).allow(null),
});

function validateCampagne(req, res, next) {
  const { error, value } = campagneSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      status: 'error',
      message: error.details[0].message,
    });
  }
  // Remplace req.body par la version validée ET nettoyée (espaces retirés)
  req.body = value;
  next();
}

module.exports = validateCampagne;