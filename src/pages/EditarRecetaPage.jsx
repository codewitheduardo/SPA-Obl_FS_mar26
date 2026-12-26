import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../api/api.js";
import Boton from "../components/Boton.jsx";
import EstadoVacio from "../components/EstadoVacio.jsx";
import MensajeError from "../components/MensajeError.jsx";
import Pagina from "../components/Pagina.jsx";
import PlanActual from "../components/cuenta/PlanActual.jsx";
import SoloChef from "../components/cuenta/SoloChef.jsx";
import FormularioReceta from "../components/mis-recetas/FormularioReceta.jsx";
import { guardarReceta } from "../features/recetasSlice.js";
import { useCategorias, useMisRecetas } from "../hooks/listas.js";
import { llegoAlLimite, RECETAS_PLUS } from "../utils/plan.js";
import { completarReceta, obtenerId, obtenerIdReceta } from "../utils/recetas.js";

function Editor({ id, titulo }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const usuario = useSelector((state) => state.auth.usuario);
  const misRecetas = useMisRecetas();
  const categorias = useCategorias();
  const receta = id ? misRecetas.items.find((r) => obtenerIdReceta(r) === id) : null;
  const falla = [misRecetas, categorias].find(({ error }) => error);

  const guardar = async (formulario, estado) => {
    const { data } = id ? await api.put(`/recetas/${id}`, formulario) : await api.post("/recetas", formulario);
    dispatch(guardarReceta(completarReceta(data.data, { categorias: categorias.items, usuario })));
    toast.success(estado === "borrador" ? "Borrador guardado" : receta?.estado === "publicada" ? "Cambios guardados" : "Receta publicada");
    navigate(estado === "borrador" ? "/mis-recetas" : `/recetas/${obtenerIdReceta(data.data)}`);
  };

  if (falla) return <Pagina titulo={titulo}><div className="mt-8"><MensajeError mensaje={falla.error} alReintentar={falla.recargar} /></div></Pagina>;
  if (!misRecetas.listo || !categorias.listo) return <Pagina titulo={titulo}><p role="status" className="mt-8 text-guia text-gris">Preparando el formulario...</p></Pagina>;
  if (id && !receta) {
    return <Pagina titulo={titulo}><EstadoVacio titulo="No encontramos esa receta entre las tuyas" texto="Puede que la hayas borrado o que sea de otra persona."><Boton to="/mis-recetas">Ver mis recetas</Boton></EstadoVacio></Pagina>;
  }
  if (!id && llegoAlLimite(usuario, misRecetas.items)) {
    return <Pagina titulo={titulo}><div className="mt-6 text-guia"><PlanActual plan={usuario.plan} usadas={misRecetas.items.length} limite={RECETAS_PLUS} /></div></Pagina>;
  }

  return (
    <Pagina titulo={titulo}>
      {categorias.items.length === 0 && <p className="mt-6">Todavía no hay categorías y cada receta necesita una. <Boton to="/categorias" variante="fantasma">Crear una categoría</Boton></p>}
      <FormularioReceta key={id ?? "nueva"} receta={receta} categorias={categorias.items} claveGuardado={`receta-${obtenerId(usuario)}-${id ?? "nueva"}`} alGuardar={guardar} />
    </Pagina>
  );
}

export default function EditarReceta() {
  const { id } = useParams();
  const esChef = useSelector((state) => state.auth.usuario?.rol === "chef");
  const titulo = id ? "Editar la receta" : "Escribir una receta";
  return esChef ? <Editor key={id ?? "nueva"} id={id} titulo={titulo} /> : <Pagina titulo={titulo}><SoloChef /></Pagina>;
}
