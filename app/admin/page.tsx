
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { AdminShell } from "@/components/admin/AdminShell";

type Atelier = {
  id: string;
  title: string;
  slug: string;
  image: string | null;
  date_label: string | null;
  location: string | null;
  price: number;
  places: number;
  published: boolean;
  created_at: string;
};

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [ateliers, setAteliers] = useState<Atelier[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");

  const loadAteliers = useCallback(async () => {
    setLoading(true);
    setLoadError("");

    try {
      const response = await fetch("/api/admin/ateliers", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401) setAuthenticated(false);
        throw new Error(result.error || "Impossible de charger les ateliers.");
      }

      setAteliers(result.data || []);
    } catch (error) {
      setLoadError(
        error instanceof Error ? error.message : "Erreur de chargement."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    async function checkSession() {
      try {
        const response = await fetch("/api/admin/session", {
          cache: "no-store",
        });

        const result = await response.json();

        if (result.authenticated) {
          setAuthenticated(true);
        }
      } catch {
        setLoginError("Impossible de vérifier la session.");
      } finally {
        setCheckingSession(false);
      }
    }

    checkSession();
  }, []);

  useEffect(() => {
    if (authenticated) loadAteliers();
  }, [authenticated, loadAteliers]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Mot de passe incorrect.");
      }

      setAuthenticated(true);
      setPassword("");
    } catch (error) {
      setLoginError(
        error instanceof Error ? error.message : "Erreur de connexion."
      );
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setAteliers([]);
  }

  if (checkingSession) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#32090c] text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[#ee9eb5]" />
          <p className="text-sm text-white/50">
            Vérification de votre session...
          </p>
        </div>
      </main>
    );
  }

  
  if (!authenticated) {
    return (
      <main className="min-h-screen bg-[#f7eee9] p-3 text-[#32090c] sm:p-5 lg:p-8">
        <div className="mx-auto grid min-h-[calc(100svh-24px)] max-w-[1600px] overflow-hidden rounded-[24px] bg-[#fffaf7] shadow-[0_20px_80px_rgba(50,9,12,0.10)] sm:min-h-[calc(100svh-40px)] lg:grid-cols-[1.08fr_0.92fr] lg:rounded-[30px]">

          {/* Panneau éditorial */}
          <section className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-[#32090c] p-7 text-white sm:p-10 lg:min-h-full lg:p-14 xl:p-16">

            <div className="pointer-events-none absolute -right-32 top-20 h-[420px] w-[420px] rounded-full border border-[#ee9eb5]/15" />
            <div className="pointer-events-none absolute -right-20 top-32 h-[300px] w-[300px] rounded-full border border-[#ee9eb5]/20" />
            <div className="pointer-events-none absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full bg-[#a43c59]/20 blur-3xl" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-serif text-3xl tracking-tight">
                KAZART<span className="text-[#ee9eb5]">.</span>
              </span>
              <span className="rounded-full border border-white/15 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-white/60">
                Administration
              </span>
            </div>

            <div className="relative z-10 my-14 max-w-xl lg:my-0">
              <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.3em] text-[#ee9eb5]">
                L'univers créatif KAZART
              </p>

              <h1 className="font-serif text-5xl font-normal leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl">
                Créer.
                <br />
                Partager.
                <br />
                <span className="italic text-[#ee9eb5]">Faire vivre.</span>
              </h1>

              <p className="mt-7 max-w-sm text-sm leading-7 text-white/55">
                Un espace dédié à la gestion de vos ateliers, à vos
                réservations et à toutes vos expériences créatives.
              </p>

              <div className="mt-10 flex items-center gap-3">
                <span className="h-px w-12 bg-[#ee9eb5]" />
                <span className="text-[9px] uppercase tracking-[0.22em] text-white/40">
                  Votre espace de création
                </span>
              </div>
            </div>

            <div className="relative z-10 flex items-end justify-between border-t border-white/10 pt-6">
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                KAZART · Rouen
              </p>
              <p className="font-serif text-sm italic text-[#ee9eb5]/70">
                Créativité & expériences
              </p>
            </div>
          </section>

          {/* Formulaire de connexion */}
          <section className="flex items-center justify-center px-6 py-14 sm:px-12 lg:px-14 xl:px-20">
            <div className="w-full max-w-[420px]">

              <div className="mb-12">
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f7eee9] text-xl text-[#a43c59]">
                  ✳
                </div>

                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a43c59]">
                  Espace sécurisé
                </p>

                <h2 className="mt-4 font-serif text-4xl font-normal tracking-tight sm:text-5xl">
                  Heureuse de vous retrouver.
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#947b7e]">
                  Connectez-vous pour accéder à votre espace
                  d'administration KAZART.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label
                    htmlFor="admin-password"
                    className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#54151f]"
                  >
                    Mot de passe administrateur
                  </label>

                  <input
                    id="admin-password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    autoComplete="current-password"
                    placeholder="Saisissez votre mot de passe"
                    className="h-[58px] w-full rounded-xl border border-[#32090c]/10 bg-white px-5 text-sm text-[#32090c] outline-none transition placeholder:text-[#947b7e]/60 hover:border-[#a43c59]/40 focus:border-[#a43c59] focus:ring-4 focus:ring-[#a43c59]/10"
                  />
                </div>

                {loginError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  className="group flex h-[58px] w-full items-center justify-between rounded-xl bg-[#32090c] px-6 text-sm font-medium text-white transition duration-300 hover:bg-[#54151f]"
                >
                  <span>Accéder à mon espace</span>
                  <span className="text-lg text-[#ee9eb5] transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </form>

              <div className="mt-10 flex items-center gap-3 text-[#947b7e]">
                <span className="h-px flex-1 bg-[#32090c]/10" />
                <span className="text-[9px] uppercase tracking-[0.18em]">
                  Accès réservé
                </span>
                <span className="h-px flex-1 bg-[#32090c]/10" />
              </div>

              <p className="mt-6 text-center text-[10px] tracking-wide text-[#947b7e]/70">
                © KAZART · Tous droits réservés
              </p>
            </div>
          </section>
        </div>
      </main>
    );
  }


  const total = ateliers.length;
  const published = ateliers.filter((atelier) => atelier.published).length;
  const drafts = total - published;
  const totalPlaces = ateliers.reduce(
    (sum, atelier) => sum + (Number(atelier.places) || 0),
    0
  );

  const stats = [
    {
      label: "Ateliers créés",
      value: total,
      detail: "Au total",
      symbol: "✳",
    },
    {
      label: "Ateliers publiés",
      value: published,
      detail: "Visibles sur le site",
      symbol: "↗",
    },
    {
      label: "Brouillons",
      value: drafts,
      detail: "En préparation",
      symbol: "◷",
    },
    {
      label: "Places configurées",
      value: totalPlaces,
      detail: "Capacité cumulée",
      symbol: "♧",
    },
  ];

  const recentAteliers = [...ateliers]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    )
    .slice(0, 5);

  return (
    <AdminShell onLogout={handleLogout}>
      <div className="space-y-9">
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a43c59]">
              Votre espace de gestion
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#32090c] sm:text-4xl">
              Vue d'ensemble<span className="text-[#a43c59]">.</span>
            </h1>
            <p className="mt-2 text-sm text-[#765b5e]">
              Retrouvez ici les informations essentielles de KAZART.
            </p>
          </div>

          <LinkButton href="/admin/ateliers">
            + Créer un atelier
          </LinkButton>
        </section>

        {loadError && (
          <div className="rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-800">
            {loadError}
            <button
              onClick={loadAteliers}
              className="ml-3 font-semibold underline"
            >
              Réessayer
            </button>
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#32090c]/10 bg-white/70 p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-[#765b5e]">
                  {stat.label}
                </p>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg ${
                    index === 1
                      ? "bg-[#ee9eb5]/25 text-[#a43c59]"
                      : "bg-[#32090c]/5 text-[#54151f]"
                  }`}
                >
                  {stat.symbol}
                </span>
              </div>

              <p className="mt-5 text-3xl font-semibold tracking-tight text-[#32090c]">
                {loading ? "…" : stat.value}
              </p>

              <p className="mt-1 text-[11px] text-[#947b7e]">
                {stat.detail}
              </p>
            </div>
          ))}
        </section>

        <section className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
          <div className="overflow-hidden rounded-2xl border border-[#32090c]/10 bg-white/70">
            <div className="flex items-center justify-between gap-3 border-b border-[#32090c]/10 px-5 py-5 sm:px-6">
              <div>
                <h2 className="font-semibold text-[#32090c]">
                  Vos derniers ateliers
                </h2>
                <p className="mt-1 text-xs text-[#947b7e]">
                  Les dernières activités ajoutées.
                </p>
              </div>

              <a
                href="/admin/ateliers"
                className="text-xs font-semibold text-[#a43c59] hover:underline"
              >
                Tout voir →
              </a>
            </div>

            <div className="divide-y divide-[#32090c]/[0.07]">
              {loading && ateliers.length === 0 ? (
                <p className="p-8 text-center text-sm text-[#947b7e]">
                  Chargement des ateliers...
                </p>
              ) : recentAteliers.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ee9eb5]/20 text-xl text-[#a43c59]">
                    ✳
                  </div>
                  <p className="mt-4 text-sm font-semibold text-[#32090c]">
                    Aucun atelier pour le moment
                  </p>
                  <p className="mt-1 text-xs text-[#947b7e]">
                    Votre premier atelier apparaîtra ici.
                  </p>
                  <a
                    href="/admin/ateliers"
                    className="mt-4 inline-flex text-xs font-semibold text-[#a43c59] hover:underline"
                  >
                    Créer votre premier atelier →
                  </a>
                </div>
              ) : (
                recentAteliers.map((atelier) => (
                  <div
                    key={atelier.id}
                    className="flex items-center gap-4 px-5 py-4 sm:px-6"
                  >
                    {atelier.image ? (
                      <img
                        src={atelier.image}
                        alt=""
                        className="h-12 w-12 shrink-0 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ee9eb5]/20 text-lg text-[#a43c59]">
                        ✳
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#32090c]">
                        {atelier.title}
                      </p>
                      <p className="mt-1 truncate text-xs text-[#947b7e]">
                        {atelier.date_label || "Date à définir"} ·{" "}
                        {atelier.location || "Lieu à définir"}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                        atelier.published
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-[#32090c]/[0.06] text-[#765b5e]"
                      }`}
                    >
                      {atelier.published ? "Publié" : "Brouillon"}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-[#32090c] p-6 text-white sm:p-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ee9eb5]">
              KAZART au quotidien
            </p>

            <h2 className="mt-4 text-2xl font-semibold leading-tight">
              Créez des moments qui rassemblent.
            </h2>

            <p className="mt-3 text-sm leading-6 text-white/55">
              Gérez vos ateliers et préparez vos prochaines expériences
              créatives depuis un seul espace.
            </p>

            <div className="my-7 h-px bg-white/15" />

            <div className="space-y-4">
              <QuickLink
                href="/admin/ateliers"
                title="Gérer les ateliers"
                description="Créer, modifier et publier."
              />
              <QuickLink
                href="/admin/planning"
                title="Consulter le planning"
                description="Organiser les prochaines dates."
              />
              <QuickLink
                href="/admin/reservations"
                title="Suivre les réservations"
                description="Retrouver les inscriptions."
              />
            </div>

            <p className="mt-8 text-[10px] tracking-[0.18em] text-[#ee9eb5]/60">
              CRÉE. RESPIRE. RECOMMENCE.
            </p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#32090c]/10 bg-white/60 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ee9eb5]/25 text-[#a43c59]">
                €
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#32090c]">
                  Suivi financier
                </h3>
                <p className="mt-1 text-xs text-[#947b7e]">
                  Revenus et paiements Stripe
                </p>
              </div>
            </div>
           <p className="mt-5 text-sm leading-6 text-[#765b5e]">
            Gardez un aperçu de votre activité et retrouvez les informations
            essentielles liées à vos ateliers.
          </p>
          </div>

          <div className="rounded-2xl border border-[#32090c]/10 bg-white/60 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ee9eb5]/25 text-[#a43c59]">
                ♧
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#32090c]">
                  Réservations et participantes
                </h3>
                <p className="mt-1 text-xs text-[#947b7e]">
                  Suivi des inscriptions
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-[#765b5e]">
            Retrouvez les inscriptions à vos ateliers et les informations
            essentielles concernant vos participantes.
          </p>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}

function LinkButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full bg-[#32090c] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#54151f]"
    >
      {children}
    </a>
  );
}

function QuickLink({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <a
      href={href}
      className="group flex items-center justify-between gap-3"
    >
      <div>
        <p className="text-sm font-medium text-white transition group-hover:text-[#ee9eb5]">
          {title}
        </p>
        <p className="mt-1 text-xs text-white/40">{description}</p>
      </div>
      <span className="text-lg text-[#ee9eb5] transition group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}
