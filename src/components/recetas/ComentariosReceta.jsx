import { joiResolver } from "@hookform/resolvers/joi";
import { useCallback, useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../api/api.js";
import { formatearFecha } from "../../utils/formateadores.js";
import { obtenerId } from "../../utils/recetas.js";
import { comentarioSchema } from "../../validators/comentarios.validators.js";
import AreaTexto from "../AreaTexto.jsx";
import AvatarUsuario from "../AvatarUsuario.jsx";
import Boton from "../Boton.jsx";
import Icono from "../Icono.jsx";
import MensajeError from "../MensajeError.jsx";
import { ElegirEstrellas, Estrellas } from "./Estrellas.jsx";

const VACIO = { texto: "", valoracion: "" };

function Formulario({ recetaId, comentario, alGuardar, alCancelar }) {
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm({
    resolver: joiResolver(comentarioSchema),
    defaultValues: comentario ? { texto: comentario.texto, valoracion: String(comentario.valoracion) } : VACIO,
  });
  const valoracion = Number(useWatch({ control, name: "valoracion" }));

  const enviar = async (datos) => {
    const cuerpo = { ...datos, valoracion: Number(datos.valoracion) };
    try {
      if (comentario) await api.put(`/recetas/${recetaId}/comentarios/mio`, cuerpo);
      else await api.post(`/recetas/${recetaId}/comentarios`, cuerpo);
      toast.success(comentario ? "Comentario guardado" : "Comentario publicado");
      await alGuardar();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(enviar)} className="max-w-2xl space-y-4">
      <ElegirEstrellas valor={valoracion} error={errors.valoracion?.message} registro={register("valoracion")} />
      <AreaTexto label="Tu comentario" ayuda="Si cambiaste algo de la receta, contalo." error={errors.texto?.message} maxLength={500} {...register("texto")} />
      <div className="flex flex-wrap gap-3">
        <Boton type="submit" variante="secundario" cargando={isSubmitting}>{comentario ? "Guardar cambios" : "Publicar comentario"}</Boton>
        {comentario && <Boton type="button" variante="fantasma" onClick={alCancelar}>Cancelar</Boton>}
      </div>
    </form>
  );
}

function Comentario({ comentario, propio, alEditar, alBorrar }) {
  const [confirmando, setConfirmando] = useState(false);
  const nombre = comentario.usuario?.nombre ?? "Alguien que ya no tiene cuenta";

  return (
    <li className="py-5">
      <div className="flex items-center gap-3">
        <AvatarUsuario foto={comentario.usuario?.foto} nombre={nombre} />
        <div>
          <p className="font-bold">{nombre}{propio && " (vos)"}</p>
          <p className="flex flex-wrap items-center gap-x-2 text-nota text-gris"><Estrellas valor={comentario.valoracion} />{formatearFecha(comentario.createdAt)}</p>
        </div>
      </div>
      <p className="mt-2 max-w-prose whitespace-pre-line [overflow-wrap:anywhere]">{comentario.texto}</p>
      {propio && (
        <div className="mt-1 flex flex-wrap items-center gap-x-5">
          {confirmando ? (
            <>
              <p className="font-semibold">¿Borrar tu comentario?</p>
              <button type="button" onClick={alBorrar} className="enlace min-h-[2.75rem] text-rojo">Borrar</button>
              <button type="button" autoFocus onClick={() => setConfirmando(false)} className="enlace min-h-[2.75rem]">Cancelar</button>
            </>
          ) : (
            <>
              <button type="button" onClick={alEditar} className="enlace inline-flex min-h-[2.75rem] items-center gap-1.5"><Icono nombre="lapiz" className="h-4 w-4" />Editar</button>
              <button type="button" onClick={() => setConfirmando(true)} className="enlace inline-flex min-h-[2.75rem] items-center gap-1.5"><Icono nombre="basura" className="h-4 w-4" />Borrar</button>
            </>
          )}
        </div>
      )}
    </li>
  );
}

export default function ComentariosReceta({ recetaId }) {
  const { usuario, autenticado } = useSelector((state) => state.auth);
  const ubicacion = useLocation();
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState(null);
  const [editando, setEditando] = useState(false);

  const cargar = useCallback(async () => {
    try {
      const respuesta = await api.get(`/recetas/${recetaId}/comentarios`, { params: { limit: 100 } });
      setDatos(respuesta.data.data);
      setError(null);
    } catch (errorApi) {
      setError(errorApi.message);
    }
  }, [recetaId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- pedir los comentarios es sincronizar con la API
    cargar();
  }, [cargar]);

  const comentarios = datos?.results ?? [];
  const esMio = (comentario) => Boolean(usuario) && obtenerId(comentario.usuario) === obtenerId(usuario);
  const mio = comentarios.find(esMio);

  const borrar = async (comentario) => {
    try {
      await api.delete(`/recetas/${recetaId}/comentarios/${obtenerId(comentario)}`);
      toast.success("Comentario borrado");
      await cargar();
    } catch (errorApi) {
      toast.error(errorApi.message);
    }
  };

  return (
    <section id="comentarios" aria-labelledby="titulo-comentarios" className="border-t-2 border-azulejo px-orilla pb-14 pt-8">
      <h2 id="titulo-comentarios" className="text-seccion">Comentarios</h2>
      {datos?.total > 0 && (
        <p className="mt-1 flex flex-wrap items-center gap-2">
          <Estrellas valor={datos.promedioValoracion} />
          {datos.promedioValoracion.toLocaleString("es-UY")} de promedio, {datos.total} {datos.total === 1 ? "opinión" : "opiniones"}
        </p>
      )}
      {error && <div className="mt-4"><MensajeError mensaje={error} alReintentar={cargar} /></div>}
      {!datos && !error && <p role="status" className="mt-2 text-gris">Cargando comentarios...</p>}

      {datos && (
        <>
          {comentarios.length === 0 && <p className="mt-2 text-gris">Todavía nadie la comentó. Si la cocinaste, contá cómo te salió.</p>}
          <div className="mt-5">
            {!autenticado && <Boton to="/login" state={{ desde: { pathname: ubicacion.pathname, hash: "#comentarios" } }} variante="outline" icono="comentario">Ingresar para comentar</Boton>}
            {autenticado && (!mio || editando) && (
              <Formulario
                key={editando ? "editar" : "nuevo"}
                recetaId={recetaId}
                comentario={editando ? mio : null}
                alGuardar={async () => { await cargar(); setEditando(false); }}
                alCancelar={() => setEditando(false)}
              />
            )}
          </div>
          <ul className="mt-3 divide-y-2 divide-azulejo">
            {comentarios.filter((c) => !(editando && esMio(c))).map((comentario) => (
              <Comentario key={obtenerId(comentario)} comentario={comentario} propio={esMio(comentario)} alEditar={() => setEditando(true)} alBorrar={() => borrar(comentario)} />
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
