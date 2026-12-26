import { createSlice } from "@reduxjs/toolkit";
import { obtenerIdReceta } from "../utils/recetas.js";
import { cerrarSesion, guardarSesion } from "./authSlice.js";
import { guardarReceta, quitarReceta } from "./recetasSlice.js";

const VACIO = { items: [], listo: false, error: null };

const misRecetasSlice = createSlice({
  name: "misRecetas",
  initialState: VACIO,
  reducers: {
    iniciarCargaMisRecetas: (state) => {
      state.error = null;
    },
    guardarMisRecetas: (state, action) => {
      state.items = action.payload;
      state.listo = true;
    },
    guardarErrorMisRecetas: (state, action) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cerrarSesion, () => VACIO)
      .addCase(guardarSesion, () => VACIO)
      .addCase(guardarReceta, (state, action) => {
        const id = obtenerIdReceta(action.payload);
        const posicion = state.items.findIndex((receta) => obtenerIdReceta(receta) === id);
        if (posicion >= 0) state.items[posicion] = action.payload;
        else state.items.unshift(action.payload);
      })
      .addCase(quitarReceta, (state, action) => {
        state.items = state.items.filter((receta) => obtenerIdReceta(receta) !== action.payload);
      });
  },
});

export const { iniciarCargaMisRecetas, guardarMisRecetas, guardarErrorMisRecetas } = misRecetasSlice.actions;
export default misRecetasSlice.reducer;
