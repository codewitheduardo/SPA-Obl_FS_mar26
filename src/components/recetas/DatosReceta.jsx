import { nombreDificultad, porciones } from "../../utils/formateadores.js";
import { duracion } from "../../utils/tiempo.js";
import Icono from "../Icono.jsx";

export default function DatosReceta({ receta }) {
  const dato = (icono, texto) => texto && <li className="flex items-center gap-2">{icono}{texto}</li>;

  return (
    <ul aria-label="Datos de la receta" className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
      {dato(<Icono nombre="reloj" className="h-6 w-6 text-azul" />, duracion(receta.tiempoPreparacion))}
      {dato(<Icono nombre="cubiertos" className="h-6 w-6 text-azul" />, porciones(receta.porciones))}
      {dato(<Icono nombre="gorro" className="h-6 w-6 text-azul" />, receta.dificultad && `Dificultad ${nombreDificultad(receta.dificultad)}`)}
    </ul>
  );
}
