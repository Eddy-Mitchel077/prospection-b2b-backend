const Joi = require('joi');

const campagneSchema = Joi.object({
  secteur: Joi.string().max(100).required(),
  pays: Joi.string().max(100).required(),
  ville: Joi.string().max(100).required(),
  nombre_employes_min: Joi.number().integer().min(0).allow(null),
  chiffre_affaires_min: Joi.number().min(0).allow(null),
  roles_cibles: Joi.array().items(Joi.string()).allow(null),
  score_min: Joi.number().integer().min(0).max(100).allow(null),
});

function validateCampagne(req, res, next) {
  const { error } = campagneSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      status: 'error',
      message: error.details[0].message,
    });
  }
  next();
}

module.exports = validateCampagne;