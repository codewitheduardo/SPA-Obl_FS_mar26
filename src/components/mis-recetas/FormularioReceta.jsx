import { joiResolver } from "@hookform/resolvers/joi";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { crearFormDataReceta, esRecetaBorrador, obtenerId } from "../../utils/recetas.js";
import { recetaSchema } from "../../validators/recetas.validators.js";
import AreaTexto from "../AreaTexto.jsx";
import Boton from "../Boton.jsx";
import CampoTexto from "../CampoTexto.jsx";
import ElegirFoto from "../ElegirFoto.jsx";
import MensajeError from "../MensajeError.jsx";
import Selector from "../Selector.jsx";
import FotoReceta from "../recetas/FotoReceta.jsx";
import ListaIngredientes from "./ListaIngredientes.jsx";
import ListaPasos from "./ListaPasos.jsx";

const VACIA = { titulo: "", descripcion: "", ingredientes: [{ valor: "" }], pasos: [{ valor: "" }], tiempoPreparacion: "", porciones: "", dificultad: "facil", categoriaId: "" };
const enFilas = (lista) => (lista?.length ? lista.map((valor) => ({ valor })) : [{ valor: "" }]);
const desdeReceta = (receta) => ({
  titulo: receta.titulo,
  descripcion: receta.descripcion,
  ingredientes: enFilas(receta.ingredientes),
  pasos: enFilas(receta.pasos),
  tiempoPreparacion: receta.tiempoPreparacion,
  porciones: receta.porciones,
  dificultad: receta.dificultad,
  categoriaId: obtenerId(receta.categoriaId),
});

const leerGuardado = (clave) => {
  try {
    return JSON.parse(sessionStorage.getItem(clave));
  } catch {
    return null;
  }
};

// `claveGuardado`: lo escrito se conserva en esta pestaña hasta guardarlo o descartarlo.
export default function FormularioReceta({ receta, categorias, claveGuardado, alGuardar }) {
  const originales = receta ? desdeReceta(receta) : VACIA;
  const [recuperado, setRecuperado] = useState(() => leerGuardado(claveGuardado));
  const [foto, setFoto] = useState(null); // { archivo, url }
  const [enviando, setEnviando] = useState(null); // el estado con el que se está guardando
  const [error, setError] = useState(null);
  const { register, control, handleSubmit, reset, subscribe, formState: { errors, isSubmitted } } = useForm({ resolver: joiResolver(recetaSchema, { abortEarly: false }), defaultValues: recuperado ?? originales });
  const ingredientes = useWatch({ control, name: "ingredientes" });
  const publicada = receta && !esRecetaBorrador(receta);
  const hayErrores = isSubmitted && Object.keys(errors).length > 0;

  useEffect(() => subscribe({
    formState: { values: true },
    callback: ({ values }) => {
      try {
        sessionStorage.setItem(claveGuardado, JSON.stringify(values));
      } catch {
        // Sin almacenamiento, lo escrito dura lo que dure la pantalla.
      }
    },
  }), [subscribe, claveGuardado]);

  const descartar = () => {
    reset(originales);
    sessionStorage.removeItem(claveGuardado);
    setRecuperado(null);
  };

  const guardar = (estado) => handleSubmit(async (datos) => {
    setEnviando(estado);
    setError(null);
    try {
      await alGuardar(crearFormDataReceta({ ...datos, estado, imagen: foto?.archivo, ingredientes: datos.ingredientes.map(({ valor }) => valor), pasos: datos.pasos.map(({ valor }) => valor) }), estado);
      sessionStorage.removeItem(claveGuardado);
    } catch (errorApi) {
      setError(errorApi.message);
      setEnviando(null);
    }
  });

  const vista = { imagenUrl: foto?.url ?? receta?.imagenUrl, ingredientes: (ingredientes ?? []).map(({ valor }) => valor).filter(Boolean) };

  return (
    <form noValidate onSubmit={guardar("publicada")} className="mt-8 max-w-3xl space-y-11">
      {recuperado && (
        <div role="status" className="flex flex-wrap items-center gap-x-5 gap-y-1 rounded-control bg-azulejo px-5 py-3">
          <p>Recuperamos lo que no habías guardado. Si habías elegido una foto, volvé a elegirla.</p>
          <button type="button" onClick={descartar} className="enlace min-h-[2.75rem]">Descartar</button>
        </div>
      )}

      <div className="space-y-5">
        <CampoTexto label="Nombre" placeholder="Tortilla de papas" error={errors.titulo?.message} {...register("titulo")} />
        <AreaTexto label="Descripción" ayuda="Una o dos líneas: qué tiene de especial y cómo queda." rows={2} error={errors.descripcion?.message} {...register("descripcion")} />
        <div className="grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-4">
          <CampoTexto label="Minutos en total" type="number" inputMode="numeric" min="1" error={errors.tiempoPreparacion?.message} {...register("tiempoPreparacion")} />
          <CampoTexto label="Porciones" type="number" inputMode="numeric" min="1" error={errors.porciones?.message} {...register("porciones")} />
          <Selector label="Dificultad" error={errors.dificultad?.message} {...register("dificultad")}>
            <option value="facil">Fácil</option>
            <option value="media">Media</option>
            <option value="dificil">Difícil</option>
          </Selector>
          <Selector label="Categoría" error={errors.categoriaId?.message} {...register("categoriaId")}>
            <option value="">Elegir</option>
            {categorias.map((categoria) => <option key={obtenerId(categoria)} value={obtenerId(categoria)}>{categoria.nombre}</option>)}
          </Selector>
        </div>
      </div>

      <ListaIngredientes control={control} register={register} errores={errors.ingredientes} />
      <ListaPasos control={control} register={register} errores={errors.pasos} />

      <section aria-labelledby="foto">
        <h2 id="foto" className="text-seccion">Foto</h2>
        <p className="mb-4 mt-1 text-gris">Si no subís una, la receta se muestra con sus ingredientes dibujados.</p>
        <FotoReceta receta={vista} alt="Así se va a ver" className="mb-4 aspect-[2] max-w-xl rounded-foto" claseDibujo="w-[20%]" />
        <ElegirFoto texto={vista.imagenUrl ? "Cambiar la foto" : "Elegir una foto"} alElegir={(archivo, url) => setFoto({ archivo, url })}>
          {foto && <button type="button" onClick={() => setFoto(null)} className="enlace min-h-[2.75rem]">Descartar esta foto</button>}
        </ElegirFoto>
      </section>

      <div className="space-y-4 border-t-2 border-azulejo pt-6">
        {hayErrores && <MensajeError mensaje="Falta completar algo. Revisá los campos marcados en rojo." />}
        <MensajeError mensaje={error} />
        <div className="flex flex-wrap gap-3">
          <Boton type="submit" cargando={enviando === "publicada"} disabled={Boolean(enviando)}>{publicada ? "Guardar los cambios" : "Publicar"}</Boton>
          <Boton type="button" variante="outline" cargando={enviando === "borrador"} disabled={Boolean(enviando)} onClick={guardar("borrador")}>{publicada ? "Pasar a borrador" : "Guardar borrador"}</Boton>
          <Boton to="/mis-recetas" variante="fantasma">Volver a mis recetas</Boton>
        </div>
        <p className="text-nota text-gris">Los borradores los ves solo vos.</p>
      </div>
    </form>
  );
}
