import { useCallback, useEffect, useRef, useState } from "react";

// Un temporizador por paso. Guarda a qué hora termina cada uno, no cuántas veces latió:
// así no se atrasa si el celular duerme la pestaña.
export const useTemporizadores = () => {
  const [relojes, setRelojes] = useState({}); // { [paso]: { total, resta, fin } }
  const audio = useRef(null);

  const sonar = useCallback(() => {
    navigator.vibrate?.([300, 150, 300]);
    const contexto = audio.current;
    if (!contexto) return;
    [0, 0.35, 0.7].forEach((demora) => {
      const tono = contexto.createOscillator();
      const volumen = contexto.createGain();
      const inicio = contexto.currentTime + demora;
      tono.frequency.value = 880;
      volumen.gain.setValueAtTime(0.25, inicio);
      volumen.gain.exponentialRampToValueAtTime(0.001, inicio + 0.28);
      tono.connect(volumen).connect(contexto.destination);
      tono.start(inicio);
      tono.stop(inicio + 0.3);
    });
  }, []);

  const corriendo = Object.values(relojes).some(({ fin }) => fin);

  useEffect(() => {
    if (!corriendo) return;
    const latido = setInterval(() => {
      const ahora = Date.now();
      setRelojes((actuales) =>
        Object.fromEntries(
          Object.entries(actuales).map(([paso, r]) => {
            if (!r.fin) return [paso, r];
            const resta = Math.max(Math.ceil((r.fin - ahora) / 1000), 0);
            return [paso, { ...r, resta, fin: resta === 0 ? null : r.fin }];
          }),
        ),
      );
    }, 250);
    return () => clearInterval(latido);
  }, [corriendo]);

  // Suena una vez por cada temporizador que llega a cero.
  const terminados = Object.values(relojes).filter(({ resta }) => resta === 0).length;
  const anteriores = useRef(0);
  useEffect(() => {
    if (terminados > anteriores.current) sonar();
    anteriores.current = terminados;
  }, [terminados, sonar]);

  const alternar = (paso, minutos) => {
    // Los navegadores solo dejan sonar algo que empezó con un toque.
    audio.current ??= window.AudioContext ? new window.AudioContext() : null;
    audio.current?.resume?.();
    const ahora = Date.now();
    setRelojes((actuales) => {
      const total = minutos * 60;
      const r = actuales[paso] ?? { total, resta: total, fin: null };
      if (r.fin) return { ...actuales, [paso]: { ...r, fin: null } };
      const resta = r.resta || total;
      return { ...actuales, [paso]: { total, resta, fin: ahora + resta * 1000 } };
    });
  };

  return { relojes, alternar, reiniciar: () => setRelojes({}) };
};
