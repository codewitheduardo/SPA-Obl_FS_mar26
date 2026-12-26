/** @type {import('tailwindcss').Config} */
// Sistema visual "La mesada". Está explicado en docs/sistema-visual.md.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        azul: "#1d43c6", // la mesada: fondo de marca
        noche: "#0f2473", // sobre el azul: estante, controles
        azulejo: "#e6ecfb", // superficie suave sobre blanco
        yema: { DEFAULT: "#ffcf33", clara: "#ffdc63" }, // la acción principal
        tinta: "#10163a", // texto
        gris: "#4b5275", // texto secundario
        niebla: "#dfe6ff", // texto secundario sobre azul
        verde: "#0b6b3a", // lo tenés, salió bien
        rojo: "#b3182d", // error, borrar
      },
      fontFamily: {
        sans: ["Gabarito Variable", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        portada: ["clamp(2.6rem, 5.6vw, 5rem)", { lineHeight: "1.02", letterSpacing: "-0.02em", fontWeight: "750" }],
        titulo: ["clamp(2.4rem, 5vw, 4.25rem)", { lineHeight: "1.02", letterSpacing: "-0.02em", fontWeight: "750" }],
        destacado: ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.1", fontWeight: "700" }],
        seccion: ["1.625rem", { lineHeight: "1.15", fontWeight: "700" }],
        pieza: ["1.3125rem", { lineHeight: "1.15", fontWeight: "700" }],
        guia: ["1.1875rem", { lineHeight: "1.45" }],
        cuerpo: ["1.0625rem", { lineHeight: "1.5" }],
        nota: ["1rem", { lineHeight: "1.4" }],
        minima: ["0.875rem", { lineHeight: "1.45" }],
      },
      borderRadius: { control: "0.75rem", foto: "1rem" },
      spacing: { orilla: "max(4vw, 1rem)" },
      // Sombras de las pantallas que todavía no se rediseñaron.
      boxShadow: {
        card: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "card-hover": "0 4px 12px 0 rgb(0 0 0 / 0.08)",
        "card-lg": "0 8px 24px 0 rgb(0 0 0 / 0.08)",
        modal: "0 20px 60px -8px rgb(0 0 0 / 0.22), 0 6px 20px -4px rgb(0 0 0 / 0.08)",
      },
    },
  },
  plugins: [],
};
