import { test } from "node:test";
import assert from "node:assert/strict";
import { armarPedido, leerRecetaIA } from "../src/utils/ia.js";

const datos = { ingredientes: "papas, huevos", tipoComida: "", tiempoMaximo: 30, porciones: 2, dificultad: "facil", preferencias: "" };
const receta = { titulo: "Revuelto", descripcion: "Rápido.", tiempoPreparacion: "20 min", porciones: 2, dificultad: "Fácil", ingredientes: ["2 papas"], pasos: ["Cortar y saltear."] };

test("lee la receta aunque venga con texto o marcas alrededor", () => {
  const esperado = { ...receta, tiempoPreparacion: 20, dificultad: "facil" };
  assert.deepEqual(leerRecetaIA({ texto: JSON.stringify(receta) }, datos), esperado);
  assert.deepEqual(leerRecetaIA({ texto: "```json\n" + JSON.stringify(receta) + "\n```" }, datos), esperado);
  assert.deepEqual(leerRecetaIA({ texto: "Acá va: " + JSON.stringify(receta) + " ¡Listo!" }, datos), esperado);
});

test("lee la receta escrita con etiquetas", () => {
  const leida = leerRecetaIA({ texto: "Titulo: Revuelto\nTiempo: 15 minutos\nIngredientes:\n- 2 papas\n- 3 huevos\nPasos:\n1. Cortar\n2. Saltear" }, datos);
  assert.equal(leida.titulo, "Revuelto");
  assert.equal(leida.tiempoPreparacion, 15);
  assert.deepEqual(leida.ingredientes, ["2 papas", "3 huevos"]);
  assert.deepEqual(leida.pasos, ["Cortar", "Saltear"]);
});

test("devuelve null si la IA no estuvo disponible o la respuesta está incompleta", () => {
  assert.equal(leerRecetaIA({ texto: "No se pudo generar contenido con IA en este momento.", proveedor: "fallback-local" }, datos), null);
  assert.equal(leerRecetaIA({ texto: JSON.stringify({ ...receta, pasos: [] }) }, datos), null);
  assert.equal(leerRecetaIA({ texto: "" }, datos), null);
  assert.equal(leerRecetaIA(undefined, datos), null);
});

test("el pedido entra en el límite de la API", () => {
  assert.ok(armarPedido({ ...datos, ingredientes: "a".repeat(400), preferencias: "b".repeat(100) }).length <= 1000);
});
