import { Suspense } from "react";
import { useSelector } from "react-redux";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import Cargando from "./Cargando.jsx";
import Icono from "./Icono.jsx";
import LimiteError from "./LimiteError.jsx";
import Logo from "./Logo.jsx";
import MenuCuenta from "./MenuCuenta.jsx";

const claseEnlace = "flex min-h-[2.75rem] items-center gap-2 px-2 font-semibold decoration-yema decoration-[3px] underline-offset-[7px] hover:underline sm:px-3 aria-[current=page]:underline";

export default function LayoutMesada() {
  const autenticado = useSelector((state) => state.auth.autenticado);
  const ubicacion = useLocation();
  const enIngreso = ["/login", "/registro"].includes(ubicacion.pathname);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#contenido" className="absolute left-4 top-2 z-40 -translate-y-20 rounded-control bg-yema px-4 py-3 font-bold focus:translate-y-0">Ir al contenido</a>
      <header className="flex items-center bg-azul px-orilla py-2 text-white">
        <Link to="/" className="mr-auto flex min-h-[2.75rem] items-center gap-2 whitespace-nowrap text-[1.3125rem] font-bold max-[359px]:gap-1.5 max-[359px]:text-[1.125rem] sm:text-[1.4375rem]"><Logo className="h-9 w-9 max-[359px]:h-7 max-[359px]:w-7" />La Mesada</Link>
        <nav aria-label="Principal" className="-mr-2 flex sm:-mr-3 items-center">
          <NavLink to="/recetas" end className={claseEnlace}><Icono nombre="libro" className="h-5 w-5 max-sm:hidden" />Recetas</NavLink>
          {autenticado ? <MenuCuenta /> : <Link to="/login" state={enIngreso ? ubicacion.state : { desde: ubicacion }} className={claseEnlace}><Icono nombre="persona" className="h-5 w-5 max-sm:hidden" />Ingresar</Link>}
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
