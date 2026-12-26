import { useEffect } from "react";

// Mantiene la pantalla prendida mientras se cocina. Si el navegador no puede, no pasa nada.
export const usePantallaPrendida = (activa) => {
  useEffect(() => {
    if (!activa || !navigator.wakeLock) return;
    let bloqueo = null;
    let vigente = true;

    const pedir = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const nuevo = await navigator.wakeLock.request("screen");
        if (vigente) bloqueo = nuevo;
        else nuevo.release();
      } catch {
        bloqueo = null;
      }
    };

    pedir();
    document.addEventListener("visibilitychange", pedir); // se pierde al cambiar de aplicación
    return () => {
      vigente = false;
      document.removeEventListener("visibilitychange", pedir);
      bloqueo?.release();
    };
  }, [activa]);
};
