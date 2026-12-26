import Joi from "joi";

export const categoriaSchema = Joi.object({
  nombre: Joi.string().trim().min(3).max(40).required().messages({
    "string.empty": "Escribí el nombre de la categoría",
    "any.required": "Escribí el nombre de la categoría",
    "string.min": "El nombre necesita al menos 3 letras",
    "string.max": "El nombre puede tener hasta 40 letras",
  }),
  descripcion: Joi.string().trim().max(200).allow("").messages({ "string.max": "La descripción puede tener hasta 200 letras" }),
});
