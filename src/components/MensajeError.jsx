import Boton from "./Boton.jsx";

// Dice qué pasó y, si se puede, ofrece reintentar.
export default function MensajeError({ mensaje, alReintentar }) {
  if (!mensaje) return null;

  return (
    <div role="alert" className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-control bg-[#fdecee] px-5 py-4 text-rojo">
      <p className="min-w-0 flex-1 basis-60 font-semibold">{mensaje}</p>
      {alReintentar && <Boton type="button" variante="outline" onClick={alReintentar}>Probar de nuevo</Boton>}
    </div>
  );
}
