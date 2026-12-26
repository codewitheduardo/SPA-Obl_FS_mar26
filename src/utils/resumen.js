import { obtenerIdReceta } from "./recetas.js";

const TOPE = 6;
const nota = (valor) => valor.toLocaleString("es-UY", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// `opiniones`: { idReceta: { total, promedioValoracion, results } }
export const mejorRecibidas = (recetas, opiniones) =>
  recetas
    .map((receta) => ({ nombre: receta.titulo, ...opiniones[obtenerIdReceta(receta)] }))
    .filter(({ total }) => total > 0)
    .sort((a, b) => b.promedioValoracion - a.promedioValoracion || b.total - a.total)
    .slice(0, TOPE)
    .map(({ nombre, promedioValoracion: valor, total }) => ({ nombre, valor, texto: nota(valor), detalle: `${nota(valor)} de 5, con ${total} ${total === 1 ? "opinión" : "opiniones"}` }));

export const porCategoria = (recetas) => {
  const cuenta = new Map();
  recetas.forEach(({ categoriaId }) => {
    const nombre = categoriaId?.nombre ?? "Sin categoría";
    cuenta.set(nombre, (cuenta.get(nombre) ?? 0) + 1);
  });
  return [...cuenta]
    .sort(([a, x], [b, y]) => y - x || a.localeCompare(b, "es"))
    .map(([nombre, valor]) => ({ nombre, valor, texto: String(valor), detalle: `${valor} ${valor === 1 ? "receta" : "recetas"}` }));
};

export const ultimosComentarios = (recetas, opiniones, cuantos) =>
  recetas
    .flatMap((receta) => (opiniones[obtenerIdReceta(receta)]?.results ?? []).map((comentario) => ({ ...comentario, receta })))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, cuantos);
