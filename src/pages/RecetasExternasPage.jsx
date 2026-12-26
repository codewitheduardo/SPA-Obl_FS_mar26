import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../api/api.js";
import Boton from "../components/Boton.jsx";
import CampoTexto from "../components/CampoTexto.jsx";
import Dibujo from "../components/Dibujo.jsx";
import MensajeError from "../components/MensajeError.jsx";
import Pagina from "../components/Pagina.jsx";
import GrillaMundo, { EsqueletoMundo } from "../components/mundo/GrillaMundo.jsx";
import { useFavoritos } from "../hooks/listas.js";
import { usePedido } from "../hooks/usePedido.js";
import { nombreDeClave, tieneDibujo } from "../utils/despensa.js";
import { extraerMeals, ingredienteEnIngles, prepararMeal } from "../utils/mealdb.js";

const MAXIMO = 24;
const COMUNES = ["pollo", "pescado", "arroz", "tomate"];

// Busca por ingrediente y por nombre a la vez: quien busca no tiene por qué saber cuál es cuál.
const buscarMeals = async (texto) => {
  const enIngles = ingredienteEnIngles(texto);
  const [porIngrediente, porNombre] = await Promise.all([
    api.get("/recetas-externas/ingrediente", { params: { ingrediente: enIngles.replace(/\s+/g, "_") } }),
    api.get("/recetas-externas/buscar", { params: { q: enIngles } }),
  ]);
  const unicas = new Map([...extraerMeals(porNombre), ...extraerMeals(porIngrediente)].map((meal) => [meal.idMeal, meal]));
  return [...unicas.values()].map(prepararMeal);
};

export default function RecetasExternas() {
  const navigate = useNavigate();
  const [parametros, setParametros] = useSearchParams();
  const claves = useSelector((state) => state.mesada.claves);
  useFavoritos();
  const sugeridos = (claves.some(tieneDibujo) ? claves.filter(tieneDibujo) : COMUNES).slice(0, 8);
  const buscado = parametros.get("buscar") ?? "";
  const texto = buscado || nombreDeClave(sugeridos[0]).toLowerCase();
  const { datos: meals = [], cargando, error, recargar } = usePedido(buscarMeals, texto);
  const [eligiendo, setEligiendo] = useState(false);

  const buscar = (evento) => {
    evento.preventDefault();
    const valor = new FormData(evento.currentTarget).get("buscar").trim();
    setParametros(valor ? { buscar: valor } : {});
  };

  const sorprender = async () => {
    setEligiendo(true);
    try {
      const [meal] = extraerMeals(await api.get("/recetas-externas/aleatoria"));
      navigate(`/recetas-externas/${meal.idMeal}`);
    } catch (error) {
      toast.error(error.message);
      setEligiendo(false);
    }
  };

  const visibles = meals.slice(0, MAXIMO);
  const encontrado = visibles.length ? `Con ${texto}` : `No encontramos nada con «${texto}»`;
  const resumen = cargando ? "Buscando recetas..." : error ? "No pudimos buscar" : encontrado;

  return (
    <Pagina titulo="Recetas del mundo" texto="Vienen de TheMealDB, un recetario abierto, y están en inglés. Podés buscar en español por ingrediente.">
      <search>
        <form key={buscado} onSubmit={buscar} className="mt-6 flex flex-wrap items-end gap-3">
          <CampoTexto type="search" name="buscar" label="Buscar por ingrediente o por nombre" placeholder="Salmón, carrot cake" defaultValue={buscado} className="max-w-xl flex-[1_1_17rem]" />
          <Boton type="submit" icono="lupa" variante="secundario">Buscar</Boton>
          <Boton type="button" icono="dado" variante="outline" cargando={eligiendo} onClick={sorprender}>Elegir una al azar</Boton>
        </form>
      </search>
      <div role="group" aria-label="Buscar por ingrediente" className="deslizable mt-4 gap-2 py-1.5 sm:flex-wrap">
        {sugeridos.map((clave) => {
          const nombre = nombreDeClave(clave).toLowerCase();
          return (
            <button key={clave} type="button" aria-pressed={texto === nombre} onClick={() => setParametros({ buscar: nombre })} className="flex min-h-[3rem] shrink-0 items-center gap-2 rounded-control bg-azulejo pl-2 pr-4 font-semibold hover:bg-niebla aria-pressed:bg-azul aria-pressed:text-white">
              <Dibujo clave={clave} className="h-9 w-9" />{nombreDeClave(clave)}
            </button>
          );
        })}
      </div>

      <section aria-labelledby="resultados" className="mt-8">
        <h2 id="resultados" className="text-seccion">{resumen}</h2>
        <p role="status" className="sr-only">{resumen}</p>
        {cargando && <EsqueletoMundo />}
        {!cargando && error && <div className="mt-4"><MensajeError mensaje={error.message} alReintentar={recargar} /></div>}
        {!cargando && !error && visibles.length === 0 && <p className="mt-2 max-w-prose text-guia">Probá con un ingrediente solo, como «pollo» o «garbanzos». Los nombres de los platos están en inglés.</p>}
        {!cargando && visibles.length > 0 && <GrillaMundo meals={visibles} />}
        {!cargando && meals.length > MAXIMO && <p className="mt-8 text-gris">Mostramos {MAXIMO} de {meals.length}. Para ver otras, buscá algo más preciso.</p>}
      </section>
    </Pagina>
  );
}
