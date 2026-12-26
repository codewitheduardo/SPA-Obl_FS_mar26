import Joi from "joi";

const email = Joi.string().trim().email({ tlds: false }).required().messages({
  "string.empty": "Escribí tu correo",
  "any.required": "Escribí tu correo",
  "string.email": "Revisá el correo: tiene que ser como ana@ejemplo.com",
});

export const loginSchema = Joi.object({
  email,
  password: Joi.string().required().messages({ "string.empty": "Escribí tu contraseña", "any.required": "Escribí tu contraseña" }),
});

export const registroSchema = Joi.object({
  nombre: Joi.string().trim().min(2).max(50).required().messages({
    "string.empty": "Escribí tu nombre",
    "any.required": "Escribí tu nombre",
    "string.min": "El nombre necesita al menos 2 letras",
    "string.max": "El nombre puede tener hasta 50 letras",
  }),
  email,
  password: Joi.string().min(6).max(30).required().messages({
    "string.empty": "Elegí una contraseña",
    "any.required": "Elegí una contraseña",
    "string.min": "La contraseña necesita al menos 6 caracteres",
    "string.max": "La contraseña puede tener hasta 30 caracteres",
  }),
  rol: Joi.string().valid("chef", "lector").required().messages({ "any.only": "Elegí para qué vas a usar Cook Book" }),
});
