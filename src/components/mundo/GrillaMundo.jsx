import PiezaMundo from "./PiezaMundo.jsx";

const clase = "mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-[repeat(auto-fill,minmax(14.5rem,1fr))] sm:gap-x-6";

export const EsqueletoMundo = () => (
  <div aria-hidden="true" className={clase}>
    {[0, 1, 2, 3].map((i) => <div key={i} className="aspect-[1.25] rounded-foto bg-azulejo" />)}
  </div>
);

export default function GrillaMundo({ meals, titulo }) {
  return <ul className={clase}>{meals.map((meal) => <PiezaMundo key={meal.id} meal={meal} titulo={titulo} />)}</ul>;
}
