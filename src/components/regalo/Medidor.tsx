import { useRef, useState, type PointerEvent } from "react";
import triste from "@/assets/medidor-triste.jpg.asset.json";
import serio from "@/assets/medidor-serio.jpg.asset.json";
import feliz from "@/assets/medidor-feliz.jpg.asset.json";
import enamorado from "@/assets/medidor-enamorado.jpg.asset.json";
import {
  MAX_AMOR,
  MIN_AMOR,
  etapaPorPorcentaje,
  porcentajeDesdeAngulo,
  type EtapaDenji,
} from "@/lib/medidor";

const ANCHO = 400;
const CX = 200;
const CY = 215;
const R_EXT = 150;
const R_INT = 72;
const INICIO = 164;
const FIN = 16;
const TRAMOS = 7;

const DENJIS: Record<EtapaDenji, { src: string; alt: string }> = {
  triste: { src: triste.url, alt: "Denji triste" },
  serio: { src: serio.url, alt: "Denji serio" },
  feliz: { src: feliz.url, alt: "Denji feliz" },
  enamorado: { src: enamorado.url, alt: "Denji enamorado" },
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

export function Medidor() {
  const [porcentaje, setPorcentaje] = useState(MIN_AMOR);
  const arrastrando = useRef(false);

  const mover = (e: PointerEvent<SVGSVGElement>) => {
    const marco = e.currentTarget.getBoundingClientRect();
    const escala = marco.width / ANCHO;
    const x = (e.clientX - marco.left) / escala - CX;
    const y = CY - (e.clientY - marco.top) / escala;
    let grados = (Math.atan2(y, x) * 180) / Math.PI;
    if (grados < 0) grados = grados < -90 ? 180 : 0;
    setPorcentaje(porcentajeDesdeAngulo(grados, INICIO, FIN));
  };

  const etapa = etapaPorPorcentaje(porcentaje);
  const angulo = INICIO - ((porcentaje - MIN_AMOR) / (MAX_AMOR - MIN_AMOR)) * (INICIO - FIN);
  const denji = DENJIS[etapa];

  return (
    <section className="absolute inset-0 flex flex-col items-center pb-[9.5rem] pt-[13dvh]">
      <h2 className="halo-texto mb-1 text-center font-display text-[1.7rem] leading-none text-ink">
        ¿cuánto me <span className="text-primary">amas</span>?
      </h2>
      <svg
        viewBox="0 0 400 250"
        className="block w-[70%] touch-none select-none overflow-visible outline-hidden"
        role="slider"
        aria-label="Medidor de amor"
        aria-valuemin={MIN_AMOR}
        aria-valuemax={MAX_AMOR}
        aria-valuenow={porcentaje}
        tabIndex={0}
        onPointerDown={(e) => {
          arrastrando.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          mover(e);
        }}
        onPointerMove={(e) => {
          if (arrastrando.current) mover(e);
        }}
        onPointerUp={() => {
          arrastrando.current = false;
        }}
        onPointerCancel={() => {
          arrastrando.current = false;
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowUp")
            setPorcentaje((p) => Math.min(MAX_AMOR, p + 1));
          if (e.key === "ArrowLeft" || e.key === "ArrowDown")
            setPorcentaje((p) => Math.max(MIN_AMOR, p - 1));
        }}
      >
        {/* zona amplia para agarrar con el dedo */}
        <rect x="-20" y="-10" width="440" height="270" fill="transparent" />
        {Array.from({ length: TRAMOS }, (_, i) => (
          <path key={i} d={tramo(i)} style={{ fill: `var(--meter-${i + 1})` }} />
        ))}
        {Array.from({ length: TRAMOS }, (_, i) => {
          const grados = 172 - (i * (172 - 8)) / (TRAMOS - 1);
          const [x, y] = punto(R_EXT + 30, grados);
          const lleno = porcentaje >= ((i + 0.5) / TRAMOS) * 100;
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
            d={`M${CX + 150} ${CY} L${CX + 4} ${CY - 13} A13 13 0 1 0 ${CX + 4} ${CY + 13} Z`}
            style={{ fill: "var(--ink)" }}
          />
          <circle
            cx={CX + 150}
            cy={CY}
            r="15"
            className="perilla"
            style={{
              fill: "var(--rosa)",
              stroke: "var(--paper)",
              strokeWidth: 4,
              filter: "drop-shadow(0 0 7px var(--primary))",
            }}
          />
        </g>
      </svg>

      <p className="halo-texto mt-1 text-center font-display text-5xl leading-none text-primary">
        {porcentaje}
        <span className="text-3xl">%</span>
      </p>

      <div className="relative mt-2 min-h-0 w-full flex-1">
        <img
          key={etapa}
          src={denji.src}
          alt={denji.alt}
          draggable={false}
          className="cambio-denji absolute inset-x-0 bottom-0 mx-auto aspect-square h-full max-w-[70%] rounded-2xl border-4 border-paper object-cover shadow-[var(--shadow-soft)]"
        />
        {/* precarga para que el cambio sea instantáneo */}
        <div className="hidden">
          {Object.values(DENJIS).map((d) => (
            <img key={d.src} src={d.src} alt="" />
          ))}
        </div>
      </div>
    </section>
  );
}
