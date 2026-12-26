import axios from "axios";

export const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
});

const convertirMensaje = (valor) => {
  if (!valor) return "";
  if (typeof valor === "string") return valor;
  if (Array.isArray(valor)) return valor.map(convertirMensaje).filter(Boolean).join(", ");

  return valor.message || valor.msg || String(valor);
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let avisarVencida = () => {};

// La aplicación decide qué hacer cuando la sesión venció (App.jsx).
export const alVencerSesion = (accion) => {
  avisarVencida = accion;
};

api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    if (!error.response) {
      return Promise.reject(
        new Error("No pudimos conectarnos con Cook Book. Revisá tu conexión y probá de nuevo."),
      );
    }

    const datosError = error.response.data;
    const mensaje =
      convertirMensaje(datosError?.message || datosError?.error || datosError?.errors || datosError?.details) ||
      "No se pudo completar la acción. Probá de nuevo.";

    if (error.response.status === 403 && mensaje === "Token inválido") {
      avisarVencida();
      return Promise.reject(Object.assign(new Error("Tu sesión venció. Volvé a ingresar para seguir."), { estado: 401 }));
    }

    return Promise.reject(Object.assign(new Error(mensaje), { estado: error.response.status }));
  },
);

export default api;

