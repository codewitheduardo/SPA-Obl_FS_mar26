import { joiResolver } from "@hookform/resolvers/joi";
import { useForm } from "react-hook-form";
import { Link, useLocation } from "react-router-dom";
import Boton from "../components/Boton.jsx";
import CampoClave from "../components/CampoClave.jsx";
import CampoTexto from "../components/CampoTexto.jsx";
import MensajeError from "../components/MensajeError.jsx";
import BotonGoogle from "../components/ingreso/BotonGoogle.jsx";
import PantallaIngreso from "../components/ingreso/PantallaIngreso.jsx";
import { useIngreso } from "../hooks/useIngreso.js";
import { loginSchema } from "../validators/auth.validators.js";

const MOTIVOS = [
  [/^\/recetas\/./, "Ingresá para comentar la receta. Después volvés adonde estabas."],
  [/^\/ia/, "Ingresá para pedirle una idea a la IA. Tus ingredientes te esperan."],
  [/^\/(favoritos|recetas-externas)/, "Ingresá para ver recetas del mundo y guardar tus favoritas."],
  [/^\/mis-recetas/, "Ingresá para seguir con tus recetas."],
];

export default function Login() {
  const { state } = useLocation();
  const { cargando, error, ingresar } = useIngreso();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: joiResolver(loginSchema), defaultValues: { email: "", password: "" } });
  const motivo = MOTIVOS.find(([ruta]) => ruta.test(state?.desde?.pathname ?? ""))?.[1] ?? "Para comentar, guardar favoritos, publicar recetas y pedirle ideas a la IA.";

  return (
    <PantallaIngreso titulo="Ingresar" texto={motivo}>
      <form noValidate onSubmit={handleSubmit((datos) => ingresar("/auth/login", datos))} className="space-y-5">
        <CampoTexto label="Correo" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <CampoClave label="Contraseña" autoComplete="current-password" error={errors.password?.message} {...register("password")} />
        <MensajeError mensaje={error} />
        <Boton type="submit" cargando={cargando} className="w-full">{cargando ? "Ingresando..." : "Ingresar"}</Boton>
      </form>
      <BotonGoogle deshabilitado={cargando} alIngresar={(idToken) => ingresar("/auth/google", { idToken })} />
      <p className="mt-6">¿No tenés cuenta? <Link to="/registro" state={state} className="enlace">Crear una cuenta</Link></p>
    </PantallaIngreso>
  );
}
