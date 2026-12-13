
import { NextResponse } from "next/server";

export const revalidate = 3600;

type InstagramMedia = {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
};

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const instagramUserId = process.env.INSTAGRAM_USER_ID;
  const version = process.env.INSTAGRAM_API_VERSION || "v27.0";

  if (!token || !instagramUserId) {
    return NextResponse.json(
      { error: "Instagram n'est pas encore configuré.", data: [] },
      { status: 503 }
    );
  }

  try {
    const params = new URLSearchParams({
      fields:
        "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp",
      limit: "12",
      access_token: token,
    });

    const response = await fetch(
      `https://graph.instagram.com/${version}/${instagramUserId}/media?${params}`,
      { next: { revalidate: 3600 } }
    );

    const result = await response.json();

    if (!response.ok || result.error) {
      console.error("Instagram API error:", result.error?.message);

      return NextResponse.json(
        { error: "Impossible de récupérer les publications Instagram.", data: [] },
        { status: 502 }
      );
    }

    const media: InstagramMedia[] = result.data ?? [];

    const posts = media
      .filter((item) => item.media_url || item.thumbnail_url)
      .map((item) => ({
        id: item.id,
        caption: item.caption ?? "",
        type: item.media_type,
        image:
          item.media_type === "VIDEO"
            ? item.thumbnail_url ?? item.media_url
            : item.media_url ?? item.thumbnail_url,
        permalink: item.permalink,
        timestamp: item.timestamp,
      }));

    return NextResponse.json({ data: posts });
  } catch (error) {
    console.error("Instagram fetch error:", error);

    return NextResponse.json(
      { error: "Erreur lors de la connexion à Instagram.", data: [] },
      { status: 500 }
    );
  }
}
