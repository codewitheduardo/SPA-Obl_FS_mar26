import { useId } from "react";

// Etiqueta, control y error unidos. El error se anuncia y queda asociado al control.
export default function Campo({ label, error, ayuda, className = "", children }) {
  const id = useId();
  const idDetalle = `${id}-detalle`;
  const detalle = error || ayuda;

  return (
    <div className={className}>
      {label && <label htmlFor={id} className="mb-1.5 block text-nota font-semibold">{label}</label>}
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": detalle ? idDetalle : undefined })}
      {detalle && (
        <p id={idDetalle} className={`mt-1.5 text-nota ${error ? "font-semibold text-rojo" : "text-gris"}`}>{detalle}</p>
      )}
    </div>
  );
}
