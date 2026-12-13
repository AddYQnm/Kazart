import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

// Génération d'un slug à partir du titre
function createSlug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// GET : récupérer les ateliers publiés
export async function GET() {
  try {
    const { data, error } = await supabase
      .from("ateliers")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Erreur récupération ateliers :", error);
      return NextResponse.json(
        { error: "Impossible de récupérer les ateliers." },
        { status: 500 }
      );
    }

    return NextResponse.json({ data });
  } catch (error) {
    console.error("Erreur GET ateliers :", error);
    return NextResponse.json(
      { error: "Une erreur est survenue." },
      { status: 500 }
    );
  }
}


// POST : créer un atelier (administrateur uniquement)
export async function POST(req: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json(
        { error: "Accès administrateur refusé." },
        { status: 401 }
      );
    }

    const body = await req.json();

    const {
      title,
      description,
      image,
      date_label,
      atelier_date,
      start_time,
      end_time,
      location,
      price,
      deposit_eur,
      places,
      published,
      slug,
    } = body;

    if (typeof title !== "string" || !title.trim()) {
      return NextResponse.json(
        { error: "Le titre est obligatoire." },
        { status: 400 }
      );
    }

    const finalSlug = slug?.trim()
      ? createSlug(slug)
      : createSlug(title);

    const finalPrice = Number(price);
    const finalDeposit = Number(deposit_eur);
    const finalPlaces = Number(places);

    const date = atelier_date || null;
    const start = start_time || null;
    const end = end_time || null;

    if (
      !finalSlug ||
      !Number.isFinite(finalPrice) ||
      !Number.isFinite(finalDeposit) ||
      !Number.isInteger(finalPlaces) ||
      finalPrice <= 0 ||
      finalDeposit <= 0 ||
      finalDeposit > finalPrice ||
      finalPlaces < 0
    ) {
      return NextResponse.json(
        { error: "Vérifie les tarifs et le nombre de places." },
        { status: 400 }
      );
    }

    if (
      (start && !date) ||
      (end && !date) ||
      (start && !end) ||
      (!start && end) ||
      (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) ||
      (start && !/^\d{2}:\d{2}$/.test(start)) ||
      (end && !/^\d{2}:\d{2}$/.test(end)) ||
      (start && end && start >= end)
    ) {
      return NextResponse.json(
        { error: "Vérifie la date et les horaires de l'atelier." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("ateliers")
      .insert({
        slug: finalSlug,
        title: title.trim(),
        description: description || null,
        image: image || null,
        date_label: date_label || null,
        atelier_date: date,
        start_time: start,
        end_time: end,
        location: location || null,
        price: finalPrice,
        deposit_eur: finalDeposit,
        places: finalPlaces,
        published: published === true,
      })
      .select()
      .single();

    if (error) {
      console.error("Erreur création atelier :", error);

      return NextResponse.json(
        { error: "Impossible de créer cet atelier. Vérifie notamment que le slug est unique." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, data },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erreur API ateliers :", error);

    return NextResponse.json(
      { error: "Une erreur est survenue." },
      { status: 500 }
    );
  }
}
