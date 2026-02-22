"use client";

import Image from "next/image";

const LETTERS = [
  { src: "/kazart/K.png", alt: "K" },
  { src: "/kazart/A'.png", alt: "A" }, // idéalement renommer A1.png
  { src: "/kazart/Z.png", alt: "Z" },
  { src: "/kazart/A''.png", alt: "A" }, // idéalement renommer A2.png
  { src: "/kazart/R.png", alt: "R" },
  { src: "/kazart/T.png", alt: "T" },
];

const STRIP_IMAGES = [
  { src: "/kazart/strip/01.jpeg", alt: "Atelier 1" },
  { src: "/kazart/strip/02.jpeg", alt: "Atelier 2" },
  { src: "/kazart/strip/03.jpeg", alt: "Atelier 3" },
  { src: "/kazart/strip/04.jpeg", alt: "Atelier 4" },
  { src: "/kazart/strip/05.jpeg", alt: "Atelier 5" },
];

export default function KazartImageStrip() {
  return (
    <section className="relative overflow-hidden bg-[#4a0f12]">
      {/* zone bandeau */}
      <div className="relative">
        {/* === BACKGROUND STRIP (comme sur l'image) === */}
        <div className="absolute inset-0 bg-[#3b0c0f]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/55" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-black/40" />

        {/* voile sombre global */}
        <div className="pointer-events-none absolute inset-0 bg-black/20" />

        <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-6">
          {/* la rangée d’images */}
          <div className="grid grid-cols-5 gap-2 md:gap-1">
            {STRIP_IMAGES.map((img) => (
              <div
                key={img.src}
                className="relative aspect-[4/5] overflow-hidden bg-black/25"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 768px) 20vw, 20vw"
                  className="object-cover"
                  priority={false}
                />
                {/* léger voile pour matcher le mood */}
                <div className="absolute inset-0 bg-black/10" />
              </div>
            ))}
          </div>
        </div>

        {/* watermark KAZART en images (derrière, en bas) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[-14px] -z-10">
          <div className="mx-auto max-w-7xl px-6">
            <div className="relative h-[120px] md:h-[170px]">
              {/* on répète 2 fois pour faire “long” comme MIDNIGHT MAVEN */}
              <div className="absolute left-1/2 bottom-0 flex -translate-x-1/2 items-end">
                {[0, 1].map((rep) => (
                  <div key={rep} className="flex items-end">
                    {LETTERS.map((l, i) => (
                      <Image
                        key={`${rep}-${l.src}-${i}`}
                        src={l.src}
                        alt={l.alt}
                        width={520}
                        height={520}
                        className={[
                          "h-[clamp(80px,10vw,170px)] w-auto select-none",
                          "opacity-[0.10] saturate-0 contrast-125",
                          "mix-blend-overlay",
                          i === 0 ? "" : "-ml-[22px] md:-ml-[32px]",
                        ].join(" ")}
                        priority={false}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {/* voile ultra léger */}
              <div className="absolute inset-0 bg-black/0 blur-[0.2px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}