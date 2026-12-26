import Joi from "joi";

export const comentarioSchema = Joi.object({
  texto: Joi.string().trim().min(3).max(500).required().messages({
    "string.empty": "Escribí tu comentario",
    "string.min": "Escribí al menos 3 letras",
    "string.max": "El comentario puede tener hasta 500 letras",
    "any.required": "Escribí tu comentario",
  }),
  valoracion: Joi.number().integer().min(1).max(5).required().messages({
    "number.base": "Elegí de 1 a 5 estrellas",
    "number.integer": "Elegí de 1 a 5 estrellas",
    "number.min": "Elegí de 1 a 5 estrellas",
    "number.max": "Elegí de 1 a 5 estrellas",
    "any.required": "Elegí de 1 a 5 estrellas",
  }),
});

