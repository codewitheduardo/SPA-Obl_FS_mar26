import { useEffect, useRef, useState } from "react";
import { minutosDelPaso, reloj } from "../../utils/tiempo.js";
import { usePantallaPrendida } from "./usePantallaPrendida.js";
import { useTemporizadores } from "./useTemporizadores.js";

const textoReloj = (r, minutos) => {
  if (!r) return `Contar ${minutos} min`;
  if (r.fin) return "Pausar";
  return r.resta === 0 ? "Repetir" : "Seguir";
};

const claseBoton = "rounded-foto font-bold disabled:cursor-not-allowed disabled:opacity-45";

// Un paso por pantalla, con botones para manos ocupadas. Al salir, el avance y los
// temporizadores siguen: se puede consultar la receta y volver.
export default function ModoCocina({ titulo, pasos, ingredientes, idioma, abierto, alCerrar, alTerminar }) {
  const dialogo = useRef(null);
  const texto = useRef(null);
  const [paso, setPaso] = useState(0);
  const { relojes, alternar, reiniciar } = useTemporizadores();
  usePantallaPrendida(abierto);

  useEffect(() => {
    if (abierto && !dialogo.current.open) dialogo.current.showModal();
    if (!abierto && dialogo.current.open) dialogo.current.close();
  }, [abierto]);

  useEffect(() => {
    if (abierto) texto.current?.focus({ preventScroll: true });
  }, [abierto, paso]);

  const minutos = minutosDelPaso(pasos[paso]);
  const actual = relojes[paso];
  const esUltimo = paso === pasos.length - 1;
  const deOtrosPasos = Object.entries(relojes).filter(([n, r]) => Number(n) !== paso && (r.fin || r.resta === 0));

  const avanzar = () => {
    if (!esUltimo) return setPaso(paso + 1);
    reiniciar();
    setPaso(0);
    alTerminar();
  };

  const conFlechas = (evento) => {
    if (evento.key === "ArrowRight" && !esUltimo) setPaso(paso + 1);
    if (evento.key === "ArrowLeft" && paso > 0) setPaso(paso - 1);
  };

  return (
    <dialog
      ref={dialogo}
      aria-label={`Cocinar ${titulo}`}
      onKeyDown={conFlechas}
      onCancel={(evento) => { evento.preventDefault(); alCerrar(); }}
      className="m-0 hidden h-full max-h-none w-full max-w-none flex-col overflow-y-auto border-0 bg-azul p-0 text-white open:flex"
    >
      <header className="flex items-center justify-between gap-4 px-[max(5vw,1rem)] py-3">
        <p lang={idioma} className="truncate font-bold">{titulo}</p>
        <button type="button" onClick={alCerrar} className="enlace min-h-[2.75rem] px-3">Salir</button>
      </header>

      <ol aria-hidden="true" className="flex gap-1.5 px-[max(5vw,1rem)]">
        {pasos.map((_, i) => <li key={i} className={`h-2 flex-1 rounded-full ${i < paso ? "bg-white" : i === paso ? "bg-yema" : "bg-noche"}`} />)}
      </ol>

      {deOtrosPasos.length > 0 && (
        <ul className="flex flex-wrap gap-2 px-[max(5vw,1rem)] pt-3">
          {deOtrosPasos.map(([n, r]) => (
            <li key={n}>
              <button type="button" onClick={() => setPaso(Number(n))} className={`min-h-[2.75rem] rounded-control px-4 font-semibold tabular-nums ${r.resta === 0 ? "bg-yema text-tinta" : "bg-noche"}`}>
                {r.resta === 0 ? `Paso ${Number(n) + 1}: listo` : `Paso ${Number(n) + 1}: ${reloj(r.resta)}`}
              </button>
            </li>
          ))}
        </ul>
      )}
      <p role="status" className="sr-only">{Object.entries(relojes).filter(([, r]) => r.resta === 0).map(([n]) => `Terminó el tiempo del paso ${Number(n) + 1}.`).join(" ")}</p>

      <div className="flex max-w-[68rem] flex-1 flex-col justify-center px-[max(5vw,1rem)] py-5">
        <p className="text-niebla">Paso {paso + 1} de {pasos.length}</p>
        <p ref={texto} lang={idioma} tabIndex={-1} data-foco className="mt-2 text-pretty text-[clamp(1.8rem,4.6vw,3.6rem)] font-semibold leading-[1.16] [overflow-wrap:anywhere]">{pasos[paso]}</p>
        {minutos && (
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span role="timer" aria-live="off" className={`text-[3.25rem] font-bold leading-none tabular-nums ${actual?.resta === 0 ? "text-yema" : ""}`}>
              {actual?.resta === 0 ? "Listo" : reloj(actual?.resta ?? minutos * 60)}
            </span>
            <button type="button" onClick={() => alternar(paso, minutos)} className={`${claseBoton} min-h-[3.75rem] bg-white px-7 text-tinta`}>{textoReloj(actual, minutos)}</button>
          </div>
        )}
      </div>

      <details className="px-[max(5vw,1rem)]">
        <summary className="cursor-pointer py-3 font-semibold">Ingredientes</summary>
        <ul lang={idioma} className="max-w-2xl gap-8 pb-3 sm:columns-2">{ingredientes.map((ingrediente, i) => <li key={i}>{ingrediente}</li>)}</ul>
      </details>
      <footer className="flex gap-3 px-[max(5vw,1rem)] pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-2">
        <button type="button" disabled={paso === 0} onClick={() => setPaso(paso - 1)} className={`${claseBoton} min-h-[4.75rem] flex-1 bg-noche text-pieza`}>Anterior</button>
        <button type="button" onClick={avanzar} className={`${claseBoton} min-h-[4.75rem] flex-[2] bg-yema text-pieza text-tinta`}>{esUltimo ? "Terminar" : "Siguiente"}</button>
      </footer>
    </dialog>
  );
}
