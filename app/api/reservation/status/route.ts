import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("session_id");

  if (!sessionId || !sessionId.startsWith("cs_")) {
    return NextResponse.json(
      { error: "Session de paiement invalide." },
      { status: 400 }
    );
  }

  const { data, error } = await supabaseAdmin
    .from("reservations")
    .select("status")
    .eq("stripe_session_id", sessionId)
    .maybeSingle();

  if (error) {
    console.error("Erreur vérification réservation :", error);

    return NextResponse.json(
      { error: "Impossible de vérifier le paiement." },
      { status: 500 }
    );
  }

  if (!data) {
    return NextResponse.json(
      { error: "Réservation introuvable." },
      { status: 404 }
    );
  }

  return NextResponse.json({ status: data.status });
}