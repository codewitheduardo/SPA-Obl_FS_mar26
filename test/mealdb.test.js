import { test } from "node:test";
import assert from "node:assert/strict";
import { ingredienteEnIngles, nombreCategoria, nombreCocina, obtenerPasosMealDB, prepararMeal } from "../src/utils/mealdb.js";
import { minutosDelPaso } from "../src/utils/tiempo.js";

test("traduce lo que se busca, porque TheMealDB está en inglés", () => {
  assert.equal(ingredienteEnIngles("pollo"), "chicken");
  assert.equal(ingredienteEnIngles("2 Papas"), "potatoes");
  assert.equal(ingredienteEnIngles("salmon"), "salmon");
  assert.equal(ingredienteEnIngles("ginger"), "ginger");
});

test("muestra categorías y cocinas en español, y deja las que no conoce", () => {
  assert.equal(nombreCategoria("Dessert"), "Postres");
  assert.equal(nombreCocina("Italian"), "Italia");
  assert.equal(nombreCocina("United States"), "Estados Unidos");
  assert.equal(nombreCocina("Netherlands"), "Países Bajos");
  assert.equal(nombreCocina("Atlantis"), "Atlantis");
  assert.equal(nombreCocina("Unknown"), "");
});

test("separa los pasos y descarta los títulos sueltos", () => {
  assert.deepEqual(obtenerPasosMealDB("STEP 1\r\nPeel the potatoes.\r\n\r\nSTEP 2\r\nBoil for 10 minutes."), ["Peel the potatoes.", "Boil for 10 minutes."]);
  assert.deepEqual(obtenerPasosMealDB("1. Peel. Boil the potatoes for 5 mins. Serve warm."), ["Peel. Boil the potatoes for 5 mins.", "Serve warm."]);
  assert.deepEqual(obtenerPasosMealDB(null), []);
});

test("arma una receta con lo que devuelve la API", () => {
  const meal = prepararMeal({ idMeal: "1", strMeal: "Soup", strArea: "French", strCategory: "Starter", strIngredient1: "Onion ", strMeasure1: " 2", strIngredient2: "", strInstructions: "Boil it all.", strSource: "javascript:alert(1)", strYoutube: "https://www.youtube.com/watch?v=x" });
  assert.deepEqual(meal.ingredientes, ["2 Onion"]);
  assert.equal(meal.cocina, "Francia");
  assert.equal(meal.fuente, "");
  assert.equal(meal.video, "https://www.youtube.com/watch?v=x");
});

test("el temporizador entiende los minutos en inglés", () => {
  assert.equal(minutosDelPaso("Simmer for 25 minutes"), 25);
  assert.equal(minutosDelPaso("Bake for 1 hour"), 60);
  assert.equal(minutosDelPaso("Cook 1 hour 30 minutes"), 90);
});
