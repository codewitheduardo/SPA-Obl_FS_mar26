import { test } from "node:test";
import assert from "node:assert/strict";
import { mejorRecibidas, porCategoria, ultimosComentarios } from "../src/utils/resumen.js";

const recetas = [
  { _id: "1", titulo: "Tortilla", categoriaId: { nombre: "Cena" } },
  { _id: "2", titulo: "Budín", categoriaId: { nombre: "Postres" } },
  { _id: "3", titulo: "Sopa", categoriaId: { nombre: "Cena" } },
];
const opiniones = {
  1: { total: 1, promedioValoracion: 4, results: [{ texto: "bien", createdAt: "2026-01-02" }] },
  2: { total: 2, promedioValoracion: 4.5, results: [{ texto: "rico", createdAt: "2026-01-03" }, { texto: "ok", createdAt: "2026-01-01" }] },
  3: { total: 0, promedioValoracion: 0, results: [] },
};

test("ordena por promedio y deja afuera las que nadie comentó", () => {
  assert.deepEqual(mejorRecibidas(recetas, opiniones).map(({ nombre, texto, detalle }) => [nombre, texto, detalle]), [
    ["Budín", "4,5", "4,5 de 5, con 2 opiniones"],
    ["Tortilla", "4,0", "4,0 de 5, con 1 opinión"],
  ]);
});

test("cuenta recetas por categoría", () => {
  assert.deepEqual(porCategoria(recetas).map(({ nombre, valor }) => [nombre, valor]), [["Cena", 2], ["Postres", 1]]);
});

test("junta los comentarios más nuevos con su receta", () => {
  assert.deepEqual(ultimosComentarios(recetas, opiniones, 2).map(({ texto, receta }) => [texto, receta.titulo]), [["rico", "Budín"], ["bien", "Tortilla"]]);
});
