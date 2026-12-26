import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const ESPERA_MAXIMA = 3000;

// Al cambiar de pantalla arranca desde arriba y lleva el foco al título, o a la sección pedida (#comentarios).
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const primeraVez = useRef(true);

  useEffect(() => {
    const esEntrada = primeraVez.current;
    primeraVez.current = false;
    if (!hash) window.scrollTo(0, 0);
    if (esEntrada && !hash) return;

    // La pantalla puede tardar en llegar: se prueba hasta encontrarla.
    const limite = Date.now() + ESPERA_MAXIMA;
    const buscar = () => {
      const destino = hash ? document.getElementById(hash.slice(1)) : document.querySelector("main h1");
      if (destino) {
        clearInterval(reintento);
        if (hash) destino.scrollIntoView({ block: "start" });
        else destino.focus({ preventScroll: true });
      } else if (Date.now() > limite) clearInterval(reintento);
    };
    const reintento = setInterval(buscar, 100);
    return () => clearInterval(reintento);
  }, [pathname, hash]);

  return null;
}
