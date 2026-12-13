
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";


type Reservation = {
  id: string;
  name: string;
  email: string;
  amount: number;
  deposit: number;
  status: "pending" | "paid" | "cancelled";
  created_at: string;
  ateliers?: {
    title?: string;
    date_label?: string;
  } | Array<{
    title?: string;
    date_label?: string;
  }> | null;
};

const euro = (value: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(value);

const getAtelier = (reservation: Reservation) => {
  const atelier = reservation.ateliers;
  return Array.isArray(atelier) ? atelier[0] : atelier;
};

const getMonthLabel = (date: Date) =>
  new Intl.DateTimeFormat("fr-FR", {
    month: "short",
    year: "2-digit",
  }).format(date);

export default function FinancesPage() {
  const router = useRouter();

  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [period, setPeriod] = useState<"all" | "6" | "12">("6");

  const loadFinances = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/reservations", {
        cache: "no-store",
      });

      if (response.status === 401) {
        router.push("/admin");
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Impossible de charger les données financières."
        );
      }

      setReservations(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue."
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadFinances();
  }, [loadFinances]);

  const paidReservations = reservations.filter(
    (reservation) => reservation.status === "paid"
  );

  const pendingReservations = reservations.filter(
    (reservation) => reservation.status === "pending"
  );

  const cancelledReservations = reservations.filter(
    (reservation) => reservation.status === "cancelled"
  );

  const totalCollected = paidReservations.reduce(
    (sum, reservation) => sum + Number(reservation.deposit || 0),
    0
  );

  const pendingDeposits = pendingReservations.reduce(
    (sum, reservation) => sum + Number(reservation.deposit || 0),
    0
  );

  const remainingBalance = paidReservations.reduce(
    (sum, reservation) =>
      sum +
      Math.max(
        0,
        Number(reservation.amount || 0) -
          Number(reservation.deposit || 0)
      ),
    0
  );

  const monthlyData = useMemo(() => {
    const now = new Date();
    const monthCount = period === "all" ? 12 : Number(period);

    const months = Array.from({ length: monthCount }, (_, index) => {
      const date = new Date(
        now.getFullYear(),
        now.getMonth() - (monthCount - 1 - index),
        1
      );

      return {
        key: `${date.getFullYear()}-${date.getMonth()}`,
        label: getMonthLabel(date),
        value: 0,
      };
    });

    const monthMap = new Map(
      months.map((month) => [month.key, month])
    );

    paidReservations.forEach((reservation) => {
      const date = new Date(reservation.created_at);
      if (Number.isNaN(date.getTime())) return;

      const key = `${date.getFullYear()}-${date.getMonth()}`;
      const month = monthMap.get(key);

      if (month) {
        month.value += Number(reservation.deposit || 0);
      }
    });

    return months;
  }, [paidReservations, period]);

  const maxMonthlyValue = Math.max(
    ...monthlyData.map((month) => month.value),
    1
  );

  const recentTransactions = [...reservations]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    )
    .slice(0, 8);

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  };

  return (
    <AdminShell onLogout={logout}>
      <div className="space-y-8">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a43c59]">
              Gestion financière
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-[#32090c]">
              Finances
            </h1>
            <p className="mt-2 text-sm text-[#806b6b]">
              Suivez les encaissements et les réservations KAZART.
            </p>
          </div>

          <button
            onClick={loadFinances}
            disabled={loading}
            className="rounded-full border border-[#eadbd8] px-5 py-3 text-sm font-medium text-[#54151f] transition hover:bg-[#f7eee9] disabled:opacity-50"
          >
            {loading ? "Actualisation..." : "Actualiser"}
          </button>
        </header>

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-3xl border border-[#eee2df] bg-white p-12 text-center text-sm text-[#927d7b]">
            Chargement des données financières...
          </div>
        ) : (
          <>
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <FinanceCard
                label="Acomptes encaissés"
                value={euro(totalCollected)}
                detail={`${paidReservations.length} réservation(s) payée(s)`}
                accent
              />

              <FinanceCard
                label="En attente"
                value={euro(pendingDeposits)}
                detail={`${pendingReservations.length} réservation(s) en attente`}
              />

              <FinanceCard
                label="Solde restant estimé"
                value={euro(remainingBalance)}
                detail="Sur les réservations payées"
              />

              <FinanceCard
                label="Annulations"
                value={cancelledReservations.length.toString()}
                detail="Réservations annulées"
              />
            </section>

            <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
              <div className="rounded-3xl border border-[#eee2df] bg-white p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="font-semibold text-[#32090c]">
                      Évolution des encaissements
                    </h2>
                    <p className="mt-1 text-xs text-[#927d7b]">
                      Acomptes payés par mois, selon la date de réservation
                    </p>
                  </div>

                  <select
                    value={period}
                    onChange={(event) =>
                      setPeriod(event.target.value as "all" | "6" | "12")
                    }
                    className="rounded-full border border-[#eadbd8] bg-white px-4 py-2 text-sm text-[#54151f] outline-none"
                  >
                    <option value="6">6 derniers mois</option>
                    <option value="12">12 derniers mois</option>
                    <option value="all">12 derniers mois</option>
                  </select>
                </div>

                <div className="mt-8 flex h-56 items-end gap-3 sm:gap-5">
                  {monthlyData.map((month) => (
                    <div
                      key={month.key}
                      className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-3"
                    >
                      <span className="whitespace-nowrap text-[10px] text-[#927d7b]">
                        {month.value > 0 ? euro(month.value) : "—"}
                      </span>

                      <div className="flex h-full w-full items-end justify-center">
                        <div
                          className="w-full max-w-12 rounded-t-xl bg-[#a43c59] transition-all"
                          style={{
                            height: `${
                              month.value > 0
                                ? Math.max(
                                    5,
                                    (month.value / maxMonthlyValue) * 100
                                  )
                                : 2
                            }%`,
                          }}
                          title={`${month.label} : ${euro(month.value)}`}
                        />
                      </div>

                      <span className="text-[10px] capitalize text-[#927d7b]">
                        {month.label}
                      </span>
                    </div>
                  ))}
                </div>

                {totalCollected === 0 && (
                  <p className="mt-4 text-center text-xs text-[#927d7b]">
                    Aucun acompte encaissé sur la période affichée.
                  </p>
                )}
              </div>

              <div className="rounded-3xl bg-[#32090c] p-6 text-[#f7eee9] sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ee9eb5]">
                  Situation actuelle
                </p>

                <h2 className="mt-3 text-2xl font-semibold">
                  Vue financière
                </h2>

                <div className="mt-8 space-y-6">
                  <FinancialLine
                    label="Réservations payées"
                    value={paidReservations.length}
                  />
                  <FinancialLine
                    label="Réservations en attente"
                    value={pendingReservations.length}
                  />
                  <FinancialLine
                    label="Réservations annulées"
                    value={cancelledReservations.length}
                  />
                  <div className="border-t border-white/15 pt-5">
                    <p className="text-xs text-[#d6bfc0]">
                      Total des réservations
                    </p>
                    <p className="mt-2 text-3xl font-semibold">
                      {reservations.length}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="overflow-hidden rounded-3xl border border-[#eee2df] bg-white">
              <div className="border-b border-[#f0e7e4] p-6">
                <h2 className="font-semibold text-[#32090c]">
                  Dernières transactions
                </h2>
                <p className="mt-1 text-xs text-[#927d7b]">
                  Les dernières réservations enregistrées
                </p>
              </div>

              {recentTransactions.length === 0 ? (
                <div className="p-12 text-center text-sm text-[#927d7b]">
                  Aucune transaction pour le moment.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] text-left">
                    <thead className="bg-[#fbf7f5] text-[11px] uppercase tracking-wider text-[#927d7b]">
                      <tr>
                        <th className="px-6 py-4 font-semibold">Participant</th>
                        <th className="px-6 py-4 font-semibold">Atelier</th>
                        <th className="px-6 py-4 font-semibold">Montant</th>
                        <th className="px-6 py-4 font-semibold">Acompte</th>
                        <th className="px-6 py-4 font-semibold">Statut</th>
                        <th className="px-6 py-4 font-semibold">Date</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-[#f2e9e6]">
                      {recentTransactions.map((reservation) => {
                        const atelier = getAtelier(reservation);

                        return (
                          <tr key={reservation.id}>
                            <td className="px-6 py-5">
                              <p className="text-sm font-semibold text-[#32090c]">
                                {reservation.name}
                              </p>
                              <p className="mt-1 text-xs text-[#927d7b]">
                                {reservation.email}
                              </p>
                            </td>

                            <td className="px-6 py-5 text-sm text-[#54151f]">
                              {atelier?.title || "Atelier"}
                            </td>

                            <td className="px-6 py-5 text-sm text-[#806b6b]">
                              {euro(Number(reservation.amount || 0))}
                            </td>

                            <td className="px-6 py-5 text-sm font-semibold text-[#54151f]">
                              {euro(Number(reservation.deposit || 0))}
                            </td>

                            <td className="px-6 py-5">
                              <StatusBadge status={reservation.status} />
                            </td>

                            <td className="px-6 py-5 text-sm text-[#806b6b]">
                              {new Date(
                                reservation.created_at
                              ).toLocaleDateString("fr-FR")}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <p className="text-xs leading-relaxed text-[#927d7b]">
              Les montants affichés proviennent des données de réservation.
              Les acomptes encaissés correspondent aux réservations marquées
              « payées ». Le solde restant est une estimation calculée à partir
              du prix de l’atelier moins l’acompte. Cette page ne tient pas
              encore compte des remboursements, frais Stripe, dépenses ou
              paiements du solde effectués en dehors du site.
            </p>
          </>
        )}
      </div>
    </AdminShell>
  );
}

function FinanceCard({
  label,
  value,
  detail,
  accent = false,
}: {
  label: string;
  value: string;
  detail: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-3xl border p-6 ${
        accent
          ? "border-[#54151f] bg-[#54151f] text-white"
          : "border-[#eee2df] bg-white text-[#32090c]"
      }`}
    >
      <p
        className={`text-sm ${
          accent ? "text-[#f0cbd5]" : "text-[#927d7b]"
        }`}
      >
        {label}
      </p>
      <p className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
        {value}
      </p>
      <p
        className={`mt-2 text-xs ${
          accent ? "text-[#e7b5c3]" : "text-[#a99794]"
        }`}
      >
        {detail}
      </p>
    </div>
  );
}

function FinancialLine({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-[#e2cfd0]">{label}</span>
      <span className="text-lg font-semibold">{value}</span>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: Reservation["status"];
}) {
  const config = {
    paid: {
      label: "Payée",
      className: "bg-green-50 text-green-700",
    },
    pending: {
      label: "En attente",
      className: "bg-amber-50 text-amber-700",
    },
    cancelled: {
      label: "Annulée",
      className: "bg-red-50 text-red-700",
    },
  }[status];

  return (
    <span
      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${config.className}`}
    >
      {config.label}
    </span>
  );
}
