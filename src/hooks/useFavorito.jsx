import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import api from "../api/api.js";
import { agregarFavorito, quitarFavorito } from "../features/favoritosSlice.js";
import { conservarFoco } from "../utils/foco.js";

// Guardar y quitar una receta del mundo. Al quitarla se puede deshacer desde el aviso.
export const useFavorito = (id) => {
  const dispatch = useDispatch();
  const guardado = useSelector((state) => state.favoritos.items.some(({ mealDbId }) => mealDbId === id));
  const [cargando, setCargando] = useState(false);

  const intentar = async (accion) => {
    setCargando(true);
    try {
      await accion();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setCargando(false);
    }
  };

  const guardar = () => intentar(async () => {
    const { data } = await api.post(`/favoritos/${id}`);
    dispatch(agregarFavorito(data.data));
    toast.success("Guardada en favoritos");
  });

  const quitar = () => intentar(async () => {
    await api.delete(`/favoritos/${id}`);
    dispatch(quitarFavorito(id));
    conservarFoco();
    toast.info(({ closeToast }) => (
      <span className="flex items-center gap-4">
        Quitada de favoritos
        <button type="button" onClick={() => { closeToast(); guardar(); }} className="enlace min-h-[2.75rem]">Deshacer</button>
      </span>
    ), { autoClose: 8000 });
  });

  return { guardado, cargando, alternar: guardado ? quitar : guardar };
};
