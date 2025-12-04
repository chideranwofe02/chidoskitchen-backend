const Joi = require("joi");

const validate_login_user = (req) => {
  const schema = Joi.object({
    email: Joi.string().email().required().max(255),
    password: Joi.string().min(8).required(),
  });

  const result = schema.validate({
    email: req.email,
    password: req.password,
  });

  if (result.error) return result.error.message;
  return true;
};

module.exports = validate_login_user;
