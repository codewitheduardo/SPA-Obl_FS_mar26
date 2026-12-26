import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import api from "../api/api.js";
import Boton from "../components/Boton.jsx";
import CampoTexto from "../components/CampoTexto.jsx";
import Confirmar from "../components/Confirmar.jsx";
import EstadoVacio from "../components/EstadoVacio.jsx";
import MensajeError from "../components/MensajeError.jsx";
import Pagina from "../components/Pagina.jsx";
import Selector from "../components/Selector.jsx";
import PlanActual from "../components/cuenta/PlanActual.jsx";
import SoloChef from "../components/cuenta/SoloChef.jsx";
import FilaMiReceta from "../components/mis-recetas/FilaMiReceta.jsx";
import { quitarReceta } from "../features/recetasSlice.js";
import { useMisRecetas } from "../hooks/listas.js";
import { llegoAlLimite, RECETAS_PLUS } from "../utils/plan.js";
import { esRecetaBorrador, filtrarRecetas, obtenerIdReceta } from "../utils/recetas.js";

const CON_FILTROS = 6; // con pocas recetas, buscar estorba

function Lista() {
  const dispatch = useDispatch();
  const usuario = useSelector((state) => state.auth.usuario);
  const { items: recetas, cargando, error, listo, recargar } = useMisRecetas();
  const [filtros, setFiltros] = useState({ buscar: "", estado: "" });
  const [aBorrar, setABorrar] = useState(null);
  const lleno = listo && llegoAlLimite(usuario, recetas);
  const visibles = filtrarRecetas(recetas, filtros).filter((receta) => !filtros.estado || esRecetaBorrador(receta) === (filtros.estado === "borrador"));

  const borrar = async () => {
    const id = obtenerIdReceta(aBorrar);
    await api.delete(`/recetas/${id}`);
    dispatch(quitarReceta(id));
    setABorrar(null);
    toast.success("Receta borrada");
  };

  return (
    <Pagina titulo="Mis recetas" accion={listo && !lleno && recetas.length > 0 && <Boton icono="lapiz" to="/mis-recetas/nueva">Escribir una receta</Boton>}>
      {cargando && <p role="status" className="mt-8 text-guia text-gris">Buscando tus recetas...</p>}
      {error && <div className="mt-8"><MensajeError mensaje={error} alReintentar={recargar} /></div>}
      {listo && recetas.length === 0 && (
        <EstadoVacio titulo="Todavía no escribiste ninguna" texto="Empezá por esa que hacés de memoria. Podés guardarla como borrador y terminarla después.">
          <Boton icono="lapiz" to="/mis-recetas/nueva">Escribir una receta</Boton>
        </EstadoVacio>
      )}
      {lleno && (
        <section aria-labelledby="limite" className="mt-7 max-w-4xl rounded-foto bg-azulejo p-5 sm:p-6">
          <h2 id="limite" className="mb-1 text-pieza">Llegaste al límite de tu plan</h2>
          <PlanActual plan={usuario.plan} usadas={recetas.length} limite={RECETAS_PLUS} />
        </section>
      )}
      {recetas.length >= CON_FILTROS && (
        <search className="mt-7 flex max-w-4xl flex-wrap gap-3">
          <CampoTexto type="search" label="Buscar" className="flex-[1_1_17rem]" value={filtros.buscar} onChange={(e) => setFiltros({ ...filtros, buscar: e.target.value })} />
          <Selector label="Estado" className="flex-[0_1_14rem]" value={filtros.estado} onChange={(e) => setFiltros({ ...filtros, estado: e.target.value })}>
            <option value="">Todas</option>
            <option value="publicada">Publicadas</option>
            <option value="borrador">Borradores</option>
          </Selector>
        </search>
      )}
      <ul className="mt-4 max-w-4xl divide-y-2 divide-azulejo">
        {visibles.map((receta) => <FilaMiReceta key={obtenerIdReceta(receta)} receta={receta} alBorrar={() => setABorrar(receta)} />)}
      </ul>
      {recetas.length > 0 && visibles.length === 0 && (
        <EstadoVacio titulo="No hay recetas con esos filtros">
          <Boton type="button" variante="outline" onClick={() => setFiltros({ buscar: "", estado: "" })}>Quitar los filtros</Boton>
        </EstadoVacio>
      )}
      {aBorrar && (
        <Confirmar titulo={`¿Borrar «${aBorrar.titulo}»?`} texto="Se borra con su foto y no se puede recuperar." accion="Borrar la receta" enCurso="Borrando..." alConfirmar={borrar} alCerrar={() => setABorrar(null)} />
      )}
    </Pagina>
  );
}

export default function MisRecetas() {
  const esChef = useSelector((state) => state.auth.usuario?.rol === "chef");
  return esChef ? <Lista /> : <Pagina titulo="Mis recetas"><SoloChef /></Pagina>;
}
