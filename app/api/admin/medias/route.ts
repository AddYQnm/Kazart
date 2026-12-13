
import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

const BUCKET = "kazart-medias";
const MAX_FILE_SIZE = 8 * 1024 * 1024;

const allowedTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
];

const extensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

export async function POST(request: Request) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json(
        { error: "Accès administrateur refusé." },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const files = formData.getAll("files");

    if (!files.length) {
      return NextResponse.json(
        { error: "Aucune photo sélectionnée." },
        { status: 400 }
      );
    }

    if (files.length > 20) {
      return NextResponse.json(
        { error: "Tu peux envoyer 20 photos maximum à la fois." },
        { status: 400 }
      );
    }

    const uploaded = [];

    for (const item of files) {
      if (!(item instanceof File)) continue;

      if (!allowedTypes.includes(item.type)) {
        return NextResponse.json(
          { error: `Format non accepté : ${item.name}` },
          { status: 400 }
        );
      }

      if (item.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { error: `${item.name} dépasse la limite de 8 Mo.` },
          { status: 400 }
        );
      }

      const extension = extensions[item.type];
      const path = `${new Date().getFullYear()}/${randomUUID()}.${extension}`;

      const { error: uploadError } = await supabaseAdmin.storage
        .from(BUCKET)
        .upload(path, item, {
          contentType: item.type,
          cacheControl: "31536000",
          upsert: false,
        });

      if (uploadError) {
        console.error("Erreur upload Supabase :", uploadError);
        return NextResponse.json(
          { error: "Une photo n'a pas pu être envoyée." },
          { status: 500 }
        );
      }

      const { data } = supabaseAdmin.storage
        .from(BUCKET)
        .getPublicUrl(path);

      uploaded.push({
        name: item.name,
        path,
        url: data.publicUrl,
      });
    }

    return NextResponse.json({
      success: true,
      data: uploaded,
    });
  } catch (error) {
    console.error("Erreur API médiathèque :", error);

    return NextResponse.json(
      { error: "Une erreur est survenue pendant l'envoi." },
      { status: 500 }
    );
  }
}
