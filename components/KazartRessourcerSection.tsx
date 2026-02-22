// app/components/KazartRessourcerSection.tsx
import Image from "next/image";

export default function KazartRessourcerSection() {
  return (
    <section className="bg-[#0b0b0c]">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid items-center gap-14 md:grid-cols-12">
          {/* TEXTE */}
          <div className="md:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/50">
              KAZART
            </p>

            <h2 className="mt-4 text-white/90 font-medium leading-tight text-[clamp(28px,4vw,48px)]">
              Te ressourcer différemment 🩷
            </h2>

            <p className="mt-6 max-w-[58ch] text-white/70 text-[15px] leading-relaxed">
              Fini les sorties ordinaires — shopping, resto, ciné.
              Ici, on ajoute un peu de{" "}
              <span className="text-white">paillettes</span> à ta vie grâce à des
              ateliers créatifs et des évènements exclusifs.
              Tu viens comme tu es.
            </p>

            <a
              href="/ateliers"
              className="mt-8 inline-block border-b border-white/40 pb-1 text-[11px] uppercase tracking-[0.22em] text-white/80 hover:text-white hover:border-white transition"
            >
              Découvrir les ateliers
            </a>
          </div>

          {/* IMAGE */}
          <div className="md:col-span-6">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/kazart/strip/02.jpeg"
                alt="Atelier créatif KAZART"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 45vw, 100vw"
                priority={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}