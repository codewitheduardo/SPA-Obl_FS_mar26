// Lee los ingredientes de una receta, que son texto libre ("2 dientes de ajo"),
// y los compara con lo que la persona dice tener en casa.
const sinAcentos = (texto) => String(texto ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// Ingredientes con dibujo propio en /ingredientes.svg. Los patrones van sin acentos.
export const DESPENSA = [
  { clave: "papa", nombre: "Papas", patron: /\b(papas?|patatas?)\b/ },
  { clave: "huevo", nombre: "Huevos", patron: /\b(huevos?|yemas?|claras?)\b/ },
  { clave: "cebolla", nombre: "Cebolla", patron: /\bcebollas?\b/ },
  { clave: "ajo", nombre: "Ajo", patron: /\bajos?\b/ },
  { clave: "tomate", nombre: "Tomate", patron: /\b(tomates?|tomatitos?|cherrys?)\b/ },
  { clave: "zanahoria", nombre: "Zanahoria", patron: /\bzanahorias?\b/ },
  { clave: "morron", nombre: "Morrón", patron: /\b(morron(es)?|pimientos?)\b/ },
  { clave: "zapallo", nombre: "Zapallo", patron: /\b(zapallos?|calabazas?)\b/ },
  { clave: "verde", nombre: "Hojas verdes", patron: /\b(espinacas?|acelgas?|lechugas?|rucula|kale)\b/ },
  { clave: "hongos", nombre: "Hongos", patron: /\b(hongos?|champinon(es)?|setas?|portobellos?)\b/ },
  { clave: "limon", nombre: "Limón", patron: /\blimon(es)?\b/ },
  { clave: "fideos", nombre: "Fideos", patron: /\b(fideos?|pasta|spaghettis?|espaguetis?|tallarin(es)?|penne|farfalle)\b/ },
  { clave: "arroz", nombre: "Arroz", patron: /\barroz\b/ },
  { clave: "lentejas", nombre: "Lentejas", patron: /\blentejas?\b/ },
  { clave: "garbanzos", nombre: "Garbanzos", patron: /\bgarbanzos?\b/ },
  { clave: "carne", nombre: "Carne", patron: /\b(carne|bifes?|nalga|peceto|lomo|asado|cuadril|osobuco|vacio|milanesas?)\b/ },
  { clave: "pollo", nombre: "Pollo", patron: /\b(pollos?|pechugas?|muslos?)\b/ },
  { clave: "pescado", nombre: "Pescado", patron: /\b(pescados?|merluza|salmon|atun|brotola|corvina)\b/ },
  { clave: "jamon", nombre: "Jamón", patron: /\b(jamon|panceta|tocino)\b/ },
  { clave: "queso", nombre: "Queso", patron: /\b(quesos?|muzzarella|mozzarella|parmesano|ricota|ricotta)\b/ },
  { clave: "manteca", nombre: "Manteca", patron: /\b(manteca|mantequilla)\b/ },
  { clave: "leche", nombre: "Leche", patron: /\bleche\b/ },
  { clave: "pan", nombre: "Pan", patron: /\b(pan|panes|pancitos?)\b/ },
  { clave: "harina", nombre: "Harina", patron: /\bharina\b/ },
  { clave: "azucar", nombre: "Azúcar", patron: /\bazucar\b/ },
];

const POR_CLAVE = new Map(DESPENSA.map((ingrediente) => [ingrediente.clave, ingrediente]));

// Se dan por sentados: no cuentan como faltantes.
const BASICO =
  /^(sal|pimienta|aceite|agua|hielo|vinagre|aceto|caldo|cubito|condimentos?|especias?|oregano|pimenton|paprika|comino|curcuma|curry|laurel|aji molido|nuez moscada|canela|clavo de olor|tomillo|romero|provenzal|perejil|polvo (de|para) hornear|bicarbonato|levadura|esencia|extracto|vainilla|spray vegetal)\b/;

// Nombran a otro ingrediente, pero son otra cosa.
const COMPUESTO =
  /\b(crema de leche|dulce de leche|leche condensada|leche evaporada|leche de coco|manteca de mani|pan rallado|cebollas? de verdeo|harina de (maiz|garbanzos?|almendras?|avena)|pasta de|aceite de|vinagre de|papas? pay)\b/;

const CANTIDAD =
  /^(\d+([.,/]\d+)?|[½¼¾⅓⅔]|un|una|unos|unas|media|medio|dos|tres|cuatro|jugo|ralladura|g|gr|grs|gramos?|kg|kilos?|mg|ml|cc|cl|l|lts?|litros?|tazas?|tacitas?|vasos?|copas?|cucharadas?|cucharaditas?|cdas?|cditas?|latas?|paquetes?|sobres?|frascos?|potes?|bolsas?|pizcas?|dientes?|ramas?|ramitas?|hojas?|punados?|atados?|unidad(es)?|rodajas?|rebanadas?|fetas?|trozos?|chorros?|chorritos?|gotas?|de|del|x|-|–|\+|aprox)\.?$/;

// "200 ml de crema de leche (bien fría), batida" -> "crema de leche"
const sinCantidad = (texto) => {
  const palabras = String(texto ?? "")
    .toLowerCase()
    .replace(/\(.*?\)/g, " ")
    .replace(/(\d)([a-zñ])/g, "$1 $2")
    .split(/,| a gusto| c\/n| cantidad necesaria| para /)[0]
    .trim()
    .split(/\s+/);
  const inicio = palabras.findIndex((palabra) => !CANTIDAD.test(sinAcentos(palabra)));
  return inicio === -1 ? "" : palabras.slice(inicio).join(" ");
};

const singular = (palabra) => palabra.replace(/([^aeiou])es$/, "$1").replace(/s$/, "");
const raices = (texto) => sinAcentos(texto).split(/[^a-zñ]+/).filter((p) => p.length > 1 && p !== "de").map(singular);

export const leerIngrediente = (texto) => {
  const original = String(texto ?? "").trim();
  const nombre = sinCantidad(original) || original.toLowerCase();
  const plano = sinAcentos(nombre);

  if (BASICO.test(plano)) return { texto: original, tipo: "basico", clave: null, nombre };

  if (!COMPUESTO.test(plano)) {
    const conocido = DESPENSA.find(({ patron }) => patron.test(plano)) ?? DESPENSA.find(({ patron }) => patron.test(sinAcentos(original)));
    if (conocido) return { texto: original, tipo: "conocido", clave: conocido.clave, nombre: conocido.nombre.toLowerCase() };
  }

  return { texto: original, tipo: "otro", clave: `otro:${nombre}`, nombre };
};

// Convierte lo que se escribe a mano en una clave de la mesada. Lo básico no hace falta sumarlo.
export const claveLibre = (texto) => {
  const limpio = String(texto ?? "").trim().slice(0, 40);
  return limpio ? leerIngrediente(limpio).clave : null;
};

export const nombreDeClave = (clave) => {
  const nombre = POR_CLAVE.get(clave)?.nombre ?? clave.replace(/^otro:/, "");
  return nombre.charAt(0).toUpperCase() + nombre.slice(1);
};

export const tieneDibujo = (clave) => POR_CLAVE.has(clave);

const loTiene = (ingrediente, tengo) => {
  if (tengo.includes(ingrediente.clave)) return true;
  if (ingrediente.tipo !== "otro") return false;

  // "berenjena" alcanza para "berenjena grande", pero "leche" no alcanza para "crema de leche".
  const buscadas = raices(ingrediente.nombre);
  return tengo.some((clave) => {
    if (!clave.startsWith("otro:")) return false;
    const mias = raices(clave.slice(5));
    return mias.length > 0 && mias.every((palabra, i) => buscadas[i] === palabra);
  });
};

const comoLista = (ingredientes) =>
  (Array.isArray(ingredientes) ? ingredientes : String(ingredientes ?? "").split(","))
    .map((texto) => String(texto).trim())
    .filter(Boolean);

export const leerIngredientes = (receta, tengo = []) =>
  comoLista(receta?.ingredientes).map((texto) => {
    const ingrediente = leerIngrediente(texto);
    return { ...ingrediente, tengo: ingrediente.tipo === "basico" || loTiene(ingrediente, tengo) };
  });

export const comparar = (receta, tengo = []) => {
  const vistos = new Set();
  const principales = leerIngredientes(receta, tengo).filter(({ tipo, clave }) => {
    if (tipo === "basico" || vistos.has(clave)) return false;
    vistos.add(clave);
    return true;
  });
  const faltan = principales.filter((ingrediente) => !ingrediente.tengo);
  return { receta, principales, faltan, usa: principales.length - faltan.length };
};

// Primero lo que se puede cocinar ya; a igualdad, lo que más aprovecha y lo más rápido.
export const ordenarPorMesada = (recetas, tengo) =>
  recetas
    .map((receta) => comparar(receta, tengo))
    .sort(
      (a, b) =>
        a.faltan.length - b.faltan.length ||
        b.usa - a.usa ||
        Number(a.receta.tiempoPreparacion) - Number(b.receta.tiempoPreparacion),
    );

export const enPalabras = (nombres) => {
  if (nombres.length < 2) return nombres[0] ?? "";
  const ultimo = nombres.at(-1);
  const nexo = /^h?i(?!e)/.test(sinAcentos(ultimo)) ? "e" : "y";
  return `${nombres.slice(0, -1).join(", ")} ${nexo} ${ultimo}`;
};

export const textoFaltan = (faltan) => {
  if (faltan.length === 0) return "Tenés todo";
  if (faltan.length > 3) return `Te faltan ${faltan.length} cosas`;
  return `Te falta${faltan.length > 1 ? "n" : ""} ${enPalabras(faltan.map(({ nombre }) => nombre))}`;
};
