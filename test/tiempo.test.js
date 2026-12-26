import { test } from "node:test";
import assert from "node:assert/strict";
import { duracion, minutosDelPaso, reloj } from "../src/utils/tiempo.js";

test("saca los minutos del texto de un paso", () => {
  const casos = [
    ["Cociná durante 20 minutos.", 20], ["Hornear 45 min a 180 °C", 45], ["Dejá 1 hora en la heladera", 60],
    ["Horneá 1 hora y 15 minutos", 75], ["Dejá levar una hora y media", 90], ["Reposar media hora", 30],
    ["Cociná de 10 a 15 minutos", 10], ["Cociná 10-15 minutos", 10], ["Esperá 2 horas", 120],
    ["Precalentar el horno a 200 °C", null], ["Cortá en 4 partes", null], ["", null],
  ];
  for (const [texto, minutos] of casos) assert.equal(minutosDelPaso(texto), minutos, texto);
});

test("muestra duraciones y relojes", () => {
  assert.deepEqual([45, 60, 80].map(duracion), ["45 min", "1 h", "1 h 20"]);
  assert.deepEqual([0, 65, 3725].map(reloj), ["00:00", "01:05", "1:02:05"]);
});
