
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function KazartAteliers() {
  const [ateliers, setAteliers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabase
        .from("ateliers")
        .select("*");

      if (error) {
        console.error("Supabase error:", error);
      }

      setAteliers(data || []);
      setLoading(false);
    }

    fetchData();
  }, []);

  return (
    <section
      id="ateliers"
      className="relative overflow-hidden bg-[#32090c] text-[#f7eee9]"
    >
      {/* DECORATION */}
      <div className="pointer-events-none absolute -left-48 top-20 h-[500px] w-[500px] rounded-full bg-[#a43c59]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-48 bottom-0 h-[500px] w-[500px] rounded-full bg-[#ee9eb5]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">

        {/* HEADER */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              
              
            </div>

            <h2 className="text-5xl font-medium leading-[0.95] tracking-[-0.055em] sm:text-6xl md:text-7xl">
              On crée.
              <br />
              On partage.
              <br />
              <span className="font-serif italic text-[#ee9eb5]">
                On recommence.
              </span>
            </h2>
          </div>

          <div className="max-w-sm md:pb-2">
            <p className="text-sm leading-7 text-[#f7eee9]/65 md:text-base">
              Des ateliers créatifs, des rencontres et des moments à vivre
              ensemble. Viens découvrir, expérimenter et laisser parler
              ton imagination.
            </p>
          </div>
        </div>

        {/* ATELIERS */}
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse"
              >
                <div className="aspect-[4/5] rounded-2xl bg-white/10" />
                <div className="mt-5 h-5 w-2/3 rounded bg-white/10" />
                <div className="mt-3 h-3 w-1/3 rounded bg-white/10" />
              </div>
            ))}
          </div>
        ) : ateliers.length === 0 ? (
          <div className="border-y border-white/15 py-16 text-center">
            <p className="font-serif text-3xl italic text-[#ee9eb5]">
              De nouvelles expériences arrivent bientôt.
            </p>
            <p className="mt-3 text-sm text-white/50">
              Reste connecté pour découvrir nos prochains ateliers.
            </p>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {ateliers.map((a, index) => (
              <article
                key={a.id}
                className="group min-w-0"
              >
                {/* IMAGE */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#54151f]">
                  {typeof a.image === "string" &&
                  a.image.startsWith("http") ? (
                    <img
                      src={a.image}
                      alt={a.title || "Atelier KAZART"}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-serif text-2xl italic text-white/40">
                        KAZART
                      </span>
                    </div>
                  )}

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#190507]/90 via-transparent to-black/10" />

                  {/* INDEX */}
                  

                  {/* DATE */}
                  {a.date_label && (
                    <div className="absolute right-5 top-5 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[10px] uppercase tracking-[0.15em] backdrop-blur-md">
                      {a.date_label}
                    </div>
                  )}

                  {/* IMAGE CONTENT */}
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    {a.location && (
                      <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#ee9eb5]">
                        {a.location}
                      </p>
                    )}

                    <h3 className="max-w-sm text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
                      {a.title || "Atelier KAZART"}
                    </h3>

                    {a.price !== null && a.price !== undefined && (
                      <p className="mt-3 text-sm text-white/75">
                        À partir de{" "}
                        <span className="font-semibold text-white">
                          {a.price} €
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                {/* CARD FOOTER */}
                <div className="flex items-center justify-between gap-4 border-b border-white/15 py-5">
                  <div className="min-w-0">
                    {a.description ? (
                      <p className="line-clamp-2 text-sm leading-6 text-white/55">
                        {a.description}
                      </p>
                    ) : (
                      <p className="text-sm text-white/45">
                        Une expérience à découvrir.
                      </p>
                    )}
                  </div>

                  <Link
                    href={`/reservation/${a.slug}`}
                    aria-label={`Réserver ${a.title || "cet atelier"}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#ee9eb5]/50 text-[#ee9eb5] transition-all duration-300 hover:bg-[#ee9eb5] hover:text-[#32090c]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      <path
                        d="M5 12h14M13 5l7 7-7 7"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* BOTTOM SIGNATURE */}
       
      </div>
    </section>
  );
}
