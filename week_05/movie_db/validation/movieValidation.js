import Joi from "joi";

const MAX_YEAR = new Date().getFullYear();

export const movieCreateSchema = Joi.object({
    title: Joi.string().trim().min(1).max(255).required(),
    director: Joi.string().trim().min(1).max(255).required(),
    year: Joi.number().integer().min(1888).max(MAX_YEAR).required(),
}).unknown(false);

export const movieUpdateSchema = Joi.object({
    title: Joi.string().trim().min(1).max(255),
    director: Joi.string().trim().min(1).max(255),
    year: Joi.number().integer().min(1888).max(MAX_YEAR),
}).min(1).unknown(false);