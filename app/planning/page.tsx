
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import NavbarKazart from "@/components/NavbarKazart";

type Atelier = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  image: string | null;
  date_label: string | null;
  atelier_date: string;
  start_time: string | null;
  end_time: string | null;
  location: string | null;
  price: string | number | null;
  places: number | null;
  reserved: number;
  available: number;
};

const months = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];

const weekdays = ["L", "M", "M", "J", "V", "S", "D"];

function dateKey(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");

  return `${y}-${m}-${d}`;
}

function formatDate(
  date: string,
  options?: Intl.DateTimeFormatOptions
) {
  return new Intl.DateTimeFormat("fr-FR", options).format(
    new Date(`${date}T12:00:00`)
  );
}

function formatTime(time: string | null) {
  return time ? time.slice(0, 5) : "À confirmer";
}

function formatPrice(price: string | number | null) {
  if (price === null || price === undefined || price === "") {
    return "Tarif à confirmer";
  }

  const value = String(price);

  return value.includes("€") ? value : `${value} €`;
}

export default function PlanningPage() {
  const [ateliers, setAteliers] = useState<Atelier[]>([]);
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const [selectedDate, setSelectedDate] = useState(() => dateKey(new Date()));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Chargement des ateliers depuis Supabase via l'API
  useEffect(() => {
    let cancelled = false;

    async function fetchAteliers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/planning", {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Impossible de charger les ateliers.");
        }

        const data: Atelier[] = await response.json();

        if (cancelled) return;

        const sortedAteliers = data.sort((a, b) => {
          const dateComparison = a.atelier_date.localeCompare(
            b.atelier_date
          );

          if (dateComparison !== 0) return dateComparison;

          return (a.start_time ?? "").localeCompare(
            b.start_time ?? ""
          );
        });

        setAteliers(sortedAteliers);

        // Sélection automatique du prochain atelier
        const today = dateKey(new Date());

        const nextAtelier = sortedAteliers.find(
          (atelier) => atelier.atelier_date >= today
        );

        if (nextAtelier) {
          setSelectedDate(nextAtelier.atelier_date);

          const nextDate = new Date(
            `${nextAtelier.atelier_date}T12:00:00`
          );

          setCurrentMonth(
            new Date(
              nextDate.getFullYear(),
              nextDate.getMonth(),
              1
            )
          );
        }
      } catch (err) {
        console.error("[PLANNING] Chargement :", err);

        if (!cancelled) {
          setError(
            "Impossible de charger le planning pour le moment."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchAteliers();

    return () => {
      cancelled = true;
    };
  }, []);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  // Construction du calendrier
  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const offset = (firstDay.getDay() + 6) % 7;
    const totalDays = new Date(year, month + 1, 0).getDate();

    return [
      ...Array.from({ length: offset }, () => null),
      ...Array.from({ length: totalDays }, (_, index) => index + 1),
    ];
  }, [year, month]);

  // Ateliers de la journée sélectionnée
  const selectedAteliers = ateliers.filter(
    (atelier) => atelier.atelier_date === selectedDate
  );

  // Ateliers à venir
  const today = dateKey(new Date());

  const upcomingAteliers = ateliers.filter(
    (atelier) => atelier.atelier_date >= today
  );

  function changeMonth(direction: number) {
    setCurrentMonth(new Date(year, month + direction, 1));
  }

  return (
    <main className="min-h-screen bg-[#F7EEE9] text-[#32090C]">
      <NavbarKazart />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="relative min-h-[620px] md:min-h-[740px]">
          <Image
            src="/kazart/group.png"
            alt="Les ateliers et les moments créatifs de KAZART"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-[#170609]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#170609]/80 via-transparent to-[#170609]/20" />

          <div className="relative mx-auto flex min-h-[620px] max-w-[1160px] flex-col justify-end px-5 pb-16 pt-40 md:min-h-[740px] md:px-8 md:pb-24">
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-12 bg-[#F2E6D2]" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#F2E6D2]">
                L'agenda KAZART
              </span>
            </div>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-[#F7EEE9] sm:text-7xl md:text-[100px]">
              Nos prochains
              <br />
              <span className="font-serif font-normal italic text-[#EE9EB5]">
                rendez-vous.
              </span>
            </h1>

            <div className="mt-9 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
              <p className="max-w-md text-sm leading-7 text-white/85 md:text-base">
                Des ateliers, des rencontres et des moments de création.
                Retrouvez toutes les dates pour partager une expérience
                artistique avec KAZART.
              </p>

              <Link
                href="/ateliers"
                className="group inline-flex w-fit items-center gap-8 border-b border-white/60 pb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:border-[#EE9EB5] hover:text-[#EE9EB5]"
              >
                Découvrir les ateliers
                <span className="text-lg transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1160px] gap-10 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8D5960]">
              Prenez date
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] md:text-6xl">
              La créativité se vit
              <br />
              <span className="font-serif font-normal italic text-[#8D5960]">
                ensemble.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#725D5D] md:justify-self-end">
            Choisissez une date, découvrez les ateliers proposés et
            réservez votre place pour le prochain rendez-vous.
            Il y a toujours une nouvelle idée à explorer.
          </p>
        </div>
      </section>

      {/* CALENDRIER */}
      <section className="border-y border-[#32090C]/10 bg-[#F1E7E1] px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8D5960]">
                Le programme
              </p>

              <h2 className="text-4xl font-semibold tracking-[-0.045em] md:text-5xl">
                Le calendrier
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-6 text-[#725D5D]">
              Sélectionnez une journée pour consulter les ateliers
              programmés.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            {/* CALENDRIER */}
            <div className="bg-[#F7EEE9] p-5 sm:p-9">
              <div className="mb-9 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {months[month]}{" "}
                    <span className="font-serif font-normal italic text-[#8D5960]">
                      {year}
                    </span>
                  </h3>

                  <p className="mt-2 text-xs text-[#8C7775]">
                    Calendrier des ateliers
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => changeMonth(-1)}
                    aria-label="Mois précédent"
                    className="h-10 w-10 border border-[#32090C]/15 transition hover:bg-[#32090C] hover:text-white"
                  >
                    ←
                  </button>

                  <button
                    type="button"
                    onClick={() => changeMonth(1)}
                    aria-label="Mois suivant"
                    className="h-10 w-10 border border-[#32090C]/15 transition hover:bg-[#32090C] hover:text-white"
                  >
                    →
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 border-b border-[#32090C]/15 pb-4">
                {weekdays.map((day, index) => (
                  <div
                    key={index}
                    className="text-center text-[10px] font-semibold uppercase tracking-wider text-[#9A8580]"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-7 gap-y-2">
                {calendarDays.map((day, index) => {
                  if (!day) {
                    return <div key={`empty-${index}`} />;
                  }

                  const key = dateKey(new Date(year, month, day));

                  const hasAtelier = ateliers.some(
                    (atelier) => atelier.atelier_date === key
                  );

                  const active = selectedDate === key;

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedDate(key)}
                      aria-pressed={active}
                      className={`relative mx-auto flex aspect-square w-full max-w-[58px] items-center justify-center text-sm transition ${
                        active
                          ? "rounded-full bg-[#32090C] font-semibold text-[#F7EEE9]"
                          : "rounded-full text-[#493537] hover:bg-[#E9D8D1]"
                      }`}
                    >
                      {day}

                      {hasAtelier && (
                        <span
                          className={`absolute bottom-1.5 h-1 w-1 rounded-full ${
                            active ? "bg-[#EE9EB5]" : "bg-[#8D5960]"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#32090C]/10 pt-5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#8D5960]" />
                  <span className="text-[11px] text-[#725D5D]">
                    Atelier programmé
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#32090C]" />
                  <span className="text-[11px] text-[#725D5D]">
                    Date sélectionnée
                  </span>
                </div>
              </div>
            </div>

            {/* DETAIL DU JOUR */}
            <div className="flex flex-col justify-between bg-[#32090C] p-7 text-[#F7EEE9] sm:p-10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#EE9EB5]">
                  Votre sélection
                </p>

                <h3 className="mt-5 text-3xl font-semibold capitalize tracking-tight">
                  {formatDate(selectedDate, {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}
                </h3>

                <div className="my-8 h-px bg-white/20" />

                {loading ? (
                  <div className="py-12">
                    <div className="h-5 w-40 animate-pulse bg-white/10" />
                    <div className="mt-4 h-3 w-56 animate-pulse bg-white/10" />
                    <div className="mt-3 h-3 w-32 animate-pulse bg-white/10" />
                  </div>
                ) : error ? (
                  <div className="py-10">
                    <p className="font-serif text-2xl italic text-[#EE9EB5]">
                      Planning indisponible.
                    </p>
                    <p className="mt-4 text-sm leading-7 text-white/65">
                      {error}
                    </p>
                  </div>
                ) : selectedAteliers.length > 0 ? (
                  <div className="space-y-7">
                    {selectedAteliers.map((atelier) => (
                      <article key={atelier.id}>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#EE9EB5]">
                          Atelier KAZART
                        </p>

                        <h4 className="mt-3 text-2xl font-medium">
                          {atelier.title}
                        </h4>

                        {atelier.description && (
                          <p className="mt-3 text-sm leading-6 text-white/65">
                            {atelier.description}
                          </p>
                        )}

                        <div className="mt-5 grid grid-cols-2 gap-5 text-xs text-white/75">
                          <div>
                            <p className="text-[#EE9EB5]">HORAIRES</p>
                            <p className="mt-2">
                              {formatTime(atelier.start_time)} –{" "}
                              {formatTime(atelier.end_time)}
                            </p>
                          </div>

                          <div>
                            <p className="text-[#EE9EB5]">LIEU</p>
                            <p className="mt-2">
                              {atelier.location || "À confirmer"}
                            </p>
                          </div>

                          <div>
                            <p className="text-[#EE9EB5]">TARIF</p>
                            <p className="mt-2">
                              {formatPrice(atelier.price)}
                            </p>
                          </div>

                          <div>
                            <p className="text-[#EE9EB5]">PLACES RESTANTES</p>
                            <p className="mt-2">
                              {atelier.available}
                            </p>
                          </div>
                        </div>

                        <Link
                          href={`/ateliers/${atelier.slug}`}
                          className="mt-7 inline-flex w-full items-center justify-between border border-white/30 px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] transition hover:bg-[#F7EEE9] hover:text-[#32090C]"
                        >
                          Découvrir cet atelier
                          <span className="text-lg">↗</span>
                        </Link>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="py-10">
                    <p className="font-serif text-2xl italic text-[#EE9EB5]">
                      Pas de rendez-vous prévu.
                    </p>

                    <p className="mt-4 max-w-xs text-sm leading-7 text-white/65">
                      Aucun atelier n'est programmé pour cette date.
                      Explorez une autre journée pour découvrir le programme.
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-10 border-t border-white/20 pt-5 text-[11px] leading-6 text-white/55">
                Les disponibilités sont calculées à partir des réservations
                confirmées.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCHAINS RENDEZ-VOUS */}
      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8D5960]">
                À venir
              </p>

              <h2 className="text-4xl font-semibold tracking-[-0.045em] md:text-6xl">
                Les prochains
                <br />
                <span className="font-serif font-normal italic text-[#8D5960]">
                  rendez-vous.
                </span>
              </h2>
            </div>

            <Link
              href="/ateliers"
              className="group inline-flex items-center gap-5 border-b border-[#32090C]/40 pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] transition hover:text-[#8D5960]"
            >
              Tous les ateliers
              <span className="text-lg transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </Link>
          </div>

          {loading ? (
            <div className="space-y-5 border-y border-[#32090C]/15 py-8">
              <div className="h-16 animate-pulse bg-[#32090C]/5" />
              <div className="h-16 animate-pulse bg-[#32090C]/5" />
            </div>
          ) : error ? (
            <p className="border-y border-[#32090C]/15 py-8 text-sm text-[#8C7775]">
              Impossible de charger les prochains ateliers.
            </p>
          ) : upcomingAteliers.length > 0 ? (
            <div className="divide-y divide-[#32090C]/15 border-y border-[#32090C]/15">
              {upcomingAteliers.map((atelier) => (
                <article
                  key={atelier.id}
                  className="group grid gap-5 py-7 transition md:grid-cols-[130px_1fr_180px_40px] md:items-center"
                >
                  <div>
                    <p className="font-serif text-4xl text-[#8D5960]">
                      {formatDate(atelier.atelier_date, {
                        day: "2-digit",
                      })}
                    </p>

                    <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#8C7775]">
                      {formatDate(atelier.atelier_date, {
                        month: "long",
                      })}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#8D5960]">
                      Atelier KAZART
                    </p>

                    <h3 className="text-2xl font-semibold tracking-tight transition group-hover:text-[#8D5960]">
                      {atelier.title}
                    </h3>

                    <p className="mt-2 text-xs text-[#8C7775]">
                      {formatTime(atelier.start_time)} –{" "}
                      {formatTime(atelier.end_time)} ·{" "}
                      {atelier.location || "Lieu à confirmer"}
                    </p>
                  </div>

                  <div className="flex items-center justify-between md:block md:text-right">
                    <p className="text-sm font-semibold">
                      {formatPrice(atelier.price)}
                    </p>

                    <p className="mt-1 text-xs text-[#8C7775]">
                      {atelier.available} place(s) restante(s)
                    </p>
                  </div>

                  <Link
                    href={`/ateliers/${atelier.slug}`}
                    aria-label={`Découvrir ${atelier.title}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#32090C]/20 transition group-hover:border-[#32090C] group-hover:bg-[#32090C] group-hover:text-white"
                  >
                    ↗
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="border-y border-[#32090C]/15 py-12 text-center">
              <p className="font-serif text-2xl italic text-[#8D5960]">
                De nouveaux rendez-vous arrivent.
              </p>
              <p className="mt-3 text-sm text-[#8C7775]">
                Aucun atelier publié n'est actuellement programmé.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* BANDEAU FINAL */}
      <section className="bg-[#32090C] px-5 py-20 text-[#F7EEE9] md:px-8 md:py-28">
        <div className="mx-auto flex max-w-[1160px] flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-[#EE9EB5]">
              L'aventure continue
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.045em] md:text-6xl">
              Une idée, une envie,
              <br />
              <span className="font-serif font-normal italic text-[#EE9EB5]">
                un atelier à découvrir.
              </span>
            </h2>
          </div>

          <Link
            href="/ateliers"
            className="group inline-flex w-fit items-center gap-8 border border-[#F7EEE9]/40 px-7 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] transition hover:bg-[#F7EEE9] hover:text-[#32090C]"
          >
            Explorer les ateliers
            <span className="text-lg transition-transform group-hover:translate-x-1">
              ↗
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
