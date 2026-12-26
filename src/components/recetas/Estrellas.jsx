const Estrella = ({ llena, className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path d="M12 2.500l2.900 6.100 6.600.9-4.800 4.600 1.200 6.600L12 17.500l-5.900 3.200 1.200-6.600L2.500 9.500l6.600-.9z" className={llena ? "fill-yema stroke-tinta" : "fill-white stroke-tinta"} strokeWidth="1.500" strokeLinejoin="round" />
  </svg>
);

export const Estrellas = ({ valor }) => (
  <span role="img" aria-label={`${valor} de 5`} className="inline-flex">
    {[1, 2, 3, 4, 5].map((n) => <Estrella key={n} llena={n <= Math.round(valor)} />)}
  </span>
);

// Cinco opciones de radio con forma de estrella: funcionan con flechas y con lector de pantalla.
export function ElegirEstrellas({ valor, error, registro }) {
  return (
    <fieldset>
      <legend className="mb-1 text-nota font-semibold">¿Cómo te salió?</legend>
      <div className="-ml-1.5 flex">
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className="cursor-pointer rounded-control p-1.5 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-noche">
            <input type="radio" value={n} className="sr-only" {...registro} />
            <span className="sr-only">{n} {n === 1 ? "estrella" : "estrellas"}</span>
            <Estrella llena={n <= valor} className="h-8 w-8" />
          </label>
        ))}
      </div>
      {error && <p role="alert" className="mt-1 text-nota font-semibold text-rojo">{error}</p>}
    </fieldset>
  );
}
