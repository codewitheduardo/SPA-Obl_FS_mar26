import { useEffect, useRef, useState } from "react";

const CLIENTE = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const ID_SCRIPT = "google-identity-services";

const cargarGoogle = () =>
  new Promise((resolver, rechazar) => {
    if (window.google?.accounts?.id) return resolver();
    const script = document.getElementById(ID_SCRIPT) ?? Object.assign(document.createElement("script"), { id: ID_SCRIPT, src: "https://accounts.google.com/gsi/client", async: true });
    script.addEventListener("load", resolver, { once: true });
    script.addEventListener("error", () => { script.remove(); rechazar(); }, { once: true });
    if (!script.isConnected) document.head.appendChild(script);
  });

// Sin configurar no aparece: siempre queda el ingreso con correo.
export default function BotonGoogle({ alIngresar, deshabilitado }) {
  const caja = useRef(null);
  const ultimo = useRef(alIngresar);
  const [estado, setEstado] = useState("cargando");

  useEffect(() => {
    ultimo.current = alIngresar;
  }, [alIngresar]);

  useEffect(() => {
    if (!CLIENTE) return;
    let vigente = true;
    cargarGoogle()
      .then(() => {
        if (!vigente || !caja.current) return;
        window.google.accounts.id.initialize({ client_id: CLIENTE, callback: ({ credential }) => credential && ultimo.current(credential) });
        window.google.accounts.id.renderButton(caja.current, { theme: "outline", size: "large", text: "continue_with", locale: "es", width: Math.min(caja.current.offsetWidth, 400) });
        setEstado("listo");
      })
      .catch(() => vigente && setEstado("falla"));
    return () => { vigente = false; };
  }, []);

  if (!CLIENTE) return null;

  return (
    <div className="mt-6 border-t-2 border-azulejo pt-6">
      <div ref={caja} inert={deshabilitado || undefined} className={`min-h-[44px] ${deshabilitado ? "opacity-50" : ""}`} />
      {estado === "cargando" && <p role="status" className="text-gris">Cargando el ingreso con Google...</p>}
      {estado === "falla" && <p role="status" className="text-gris">No pudimos cargar el ingreso con Google. Podés usar tu correo.</p>}
    </div>
  );
}
