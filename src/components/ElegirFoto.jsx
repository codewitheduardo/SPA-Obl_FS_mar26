import { useEffect, useState } from "react";
import { prepararImagen } from "../utils/imagenes.js";
import Icono from "./Icono.jsx";

// Botón para elegir una foto. Entrega el archivo listo para subir y una dirección para mostrarlo.
export default function ElegirFoto({ texto, alElegir, children }) {
  const [estado, setEstado] = useState({ preparando: false, error: null });
  const [vista, setVista] = useState(null);

  useEffect(() => () => {
    if (vista) URL.revokeObjectURL(vista);
  }, [vista]);

  const elegir = async (evento) => {
    const archivo = evento.target.files?.[0];
    evento.target.value = "";
    if (!archivo) return;

    setEstado({ preparando: true, error: null });
    try {
      const foto = await prepararImagen(archivo);
      const url = URL.createObjectURL(foto);
      setVista(url);
      alElegir(foto, url);
      setEstado({ preparando: false, error: null });
    } catch (error) {
      setEstado({ preparando: false, error: error.message });
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex min-h-[3rem] cursor-pointer items-center gap-2 rounded-control bg-white px-6 font-bold ring-2 ring-inset ring-tinta hover:bg-azulejo has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-noche">
          <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={elegir} />
          <Icono nombre="camara" />
          {estado.preparando ? "Preparando la foto..." : texto}
        </label>
        {children}
      </div>
      {estado.error && <p role="alert" className="mt-2 font-semibold text-rojo">{estado.error}</p>}
    </div>
  );
}
