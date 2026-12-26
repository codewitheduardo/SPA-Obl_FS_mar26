import { createSlice } from "@reduxjs/toolkit";
import { obtenerId } from "../utils/recetas.js";

const porNombre = (a, b) => a.nombre.localeCompare(b.nombre, "es");

const categoriasSlice = createSlice({
  name: "categorias",
  initialState: { items: [], listo: false, error: null },
  reducers: {
    iniciarCargaCategorias: (state) => {
      state.error = null;
    },
    guardarCategorias: (state, action) => {
      state.items = action.payload;
      state.listo = true;
    },
    guardarErrorCategorias: (state, action) => {
      state.error = action.payload;
    },
    guardarCategoria: (state, action) => {
      state.items = [...state.items.filter((categoria) => obtenerId(categoria) !== obtenerId(action.payload)), action.payload].sort(porNombre);
    },
    quitarCategoria: (state, action) => {
      state.items = state.items.filter((categoria) => obtenerId(categoria) !== action.payload);
    },
  },
});

export const { iniciarCargaCategorias, guardarCategorias, guardarErrorCategorias, guardarCategoria, quitarCategoria } = categoriasSlice.actions;
export default categoriasSlice.reducer;
