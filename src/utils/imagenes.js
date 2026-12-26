const LADO_MAXIMO = 1600;

const aArchivo = (lienzo) => new Promise((resolver) => lienzo.toBlob(resolver, "image/jpeg", 0.86));

// Una foto de celular pesa más de lo que acepta el servidor: se achica antes de subirla.
export const prepararImagen = async (archivo) => {
  try {
    const foto = await createImageBitmap(archivo);
    const escala = Math.min(1, LADO_MAXIMO / Math.max(foto.width, foto.height));
    const lienzo = document.createElement("canvas");
    lienzo.width = Math.round(foto.width * escala);
    lienzo.height = Math.round(foto.height * escala);

    const pincel = lienzo.getContext("2d");
    pincel.fillStyle = "#fff"; // el JPG no tiene transparencia
    pincel.fillRect(0, 0, lienzo.width, lienzo.height);
    pincel.drawImage(foto, 0, 0, lienzo.width, lienzo.height);
    foto.close();
    return new File([await aArchivo(lienzo)], "foto.jpg", { type: "image/jpeg" });
  } catch {
    throw new Error("No pudimos leer esa foto. Probá con otra en JPG, PNG o WEBP.");
  }
};
