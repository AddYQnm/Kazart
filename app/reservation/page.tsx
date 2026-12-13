
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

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
      <main className="flex min-h-screen items-center justify-center bg-[#32090c] text-[#f7eee9]">
        <p className="animate-pulse text-xs uppercase tracking-[0.3em]">
          KAZART — Préparation des ateliers
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#32090c] text-[#f7eee9]">

      {/* HEADER */}
      <header className="border-b border-white/10 px-6 md:px-12">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between">

          <Link
            href="/"
            className="text-2xl font-black tracking-[-0.08em]"
          >
            KAZART<span className="text-[#ee9eb5]">.</span>
          </Link>

          <nav className="hidden items-center gap-9 text-[10px] uppercase tracking-[0.18em] text-white/65 md:flex">
            <Link href="/" className="transition hover:text-[#ee9eb5]">
              Accueil
            </Link>
            <a href="#ateliers" className="text-[#ee9eb5]">
              Les ateliers
            </a>
            <Link href="/#apropos" className="transition hover:text-[#ee9eb5]">
              À propos
            </Link>
          </nav>

          <Link
            href="/#contact"
            className="border border-white/30 px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.16em] transition hover:border-[#ee9eb5] hover:bg-[#ee9eb5] hover:text-[#32090c]"
          >
            Nous contacter
          </Link>
        </div>
      </header>

      {/* INTRODUCTION */}
      <section className="relative px-6 pb-16 pt-20 md:px-12 md:pb-24 md:pt-28">

        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#a43c59]/20 blur-[120px]" />

        <div className="relative mx-auto max-w-[1440px]">

          <div className="mb-9 flex items-center gap-3">
            <span className="h-px w-9 bg-[#ee9eb5]" />
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#ee9eb5]">
              Rouen · Ateliers créatifs · Rencontres
            </p>
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-[1.3fr_0.7fr]">

            <h1 className="max-w-5xl text-[clamp(4rem,10vw,9rem)] font-black uppercase leading-[0.78] tracking-[-0.085em]">
              FAIS
              <br />
              PLACE À
              <br />
              <span className="font-serif font-normal italic text-[#ee9eb5]">
                ta créativité.
              </span>
            </h1>

            <div className="max-w-sm pb-2 lg:justify-self-end">
              <p className="text-base leading-8 text-white/65">
                Et si tu prenais le temps de créer, de découvrir et de
                rencontrer ? Des ateliers pour essayer, partager et repartir
                avec quelque chose qui te ressemble.
              </p>

              <a
                href="#ateliers"
                className="mt-8 inline-flex items-center gap-5 border-b border-[#ee9eb5]/60 pb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ee9eb5] transition hover:gap-8"
              >
                Découvrir les ateliers
                <span className="text-lg">↓</span>
              </a>
            </div>
          </div>

          {/* EDITORIAL PHOTO STRIP */}
          <div className="mt-20 grid grid-cols-12 gap-3 md:gap-5">

            <div className="relative col-span-7 aspect-[1.15/1] overflow-hidden bg-[#54151f] md:col-span-6">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-5xl italic text-white/20">
                  KAZART
                </span>
              </div>

              {ateliers[0]?.image && (
                <img
                  src={ateliers[0].image}
                  alt={ateliers[0].title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

              <span className="absolute bottom-5 left-5 text-[9px] uppercase tracking-[0.25em] text-white">
                Créer · Expérimenter · Partager
              </span>
            </div>

            <div className="col-span-5 grid grid-rows-2 gap-3 md:col-span-6 md:gap-5">

              <div className="relative overflow-hidden bg-[#d99eae]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif text-4xl italic text-[#54151f]/50">
                    together.
                  </span>
                </div>

                {ateliers[1]?.image && (
                  <img
                    src={ateliers[1].image}
                    alt={ateliers[1].title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="relative overflow-hidden bg-[#6c3e32]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif text-4xl italic text-white/40">
                    create.
                  </span>
                </div>

                {ateliers[2]?.image && (
                  <img
                    src={ateliers[2].image}
                    alt={ateliers[2].title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PINK MESSAGE STRIP */}
      <section className="overflow-hidden border-y border-[#ee9eb5]/20 bg-[#ee9eb5] px-6 py-5 text-[#32090c]">
        <div className="flex min-w-max items-center justify-center gap-8 text-[10px] font-bold uppercase tracking-[0.25em]">
          <span>Crée</span>
          <span>✳</span>
          <span>Respire</span>
          <span>✳</span>
          <span>Recommence</span>
          <span>✳</span>
          <span>Crée</span>
          <span>✳</span>
          <span>Respire</span>
          <span>✳</span>
          <span>Recommence</span>
        </div>
      </section>

      {/* WORKSHOPS */}
      <section id="ateliers" className="px-6 py-24 md:px-12 md:py-32">

        <div className="mx-auto max-w-[1440px]">

          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">

            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#ee9eb5]">
                Le planning créatif
              </p>

              <h2 className="mt-5 text-6xl font-black uppercase leading-[0.82] tracking-[-0.08em] md:text-8xl">
                LES
                <br />
                <span className="font-serif font-normal italic text-[#ee9eb5]">
                  ateliers.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/55">
              Peinture, collage, création et bien plus encore. Choisis ton
              prochain moment KAZART et viens comme tu es.
            </p>
          </div>

          {ateliers.length === 0 ? (

            <div className="border border-white/10 px-6 py-24 text-center">
              <p className="font-serif text-4xl italic text-[#ee9eb5]">
                De belles choses arrivent...
              </p>
              <p className="mt-4 text-sm text-white/45">
                Les prochains ateliers seront bientôt disponibles.
              </p>
            </div>

          ) : (

            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">

              {ateliers.map((atelier, index) => (

                <article key={atelier.id} className="group">

                  {/* PHOTO */}
                  <Link
                    href={`/reservation/${atelier.slug}`}
                    className="relative block aspect-[4/5] overflow-hidden bg-[#54151f]"
                  >

                    {atelier.image ? (
                      <img
                        src={atelier.image}
                        alt={atelier.title}
                        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#54151f] p-8 text-center">
                        <span className="font-serif text-5xl italic text-[#ee9eb5]">
                          K.
                        </span>
                        <span className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/50">
                          Atelier créatif
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10 opacity-70 transition group-hover:opacity-90" />

                    <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-black/10 text-xs font-medium text-white backdrop-blur-sm">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="mb-3 text-[9px] uppercase tracking-[0.25em] text-white/70">
                        Expérience KAZART
                      </p>

                      <h3 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-white md:text-4xl">
                        {atelier.title}
                      </h3>
                    </div>

                    <span className="absolute bottom-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#ee9eb5] text-lg text-[#32090c] transition group-hover:rotate-45">
                      ↗
                    </span>
                  </Link>

                  {/* DETAILS */}
                  <div className="pt-6">

                    {atelier.description && (
                      <p className="mb-5 line-clamp-2 text-sm leading-6 text-white/50">
                        {atelier.description}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-white/55">
                      {atelier.date_label && (
                        <span>◷ {atelier.date_label}</span>
                      )}

                      {atelier.location && (
                        <span>⌖ {atelier.location}</span>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-5">

                      <div>
                        <p className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                          Acompte
                        </p>

                        <p className="mt-1 text-2xl font-semibold tracking-tight">
                          {Number(atelier.deposit_eur).toFixed(2)} €
                        </p>
                      </div>

                      <Link
                        href={`/reservation/${atelier.slug}`}
                        className="border border-[#ee9eb5]/60 px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#ee9eb5] transition hover:bg-[#ee9eb5] hover:text-[#32090c]"
                      >
                        Je réserve
                      </Link>
                    </div>
                  </div>

                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BRAND MESSAGE */}
      <section className="relative overflow-hidden bg-[#ee9eb5] px-6 py-24 text-center text-[#32090c] md:py-32">

        <span className="pointer-events-none absolute -right-12 -top-28 font-serif text-[300px] italic leading-none text-[#32090c]/[0.05]">
          K.
        </span>

        <div className="relative z-10 mx-auto max-w-3xl">

          <p className="text-[10px] font-bold uppercase tracking-[0.3em]">
            Plus qu'un atelier
          </p>

          <h2 className="mt-7 text-5xl font-black uppercase leading-[0.85] tracking-[-0.08em] md:text-8xl">
            UN MOMENT
            <br />
            <span className="font-serif font-normal italic">
              pour toi.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-md text-sm leading-7 text-[#32090c]/65">
            Viens découvrir, créer, rencontrer et repartir avec bien plus
            qu'une simple réalisation.
          </p>

          <Link
            href="/"
            className="mt-9 inline-flex border border-[#32090c]/40 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em] transition hover:bg-[#32090c] hover:text-white"
          >
            Découvrir KAZART
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-10 md:px-12">

        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-end">

          <div>
            <Link
              href="/"
              className="text-3xl font-black tracking-[-0.08em]"
            >
              KAZART<span className="text-[#ee9eb5]">.</span>
            </Link>

            <p className="mt-3 text-xs text-white/45">
              Ateliers créatifs & événements.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-[10px] uppercase tracking-[0.15em] text-white/55">
            <Link href="/" className="hover:text-[#ee9eb5]">
              Accueil
            </Link>
            <a href="#ateliers" className="hover:text-[#ee9eb5]">
              Ateliers
            </a>
            <Link href="/#contact" className="hover:text-[#ee9eb5]">
              Contact
            </Link>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 pt-6 text-[9px] uppercase tracking-[0.15em] text-white/30 sm:flex-row">
          <span>© {new Date().getFullYear()} KAZART</span>
          <span>Crée. Respire. Recommence.</span>
        </div>
      </footer>

    </main>
  );
}
