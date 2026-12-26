import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/api.js";
import { useMisRecetas } from "../../hooks/listas.js";
import { formatearFecha } from "../../utils/formateadores.js";
import { esRecetaBorrador, obtenerId, obtenerIdReceta } from "../../utils/recetas.js";
import { mejorRecibidas, porCategoria, ultimosComentarios } from "../../utils/resumen.js";
import AvatarUsuario from "../AvatarUsuario.jsx";
import Boton from "../Boton.jsx";
import EstadoVacio from "../EstadoVacio.jsx";
import MensajeError from "../MensajeError.jsx";
import { Estrellas } from "../recetas/Estrellas.jsx";
import FotoReceta from "../recetas/FotoReceta.jsx";

const Barras = lazy(() => import("./Barras.jsx"));

const Grafico = ({ id, titulo, texto, datos, maximo }) => (
  <section aria-labelledby={id}>
    <h2 id={id} className="text-seccion">{titulo}</h2>
    <p className="mb-3 mt-1 text-gris">{texto}</p>
    <Suspense fallback={<div aria-hidden="true" style={{ height: datos.length * 42 + 12 }} />}><Barras datos={datos} maximo={maximo} /></Suspense>
  </section>
);

export default function CocinaChef() {
  const { items: recetas, cargando, error, recargar } = useMisRecetas();
  const [comentarios, setComentarios] = useState({ de: null, opiniones: {}, falla: false });
  const publicadas = useMemo(() => recetas.filter((receta) => !esRecetaBorrador(receta)), [recetas]);
  const borradores = recetas.filter(esRecetaBorrador);
  const ids = publicadas.map(obtenerIdReceta).join(",");

  useEffect(() => {
    let vigente = true;
    const lista = ids.split(",").filter(Boolean);
    Promise.allSettled(lista.map((id) => api.get(`/recetas/${id}/comentarios`, { params: { limit: 5 } }))).then((respuestas) => {
      if (!vigente) return;
      const opiniones = Object.fromEntries(respuestas.flatMap(({ status, value }, i) => (status === "fulfilled" ? [[lista[i], value.data.data]] : [])));
      setComentarios({ de: ids, opiniones, falla: respuestas.some(({ status }) => status === "rejected") });
    });
    return () => { vigente = false; };
  }, [ids]);

  const { opiniones, falla } = comentarios;
  const gustan = useMemo(() => mejorRecibidas(publicadas, opiniones), [publicadas, opiniones]);
  const tipos = useMemo(() => porCategoria(recetas), [recetas]);
  const ultimos = ultimosComentarios(publicadas, opiniones, 4);

  if (error) return <div className="mt-8"><MensajeError mensaje={error} alReintentar={recargar} /></div>;
  if (cargando) return <p role="status" className="mt-8 text-guia text-gris">Buscando tus recetas...</p>;
  if (recetas.length === 0) {
    return (
      <EstadoVacio titulo="Tu primera receta va acá" texto="Escribí esa que hacés de memoria. Después vas a ver qué opinan quienes la cocinan.">
        <Boton icono="lapiz" to="/mis-recetas/nueva">Escribir una receta</Boton>
      </EstadoVacio>
    );
  }

  return (
    <div className="mt-9 grid grid-cols-1 gap-x-[5vw] gap-y-11 lg:grid-cols-2">
      {borradores.length > 0 && (
        <section aria-labelledby="borradores" className="lg:col-span-2">
          <h2 id="borradores" className="text-seccion">Para terminar</h2>
          <ul className="deslizable mt-4 gap-5 py-1.5 sm:flex-wrap">
            {borradores.slice(0, 4).map((receta) => (
              <li key={obtenerIdReceta(receta)} className="w-[13.5rem] shrink-0">
                <Link to={`/mis-recetas/${obtenerIdReceta(receta)}/editar`} className="group block rounded-foto">
                  <FotoReceta receta={receta} ancho={480} className="mb-2 aspect-[1.6] rounded-foto" />
                  <h3 className="text-balance text-pieza decoration-2 underline-offset-4 [overflow-wrap:anywhere] group-hover:underline">{receta.titulo}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="ultimos" className="lg:row-span-2">
        <h2 id="ultimos" className="text-seccion">Lo que te dijeron</h2>
        {comentarios.de !== ids && <p role="status" className="mt-2 text-gris">Buscando comentarios...</p>}
        {comentarios.de === ids && falla && <p role="alert" className="mt-2 font-semibold text-rojo">No pudimos traer todos los comentarios. Volvé a entrar en un rato.</p>}
        {comentarios.de === ids && !falla && ultimos.length === 0 && <p className="mt-2 max-w-prose text-gris">Todavía nadie comentó tus recetas. Compartí el enlace de una con quien la vaya a cocinar.</p>}
        <ul className="divide-y-2 divide-azulejo">
          {ultimos.map((comentario) => (
            <li key={obtenerId(comentario)} className="flex gap-3 py-4">
              <AvatarUsuario foto={comentario.usuario?.foto} nombre={comentario.usuario?.nombre} />
              <div className="min-w-0">
                <p><strong>{comentario.usuario?.nombre ?? "Alguien que ya no tiene cuenta"}</strong> en <Link to={`/recetas/${obtenerIdReceta(comentario.receta)}#comentarios`} className="enlace">{comentario.receta.titulo}</Link></p>
                <p className="flex flex-wrap items-center gap-x-2 text-nota text-gris"><Estrellas valor={comentario.valoracion} />{formatearFecha(comentario.createdAt)}</p>
                <p className="mt-1 [overflow-wrap:anywhere]">{comentario.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {gustan.length > 1 && <Grafico id="gustan" titulo="Cuál gusta más" texto="Promedio de estrellas, sobre 5." datos={gustan} maximo={5} />}
      {tipos.length > 1 && <Grafico id="tipos" titulo="Qué cocinás" texto="Cantidad de recetas en cada categoría." datos={tipos} />}
    </div>
  );
}
