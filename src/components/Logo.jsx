// Un libro abierto que también es un huevo frito. El mismo dibujo está en public/favicon.svg.
export default function Logo({ className = "h-9 w-9" }) {
  return (
    <svg viewBox="4 5 56 54" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
      <path fill="#fff" d="M32 16C28.500 10.500 20.500 8.500 14.500 11 8 13.700 8.500 19.500 7.300 24.500 6 30 4.800 33.500 6 39.500 7.400 46.500 13 49.500 19 49 24.500 48.500 29 50 32 54.500 34.500 50.500 38.500 49.800 43.500 51 50.500 52.600 57 48.500 58 41.500 58.700 36.500 56.500 33 56.800 27.500 57 21.500 57.500 15.500 51.500 12 45 8.300 35.800 10.300 32 16Z" />
      <path className="stroke-azul" strokeWidth="2.800" d="M32 14v42" />
      <circle className="fill-yema" cx="32" cy="32.500" r="10.500" />
    </svg>
  );
}
