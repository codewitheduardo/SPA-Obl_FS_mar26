import { test } from "node:test";
import assert from "node:assert/strict";
import { recetaSchema } from "../src/validators/recetas.validators.js";

const receta = {
  titulo: "Tortilla de papas", descripcion: "Dorada por fuera y jugosa.", ingredientes: [{ valor: "4 papas" }], pasos: [{ valor: "Pelá las papas." }],
  tiempoPreparacion: 45, porciones: 4, dificultad: "facil", categoriaId: "abc", estado: "publicada",
};
const errores = (cambios) => (recetaSchema.validate({ ...receta, ...cambios }, { abortEarly: false }).error?.details ?? []).map((d) => [d.path.join("."), d.message]);

test("acepta una receta completa y descarta las filas vacías", () => {
  assert.deepEqual(errores({}), []);
  const { value } = recetaSchema.validate({ ...receta, pasos: [{ valor: "Pelá las papas." }, { valor: "  " }] });
  assert.equal(value.pasos.length, 1);
});

test("avisa si un paso o un ingrediente es muy corto en vez de borrarlo", () => {
  assert.deepEqual(errores({ pasos: [{ valor: "Pelá las papas." }, { valor: "Asar" }] }).map(([ruta]) => ruta), ["pasos.1.valor"]);
  assert.deepEqual(errores({ ingredientes: [{ valor: "a" }] }).map(([ruta]) => ruta), ["ingredientes.0.valor"]);
});

test("respeta los mismos máximos que la API", () => {
  assert.deepEqual(errores({ ingredientes: [{ valor: "a".repeat(101) }] }).map(([ruta]) => ruta), ["ingredientes.0.valor"]);
  assert.deepEqual(errores({ pasos: [{ valor: "a".repeat(501) }] }).map(([ruta]) => ruta), ["pasos.0.valor"]);
});

test("pide al menos un ingrediente y un paso", () => {
  assert.deepEqual(errores({ ingredientes: [{ valor: "" }], pasos: [{ valor: "" }] }), [
    ["ingredientes", "Escribí al menos un ingrediente"],
    ["pasos", "Escribí al menos un paso"],
  ]);
});
