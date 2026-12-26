import { joiResolver } from "@hookform/resolvers/joi";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../api/api.js";
import AreaTexto from "../components/AreaTexto.jsx";
import Boton from "../components/Boton.jsx";
import CampoTexto from "../components/CampoTexto.jsx";
import Confirmar from "../components/Confirmar.jsx";
import Dialogo from "../components/Dialogo.jsx";
import EstadoVacio from "../components/EstadoVacio.jsx";
import Icono from "../components/Icono.jsx";
import MensajeError from "../components/MensajeError.jsx";
import Pagina from "../components/Pagina.jsx";
import { guardarCategoria, quitarCategoria } from "../features/categoriasSlice.js";
import { useCategorias } from "../hooks/listas.js";
import { obtenerId } from "../utils/recetas.js";
import { categoriaSchema } from "../validators/categorias.validators.js";

function Formulario({ categoria, alCerrar }) {
  const dispatch = useDispatch();
  const [error, setError] = useState(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: joiResolver(categoriaSchema),
    defaultValues: { nombre: categoria?.nombre ?? "", descripcion: categoria?.descripcion ?? "" },
  });

  const guardar = async (datos) => {
    setError(null);
    try {
      const { data } = categoria ? await api.put(`/categorias/${obtenerId(categoria)}`, datos) : await api.post("/categorias", datos);
      dispatch(guardarCategoria(data.data));
      toast.success(categoria ? "Categoría guardada" : "Categoría creada");
      alCerrar();
    } catch (errorApi) {
      setError(errorApi.message);
    }
  };

  return (
    <Dialogo titulo={categoria ? "Editar la categoría" : "Crear una categoría"} alCerrar={alCerrar}>
      <form noValidate onSubmit={handleSubmit(guardar)} className="mt-4 space-y-5">
        <CampoTexto label="Nombre" error={errors.nombre?.message} {...register("nombre")} />
        <AreaTexto label="Descripción (opcional)" rows={2} error={errors.descripcion?.message} {...register("descripcion")} />
        <MensajeError mensaje={error} />
        <div className="flex flex-wrap gap-3">
          <Boton type="submit" cargando={isSubmitting}>{categoria ? "Guardar los cambios" : "Crear la categoría"}</Boton>
          <Boton type="button" variante="outline" onClick={alCerrar}>Cancelar</Boton>
        </div>
      </form>
    </Dialogo>
  );
}

export default function Categorias() {
  const dispatch = useDispatch();
  const esChef = useSelector((state) => state.auth.usuario?.rol === "chef");
  const { items, cargando, error, listo, recargar } = useCategorias();
  const [abierto, setAbierto] = useState(null); // { accion: "editar" | "borrar", categoria }

  const borrar = async () => {
    const id = obtenerId(abierto.categoria);
    try {
      await api.delete(`/categorias/${id}`);
    } catch (errorApi) {
      throw errorApi.estado === 409 ? new Error("Todavía hay recetas en esta categoría. Vas a poder borrarla cuando no quede ninguna.") : errorApi;
    }
    dispatch(quitarCategoria(id));
    setAbierto(null);
    toast.success("Categoría borrada");
  };

  return (
    <Pagina titulo="Categorías" texto={esChef ? "Las usan todas las recetas. Si cambiás una, cambia para todos." : "Elegí una para ver sus recetas."} accion={esChef && listo && <Boton type="button" icono="mas" onClick={() => setAbierto({ accion: "editar" })}>Crear una categoría</Boton>}>
      {cargando && <p role="status" className="mt-8 text-guia text-gris">Buscando las categorías...</p>}
      {error && <div className="mt-8"><MensajeError mensaje={error} alReintentar={recargar} /></div>}
      {listo && items.length === 0 && <EstadoVacio titulo="Todavía no hay categorías" texto={esChef ? "Creá la primera: cada receta necesita una." : "Cuando se cree la primera, va a aparecer acá."} />}
      <ul className="mt-6 max-w-3xl divide-y-2 divide-azulejo">
        {items.map((categoria) => (
          <li key={obtenerId(categoria)} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-4">
            <div className="min-w-0 flex-1 basis-64">
              <h2 className="text-pieza [overflow-wrap:anywhere]"><Link to={`/recetas?categoria=${encodeURIComponent(categoria.nombre)}`} className="decoration-2 underline-offset-4 hover:underline">{categoria.nombre}</Link></h2>
              {categoria.descripcion && <p className="mt-1 text-gris [overflow-wrap:anywhere]">{categoria.descripcion}</p>}
            </div>
            {esChef && (
              <div className="flex gap-5">
                <button type="button" onClick={() => setAbierto({ accion: "editar", categoria })} className="enlace inline-flex min-h-[2.75rem] items-center gap-1.5"><Icono nombre="lapiz" className="h-4 w-4" />Editar<span className="sr-only"> {categoria.nombre}</span></button>
                <button type="button" onClick={() => setAbierto({ accion: "borrar", categoria })} className="enlace inline-flex min-h-[2.75rem] items-center gap-1.5"><Icono nombre="basura" className="h-4 w-4" />Borrar<span className="sr-only"> {categoria.nombre}</span></button>
              </div>
            )}
          </li>
        ))}
      </ul>
      {abierto?.accion === "editar" && <Formulario categoria={abierto.categoria} alCerrar={() => setAbierto(null)} />}
      {abierto?.accion === "borrar" && <Confirmar titulo={`¿Borrar «${abierto.categoria.nombre}»?`} texto="Solo se puede borrar si ninguna receta la usa. No se puede deshacer." accion="Borrar la categoría" enCurso="Borrando..." alConfirmar={borrar} alCerrar={() => setAbierto(null)} />}
    </Pagina>
  );
}
