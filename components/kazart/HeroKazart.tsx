import Image from "next/image";

export default function KazartHeroPoster() {
  return (
    <section className="bg-[#861212] text-white">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        {/* Top tiny labels */}
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-white/70">
          <span>KAZART / PRÉSENTATION</span>
          <span>ASSOCIATION · ROUEN</span>
        </div>

        {/* Main grid */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT */}
          <div className="lg:col-span-6">
            {/* Big headline */}
            <h1 className="text-[clamp(3.2rem,6.2vw,5.9rem)] font-extrabold leading-[0.88] tracking-tight">
              ATELIERS
              <br />
              CRÉATIFS
              <br />
              KAZART
            </h1>

            {/* Bottom block */}
            <div className="mt-16 max-w-xl">
              <h2 className="text-xl font-extrabold uppercase tracking-tight">
                Association créative à Rouen
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-white/75">
                KAZART propose des ateliers accessibles à tous : dessin, peinture, collage,
                écriture et exploration visuelle. Un espace pour créer ensemble, expérimenter,
                et repartir avec une production.
              </p>

              <p className="mt-5 text-sm font-semibold text-white/85">
                Présentation par : Équipe KAZART
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <div className="relative w-full max-w-[640px]">
              {/* Image frame (no radius) */}
             <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/25 bg-white/5">
                <Image
                  src="/kazart/group.jpeg"
                  alt="KAZART"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Optional subtle divider like print */}
        <div className="mt-12 border-t border-white/15" />
      </div>
    </section>
  );
}