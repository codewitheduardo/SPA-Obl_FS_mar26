import { useId, useLayoutEffect, useRef } from "react";
import { conservarFoco } from "../utils/foco.js";

// Ventana sobre la pantalla. El navegador retiene el foco adentro y lo devuelve al cerrar.
// Empieza en el elemento con `data-inicio` o, si no hay, en el primero.
export default function Dialogo({ titulo, alCerrar, children }) {
  const id = useId();
  const caja = useRef(null);

  // Antes de pintar y antes de quitarla: si ya no está en la página, no puede devolver el foco.
  useLayoutEffect(() => {
    const dialogo = caja.current;
    dialogo.showModal();
    dialogo.querySelector("[data-inicio]")?.focus();
    return () => {
      dialogo.close();
      conservarFoco();
    };
  }, []);

  return (
    <dialog ref={caja} aria-labelledby={id} onCancel={(evento) => { evento.preventDefault(); alCerrar(); }} className="m-auto w-[min(34rem,calc(100vw-2rem))] rounded-foto p-6 text-tinta backdrop:bg-noche/75 sm:p-8">
      <h2 id={id} className="text-balance text-seccion">{titulo}</h2>
      {children}
    </dialog>
  );
}
