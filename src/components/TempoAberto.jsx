import { useEffect, useState } from "react";

export default function TempoAberto() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setSegundos((tempoAtual) => tempoAtual + 1);
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;

  return <div className="stat">Tempo nesta página: <strong>{String(minutos).padStart(2, "0")}:{String(resto).padStart(2, "0")}</strong></div>;
}