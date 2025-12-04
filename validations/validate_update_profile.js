const Joi = require("joi");

const validate_login_user = (req) => {
  const schema = Joi.object({
    user: Joi.string().required(),
    full_name: Joi.string().required().max(100),
    email_address: Joi.string().email().required().max(255),
    phone_number: Joi.string().required().max(15),
    address_input: Joi.string().required().max(500),
  });

  const result = schema.validate({
user: req.user,
    full_name: req.full_name,
    email_address: req.email_address,
    phone_number: req.phone_number,
    address_input: req.address_input,   
});

  if (result.error) return result.error.message;
  return true;
};

module.exports = validate_login_user;
