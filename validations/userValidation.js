const Joi = require("joi");

const validate_register_user = (req) => {
  console.log("Validating user/:", req);
  const schema = Joi.object({
    fullName: Joi.string().required().max(100),
    email: Joi.string().email().required().max(255),
    phone: Joi.string().required().max(15),
    password: Joi.string().min(8).required(),
    referralCode: Joi.string().optional(),
    location: Joi.string().allow(null, "").optional(),
    //  location: Joi.string().optional(),
  //  location: Joi.string().optional().allow(""),

  });

  const result = schema.validate({
    fullName: req.fullName,
    email: req.email,
    phone: req.phone,
    password: req.password,
    referralCode: req.referralCode,
    location: req.location,
  });

  if (result.error) return result.error.message;
  return true;
};

module.exports = validate_register_user;
