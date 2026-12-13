
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import NavbarKazart from "@/components/NavbarKazart";

type Atelier = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  image: string | null;
  date_label: string | null;
  location: string | null;
  price: number;
  deposit_eur: number;
  places: number;
};

export default function AteliersPage() {
  const [ateliers, setAteliers] = useState<Atelier[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAteliers() {
      try {
        const { data, error } = await supabase
          .from("ateliers")
          .select("*")
          .eq("published", true)
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Erreur chargement ateliers :", error);
          return;
        }

        setAteliers((data || []) as Atelier[]);
      } catch (error) {
        console.error("Erreur inattendue :", error);
      } finally {
        setLoading(false);
      }
    }

    loadAteliers();
  }, []);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7EEE9]">
        <div className="flex flex-col items-center gap-5">
          <span className="font-serif text-4xl italic text-[#A43C59]">
            Kazart
          </span>
          <div className="h-px w-20 overflow-hidden bg-[#54151F]/15">
            <div className="h-full w-1/2 animate-pulse bg-[#A43C59]" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7EEE9] text-[#32090C]">
      <NavbarKazart />


{/* HERO */}
<section className="relative overflow-hidden bg-[#F7EEE9] px-6 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">

  {/* Lumière d'ambiance */}
  <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#EE9EB5]/15 blur-[130px]" />

  <div className="relative mx-auto max-w-7xl">

    <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

      {/* TEXTE */}
      <div className="relative z-10">

        <p className="mb-7 text-xs tracking-[0.12em] text-[#A43C59]">
          Des ateliers créatifs à Rouen
        </p>

        <h1 className="max-w-[650px] text-[clamp(54px,8vw,100px)] font-medium leading-[0.94] tracking-[-0.065em] text-[#32090C]">
          Des moments
          <br />
          à créer,
          <br />
          <span className="font-serif font-normal italic text-[#A43C59]">
            des souvenirs.
          </span>
        </h1>

        <p className="mt-8 max-w-md text-sm leading-7 text-[#54151F]/75 md:text-base">
          Et si tu prenais le temps de créer quelque chose de tes mains ?
          Découvre des ateliers accessibles à tous, imaginés pour
          expérimenter, s'amuser et partager.
        </p>

        <a
          href="#ateliers"
          className="group mt-9 inline-flex items-center gap-4 rounded-full bg-[#54151F] px-7 py-4 text-xs font-medium text-[#F7EEE9] transition-all duration-300 hover:bg-[#A43C59]"
        >
          Découvrir les ateliers
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>

      </div>

      {/* PHOTOGRAPHIES */}
      <div className="relative mx-auto w-full max-w-[650px]">

        <div className="relative aspect-[5/4] overflow-hidden rounded-[160px_160px_24px_24px] bg-[#E8D8D2] md:rounded-[220px_220px_28px_28px]">

          <Image
            src="/kazart/strip/02.jpeg"
            alt="Un moment créatif chez KAZART"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />

        </div>

        {/* Image secondaire */}
        <div className="absolute -bottom-8 -left-5 h-[145px] w-[125px] overflow-hidden rounded-[18px] border-[6px] border-[#F7EEE9] shadow-xl md:-left-10 md:h-[190px] md:w-[165px]">
          <Image
            src="/kazart/strip/04.jpeg"
            alt="Un atelier KAZART"
            fill
            sizes="165px"
            className="object-cover"
          />
        </div>

        <div className="absolute -bottom-5 right-0 font-serif text-sm italic text-[#A43C59] md:-bottom-8 md:right-3 md:text-base">
          Créons de beaux souvenirs.
        </div>

      </div>

    </div>

  </div>
</section>


{/* BANDEAU ANIMÉ */}
<div className="relative overflow-hidden bg-[#54151F] py-2 text-[#F7EEE9]">
  <div className="flex w-max animate-[kazart-marquee_32s_linear_infinite] hover:[animation-play-state:paused]">
    {Array.from({ length: 4 }).map((_, index) => (
      <div
        key={index}
        className="flex shrink-0 items-center"
        aria-hidden={index !== 0}
      >
        {[
          "Créer ensemble",
          "Partager un moment",
          "Explorer sa créativité",
          "Exprimer sa personnalité",
        ].map((text) => (
          <span
            key={text}
            className="mx-9 whitespace-nowrap font-serif text-[10px] font-normal italic tracking-[0.035em] text-[#F7EEE9]/90 md:mx-14 md:text-[12px]"
          >
            {text}
          </span>
        ))}
      </div>
    ))}
  </div>
</div>


      {/* ATELIERS */}
      <section
        id="ateliers"
        className="relative overflow-hidden px-6 py-20 md:px-10 md:py-28"
      >
        <div className="pointer-events-none absolute -right-40 top-40 h-[450px] w-[450px] rounded-full bg-white/70 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* En-tête */}
          <div className="mb-14 flex flex-col justify-between gap-7 md:mb-16 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A43C59]">
                Trouve ton inspiration
              </span>

              <h2 className="mt-5 text-[clamp(48px,7vw,84px)] font-semibold leading-[0.88] tracking-[-0.07em] text-[#32090C]">
                Nos
                <br />
                <span className="font-serif font-normal italic text-[#A43C59]">
                  ateliers.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#54151F]/70">
              Peinture, personnalisation, pâtisserie ou danse : découvre
              nos activités et trouve l'expérience qui te ressemble.
            </p>
          </div>

          {/* Aucun atelier */}
          {ateliers.length === 0 ? (
            <div className="rounded-[28px] border border-[#54151F]/10 bg-white/50 px-6 py-20 text-center">
              <p className="font-serif text-3xl italic text-[#A43C59]">
                De nouvelles expériences arrivent.
              </p>

              <p className="mt-4 text-sm text-[#54151F]/60">
                Nos prochains ateliers seront bientôt disponibles.
              </p>

              <Link
                href="/contact"
                className="mt-7 inline-flex rounded-full bg-[#54151F] px-6 py-3 text-xs font-medium text-white transition hover:bg-[#A43C59]"
              >
                Nous contacter
              </Link>
            </div>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {ateliers.map((atelier) => (
                <article
                  key={atelier.id}
                  className="group flex flex-col overflow-hidden rounded-[24px] border border-[#54151F]/10 bg-white/55 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(50,9,12,0.10)]"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/4.5] overflow-hidden bg-[#54151F]">
                    {atelier.image ? (
                      <Image
                        src={atelier.image}
                        alt={atelier.title || "Atelier KAZART"}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-end bg-gradient-to-br from-[#A43C59] via-[#54151F] to-[#32090C] p-7">
                        <span className="font-serif text-5xl italic text-[#EE9EB5]">
                          KAZART.
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#32090C]/65 via-transparent to-transparent" />

                    <div className="absolute bottom-5 left-5 right-5">
                      <h3 className="text-2xl font-semibold leading-tight tracking-tight text-white md:text-3xl">
                        {atelier.title}
                      </h3>
                    </div>
                  </div>

                  {/* Informations */}
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    {atelier.description && (
                      <p className="mb-6 line-clamp-3 text-sm leading-6 text-[#54151F]/70">
                        {atelier.description}
                      </p>
                    )}

                    <div className="mb-7 space-y-3 text-xs text-[#54151F]/70">
                      {atelier.date_label && (
                        <p className="flex items-center gap-3">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#A43C59]" />
                          {atelier.date_label}
                        </p>
                      )}

                      {atelier.location && (
                        <p className="flex items-center gap-3">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#A43C59]" />
                          {atelier.location}
                        </p>
                      )}
                    </div>

                    <div className="mt-auto flex items-end justify-between gap-4 border-t border-[#54151F]/10 pt-5">
                      <div>
                        <p className="text-[10px] text-[#54151F]/55">
                          Acompte pour réserver
                        </p>

                        <p className="mt-1 text-2xl font-semibold tracking-tight text-[#32090C]">
                          {Number(atelier.deposit_eur).toFixed(2)} €
                        </p>
                      </div>

                      <Link
                        href={`/reservation/${atelier.slug}`}
                        className="group/button inline-flex items-center gap-3 rounded-full bg-[#54151F] px-5 py-3.5 text-xs font-medium text-[#F7EEE9] transition-all duration-300 hover:bg-[#A43C59]"
                      >
                        Réserver
                        <span className="transition-transform duration-300 group-hover/button:translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

     

      {/* FOOTER */}

    </main>
  );
}
