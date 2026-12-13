
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json(
        { error: "Accès administrateur refusé." },
        { status: 401 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("reservations")
      .select(`
        id,
        atelier_id,
        name,
        email,
        phone,
        amount,
        deposit,
        status,
        created_at,
        stripe_session_id,
        ateliers (
          title,
          slug,
          date_label,
          location
        )
      `)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Erreur récupération réservations :", error);

      return NextResponse.json(
        { error: "Impossible de récupérer les réservations." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: data || [],
    });
  } catch (error) {
    console.error("Erreur API admin réservations :", error);

    return NextResponse.json(
      { error: "Une erreur est survenue." },
      { status: 500 }
    );
  }
}
