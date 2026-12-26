import { joiResolver } from "@hookform/resolvers/joi";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import api from "../api/api.js";
import AreaTexto from "../components/AreaTexto.jsx";
import Boton from "../components/Boton.jsx";
import CampoTexto from "../components/CampoTexto.jsx";
import MensajeError from "../components/MensajeError.jsx";
import Pagina from "../components/Pagina.jsx";
import Selector from "../components/Selector.jsx";
import FotoReceta from "../components/recetas/FotoReceta.jsx";
import { nombreDeClave } from "../utils/despensa.js";
import { armarPedido, leerRecetaIA } from "../utils/ia.js";
import { iaSchema } from "../validators/ia.validators.js";

const RecetaIA = lazy(() => import("../components/ia/RecetaIA.jsx"));

const ESPERA = 65000;
const COMIDAS = ["Desayuno", "Almuerzo", "Merienda", "Cena", "Postre"];

export default function IA() {
  const { state } = useLocation();
  const claves = useSelector((s) => s.mesada.claves);
  const [estado, setEstado] = useState({ cargando: false, error: null, receta: null });
  const salida = useRef(null);
  const { register, control, handleSubmit, formState: { errors } } = useForm({
    resolver: joiResolver(iaSchema),
    defaultValues: {
      ingredientes: state?.ingredientes ?? claves.map((clave) => nombreDeClave(clave).toLowerCase()).join(", "),
      tipoComida: "", tiempoMaximo: 30, porciones: 2, dificultad: "facil", preferencias: "",
    },
  });
  const { cargando, error, receta } = estado;
  const ingredientes = useWatch({ control, name: "ingredientes" });

  useEffect(() => {
    // En el celular la respuesta aparece debajo del formulario.
    if ((cargando || receta || error) && salida.current.getBoundingClientRect().top > window.innerHeight / 2) salida.current.scrollIntoView();
  }, [cargando, receta, error]);

  const pedir = handleSubmit(async (datos) => {
    setEstado({ cargando: true, error: null, receta: null });
    try {
      const { data } = await api.post("/ia/generar", { prompt: armarPedido(datos) }, { timeout: ESPERA });
      const leida = leerRecetaIA(data.data, datos);
      setEstado({ cargando: false, receta: leida, error: leida ? null : "La IA no pudo armar la receta esta vez. Lo que escribiste sigue acá: probá de nuevo." });
    } catch (errorApi) {
      setEstado({ cargando: false, receta: null, error: errorApi.message });
    }
  });

  return (
    <Pagina titulo="Pedir una idea a la IA" texto="Contale qué tenés y cuánto tiempo hay. Inventa una receta para que la cocines hoy.">
      <div className="mt-8 grid grid-cols-1 gap-x-[5vw] gap-y-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
        <form noValidate onSubmit={pedir} className="space-y-5">
          <AreaTexto label="Qué tenés" ayuda="Separá los ingredientes con comas." rows={3} error={errors.ingredientes?.message} {...register("ingredientes")} />
          <div className="grid grid-cols-2 gap-x-4 gap-y-5">
            <CampoTexto label="Minutos que tenés" type="number" inputMode="numeric" min="5" max="180" error={errors.tiempoMaximo?.message} {...register("tiempoMaximo")} />
            <Selector label="Porciones" error={errors.porciones?.message} {...register("porciones")}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}
            </Selector>
            <Selector label="Comida" {...register("tipoComida")}>
              <option value="">La que sea</option>
              {COMIDAS.map((comida) => <option key={comida} value={comida.toLowerCase()}>{comida}</option>)}
            </Selector>
            <Selector label="Dificultad" {...register("dificultad")}>
              <option value="facil">Fácil</option>
              <option value="media">Media</option>
              <option value="dificil">Difícil</option>
            </Selector>
          </div>
          <CampoTexto label="Algo a tener en cuenta (opcional)" placeholder="Sin gluten, sin horno" error={errors.preferencias?.message} {...register("preferencias")} />
          <Boton type="submit" icono="idea" cargando={cargando} className="w-full sm:w-auto">{cargando ? "Pensando la receta..." : receta ? "Pedir otra" : "Pedir la receta"}</Boton>
        </form>

        <div ref={salida} className="scroll-mt-4">
          {!receta && !error && <FotoReceta receta={{ ingredientes }} className={`aspect-[2.6] rounded-foto ${cargando ? "" : "max-lg:hidden"}`} claseDibujo="w-[16%]" />}
          <div role="status">
            {cargando && (
              <>
                <p className="mt-5 text-seccion">Pensando qué hacer con eso...</p>
                <p className="mt-1 text-gris">Puede tardar hasta un minuto. No cierres esta pantalla.</p>
              </>
            )}
            {receta && <p className="sr-only">Lista la receta: {receta.titulo}</p>}
          </div>
          {error && <MensajeError mensaje={error} alReintentar={pedir} />}
          {receta && <Suspense fallback={null}><RecetaIA key={receta.titulo} receta={receta} /></Suspense>}
        </div>
      </div>
    </Pagina>
  );
}
