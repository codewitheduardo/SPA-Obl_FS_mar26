import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../api/api.js";
import { guardarErrorRecetas, guardarRecetas, iniciarCargaRecetas } from "../features/recetasSlice.js";

const POR_PAGINA = 100; // el máximo que entrega la API

const pedirTodas = async () => {
  const pagina = (page) => api.get("/recetas", { params: { limit: POR_PAGINA, page } }).then(({ data }) => data.data);
  const primera = await pagina(1);
  const restantes = Array.from({ length: Math.max(primera.totalPages - 1, 0) }, (_, i) => pagina(i + 2));
  return [primera, ...(await Promise.all(restantes))].flatMap(({ results }) => results);
};

// Todas las recetas publicadas. Si ya había, las muestra mientras busca las nuevas.
export const useRecetas = () => {
  const dispatch = useDispatch();
  const { items, cargando, error } = useSelector((state) => state.recetas);

  const cargar = useCallback(async () => {
    try {
      dispatch(iniciarCargaRecetas());
      dispatch(guardarRecetas(await pedirTodas()));
    } catch (errorApi) {
      dispatch(guardarErrorRecetas(errorApi.message));
    }
  }, [dispatch]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const hay = items.length > 0;
  return { recetas: items, cargando: cargando && !hay, error: hay ? null : error, listo: hay || (!cargando && !error), recargar: cargar };
};
