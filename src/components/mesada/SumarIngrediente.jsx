import { useId, useState } from "react";
import { claveLibre, nombreDeClave } from "../../utils/despensa.js";

export default function SumarIngrediente({ claves, alSumar }) {
  const id = useId();
  const [texto, setTexto] = useState("");
  const [aviso, setAviso] = useState("");

  const enviar = (evento) => {
    evento.preventDefault();
    if (!texto.trim()) return;

    const clave = claveLibre(texto);
    if (!clave) {
      setAviso("Sal, aceite, agua y condimentos ya los damos por contados.");
    } else if (claves.includes(clave)) {
      setAviso(`${nombreDeClave(clave)} ya está en la mesada.`);
    } else {
      setAviso("");
      alSumar(clave);
    }
    setTexto("");
  };

  return (
    <form onSubmit={enviar} className="min-w-0 flex-1 basis-64">
      <label htmlFor={id} className="mb-1.5 block text-nota font-semibold">¿Tenés otra cosa?</label>
      <div className="flex max-w-sm gap-2">
        <input id={id} value={texto} onChange={(e) => { setTexto(e.target.value); setAviso(""); }} maxLength={40} autoComplete="off" enterKeyHint="done" placeholder="Berenjena, choclo, crema" className="min-h-[3rem] w-full min-w-0 rounded-control bg-white px-3.5 text-cuerpo text-tinta placeholder:text-gris" />
        <button type="submit" className="min-h-[3rem] rounded-control bg-noche px-5 font-bold hover:bg-[#091a59]">Sumar</button>
      </div>
      <p role="status" className="text-nota text-niebla [&:not(:empty)]:mt-1.5">{aviso}</p>
    </form>
  );
}
