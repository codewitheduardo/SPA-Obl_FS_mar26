import { createSlice } from "@reduxjs/toolkit";

const GUARDADO = "mesada";
// Lo que suele haber en cualquier casa, para que la primera visita ya muestre recetas.
const INICIAL = ["papa", "huevo", "cebolla", "ajo", "tomate"];

const leerMesada = () => {
  try {
    const guardada = JSON.parse(localStorage.getItem(GUARDADO));
    return Array.isArray(guardada) ? guardada.filter((clave) => typeof clave === "string") : null;
  } catch {
    return null;
  }
};

const guardarMesada = (claves) => {
  try {
    localStorage.setItem(GUARDADO, JSON.stringify(claves));
  } catch {
    // Sin almacenamiento, la mesada dura lo que dure la visita.
  }
};

const guardada = leerMesada();

const mesadaSlice = createSlice({
  name: "mesada",
  initialState: { claves: guardada ?? INICIAL, propia: guardada !== null },
  reducers: {
    alternarIngrediente: (state, action) => {
      state.claves = state.claves.includes(action.payload)
        ? state.claves.filter((clave) => clave !== action.payload)
        : [...state.claves, action.payload];
      state.propia = true;
      guardarMesada(state.claves);
    },
    vaciarMesada: (state) => {
      state.claves = [];
      state.propia = true;
      guardarMesada([]);
    },
  },
});

export const { alternarIngrediente, vaciarMesada } = mesadaSlice.actions;
export default mesadaSlice.reducer;
