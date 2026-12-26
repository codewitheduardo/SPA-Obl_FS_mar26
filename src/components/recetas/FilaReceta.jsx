import { Link } from "react-router-dom";
import { porciones } from "../../utils/formateadores.js";
import { obtenerIdReceta } from "../../utils/recetas.js";
import { duracion } from "../../utils/tiempo.js";
import Icono from "../Icono.jsx";
import EstadoIngredientes from "./EstadoIngredientes.jsx";
import FotoReceta from "./FotoReceta.jsx";

// Resultado de la portada. El primero va grande: es la respuesta.
export default function FilaReceta({ comparada, principal = false }) {
  const { receta, faltan } = comparada;

  return (
    <Link
      to={`/recetas/${obtenerIdReceta(receta)}`}
      className={`group grid items-center rounded-foto ${principal ? "gap-3.5 pb-3" : "grid-cols-[6.5rem_minmax(0,1fr)] gap-4 py-3 sm:grid-cols-[8.25rem_minmax(0,1fr)]"}`}
    >
      <FotoReceta receta={receta} ancho={principal ? 960 : 320} prioridad={principal} className={principal ? "aspect-[2] rounded-foto" : "aspect-[1.25] rounded-control"} />
      <div>
        <h3 className={`text-balance decoration-2 underline-offset-4 group-hover:underline ${principal ? "text-destacado" : "text-pieza"}`}>{receta.titulo}</h3>
        <div className="mt-1.5"><EstadoIngredientes faltan={faltan} /></div>
        <p className="mt-0.5 flex items-center gap-1.5 text-nota text-gris"><Icono nombre="reloj" className="h-4 w-4" />{duracion(receta.tiempoPreparacion)}, {porciones(receta.porciones)}</p>
      </div>
    </Link>
  );
}
