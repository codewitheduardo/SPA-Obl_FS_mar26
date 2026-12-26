import { useState } from "react";
import { clasesControl } from "../utils/clasesControl.js";
import Campo from "./Campo.jsx";

// Contraseña que se puede mostrar para revisarla, en vez de escribirla dos veces.
export default function CampoClave({ label, error, ayuda, ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <Campo label={label} error={error} ayuda={ayuda}>
      {(control) => (
        <div className="relative">
          <input {...control} {...props} type={visible ? "text" : "password"} className={`min-h-[3rem] pr-24 ${clasesControl(error)}`} />
          <button type="button" aria-label={visible ? "Ocultar la contraseña" : "Mostrar la contraseña"} onClick={() => setVisible(!visible)} className="enlace absolute inset-y-0.5 right-1 rounded-control px-3">{visible ? "Ocultar" : "Mostrar"}</button>
        </div>
      )}
    </Campo>
  );
}
