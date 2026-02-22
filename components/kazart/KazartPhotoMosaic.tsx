"use client";

import Image from "next/image";

type Tile = { src: string; alt?: string };

const LEFT_TILES: Tile[] = [
  { src: "/kazart/collage/01.jpg" },
  { src: "/kazart/collage/02.jpg" },
  { src: "/kazart/collage/03.jpg" },
  { src: "/kazart/collage/04.jpg" },
  { src: "/kazart/collage/05.jpg" },
  { src: "/kazart/collage/06.jpg" },
];

const RIGHT_TILES: Tile[] = [
  { src: "/kazart/collage/07.jpg" },
  { src: "/kazart/collage/08.jpg" },
  { src: "/kazart/collage/09.jpg" },
  { src: "/kazart/collage/10.jpg" },
  { src: "/kazart/collage/11.jpg" },
  { src: "/kazart/collage/12.jpg" },
];

function Rail({
  tiles,
  direction = "down",
}: {
  tiles: Tile[];
  direction?: "down" | "up";
}) {
  // Duplicate list for seamless loop
  const loop = [...tiles, ...tiles];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className={[
          "absolute inset-0 grid grid-cols-2 gap-6 px-6 py-6 will-change-transform",
          direction === "down" ? "animate-railDown" : "animate-railUp",
        ].join(" ")}
      >
        {loop.map((t, i) => (
          <div
            key={`${t.src}-${i}`}
            className="relative aspect-[4/3] overflow-hidden bg-white/5 shadow-[0_10px_30px_rgba(0,0,0,.35)]"
            style={{
              // Slightly vary some tiles’ aspect ratios to feel more “real”
              aspectRatio: i % 5 === 0 ? "1 / 1" : i % 7 === 0 ? "3 / 4" : "4 / 3",
              borderRadius: "22px",
            }}
          >
            <Image
              src={t.src}
              alt={t.alt || ""}
              fill
              className="object-cover"
              priority={i < 4}
              sizes="(max-width: 1024px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-black/10" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function KazartPhotoMosaic() {
  return (
    <section className="relative bg-black text-white overflow-hidden">
      {/* top/bottom fade like screenshot */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />

      {/* Container height similar to capture */}
      <div className="relative mx-auto max-w-[1400px] px-4 py-10">
        <div className="relative grid grid-cols-12 gap-6 items-stretch">
          {/* LEFT MOSAIC */}
          <div className="col-span-12 lg:col-span-4 h-[520px] lg:h-[620px]">
            <Rail tiles={LEFT_TILES} direction="down" />
          </div>

          {/* CENTER CARD */}
          <div className="col-span-12 lg:col-span-4 h-[520px] lg:h-[620px] flex items-center justify-center">
            <div
              className="w-full h-full bg-white text-black flex flex-col items-center justify-center shadow-[0_20px_60px_rgba(0,0,0,.45)]"
              style={{ borderRadius: "22px" }}
            >
              <div
                className="border border-black/20 px-5 py-2 text-xs font-semibold"
                style={{ borderRadius: "999px" }}
              >
                KAZART
              </div>

              <h2 className="mt-10 text-4xl md:text-5xl font-semibold leading-tight text-center px-10">
                Rejoins
                <br />
                l’univers KAZART
              </h2>

              <p className="mt-6 text-sm text-black/70 text-center max-w-[360px] px-8">
                Ateliers créatifs à Rouen. Dessin · Peinture · Collage · Expression.
              </p>

              <div className="mt-10 flex gap-4">
                <a
                  href="/planning"
                  className="border border-black px-5 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-black hover:text-white"
                >
                  Planning
                </a>
                <a
                  href="#reservation"
                  className="border border-black px-5 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-black hover:text-white"
                >
                  Réserver
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT MOSAIC */}
          <div className="col-span-12 lg:col-span-4 h-[520px] lg:h-[620px]">
            <Rail tiles={RIGHT_TILES} direction="up" />
          </div>
        </div>
      </div>

      {/* Keyframes */}
      <style jsx global>{`
        /* Smooth continuous loop.
           The rail container is 2x list => translateY from 0 to -50% */
        @keyframes railDown {
          0% {
            transform: translateY(0%);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        @keyframes railUp {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0%);
          }
        }
        .animate-railDown {
          animation: railDown 18s linear infinite;
        }
        .animate-railUp {
          animation: railUp 18s linear infinite;
        }
      `}</style>
    </section>
  );
}