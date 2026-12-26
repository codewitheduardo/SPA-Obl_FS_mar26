// Si lo que tenía el foco desapareció de la pantalla, quien usa teclado sigue desde el título.
export const conservarFoco = () =>
  requestAnimationFrame(() => {
    if (!document.activeElement || document.activeElement === document.body) document.querySelector("h1")?.focus();
  });
