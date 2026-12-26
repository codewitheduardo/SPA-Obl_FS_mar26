import { useSelector } from "react-redux";
import { useTitulo } from "../../hooks/useTitulo.js";
import Dibujo from "../Dibujo.jsx";

export default function PantallaIngreso({ titulo, texto, children }) {
  useTitulo(titulo);
  const claves = useSelector((state) => state.mesada.claves);

  return (
    <div className="grid flex-1 grid-cols-1 max-lg:content-start lg:grid-cols-2">
      <div className="bg-azul px-orilla py-6 text-white lg:pt-[3.5vw]">
        <h1 tabIndex={-1} className="text-balance text-titulo">{titulo}</h1>
        <p className="mt-3 max-w-[36ch] text-guia text-niebla">{texto}</p>
        {claves.length > 0 && (
          <div className="mt-10 max-w-lg max-lg:hidden">
            <div aria-hidden="true" className="flex gap-3 overflow-hidden border-b-[10px] border-white pb-3">
              {claves.slice(0, 5).map((clave) => <Dibujo key={clave} clave={clave} className="h-20 w-20 drop-shadow-[0_7px_0_rgb(8_20_74/0.5)]" />)}
            </div>
            <p className="mt-4 text-niebla">Tu mesada queda como la dejaste.</p>
          </div>
        )}
      </div>
      <div className="w-full max-w-lg px-orilla py-8 lg:pl-[4vw] lg:pt-[3.5vw]">{children}</div>
    </div>
  );
}
