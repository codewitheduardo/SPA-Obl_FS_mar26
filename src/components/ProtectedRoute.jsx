import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";

// Sin sesión, manda a ingresar y recuerda adónde iba la persona para llevarla después.
export default function ProtectedRoute() {
  const autenticado = useSelector((state) => state.auth.autenticado && state.auth.token);
  const ubicacion = useLocation();

  if (!autenticado) return <Navigate to="/login" replace state={{ desde: ubicacion }} />;
  return <Outlet />;
}
