import { Link } from "react-router-dom";
import { useFavoritos } from "../../hooks/listas.js";
import { prepararFavorito } from "../../utils/mealdb.js";
import MensajeError from "../MensajeError.jsx";
import GrillaMundo from "../mundo/GrillaMundo.jsx";

const CUANTOS = 4;

export default function CocinaLector() {
  const { items, listo, cargando, error, recargar } = useFavoritos();

  return (
    <section aria-labelledby="favoritos" className="mt-9">
      <h2 id="favoritos" className="text-seccion">Lo último que guardaste</h2>
      {cargando && <p role="status" className="mt-2 text-gris">Buscando tus favoritos...</p>}
      {error && <div className="mt-4"><MensajeError mensaje={error} alReintentar={recargar} /></div>}
      {listo && items.length === 0 && <p className="mt-2 max-w-prose">Todavía nada. En <Link to="/recetas-externas" className="enlace">recetas del mundo</Link> podés guardar las que quieras probar.</p>}
      {items.length > 0 && <GrillaMundo meals={items.slice(0, CUANTOS).map(prepararFavorito)} />}
      {items.length > CUANTOS && <p className="mt-4"><Link to="/favoritos" className="enlace inline-flex min-h-[2.75rem] items-center">Ver los {items.length} favoritos</Link></p>}
    </section>
  );
}
