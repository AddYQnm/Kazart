// app/components/KazartQuiSommesNous.tsx
import Image from "next/image";
import Link from "next/link";

export default function KazartQuiSommesNous() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0c]">
      {/* Background texture + vignette */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.10),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.06),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.90)_85%)] opacity-90" />
        <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay bg-[url('/noise.png')] bg-repeat" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-14 md:py-20">
        {/* Top row */}
        <div className="flex items-end justify-between gap-6">
          <div className="text-white/70">
            <svg
              width="44"
              height="44"
              viewBox="0 0 44 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="opacity-80"
              aria-hidden="true"
            >
              <path d="M10 10H34V34" stroke="currentColor" strokeWidth="2" />
              <path d="M34 10L10 34" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          <div className="hidden md:block text-[10px] tracking-[0.22em] uppercase text-white/55">
            ASSO • ATELIERS CRÉATIFS • LIEN SOCIAL
          </div>
        </div>

        {/* Huge title (better mobile rhythm) */}
        <div className="mt-6 md:mt-8">
          <h2 className="text-white/90 font-semibold tracking-tight leading-[0.9] text-[clamp(38px,9vw,140px)]">
            QUI SOMMES-
            <br className="sm:hidden" />
            NOUS
          </h2>
        </div>

        {/* Name / tag line row */}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="text-[10px] tracking-[0.22em] uppercase text-white/55">
            KAZART
          </div>
          <div className="text-[10px] tracking-[0.22em] uppercase text-white/55 md:hidden">
            ASSO • ATELIERS CRÉATIFS • LIEN SOCIAL
          </div>
        </div>

        <div className="mt-6 h-px w-full bg-white/15" />

        {/* Content block (mobile: image first, then text; desktop unchanged) */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10">
          {/* PHOTO (mobile first) */}
          <div className="order-1 md:order-2 md:col-span-5">
            <div className="relative overflow-hidden rounded border border-white/10 bg-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
              <div className="relative aspect-[16/11] md:aspect-[4/5]">
                <Image
                  src="/kazart/group.png"
                  alt="KAZART — atelier créatif"
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 40vw, 100vw"
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/55" />
              </div>

              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">
                  Ateliers créatifs
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                  KAZART
                </p>
              </div>
            </div>
          </div>

          {/* TEXT (mobile second) */}
          <div className="order-2 md:order-1 md:col-span-7">
            <p className="text-white/80 text-[15px] leading-relaxed max-w-[62ch]">
              Portée par l’envie de rendre la création accessible, KAZART organise
              des ateliers créatifs qui réunissent des personnes de tous horizons.
              Notre objectif : offrir un espace simple, bienveillant et stimulant
              pour expérimenter, apprendre et partager.
            </p>

            {/* CTA row (better on mobile) */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/ateliers"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-white/10 border border-white/20 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 backdrop-blur-md hover:bg-white/15 transition"
              >
                <span className="inline-block h-1.5 w-1.5 bg-white/80" />
                Découvrir nos ateliers
              </Link>

              <Link
                href="/reservation"
                className="inline-flex w-full sm:w-auto items-center justify-center border border-white/12 bg-black/10 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 hover:bg-white/10 transition"
              >
                Réserver
              </Link>
            </div>

            {/* Long text: denser on desktop, lighter on mobile */}
            <div className="mt-10 space-y-6 text-white/60 text-[13px] leading-relaxed">
              <p>
                Nous croyons que la création est un langage universel : elle aide
                à se reconnecter à soi, à prendre confiance, et à tisser du lien.
                Nos ateliers sont pensés comme des moments concrets, guidés,
                où l’on repart avec une réalisation et une énergie nouvelle.
              </p>

              <p className="hidden sm:block">
                Peinture, collage, volume, techniques mixtes… KAZART propose des
                formats variés, adaptés aux débutants comme aux curieux plus
                avancés. On privilégie le plaisir de faire, l’expérimentation et
                la rencontre.
              </p>

              <p className="hidden sm:block">
                Au cœur de tout : une approche humaine. Chaque atelier est une
                opportunité d’oser, d’apprendre et de faire émerger des idées qui
                n’auraient peut-être jamais pris forme autrement.
              </p>

              {/* Mobile: short “read more” */}
              <p className="sm:hidden text-white/70">
                Peinture, collage, volume… Des formats accessibles, guidés, pensés
                pour oser et créer ensemble.
              </p>
            </div>
          </div>
        </div>

        <div className="pointer-events-none mt-14 h-px w-full bg-white/10" />
      </div>
    </section>
  );
}