import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { alternarIngrediente, vaciarMesada } from "../../features/mesadaSlice.js";
import { DESPENSA, nombreDeClave } from "../../utils/despensa.js";
import { conTransicion } from "../../utils/transicion.js";
import Dibujo from "../Dibujo.jsx";
import SumarIngrediente from "./SumarIngrediente.jsx";

const nombreTransicion = (clave) => ({ viewTransitionName: `ingrediente-${clave.replace(/[^a-z0-9]/gi, "_")}` });

// Arriba, lo que hay en casa. Abajo, el estante con lo que se puede sumar.
export default function Mesada() {
  const dispatch = useDispatch();
  const claves = useSelector((state) => state.mesada.claves);
  const caja = useRef(null);

  const alternar = (clave) => {
    const cambio = conTransicion(() => dispatch(alternarIngrediente(clave)));
    // El ingrediente cambia de lugar: el foco lo sigue.
    const enfocar = () => (caja.current?.querySelector(`[data-ingrediente="${CSS.escape(clave)}"]`) ?? caja.current?.querySelector("[data-ingrediente]"))?.focus({ preventScroll: true });
    if (cambio?.updateCallbackDone) cambio.updateCallbackDone.then(enfocar);
    else requestAnimationFrame(enfocar);
  };

  return (
    <div ref={caja} className="lg:mt-7">
      <div className="deslizable min-h-[7rem] items-end gap-1.5 pb-1 pt-2 lg:min-h-[8.25rem] lg:flex-wrap">
        {claves.length === 0 && <p className="self-center text-guia">La mesada está vacía. Sumá algo del estante.</p>}
        {claves.map((clave) => (
          <button key={clave} type="button" data-ingrediente={clave} aria-label={`Sacar ${nombreDeClave(clave)}`} style={nombreTransicion(clave)} onClick={() => alternar(clave)} className="group w-20 shrink-0 rounded-control text-center text-[0.9375rem] font-semibold lg:w-[clamp(5.5rem,8.4vw,8.5rem)]">
            <Dibujo clave={clave} className="mx-auto h-auto w-[84%] drop-shadow-[0_7px_0_rgb(8_20_74/0.5)]" />
            <span className="block truncate px-0.5 pb-1.5 pt-2.5 group-hover:line-through">{nombreDeClave(clave)}</span>
          </button>
        ))}
      </div>

      <div className="border-t-[10px] border-white pt-4">
        <ul aria-label="Ingredientes para sumar" className="deslizable gap-2 py-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
          {DESPENSA.filter(({ clave }) => !claves.includes(clave)).map(({ clave, nombre }) => (
            <li key={clave} className="shrink-0">
              <button type="button" data-ingrediente={clave} aria-label={`Sumar ${nombre}`} style={nombreTransicion(clave)} onClick={() => alternar(clave)} className="flex min-h-[2.875rem] items-center gap-2 rounded-control bg-noche py-1 pl-2 pr-3.5 text-nota font-semibold hover:bg-[#091a59]">
                <Dibujo clave={clave} />
                {nombre}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
          <SumarIngrediente claves={claves} alSumar={alternar} />
          {claves.length > 0 && <button type="button" onClick={() => dispatch(vaciarMesada())} className="enlace min-h-[3rem] sm:mt-[1.8rem]">Vaciar la mesada</button>}
        </div>
      </div>
    </div>
  );
}
