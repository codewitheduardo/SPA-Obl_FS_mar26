// Aspecto compartido por los campos de texto, las áreas y los selectores.
export const clasesControl = (error) =>
  `block w-full min-w-0 rounded-control border-2 bg-white px-3.5 py-2 text-cuerpo text-tinta placeholder:text-gris disabled:cursor-not-allowed disabled:border-gris disabled:bg-azulejo disabled:text-gris ${error ? "border-rojo" : "border-tinta"}`;
