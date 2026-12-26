import Joi from "joi";

// Una fila por ingrediente o paso. Las vacías se descartan; las demás se validan una por una.
const lista = ({ min, max, vacia, corta, larga }) =>
  Joi.array()
    .items(Joi.object({ valor: Joi.string().trim().allow("").min(min).max(max).messages({ "string.min": corta, "string.max": larga }) }))
    .custom((filas, ayuda) => {
      const escritas = filas.filter(({ valor }) => valor);
      return escritas.length ? escritas : ayuda.error("array.min");
    })
    .required()
    .messages({ "array.min": vacia, "any.required": vacia });

const numero = ({ min, max, falta, rango }) =>
  Joi.number().integer().min(min).max(max).required().messages({
    "number.base": falta,
    "any.required": falta,
    "number.integer": "Escribí un número sin decimales",
    "number.min": rango,
    "number.max": rango,
  });

export const recetaSchema = Joi.object({
  titulo: Joi.string().trim().min(3).max(100).required().messages({
    "string.empty": "Escribí el nombre de la receta",
    "any.required": "Escribí el nombre de la receta",
    "string.min": "El nombre necesita al menos 3 letras",
    "string.max": "El nombre puede tener hasta 100 letras",
  }),
  descripcion: Joi.string().trim().min(10).max(500).required().messages({
    "string.empty": "Contá en una línea cómo es el plato",
    "any.required": "Contá en una línea cómo es el plato",
    "string.min": "La descripción necesita al menos 10 letras",
    "string.max": "La descripción puede tener hasta 500 letras",
  }),
  ingredientes: lista({
    min: 2, max: 100,
    vacia: "Escribí al menos un ingrediente",
    corta: "Escribí el ingrediente completo",
    larga: "Cada ingrediente puede tener hasta 100 letras",
  }),
  pasos: lista({
    min: 5, max: 500,
    vacia: "Escribí al menos un paso",
    corta: "Explicá un poco más este paso (al menos 5 letras)",
    larga: "Cada paso puede tener hasta 500 letras. Dividilo en dos",
  }),
  tiempoPreparacion: numero({ min: 1, max: 1440, falta: "Escribí cuántos minutos lleva", rango: "Tiene que ser entre 1 y 1440 minutos" }),
  porciones: numero({ min: 1, max: 50, falta: "Escribí para cuántas personas es", rango: "Tiene que ser entre 1 y 50 porciones" }),
  dificultad: Joi.string().valid("facil", "media", "dificil").required().messages({ "any.only": "Elegí la dificultad" }),
  categoriaId: Joi.string().required().messages({ "string.empty": "Elegí una categoría", "any.required": "Elegí una categoría" }),
}).unknown(true);
