import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import api from "../api/api.js";
import AvatarUsuario from "../components/AvatarUsuario.jsx";
import ElegirFoto from "../components/ElegirFoto.jsx";
import MensajeError from "../components/MensajeError.jsx";
import Pagina from "../components/Pagina.jsx";
import PlanActual from "../components/cuenta/PlanActual.jsx";
import { actualizarUsuarioAutenticado } from "../features/authSlice.js";
import { fotoAncho } from "../utils/fotos.js";
import { RECETAS_PLUS } from "../utils/plan.js";

const TIPOS = {
  chef: "Cocinar y publicar",
  lector: "Cocinar",
};

export default function Perfil() {
  const dispatch = useDispatch();
  const usuario = useSelector((state) => state.auth.usuario);
  const [estado, setEstado] = useState({ subiendo: false, vista: null, error: null });

  const cambiarFoto = async (archivo, vista) => {
    setEstado({ subiendo: true, vista, error: null });
    try {
      const formulario = new FormData();
      formulario.append("foto", archivo);
      const { data } = await api.patch("/usuarios/foto", formulario);
      dispatch(actualizarUsuarioAutenticado(data.data));
      setEstado({ subiendo: false, vista: null, error: null });
      toast.success("Foto cambiada");
    } catch (error) {
      setEstado({ subiendo: false, vista: null, error: `${error.message}. Tu foto anterior sigue igual.`.replace("..", ".") });
    }
  };

  const datos = [
    ["Nombre", usuario?.nombre],
    ["Correo", usuario?.email],
    ["Tipo de cuenta", TIPOS[usuario?.rol]],
  ];

  return (
    <Pagina titulo="Perfil">
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <AvatarUsuario foto={estado.vista ?? fotoAncho(usuario?.foto ?? "", 256)} nombre={usuario?.nombre} className="h-32 w-32 text-[3.5rem]" />
        <div>
          <ElegirFoto texto={usuario?.foto ? "Cambiar la foto" : "Elegir una foto"} alElegir={cambiarFoto} />
          <p role="status" className="mt-2 text-nota text-gris">{estado.subiendo ? "Subiendo la foto..." : "Se ve en la barra de arriba y al lado de tus comentarios."}</p>
        </div>
      </div>
      {estado.error && <div className="mt-4 max-w-2xl"><MensajeError mensaje={estado.error} /></div>}
      <dl className="mt-8 max-w-2xl divide-y-2 divide-azulejo">
        {datos.map(([nombre, valor]) => (
          <div key={nombre} className="grid gap-x-6 py-4 sm:grid-cols-[10rem_minmax(0,1fr)]">
            <dt className="text-gris">{nombre}</dt>
            <dd className="font-semibold [overflow-wrap:anywhere]">{valor}</dd>
          </div>
        ))}
      </dl>
      {usuario?.rol === "chef" && (
        <section aria-labelledby="plan" className="mt-8">
          <h2 id="plan" className="mb-2 text-seccion">Plan {usuario.plan === "premium" ? "Premium" : "Plus"}</h2>
          <PlanActual plan={usuario.plan} limite={RECETAS_PLUS} />
        </section>
      )}
    </Pagina>
  );
}
