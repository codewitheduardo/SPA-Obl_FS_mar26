import { test } from "node:test";
import assert from "node:assert/strict";
import { claveLibre, comparar, enPalabras, leerIngrediente } from "../src/utils/despensa.js";

const receta = (...ingredientes) => ({ ingredientes });
const claves = (...textos) => textos.map((t) => leerIngrediente(t).clave);

test("reconoce ingredientes escritos de distintas maneras", () => {
  assert.deepEqual(
    claves("4 papas medianas", "2 dientes de ajo", "Jugo de 1 limón", "PIMIENTO rojo", "250g de champiñones", "calabaza", "1 lata de tomate triturado"),
    ["papa", "ajo", "limon", "morron", "hongos", "zapallo", "tomate"],
  );
});

test("lo básico no cuenta como faltante", () => {
  for (const texto of ["Sal", "Sal y pimienta", "300 ml de aceite de oliva", "1 litro de caldo de pollo", "Agua, cantidad necesaria", "1 cdita de orégano", "1 pizca de nuez moscada"]) {
    assert.equal(leerIngrediente(texto).tipo, "basico", texto);
  }
});

test("un compuesto no se confunde con el ingrediente que nombra", () => {
  for (const [texto, nombre] of [["200 ml de crema de leche", "crema de leche"], ["3 cucharadas de dulce de leche", "dulce de leche"], ["Pan rallado", "pan rallado"], ["1 lata de leche condensada", "leche condensada"]]) {
    const leido = leerIngrediente(texto);
    assert.equal(leido.tipo, "otro", texto);
    assert.equal(leido.nombre, nombre);
  }
});

test("lo que no reconoce cuenta como faltante: nunca dice que tenés todo si no lo sabe", () => {
  const c = comparar(receta("2 papas", "1 berenjena grande", "Sal"), ["papa"]);
  assert.equal(c.faltan.length, 1);
  assert.equal(c.faltan[0].nombre, "berenjena grande");
  assert.equal(c.usa, 1);
});

test("un ingrediente sumado a mano también se encuentra", () => {
  const mia = claveLibre("  Berenjenas ");
  assert.equal(mia, "otro:berenjenas");
  assert.equal(comparar(receta("1 berenjena grande"), [mia]).faltan.length, 0);
  assert.equal(comparar(receta("200 ml de crema de leche"), [claveLibre("crema de leche")]).faltan.length, 0);
  assert.equal(comparar(receta("200 ml de crema de leche"), [claveLibre("leche")]).faltan.length, 1);
  assert.equal(claveLibre("Papas"), "papa");
  assert.equal(claveLibre("sal"), null);
  assert.equal(claveLibre("   "), null);
});

test("no repite un ingrediente nombrado dos veces y tolera recetas incompletas", () => {
  assert.equal(comparar(receta("2 huevos", "1 huevo para pintar"), []).faltan.length, 1);
  assert.deepEqual(comparar({}, ["papa"]).principales, []);
  assert.equal(comparar({ ingredientes: "papas, huevos" }, ["papa"]).faltan.length, 1);
});

test("arma listas en castellano", () => {
  assert.equal(enPalabras(["ajo"]), "ajo");
  assert.equal(enPalabras(["ajo", "limón", "pan"]), "ajo, limón y pan");
  assert.equal(enPalabras(["ajo", "hinojo"]), "ajo e hinojo");
});
