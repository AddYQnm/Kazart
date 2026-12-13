
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let reservationId: string | null = null;

  try {
    const body = await req.json();
    const { slug, name, email, phone } = body;

    // Validation des informations reçues
    if (
      typeof slug !== "string" ||
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      !slug.trim() ||
      name.trim().length < 2 ||
      !email.includes("@") ||
      !phone.trim()
    ) {
      return NextResponse.json(
        { error: "Veuillez renseigner correctement vos informations." },
        { status: 400 }
      );
    }

    // 1. Récupérer l'atelier directement depuis Supabase
    const { data: atelier, error: atelierError } = await supabaseAdmin
      .from("ateliers")
      .select(
        "id, slug, title, description, price, deposit_eur, places, published"
      )
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();

    if (atelierError) {
      console.error("Erreur récupération atelier :", atelierError);

      return NextResponse.json(
        { error: "Impossible de récupérer cet atelier." },
        { status: 500 }
      );
    }

    if (!atelier) {
      return NextResponse.json(
        { error: "Cet atelier n'est plus disponible." },
        { status: 404 }
      );
    }

    if (atelier.places <= 0) {
      return NextResponse.json(
        { error: "Cet atelier est complet." },
        { status: 409 }
      );
    }

    // 2. Vérifier le montant de l'acompte
    const deposit = Number(atelier.deposit_eur);
    const amountInCents = Math.round(deposit * 100);

    if (
      !Number.isFinite(deposit) ||
      deposit <= 0 ||
      !Number.isSafeInteger(amountInCents) ||
      amountInCents <= 0
    ) {
      return NextResponse.json(
        { error: "Le montant de l'acompte est invalide." },
        { status: 400 }
      );
    }

    // 3. Créer la réservation en attente
    const { data: reservation, error: reservationError } =
      await supabaseAdmin
        .from("reservations")
        .insert({
          atelier_id: atelier.id,
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          amount: Number(atelier.price),
          deposit,
          status: "pending",
        })
        .select("id")
        .single();

    if (reservationError || !reservation) {
      console.error("Erreur création réservation :", reservationError);

      return NextResponse.json(
        { error: "Impossible de créer votre réservation." },
        { status: 500 }
      );
    }

    reservationId = reservation.id;

    // 4. Construire l'URL de retour
    const siteUrl = (
      process.env.SITE_URL || new URL(req.url).origin
    ).replace(/\/+$/, "");

    // 5. Créer la session Stripe Checkout
    const session = await stripe.checkout.sessions.create({
      mode: "payment",

      customer_email: email.trim().toLowerCase(),

      client_reference_id: reservation.id,

      metadata: {
        reservation_id: reservation.id,
        atelier_id: atelier.id,
        atelier_slug: atelier.slug,
      },

      line_items: [
        {
          price_data: {
            currency: "eur",
            unit_amount: amountInCents,
            product_data: {
              name: `Acompte – ${atelier.title}`,
              description: atelier.description
                ? atelier.description.slice(0, 500)
                : undefined,
            },
          },
          quantity: 1,
        },
      ],

      success_url: `${siteUrl}/reservation/success?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url: `${siteUrl}/reservation/${encodeURIComponent(
        atelier.slug
      )}?payment=cancelled`,
    });

    if (!session.url) {
      throw new Error("Stripe n'a pas retourné d'URL de paiement.");
    }

    // 6. Enregistrer l'identifiant de session Stripe
    const { error: updateError } = await supabaseAdmin
      .from("reservations")
      .update({
        stripe_session_id: session.id,
      })
      .eq("id", reservation.id);

    if (updateError) {
      console.error("Erreur association session Stripe :", updateError);

      // La session n'a pas été communiquée au client :
      // on tente de l'expirer et d'annuler la réservation.
      await stripe.checkout.sessions.expire(session.id).catch(() => null);

      await supabaseAdmin
        .from("reservations")
        .update({ status: "cancelled" })
        .eq("id", reservation.id);

      return NextResponse.json(
        { error: "Impossible de finaliser votre réservation." },
        { status: 500 }
      );
    }

    // 7. Retourner l'URL de paiement au navigateur
    return NextResponse.json({
      success: true,
      url: session.url,
    });
  } catch (error) {
    console.error("Erreur création paiement Stripe :", error);

    if (reservationId) {
      await supabaseAdmin
        .from("reservations")
        .update({ status: "cancelled" })
        .eq("id", reservationId);
    }

    return NextResponse.json(
      { error: "Une erreur est survenue lors de la préparation du paiement." },
      { status: 500 }
    );
  }
}
