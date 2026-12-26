import { tieneDibujo } from "../utils/despensa.js";

// Ingrediente dibujado. Los que no tienen dibujo propio van en un frasco.
export default function Dibujo({ clave, className = "h-8 w-8" }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
      <use href={`/ingredientes.svg#${tieneDibujo(clave) ? clave : "otro"}`} />
    </svg>
  );
}
