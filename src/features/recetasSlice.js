import { createSlice } from "@reduxjs/toolkit";
import { esRecetaBorrador, obtenerIdReceta } from "../utils/recetas.js";
import { cerrarSesion } from "./authSlice.js";

const sinReceta = (lista, id) => lista.filter((receta) => obtenerIdReceta(receta) !== id);

const recetasSlice = createSlice({
  name: "recetas",
  initialState: { items: [], listo: false, error: null, recetaSeleccionada: null },
  reducers: {
    iniciarCargaRecetas: (state) => {
      state.error = null;
    },
    guardarRecetas: (state, action) => {
      state.items = action.payload;
      state.listo = true;
    },
    guardarErrorRecetas: (state, action) => {
      state.error = action.payload;
    },
    guardarRecetaSeleccionada: (state, action) => {
      state.recetaSeleccionada = action.payload;
    },
    // Al publicar aparece en el listado; al pasar a borrador, sale.
    guardarReceta: (state, action) => {
      const id = obtenerIdReceta(action.payload);
      const posicion = state.items.findIndex((receta) => obtenerIdReceta(receta) === id);
      if (esRecetaBorrador(action.payload)) state.items = sinReceta(state.items, id);
      else if (posicion >= 0) state.items[posicion] = action.payload;
      else state.items.unshift(action.payload);
      if (state.recetaSeleccionada && obtenerIdReceta(state.recetaSeleccionada) === id) state.recetaSeleccionada = null;
    },
    quitarReceta: (state, action) => {
      state.items = sinReceta(state.items, action.payload);
      state.recetaSeleccionada = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(cerrarSesion, (state) => {
      state.recetaSeleccionada = null; // podía ser un borrador propio
    });
  },
});

export const { iniciarCargaRecetas, guardarRecetas, guardarErrorRecetas, guardarRecetaSeleccionada, guardarReceta, quitarReceta } = recetasSlice.actions;
export default recetasSlice.reducer;
