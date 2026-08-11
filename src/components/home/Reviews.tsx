"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { starString } from "@/lib/rating";

type Review = {
  authorName: string;
  profilePhotoUrl: string | null;
  rating: number;
  relativeTime: string;
  text: string;
};

type ReviewsResponse =
  | { configured: false }
  | { configured: true; error: true }
  | {
      configured: true;
      rating: number | null;
      totalReviews: number | null;
      googleUrl: string | null;
      reviews: Review[];
    };

export function Reviews() {
  const [data, setData] = useState<ReviewsResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/reviews")
      .then((res) => res.json())
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch(() => {
        if (!cancelled) setData({ configured: true, error: true });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Not configured: skip the section entirely rather than showing an empty
  // shell — this is optional content, unlike the core data pages.
  if (!data || !data.configured) return null;
  if ("error" in data && data.error) return null;
  if (!("reviews" in data) || data.reviews.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="text-sm font-semibold tracking-[0.3em] text-accent-600 uppercase">Reseñas</p>
        <div className="mt-4 flex flex-wrap items-baseline gap-4">
          <h2 className="text-display-sm font-display font-bold tracking-tight text-sage-900">Lo que cuentan</h2>
          {data.rating && (
            <p className="text-sage-600">
              <span aria-hidden className="text-accent-500">
                {starString(data.rating)}
              </span>{" "}
              {data.rating.toFixed(1)} · {data.totalReviews} reseñas en Google
            </p>
          )}
        </div>
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {data.reviews.map((review, i) => (
          <Reveal key={`${review.authorName}-${i}`} delay={i * 0.08}>
            <div className="glass flex h-full flex-col gap-4 rounded-3xl p-8">
              <span aria-hidden className="text-sage-600">
                {starString(review.rating)}
              </span>
              <p className="flex-1 text-sage-700">“{review.text}”</p>
              <div>
                <p className="font-medium text-sage-900">{review.authorName}</p>
                <p className="text-xs text-sage-600">{review.relativeTime}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {data.googleUrl && (
        <Reveal delay={0.2} className="mt-10 text-center">
          <a
            href={data.googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-sage-700 underline underline-offset-4 hover:text-sage-900"
          >
            Ver todas las reseñas en Google
          </a>
        </Reveal>
      )}
    </section>
  );
}
