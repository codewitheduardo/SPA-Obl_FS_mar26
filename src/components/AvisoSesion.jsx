import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { alVencerSesion } from "../api/api.js";
import { cerrarSesion } from "../features/authSlice.js";

// Cuando la API avisa que la sesión venció, la cierra. ProtectedRoute lleva a ingresar y recuerda adónde volver.
export default function AvisoSesion() {
  const dispatch = useDispatch();

  useEffect(() => {
    alVencerSesion(() => {
      dispatch(cerrarSesion());
      toast.info("Tu sesión venció. Volvé a ingresar para seguir.", { toastId: "sesion-vencida" });
    });
  }, [dispatch]);

  return null;
}
