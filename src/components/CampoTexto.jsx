import { clasesControl } from "../utils/clasesControl.js";
import Campo from "./Campo.jsx";

export default function CampoTexto({ label, error, ayuda, className = "", ...props }) {
  return (
    <Campo label={label} error={error} ayuda={ayuda} className={className}>
      {(accesible) => <input className={`min-h-[3rem] ${clasesControl(error)}`} {...accesible} {...props} />}
    </Campo>
  );
}
