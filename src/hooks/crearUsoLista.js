import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

// Arma un hook que trae una lista al abrir la pantalla. Si ya la tenía, la muestra mientras busca la nueva.
export const crearUsoLista = ({ leer, iniciar, guardar, fallar, pedir }) =>
  function useLista() {
    const dispatch = useDispatch();
    const { items, listo, error } = useSelector(leer);

    const recargar = useCallback(async () => {
      dispatch(iniciar());
      try {
        dispatch(guardar(await pedir()));
      } catch (errorApi) {
        dispatch(fallar(errorApi.message));
      }
    }, [dispatch]);

    useEffect(() => {
      recargar();
    }, [recargar]);

    return { items, listo, cargando: !listo && !error, error: listo ? null : error, recargar };
  };

const POR_PAGINA = 100; // el máximo que entrega la API

export const pedirPaginas = async (api, ruta) => {
  const pagina = (page) => api.get(ruta, { params: { limit: POR_PAGINA, page } }).then(({ data }) => data.data);
  const primera = await pagina(1);
  const restantes = Array.from({ length: Math.max(primera.totalPages - 1, 0) }, (_, i) => pagina(i + 2));
  return [primera, ...(await Promise.all(restantes))].flatMap(({ results }) => results);
};
