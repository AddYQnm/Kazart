/* eslint-disable @next/next/no-html-link-for-pages */

"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

type PaymentStatus = "loading" | "paid" | "pending" | "error";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [status, setStatus] = useState<PaymentStatus>("loading");

  useEffect(() => {
    if (!sessionId) {
      setStatus("error");
      return;
    }

    let cancelled = false;
    let attempts = 0;
    let timeout: ReturnType<typeof setTimeout> | undefined;

    async function checkPayment() {
  if (!sessionId) return;

  try {
    const response = await fetch(
      `/api/reservation/status?session_id=${encodeURIComponent(sessionId)}`,
      { cache: "no-store" }
    );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Vérification impossible.");
        }

        if (cancelled) return;

        if (result.status === "paid") {
          setStatus("paid");
          return;
        }

        attempts += 1;

        if (attempts >= 10) {
          setStatus("pending");
          return;
        }

        timeout = setTimeout(checkPayment, 2000);
      } catch {
        if (!cancelled) {
          setStatus("error");
        }
      }
    }

    checkPayment();

    return () => {
      cancelled = true;
      if (timeout) clearTimeout(timeout);
    };
  }, [sessionId]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#100d0e] px-5 text-white">
      <section className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#191416] p-8 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[#c49a9c]">
          KAZART
        </p>

        {status === "loading" && (
          <>
            <h1 className="mt-8 text-2xl font-semibold">
              Vérification du paiement
            </h1>
            <p className="mt-3 text-sm text-white/50">
              Nous vérifions la confirmation de votre paiement.
            </p>
          </>
        )}

        {status === "paid" && (
          <>
            <div className="mx-auto mt-8 flex h-14 w-14 items-center justify-center rounded-full bg-green-400/10 text-2xl text-green-300">
              ✓
            </div>
            <h1 className="mt-6 text-2xl font-semibold">
              Réservation confirmée !
            </h1>
            <p className="mt-3 text-sm leading-6 text-white/55">
              Votre acompte a bien été reçu. Votre réservation est confirmée.
            </p>
          </>
        )}

        {status === "pending" && (
          <>
            <h1 className="mt-8 text-2xl font-semibold">
              Paiement en cours de vérification
            </h1>
            <p className="mt-3 text-sm leading-6 text-white/55">
              Votre paiement n&apos;est pas encore confirmé. Nous vous invitons à patienter quelques instants avant de vérifier à nouveau.
            </p>
          </>
        )}

        {status === "error" && (
          <>
            <h1 className="mt-8 text-2xl font-semibold">
              Vérification impossible
            </h1>
            <p className="mt-3 text-sm text-white/55">
              Nous n&apos;avons pas pu vérifier votre réservation. Contactez l&apos;organisatrice si votre compte a été débité.
            </p>
          </>
        )}

        <a
          href="/"
          className="mt-8 inline-flex rounded-lg bg-[#783f49] px-6 py-3 text-sm font-medium transition hover:bg-[#92535e]"
        >
          Retour au site
        </a>
      </section>
    </main>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#100d0e] text-white">
          <p className="text-sm text-white/50">
            Chargement de la confirmation...
          </p>
        </main>
      }
    >
      <ConfirmationContent />
    </Suspense>
  );
}
