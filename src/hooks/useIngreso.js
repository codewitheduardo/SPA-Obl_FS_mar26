import { useState } from "react";
import { useDispatch } from "react-redux";
import api from "../api/api.js";
import { guardarSesion } from "../features/authSlice.js";
import { useVolver } from "./useVolver.js";

const EN_CLARO = {
  "Credenciales inválidas": "El correo o la contraseña no coinciden.",
  "El email ya está registrado": "Ya hay una cuenta con ese correo. Probá ingresar.",
  "Este usuario debe iniciar sesión con Google": "Esa cuenta se creó con Google. Usá el botón de Google para ingresar.",
  "Ya existe una cuenta registrada con ese email usando login local": "Esa cuenta tiene contraseña. Ingresá con tu correo y contraseña.",
};

// Ingresar, crear cuenta y Google terminan igual: guardar la sesión y volver adonde estaba la persona.
export const useIngreso = () => {
  const dispatch = useDispatch();
  const volver = useVolver();
  const [estado, setEstado] = useState({ cargando: false, error: null });

  const ingresar = async (ruta, datos) => {
    setEstado({ cargando: true, error: null });
    try {
      const respuesta = await api.post(ruta, datos);
      dispatch(guardarSesion(respuesta.data.data));
      volver();
    } catch (error) {
      setEstado({ cargando: false, error: EN_CLARO[error.message] ?? error.message });
    }
  };

  return { ...estado, ingresar };
};
