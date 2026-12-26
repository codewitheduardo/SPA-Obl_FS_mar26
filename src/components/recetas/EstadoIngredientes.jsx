import { textoFaltan } from "../../utils/despensa.js";
import Icono from "../Icono.jsx";

export default function EstadoIngredientes({ faltan }) {
  return <p className={`flex items-center gap-1.5 text-nota font-semibold ${faltan.length ? "text-tinta" : "text-verde"}`}>{faltan.length === 0 && <Icono nombre="listo" className="h-4 w-4" />}{textoFaltan(faltan)}</p>;
}
