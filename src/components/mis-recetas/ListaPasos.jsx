import { useFieldArray } from "react-hook-form";
import { clasesControl } from "../../utils/clasesControl.js";
import Boton from "../Boton.jsx";

export default function ListaPasos({ control, register, errores }) {
  const { fields, append, remove, update, swap } = useFieldArray({ control, name: "pasos" });
  const general = errores?.root?.message ?? errores?.message;

  return (
    <fieldset aria-describedby="ayuda-pasos">
      <legend className="text-seccion">Preparación</legend>
      <p id="ayuda-pasos" className="mb-4 mt-1 text-gris">En el modo cocina cada paso ocupa una pantalla. Si escribís «10 minutos», ese paso lleva un temporizador.</p>
      <ol className="space-y-5">
        {fields.map((campo, indice) => {
          const error = errores?.[indice]?.valor?.message;
          return (
            <li key={campo.id} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-2">
              <span aria-hidden="true" className="pt-1 text-[2rem] font-bold leading-none text-azul">{indice + 1}</span>
              <div>
                <textarea rows={2} aria-label={`Paso ${indice + 1}`} aria-invalid={error ? true : undefined} aria-describedby={error ? `error-paso-${indice}` : undefined} placeholder={indice === 0 ? "Pelá las papas y cortalas en rodajas finas." : undefined} className={clasesControl(error)} {...register(`pasos.${indice}.valor`)} />
                {error && <p id={`error-paso-${indice}`} className="mt-1 text-nota font-semibold text-rojo">{error}</p>}
                <div className="flex gap-5">
                  {indice > 0 && <button type="button" onClick={() => swap(indice, indice - 1)} className="enlace min-h-[2.75rem]">Subir<span className="sr-only"> el paso {indice + 1}</span></button>}
                  <button type="button" onClick={() => (fields.length > 1 ? remove(indice) : update(0, { valor: "" }))} className="enlace min-h-[2.75rem]">Quitar<span className="sr-only"> el paso {indice + 1}</span></button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      {general && <p role="alert" className="mt-2 text-nota font-semibold text-rojo">{general}</p>}
      <Boton type="button" icono="mas" variante="outline" className="mt-4" onClick={() => append({ valor: "" })}>Agregar paso</Boton>
    </fieldset>
  );
}
