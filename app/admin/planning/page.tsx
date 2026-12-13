
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";

type Atelier = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  image: string | null;
  date_label: string | null;
  atelier_date: string | null;
  start_time: string | null;
  end_time: string | null;
  location: string | null;
  price: number;
  deposit_eur: number;
  places: number;
  published: boolean;
  created_at: string;
};

type Filter = "all" | "published" | "drafts";

const MONTHS = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];

const WEEKDAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDate(value: string) {
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDate(value: string) {
  return parseDate(value).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(value: string | null) {
  return value ? value.slice(0, 5) : "";
}

export default function PlanningPage() {
  const [ateliers, setAteliers] = useState<Atelier[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");

  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState(dateKey(today));

  const loadAteliers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/ateliers", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Impossible de charger le planning.");
      }

      setAteliers(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Une erreur est survenue."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAteliers();
  }, [loadAteliers]);

  const filteredAteliers = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("fr");

    return ateliers.filter((atelier) => {
      const matchesFilter =
        filter === "all" ||
        (filter === "published" && atelier.published) ||
        (filter === "drafts" && !atelier.published);

      const searchable = [
        atelier.title,
        atelier.location || "",
        atelier.date_label || "",
        atelier.atelier_date || "",
      ].join(" ").toLocaleLowerCase("fr");

      return matchesFilter && (!term || searchable.includes(term));
    });
  }, [ateliers, filter, search]);

  const scheduledAteliers = useMemo(
    () =>
      filteredAteliers
        .filter((atelier) => atelier.atelier_date)
        .sort((a, b) => {
          const dateComparison = a.atelier_date!.localeCompare(b.atelier_date!);
          if (dateComparison !== 0) return dateComparison;
          return (a.start_time || "").localeCompare(b.start_time || "");
        }),
    [filteredAteliers]
  );

  const unscheduledAteliers = filteredAteliers.filter(
    (atelier) => !atelier.atelier_date
  );

  const publishedCount = ateliers.filter((a) => a.published).length;
  const draftCount = ateliers.length - publishedCount;

  const monthDays = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();

  const firstDay = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay();

  // Le calendrier commence le lundi.
  const startOffset = (firstDay + 6) % 7;

  const calendarCells = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: monthDays }, (_, index) => index + 1),
  ];

  const selectedAteliers = scheduledAteliers.filter(
    (atelier) => atelier.atelier_date === selectedDate
  );

  const todayKey = dateKey(today);

  const upcomingAteliers = scheduledAteliers
    .filter((atelier) => atelier.atelier_date! >= todayKey)
    .slice(0, 5);

  const currentMonthAteliers = scheduledAteliers.filter((atelier) => {
    const date = parseDate(atelier.atelier_date!);
    return (
      date.getFullYear() === currentMonth.getFullYear() &&
      date.getMonth() === currentMonth.getMonth()
    );
  });

  function changeMonth(direction: number) {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + direction,
        1
      )
    );
  }

  function goToToday() {
    setCurrentMonth(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(todayKey);
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin";
  }

  return (
    <AdminShell onLogout={handleLogout}>
      <div className="space-y-8 pb-12 text-[#32090c]">

        {/* HEADER */}
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a43c59]">
              Organisation des événements
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Planning<span className="text-[#a43c59]">.</span>
            </h1>

            <p className="mt-2 text-sm text-[#765b5e]">
              Visualisez et organisez tous vos ateliers.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => void loadAteliers()}
              disabled={loading}
              className="rounded-full border border-[#32090c]/15 px-5 py-3 text-xs font-semibold transition hover:bg-white disabled:opacity-50"
            >
              {loading ? "Actualisation..." : "↻ Actualiser"}
            </button>

            <Link
              href="/admin/ateliers"
              className="rounded-full bg-[#32090c] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#54151f]"
            >
              + Nouvel atelier
            </Link>
          </div>
        </section>

        {/* STATS */}
        <section className="grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Tous les ateliers"
            value={ateliers.length}
            description="Dans votre catalogue"
          />
          <StatCard
            label="Ateliers publiés"
            value={publishedCount}
            description="Visibles sur le site"
          />
          <StatCard
            label="Brouillons"
            value={draftCount}
            description="En préparation"
          />
        </section>

        {/* ERROR */}
        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {error}
            <button
              onClick={() => void loadAteliers()}
              className="ml-3 font-semibold underline"
            >
              Réessayer
            </button>
          </div>
        )}

        {/* CALENDAR */}
        <section className="overflow-hidden rounded-[26px] border border-[#32090c]/10 bg-white shadow-sm">

          {/* CALENDAR HEADER */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#32090c]/10 bg-[#fbf6f3] p-5 sm:flex-row sm:items-center sm:px-7">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a43c59]">
                Vue mensuelle
              </p>
              <h2 className="mt-1 text-xl font-semibold">
                {MONTHS[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </h2>
              <p className="mt-1 text-xs text-[#947b7e]">
                {currentMonthAteliers.length} atelier(s) ce mois-ci
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={goToToday}
                className="rounded-full border border-[#32090c]/15 px-4 py-2.5 text-xs font-semibold hover:bg-white"
              >
                Aujourd'hui
              </button>

              <button
                onClick={() => changeMonth(-1)}
                aria-label="Mois précédent"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#32090c]/15 text-lg hover:bg-white"
              >
                ‹
              </button>

              <button
                onClick={() => changeMonth(1)}
                aria-label="Mois suivant"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#32090c]/15 text-lg hover:bg-white"
              >
                ›
              </button>
            </div>
          </div>

          {/* SEARCH AND FILTERS */}
          <div className="flex flex-col gap-3 border-b border-[#32090c]/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher un atelier..."
              className="min-w-0 flex-1 rounded-xl border border-[#32090c]/10 bg-[#fffdfc] px-4 py-3 text-sm outline-none focus:border-[#a43c59]"
            />

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value as Filter)}
              className="rounded-xl border border-[#32090c]/10 bg-white px-4 py-3 text-sm outline-none focus:border-[#a43c59]"
            >
              <option value="all">Tous les ateliers</option>
              <option value="published">Publiés</option>
              <option value="drafts">Brouillons</option>
            </select>
          </div>

          {/* LEGEND */}
          <div className="flex flex-wrap gap-5 px-5 pt-5 sm:px-7">
            <Legend color="bg-[#a43c59]" label="Publié" />
            <Legend color="bg-[#d8b5bd]" label="Brouillon" />
            <Legend color="bg-[#32090c]" label="Jour sélectionné" />
          </div>

          {/* WEEKDAYS */}
          <div className="grid grid-cols-7 gap-px bg-[#eadbd8] px-3 pt-4 sm:px-6">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="bg-white py-3 text-center text-[10px] font-semibold uppercase tracking-wider text-[#947b7e] sm:text-xs"
              >
                {day}
              </div>
            ))}
          </div>

          {/* DAYS */}
          <div className="grid grid-cols-7 gap-px bg-[#eadbd8] px-3 pb-5 sm:px-6">
            {calendarCells.map((day, index) => {
              if (day === null) {
                return (
                  <div
                    key={`empty-${index}`}
                    className="min-h-[76px] bg-[#fbf9f8] sm:min-h-[120px]"
                  />
                );
              }

              const date = new Date(
                currentMonth.getFullYear(),
                currentMonth.getMonth(),
                day
              );

              const key = dateKey(date);

              const dayAteliers = scheduledAteliers.filter(
                (atelier) => atelier.atelier_date === key
              );

              const isSelected = selectedDate === key;
              const isToday = todayKey === key;

              return (
                <button
                  key={key}
                  onClick={() => setSelectedDate(key)}
                  className={`group min-h-[76px] overflow-hidden p-1.5 text-left transition sm:min-h-[120px] sm:p-2 ${
                    isSelected
                      ? "bg-[#f8e9ed] ring-2 ring-inset ring-[#a43c59]"
                      : "bg-white hover:bg-[#fbf6f3]"
                  }`}
                >
                  <div className="flex justify-center sm:justify-start">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                        isSelected
                          ? "bg-[#54151f] text-white"
                          : isToday
                            ? "border border-[#a43c59] text-[#a43c59]"
                            : "text-[#54151f]"
                      }`}
                    >
                      {day}
                    </span>
                  </div>

                  <div className="mt-1 space-y-1">
                    {dayAteliers.slice(0, 2).map((atelier) => (
                      <div
                        key={atelier.id}
                        className={`hidden truncate rounded-md px-1.5 py-1 text-[9px] font-semibold sm:block ${
                          atelier.published
                            ? "bg-[#a43c59]/10 text-[#8c344f]"
                            : "bg-[#d8b5bd]/30 text-[#80666c]"
                        }`}
                      >
                        {formatTime(atelier.start_time) && (
                          <span>{formatTime(atelier.start_time)} </span>
                        )}
                        {atelier.title}
                      </div>
                    ))}

                    {dayAteliers.length > 0 && (
                      <div className="flex justify-center gap-1 pt-1 sm:hidden">
                        {dayAteliers.slice(0, 4).map((atelier) => (
                          <span
                            key={atelier.id}
                            className={`h-1.5 w-1.5 rounded-full ${
                              atelier.published
                                ? "bg-[#a43c59]"
                                : "bg-[#d8b5bd]"
                            }`}
                          />
                        ))}
                      </div>
                    )}

                    {dayAteliers.length > 2 && (
                      <p className="hidden px-1 text-[9px] text-[#947b7e] sm:block">
                        +{dayAteliers.length - 2} autres
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* SELECTED DAY */}
        <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">

          <div className="rounded-[26px] border border-[#32090c]/10 bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a43c59]">
                  Programme du jour
                </p>
                <h2 className="mt-2 text-xl font-semibold capitalize">
                  {formatDate(selectedDate)}
                </h2>
              </div>

              <span className="rounded-full bg-[#f7eee9] px-3 py-1.5 text-xs font-semibold text-[#54151f]">
                {selectedAteliers.length} atelier(s)
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {selectedAteliers.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#dfc6c8] bg-[#fbf8f6] px-5 py-10 text-center">
                  <div className="text-2xl text-[#a43c59]">✳</div>
                  <p className="mt-3 text-sm font-semibold">
                    Aucun atelier prévu
                  </p>
                  <p className="mt-1 text-xs text-[#947b7e]">
                    Sélectionnez une autre date ou programmez un atelier.
                  </p>
                  <Link
                    href="/admin/ateliers"
                    className="mt-4 inline-flex rounded-full bg-[#54151f] px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    Créer un atelier
                  </Link>
                </div>
              ) : (
                selectedAteliers.map((atelier) => (
                  <article
                    key={atelier.id}
                    className="flex flex-col gap-4 rounded-2xl border border-[#eadbd8] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex shrink-0 items-center gap-2 sm:w-24 sm:flex-col sm:items-start">
                      <span className="text-lg font-semibold text-[#54151f]">
                        {formatTime(atelier.start_time) || "—"}
                      </span>
                      {atelier.end_time && (
                        <span className="text-xs text-[#947b7e]">
                          jusqu'à {formatTime(atelier.end_time)}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            atelier.published ? "bg-[#a43c59]" : "bg-[#d8b5bd]"
                          }`}
                        />
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#947b7e]">
                          {atelier.published ? "Publié" : "Brouillon"}
                        </span>
                      </div>

                      <h3 className="mt-1 font-semibold">
                        {atelier.title}
                      </h3>

                      <p className="mt-1 text-xs text-[#947b7e]">
                        {atelier.location || "Lieu à définir"} · {atelier.places} places · {Number(atelier.price).toFixed(2)} €
                      </p>
                    </div>

                    <Link
                      href="/admin/ateliers"
                      className="shrink-0 rounded-full border border-[#eadbd8] px-4 py-2.5 text-center text-xs font-semibold text-[#54151f] transition hover:bg-[#fbf6f3]"
                    >
                      Gérer →
                    </Link>
                  </article>
                ))
              )}
            </div>
          </div>

          {/* UPCOMING */}
          <aside className="rounded-[26px] border border-[#32090c]/10 bg-[#fbf6f3] p-5 sm:p-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a43c59]">
              À venir
            </p>
            <h2 className="mt-2 text-xl font-semibold">
              Prochains ateliers
            </h2>

            <div className="mt-6 space-y-4">
              {upcomingAteliers.length === 0 ? (
                <p className="text-sm text-[#947b7e]">
                  Aucun atelier programmé à venir.
                </p>
              ) : (
                upcomingAteliers.map((atelier) => (
                  <button
                    key={atelier.id}
                    onClick={() => {
                      setSelectedDate(atelier.atelier_date!);
                      setCurrentMonth(
                        new Date(
                          parseDate(atelier.atelier_date!).getFullYear(),
                          parseDate(atelier.atelier_date!).getMonth(),
                          1
                        )
                      );
                    }}
                    className="block w-full border-b border-[#32090c]/10 pb-4 text-left last:border-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase text-[#a43c59]">
                        {parseDate(atelier.atelier_date!).toLocaleDateString(
                          "fr-FR",
                          { day: "numeric", month: "short" }
                        )}
                      </span>
                      <span className="text-[10px] text-[#947b7e]">
                        {formatTime(atelier.start_time)}
                      </span>
                    </div>

                    <p className="mt-1 text-sm font-semibold">
                      {atelier.title}
                    </p>
                    <p className="mt-1 text-xs text-[#947b7e]">
                      {atelier.location || "Lieu à définir"}
                    </p>
                  </button>
                ))
              )}
            </div>
          </aside>
        </section>

        {/* WITHOUT DATE */}
        {unscheduledAteliers.length > 0 && (
          <section className="rounded-[26px] border border-[#eadbd8] bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a43c59]">
                  À organiser
                </p>
                <h2 className="mt-2 text-xl font-semibold">
                  Ateliers sans date
                </h2>
              </div>
              <span className="rounded-full bg-[#f7eee9] px-3 py-1.5 text-xs font-semibold">
                {unscheduledAteliers.length}
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {unscheduledAteliers.map((atelier) => (
                <div
                  key={atelier.id}
                  className="rounded-xl border border-[#eadbd8] p-4"
                >
                  <span className="text-[10px] font-semibold uppercase text-[#a43c59]">
                    {atelier.published ? "Publié" : "Brouillon"}
                  </span>
                  <h3 className="mt-2 text-sm font-semibold">
                    {atelier.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#947b7e]">
                    {atelier.date_label || "Date non définie"}
                  </p>
                  <Link
                    href="/admin/ateliers"
                    className="mt-3 inline-block text-xs font-semibold text-[#a43c59] hover:text-[#32090c]"
                  >
                    Ajouter une date →
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {loading && ateliers.length === 0 && (
          <p className="text-center text-sm text-[#947b7e]">
            Chargement du planning...
          </p>
        )}
      </div>
    </AdminShell>
  );
}

function StatCard({
  label,
  value,
  description,
}: {
  label: string;
  value: number;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-[#32090c]/10 bg-white/70 p-5">
      <p className="text-xs font-medium text-[#765b5e]">{label}</p>
      <p className="mt-5 text-3xl font-semibold text-[#32090c]">{value}</p>
      <p className="mt-1 text-[11px] text-[#947b7e]">{description}</p>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      <span className="text-[10px] text-[#765b5e]">{label}</span>
    </div>
  );
}
