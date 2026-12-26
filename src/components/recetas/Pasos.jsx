import { minutosDelPaso } from "../../utils/tiempo.js";

export default function Pasos({ pasos, idioma }) {
  return (
    <section aria-labelledby="preparacion" className="max-w-[56rem] px-orilla pb-8 pt-[clamp(1.75rem,4vw,3.5rem)]">
      <h2 id="preparacion" className="text-seccion">Preparación</h2>
      {pasos.length > 0 && <p className="mt-1 text-gris">En el modo cocina ves los pasos de a uno, con la pantalla prendida{pasos.some(minutosDelPaso) && " y un temporizador para cada espera"}.</p>}
      <ol lang={idioma} className="mt-2">
        {pasos.map((paso, i) => (
          <li key={i} className="grid grid-cols-[2.4rem_minmax(0,1fr)] gap-3.5 py-4 text-guia sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:text-[1.3125rem]">
            <span aria-hidden="true" className="text-[2rem] font-bold leading-none text-azul sm:text-[2.625rem]">{i + 1}</span>
            <p className="[overflow-wrap:anywhere]">{paso}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
