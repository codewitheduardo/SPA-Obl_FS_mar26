import { createSlice } from "@reduxjs/toolkit";

const leerUsuario = () => {
  try {
    return JSON.parse(localStorage.getItem("usuario"));
  } catch {
    localStorage.removeItem("usuario");
    return null;
  }
};

const token = localStorage.getItem("token");

const authSlice = createSlice({
  name: "auth",
  initialState: { usuario: leerUsuario(), token, autenticado: Boolean(token) },
  reducers: {
    guardarSesion: (state, action) => {
      state.token = action.payload.token;
      state.usuario = action.payload.usuario;
      state.autenticado = true;
      localStorage.setItem("token", state.token);
      localStorage.setItem("usuario", JSON.stringify(state.usuario));
    },
    actualizarUsuarioAutenticado: (state, action) => {
      state.usuario = { ...state.usuario, ...action.payload };
      localStorage.setItem("usuario", JSON.stringify(state.usuario));
    },
    cerrarSesion: (state) => {
      state.usuario = null;
      state.token = null;
      state.autenticado = false;
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
    },
  },
});

export const { guardarSesion, actualizarUsuarioAutenticado, cerrarSesion } = authSlice.actions;
export default authSlice.reducer;
