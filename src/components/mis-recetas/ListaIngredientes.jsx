import { useFieldArray, useWatch } from "react-hook-form";
import { clasesControl } from "../../utils/clasesControl.js";
import { leerIngrediente } from "../../utils/despensa.js";
import Boton from "../Boton.jsx";
import Dibujo from "../Dibujo.jsx";

// Un ingrediente por renglón. Enter abre el siguiente y se puede pegar una lista entera.
export default function ListaIngredientes({ control, register, errores }) {
  const { fields, insert, append, remove, update } = useFieldArray({ control, name: "ingredientes" });
  const valores = useWatch({ control, name: "ingredientes" });
  const general = errores?.root?.message ?? errores?.message;

  const conTeclado = (indice) => (evento) => {
    if (evento.key !== "Enter") return;
    evento.preventDefault();
    if (evento.target.value.trim()) insert(indice + 1, { valor: "" });
  };

  const alPegar = (indice) => (evento) => {
    const renglones = evento.clipboardData.getData("text").split(/\r?\n/).map((r) => r.replace(/^\s*[-•*]\s*/, "").trim()).filter(Boolean);
    if (renglones.length < 2) return;
    evento.preventDefault();
    if (!evento.target.value.trim()) remove(indice);
    insert(evento.target.value.trim() ? indice + 1 : indice, renglones.map((valor) => ({ valor })));
  };

  return (
    <fieldset aria-describedby="ayuda-ingredientes">
      <legend className="text-seccion">Ingredientes</legend>
      <p id="ayuda-ingredientes" className="mb-4 mt-1 text-gris">Uno por renglón, con su cantidad. También podés pegar la lista entera.</p>
      <ol className="space-y-3">
        {fields.map((campo, indice) => {
          const error = errores?.[indice]?.valor?.message;
          const texto = valores?.[indice]?.valor?.trim();
          const { clave } = texto ? leerIngrediente(texto) : {};
          return (
            <li key={campo.id}>
              <div className="flex items-center gap-2">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-control bg-azulejo">{texto && <Dibujo clave={clave} className="h-9 w-9" />}</span>
                <input
                  aria-label={`Ingrediente ${indice + 1}`} aria-invalid={error ? true : undefined} aria-describedby={error ? `error-ingrediente-${indice}` : undefined}
                  placeholder={indice === 0 ? "500 g de papas" : undefined} autoComplete="off" enterKeyHint="next"
                  className={`min-h-[3rem] ${clasesControl(error)}`} {...register(`ingredientes.${indice}.valor`)} onKeyDown={conTeclado(indice)} onPaste={alPegar(indice)}
                />
                <button type="button" onClick={() => (fields.length > 1 ? remove(indice) : update(0, { valor: "" }))} className="enlace min-h-[3rem] shrink-0 px-2">Quitar<span className="sr-only"> ingrediente {indice + 1}</span></button>
              </div>
              {error && <p id={`error-ingrediente-${indice}`} className="ml-14 mt-1 text-nota font-semibold text-rojo">{error}</p>}
            </li>
          );
        })}
      </ol>
      {general && <p role="alert" className="mt-2 text-nota font-semibold text-rojo">{general}</p>}
      <Boton type="button" icono="mas" variante="outline" className="mt-4" onClick={() => append({ valor: "" })}>Agregar ingrediente</Boton>
    </fieldset>
  );
}
