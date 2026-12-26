import Boton from "../components/Boton.jsx";
import EstadoVacio from "../components/EstadoVacio.jsx";
import MensajeError from "../components/MensajeError.jsx";
import Pagina from "../components/Pagina.jsx";
import GrillaMundo, { EsqueletoMundo } from "../components/mundo/GrillaMundo.jsx";
import { useFavoritos } from "../hooks/listas.js";
import { prepararFavorito } from "../utils/mealdb.js";

export default function Favoritos() {
  const { items, listo, cargando, error, recargar } = useFavoritos();

  return (
    <Pagina titulo="Favoritos" texto="Las recetas del mundo que guardaste." accion={items.length > 0 && <Boton to="/recetas-externas" variante="outline">Buscar más</Boton>}>
      {cargando && <><p role="status" className="mt-8 text-guia text-gris">Buscando tus favoritos...</p><EsqueletoMundo /></>}
      {error && <div className="mt-8"><MensajeError mensaje={error} alReintentar={recargar} /></div>}
      {listo && items.length === 0 && (
        <EstadoVacio titulo="Todavía no guardaste ninguna" texto="Cuando una receta del mundo te tiente, tocá «Guardar» y la vas a encontrar acá.">
          <Boton to="/recetas-externas">Ver recetas del mundo</Boton>
        </EstadoVacio>
      )}
      {items.length > 0 && <GrillaMundo titulo="h2" meals={items.map(prepararFavorito)} />}
    </Pagina>
  );
}
