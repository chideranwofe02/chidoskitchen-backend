const Joi=require("joi")

const referal_validation=(req)=>{

console.log("Validating referral/:", req);
  const schema = Joi.object({
    userId: Joi.string().required(),

  });

  const result = schema.validate({
  userId: req.body.user,
  });

  if (result.error) return result.error.message;
  return true;

}
module.exports=referal_validation