
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("ateliers")
      .select(`
        id,
        slug,
        title,
        description,
        image,
        date_label,
        atelier_date,
        start_time,
        end_time,
        location,
        price,
        places
      `)
      .eq("published", true)
      .not("atelier_date", "is", null)
      .order("atelier_date", { ascending: true })
      .order("start_time", { ascending: true });

    if (error) {
      console.error("[PLANNING] Supabase :", error);
      return NextResponse.json(
        { error: "Impossible de charger le planning." },
        { status: 500 }
      );
    }

    const ateliers = data ?? [];

    const reservationsByAtelier: Record<string, number> = {};

    for (const atelier of ateliers) {
      const { count, error: reservationError } = await supabaseAdmin
        .from("reservations")
        .select("id", { count: "exact", head: true })
        .eq("atelier_id", atelier.id)
        .eq("status", "paid");

      if (reservationError) {
        console.error("[PLANNING] Réservations :", reservationError);
        return NextResponse.json(
          { error: "Impossible de charger les disponibilités." },
          { status: 500 }
        );
      }

      reservationsByAtelier[atelier.id] = count ?? 0;
    }

    const result = ateliers.map((atelier) => ({
      ...atelier,
      reserved: reservationsByAtelier[atelier.id] ?? 0,
      available: Math.max(
        0,
        (atelier.places ?? 0) - (reservationsByAtelier[atelier.id] ?? 0)
      ),
    }));

    return NextResponse.json(result);
  } catch (error) {
    console.error("[PLANNING] Erreur :", error);

    return NextResponse.json(
      { error: "Une erreur est survenue." },
      { status: 500 }
    );
  }
}
