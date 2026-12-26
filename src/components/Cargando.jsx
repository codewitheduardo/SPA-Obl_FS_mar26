export default function Cargando({ texto = "Cargando" }) {
  return <p role="status" className="px-orilla py-14 text-guia text-gris">{texto}...</p>;
}
