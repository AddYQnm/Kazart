
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

function isAdmin(req: NextRequest) {
  const token = req.headers.get("x-admin-token");

  return Boolean(
    process.env.KAZART_ADMIN_TOKEN &&
    token &&
    token === process.env.KAZART_ADMIN_TOKEN
  );
}

function createSlug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// PATCH : modifier un atelier
export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!isAdmin(req)) {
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
      "location",
      "price",
      "deposit_eur",
      "places",
      "published",
      "slug",
    ];

    const update: Record<string, unknown> = {};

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

    if ("title" in update) {
      if (typeof update.title !== "string" || !update.title.trim()) {
        return NextResponse.json(
          { error: "Le titre est invalide." },
          { status: 400 }
        );
      }

      update.title = update.title.trim();
    }

    if ("slug" in update || "title" in update) {
      const source = update.slug ?? update.title;

      if (typeof source !== "string" || !source.trim()) {
        return NextResponse.json(
          { error: "Le slug est invalide." },
          { status: 400 }
        );
      }

      update.slug = createSlug(source);
    }

    // Vérification des tarifs et des places
    const { data: current, error: currentError } = await supabaseAdmin
      .from("ateliers")
      .select("price, deposit_eur, places")
      .eq("id", id)
      .maybeSingle();

    if (currentError || !current) {
      return NextResponse.json(
        { error: "Atelier introuvable." },
        { status: 404 }
      );
    }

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

// DELETE : supprimer un atelier sans réservation
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!isAdmin(req)) {
      return NextResponse.json(
        { error: "Accès administrateur refusé." },
        { status: 401 }
      );
    }

    const { id } = await context.params;

    // On interdit la suppression si des réservations existent.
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

    const { error } = await supabaseAdmin
      .from("ateliers")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Erreur suppression atelier :", error);

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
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
