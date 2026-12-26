const NUMEROS = { un: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, diez: 10, quince: 15, veinte: 20, treinta: 30 };
const CIFRA = `(\\d+|${Object.keys(NUMEROS).join("|")})`;
const aNumero = (texto) => NUMEROS[texto] ?? Number(texto);
const RANGO = "(?:\\s*(?:-|–|a|o|to|or)\\s*\\d+)?";

// Minutos que nombra un paso, en español o en inglés, o null. En un rango ("10 a 15 minutos") avisa al llegar al primero.
export const minutosDelPaso = (paso) => {
  const texto = String(paso ?? "").toLowerCase();
  const horas = texto.match(new RegExp(`\\b${CIFRA}${RANGO}\\s*(?:horas?|hours?|hrs?|hs?)\\b(\\s+y\\s+media)?`));
  const minutos = texto.match(new RegExp(`\\b${CIFRA}${RANGO}\\s*(?:minutos?|minutes?|mins?)\\b`));

  if (horas) {
    const base = aNumero(horas[1]) * 60 + (horas[2] ? 30 : 0);
    const seguido = texto.slice(horas.index + horas[0].length).match(/^\s*(?:y|con|and)?\s*(\d+)\s*(?:minutos?|minutes?|mins?)\b/);
    return base + (seguido ? Number(seguido[1]) : 0);
  }
  if (minutos) return aNumero(minutos[1]);
  return /\bmedia hora\b/.test(texto) ? 30 : null;
};

export const duracion = (minutos) => {
  const total = Number(minutos) || 0;
  if (total < 60) return `${total} min`;
  return `${Math.floor(total / 60)} h${total % 60 ? ` ${total % 60}` : ""}`;
};

export const reloj = (segundos) => {
  const dos = (numero) => String(numero).padStart(2, "0");
  const horas = Math.floor(segundos / 3600);
  const resto = `${dos(Math.floor((segundos % 3600) / 60))}:${dos(segundos % 60)}`;
  return horas ? `${horas}:${resto}` : resto;
};
