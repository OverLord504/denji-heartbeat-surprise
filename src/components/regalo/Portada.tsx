import denji from "@/assets/denji-ramo.png.asset.json";

export function Portada() {
  return (
    <section className="relative h-dvh snap-start overflow-hidden">
      <div className="absolute inset-x-0 top-[23%] px-6 text-center">
        <h1
          className="aparecer-arriba halo-texto font-display text-[2.6rem] leading-[1.05] text-ink"
          style={{ animationDelay: "0.2s" }}
        >
          Te hice este <span className="text-primary">regalo</span>
        </h1>
        <p
          className="aparecer-arriba halo-texto mt-3 font-hand text-[1.7rem] leading-tight text-ink"
          style={{ animationDelay: "0.9s" }}
        >
          esta es mi arte,
          <br />
          tú vives en ella <span className="text-primary">&lt;3</span>
        </p>
      </div>

      <div className="entrar-denji absolute bottom-0 right-0 w-[96%]">
        <img
          src={denji.url}
          alt="Denji abrazando un ramo de flores"
          fetchPriority="high"
          draggable={false}
          className="respirar block w-full drop-shadow-[var(--shadow-soft)]"
          style={{
            maskImage: "linear-gradient(to bottom, black 86%, transparent 100%)",
          }}
        />
      </div>

      <Flecha />
    </section>
  );
}

export function Flecha() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="rebote-flecha pointer-events-none absolute bottom-[4.6rem] left-1/2 z-10 -ml-3 size-6 text-ink"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 9l7 7 7-7" />
    </svg>
  );
}
