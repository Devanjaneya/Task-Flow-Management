const Joi = require('joi');

const registerSchema = Joi.object({
    username: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
});

const taskSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().allow(''),
    status: Joi.string().valid('TODO', 'IN_PROGRESS', 'DONE'),
    priority: Joi.string().valid('LOW', 'MEDIUM', 'HIGH'),
    deadline: Joi.date().allow(null),
    order: Joi.number(),
});

module.exports = {
    registerSchema,
    loginSchema,
    taskSchema,
};
