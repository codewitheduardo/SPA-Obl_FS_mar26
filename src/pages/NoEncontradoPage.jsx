import Boton from "../components/Boton.jsx";
import { useTitulo } from "../hooks/useTitulo.js";

export default function NoEncontrado() {
  useTitulo("Página no encontrada");

  return (
    <div className="px-orilla py-14">
      <h1 tabIndex={-1} className="text-titulo">Esta página no existe</h1>
      <p className="mb-6 mt-3 max-w-prose text-guia text-gris">El enlace puede estar mal escrito o la página cambió de lugar.</p>
      <Boton to="/">Ir a la mesada</Boton>
    </div>
  );
}
