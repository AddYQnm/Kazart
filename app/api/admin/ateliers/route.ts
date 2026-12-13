
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // Vérification de la session administrateur
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json(
        { error: "Accès administrateur refusé." },
        { status: 401 }
      );
    }

    // Récupération de tous les ateliers, publiés ou non
    const { data, error } = await supabaseAdmin
      .from("ateliers")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Erreur récupération ateliers admin :", error);

      return NextResponse.json(
        { error: "Impossible de récupérer les ateliers." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: data || [],
    });

  } catch (error) {
    console.error("Erreur API admin ateliers :", error);

    return NextResponse.json(
      { error: "Une erreur est survenue." },
      { status: 500 }
    );
  }
}
