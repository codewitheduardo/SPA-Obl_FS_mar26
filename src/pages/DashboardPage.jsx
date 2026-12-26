import { useSelector } from "react-redux";
import Boton from "../components/Boton.jsx";
import Pagina from "../components/Pagina.jsx";
import CocinaChef from "../components/mi-cocina/CocinaChef.jsx";
import CocinaLector from "../components/mi-cocina/CocinaLector.jsx";

export default function MiCocina() {
  const esChef = useSelector((state) => state.auth.usuario?.rol === "chef");

  return (
    <Pagina
      titulo="Mi cocina"
      accion={(
        <div className="flex flex-wrap gap-3">
          <Boton icono={esChef ? "libro" : "olla"} to={esChef ? "/mis-recetas" : "/"} variante="outline">{esChef ? "Ver mis recetas" : "Ver qué puedo cocinar"}</Boton>
          {!esChef && <Boton icono="idea" to="/ia" variante="outline">Pedir una idea a la IA</Boton>}
        </div>
      )}
    >
      {esChef ? <CocinaChef /> : <CocinaLector />}
    </Pagina>
  );
}
