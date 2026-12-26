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
import { registroSchema } from "../validators/auth.validators.js";

const ROLES = [
  ["lector", "Cocinar", "Comentar recetas, guardar favoritos y pedirle ideas a la IA."],
  ["chef", "Cocinar y publicar", "Todo lo anterior, y además publicar tus propias recetas."],
];

export default function Registro() {
  const { state } = useLocation();
  const { cargando, error, ingresar } = useIngreso();
  const { register, handleSubmit, getValues, formState: { errors } } = useForm({ resolver: joiResolver(registroSchema), defaultValues: { nombre: "", email: "", password: "", rol: "lector" } });

  return (
    <PantallaIngreso titulo="Crear una cuenta" texto="Es gratis. Para mirar y cocinar las recetas publicadas no hace falta.">
      <form noValidate onSubmit={handleSubmit((datos) => ingresar("/auth/register", datos))} className="space-y-5">
        <fieldset aria-describedby="nota-rol">
          <legend className="mb-1.5 text-nota font-semibold">¿Para qué la vas a usar?</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {ROLES.map(([rol, nombre, detalle]) => (
              <label key={rol} className="cursor-pointer rounded-control bg-white p-4 ring-2 ring-inset ring-tinta has-[:checked]:bg-azulejo has-[:checked]:ring-4 has-[:checked]:ring-azul has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-noche">
                <span className="flex items-center gap-2 font-bold"><input type="radio" value={rol} className="h-5 w-5 accent-azul focus-visible:shadow-none focus-visible:outline-none" {...register("rol")} />{nombre}</span>
                <span className="mt-1 block text-nota text-gris">{detalle}</span>
              </label>
            ))}
          </div>
          <p id="nota-rol" className="mt-1.5 text-nota text-gris">Por ahora no se puede cambiar después.</p>
        </fieldset>
        <CampoTexto label="Nombre" autoComplete="name" ayuda="Es el que se ve en tus recetas y comentarios." error={errors.nombre?.message} {...register("nombre")} />
        <CampoTexto label="Correo" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <CampoClave label="Contraseña" autoComplete="new-password" ayuda="Al menos 6 caracteres." error={errors.password?.message} {...register("password")} />
        <MensajeError mensaje={error} />
        <Boton type="submit" cargando={cargando} className="w-full">{cargando ? "Creando la cuenta..." : "Crear la cuenta"}</Boton>
      </form>
      <BotonGoogle deshabilitado={cargando} alIngresar={(idToken) => ingresar("/auth/google", { idToken, rol: getValues("rol") })} />
      <p className="mt-6">¿Ya tenés cuenta? <Link to="/login" state={state} className="enlace">Ingresar</Link></p>
    </PantallaIngreso>
  );
}
