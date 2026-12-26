const SECCIONES = "Titulo|Título|Descripcion|Descripción|Tiempo|Porciones|Dificultad|Ingredientes|Pasos";

export const armarPedido = ({ ingredientes, tipoComida, tiempoMaximo, dificultad, porciones, preferencias }) =>
  `Generá una receta con estos datos:
Ingredientes disponibles: ${ingredientes}
Tipo de comida: ${tipoComida || "libre"}
Tiempo máximo: ${tiempoMaximo} minutos
Dificultad: ${dificultad}
Porciones: ${porciones}
Restricciones: ${preferencias?.trim() || "ninguna"}`;

const leerJSON = (texto) => {
  // El modelo a veces agrega texto o marcas alrededor del JSON.
  const bloque = texto.match(/\{[\s\S]*\}/)?.[0];
  try {
    return bloque ? JSON.parse(bloque) : null;
  } catch {
    return null;
  }
};

const leerEtiquetas = (texto) => {
  const seccion = (nombres) =>
    texto.match(new RegExp(`(?:${nombres}):[ \\t]*([\\s\\S]*?)(?=\\n[#*\\s]*(?:${SECCIONES})\\W*:|$)`, "i"))?.[1].replace(/[#*_`]/g, "").trim() ?? "";
  const lista = (nombre) => seccion(nombre).split("\n").map((linea) => linea.replace(/^\s*(?:[-•]|\d+[.)])\s*/, "").trim()).filter((linea) => linea.length > 2);

  return {
    titulo: seccion("Titulo|Título"),
    descripcion: seccion("Descripcion|Descripción"),
    tiempoPreparacion: seccion("Tiempo"),
    porciones: seccion("Porciones"),
    dificultad: seccion("Dificultad"),
    ingredientes: lista("Ingredientes"),
    pasos: lista("Pasos"),
  };
};

const leerNumero = (valor, siFalta) => Number(String(valor ?? "").match(/\d+/)?.[0]) || Number(siFalta);

const leerDificultad = (valor) => {
  const texto = String(valor ?? "").toLowerCase();
  if (/dif[ií]c|hard|alta/.test(texto)) return "dificil";
  return /med/.test(texto) ? "media" : "facil";
};

const textos = (lista) => (Array.isArray(lista) ? lista.map((item) => String(item).trim()).filter(Boolean) : []);

// La respuesta de la IA como receta, o null si no sirve para cocinar.
export const leerRecetaIA = (respuesta, pedido) => {
  if (!respuesta || respuesta.proveedor === "fallback-local") return null;

  const texto = String(respuesta.texto ?? "");
  const datos = leerJSON(texto) ?? leerEtiquetas(texto);
  const ingredientes = textos(datos.ingredientes);
  const pasos = textos(datos.pasos);
  if (!datos.titulo || !ingredientes.length || !pasos.length) return null;

  return {
    titulo: String(datos.titulo).trim(),
    descripcion: String(datos.descripcion ?? "").trim(),
    tiempoPreparacion: leerNumero(datos.tiempoPreparacion, pedido.tiempoMaximo),
    porciones: leerNumero(datos.porciones, pedido.porciones),
    dificultad: leerDificultad(datos.dificultad || pedido.dificultad),
    ingredientes,
    pasos,
  };
};

const cortar = (texto, max) => (texto.length > max ? `${texto.slice(0, max - 1).trimEnd()}…` : texto);

// Lo que escribe la IA no conoce los límites de la API: se acomoda para poder guardarlo.
export const recetaIAParaGuardar = (receta) => ({
  ...receta,
  titulo: cortar(receta.titulo, 100),
  descripcion: receta.descripcion.length < 10 ? cortar(`Receta de ${receta.titulo.toLowerCase()}.`, 500) : cortar(receta.descripcion, 500),
  ingredientes: receta.ingredientes.filter((texto) => texto.length >= 2).map((texto) => cortar(texto, 100)),
  pasos: receta.pasos.filter((texto) => texto.length >= 5).map((texto) => cortar(texto, 500)),
  tiempoPreparacion: Math.min(receta.tiempoPreparacion, 1440),
  porciones: Math.min(receta.porciones, 50),
});
