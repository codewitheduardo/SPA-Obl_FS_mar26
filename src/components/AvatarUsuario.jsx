import { useState } from "react";

// Foto de la persona, o su inicial si no tiene o no abre.
export default function AvatarUsuario({ foto, nombre = "", className = "h-11 w-11 text-pieza" }) {
  const [falla, setFalla] = useState(null);
  const clases = `shrink-0 rounded-full ${className}`;

  if (foto && falla !== foto) {
    return <img src={foto} alt="" referrerPolicy="no-referrer" onError={() => setFalla(foto)} className={`object-cover ${clases}`} />;
  }
  return <span aria-hidden="true" className={`grid place-items-center bg-azulejo font-bold text-azul ${clases}`}>{(nombre.trim()[0] ?? "?").toUpperCase()}</span>;
}
