import Image from "next/image";

type InstaTile = {
  src: string;
  alt: string;
  href?: string; // lien vers le post ou le profil
};

const INSTAGRAM_TILES: InstaTile[] = [
  { src: "/kazart/strip/01.jpeg", alt: "KAZART Instagram 1", href: "#" },
  { src: "/kazart/strip/02.jpeg", alt: "KAZART Instagram 2", href: "#" },
  { src: "/kazart/strip/03.jpeg", alt: "KAZART Instagram 3", href: "#" },
  { src: "/kazart/strip/04.jpeg", alt: "KAZART Instagram 4", href: "#" },
  { src: "/kazart/strip/05.jpeg", alt: "KAZART Instagram 5", href: "#" },
  { src: "/kazart/strip/01.jpeg", alt: "KAZART Instagram 6", href: "#" },
  { src: "/kazart/strip/02.jpeg", alt: "KAZART Instagram 7", href: "#" },
  { src: "/kazart/strip/03.jpeg", alt: "KAZART Instagram 8", href: "#" },
];

export default function KazartInstagramSection() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0c]">
      {/* mood bg */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.10),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.95)_85%)] opacity-90" />
        <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay bg-[url('/noise.png')] bg-repeat" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
        {/* Header */}
        <div className="flex items-end justify-between gap-6">
          <div className="text-white/70">
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
              <path d="M10 10H34V34" stroke="currentColor" strokeWidth="2" />
              <path d="M34 10L10 34" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          <div className="hidden md:block text-[10px] uppercase tracking-[0.22em] text-white/55">
            INSTAGRAM • KAZART
          </div>
        </div>

        {/* Big title (same editorial vibe) */}
        <h2 className="mt-6 text-white/90 font-semibold tracking-tight leading-[0.85] text-[clamp(56px,9vw,140px)]">
          INSTAGRAM
        </h2>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">
            @kazart • ateliers • événements • coulisses
          </p>

          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/80 hover:bg-white/10 hover:text-white transition"
          >
            Suivre
          </a>
        </div>

        <div className="mt-6 h-px w-full bg-white/15" />

        {/* Grid */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4">
          {INSTAGRAM_TILES.map((t, idx) => (
            <a
              key={`${t.src}-${idx}`}
              href={t.href ?? "https://instagram.com/"}
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5"
            >
              <div className="relative aspect-square">
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition" />
              </div>

              {/* Hover label */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition p-3">
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/45 backdrop-blur-md px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
                  Voir sur Insta
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom minimal CTA row */}
        <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-white/70 text-sm max-w-[70ch] leading-relaxed">
            Une dose de paillettes au quotidien : créations, ambiances d’ateliers et annonces
            des prochains évènements.
          </p>

          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 hover:bg-white/15 transition"
          >
            Ouvrir Instagram →
          </a>
        </div>
      </div>
    </section>
  );
}