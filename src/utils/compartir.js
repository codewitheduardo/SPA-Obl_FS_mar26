import { toast } from "react-toastify";

export const copiar = async (texto, aviso) => {
  try {
    await navigator.clipboard.writeText(texto);
    toast.success(aviso);
  } catch {
    toast.info(texto, { autoClose: false });
  }
};

// En el celular abre el menú para compartir; en la compu copia el enlace.
export const compartir = async ({ titulo, url }) => {
  if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
    try {
      await navigator.share({ title: titulo, url });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  await copiar(url, "Enlace copiado");
};
