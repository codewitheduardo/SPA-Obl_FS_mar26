import { lazy, Suspense, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api.js";
import Boton from "../components/Boton.jsx";
import EstadoVacio from "../components/EstadoVacio.jsx";
import MensajeError from "../components/MensajeError.jsx";
import FotoReceta from "../components/recetas/FotoReceta.jsx";
import Pasos from "../components/recetas/Pasos.jsx";
import { useFavoritos } from "../hooks/listas.js";
import { useFavorito } from "../hooks/useFavorito.jsx";
import { usePedido } from "../hooks/usePedido.js";
import { useTitulo } from "../hooks/useTitulo.js";
import { extraerMeals, prepararMeal } from "../utils/mealdb.js";

const ModoCocina = lazy(() => import("../components/cocina/ModoCocina.jsx"));

const pedirMeal = async (id) => prepararMeal(extraerMeals(await api.get(`/recetas-externas/${id}`))[0]);

function Detalle({ meal }) {
  const { listo } = useFavoritos();
  const { guardado, cargando, alternar } = useFavorito(meal.id);
  const [cocina, setCocina] = useState("cerrada"); // cerrada | abierta | en pausa
  const origen = [meal.categoria, meal.cocina].filter(Boolean).join(", ");
  const cocinar = <Boton type="button" icono="olla" onClick={() => setCocina("abierta")}>{cocina === "en pausa" ? "Seguir cocinando" : "Empezar a cocinar"}</Boton>;

  return (
    <>
      <article>
        <div className="grid lg:grid-cols-2">
          <FotoReceta receta={meal} prioridad className="h-[17rem] lg:h-auto lg:min-h-[min(64vh,35rem)]" />
          <div className="self-center px-orilla py-6 lg:py-12 lg:pl-[4vw]">
            <h1 tabIndex={-1} lang="en" className="text-balance text-titulo">{meal.nombre}</h1>
            {origen && <p className="mt-4 font-semibold">{origen}</p>}
            <p className="mt-1 text-gris">Receta en inglés, de TheMealDB.</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {meal.pasos.length > 0 && cocinar}
              <Boton type="button" icono="corazon" variante="outline" cargando={cargando} disabled={!listo} onClick={alternar}>{guardado ? "Quitar de favoritos" : "Guardar en favoritos"}</Boton>
            </div>
            <p className="mt-3 flex flex-wrap gap-x-6">
              {meal.video && <a href={meal.video} target="_blank" rel="noreferrer" className="enlace inline-flex min-h-[2.75rem] items-center">Ver el video en YouTube</a>}
              {meal.fuente && <a href={meal.fuente} target="_blank" rel="noreferrer" className="enlace inline-flex min-h-[2.75rem] items-center">Ver la receta original</a>}
            </p>
          </div>
        </div>
        <section aria-labelledby="ingredientes" className="bg-azul px-orilla py-8 text-white">
          <h2 id="ingredientes" className="text-seccion">Ingredientes</h2>
          <ul lang="en" className="mt-4 max-w-4xl gap-10 text-guia sm:columns-2">{meal.ingredientes.map((texto, i) => <li key={i} className="break-inside-avoid border-b-2 border-noche py-2">{texto}</li>)}</ul>
        </section>
        <Pasos pasos={meal.pasos} idioma="en" />
      </article>
      {cocina !== "cerrada" && (
        <Suspense fallback={null}>
          <ModoCocina titulo={meal.nombre} pasos={meal.pasos} ingredientes={meal.ingredientes} idioma="en" abierto={cocina === "abierta"} alCerrar={() => setCocina("en pausa")} alTerminar={() => setCocina("cerrada")} />
        </Suspense>
      )}
    </>
  );
}

export default function DetalleRecetaExterna() {
  const { id } = useParams();
  const { datos: meal, error, recargar } = usePedido(pedirMeal, id);
  useTitulo(meal?.nombre ?? "Receta del mundo");

  if (meal) return <Detalle key={id} meal={meal} />;
  if (!error) return <p role="status" className="px-orilla py-10 text-destacado">Abriendo la receta...</p>;

  return (
    <div className="px-orilla">
      {error.estado === 404 ? (
        <EstadoVacio principal titulo="No encontramos esa receta" texto="Puede que ya no esté en TheMealDB."><Boton to="/recetas-externas">Ver recetas del mundo</Boton></EstadoVacio>
      ) : (
        <div className="py-10"><MensajeError mensaje={error.message} alReintentar={recargar} /></div>
      )}
    </div>
  );
}
