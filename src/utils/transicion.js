import { flushSync } from "react-dom";

// Anima el paso de un estado a otro cuando el navegador puede y la persona no pidió menos movimiento.
export const conTransicion = (cambio) => {
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || sinMovimiento) return cambio();
  return document.startViewTransition(() => flushSync(cambio));
};
