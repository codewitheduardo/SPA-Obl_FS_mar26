import Joi from "joi";

// Los máximos son los que entran en el pedido a la API: nada se recorta sin avisar.
export const iaSchema = Joi.object({
  ingredientes: Joi.string().trim().min(3).max(400).required().messages({
    "string.empty": "Escribí al menos un ingrediente",
    "any.required": "Escribí al menos un ingrediente",
    "string.min": "Escribí al menos un ingrediente",
    "string.max": "Entran hasta 400 letras. Dejá los ingredientes principales",
  }),
  tipoComida: Joi.string().allow(""),
  tiempoMaximo: Joi.number().integer().min(5).max(180).required().messages({
    "number.base": "Escribí cuántos minutos tenés",
    "any.required": "Escribí cuántos minutos tenés",
    "number.integer": "Escribí un número sin decimales",
    "number.min": "Tiene que ser entre 5 y 180 minutos",
    "number.max": "Tiene que ser entre 5 y 180 minutos",
  }),
  porciones: Joi.number().integer().min(1).max(8).required().messages({ "number.base": "Elegí las porciones" }),
  dificultad: Joi.string().valid("facil", "media", "dificil").required().messages({ "any.only": "Elegí la dificultad" }),
  preferencias: Joi.string().trim().allow("").max(100).messages({ "string.max": "Entran hasta 100 letras" }),
});
