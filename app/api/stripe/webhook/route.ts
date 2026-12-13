
import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { sendReservationConfirmationEmail } from "@/lib/brevo";

export const runtime = "nodejs";

export async function POST(req: Request) {
  console.log("[WEBHOOK] Nouvelle requête reçue.");

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = req.headers.get("stripe-signature");

  if (!webhookSecret || !signature) {
    console.error("[WEBHOOK] Configuration ou signature manquante.");

    return NextResponse.json(
      { error: "Configuration webhook manquante." },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    const rawBody = await req.text();

    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      webhookSecret
    );

    console.log("[WEBHOOK] Événement reçu :", event.type);
  } catch (error) {
    console.error("[WEBHOOK] Signature Stripe invalide :", error);

    return NextResponse.json(
      { error: "Signature Stripe invalide." },
      { status: 400 }
    );
  }

  const supportedEvents = [
    "checkout.session.completed",
    "checkout.session.async_payment_succeeded",
    "checkout.session.async_payment_failed",
  ];

  if (!supportedEvents.includes(event.type)) {
    console.log("[WEBHOOK] Événement ignoré :", event.type);

    return NextResponse.json({ received: true });
  }

  try {
    const session = event.data.object as Stripe.Checkout.Session;

    console.log("[WEBHOOK] Session :", session.id);
    console.log("[WEBHOOK] Métadonnées :", session.metadata);
    console.log("[WEBHOOK] Statut paiement Stripe :", session.payment_status);

    if (session.mode !== "payment") {
      console.error("[WEBHOOK] Type de session invalide.");

      return NextResponse.json(
        { error: "Type de session Stripe invalide." },
        { status: 400 }
      );
    }

    const reservationId = session.metadata?.reservation_id;

    if (!reservationId) {
      console.error("[WEBHOOK] Référence de réservation manquante.");

      return NextResponse.json(
        { error: "Référence de réservation manquante." },
        { status: 400 }
      );
    }

    // Récupération de la réservation
    const { data: reservation, error: reservationError } =
      await supabaseAdmin
        .from("reservations")
        .select(
          "id, atelier_id, name, email, deposit, status, stripe_session_id, confirmation_email_status"
        )
        .eq("id", reservationId)
        .maybeSingle();

    if (reservationError) {
      console.error("[WEBHOOK] Erreur Supabase :", reservationError);

      return NextResponse.json(
        { error: "Erreur Supabase." },
        { status: 500 }
      );
    }

    console.log("[WEBHOOK] Réservation trouvée :", {
      found: Boolean(reservation),
      id: reservation?.id,
      status: reservation?.status,
      emailStatus: reservation?.confirmation_email_status,
    });

    if (!reservation) {
      return NextResponse.json(
        { error: "Réservation introuvable." },
        { status: 404 }
      );
    }

    // Vérification de correspondance Stripe
    if (
      reservation.stripe_session_id !== session.id ||
      session.client_reference_id !== reservation.id ||
      session.metadata?.atelier_id !== reservation.atelier_id
    ) {
      console.error("[WEBHOOK] Correspondance du paiement invalide.", {
        databaseSession: reservation.stripe_session_id,
        stripeSession: session.id,
        clientReference: session.client_reference_id,
        reservationId: reservation.id,
        metadataAtelier: session.metadata?.atelier_id,
        databaseAtelier: reservation.atelier_id,
      });

      return NextResponse.json(
        { error: "Correspondance du paiement invalide." },
        { status: 400 }
      );
    }

    // Vérification du montant et de la devise
    const expectedAmount = Math.round(
      Number(reservation.deposit) * 100
    );

    if (
      !Number.isSafeInteger(expectedAmount) ||
      session.amount_total !== expectedAmount ||
      session.currency !== "eur"
    ) {
      console.error("[WEBHOOK] Montant ou devise invalide :", {
        expectedAmount,
        receivedAmount: session.amount_total,
        currency: session.currency,
      });

      return NextResponse.json(
        { error: "Montant du paiement invalide." },
        { status: 400 }
      );
    }

    const paymentIntentId =
      typeof session.payment_intent === "string"
        ? session.payment_intent
        : session.payment_intent?.id ?? null;

    // Confirmation du paiement
    if (
      event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded"
    ) {
      if (session.payment_status !== "paid") {
        console.error("[WEBHOOK] Paiement non confirmé.");

        return NextResponse.json(
          { error: "Paiement non confirmé par Stripe." },
          { status: 500 }
        );
      }

      const { error: paymentUpdateError } = await supabaseAdmin
        .from("reservations")
        .update({
          status: "paid",
          stripe_payment_intent_id: paymentIntentId,
        })
        .eq("id", reservation.id)
        .eq("stripe_session_id", session.id)
        .in("status", ["pending", "cancelled"]);

      if (paymentUpdateError) {
        console.error(
          "[WEBHOOK] Erreur confirmation paiement :",
          paymentUpdateError
        );

        return NextResponse.json(
          { error: "Impossible de confirmer la réservation." },
          { status: 500 }
        );
      }

      console.log("[WEBHOOK] Paiement confirmé ou déjà payé.");
    }

    // Gestion des paiements échoués
    if (event.type === "checkout.session.async_payment_failed") {
      const { error: cancelError } = await supabaseAdmin
        .from("reservations")
        .update({ status: "cancelled" })
        .eq("id", reservation.id)
        .eq("stripe_session_id", session.id)
        .eq("status", "pending");

      if (cancelError) {
        console.error("[WEBHOOK] Erreur annulation :", cancelError);

        return NextResponse.json(
          { error: "Impossible de mettre à jour la réservation." },
          { status: 500 }
        );
      }

      console.log("[WEBHOOK] Paiement échoué : réservation annulée.");

      return NextResponse.json({ received: true });
    }

    // Vérification du statut actualisé
    const { data: confirmedReservation, error: confirmedError } =
      await supabaseAdmin
        .from("reservations")
        .select(
          "id, atelier_id, name, email, deposit, status, confirmation_email_status"
        )
        .eq("id", reservation.id)
        .maybeSingle();

    if (confirmedError || !confirmedReservation) {
      console.error("[WEBHOOK] Impossible de relire la réservation :", confirmedError);

      return NextResponse.json(
        { error: "Impossible de vérifier la réservation." },
        { status: 500 }
      );
    }

    console.log("[WEBHOOK] Statut final de la réservation :", {
      payment: confirmedReservation.status,
      email: confirmedReservation.confirmation_email_status,
    });

    if (confirmedReservation.status !== "paid") {
      console.log("[WEBHOOK] Réservation non payée : arrêt du traitement.");

      return NextResponse.json({ received: true });
    }

    // Récupération des informations de l'atelier
    const { data: atelier, error: atelierError } =
      await supabaseAdmin
        .from("ateliers")
        .select("title, date_label, location, price")
        .eq("id", confirmedReservation.atelier_id)
        .maybeSingle();

    if (atelierError || !atelier) {
      console.error("[WEBHOOK] Erreur récupération atelier :", atelierError);

      return NextResponse.json(
        { error: "Impossible de récupérer les informations de l'atelier." },
        { status: 500 }
      );
    }

    console.log("[WEBHOOK] Atelier récupéré :", atelier.title);

    // Réservation atomique de l'envoi de l'email
    const { data: emailClaim, error: claimError } =
      await supabaseAdmin
        .from("reservations")
        .update({ confirmation_email_status: "sending" })
        .eq("id", confirmedReservation.id)
        .eq("confirmation_email_status", "pending")
        .select("id")
        .maybeSingle();

    if (claimError) {
      console.error("[WEBHOOK] Erreur réservation envoi email :", claimError);

      return NextResponse.json(
        { error: "Impossible de préparer l'e-mail de confirmation." },
        { status: 500 }
      );
    }

    if (!emailClaim) {
      console.log(
        "[WEBHOOK] Aucun envoi effectué : email déjà réservé ou envoyé.",
        confirmedReservation.confirmation_email_status
      );

      return NextResponse.json({ received: true });
    }

    console.log("[WEBHOOK] Début de l'envoi Brevo.");

    try {
      const messageId = await sendReservationConfirmationEmail({
        email: confirmedReservation.email,
        name: confirmedReservation.name,
        atelierTitle: atelier.title,
        dateLabel: atelier.date_label,
        location: atelier.location,
        totalPrice: Number(atelier.price),
        depositPaid: Number(confirmedReservation.deposit),
      });

      console.log("[WEBHOOK] Brevo a accepté l'email :", messageId);

      const { error: sentError } = await supabaseAdmin
        .from("reservations")
        .update({
          confirmation_email_status: "sent",
          confirmation_email_sent_at: new Date().toISOString(),
          confirmation_email_message_id: messageId ?? null,
        })
        .eq("id", confirmedReservation.id)
        .eq("confirmation_email_status", "sending");

      if (sentError) {
        console.error(
          "[WEBHOOK] Email accepté, mais erreur Supabase :",
          sentError
        );

        return NextResponse.json(
          { error: "E-mail envoyé, mais suivi Supabase incomplet." },
          { status: 500 }
        );
      }
    } catch (emailError) {
      console.error("[WEBHOOK] Erreur envoi email Brevo :", emailError);

      const { error: resetError } = await supabaseAdmin
        .from("reservations")
        .update({ confirmation_email_status: "pending" })
        .eq("id", confirmedReservation.id)
        .eq("confirmation_email_status", "sending");

      if (resetError) {
        console.error("[WEBHOOK] Erreur réinitialisation email :", resetError);
      }

      return NextResponse.json(
        { error: "L'e-mail de confirmation n'a pas pu être envoyé." },
        { status: 500 }
      );
    }

    console.log(
      "[WEBHOOK] Réservation confirmée et email envoyé :",
      confirmedReservation.id
    );

    return NextResponse.json({
      received: true,
      payment: "paid",
      email: "sent",
    });
  } catch (error) {
    console.error("[WEBHOOK] Erreur générale :", error);

    return NextResponse.json(
      { error: "Erreur lors du traitement du paiement." },
      { status: 500 }
    );
  }
}
