import { useEffect } from "react";

export const useTitulo = (titulo) => {
  useEffect(() => {
    document.title = titulo ? `${titulo} | Cook Book` : "Cook Book: qué cocinar con lo que tenés";
  }, [titulo]);
};
