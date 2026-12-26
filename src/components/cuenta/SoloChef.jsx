import Boton from "../Boton.jsx";
import EstadoVacio from "../EstadoVacio.jsx";

export default function SoloChef() {
  return (
    <EstadoVacio titulo="Para publicar hace falta otra cuenta" texto="La tuya es para cocinar: podés comentar, guardar favoritos y usar la IA. Para publicar recetas, creá una de «Cocinar y publicar» con otro correo.">
      <Boton to="/recetas">Ver todas las recetas</Boton>
    </EstadoVacio>
  );
}
