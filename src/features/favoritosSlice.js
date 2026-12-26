import { createSlice } from "@reduxjs/toolkit";
import { cerrarSesion, guardarSesion } from "./authSlice.js";

const VACIO = { items: [], listo: false, error: null };

const favoritosSlice = createSlice({
  name: "favoritos",
  initialState: VACIO,
  reducers: {
    iniciarCargaFavoritos: (state) => {
      state.error = null;
    },
    guardarFavoritos: (state, action) => {
      state.items = action.payload;
      state.listo = true;
    },
    guardarErrorFavoritos: (state, action) => {
      state.error = action.payload;
    },
    agregarFavorito: (state, action) => {
      const yaEsta = state.items.some(({ mealDbId }) => mealDbId === action.payload.mealDbId);
      if (!yaEsta) state.items.unshift(action.payload);
    },
    quitarFavorito: (state, action) => {
      state.items = state.items.filter(({ mealDbId }) => mealDbId !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(cerrarSesion, () => VACIO).addCase(guardarSesion, () => VACIO);
  },
});

export const { iniciarCargaFavoritos, guardarFavoritos, guardarErrorFavoritos, agregarFavorito, quitarFavorito } = favoritosSlice.actions;
export default favoritosSlice.reducer;
