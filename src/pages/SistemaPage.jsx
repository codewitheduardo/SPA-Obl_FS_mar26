import { useState } from "react";
import AreaTexto from "../components/AreaTexto.jsx";
import Boton from "../components/Boton.jsx";
import CampoTexto from "../components/CampoTexto.jsx";
import Dibujo from "../components/Dibujo.jsx";
import EstadoVacio from "../components/EstadoVacio.jsx";
import Icono from "../components/Icono.jsx";
import Logo from "../components/Logo.jsx";
import MensajeError from "../components/MensajeError.jsx";
import Selector from "../components/Selector.jsx";
import { ElegirEstrellas, Estrellas } from "../components/recetas/Estrellas.jsx";
import FilaReceta from "../components/recetas/FilaReceta.jsx";
import PiezaReceta from "../components/recetas/PiezaReceta.jsx";
import { comparar, DESPENSA } from "../utils/despensa.js";
import { ICONOS } from "../utils/iconos.js";

const COLORES = [
  ["Azul", "bg-azul text-white", "#1d43c6", "La mesada, fondo de marca"], ["Noche", "bg-noche text-white", "#0f2473", "Controles sobre el azul"],
  ["Yema", "bg-yema", "#ffcf33", "La acción principal, una por pantalla"], ["Azulejo", "bg-azulejo", "#e6ecfb", "Superficie suave"],
  ["Tinta", "bg-tinta text-white", "#10163a", "Texto"], ["Gris", "bg-gris text-white", "#4b5275", "Texto secundario"],
  ["Verde", "bg-verde text-white", "#0b6b3a", "Lo tenés, salió bien"], ["Rojo", "bg-rojo text-white", "#b3182d", "Errores y borrar"],
];
const LETRAS = [["text-portada", "Portada"], ["text-titulo", "Título"], ["text-destacado", "Destacado"], ["text-seccion", "Sección"], ["text-pieza", "Pieza"], ["text-guia", "Guía"], ["text-cuerpo", "Cuerpo"], ["text-nota", "Nota"], ["text-minima", "Mínima"]];
const EJEMPLO = { _id: "ejemplo", titulo: "Revuelto de papas y huevo", ingredientes: ["3 papas", "4 huevos", "1 cebolla", "100 g de jamón", "Sal"], tiempoPreparacion: 25, porciones: 2 };

const Bloque = ({ titulo, children }) => <section className="mt-12"><h2 className="mb-5 text-seccion">{titulo}</h2>{children}</section>;

export default function Sistema() {
  const [estrellas, setEstrellas] = useState(4);

  return (
    <div className="px-orilla pb-16 pt-10">
      <h1 className="text-titulo">Sistema visual</h1>
      <Bloque titulo="Colores">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">{COLORES.map(([nombre, clase, hex, uso]) => <li key={nombre} className={`rounded-foto p-4 pt-14 ${clase}`}><strong>{nombre}</strong> {hex}<p className="text-nota">{uso}</p></li>)}</ul>
      </Bloque>
      <Bloque titulo="Letra: Gabarito">{LETRAS.map(([clase, nombre]) => <p key={clase} className={`${clase} mb-2`}>{nombre}: ñoquis con manteca</p>)}</Bloque>
      <Bloque titulo="Ingredientes"><ul className="flex flex-wrap gap-3 rounded-foto bg-azul p-5 text-white">{[...DESPENSA, { clave: "otro", nombre: "Cualquier otro" }].map(({ clave, nombre }) => <li key={clave} className="w-20 text-center text-minima font-semibold"><Dibujo clave={clave} className="mx-auto h-14 w-14" />{nombre}</li>)}</ul></Bloque>
      <Bloque titulo="Logo"><div className="flex items-center gap-4 rounded-foto bg-azul p-5 text-destacado text-white"><Logo className="h-20 w-20" />La Mesada</div></Bloque>
      <Bloque titulo="Íconos"><ul className="flex flex-wrap gap-4">{Object.keys(ICONOS).map((nombre) => <li key={nombre} className="w-20 text-center text-minima"><Icono nombre={nombre} className="mx-auto h-8 w-8 text-azul" />{nombre}</li>)}</ul></Bloque>
      <Bloque titulo="Botones">
        <div className="flex flex-wrap gap-3">{["primario", "secundario", "outline", "fantasma", "peligro"].map((v) => <Boton key={v} variante={v}>{v}</Boton>)}</div>
        <div className="mt-4 flex flex-wrap gap-3"><Boton cargando>Guardando</Boton><Boton disabled>Deshabilitado</Boton></div>
      </Bloque>
      <Bloque titulo="Formularios">
        <div className="grid max-w-4xl gap-5 md:grid-cols-2">
          <CampoTexto label="Normal" ayuda="Una ayuda corta." placeholder="Tortilla" /><CampoTexto label="Con error" error="Escribí un nombre para la receta" defaultValue="" />
          <Selector label="Selector"><option>Todas</option></Selector><CampoTexto label="Deshabilitado" disabled value="No se puede editar" readOnly />
          <AreaTexto label="Texto largo" /><ElegirEstrellas valor={estrellas} registro={{ name: "estrellas", onChange: (e) => setEstrellas(Number(e.target.value)) }} />
        </div>
      </Bloque>
      <Bloque titulo="Recetas">
        <div className="grid max-w-4xl gap-8 md:grid-cols-2"><FilaReceta comparada={comparar(EJEMPLO, ["papa", "huevo", "cebolla", "jamon"])} /><PiezaReceta comparada={comparar(EJEMPLO, ["papa"])} /></div>
        <p className="mt-5 flex gap-3"><Estrellas valor={3} /><Estrellas valor={5} /></p>
      </Bloque>
      <Bloque titulo="Error"><MensajeError mensaje="No pudimos conectarnos con La Mesada. Revisá tu conexión y probá de nuevo." alReintentar={() => {}} /></Bloque>
      <Bloque titulo="Vacío"><EstadoVacio titulo="No hay recetas con esos filtros" texto="Probá con más tiempo o con otra palabra." dibujos={["papa", "tomate"]}><Boton variante="outline">Quitar los filtros</Boton></EstadoVacio></Bloque>
    </div>
  );
}
