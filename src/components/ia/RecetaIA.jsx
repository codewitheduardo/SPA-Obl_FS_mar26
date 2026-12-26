import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../api/api.js";
import { guardarReceta } from "../../features/recetasSlice.js";
import { useCategorias } from "../../hooks/listas.js";
import { copiar } from "../../utils/compartir.js";
import { nombreDificultad, porciones } from "../../utils/formateadores.js";
import { recetaIAParaGuardar } from "../../utils/ia.js";
import { completarReceta, crearFormDataReceta, obtenerId, obtenerIdReceta } from "../../utils/recetas.js";
import { duracion } from "../../utils/tiempo.js";
import Boton from "../Boton.jsx";
import Dialogo from "../Dialogo.jsx";
import MensajeError from "../MensajeError.jsx";
import Selector from "../Selector.jsx";
import ModoCocina from "../cocina/ModoCocina.jsx";
import FotoReceta from "../recetas/FotoReceta.jsx";

const comoTexto = ({ titulo, ingredientes, pasos }) =>
  [titulo, "", "Ingredientes", ...ingredientes.map((i) => `- ${i}`), "", "Preparación", ...pasos.map((paso, i) => `${i + 1}. ${paso}`)].join("\n");

function GuardarBorrador({ receta, alCerrar }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const usuario = useSelector((state) => state.auth.usuario);
  const categorias = useCategorias();
  const [categoriaId, setCategoriaId] = useState("");
  const [estado, setEstado] = useState({ cargando: false, error: null, falta: false });

  const guardar = async (evento) => {
    evento.preventDefault();
    if (!categoriaId) return setEstado({ cargando: false, error: null, falta: true });
    setEstado({ cargando: true, error: null, falta: false });
    try {
      const { data } = await api.post("/recetas", crearFormDataReceta({ ...recetaIAParaGuardar(receta), categoriaId, estado: "borrador" }));
      const guardada = completarReceta(data.data, { categorias: categorias.items, usuario });
      dispatch(guardarReceta(guardada));
      toast.success("Borrador guardado");
      navigate(`/mis-recetas/${obtenerIdReceta(guardada)}/editar`);
    } catch (error) {
      setEstado({ cargando: false, error: error.message, falta: false });
    }
  };

  return (
    <Dialogo titulo="Guardar como borrador" alCerrar={alCerrar}>
      <form noValidate onSubmit={guardar} className="mt-2 space-y-5">
        <p>Queda en tus recetas para que la ajustes antes de publicarla.</p>
        <Selector label="Categoría" value={categoriaId} error={estado.falta && !categoriaId ? "Elegí una categoría" : undefined} onChange={(e) => setCategoriaId(e.target.value)}>
          <option value="">{categorias.cargando ? "Cargando..." : "Elegir"}</option>
          {categorias.items.map((categoria) => <option key={obtenerId(categoria)} value={obtenerId(categoria)}>{categoria.nombre}</option>)}
        </Selector>
        <MensajeError mensaje={estado.error ?? categorias.error} />
        <div className="flex flex-wrap gap-3">
          <Boton type="submit" cargando={estado.cargando}>{estado.cargando ? "Guardando..." : "Guardar borrador"}</Boton>
          <Boton type="button" variante="outline" onClick={alCerrar}>Cancelar</Boton>
        </div>
      </form>
    </Dialogo>
  );
}

export default function RecetaIA({ receta }) {
  const esChef = useSelector((state) => state.auth.usuario?.rol === "chef");
  const [cocina, setCocina] = useState("cerrada"); // cerrada | abierta | en pausa
  const [guardando, setGuardando] = useState(false);

  return (
    <article>
      <FotoReceta receta={receta} className="aspect-[2.6] rounded-foto" claseDibujo="w-[16%]" />
      <h2 className="mt-5 text-balance text-destacado">{receta.titulo}</h2>
      {receta.descripcion && <p className="mt-2 max-w-prose text-guia">{receta.descripcion}</p>}
      <p className="mt-2 font-semibold">{duracion(receta.tiempoPreparacion)}, {porciones(receta.porciones)}, {nombreDificultad(receta.dificultad)}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Boton type="button" icono="olla" onClick={() => setCocina("abierta")}>{cocina === "en pausa" ? "Seguir cocinando" : "Empezar a cocinar"}</Boton>
        {esChef && <Boton type="button" variante="outline" onClick={() => setGuardando(true)}>Guardar como borrador</Boton>}
        <Boton type="button" icono="copiar" variante={esChef ? "fantasma" : "outline"} onClick={() => copiar(comoTexto(receta), "Receta copiada")}>Copiar la receta</Boton>
      </div>
      <p className="mt-3 text-nota text-gris">La inventó una IA: revisá las cantidades y los tiempos antes de cocinar.{!esChef && " No queda guardada; copiala si te gusta."}</p>
      <h3 className="mt-7 text-seccion">Ingredientes</h3>
      <ul className="mt-2 max-w-2xl gap-10 sm:columns-2">{receta.ingredientes.map((texto, i) => <li key={i} className="break-inside-avoid border-b-2 border-azulejo py-2">{texto}</li>)}</ul>
      <h3 className="mt-7 text-seccion">Preparación</h3>
      <ol className="mt-2">
        {receta.pasos.map((paso, i) => (
          <li key={i} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3 py-3 text-guia"><span aria-hidden="true" className="text-[2rem] font-bold leading-none text-azul">{i + 1}</span><p>{paso}</p></li>
        ))}
      </ol>
      {cocina !== "cerrada" && <ModoCocina titulo={receta.titulo} pasos={receta.pasos} ingredientes={receta.ingredientes} abierto={cocina === "abierta"} alCerrar={() => setCocina("en pausa")} alTerminar={() => setCocina("cerrada")} />}
      {guardando && <GuardarBorrador receta={receta} alCerrar={() => setGuardando(false)} />}
    </article>
  );
}
