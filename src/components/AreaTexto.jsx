import { clasesControl } from "../utils/clasesControl.js";
import Campo from "./Campo.jsx";

export default function AreaTexto({ label, error, ayuda, className = "", ...props }) {
  return (
    <Campo label={label} error={error} ayuda={ayuda} className={className}>
      {(accesible) => <textarea className={`min-h-28 resize-y ${clasesControl(error)}`} {...accesible} {...props} />}
    </Campo>
  );
}
