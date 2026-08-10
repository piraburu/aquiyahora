import { NextResponse } from "next/server";

export const revalidate = 3600; // Places API is metered — cache for an hour.

type PlacesReview = {
  author_name: string;
  author_url?: string;
  profile_photo_url?: string;
  rating: number;
  relative_time_description: string;
  text: string;
  time: number;
};

type PlacesDetailsResponse = {
  status: string;
  result?: {
    rating?: number;
    user_ratings_total?: number;
    url?: string;
    reviews?: PlacesReview[];
  };
};

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return NextResponse.json(
      { configured: false, message: "Google Places no está configurado." },
      { status: 200 }
    );
  }

  const url = new URL("https://maps.googleapis.com/maps/api/place/details/json");
  url.searchParams.set("place_id", placeId);
  url.searchParams.set("fields", "rating,user_ratings_total,url,reviews");
  url.searchParams.set("language", "es");
  url.searchParams.set("key", apiKey);

  try {
    const res = await fetch(url, { next: { revalidate } });
    const data: PlacesDetailsResponse = await res.json();

    if (data.status !== "OK" || !data.result) {
      return NextResponse.json(
        { configured: true, error: true, message: "No se pudieron cargar las reseñas." },
        { status: 200 }
      );
    }

    return NextResponse.json({
      configured: true,
      rating: data.result.rating ?? null,
      totalReviews: data.result.user_ratings_total ?? null,
      googleUrl: data.result.url ?? null,
      reviews: (data.result.reviews ?? []).slice(0, 5).map((r) => ({
        authorName: r.author_name,
        profilePhotoUrl: r.profile_photo_url ?? null,
        rating: r.rating,
        relativeTime: r.relative_time_description,
        text: r.text,
      })),
    });
  } catch {
    return NextResponse.json(
      { configured: true, error: true, message: "No se pudieron cargar las reseñas." },
      { status: 200 }
    );
  }
}
