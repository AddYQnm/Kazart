// app/components/KazartPhotoMarquee.tsx
"use client";

import Image from "next/image";

type Photo = { src: string; alt: string };

const PHOTOS: Photo[] = [
  { src: "/kazart/strip/01.jpeg", alt: "KAZART 1" },
  { src: "/kazart/strip/02.jpeg", alt: "KAZART 2" },
  { src: "/kazart/strip/03.jpeg", alt: "KAZART 3" },
  { src: "/kazart/strip/04.jpeg", alt: "KAZART 4" },
  { src: "/kazart/strip/05.jpeg", alt: "KAZART 5" },
  // ajoute toutes tes photos ici
];

export default function KazartPhotoMarquee() {
  return (
    <section className="relative overflow-hidden bg-[#4a0f12] py-10">
      {/* subtle bg */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-black/18" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between gap-6">
          <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">
            GALERIE KAZART
          </p>
          <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">
            ateliers • événements • moments
          </p>
        </div>
      </div>

      <div className="relative mt-6">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#4a0f12] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#4a0f12] to-transparent z-10" />

        <div className="overflow-hidden">
          {/* TRACK: 2 rails identiques => boucle parfaite */}
          <div className="kazart-track flex w-max hover:[animation-play-state:paused]">
            <Rail photos={PHOTOS} />
            <Rail photos={PHOTOS} ariaHidden />
          </div>
        </div>
      </div>

      <style jsx>{`
        .kazart-track {
          animation: kazartMarquee 28s linear infinite;
          will-change: transform;
        }

        @keyframes kazartMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .kazart-track {
            animation: none;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
}

function Rail({
  photos,
  ariaHidden,
}: {
  photos: Photo[];
  ariaHidden?: boolean;
}) {
  return (
    <div
      className="flex gap-3 pr-3"
      aria-hidden={ariaHidden ? true : undefined}
    >
      {photos.map((p, idx) => (
        <div
          key={`${p.src}-${idx}-${ariaHidden ? "dup" : "main"}`}
          className={[
            "relative overflow-hidden border border-white/10 bg-white/5",
            // IMPORTANT: mobile bien visible (pas minuscule)
            // -> utilise clamp pour garder une vraie présence sur petit écran
            "h-[clamp(190px,44vw,240px)] w-[clamp(150px,34vw,190px)]",
            "md:h-[260px] md:w-[200px]",
          ].join(" ")}
        >
          <Image
            src={p.src}
            alt={p.alt}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 200px, 40vw"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>
      ))}
    </div>
  );
}