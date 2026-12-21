import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import corazon from "@/assets/corazon.png.asset.json";
import frases from "@/data/frases.json";

type Corazon = {
  id: number;
  izquierda: number;
  tam: number;
  dur: number;
  espera: number;
  vaiven: number;
};
type Explosion = { id: number; x: number; y: number };
type Frase = { id: number; texto: string; y: number };

const CANTIDAD = 7;
const CANTIDAD_FINAL = 16;
let contador = 0;

function nuevoCorazon(carril: number, esperaMax: number): Corazon {
  contador += 1;
  const ancho = 100 / CANTIDAD;
  return {
    id: contador,
    izquierda: carril * ancho + Math.random() * (ancho - 9),
    tam: 34 + Math.random() * 16,
    dur: 11 + Math.random() * 7,
    espera: Math.random() * esperaMax,
    vaiven: (Math.random() - 0.5) * 60,
  };
}

const PARTICULAS = Array.from({ length: 12 }, (_, i) => {
  const angulo = (i / 12) * Math.PI * 2;
  const dist = i % 2 === 0 ? 62 : 40;
  return { dx: Math.cos(angulo) * dist, dy: Math.sin(angulo) * dist, tam: i % 2 === 0 ? 10 : 7 };
});

function corazonQueCae(carril: number): Corazon {
  contador += 1;
  const ancho = 100 / CANTIDAD_FINAL;
  return {
    id: contador,
    izquierda: carril * ancho + Math.random() * (ancho - 3),
    tam: 12 + Math.random() * 9,
    dur: 9 + Math.random() * 8,
    espera: Math.random() * 9,
    vaiven: (Math.random() - 0.5) * 40,
  };
}

export function CorazonesFlotantes({ final }: { final: boolean }) {
  const capa = useRef<HTMLDivElement>(null);
  const [corazones, setCorazones] = useState<Corazon[]>([]);
  const [explosiones, setExplosiones] = useState<Explosion[]>([]);
  const [frase, setFrase] = useState<Frase | null>(null);
  const ultima = useRef(-1);

  useEffect(() => {
    setCorazones(
      final
        ? Array.from({ length: CANTIDAD_FINAL }, (_, i) => corazonQueCae(i))
        : Array.from({ length: CANTIDAD }, (_, i) => nuevoCorazon(i, 10)),
    );
  }, [final]);

  const explotar = useCallback((e: MouseEvent<HTMLButtonElement>, carril: number) => {
    e.stopPropagation();
    const marco = capa.current?.getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    if (!marco) return;
    const x = r.left + r.width / 2 - marco.left;
    const y = r.top + r.height / 2 - marco.top;
    contador += 1;
    const id = contador;

    setExplosiones((lista) => [...lista, { id, x, y }]);
    window.setTimeout(() => setExplosiones((lista) => lista.filter((p) => p.id !== id)), 750);

    let n = Math.floor(Math.random() * frases.length);
    if (n === ultima.current) n = (n + 1) % frases.length;
    ultima.current = n;
    const yFrase = Math.min(Math.max(y - 70, marco.height * 0.14), marco.height * 0.74);
    setFrase({ id, texto: frases[n] ?? "", y: yFrase });
    window.setTimeout(() => setFrase((f) => (f && f.id === id ? null : f)), 3400);

    setCorazones((lista) => lista.map((c, i) => (i === carril ? nuevoCorazon(carril, 2.5) : c)));
  }, []);

  if (final) {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {corazones.map((c) => (
          <img
            key={c.id}
            src={corazon.url}
            alt=""
            draggable={false}
            className="corazon-cae pixelado absolute top-0"
            style={
              {
                left: `${c.izquierda}%`,
                width: c.tam,
                height: c.tam,
                "--dur": `${c.dur}s`,
                "--espera": `${c.espera}s`,
                "--vaiven": `${c.vaiven}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  return (
    <div ref={capa} className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {corazones.map((c, i) => (
        <button
          key={c.id}
          type="button"
          aria-label="Corazón"
          onClick={(e) => explotar(e, i)}
          className="corazon-flotante pointer-events-auto absolute top-full p-2"
          style={
            {
              left: `${c.izquierda}%`,
              "--dur": `${c.dur}s`,
              "--espera": `${c.espera}s`,
              "--vaiven": `${c.vaiven}px`,
            } as CSSProperties
          }
        >
          <img
            src={corazon.url}
            alt=""
            draggable={false}
            className="pixelado latido block drop-shadow-[var(--shadow-glow)]"
            style={{ width: c.tam, height: c.tam }}
          />
        </button>
      ))}

      {explosiones.map((ex) => (
        <div key={ex.id} className="absolute" style={{ left: ex.x, top: ex.y }}>
          <span className="onda absolute left-0 top-0 size-14 rounded-full border-4 border-primary" />
          {PARTICULAS.map((p, i) => (
            <span
              key={i}
              className="particula absolute left-0 top-0 bg-primary"
              style={
                {
                  width: p.tam,
                  height: p.tam,
                  "--dx": `${p.dx}px`,
                  "--dy": `${p.dy}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      ))}

      {frase ? (
        <p
          key={frase.id}
          role="status"
          className="frase absolute left-1/2 z-10 w-max max-w-[86%] rounded-3xl border-2 border-ink bg-paper px-5 py-3 text-center font-hand text-2xl leading-snug text-ink shadow-[var(--shadow-soft)]"
          style={{ top: frase.y }}
        >
          {frase.texto}
        </p>
      ) : null}
    </div>
  );
}
