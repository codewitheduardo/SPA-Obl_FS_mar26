import api from "../api/api.js";
import { guardarCategorias, guardarErrorCategorias, iniciarCargaCategorias } from "../features/categoriasSlice.js";
import { guardarErrorFavoritos, guardarFavoritos, iniciarCargaFavoritos } from "../features/favoritosSlice.js";
import { guardarErrorMisRecetas, guardarMisRecetas, iniciarCargaMisRecetas } from "../features/misRecetasSlice.js";
import { guardarErrorRecetas, guardarRecetas, iniciarCargaRecetas } from "../features/recetasSlice.js";
import { crearUsoLista, pedirPaginas } from "./crearUsoLista.js";

export const useRecetas = crearUsoLista({
  leer: (state) => state.recetas,
  iniciar: iniciarCargaRecetas,
  guardar: guardarRecetas,
  fallar: guardarErrorRecetas,
  pedir: () => pedirPaginas(api, "/recetas"),
});

export const useMisRecetas = crearUsoLista({
  leer: (state) => state.misRecetas,
  iniciar: iniciarCargaMisRecetas,
  guardar: guardarMisRecetas,
  fallar: guardarErrorMisRecetas,
  pedir: () => pedirPaginas(api, "/recetas/mis-recetas"),
});

export const useFavoritos = crearUsoLista({
  leer: (state) => state.favoritos,
  iniciar: iniciarCargaFavoritos,
  guardar: guardarFavoritos,
  fallar: guardarErrorFavoritos,
  pedir: () => api.get("/favoritos").then(({ data }) => data.data),
});

export const useCategorias = crearUsoLista({
  leer: (state) => state.categorias,
  iniciar: iniciarCargaCategorias,
  guardar: guardarCategorias,
  fallar: guardarErrorCategorias,
  pedir: () => api.get("/categorias").then(({ data }) => data.data),
});
