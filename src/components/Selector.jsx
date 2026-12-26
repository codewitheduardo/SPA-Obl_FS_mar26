import { clasesControl } from "../utils/clasesControl.js";
import Campo from "./Campo.jsx";

export default function Selector({ label, error, ayuda, children, className = "", ...props }) {
  return (
    <Campo label={label} error={error} ayuda={ayuda} className={className}>
      {(accesible) => (
        <select className={`min-h-[3rem] cursor-pointer ${clasesControl(error)}`} {...accesible} {...props}>
          {children}
        </select>
      )}
    </Campo>
  );
}
