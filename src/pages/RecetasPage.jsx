import { useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import Boton from "../components/Boton.jsx";
import CampoTexto from "../components/CampoTexto.jsx";
import Dibujo from "../components/Dibujo.jsx";
import EstadoVacio from "../components/EstadoVacio.jsx";
import MensajeError from "../components/MensajeError.jsx";
import Selector from "../components/Selector.jsx";
import PiezaReceta from "../components/recetas/PiezaReceta.jsx";
import { useRecetas } from "../hooks/listas.js";
import { useTitulo } from "../hooks/useTitulo.js";
import { nombreDeClave, ordenarPorMesada } from "../utils/despensa.js";
import { filtrarRecetas, obtenerIdReceta } from "../utils/recetas.js";

const TIEMPOS = [["20", "Hasta 20 min"], ["45", "Hasta 45 min"], ["90", "Hasta 1 h 30"]];

const Esqueleto = () => (
  <div className="mt-10">
    <p role="status" className="text-seccion">Buscando recetas...</p>
    <div aria-hidden="true" className="mt-4 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-[repeat(auto-fill,minmax(14.5rem,1fr))] sm:gap-x-6">
      {[0, 1, 2, 3].map((i) => <div key={i} className="aspect-[1.4] rounded-foto bg-azulejo" />)}
    </div>
  </div>
);

export default function Recetas() {
  useTitulo("Recetas");
  const [parametros, setParametros] = useSearchParams();
  const claves = useSelector((state) => state.mesada.claves);
  const { items: recetas, cargando, error, listo, recargar } = useRecetas();

  // Los filtros viven en la dirección: se pueden compartir y el botón Atrás los respeta.
  const filtros = { buscar: parametros.get("buscar") ?? "", tiempo: parametros.get("tiempo") ?? "", categoria: parametros.get("categoria") ?? "" };
  const cambiar = (nombre) => (evento) => {
    const nuevos = new URLSearchParams(parametros);
    if (evento.target.value) nuevos.set(nombre, evento.target.value);
    else nuevos.delete(nombre);
    setParametros(nuevos, { replace: true, preventScrollReset: true });
  };

  const categorias = [...new Set(recetas.map(({ categoriaId }) => categoriaId?.nombre).filter(Boolean))].sort((a, b) => a.localeCompare(b, "es"));
  const visibles = ordenarPorMesada(filtrarRecetas(recetas, filtros), claves);
  const grupos = [
    { titulo: "Tenés todo", tamano: "grande", recetas: visibles.filter(({ faltan }) => faltan.length === 0) },
    { titulo: "Te falta una cosa", tamano: "media", recetas: visibles.filter(({ faltan }) => faltan.length === 1) },
    { titulo: "Hay que ir a comprar", tamano: "chica", recetas: visibles.filter(({ faltan }) => faltan.length > 1) },
  ].filter((grupo) => grupo.recetas.length > 0);

  return (
    <div className="px-orilla pb-16 pt-[clamp(1.5rem,4vw,3.5rem)]">
      <h1 tabIndex={-1} className="text-titulo">Todas las recetas</h1>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-guia">
        <p>{claves.length ? "Ordenadas según lo que tenés:" : "Contanos qué tenés y las ordenamos por lo que te falta."}</p>
        {claves.length > 0 && (
          <ul className="flex flex-wrap">
            {claves.map((clave) => (
              <li key={clave} title={nombreDeClave(clave)}><Dibujo clave={clave} className="h-9 w-9" /><span className="sr-only">{nombreDeClave(clave)}</span></li>
            ))}
          </ul>
        )}
        <Link to="/" className="enlace inline-flex min-h-[2.75rem] items-center">{claves.length ? "Cambiar ingredientes" : "Elegir ingredientes"}</Link>
      </div>

      <search className="mt-6 flex flex-wrap gap-3">
        <CampoTexto type="search" label="Buscar" placeholder="Tortilla, garbanzos, postre" className="flex-[1_1_100%] sm:flex-[1_1_17rem]" value={filtros.buscar} onChange={cambiar("buscar")} />
        <Selector label="Tiempo" className="flex-[1_1_8.5rem] sm:flex-[0_1_14rem]" value={filtros.tiempo} onChange={cambiar("tiempo")}>
          <option value="">El que sea</option>
          {TIEMPOS.map(([valor, texto]) => <option key={valor} value={valor}>{texto}</option>)}
        </Selector>
        <Selector label="Categoría" className="flex-[1_1_8.5rem] sm:flex-[0_1_14rem]" value={filtros.categoria} onChange={cambiar("categoria")}>
          <option value="">Todas</option>
          {[...new Set([...categorias, filtros.categoria].filter(Boolean))].map((nombre) => <option key={nombre}>{nombre}</option>)}
        </Selector>
      </search>

      {cargando && <Esqueleto />}
      {error && <div className="mt-8"><MensajeError mensaje={error} alReintentar={recargar} /></div>}
      {listo && recetas.length === 0 && <EstadoVacio titulo="Todavía no hay recetas publicadas" texto="Cuando alguien publique la primera, va a aparecer acá." />}

      {recetas.length > 0 && (
        <>
          <p role="status" className="sr-only">{visibles.length} {visibles.length === 1 ? "receta" : "recetas"}</p>
          {grupos.map(({ titulo, tamano, recetas: lista }) => (
            <section key={titulo} className="mt-9">
              <h2 className="pb-3 text-seccion">{titulo}</h2>
              <ul className={`grid gap-x-4 gap-y-7 sm:gap-x-6 ${tamano === "grande" ? "sm:grid-cols-[repeat(auto-fill,minmax(20rem,1fr))]" : "grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(14.5rem,1fr))]"}`}>
                {lista.map((comparada) => <li key={obtenerIdReceta(comparada.receta)}><PiezaReceta comparada={comparada} tamano={tamano} /></li>)}
              </ul>
            </section>
          ))}
          {visibles.length === 0 && (
            <EstadoVacio titulo="No hay recetas con esos filtros" texto="Probá con más tiempo o con otra palabra.">
              <Boton type="button" variante="outline" onClick={() => setParametros({}, { replace: true })}>Quitar los filtros</Boton>
            </EstadoVacio>
          )}
        </>
      )}
    </div>
  );
}
