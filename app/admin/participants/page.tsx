
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";


type AtelierInfo = {
  title?: string;
  slug?: string;
  date_label?: string;
  location?: string;
};

type Reservation = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  amount: number;
  deposit: number;
  status: "pending" | "paid" | "cancelled";
  created_at: string;
  ateliers?: AtelierInfo | AtelierInfo[] | null;
};

type Participant = {
  name: string;
  email: string;
  phone: string;
  reservations: Reservation[];
  totalPaid: number;
  lastActivity: string;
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

export default function ParticipantsPage() {
  const router = useRouter();

  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedParticipant, setSelectedParticipant] =
    useState<Participant | null>(null);

  const loadParticipants = useCallback(async () => {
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
          result.error || "Impossible de charger les participants."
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
    loadParticipants();
  }, [loadParticipants]);

  const participants = useMemo(() => {
    const grouped = new Map<string, Participant>();

    reservations.forEach((reservation) => {
      const email = reservation.email?.trim().toLowerCase();
      if (!email) return;

      const existing = grouped.get(email);

      if (existing) {
        existing.reservations.push(reservation);
        existing.totalPaid +=
          reservation.status === "paid"
            ? Number(reservation.deposit || 0)
            : 0;

        if (
          new Date(reservation.created_at) >
          new Date(existing.lastActivity)
        ) {
          existing.lastActivity = reservation.created_at;
          existing.name = reservation.name || existing.name;
          existing.phone = reservation.phone || existing.phone;
        }
      } else {
        grouped.set(email, {
          name: reservation.name || "Participant",
          email,
          phone: reservation.phone || "",
          reservations: [reservation],
          totalPaid:
            reservation.status === "paid"
              ? Number(reservation.deposit || 0)
              : 0,
          lastActivity: reservation.created_at,
        });
      }
    });

    return Array.from(grouped.values()).sort(
      (a, b) =>
        new Date(b.lastActivity).getTime() -
        new Date(a.lastActivity).getTime()
    );
  }, [reservations]);

  const filteredParticipants = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return participants;

    return participants.filter((participant) =>
      [
        participant.name,
        participant.email,
        participant.phone,
        ...participant.reservations.map(
          (reservation) => getAtelier(reservation)?.title || ""
        ),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [participants, search]);

  const totalPaid = participants.reduce(
    (sum, participant) => sum + participant.totalPaid,
    0
  );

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
              Communauté KAZART
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-[#32090c]">
              Participants
            </h1>
            <p className="mt-2 text-sm text-[#806b6b]">
              Retrouvez les personnes qui participent aux ateliers KAZART.
            </p>
          </div>

          <button
            onClick={loadParticipants}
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

        <section className="grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Participants"
            value={participants.length.toString()}
            detail="Personnes distinctes"
          />
          <StatCard
            label="Réservations"
            value={reservations.length.toString()}
            detail="Toutes les inscriptions"
          />
          <StatCard
            label="Acomptes encaissés"
            value={euro(totalPaid)}
            detail="Réservations confirmées"
          />
        </section>

        <section className="overflow-hidden rounded-3xl border border-[#eee2df] bg-white">
          <div className="flex flex-col gap-4 border-b border-[#f0e7e4] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-[#32090c]">
                Liste des participants
              </h2>
              <p className="mt-1 text-xs text-[#927d7b]">
                {filteredParticipants.length} résultat(s)
              </p>
            </div>

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Nom, e-mail, téléphone, atelier..."
              className="w-full rounded-full border border-[#eadbd8] bg-[#fffdfc] px-5 py-3 text-sm text-[#32090c] outline-none transition placeholder:text-[#b5a3a0] focus:border-[#a43c59] sm:max-w-sm"
            />
          </div>

          {loading ? (
            <div className="p-12 text-center text-sm text-[#927d7b]">
              Chargement des participants...
            </div>
          ) : filteredParticipants.length === 0 ? (
            <div className="p-12 text-center">
              <p className="font-medium text-[#54151f]">
                Aucun participant trouvé
              </p>
              <p className="mt-2 text-sm text-[#927d7b]">
                {search
                  ? "Essaie avec un autre terme de recherche."
                  : "Les participants apparaîtront ici après leurs premières réservations."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left">
                <thead className="bg-[#fbf7f5] text-[11px] uppercase tracking-wider text-[#927d7b]">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Participant</th>
                    <th className="px-6 py-4 font-semibold">Réservations</th>
                    <th className="px-6 py-4 font-semibold">Acomptes payés</th>
                    <th className="px-6 py-4 font-semibold">Dernière activité</th>
                    <th className="px-6 py-4 text-right font-semibold">
                      Détails
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#f2e9e6]">
                  {filteredParticipants.map((participant) => (
                    <tr
                      key={participant.email}
                      className="transition hover:bg-[#fdfaf9]"
                    >
                      <td className="px-6 py-5">
                        <p className="font-semibold text-[#32090c]">
                          {participant.name}
                        </p>
                        <p className="mt-1 text-xs text-[#927d7b]">
                          {participant.email}
                        </p>
                        {participant.phone && (
                          <p className="mt-1 text-xs text-[#927d7b]">
                            {participant.phone}
                          </p>
                        )}
                      </td>

                      <td className="px-6 py-5 text-sm text-[#54151f]">
                        {participant.reservations.length}
                      </td>

                      <td className="px-6 py-5 text-sm font-semibold text-[#54151f]">
                        {euro(participant.totalPaid)}
                      </td>

                      <td className="px-6 py-5 text-sm text-[#806b6b]">
                        {new Date(
                          participant.lastActivity
                        ).toLocaleDateString("fr-FR")}
                      </td>

                      <td className="px-6 py-5 text-right">
                        <button
                          onClick={() =>
                            setSelectedParticipant(participant)
                          }
                          className="rounded-full bg-[#f7eee9] px-4 py-2 text-xs font-semibold text-[#54151f] transition hover:bg-[#ee9eb5] hover:text-[#32090c]"
                        >
                          Voir le profil
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {selectedParticipant && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#210609]/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedParticipant(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#fffdfc] p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a43c59]">
                  Profil participant
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-[#32090c]">
                  {selectedParticipant.name}
                </h2>
                <p className="mt-2 text-sm text-[#806b6b]">
                  {selectedParticipant.email}
                </p>
                {selectedParticipant.phone && (
                  <p className="mt-1 text-sm text-[#806b6b]">
                    {selectedParticipant.phone}
                  </p>
                )}
              </div>

              <button
                onClick={() => setSelectedParticipant(null)}
                aria-label="Fermer"
                className="rounded-full bg-[#f7eee9] px-4 py-2 text-sm text-[#54151f] hover:bg-[#ee9eb5]"
              >
                Fermer
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#f7eee9] p-4">
                <p className="text-xs text-[#927d7b]">Réservations</p>
                <p className="mt-1 text-xl font-semibold text-[#32090c]">
                  {selectedParticipant.reservations.length}
                </p>
              </div>
              <div className="rounded-2xl bg-[#f7eee9] p-4">
                <p className="text-xs text-[#927d7b]">Acomptes payés</p>
                <p className="mt-1 text-xl font-semibold text-[#32090c]">
                  {euro(selectedParticipant.totalPaid)}
                </p>
              </div>
            </div>

            <h3 className="mb-3 mt-8 font-semibold text-[#32090c]">
              Historique des ateliers
            </h3>

            <div className="space-y-3">
              {selectedParticipant.reservations
                .slice()
                .sort(
                  (a, b) =>
                    new Date(b.created_at).getTime() -
                    new Date(a.created_at).getTime()
                )
                .map((reservation) => {
                  const atelier = getAtelier(reservation);

                  return (
                    <div
                      key={reservation.id}
                      className="rounded-2xl border border-[#eee2df] p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-[#54151f]">
                            {atelier?.title || "Atelier"}
                          </p>
                          <p className="mt-1 text-xs text-[#927d7b]">
                            {atelier?.date_label || "Date non renseignée"}
                            {atelier?.location
                              ? ` · ${atelier.location}`
                              : ""}
                          </p>
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            reservation.status === "paid"
                              ? "bg-green-50 text-green-700"
                              : reservation.status === "pending"
                              ? "bg-amber-50 text-amber-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {reservation.status === "paid"
                            ? "Payée"
                            : reservation.status === "pending"
                            ? "En attente"
                            : "Annulée"}
                        </span>
                      </div>

                      <div className="mt-4 flex justify-between text-xs text-[#806b6b]">
                        <span>
                          Inscription le{" "}
                          {new Date(
                            reservation.created_at
                          ).toLocaleDateString("fr-FR")}
                        </span>
                        <span>
                          Acompte : {euro(Number(reservation.deposit || 0))}
                        </span>
                      </div>
                    </div>
                  );
                })}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${selectedParticipant.email}`}
                className="rounded-full bg-[#54151f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#32090c]"
              >
                Contacter par e-mail
              </a>

              {selectedParticipant.phone && (
                <a
                  href={`tel:${selectedParticipant.phone}`}
                  className="rounded-full border border-[#eadbd8] px-5 py-3 text-sm font-semibold text-[#54151f] transition hover:bg-[#f7eee9]"
                >
                  Appeler
                </a>
              )}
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
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-3xl border border-[#eee2df] bg-white p-6">
      <p className="text-sm text-[#927d7b]">{label}</p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-[#32090c]">
        {value}
      </p>
      <p className="mt-2 text-xs text-[#a99794]">{detail}</p>
    </div>
  );
}
