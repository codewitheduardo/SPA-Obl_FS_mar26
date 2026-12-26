export const RECETAS_PLUS = 4; // el mismo límite que controla la API

export const llegoAlLimite = (usuario, recetas) => usuario?.plan !== "premium" && recetas.length >= RECETAS_PLUS;
