// Cloudinary entrega la foto en el ancho y el formato que se piden en la dirección.
export const fotoAncho = (url, ancho) =>
  url.replace(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?=v\d|[^,]*$)/, `$1f_auto,q_auto,c_limit,w_${ancho}/`);
