import { useState, type CSSProperties } from "react";
import regalo from "@/assets/regalo.png.asset.json";
import carta from "@/assets/carta.jpg.asset.json";

type Estado = "cerrado" | "abriendo" | "carta";

const HUMOS = Array.from({ length: 14 }, (_, i) => {
  const angulo = (i / 14) * Math.PI * 2 + (i % 2) * 0.3;
  const dist = 70 + (i % 3) * 38;
  return {
    dx: Math.cos(angulo) * dist,
    dy: Math.sin(angulo) * dist - 30,
    s: 1.6 + (i % 4) * 0.5,
    tam: 70 + (i % 3) * 24,
    espera: (i % 5) * 0.05,
  };
});

export function Regalo() {
  const [estado, setEstado] = useState<Estado>("cerrado");

  const abrir = () => {
    if (estado !== "cerrado") return;
    setEstado("abriendo");
    window.setTimeout(() => setEstado("carta"), 750);
  };

  return (
    <section className="relative flex h-dvh snap-start items-center justify-center overflow-hidden">
      {estado !== "carta" ? (
        <div className="relative flex flex-col items-center">
          <button
            type="button"
            onClick={abrir}
            aria-label="Abrir el regalo"
            className={estado === "abriendo" ? "regalo-abre" : "regalo-salta"}
          >
            <img
              src={regalo.url}
              alt=""
              draggable={false}
              className="pixelado block w-[46vw] max-w-[220px] drop-shadow-[var(--shadow-glow)]"
            />
          </button>
          {estado === "cerrado" ? (
            <span className="sombra-regalo mt-2 block h-4 w-40 rounded-[100%] bg-ink blur-md" />
          ) : null}
        </div>
      ) : null}

      {estado !== "cerrado" ? (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10">
          {HUMOS.map((h, i) => (
            <span
              key={i}
              className="humo absolute left-0 top-0 rounded-full bg-smoke blur-md"
              style={
                {
                  width: h.tam,
                  height: h.tam,
                  "--dx": `${h.dx}px`,
                  "--dy": `${h.dy}px`,
                  "--s": h.s,
                  "--espera": `${h.espera}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      ) : null}

      {estado === "carta" ? (
        <div className="absolute inset-x-0 top-0 flex h-[calc(100dvh-4.5rem)] items-center justify-center p-2">
          <span className="brillo-carta absolute size-72 rounded-full bg-primary/40 blur-3xl" />
          <img
            src={carta.url}
            alt="Carta: My Love, my girl"
            draggable={false}
            className="carta-aparece relative max-h-full max-w-full rounded-2xl border border-border object-contain shadow-[var(--shadow-soft)]"
          />
        </div>
      ) : null}
    </section>
  );
}
