import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import api from "../../api/api.js";
import { actualizarUsuarioAutenticado } from "../../features/authSlice.js";
import Boton from "../Boton.jsx";
import MensajeError from "../MensajeError.jsx";

export default function PlanActual({ plan, usadas, limite }) {
  const dispatch = useDispatch();
  const [estado, setEstado] = useState({ cargando: false, error: null });

  if (plan === "premium") return <p className="max-w-prose">Tenés el plan Premium: podés guardar todas las recetas que quieras.</p>;

  const cambiar = async () => {
    setEstado({ cargando: true, error: null });
    try {
      const { data } = await api.patch("/usuarios/plan", { plan: "premium" });
      dispatch(actualizarUsuarioAutenticado(data.data.usuario));
      toast.success("Pasaste a Premium");
    } catch (error) {
      // Ya era Premium: el cambio se hizo desde otro lado.
      if (error.estado === 409) return dispatch(actualizarUsuarioAutenticado({ plan: "premium" }));
      setEstado({ cargando: false, error: error.message });
    }
  };

  return (
    <div className="max-w-prose">
      <p>El plan Plus guarda hasta {limite} recetas{usadas == null ? "" : ` y ya tenés ${usadas}`}. Premium no tiene límite y no cuesta nada.</p>
      {estado.error && <div className="mt-4"><MensajeError mensaje={estado.error} /></div>}
      <Boton type="button" variante="secundario" className="mt-4" cargando={estado.cargando} onClick={cambiar}>{estado.cargando ? "Cambiando..." : "Pasar a Premium"}</Boton>
    </div>
  );
}
