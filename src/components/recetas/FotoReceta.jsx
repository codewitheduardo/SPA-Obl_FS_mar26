import { useState } from "react";
import { comparar } from "../../utils/despensa.js";
import { fotoAncho } from "../../utils/fotos.js";
import Dibujo from "../Dibujo.jsx";

// Sin foto, o si la foto no abre, la receta se muestra con sus ingredientes.
export default function FotoReceta({ receta, alt = "", ancho = 640, prioridad = false, className = "", claseDibujo = "w-[29%]" }) {
  const original = receta.imagenUrl || "";
  const candidatas = [...new Set([fotoAncho(original, ancho), original])].filter(Boolean);
  const [fallas, setFallas] = useState({ url: original, cantidad: 0 });
  const src = candidatas[fallas.url === original ? fallas.cantidad : 0];

  if (src) {
    return (
      <div className={`overflow-hidden bg-azulejo ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={prioridad ? "eager" : "lazy"}
          fetchPriority={prioridad ? "high" : undefined}
          decoding="async"
          className="h-full w-full object-cover"
          onError={() => setFallas(({ url, cantidad }) => ({ url: original, cantidad: url === original ? cantidad + 1 : 1 }))}
        />
      </div>
    );
  }

  const { principales } = comparar(receta);
  return (
    <div className={`flex flex-wrap content-center items-center justify-center gap-x-[2%] overflow-hidden bg-azul p-[4%] ${className}`}>
      {(principales.length ? principales : [{ clave: "otro" }]).slice(0, 5).map(({ clave }) => (
        <Dibujo key={clave} clave={clave} className={`h-auto max-h-[46%] ${claseDibujo}`} />
      ))}
    </div>
  );
}
