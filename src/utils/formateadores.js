export function formatearFecha(fecha) {
  if (!fecha) return "Sin fecha";
  return new Intl.DateTimeFormat("es-UY", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(fecha));
}

export const porciones = (cantidad) => `${cantidad} ${Number(cantidad) === 1 ? "porción" : "porciones"}`;

export const nombreDificultad = (dificultad) => ({ facil: "fácil", media: "media", dificil: "difícil" })[dificultad] ?? "";
