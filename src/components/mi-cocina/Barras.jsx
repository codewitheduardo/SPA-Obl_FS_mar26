import { BarController, BarElement, CategoryScale, Chart, LinearScale, Tooltip } from "chart.js";
import { useEffect, useRef } from "react";

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

const TINTA = "#10163a";
const AZUL = "#1d43c6";
const LETRAS = { family: "Gabarito Variable, system-ui, sans-serif", size: 15, weight: 600 };

// El valor va escrito al final de cada barra: no hacen falta eje ni grilla.
const valores = {
  id: "valores",
  afterDatasetsDraw(grafico) {
    const { ctx, data } = grafico;
    ctx.save();
    ctx.font = `${LETRAS.weight} ${LETRAS.size}px ${LETRAS.family}`;
    ctx.fillStyle = TINTA;
    ctx.textBaseline = "middle";
    grafico.getDatasetMeta(0).data.forEach(({ x, y }, i) => ctx.fillText(data.datasets[0].textos[i], x + 8, y));
    ctx.restore();
  },
};

const cortar = (texto, max) => (texto.length > max ? `${texto.slice(0, max - 1).trimEnd()}…` : texto);

// Barras horizontales de una sola serie. `datos`: { nombre, valor, texto, detalle }.
export default function Barras({ datos, maximo }) {
  const lienzo = useRef(null);

  useEffect(() => {
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const grafico = new Chart(lienzo.current, {
      type: "bar",
      plugins: [valores],
      data: {
        labels: datos.map(({ nombre }) => nombre),
        datasets: [{ data: datos.map(({ valor }) => valor), textos: datos.map(({ texto }) => texto), backgroundColor: AZUL, barThickness: 18, borderRadius: 4 }],
      },
      options: {
        indexAxis: "y",
        maintainAspectRatio: false,
        animation: quieto ? false : { duration: 350 },
        layout: { padding: { right: 36 } },
        scales: {
          x: { display: false, min: 0, max: maximo },
          y: {
            border: { display: false },
            grid: { display: false },
            ticks: { color: TINTA, font: LETRAS, callback(_, i) { return cortar(datos[i].nombre, this.chart.width < 460 ? 17 : 30); } },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: { backgroundColor: TINTA, displayColors: false, padding: 12, titleFont: LETRAS, bodyFont: { ...LETRAS, weight: 400 }, callbacks: { label: ({ dataIndex }) => datos[dataIndex].detalle } },
        },
      },
    });
    return () => grafico.destroy();
  }, [datos, maximo]);

  return (
    <>
      <div aria-hidden="true" className="relative" style={{ height: datos.length * 42 + 12 }}><canvas ref={lienzo} /></div>
      <ul className="sr-only">{datos.map(({ nombre, detalle }) => <li key={nombre}>{nombre}: {detalle}</li>)}</ul>
    </>
  );
}
