import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// Después de ingresar, vuelve a la pantalla desde donde se pidió la cuenta.
export const useVolver = () => {
  const navigate = useNavigate();
  const desde = useLocation().state?.desde;

  return useCallback(() => {
    if (!desde?.pathname) return navigate("/", { replace: true });
    navigate({ pathname: desde.pathname, search: desde.search, hash: desde.hash }, { replace: true, state: desde.state });
  }, [navigate, desde]);
};
