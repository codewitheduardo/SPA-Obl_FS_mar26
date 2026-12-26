import { Component } from "react";
import Boton from "./Boton.jsx";

// Última red: si una pantalla falla (o quedó vieja tras una actualización), ofrece recargar.
export default class LimiteError extends Component {
  state = { fallo: false };

  static getDerivedStateFromError() {
    return { fallo: true };
  }

  componentDidCatch(error) {
    console.error(error);
  }

  render() {
    if (!this.state.fallo) return this.props.children;

    return (
      <div role="alert" className="px-orilla py-14">
        <h1 className="text-destacado">Esta pantalla no se pudo abrir</h1>
        <p className="mb-5 mt-2 max-w-prose text-guia text-gris">Puede que Cook Book se haya actualizado mientras la tenías abierta. Recargá la página para seguir.</p>
        <Boton type="button" onClick={() => window.location.reload()}>Recargar la página</Boton>
      </div>
    );
  }
}
