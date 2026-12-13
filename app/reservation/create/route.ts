import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let reservationId: string | null = null;

  try {
    const secretKey = process.env.STRIPE_SECRET_KEY;

    if (!secretKey) {
      return NextResponse.json(
        { error: "La configuration Stripe est manquante." },
        { status: 500 }
      );
    }

    const stripe = new Stripe(secretKey);

    const body = await req.json();

    const name =
      typeof body.name === "string" ? body.name.trim() : "";
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const phone =
      typeof body.phone === "string" ? body.phone.trim() : "";
    const slug =
      typeof body.slug === "string" ? body.slug.trim() : "";

    if (!name || !email || !phone || !slug) {
      return NextResponse.json(
        { error: "Tous les champs sont obligatoires." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Adresse e-mail invalide." },
        { status: 400 }
      );
    }

    // Récupérer l'atelier depuis Supabase.
    const { data: atelier, error: atelierError } = await supabaseAdmin
      .from("ateliers")
      .select("id, slug, title, price, deposit_eur, places, published")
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
        { error: "Cet atelier n'existe pas ou n'est plus disponible." },
        { status: 404 }
      );
    }

    if (atelier.places <= 0) {
      return NextResponse.json(
        { error: "Il n'y a malheureusement plus de places disponibles." },
        { status: 409 }
      );
    }

    const price = Number(atelier.price);
    const deposit = Number(atelier.deposit_eur);

    if (
      !Number.isFinite(price) ||
      !Number.isFinite(deposit) ||
      price <= 0 ||
      deposit <= 0 ||
      deposit > price
    ) {
      return NextResponse.json(
        { error: "Les tarifs de cet atelier sont invalides." },
        { status: 500 }
      );
    }

    // Créer une réservation provisoire.
    const { data: reservation, error: reservationError } =
      await supabaseAdmin
        .from("reservations")
        .insert({
          atelier_id: atelier.id,
          name,
          email,
          phone,
          amount: price,
          deposit,
          status: "pending",
        })
        .select("id")
        .single();

    if (reservationError || !reservation) {
      console.error("Erreur création réservation :", reservationError);
      return NextResponse.json(
        { error: "Impossible de créer la réservation." },
        { status: 500 }
      );
    }

    reservationId = reservation.id;

    // Créer la session de paiement Stripe.
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: email,
      client_reference_id: reservation.id,
      metadata: {
        reservation_id: reservation.id,
        atelier_id: atelier.id,
      },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "eur",
            unit_amount: Math.round(deposit * 100),
            product_data: {
              name: `Acompte – ${atelier.title}`,
              description: `Réservation d'un atelier KAZART. Prix total : ${price.toFixed(2)} €.`,
            },
          },
        },
      ],
      success_url: `${req.nextUrl.origin}/reservation/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.nextUrl.origin}/reservation/${encodeURIComponent(
        atelier.slug
      )}?payment=cancelled`,
    });

    if (!session.url) {
      throw new Error("Stripe n'a pas retourné d'URL de paiement.");
    }

    // Associer la session Stripe à la réservation.
    const { error: updateError } = await supabaseAdmin
      .from("reservations")
      .update({ stripe_session_id: session.id })
      .eq("id", reservation.id);

    if (updateError) {
      console.error("Erreur association session Stripe :", updateError);

      try {
        await stripe.checkout.sessions.expire(session.id);
      } catch (expireError) {
        console.error("Impossible d'expirer la session :", expireError);
      }

      throw new Error("Impossible de finaliser la réservation.");
    }

    return NextResponse.json({
      success: true,
      url: session.url,
    });
  } catch (error) {
    console.error("Erreur création paiement :", error);

    // Supprimer la réservation provisoire si le paiement n'a pas pu être préparé.
    if (reservationId) {
      const { error: deleteError } = await supabaseAdmin
        .from("reservations")
        .delete()
        .eq("id", reservationId)
        .eq("status", "pending");

      if (deleteError) {
        console.error("Erreur nettoyage réservation provisoire :", deleteError);
      }
    }

    return NextResponse.json(
      { error: "Impossible de préparer le paiement. Réessaie dans quelques instants." },
      { status: 500 }
    );
  }
}