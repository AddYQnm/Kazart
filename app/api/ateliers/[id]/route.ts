
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

// MODIFIER UN ATELIER
export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json(
        { error: "Accès administrateur refusé." },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const body = await req.json();

    const allowedFields = [
      "title",
      "description",
      "image",
      "date_label",
      "atelier_date",
      "start_time",
      "end_time",
      "location",
      "price",
      "deposit_eur",
      "places",
      "published",
      "slug",
    ];

    const update: Record<string, unknown> = {};

    // Récupération des champs autorisés
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(body, field)) {
        update[field] = body[field];
      }
    }

    if (Object.keys(update).length === 0) {
      return NextResponse.json(
        { error: "Aucune modification reçue." },
        { status: 400 }
      );
    }

    // Validation du titre
    if ("title" in update) {
      if (typeof update.title !== "string" || !update.title.trim()) {
        return NextResponse.json(
          { error: "Le titre est invalide." },
          { status: 400 }
        );
      }

      update.title = update.title.trim();
    }

    // Génération du slug
    if ("slug" in update || "title" in update) {
      const source = update.slug ?? update.title;

      if (typeof source !== "string" || !source.trim()) {
        return NextResponse.json(
          { error: "Le slug est invalide." },
          { status: 400 }
        );
      }

      const finalSlug = source
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      if (!finalSlug) {
        return NextResponse.json(
          { error: "Le slug est invalide." },
          { status: 400 }
        );
      }

      update.slug = finalSlug;
    }

    // Récupération des données actuelles
    const { data: current, error: currentError } = await supabaseAdmin
      .from("ateliers")
      .select(
        "price, deposit_eur, places, atelier_date, start_time, end_time"
      )
      .eq("id", id)
      .maybeSingle();

    if (currentError || !current) {
      console.error("Erreur récupération atelier :", currentError);

      return NextResponse.json(
        { error: "Atelier introuvable." },
        { status: 404 }
      );
    }

    // Validation des dates et horaires
    // Les valeurs null permettent volontairement d'effacer un champ.
    const finalDate =
      "atelier_date" in update
        ? update.atelier_date
        : current.atelier_date;

    const finalStart =
      "start_time" in update
        ? update.start_time
        : current.start_time;

    const finalEnd =
      "end_time" in update
        ? update.end_time
        : current.end_time;

    const dateIsValid =
      finalDate === null ||
      (typeof finalDate === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(finalDate));

    const timeIsValid = (value: unknown) =>
      value === null ||
      (typeof value === "string" &&
        /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(value));

    if (
      !dateIsValid ||
      !timeIsValid(finalStart) ||
      !timeIsValid(finalEnd) ||
      (finalStart && !finalDate) ||
      (finalEnd && !finalDate) ||
      (finalStart && !finalEnd) ||
      (!finalStart && finalEnd) ||
      (finalStart &&
        finalEnd &&
        String(finalStart).slice(0, 5) >=
          String(finalEnd).slice(0, 5))
    ) {
      return NextResponse.json(
        { error: "Vérifie la date et les horaires de l'atelier." },
        { status: 400 }
      );
    }

    // Validation des tarifs et des places
    const price = Number(update.price ?? current.price);
    const deposit = Number(update.deposit_eur ?? current.deposit_eur);
    const places = Number(update.places ?? current.places);

    if (
      !Number.isFinite(price) ||
      !Number.isFinite(deposit) ||
      !Number.isInteger(places) ||
      price <= 0 ||
      deposit <= 0 ||
      deposit > price ||
      places < 0
    ) {
      return NextResponse.json(
        { error: "Vérifie les tarifs et le nombre de places." },
        { status: 400 }
      );
    }

    if ("price" in update) update.price = price;
    if ("deposit_eur" in update) update.deposit_eur = deposit;
    if ("places" in update) update.places = places;

    // Mise à jour Supabase
    const { data, error } = await supabaseAdmin
      .from("ateliers")
      .update(update)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Erreur modification atelier :", error);

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });

  } catch (error) {
    console.error("Erreur PATCH atelier :", error);

    return NextResponse.json(
      { error: "Une erreur est survenue." },
      { status: 500 }
    );
  }
}

// SUPPRIMER UN ATELIER
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json(
        { error: "Accès administrateur refusé." },
        { status: 401 }
      );
    }

    const { id } = await context.params;

    // Vérifier les réservations existantes
    const { count, error: countError } = await supabaseAdmin
      .from("reservations")
      .select("*", { count: "exact", head: true })
      .eq("atelier_id", id);

    if (countError) {
      console.error("Erreur vérification réservations :", countError);

      return NextResponse.json(
        { error: "Impossible de vérifier les réservations." },
        { status: 500 }
      );
    }

    if ((count ?? 0) > 0) {
      return NextResponse.json(
        {
          error:
            "Cet atelier possède des réservations. Dépublie-le plutôt que de le supprimer.",
        },
        { status: 409 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("ateliers")
      .delete()
      .eq("id", id)
      .select("id")
      .maybeSingle();

    if (error) {
      console.error("Erreur suppression atelier :", error);

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { error: "Atelier introuvable." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Erreur DELETE atelier :", error);

    return NextResponse.json(
      { error: "Une erreur est survenue." },
      { status: 500 }
    );
  }
}
