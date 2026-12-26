import { useEffect, useState } from "react";

// Pide algo a la API cada vez que cambia `clave`. `pedir` se define fuera del componente.
export const usePedido = (pedir, clave) => {
  const [estado, setEstado] = useState({ de: null });
  const [intento, setIntento] = useState(0);
  const actual = `${clave}#${intento}`;

  useEffect(() => {
    let vigente = true;
    pedir(clave).then(
      (datos) => vigente && setEstado({ de: actual, datos }),
      (error) => vigente && setEstado({ de: actual, error }),
    );
    return () => { vigente = false; };
  }, [pedir, clave, actual]);

  const listo = estado.de === actual;
  return { cargando: !listo, datos: listo ? estado.datos : undefined, error: listo ? estado.error : undefined, recargar: () => setIntento((n) => n + 1) };
};
