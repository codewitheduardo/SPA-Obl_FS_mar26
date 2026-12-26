import { useDispatch, useSelector } from "react-redux";
import { alternarIngrediente } from "../../features/mesadaSlice.js";
import { comparar, enPalabras, leerIngredientes } from "../../utils/despensa.js";
import { copiar } from "../../utils/compartir.js";
import Dibujo from "../Dibujo.jsx";
import Icono from "../Icono.jsx";

const resumen = ({ principales, faltan, usa }) => {
  if (faltan.length === 0) return "Tenés todo. Solo queda cocinar.";
  const nombres = enPalabras(faltan.map(({ nombre }) => nombre));
  return `Tenés ${usa} de ${principales.length} ingredientes principales. Te falta${faltan.length > 1 ? "n" : ""} ${nombres}.`;
};

// Los ingredientes de la receta puestos en la mesada: lo que falta se ve apagado y se puede marcar.
export default function MesadaReceta({ receta }) {
  const dispatch = useDispatch();
  const claves = useSelector((state) => state.mesada.claves);
  const comparada = comparar(receta, claves);
  const ingredientes = leerIngredientes(receta, claves);
  const principales = ingredientes.filter(({ tipo }) => tipo !== "basico");
  const basicos = ingredientes.filter(({ tipo }) => tipo === "basico");

  // Un ingrediente sumado a mano puede cubrir a otro con un nombre más largo.
  const claveEnMesada = (ingrediente) =>
    claves.find((clave) => clave === ingrediente.clave) ??
    claves.find((clave) => comparar({ ingredientes: [ingrediente.texto] }, [clave]).faltan.length === 0) ??
    ingrediente.clave;

  return (
    <section aria-labelledby="en-la-mesada" className="bg-azul px-orilla pb-9 pt-7 text-white">
      <h2 id="en-la-mesada" className="text-seccion">En la mesada</h2>
      <p role="status" className="mb-5 mt-1 text-niebla">{resumen(comparada)}</p>
      <ul className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))]">
        {principales.map((ingrediente, i) => (
          <li key={i}>
            <button
              type="button"
              aria-pressed={ingrediente.tengo}
              onClick={() => dispatch(alternarIngrediente(claveEnMesada(ingrediente)))}
              className="group w-full rounded-control text-left text-[0.9375rem] font-semibold leading-tight sm:text-cuerpo"
            >
              <Dibujo clave={ingrediente.clave} className={`mb-2 h-[3.75rem] w-[3.75rem] transition-opacity sm:h-[4.75rem] sm:w-[4.75rem] ${ingrediente.tengo ? "drop-shadow-[0_6px_0_rgb(8_20_74/0.5)]" : "opacity-40 group-hover:opacity-75"}`} />
              <span className="block [overflow-wrap:anywhere]">{ingrediente.texto}</span>
              <span className={`mt-0.5 block text-nota ${ingrediente.tengo ? "text-niebla" : "text-yema"}`}>{ingrediente.tengo ? "Lo tenés" : "Falta"}</span>
            </button>
          </li>
        ))}
      </ul>
      {basicos.length > 0 && <p className="mt-6 max-w-prose"><strong className="font-semibold">Además:</strong> {enPalabras(basicos.map(({ texto }) => texto.charAt(0).toLowerCase() + texto.slice(1)))}.</p>}
      {comparada.faltan.length > 0 && (
        <button type="button" className="mt-6 inline-flex min-h-[3rem] items-center gap-2 rounded-control bg-noche px-5 font-bold hover:bg-[#091a59]" onClick={() => copiar(comparada.faltan.map(({ texto }) => texto).join("\n"), "Lista copiada")}><Icono nombre="copiar" />Copiar lo que falta</button>
      )}
    </section>
  );
}
