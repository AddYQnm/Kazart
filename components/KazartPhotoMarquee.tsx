
"use client";

import Image from "next/image";

type Photo = {
  src: string;
  alt: string;
};

const PHOTOS: Photo[] = [
  { src: "/kazart/strip/01.jpeg", alt: "Atelier créatif KAZART" },
  { src: "/kazart/strip/02.jpeg", alt: "Moment de création KAZART" },
  { src: "/kazart/strip/03.jpeg", alt: "Atelier artistique KAZART" },
  { src: "/kazart/strip/04.jpeg", alt: "Activité créative KAZART" },
  { src: "/kazart/strip/05.jpeg", alt: "Moment partagé chez KAZART" },
];

export default function KazartPhotoMarquee() {
  return (
    <section className="relative overflow-hidden bg-[#F7EEE9] py-14 md:py-20">

      {/* SOFT BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[350px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EE9EB5]/15 blur-[120px]" />
      </div>

      {/* PHOTO MARQUEE */}
      <div className="relative">

        {/* EDGE FADE */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F7EEE9] to-transparent sm:w-24 md:w-36" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F7EEE9] to-transparent sm:w-24 md:w-36" />

        <div className="overflow-hidden">
          <div className="kazart-track flex w-max hover:[animation-play-state:paused]">

            <Rail photos={PHOTOS} />
            <Rail photos={PHOTOS} ariaHidden />

          </div>
        </div>
      </div>

      <style jsx>{`
        .kazart-track {
          animation: kazartMarquee 36s linear infinite;
          will-change: transform;
        }

        @keyframes kazartMarquee {
          from {
            transform: translateX(0);
          }
          to {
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
      className="flex items-center gap-3 pr-3 sm:gap-5 sm:pr-5"
      aria-hidden={ariaHidden ? true : undefined}
    >
      {photos.map((photo, index) => (
        <div
          key={`${photo.src}-${index}-${ariaHidden ? "dup" : "main"}`}
          className="
            group relative
            h-[clamp(190px,42vw,250px)]
            w-[clamp(155px,35vw,205px)]
            shrink-0 overflow-hidden
            rounded-[18px]
            bg-[#E8D4D3]
            shadow-[0_12px_35px_rgba(84,21,31,0.10)]
            sm:rounded-[22px]
            md:h-[280px] md:w-[220px]
          "
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 768px) 220px, 40vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-[#54151F]/[0.03] transition-colors duration-500 group-hover:bg-transparent" />
        </div>
      ))}
    </div>
  );
}
