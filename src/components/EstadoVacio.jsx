import Dibujo from "./Dibujo.jsx";

// Una pantalla vacía dice qué pasa y ofrece el próximo paso (en `children`).
export default function EstadoVacio({ titulo, texto, dibujos = ["otro"], principal = false, children }) {
  const Titulo = principal ? "h1" : "h2";

  return (
    <div className="py-10">
      <div className="mb-4 flex gap-1" aria-hidden="true">
        {dibujos.map((clave) => <Dibujo key={clave} clave={clave} className="h-16 w-16" />)}
      </div>
      <Titulo tabIndex={principal ? -1 : undefined} className={`text-balance ${principal ? "text-titulo" : "text-seccion"}`}>{titulo}</Titulo>
      {texto && <p className="mt-2 max-w-prose text-guia text-gris">{texto}</p>}
      {children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}
