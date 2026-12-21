import { useEffect, useRef, useState } from "react";
import serio from "@/assets/denji-serio.png.asset.json";
import sonrisa from "@/assets/denji-sonrisa.png.asset.json";
import flor from "@/assets/denji-flor.png.asset.json";
import juntos from "@/assets/denji-juntos.png.asset.json";
import { etapaPorPorcentaje, type EtapaDenji } from "@/lib/medidor";
import { Flecha } from "./Portada";

const CX = 200;
const CY = 215;
const R_EXT = 150;
const R_INT = 72;
const INICIO = 164;
const FIN = 16;
const TRAMOS = 7;
const DURACION = 7000;

const DENJIS: Record<EtapaDenji, { src: string; alt: string }> = {
  serio: { src: serio.url, alt: "Denji serio" },
  sonrisa: { src: sonrisa.url, alt: "Denji sonriendo" },
  flor: { src: flor.url, alt: "Denji regalando una flor" },
  juntos: { src: juntos.url, alt: "Denji y Reze juntos" },
};

function punto(r: number, grados: number): [number, number] {
  const a = (grados * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY - r * Math.sin(a)];
}

function tramo(i: number): string {
  const paso = (INICIO - FIN) / TRAMOS;
  const a0 = INICIO - i * paso;
  const a1 = a0 - paso;
  const [x0, y0] = punto(R_EXT, a0);
  const [x1, y1] = punto(R_EXT, a1);
  const [x2, y2] = punto(R_INT, a1);
  const [x3, y3] = punto(R_INT, a0);
  return `M${x0} ${y0} A${R_EXT} ${R_EXT} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${R_INT} ${R_INT} 0 0 0 ${x3} ${y3} Z`;
}

const CORAZON =
  "M0 -5 C-3 -13 -15 -11 -15 -1 C-15 7 -6 12 0 17 C6 12 15 7 15 -1 C15 -11 3 -13 0 -5 Z";

function suavizar(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function Medidor() {
  const seccion = useRef<HTMLElement>(null);
  const [porcentaje, setPorcentaje] = useState(0);

  useEffect(() => {
    const el = seccion.current;
    if (!el) return;
    let cuadro = 0;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        cancelAnimationFrame(cuadro);
        if (!entrada?.isIntersecting) {
          setPorcentaje(0);
          return;
        }
        const inicio = performance.now();
        const paso = (ahora: number) => {
          const t = Math.min((ahora - inicio) / DURACION, 1);
          const temblor = Math.sin(t * 34) * 2.2 * (1 - t);
          setPorcentaje(Math.min(100, Math.max(0, suavizar(t) * 100 + temblor)));
          if (t < 1) cuadro = requestAnimationFrame(paso);
        };
        cuadro = requestAnimationFrame(paso);
      },
      { threshold: 0.6 },
    );
    observador.observe(el);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(cuadro);
    };
  }, []);

  const entero = Math.round(porcentaje);
  const etapa = etapaPorPorcentaje(entero);
  const angulo = INICIO + 4 - (porcentaje / 100) * (INICIO - FIN + 8);
  const denji = DENJIS[etapa];

  return (
    <section ref={seccion} className="relative flex h-dvh snap-start flex-col overflow-hidden">
      <div className="mt-[20dvh] px-3">
        <svg viewBox="0 0 400 250" className="block w-full overflow-visible" role="img" aria-label={`Medidor de amor: ${entero}%`}>
          {Array.from({ length: TRAMOS }, (_, i) => (
            <path key={i} d={tramo(i)} style={{ fill: `var(--meter-${i + 1})` }} />
          ))}
          {Array.from({ length: TRAMOS }, (_, i) => {
            const grados = 172 - (i * (172 - 8)) / (TRAMOS - 1);
            const [x, y] = punto(R_EXT + 30, grados);
            const lleno = porcentaje >= ((i + 0.5) / TRAMOS) * 100 || entero >= 100;
            return (
              <g key={i} transform={`translate(${x} ${y - 4})`}>
                <path
                  key={lleno ? "lleno" : "vacio"}
                  d={CORAZON}
                  className={lleno ? "pop-corazon" : undefined}
                  style={{
                    fill: lleno ? "var(--primary)" : "var(--paper)",
                    stroke: "var(--primary)",
                    strokeWidth: 2.5,
                    filter: lleno ? "drop-shadow(0 0 6px var(--primary))" : undefined,
                  }}
                />
              </g>
            );
          })}
          <g transform={`rotate(${-angulo} ${CX} ${CY})`}>
            <path
              d={`M${CX + 168} ${CY} L${CX + 4} ${CY - 13} A13 13 0 1 0 ${CX + 4} ${CY + 13} Z`}
              style={{ fill: "var(--ink)" }}
            />
          </g>
        </svg>

        <p className="halo-texto -mt-2 text-center font-display text-6xl leading-none text-primary">
          {entero}
          <span className="text-4xl">%</span>
        </p>
        <p className="halo-texto mt-1 text-center font-hand text-2xl text-ink">de amor por ti</p>
      </div>

      <div className="relative mt-2 min-h-0 flex-1">
        <img
          key={etapa}
          src={denji.src}
          alt={denji.alt}
          draggable={false}
          className="cambio-denji absolute inset-x-0 bottom-0 mx-auto h-full max-w-[92%] object-contain object-bottom drop-shadow-[var(--shadow-soft)]"
        />
        {/* precarga para que el cambio sea instantáneo */}
        <div className="hidden">
          {Object.values(DENJIS).map((d) => (
            <img key={d.src} src={d.src} alt="" />
          ))}
        </div>
      </div>

      <Flecha />
    </section>
  );
}
