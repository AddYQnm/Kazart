
import { NextRequest, NextResponse } from "next/server";
import {
  createAdminSession,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const password = body.password;

    if (
      typeof password !== "string" ||
      !verifyAdminPassword(password)
    ) {
      return NextResponse.json(
        { error: "Mot de passe incorrect." },
        { status: 401 }
      );
    }

    await createAdminSession();

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("Erreur connexion admin :", error);

    return NextResponse.json(
      { error: "Impossible de se connecter." },
      { status: 500 }
    );
  }
}
