import { useEffect } from "react";

export const useTitulo = (titulo) => {
  useEffect(() => {
    document.title = titulo ? `${titulo} | La Mesada` : "La Mesada: qué cocinar con lo que tenés";
  }, [titulo]);
};
