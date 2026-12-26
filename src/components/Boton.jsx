import { Link } from "react-router-dom";
import Icono from "./Icono.jsx";

const VARIANTES = {
  primario: "bg-yema text-tinta hover:bg-yema-clara",
  secundario: "bg-azul text-white hover:bg-noche",
  outline: "bg-white text-tinta ring-2 ring-inset ring-tinta hover:bg-azulejo",
  fantasma: "text-tinta underline decoration-2 underline-offset-4 hover:bg-azulejo",
  peligro: "bg-rojo text-white hover:bg-[#8f1022]",
};

// Con `to` es un enlace con aspecto de botón. Con `cargando` avisa y no se puede repetir la acción.
export default function Boton({ children, variante = "primario", className = "", to, icono, cargando = false, disabled = false, ...props }) {
  const clases = `inline-flex min-h-[3rem] max-w-full items-center justify-center gap-2 rounded-control px-6 py-2.5 text-center font-bold leading-tight transition-colors duration-150 disabled:cursor-not-allowed disabled:bg-azulejo disabled:text-gris disabled:no-underline disabled:ring-0 ${VARIANTES[variante]} ${className}`;

  const dibujo = icono && <Icono nombre={icono} className="h-[1.300em] w-[1.300em]" />;

  if (to) return <Link to={to} className={clases} {...props}>{dibujo}{children}</Link>;

  return (
    <button className={clases} disabled={disabled || cargando} aria-busy={cargando || undefined} {...props}>
      {cargando && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}
      {!cargando && dibujo}
      {children}
    </button>
  );
}
