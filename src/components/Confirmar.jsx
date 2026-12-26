import { useState } from "react";
import Boton from "./Boton.jsx";
import Dialogo from "./Dialogo.jsx";
import MensajeError from "./MensajeError.jsx";

// Pregunta antes de algo que no se puede deshacer. `alConfirmar` hace el trabajo y cierra.
export default function Confirmar({ titulo, texto, accion, enCurso, alConfirmar, alCerrar }) {
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const confirmar = async () => {
    setCargando(true);
    setError(null);
    try {
      await alConfirmar();
    } catch (errorApi) {
      setError(errorApi.message);
      setCargando(false);
    }
  };

  return (
    <Dialogo titulo={titulo} alCerrar={alCerrar}>
      <p className="mt-2 text-guia">{texto}</p>
      {error && <div className="mt-4"><MensajeError mensaje={error} /></div>}
      <div className="mt-6 flex flex-wrap gap-3">
        <Boton type="button" variante="peligro" cargando={cargando} onClick={confirmar}>{cargando ? enCurso : accion}</Boton>
        <Boton type="button" variante="outline" data-inicio onClick={alCerrar}>Cancelar</Boton>
      </div>
    </Dialogo>
  );
}
