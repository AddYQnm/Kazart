
import Link from "next/link";
import Image from "next/image";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase-admin";

type Props = {
  searchParams: Promise<{
    session_id?: string;
  }>;
};

export default async function ReservationSuccessPage({
  searchParams,
}: Props) {
  const { session_id } = await searchParams;

  let paymentConfirmed = false;
  let paymentError = false;

  if (session_id) {
    try {
      // Vérification directe auprès de Stripe
      const session = await stripe.checkout.sessions.retrieve(session_id);

      if (
        session.mode === "payment" &&
        session.status === "complete" &&
        session.payment_status === "paid"
      ) {
        const reservationId = session.metadata?.reservation_id;

        if (
          reservationId &&
          session.client_reference_id === reservationId
        ) {
          const { data: reservation, error } = await supabaseAdmin
            .from("reservations")
            .select(
              "id, deposit, status, stripe_session_id, atelier_id"
            )
            .eq("id", reservationId)
            .eq("stripe_session_id", session.id)
            .maybeSingle();

          if (error) {
            throw error;
          }

          if (reservation) {
            const expectedAmount = Math.round(
              Number(reservation.deposit) * 100
            );

            const validPayment =
              Number.isSafeInteger(expectedAmount) &&
              session.amount_total === expectedAmount &&
              session.currency === "eur" &&
              session.metadata?.atelier_id === reservation.atelier_id;

            if (validPayment) {
              // Le webhook peut déjà avoir effectué cette mise à jour.
              if (reservation.status !== "paid") {
                const paymentIntentId =
                  typeof session.payment_intent === "string"
                    ? session.payment_intent
                    : session.payment_intent?.id ?? null;

                const { data: updated, error: updateError } =
                  await supabaseAdmin
                    .from("reservations")
                    .update({
                      status: "paid",
                      stripe_payment_intent_id: paymentIntentId,
                    })
                    .eq("id", reservation.id)
                    .eq("stripe_session_id", session.id)
                    .in("status", ["pending", "cancelled"])
                    .select("id")
                    .maybeSingle();

                if (updateError) {
                  throw updateError;
                }

                // Vérifier qu'une notification concurrente n'a pas déjà traité
                // la réservation.
                if (!updated) {
                  const { data: current, error: currentError } =
                    await supabaseAdmin
                      .from("reservations")
                      .select("status")
                      .eq("id", reservation.id)
                      .maybeSingle();

                  if (currentError || current?.status !== "paid") {
                    throw new Error(
                      "La confirmation de la réservation est en attente."
                    );
                  }
                }
              }

              paymentConfirmed = true;
            }
          }
        }
      }
    } catch (error) {
      console.error("Erreur vérification paiement :", error);
      paymentError = true;
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#f7eee9] text-[#32090c]">
      <header className="border-b border-[#32090c]/10 px-6 md:px-12">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center">
          <Link href="/" aria-label="Accueil KAZART">
            <Image
              src="/kazart/logo.png"
              alt="KAZART"
              width={150}
              height={55}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>
        </div>
      </header>

      <section className="flex flex-1 items-center justify-center px-6 py-20">
        <div className="w-full max-w-xl text-center">
          {paymentConfirmed ? (
            <>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#a43c59]/30 text-3xl text-[#a43c59]">
                ✓
              </div>

              <h1 className="mt-8 text-3xl font-medium tracking-[-0.045em] md:text-4xl">
                Votre réservation est confirmée.
              </h1>

              <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#32090c]/65 md:text-base">
                Votre acompte a bien été reçu. Merci pour votre réservation
                et à très bientôt chez KAZART !
              </p>

              <Link
                href="/ateliers"
                className="mt-9 inline-flex items-center gap-5 bg-[#32090c] px-7 py-4 text-sm text-[#f7eee9] transition hover:bg-[#54151f]"
              >
                Découvrir les ateliers
                <span>→</span>
              </Link>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-medium tracking-[-0.045em] md:text-4xl">
                {paymentError
                  ? "Confirmation en attente."
                  : "Paiement non confirmé."}
              </h1>

              <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#32090c]/65">
                {paymentError
                  ? "Nous avons bien reçu votre retour de paiement, mais la vérification rencontre un problème. Vérifiez votre confirmation Stripe avant de réessayer."
                  : "Nous n'avons pas encore reçu la confirmation de votre paiement. Vérifiez votre espace de paiement avant de recommencer."}
              </p>

              <Link
                href="/ateliers"
                className="mt-9 inline-flex items-center gap-3 border-b border-[#a43c59] pb-2 text-sm text-[#a43c59]"
              >
                Retour aux ateliers
                <span>→</span>
              </Link>
            </>
          )}
        </div>
      </section>

      <footer className="border-t border-[#32090c]/10 px-6 py-6 text-center text-xs text-[#32090c]/40">
        © {new Date().getFullYear()} KAZART
      </footer>
    </main>
  );
}
