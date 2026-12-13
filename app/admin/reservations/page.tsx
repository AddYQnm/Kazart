
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";

type Reservation = {
  id: string;
  atelier_id: string;
  name: string;
  email: string;
  phone: string | null;
  amount: number;
  deposit: number;
  status: "pending" | "paid" | "cancelled";
  created_at: string;
  stripe_session_id: string | null;
  ateliers: {
    title: string;
    slug: string;
    date_label: string | null;
    location: string | null;
  } | null;
};

const statusConfig = {
  paid: {
    label: "Payée",
    className: "bg-emerald-50 text-emerald-700",
  },
  pending: {
    label: "En attente",
    className: "bg-amber-50 text-amber-700",
  },
  cancelled: {
    label: "Annulée",
    className: "bg-red-50 text-red-700",
  },
};

const formatPrice = (value: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(Number(value) || 0);

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Reservation | null>(null);

  const loadReservations = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/reservations", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Impossible de charger les réservations.");
      }

      setReservations(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Une erreur est survenue."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReservations();
  }, [loadReservations]);

  const stats = useMemo(() => {
    const paid = reservations.filter((r) => r.status === "paid");
    const pending = reservations.filter((r) => r.status === "pending");
    const cancelled = reservations.filter((r) => r.status === "cancelled");

    return {
      total: reservations.length,
      paid: paid.length,
      pending: pending.length,
      cancelled: cancelled.length,
      revenue: paid.reduce((sum, r) => sum + Number(r.deposit || 0), 0),
    };
  }, [reservations]);

  const filteredReservations = useMemo(() => {
    const term = search.trim().toLowerCase();

    return reservations.filter((reservation) => {
      const matchesSearch =
        !term ||
        reservation.name?.toLowerCase().includes(term) ||
        reservation.email?.toLowerCase().includes(term) ||
        reservation.ateliers?.title?.toLowerCase().includes(term);

      const matchesFilter =
        filter === "all" || reservation.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [reservations, search, filter]);

  return (
    <AdminShell onLogout={async () => {
      await fetch("/api/admin/logout", { method: "POST" });
      window.location.href = "/admin";
    }}>
      <div className="space-y-8">
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a43c59]">
              Gestion des inscriptions
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#32090c] sm:text-4xl">
              Réservations<span className="text-[#a43c59]">.</span>
            </h1>
            <p className="mt-2 text-sm text-[#765b5e]">
              Retrouvez et suivez toutes les inscriptions aux ateliers KAZART.
            </p>
          </div>

          <button
            onClick={loadReservations}
            disabled={loading}
            className="rounded-full border border-[#32090c]/15 px-5 py-3 text-xs font-semibold text-[#32090c] transition hover:bg-[#32090c] hover:text-white disabled:opacity-50"
          >
            {loading ? "Actualisation..." : "↻ Actualiser"}
          </button>
        </section>

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {error}
            <button
              onClick={loadReservations}
              className="ml-3 font-semibold underline"
            >
              Réessayer
            </button>
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total réservations" value={stats.total} detail="Toutes les inscriptions" />
          <StatCard label="Paiements confirmés" value={stats.paid} detail="Confirmés par Stripe" />
          <StatCard label="En attente" value={stats.pending} detail="Paiement non confirmé" />
          <StatCard label="Acomptes encaissés" value={formatPrice(stats.revenue)} detail="Réservations payées" />
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#32090c]/10 bg-white/70">
          <div className="flex flex-col gap-4 border-b border-[#32090c]/10 p-5 sm:p-6">
            <div>
              <h2 className="font-semibold text-[#32090c]">
                Toutes les réservations
              </h2>
              <p className="mt-1 text-xs text-[#947b7e]">
                {filteredReservations.length} résultat(s)
              </p>
            </div>

            <div className="flex flex-col gap-3 md:flex-row">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher une participante ou un atelier..."
                className="min-w-0 flex-1 rounded-xl border border-[#32090c]/10 bg-white px-4 py-3 text-sm text-[#32090c] outline-none placeholder:text-[#947b7e] focus:border-[#a43c59]"
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-xl border border-[#32090c]/10 bg-white px-4 py-3 text-sm text-[#32090c] outline-none focus:border-[#a43c59]"
              >
                <option value="all">Tous les statuts</option>
                <option value="paid">Payées</option>
                <option value="pending">En attente</option>
                <option value="cancelled">Annulées</option>
              </select>
            </div>
          </div>

          {loading && reservations.length === 0 ? (
            <div className="p-12 text-center text-sm text-[#947b7e]">
              Chargement des réservations...
            </div>
          ) : filteredReservations.length === 0 ? (
            <div className="p-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ee9eb5]/20 text-xl text-[#a43c59]">
                ♧
              </div>
              <p className="mt-4 text-sm font-semibold text-[#32090c]">
                Aucune réservation trouvée
              </p>
              <p className="mt-1 text-xs text-[#947b7e]">
                Les inscriptions apparaîtront ici automatiquement.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left">
                <thead>
                  <tr className="border-b border-[#32090c]/10 bg-[#32090c]/[0.025]">
                    <Th>Participante</Th>
                    <Th>Atelier</Th>
                    <Th>Date</Th>
                    <Th>Acompte</Th>
                    <Th>Statut</Th>
                    <Th>Fiche</Th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#32090c]/[0.07]">
                  {filteredReservations.map((reservation) => {
                    const status =
                      statusConfig[reservation.status] ||
                      statusConfig.pending;

                    return (
                      <tr
                        key={reservation.id}
                        className="transition hover:bg-[#ee9eb5]/[0.07]"
                      >
                        <td className="px-5 py-4">
                          <p className="text-sm font-semibold text-[#32090c]">
                            {reservation.name}
                          </p>
                          <p className="mt-1 text-xs text-[#947b7e]">
                            {reservation.email}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <p className="text-sm font-medium text-[#32090c]">
                            {reservation.ateliers?.title || "Atelier indisponible"}
                          </p>
                          <p className="mt-1 text-xs text-[#947b7e]">
                            {reservation.ateliers?.location || "Lieu non renseigné"}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-xs text-[#765b5e]">
                          {formatDate(reservation.created_at)}
                        </td>

                        <td className="px-5 py-4">
                          <p className="text-sm font-semibold text-[#32090c]">
                            {formatPrice(reservation.deposit)}
                          </p>
                          <p className="mt-1 text-xs text-[#947b7e]">
                            Sur {formatPrice(reservation.amount)}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <span className={`rounded-full px-3 py-1.5 text-[10px] font-semibold ${status.className}`}>
                            {status.label}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <button
                            onClick={() => setSelected(reservation)}
                            className="rounded-lg border border-[#32090c]/10 px-3 py-2 text-xs font-semibold text-[#54151f] transition hover:bg-[#32090c] hover:text-white"
                          >
                            Détails
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <p className="text-xs text-[#947b7e]">
          Les paiements sont confirmés par le webhook Stripe. Les réservations
          annulées et en attente restent consultables.
        </p>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1b090c]/60 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reservation-title"
            className="w-full max-w-lg rounded-3xl bg-[#fffaf7] p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a43c59]">
                  Fiche participante
                </p>
                <h2 id="reservation-title" className="mt-2 text-2xl font-semibold text-[#32090c]">
                  {selected.name}
                </h2>
              </div>

              <button
                onClick={() => setSelected(null)}
                aria-label="Fermer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#32090c]/5 text-[#32090c]"
              >
                ×
              </button>
            </div>

            <div className="mt-7 space-y-4">
              <Detail label="Adresse e-mail" value={selected.email} />
              <Detail label="Téléphone" value={selected.phone || "Non renseigné"} />
              <Detail label="Atelier" value={selected.ateliers?.title || "Atelier indisponible"} />
              <Detail label="Date de l'atelier" value={selected.ateliers?.date_label || "À définir"} />
              <Detail label="Lieu" value={selected.ateliers?.location || "Non renseigné"} />
              <Detail label="Date de réservation" value={formatDate(selected.created_at)} />
              <Detail label="Prix total" value={formatPrice(selected.amount)} />
              <Detail label="Acompte" value={formatPrice(selected.deposit)} />
              <Detail
                label="Statut"
                value={statusConfig[selected.status]?.label || selected.status}
              />
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`mailto:${selected.email}`}
                className="flex-1 rounded-full bg-[#32090c] px-5 py-3 text-center text-xs font-semibold text-white transition hover:bg-[#54151f]"
              >
                Contacter par e-mail
              </a>
              <button
                onClick={() => setSelected(null)}
                className="rounded-full border border-[#32090c]/15 px-5 py-3 text-xs font-semibold text-[#32090c]"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}

function StatCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string | number;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-[#32090c]/10 bg-white/70 p-5 shadow-sm">
      <p className="text-xs font-medium text-[#765b5e]">{label}</p>
      <p className="mt-5 text-2xl font-semibold tracking-tight text-[#32090c]">
        {value}
      </p>
      <p className="mt-1 text-[11px] text-[#947b7e]">{detail}</p>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-5 py-4 text-[10px] font-semibold uppercase tracking-wider text-[#947b7e]">
      {children}
    </th>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-[#32090c]/[0.07] pb-3 sm:flex-row sm:justify-between sm:gap-4">
      <span className="text-xs text-[#947b7e]">{label}</span>
      <span className="break-all text-sm font-medium text-[#32090c] sm:text-right">
        {value}
      </span>
    </div>
  );
}
