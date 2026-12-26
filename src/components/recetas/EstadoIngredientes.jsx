import { textoFaltan } from "../../utils/despensa.js";

export default function EstadoIngredientes({ faltan }) {
  return <p className={`text-nota font-semibold ${faltan.length ? "text-tinta" : "text-verde"}`}>{textoFaltan(faltan)}</p>;
}
