import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import EstadoVacio from "../components/EstadoVacio.jsx";
import Icono from "../components/Icono.jsx";
import MensajeError from "../components/MensajeError.jsx";
import Mesada from "../components/mesada/Mesada.jsx";
import FilaReceta from "../components/recetas/FilaReceta.jsx";
import { useRecetas } from "../hooks/listas.js";
import { useTitulo } from "../hooks/useTitulo.js";
import { nombreDeClave, ordenarPorMesada } from "../utils/despensa.js";
import { obtenerIdReceta } from "../utils/recetas.js";

const CUANTAS = 4;

const resumen = ({ claves, sirven }) => {
  if (claves.length === 0) return "Empezá por lo que tengas más a mano";
  if (sirven.length === 0) return "Todavía no hay recetas con eso";
  const listas = sirven.filter(({ faltan }) => faltan.length === 0).length;
  if (listas === 0) return sirven[0].faltan.length === 1 ? "Estás a un ingrediente de cocinar" : "Esto es lo más cerca que estás";
  return `Con eso ya podés hacer ${listas} ${listas === 1 ? "receta" : "recetas"}`;
};

const Esqueleto = () => (
  <div>
    <p role="status" className="text-destacado">Buscando recetas...</p>
    <div aria-hidden="true">
      <div className="mt-5 aspect-[2] rounded-foto bg-azulejo" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="mt-6 grid grid-cols-[6.5rem_1fr] items-center gap-4 sm:grid-cols-[8.25rem_1fr]">
          <div className="aspect-[1.25] rounded-control bg-azulejo" />
          <div className="h-5 w-3/5 rounded-full bg-azulejo" />
        </div>
      ))}
    </div>
  </div>
);

export default function Inicio() {
  useTitulo("");
  const { claves, propia } = useSelector((state) => state.mesada);
  const { items: recetas, cargando, error, listo, recargar } = useRecetas();
  const sirven = ordenarPorMesada(recetas, claves).filter(({ usa }) => usa > 0);
  const [primera, ...otras] = sirven.slice(0, CUANTAS);

  const titulo = resumen({ claves, sirven });

  return (
    <div className="grid flex-1 grid-cols-1 max-lg:content-start lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      <section aria-labelledby="titulo-inicio" className="flex flex-col bg-azul px-orilla pb-5 pt-5 text-white lg:pb-8 lg:pt-[3.5vw]">
        <h1 id="titulo-inicio" tabIndex={-1} className="text-portada">¿Qué tenés en casa?</h1>
        <p className="mt-2 max-w-[36ch] text-cuerpo text-niebla lg:mt-3 lg:text-guia">
          {propia ? "Poné tus ingredientes en la mesada y mirá qué podés cocinar." : "Pusimos lo más común. Sacá lo que no tengas, sumá lo demás y mirá qué podés cocinar."}
        </p>
        <Mesada />
      </section>

      <section aria-label="Qué podés cocinar" className="px-orilla pb-10 pt-6 lg:pl-[3vw] lg:pt-[3.5vw]">
        {cargando && <Esqueleto />}
        {error && <MensajeError mensaje={error} alReintentar={recargar} />}
        {listo && recetas.length === 0 && (
          <EstadoVacio titulo="Todavía no hay recetas publicadas" texto="Cuando alguien publique la primera, va a aparecer acá." />
        )}
        {recetas.length > 0 && (
          <>
            <h2 className="mb-5 text-balance text-seccion">{titulo}</h2>
            <p role="status" className="sr-only">{titulo}</p>
            {primera && <FilaReceta key={obtenerIdReceta(primera.receta)} comparada={primera} principal />}
            {otras.map((comparada) => <FilaReceta key={obtenerIdReceta(comparada.receta)} comparada={comparada} />)}
            <p className="mt-4"><Link to="/recetas" className="enlace inline-flex min-h-[2.75rem] items-center">Ver todas las recetas</Link></p>
            {claves.length > 0 && <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-foto bg-azulejo px-5 py-4">
              <p className="flex-1 basis-56">¿Nada te cierra? La IA puede inventar una receta con lo que pusiste en la mesada.</p>
              <Link to="/ia" state={{ ingredientes: claves.map((clave) => nombreDeClave(clave).toLowerCase()).join(", ") }} className="enlace inline-flex min-h-[2.75rem] items-center gap-2"><Icono nombre="idea" />Pedir una idea</Link>
            </div>}
          </>
        )}
      </section>
    </div>
  );
}
