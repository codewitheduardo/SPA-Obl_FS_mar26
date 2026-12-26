import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { cerrarSesion } from "../features/authSlice.js";

const claseItem = "flex min-h-[2.75rem] w-full items-center rounded-control px-4 text-left font-semibold hover:bg-azulejo";

export default function MenuCuenta() {
  const usuario = useSelector((state) => state.auth.usuario);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [abierto, setAbierto] = useState(false);
  const caja = useRef(null);
  const boton = useRef(null);

  useEffect(() => {
    if (!abierto) return;
    const afuera = (evento) => {
      if (!caja.current?.contains(evento.target)) setAbierto(false);
    };
    const escape = (evento) => {
      if (evento.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    document.addEventListener("pointerdown", afuera);
    document.addEventListener("focusin", afuera);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", afuera);
      document.removeEventListener("focusin", afuera);
      document.removeEventListener("keydown", escape);
    };
  }, [abierto]);

  const enlaces = [
    ["/dashboard", "Mi cocina"],
    ...(usuario?.rol === "chef" ? [["/mis-recetas", "Mis recetas"], ["/categorias", "Categorías"]] : []),
    ["/favoritos", "Favoritos"],
    ["/recetas-externas", "Recetas del mundo"],
    ["/ia", "Pedir una idea a la IA"],
    ["/perfil", "Perfil"],
  ];

  const salir = () => {
    dispatch(cerrarSesion());
    setAbierto(false);
    navigate("/");
  };

  return (
    <div ref={caja} className="relative">
      <button ref={boton} type="button" aria-expanded={abierto} aria-controls="menu-cuenta" onClick={() => setAbierto(!abierto)} className="flex min-h-[2.75rem] items-center gap-2 px-3 font-semibold decoration-yema decoration-[3px] underline-offset-[7px] hover:underline">
        <span className="max-w-[9ch] truncate sm:max-w-[18ch]">{usuario?.nombre?.split(" ")[0] || "Mi cuenta"}</span>
        <svg viewBox="0 0 12 8" aria-hidden="true" className={`h-2 w-3 ${abierto ? "rotate-180" : ""}`}><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
      {abierto && (
        <div id="menu-cuenta" className="absolute right-0 top-full z-30 w-64 rounded-foto bg-white p-2 text-tinta ring-2 ring-tinta">
          <ul>
            {enlaces.map(([ruta, texto]) => (
              <li key={ruta}><Link to={ruta} onClick={() => setAbierto(false)} className={claseItem}>{texto}</Link></li>
            ))}
            <li><button type="button" onClick={salir} className={claseItem}>Cerrar sesión</button></li>
          </ul>
        </div>
      )}
    </div>
  );
}
