export function esRecetaBorrador(receta = {}) {
  return receta.estado === "borrador";
}

export function obtenerId(valor) {
  if (!valor) return "";
  return typeof valor === "object" ? valor._id || valor.id || "" : valor;
}

export function obtenerIdReceta(receta = {}) {
  return obtenerId(receta._id || receta.id);
}

// Al guardar, la API devuelve solo los id de categoría y autor.
export function completarReceta(receta, { categorias, usuario }) {
  const categoria = categorias.find((c) => obtenerId(c) === obtenerId(receta.categoriaId));
  return {
    ...receta,
    categoriaId: categoria ? { _id: obtenerId(categoria), nombre: categoria.nombre } : receta.categoriaId,
    usuarioId: { _id: obtenerId(usuario), nombre: usuario.nombre, foto: usuario.foto },
  };
}

// La API recibe la receta como formulario porque puede llevar una foto.
export function crearFormDataReceta({ ingredientes, pasos, imagen, ...datos }) {
  const formulario = new FormData();
  ["titulo", "descripcion", "tiempoPreparacion", "porciones", "dificultad", "categoriaId", "estado"].forEach((campo) => formulario.append(campo, datos[campo]));
  ingredientes.forEach((ingrediente) => formulario.append("ingredientes", ingrediente));
  pasos.forEach((paso) => formulario.append("pasos", paso));
  if (imagen) formulario.append("imagen", imagen);
  return formulario;
}

const plano = (texto) => String(texto ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function filtrarRecetas(recetas, { buscar = "", tiempo = "", categoria = "" } = {}) {
  const palabras = plano(buscar).split(/\s+/).filter(Boolean);

  return recetas.filter((receta) => {
    const texto = plano([receta.titulo, receta.categoriaId?.nombre, ...[receta.ingredientes ?? []].flat()].join(" "));
    return (
      palabras.every((palabra) => texto.includes(palabra)) &&
      (!Number(tiempo) || Number(receta.tiempoPreparacion) <= Number(tiempo)) &&
      (!categoria || receta.categoriaId?.nombre === categoria)
    );
  });
}
