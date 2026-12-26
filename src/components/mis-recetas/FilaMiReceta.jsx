import { Link } from "react-router-dom";
import { compartir } from "../../utils/compartir.js";
import { esRecetaBorrador, obtenerIdReceta } from "../../utils/recetas.js";
import { duracion } from "../../utils/tiempo.js";
import Icono from "../Icono.jsx";
import FotoReceta from "../recetas/FotoReceta.jsx";

const claseAccion = "enlace inline-flex min-h-[2.75rem] items-center gap-1.5";

export default function FilaMiReceta({ receta, alBorrar }) {
  const id = obtenerIdReceta(receta);
  const borrador = esRecetaBorrador(receta);
  const para = <span className="sr-only"> {receta.titulo}</span>;

  return (
    <li className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-start gap-4 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
      <FotoReceta receta={receta} ancho={320} className="aspect-[1.25] rounded-control" />
      <div>
        <h2 className="text-balance text-pieza [overflow-wrap:anywhere]"><Link to={`/recetas/${id}`} className="decoration-2 underline-offset-4 hover:underline">{receta.titulo}</Link></h2>
        <p className="mt-1 text-nota text-gris"><strong className={`font-semibold ${borrador ? "text-rojo" : "text-verde"}`}>{borrador ? "Borrador" : "Publicada"}</strong>, {duracion(receta.tiempoPreparacion)}{receta.categoriaId?.nombre && `, ${receta.categoriaId.nombre}`}</p>
        <div className="flex flex-wrap gap-x-5">
          <Link to={`/mis-recetas/${id}/editar`} className={claseAccion}><Icono nombre="lapiz" className="h-4 w-4" />Editar{para}</Link>
          {!borrador && <button type="button" onClick={() => compartir({ titulo: receta.titulo, url: `${window.location.origin}/recetas/${id}` })} className={claseAccion}><Icono nombre="compartir" className="h-4 w-4" />Compartir{para}</button>}
          <button type="button" onClick={alBorrar} className={claseAccion}><Icono nombre="basura" className="h-4 w-4" />Borrar{para}</button>
        </div>
      </div>
    </li>
  );
}
