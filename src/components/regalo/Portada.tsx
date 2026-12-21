import denji from "@/assets/denji-ramo.png.asset.json";

export function Portada() {
  return (
    <section className="absolute inset-0 flex flex-col items-center px-6 pb-[9.5rem] pt-[19dvh] text-center">
      <h1
        className="aparecer-arriba halo-texto font-display text-[2.1rem] leading-[1.05] text-ink"
        style={{ animationDelay: "0.2s" }}
      >
        Te hice este <span className="text-primary">regalo</span>
      </h1>
      <p
        className="aparecer-arriba halo-texto mt-2 font-hand text-[1.45rem] leading-tight text-ink"
        style={{ animationDelay: "0.9s" }}
      >
        esta es mi arte,
        <br />
        tú vives en ella <span className="text-primary">&lt;3</span>
      </p>

      <div className="entrar-denji mt-3 flex min-h-0 w-full flex-1 items-end justify-center">
        <img
          src={denji.url}
          alt="Denji abrazando un ramo de flores"
          fetchPriority="high"
          draggable={false}
          className="respirar block max-h-full max-w-[60%] object-contain drop-shadow-[var(--shadow-soft)]"
        />
      </div>
    </section>
  );
}
