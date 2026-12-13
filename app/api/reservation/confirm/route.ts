import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Logique de confirmation de réservation à intégrer ici

    return NextResponse.json({
      success: true,
      message: "Requête reçue",
      data: body,
    });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors du traitement de la requête." },
      { status: 400 }
    );
  }
}