import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import fondo from "@/assets/fondo.jpg.asset.json";
import fondoFinal from "@/assets/fondo-final.jpg.asset.json";
import { Final } from "@/components/regalo/Final";
import { CorazonesFlotantes } from "@/components/regalo/CorazonesFlotantes";
import { Medidor } from "@/components/regalo/Medidor";
import { MusicaYLetra } from "@/components/regalo/MusicaYLetra";
import { Portada } from "@/components/regalo/Portada";
import { Regalo } from "@/components/regalo/Regalo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Para ti, mi amor — un regalo para Lucía Valeria" },
      {
        name: "description",
        content: "Te hice este regalo: esta es mi arte y tú vives en ella.",
      },
      { property: "og:title", content: "Para ti, mi amor" },
      {
        property: "og:description",
        content: "Te hice este regalo: esta es mi arte y tú vives en ella.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [etapa, setEtapa] = useState(0);
  const [cartaLista, setCartaLista] = useState(false);
  const final = etapa === 3;
  const hayBoton = !final && (etapa !== 2 || cartaLista);

  return (
    <div className="relative mx-auto h-dvh max-w-[480px] overflow-hidden bg-paper shadow-[var(--shadow-soft)]">
      <img
        src={fondo.url}
        alt=""
        fetchPriority="high"
        draggable={false}
        className="absolute inset-0 size-full object-cover"
      />
      <img
        src={fondoFinal.url}
        alt=""
        draggable={false}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-[1400ms] ${final ? "opacity-100" : "opacity-0"}`}
      />

      {final ? <CorazonesFlotantes final /> : null}

      <main key={etapa} className="etapa-entra absolute inset-0 z-10">
        {etapa === 0 ? <Portada /> : null}
        {etapa === 1 ? <Medidor /> : null}
        {etapa === 2 ? <Regalo onCarta={() => setCartaLista(true)} /> : null}
        {final ? <Final /> : null}
      </main>

      {final ? null : <CorazonesFlotantes final={false} />}

      {hayBoton ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-[5.25rem] z-30 flex justify-center">
          <button
            key={etapa}
            type="button"
            onClick={() => setEtapa((e) => e + 1)}
            className="boton-toca pointer-events-auto rounded-full border-2 border-paper bg-rosa px-8 py-2 font-hand text-2xl text-ink shadow-[var(--shadow-glow)]"
          >
            toca :3
          </button>
        </div>
      ) : null}

      <MusicaYLetra />
    </div>
  );
}
