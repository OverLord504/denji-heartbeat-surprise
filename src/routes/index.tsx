import { createFileRoute } from "@tanstack/react-router";
import fondo from "@/assets/fondo.jpg.asset.json";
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
  return (
    <div className="relative mx-auto h-dvh max-w-[480px] overflow-hidden bg-paper shadow-[var(--shadow-soft)]">
      <img
        src={fondo.url}
        alt=""
        fetchPriority="high"
        draggable={false}
        className="absolute inset-0 size-full object-cover"
      />
      <main className="sin-barra absolute inset-0 snap-y snap-mandatory overflow-y-auto overscroll-contain">
        <Portada />
        <Medidor />
        <Regalo />
      </main>
      <CorazonesFlotantes />
      <MusicaYLetra />
    </div>
  );
}
