import Image from "next/image";
import Link from "next/link";
import { ATELIERS } from "../lib/ateliers";

export default function KazartAteliers() {
  return (
    <section className="relative overflow-hidden bg-[#4a0f12]">
      {/* Mood bg rouge (léger, discret) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.75)_85%)] opacity-70" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-12 md:py-20">
        {/* top meta */}
        <div className="flex items-end justify-between">
          <div className="text-white/70">
            <svg width="36" height="36" viewBox="0 0 44 44" fill="none" aria-hidden="true">
              <path d="M10 10H34V34" stroke="currentColor" strokeWidth="2" />
              <path d="M34 10L10 34" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          <div className="hidden md:block text-[10px] uppercase tracking-[0.22em] text-white/55">
            ATELIERS DU MOIS • KAZART
          </div>
        </div>

        {/* TITRE */}
        <h2 className="mt-5 text-white/90 font-semibold tracking-tight leading-[0.95] text-[clamp(36px,8vw,120px)]">
          ATELIERS
        </h2>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-[10px] uppercase tracking-[0.22em] text-white/60">
            SÉLECTION
          </div>
          <div className="md:hidden text-[10px] uppercase tracking-[0.22em] text-white/60">
            KAZART
          </div>
        </div>

        <div className="mt-4 h-px w-full bg-white/15" />

        {/* GRID — 2 par 2 mobile */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:mt-10 md:grid-cols-3 md:gap-6">
          {ATELIERS.map((a) => (
            <Link
              key={a.slug}
              href={`/reservation/${a.slug}`}
              className="group relative border border-white/12 bg-white/5 hover:bg-white/10 transition"
            >
              {/* image */}
              <div className="relative aspect-[1/1]">
                <Image
                  src={a.image}
                  alt={a.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.02]"
                  sizes="(min-width: 768px) 30vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/10 to-black/60" />
              </div>

              {/* content */}
              <div className="px-3 py-3 md:px-4 md:py-4">
                <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-white/60">
                  <span>{a.dateLabel}</span>
                  <span>{a.priceLabel}</span>
                </div>

                <h3 className="mt-2 text-white text-[14px] md:text-[16px] leading-tight">
                  {a.title}
                </h3>

                <div className="mt-1 text-[10px] text-white/55">
                  Acompte {a.depositEUR}€ · PayPal
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-[0.22em] text-white/70">
                    Réserver
                  </span>
                  <span className="text-white/50 group-hover:translate-x-0.5 transition">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 md:mt-14 h-px w-full bg-white/10" />
      </div>
    </section>
  );
}