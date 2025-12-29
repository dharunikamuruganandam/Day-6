const Joi = require('joi');

const userSchema = Joi.object({
  username: Joi.string().min(3).required(),
  firstname: Joi.string().min(2).required(),
  lastname: Joi.string().min(2).required(),
  dob: Joi.date().required(),
  age: Joi.number().integer().min(1).required(),
  email: Joi.string().email().required(),
  phoneno: Joi.string().pattern(/^[0-9]{10}$/).required(),
  gender: Joi.string().valid('male', 'female', 'other').required(),
  address: Joi.string().min(5).required(),
  password: Joi.string().min(6).required()
});

const loginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required()
});

module.exports = { userSchema, loginSchema };
