const Joi = require("joi");

const validateChangePassword = (req) => {
  const schema = Joi.object({
    user: Joi.string().required(),
    old_password: Joi.string().min(8).required(),
    new_password: Joi.string().min(8).required(),
  });

  const result = schema.validate({
user: req.user,
     old_password: req.old_password,
     new_password: req.new_password,
});

  if (result.error) return result.error.message;
  return true;
};

module.exports = validateChangePassword;
