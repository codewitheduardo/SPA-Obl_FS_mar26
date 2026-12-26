import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import api from "../api/api.js";
import Boton from "../components/Boton.jsx";
import EstadoVacio from "../components/EstadoVacio.jsx";
import MensajeError from "../components/MensajeError.jsx";
import FotoReceta from "../components/recetas/FotoReceta.jsx";
import MesadaReceta from "../components/recetas/MesadaReceta.jsx";
import { guardarRecetaSeleccionada } from "../features/recetasSlice.js";
import { useTitulo } from "../hooks/useTitulo.js";
import { compartir } from "../utils/compartir.js";
import { nombreDificultad, porciones } from "../utils/formateadores.js";
import { esRecetaBorrador, obtenerIdReceta } from "../utils/recetas.js";
import { duracion, minutosDelPaso } from "../utils/tiempo.js";

const ComentariosReceta = lazy(() => import("../components/recetas/ComentariosReceta.jsx"));
const ModoCocina = lazy(() => import("../components/cocina/ModoCocina.jsx"));

const Esqueleto = () => (
  <div className="grid lg:grid-cols-2">
    <div aria-hidden="true" className="h-[17rem] bg-azulejo lg:h-[min(64vh,35rem)]" />
    <p role="status" className="px-orilla py-8 text-destacado">Abriendo la receta...</p>
  </div>
);

export default function DetalleReceta() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const guardada = useSelector(({ recetas }) => [recetas.recetaSeleccionada, ...recetas.items].find((r) => r && obtenerIdReceta(r) === id));
  const [error, setError] = useState(null);
  const [cocina, setCocina] = useState("cerrada"); // cerrada | abierta | en pausa
  useTitulo(guardada?.titulo ?? "Receta");

  const cargar = useCallback(async () => {
    setError(null);
    try {
      const { data } = await api.get(`/recetas/${id}`);
      dispatch(guardarRecetaSeleccionada(data.data));
    } catch (errorApi) {
      setError(errorApi);
    }
  }, [dispatch, id]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- pedir la receta es sincronizar con la API
    cargar();
  }, [cargar]);

  if (!guardada) {
    if (!error) return <Esqueleto />;
    const noEsta = [400, 403, 404].includes(error.estado);
    return (
      <div className="px-orilla">
        {noEsta ? (
          <EstadoVacio principal titulo="Esta receta no está disponible" texto="Puede que la hayan borrado o que todavía sea un borrador.">
            <Boton to="/recetas">Ver todas las recetas</Boton>
          </EstadoVacio>
        ) : (
          <div className="py-10"><MensajeError mensaje={error.message} alReintentar={cargar} /></div>
        )}
      </div>
    );
  }

  const receta = guardada;
  const pasos = [receta.pasos ?? []].flat().filter(Boolean);
  const ingredientes = [receta.ingredientes ?? []].flat().filter(Boolean);
  const borrador = esRecetaBorrador(receta);
  const cocinar = () => setCocina("abierta");
  const textoCocinar = cocina === "en pausa" ? "Seguir cocinando" : "Empezar a cocinar";
  const datos = [duracion(receta.tiempoPreparacion), porciones(receta.porciones), nombreDificultad(receta.dificultad)].filter(Boolean).join(", ");

  return (
    <>
      <article>
        <div className="grid lg:grid-cols-2">
          <FotoReceta receta={receta} alt={receta.titulo} ancho={1200} prioridad claseDibujo="w-[24%]" className="h-[17rem] lg:h-auto lg:min-h-[min(64vh,35rem)]" />
          <div className="self-center px-orilla py-6 lg:py-12 lg:pl-[4vw]">
            {borrador && <p className="mb-3 font-semibold text-rojo">Borrador: solo la ves vos.</p>}
            <h1 tabIndex={-1} className="text-balance text-titulo [overflow-wrap:anywhere]">{receta.titulo}</h1>
            <p className="mt-4 max-w-[38ch] text-[1.25rem] leading-snug">{receta.descripcion}</p>
            <p className="mt-4 font-semibold">{datos}</p>
            <p className="mt-1 text-gris">
              {receta.usuarioId?.nombre && `Receta de ${receta.usuarioId.nombre}`}
              {receta.usuarioId?.nombre && receta.categoriaId?.nombre && ", en "}
              {receta.categoriaId?.nombre && <Link className="enlace" to={`/recetas?categoria=${encodeURIComponent(receta.categoriaId.nombre)}`}>{receta.categoriaId.nombre}</Link>}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {pasos.length > 0 && <Boton type="button" onClick={cocinar} className="hidden min-h-[3.25rem] text-[1.125rem] lg:inline-flex">{textoCocinar}</Boton>}
              {!borrador && <Boton type="button" variante="outline" onClick={() => compartir({ titulo: receta.titulo, url: window.location.href.split("#")[0] })}>Compartir</Boton>}
            </div>
          </div>
        </div>

        <MesadaReceta receta={receta} />

        <section aria-labelledby="preparacion" className="max-w-[56rem] px-orilla pb-8 pt-[clamp(1.75rem,4vw,3.5rem)]">
          <h2 id="preparacion" className="text-seccion">Preparación</h2>
          {pasos.length > 0 && <p className="mt-1 text-gris">En el modo cocina ves los pasos de a uno, con la pantalla prendida{pasos.some(minutosDelPaso) && " y un temporizador para cada espera"}.</p>}
          <ol className="mt-2">
            {pasos.map((paso, i) => (
              <li key={i} className="grid grid-cols-[2.4rem_minmax(0,1fr)] gap-3.5 py-4 text-guia sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:text-[1.3125rem]">
                <span aria-hidden="true" className="text-[2rem] font-bold leading-none text-azul sm:text-[2.625rem]">{i + 1}</span>
                <p className="[overflow-wrap:anywhere]">{paso}</p>
              </li>
            ))}
          </ol>
        </section>

        <Suspense fallback={<p role="status" className="px-orilla pb-10 text-gris">Cargando comentarios...</p>}>
          <ComentariosReceta recetaId={id} />
        </Suspense>

        {pasos.length > 0 && (
          <div className="sticky bottom-0 z-10 border-t-2 border-azulejo bg-white px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2.5 lg:hidden">
            <Boton type="button" onClick={cocinar} className="min-h-[3.75rem] w-full text-[1.125rem]">{textoCocinar}</Boton>
          </div>
        )}
      </article>

      {cocina !== "cerrada" && (
        <Suspense fallback={null}>
          <ModoCocina key={id} titulo={receta.titulo} pasos={pasos} ingredientes={ingredientes} abierto={cocina === "abierta"} alCerrar={() => setCocina("en pausa")} alTerminar={() => setCocina("cerrada")} />
        </Suspense>
      )}
    </>
  );
}
