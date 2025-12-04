// const jwt = require("jsonwebtoken");

// const generateToken = (id, role = "user") => {
//   return jwt.sign({ id, role }, process.env.secretKey, {
//     expiresIn: "30d",
//   });
// };

// module.exports = generateToken;



// const jwt = require("jsonwebtoken");
// const privatekey = process.env.admin_tokenKey;

// const genToken = (user_id) => {
//   const token = jwt.sign({ user_id }, privatekey);
//   return token;
// };
// // console.log(genToken("929haji98298hahjhj"))
// module.exports = genToken;





const jwt = require("jsonwebtoken");

const generateToken = (userId) => {
  const token = jwt.sign({ userId }, process.env.secretKey);
  return token;
};

module.exports = generateToken;
