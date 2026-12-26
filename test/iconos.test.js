import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { ICONOS } from "../src/utils/iconos.js";

const carpeta = new URL("../src/", import.meta.url);
const codigo = readdirSync(carpeta, { recursive: true })
  .filter((archivo) => archivo.endsWith(".jsx"))
  .map((archivo) => readFileSync(new URL(archivo.replaceAll("\\", "/"), carpeta), "utf8"))
  .join("\n");

test("todos los íconos que usan las pantallas existen, y no sobra ninguno", () => {
  const usados = new Set([...codigo.matchAll(/(?:<Icono nombre|icono)=(?:"(\w+)"|\{[^}]*\})/g)].flatMap(([todo, directo]) => directo ? [directo] : [...todo.matchAll(/"(\w+)"/g)].map(([, nombre]) => nombre)));
  for (const [, nombre] of codigo.matchAll(/\["\/[\w-]+", "[^"]+", "(\w+)"\]/g)) usados.add(nombre);
  assert.deepEqual([...usados].filter((nombre) => !ICONOS[nombre]), []);
  assert.deepEqual(Object.keys(ICONOS).filter((nombre) => !usados.has(nombre)), []);
});
