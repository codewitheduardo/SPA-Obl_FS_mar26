import { Link } from "react-router-dom";
import { obtenerIdReceta } from "../../utils/recetas.js";
import { duracion } from "../../utils/tiempo.js";
import Icono from "../Icono.jsx";
import EstadoIngredientes from "./EstadoIngredientes.jsx";
import FotoReceta from "./FotoReceta.jsx";

export default function PiezaReceta({ comparada, tamano = "media" }) {
  const { receta, faltan } = comparada;

  return (
    <Link to={`/recetas/${obtenerIdReceta(receta)}`} className="group block rounded-foto">
      <FotoReceta receta={receta} ancho={tamano === "grande" ? 800 : 480} className={`mb-3 rounded-foto ${tamano === "chica" ? "aspect-[2]" : "aspect-[1.4]"}`} />
      <h3 className={`text-balance decoration-2 underline-offset-4 group-hover:underline ${tamano === "grande" ? "text-seccion" : "text-pieza max-sm:text-[1.125rem]"}`}>{receta.titulo}</h3>
      {faltan.length > 0 && <div className="mt-1"><EstadoIngredientes faltan={faltan} /></div>}
      <p className="mt-0.5 flex items-center gap-1.5 text-nota text-gris"><Icono nombre="reloj" className="h-4 w-4" />{duracion(receta.tiempoPreparacion)}</p>
    </Link>
  );
}
