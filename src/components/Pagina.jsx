import { useTitulo } from "../hooks/useTitulo.js";

// Margen, título y acción principal de las pantallas con cuenta.
export default function Pagina({ titulo, texto, accion, children }) {
  useTitulo(titulo);

  return (
    <div className="px-orilla pb-16 pt-[clamp(1.5rem,4vw,3.5rem)]">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h1 tabIndex={-1} className="text-balance text-titulo">{titulo}</h1>
          {texto && <p className="mt-3 max-w-prose text-pretty text-guia">{texto}</p>}
        </div>
        {accion}
      </div>
      {children}
    </div>
  );
}
