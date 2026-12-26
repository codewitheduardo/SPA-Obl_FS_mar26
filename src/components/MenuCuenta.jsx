import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { cerrarSesion } from "../features/authSlice.js";
import { fotoAncho } from "../utils/fotos.js";
import AvatarUsuario from "./AvatarUsuario.jsx";
import Icono from "./Icono.jsx";

const claseItem = "flex min-h-[2.75rem] w-full items-center gap-3 rounded-control px-3 text-left font-semibold hover:bg-azulejo";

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
    ["/dashboard", "Mi cocina", "olla"],
    ...(usuario?.rol === "chef" ? [["/mis-recetas", "Mis recetas", "libro"], ["/categorias", "Categorías", "etiqueta"]] : []),
    ["/favoritos", "Favoritos", "corazon"],
    ["/recetas-externas", "Recetas del mundo", "mundo"],
    ["/ia", "Pedir una idea a la IA", "idea"],
    ["/perfil", "Perfil", "persona"],
  ];

  const salir = () => {
    dispatch(cerrarSesion());
    setAbierto(false);
    navigate("/");
  };

  const foto = fotoAncho(usuario?.foto ?? "", 96);
  const nombre = usuario?.nombre?.trim() || "Mi cuenta";

  return (
    <div ref={caja} className="relative">
      <button ref={boton} type="button" aria-expanded={abierto} aria-controls="menu-cuenta" onClick={() => setAbierto(!abierto)} className="group flex min-h-[2.75rem] items-center gap-2 px-2 font-semibold sm:px-3">
        <AvatarUsuario foto={foto} nombre={nombre} className="h-9 w-9 text-[1.125rem]" />
        <span className="max-w-[18ch] truncate py-2 decoration-yema decoration-[3px] underline-offset-[7px] group-hover:underline max-sm:sr-only">{usuario?.nombre?.trim().split(" ")[0] || "Mi cuenta"}</span>
        <svg viewBox="0 0 12 8" aria-hidden="true" className={`h-2 w-3 ${abierto ? "rotate-180" : ""}`}><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
      {abierto && (
        <div id="menu-cuenta" className="absolute right-0 top-full z-30 w-64 rounded-foto bg-white p-2 text-tinta ring-2 ring-tinta">
          <div className="mb-2 flex items-center gap-3 rounded-control bg-azulejo p-3">
            <AvatarUsuario foto={foto} nombre={nombre} className="h-12 w-12 bg-white text-pieza" />
            <p className="min-w-0 font-bold leading-tight [overflow-wrap:anywhere]">{nombre}</p>
          </div>
          <ul>
            {enlaces.map(([ruta, texto, icono]) => (
              <li key={ruta}><Link to={ruta} onClick={() => setAbierto(false)} className={claseItem}><Icono nombre={icono} className="h-5 w-5 text-azul" />{texto}</Link></li>
            ))}
            <li><button type="button" onClick={salir} className={claseItem}><Icono nombre="salir" className="h-5 w-5 text-azul" />Cerrar sesión</button></li>
          </ul>
        </div>
      )}
    </div>
  );
}
