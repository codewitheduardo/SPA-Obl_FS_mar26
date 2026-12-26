import { Suspense } from "react";
import { useSelector } from "react-redux";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import Cargando from "./Cargando.jsx";
import LimiteError from "./LimiteError.jsx";
import MenuCuenta from "./MenuCuenta.jsx";

const claseEnlace = "flex min-h-[2.75rem] items-center px-3 font-semibold decoration-yema decoration-[3px] underline-offset-[7px] hover:underline aria-[current=page]:underline";

export default function LayoutMesada() {
  const autenticado = useSelector((state) => state.auth.autenticado);
  const ubicacion = useLocation();
  const enIngreso = ["/login", "/registro"].includes(ubicacion.pathname);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#contenido" className="absolute left-4 top-2 z-40 -translate-y-20 rounded-control bg-yema px-4 py-3 font-bold focus:translate-y-0">Ir al contenido</a>
      <header className="flex items-center bg-azul px-orilla py-2 text-white">
        <Link to="/" className="mr-auto flex min-h-[2.75rem] items-center text-[1.3125rem] font-bold sm:text-[1.4375rem]">Cook Book</Link>
        <nav aria-label="Principal" className="-mr-3 flex items-center">
          <NavLink to="/recetas" end className={claseEnlace}>Recetas</NavLink>
          {autenticado ? <MenuCuenta /> : <Link to="/login" state={enIngreso ? ubicacion.state : { desde: ubicacion }} className={claseEnlace}>Ingresar</Link>}
        </nav>
      </header>
      <main id="contenido" tabIndex={-1} data-foco className="flex flex-1 flex-col">
        <LimiteError key={ubicacion.pathname}>
          <Suspense fallback={<Cargando />}>
            <Outlet />
          </Suspense>
        </LimiteError>
      </main>
    </div>
  );
}
