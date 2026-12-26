import { test } from "node:test";
import assert from "node:assert/strict";
import { filtrarRecetas } from "../src/utils/recetas.js";

const recetas = [
  { titulo: "Ñoquis de papa", tiempoPreparacion: 75, categoriaId: { nombre: "Pastas" }, ingredientes: ["1 kg de papas"] },
  { titulo: "Ensalada", tiempoPreparacion: 10, categoriaId: { nombre: "Ensaladas" }, ingredientes: ["1 limón"] },
];
const titulos = (filtros) => filtrarRecetas(recetas, filtros).map(({ titulo }) => titulo);

test("busca sin importar acentos ni mayúsculas, en nombre, categoría e ingredientes", () => {
  assert.deepEqual(titulos({ buscar: "LIMON" }), ["Ensalada"]);
  assert.deepEqual(titulos({ buscar: "ñoquis papa" }), ["Ñoquis de papa"]);
  assert.deepEqual(titulos({ buscar: "pastas" }), ["Ñoquis de papa"]);
});

test("combina tiempo y categoría, y sin filtros devuelve todo", () => {
  assert.deepEqual(titulos({ tiempo: "20" }), ["Ensalada"]);
  assert.deepEqual(titulos({ tiempo: "20", categoria: "Pastas" }), []);
  assert.equal(titulos({}).length, 2);
});
