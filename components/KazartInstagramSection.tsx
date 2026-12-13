
"use client";

import { useEffect, useState } from "react";

type InstagramPost = {
  id: string;
  caption: string;
  type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  image: string;
  permalink: string;
  timestamp: string;
};

const INSTAGRAM_URL = "https://www.instagram.com/";

export default function KazartInstagramSection() {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadInstagram() {
      try {
        const response = await fetch("/api/instagram");
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Instagram indisponible");
        }

        if (active) {
          setPosts(result.data ?? []);
        }
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadInstagram();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#54151f]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#54151f] via-[#682536] to-[#32090c]" />
        <div className="absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-[#ee9eb5]/15 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#a43c59]/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="text-[clamp(48px,8vw,108px)] font-semibold leading-[0.88] tracking-[-0.065em] text-[#F7EEE9]">
            Nos petits
            <br />
            <span className="font-serif font-normal italic text-[#ee9eb5]">
              moments.
            </span>
          </h2>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm text-white transition duration-300 hover:bg-white hover:text-[#54151f]"
          >
            <span>Nous suivre</span>
            <span className="transition-transform group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </div>

        {loading ? (
          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-5">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="aspect-square animate-pulse rounded-[20px] bg-white/10"
              />
            ))}
          </div>
        ) : posts.length > 0 ? (
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mt-16 md:grid-cols-4 md:gap-5">
            {posts.slice(0, 8).map((post) => (
              <a
                key={post.id}
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Voir cette publication sur Instagram"
                className="group relative overflow-hidden rounded-[18px] bg-white/10 md:rounded-[24px]"
              >
                <div className="relative aspect-square">
                  <img
                    src={post.image}
                    alt={post.caption || "Publication KAZART"}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-[#32090C]/0 transition-colors duration-500 group-hover:bg-[#32090C]/25" />

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/20 text-white shadow-lg backdrop-blur-md">
                      ↗
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-14 rounded-[24px] border border-white/15 bg-white/5 px-6 py-12 text-center">
            <p className="text-sm text-[#F7EEE9]/75">
              {error
                ? "Les publications Instagram ne sont pas encore disponibles."
                : "Les prochaines publications apparaîtront ici."}
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex rounded-full bg-[#ee9eb5] px-5 py-3 text-sm font-medium text-[#32090c] transition hover:bg-[#F7EEE9]"
            >
              Découvrir notre Instagram ↗
            </a>
          </div>
        )}

        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-relaxed text-[#F7EEE9]/75">
            Des idées, des rencontres et de beaux souvenirs partagés.
          </p>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#F7EEE9] transition-colors hover:text-[#ee9eb5]"
          >
            Retrouver KAZART sur Instagram ↗
          </a>
        </div>
      </div>
    </section>
  );
}
