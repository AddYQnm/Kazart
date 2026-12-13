
"use client";

import Image from "next/image";

const LETTERS = [
  { src: "/kazart/K.png", alt: "K" },
  { src: "/kazart/A'.png", alt: "A" },
  { src: "/kazart/Z.png", alt: "Z" },
  { src: "/kazart/A''.png", alt: "A" },
  { src: "/kazart/R.png", alt: "R" },
  { src: "/kazart/T.png", alt: "T" },
];

const STRIP_IMAGES = [
  { src: "/kazart/strip/01.jpeg", alt: "Atelier créatif KAZART" },
  { src: "/kazart/strip/02.jpeg", alt: "Moment de création" },
  { src: "/kazart/strip/03.jpeg", alt: "Atelier artistique" },
  { src: "/kazart/strip/04.jpeg", alt: "Activité créative" },
  { src: "/kazart/strip/05.jpeg", alt: "Communauté KAZART" },
];

export default function KazartImageStrip() {
  return (
    <section className="relative isolate overflow-hidden bg-[#54151f]">

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#54151f] via-[#682536] to-[#32090c]" />
        <div className="absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-[#ee9eb5]/15 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#a43c59]/20 blur-[120px]" />
      </div>

      {/* PHOTO STRIP */}
      <div className="relative mx-auto max-w-[1500px] px-5 py-10 sm:px-8 md:py-16">

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-3">

          {STRIP_IMAGES.map((img, index) => (
            <div
              key={img.src}
              className={[
                "group relative overflow-hidden rounded-xl bg-[#32090c]/30",
                "aspect-[4/5]",
                index === 1 || index === 3 ? "sm:translate-y-7" : "",
              ].join(" ")}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 640px) 20vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#32090c]/20 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-20" />
            </div>
          ))}

        </div>
      </div>

      {/* KAZART WATERMARK */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[-18px] z-[-1] overflow-hidden">
        <div className="flex w-max items-end justify-center">
          {[0, 1, 2].map((rep) => (
            <div key={rep} className="flex items-end">
              {LETTERS.map((letter, index) => (
                <Image
                  key={`${rep}-${letter.src}`}
                  src={letter.src}
                  alt=""
                  aria-hidden="true"
                  width={520}
                  height={520}
                  className={[
                    "h-[clamp(75px,11vw,165px)] w-auto select-none",
                    "opacity-[0.09] saturate-0 brightness-0 invert",
                    index === 0 ? "" : "-ml-[18px] md:-ml-[30px]",
                  ].join(" ")}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
