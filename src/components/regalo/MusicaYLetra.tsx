import { useEffect, useRef, useState } from "react";
import cancion from "@/assets/cancion.mp3.asset.json";
import letra from "@/data/lyrics.json";

type Linea = { t: number; e: number; text: string };
const lineas = letra as Linea[];

function lineaEn(tiempo: number): number {
  for (let i = lineas.length - 1; i >= 0; i--) {
    const l = lineas[i];
    if (l && tiempo >= l.t - 0.25) {
      const siguiente = lineas[i + 1];
      const fin = Math.min(siguiente ? siguiente.t - 0.25 : l.e + 3, l.e + 3.5);
      return tiempo <= fin ? i : -1;
    }
  }
  return -1;
}

export function MusicaYLetra() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [indice, setIndice] = useState(-1);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const eventos = ["pointerdown", "touchend", "click", "keydown"] as const;
    const quitar = () => eventos.forEach((ev) => document.removeEventListener(ev, intentar, true));
    function intentar() {
      if (!audio) return;
      audio.play().then(quitar).catch(() => undefined);
    }
    eventos.forEach((ev) => document.addEventListener(ev, intentar, true));
    intentar();

    let cuadro = 0;
    const seguir = () => {
      setIndice(lineaEn(audio.currentTime));
      cuadro = requestAnimationFrame(seguir);
    };
    cuadro = requestAnimationFrame(seguir);

    return () => {
      quitar();
      cancelAnimationFrame(cuadro);
    };
  }, []);

  const linea = indice >= 0 ? lineas[indice] : undefined;

  return (
    <>
      <audio ref={audioRef} src={cancion.url} autoPlay loop preload="auto" />
      <div
        aria-live="off"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
      >
        {linea ? (
          <p
            key={indice}
            className="letra max-w-full rounded-full border border-primary/30 bg-paper/85 px-5 py-2 text-center font-hand text-[1.35rem] leading-tight text-ink shadow-[var(--shadow-soft)] backdrop-blur-sm"
          >
            <span className="mr-2 text-primary">♪</span>
            {linea.text}
          </p>
        ) : null}
      </div>
    </>
  );
}
