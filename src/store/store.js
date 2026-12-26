import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice.js";
import recetasReducer from "../features/recetasSlice.js";
import misRecetasReducer from "../features/misRecetasSlice.js";
import categoriasReducer from "../features/categoriasSlice.js";
import favoritosReducer from "../features/favoritosSlice.js";
import mesadaReducer from "../features/mesadaSlice.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    recetas: recetasReducer,
    misRecetas: misRecetasReducer,
    categorias: categoriasReducer,
    favoritos: favoritosReducer,
    mesada: mesadaReducer,
  },
});

