import { ICONOS } from "../utils/iconos.js";

// Acompaña a un texto, nunca lo reemplaza: por eso no se anuncia. `relleno` marca algo activo, como un favorito.
export default function Icono({ nombre, relleno = false, className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill={relleno ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      {ICONOS[nombre].map((trazo) => <path key={trazo} d={trazo} />)}
    </svg>
  );
}
