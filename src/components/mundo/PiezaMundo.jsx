import { useState } from "react";
import { Link } from "react-router-dom";
import { useFavorito } from "../../hooks/useFavorito.jsx";
import Icono from "../Icono.jsx";
import FotoReceta from "../recetas/FotoReceta.jsx";

// Receta de TheMealDB. El nombre está en inglés: se lo decimos al lector de pantalla.
export default function PiezaMundo({ meal, titulo: Titulo = "h3" }) {
  const { guardado, cargando, alternar } = useFavorito(meal.id);
  const [foto] = useState({ imagenUrl: meal.imagenUrl, ingredientes: [] });
  const origen = [meal.categoria, meal.cocina].filter(Boolean).join(", ");

  return (
    <li className="flex flex-col items-start">
      <Link to={`/recetas-externas/${meal.id}`} className="group block w-full rounded-foto">
        <FotoReceta receta={foto} className="mb-3 aspect-[1.25] rounded-foto" />
        <Titulo lang="en" className="text-balance text-pieza decoration-2 underline-offset-4 group-hover:underline max-sm:text-[1.125rem]">{meal.nombre}</Titulo>
      </Link>
      {origen && <p className="mt-0.5 text-nota text-gris">{origen}</p>}
      <button type="button" disabled={cargando} onClick={alternar} className="enlace inline-flex min-h-[2.75rem] items-center gap-1.5 disabled:opacity-60"><Icono nombre="corazon" relleno={guardado} className="h-4 w-4" /><span>{guardado ? "Quitar" : "Guardar"}<span className="sr-only" lang="en"> {meal.nombre}</span></span></button>
    </li>
  );
}
