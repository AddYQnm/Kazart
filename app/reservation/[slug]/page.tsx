
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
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
  published: boolean;
};

function formatPrice(value: number) {
  return (
    Number(value).toLocaleString("fr-FR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " €"
  );
}

export default function ReservationPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [atelier, setAtelier] = useState<Atelier | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }

    async function fetchAtelier() {
      setLoading(true);

      try {
        const { data, error } = await supabase
          .from("ateliers")
          .select("*")
          .eq("slug", slug)
          .eq("published", true)
          .maybeSingle();

        if (error) {
          console.error("Erreur récupération atelier :", error);
        }

        setAtelier(data as Atelier | null);
      } catch (err) {
        console.error("Erreur chargement atelier :", err);
      } finally {
        setLoading(false);
      }
    }

    fetchAtelier();
  }, [slug]);

  async function handlePayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (paying) return;

    setError("");

    if (!atelier) {
      setError("Cet atelier n'est plus disponible.");
      return;
    }

    if (atelier.places <= 0) {
      setError("Il n'y a malheureusement plus de places disponibles.");
      return;
    }

    setPaying(true);

    try {
      const response = await fetch("/api/reservation/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slug,
          name: form.name,
          email: form.email,
          phone: form.phone,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Impossible de préparer votre réservation."
        );
      }

      if (!data.url) {
        throw new Error("L'adresse de paiement Stripe est introuvable.");
      }

      window.location.assign(data.url);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue. Veuillez réessayer."
      );

      setPaying(false);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7eee9]">
        <p className="text-sm text-[#32090c]/50">
          Chargement de votre atelier...
        </p>
      </main>
    );
  }

  if (!atelier) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#f7eee9] px-6 text-center text-[#32090c]">
        <h1 className="text-2xl font-medium">
          Cet atelier n'est plus disponible.
        </h1>

        <Link
          href="/ateliers"
          className="mt-6 border-b border-[#a43c59] pb-1 text-sm text-[#a43c59]"
        >
          Retour aux ateliers
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7eee9] text-[#32090c]">
      {/* HEADER */}
      <header className="border-b border-[#32090c]/10">
        <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-6 md:px-10">
   <Link href="/" className="inline-flex items-center">
  <img
    src="/kazart/logo.png"
    alt="KAZART"
    className="h-10 w-auto object-contain"
  />
</Link>

          <Link
            href="/ateliers"
            className="text-sm text-[#32090c]/60 transition hover:text-[#a43c59]"
          >
            ← Retour aux ateliers
          </Link>
        </div>
      </header>

      {/* PAGE */}
      <div className="mx-auto max-w-[1320px] px-6 py-12 md:px-10 md:py-16">

        {/* TITRE */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">
              {atelier.title}
            </h1>

            <p className="mt-3 text-sm text-[#32090c]/55">
              Réservez votre place et préparez-vous à vivre cette expérience.
            </p>
          </div>

          <span className="text-sm text-[#a43c59]">
            {atelier.places > 0
              ? `${atelier.places} ${atelier.places > 1 ? "places disponibles" : "place disponible"}`
              : "Complet"}
          </span>
        </div>

        {/* CONTENU PRINCIPAL */}
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          {/* PRÉSENTATION DE L'ATELIER */}
          <section>
            <div className="group relative aspect-[5/4] overflow-hidden bg-[#e8dcd5]">
              {atelier.image ? (
                <img
                  src={atelier.image}
                  alt={atelier.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif text-3xl italic text-[#a43c59]/50">
                    KAZART
                  </span>
                </div>
              )}
            </div>

            {/* DESCRIPTION */}
            {atelier.description && (
              <div className="mt-8 max-w-2xl">
                <h2 className="text-xl font-medium tracking-[-0.025em]">
                  À propos de cet atelier
                </h2>

                <p className="mt-4 whitespace-pre-line text-sm leading-8 text-[#32090c]/65 md:text-base">
                  {atelier.description}
                </p>
              </div>
            )}

            {/* INFORMATIONS */}
            <div className="mt-10 border-y border-[#32090c]/15">
              {atelier.date_label && (
                <div className="flex items-center justify-between gap-5 border-b border-[#32090c]/10 py-5">
                  <span className="text-sm text-[#32090c]/50">Date</span>
                  <span className="text-right text-sm font-medium">
                    {atelier.date_label}
                  </span>
                </div>
              )}

              {atelier.location && (
                <div className="flex items-center justify-between gap-5 py-5">
                  <span className="text-sm text-[#32090c]/50">Lieu</span>
                  <span className="text-right text-sm font-medium">
                    {atelier.location}
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* RÉSERVATION */}
          <section className="border border-[#32090c]/10 bg-[#fffaf7] p-6 sm:p-8 md:p-9 lg:sticky lg:top-8">

            <div className="border-b border-[#32090c]/10 pb-6">
              <h2 className="text-2xl font-medium tracking-[-0.04em]">
                Votre réservation
              </h2>

              <p className="mt-2 text-sm text-[#32090c]/50">
                Quelques informations pour réserver votre place.
              </p>
            </div>

            {/* PRIX */}
            <div className="py-7">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-[#32090c]/55">
                  Prix de l'atelier
                </span>

                <span className="text-lg font-medium">
                  {formatPrice(atelier.price)}
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <span className="text-sm font-medium">
                  Acompte à régler maintenant
                </span>

                <span className="text-2xl font-medium text-[#a43c59]">
                  {formatPrice(atelier.deposit_eur)}
                </span>
              </div>

              <p className="mt-3 text-xs leading-5 text-[#32090c]/45">
                Le montant indiqué correspond à l'acompte demandé pour
                confirmer votre réservation.
              </p>
            </div>

            {/* FORMULAIRE */}
            <form
              onSubmit={handlePayment}
              className="space-y-5 border-t border-[#32090c]/10 pt-7"
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium"
                >
                  Nom et prénom
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Votre nom complet"
                  required
                  minLength={2}
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="h-13 w-full rounded-[3px] border border-[#32090c]/15 bg-transparent px-4 text-sm outline-none transition placeholder:text-[#32090c]/35 focus:border-[#a43c59]"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Adresse e-mail
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="exemple@email.com"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="h-13 w-full rounded-[3px] border border-[#32090c]/15 bg-transparent px-4 text-sm outline-none transition placeholder:text-[#32090c]/35 focus:border-[#a43c59]"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium"
                >
                  Téléphone
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="06 00 00 00 00"
                  required
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  className="h-13 w-full rounded-[3px] border border-[#32090c]/15 bg-transparent px-4 text-sm outline-none transition placeholder:text-[#32090c]/35 focus:border-[#a43c59]"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="border border-red-800/15 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={paying || atelier.places <= 0}
                className="group flex h-14 w-full items-center justify-between bg-[#32090c] px-5 text-sm text-[#f7eee9] transition hover:bg-[#54151f] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>
                  {paying
                    ? "Préparation du paiement..."
                    : atelier.places <= 0
                      ? "Atelier complet"
                      : "Confirmer ma réservation"}
                </span>

                <span className="text-lg transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
            </form>

            <p className="mt-5 text-center text-xs leading-6 text-[#32090c]/45">
              Paiement sécurisé via Stripe.
            </p>
          </section>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="mt-12 border-t border-[#32090c]/10 px-6 py-7 md:px-10">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-4 sm:flex-row sm:items-center">
        

          <Link
            href="/ateliers"
            className="text-sm text-[#32090c]/50 transition hover:text-[#a43c59]"
          >
            Découvrir les autres ateliers
          </Link>

          <span className="text-xs text-[#32090c]/40">
            © 2026 KAZART
          </span>
        </div>
      </footer>
    </main>
  );
}
