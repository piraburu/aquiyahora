import type { EventRow, PublicationRow } from "@/lib/supabase/types";
import { DEMO_AUTHOR_ID, SEED_EVENTS, SEED_PUBLICATIONS } from "./seedData";

const PUBLICATIONS_KEY = "aya_demo_publications_v1";
const EVENTS_KEY = "aya_demo_events_v1";
const LIKES_KEY = "aya_demo_likes_v1";

/**
 * True whenever Supabase env vars are missing — the same condition
 * src/lib/supabase/client.ts already throws on. When true, publications/
 * calendar/likes run entirely against this localStorage-backed store
 * instead of failing, so the app is usable before a real backend exists.
 * Nothing here is a substitute for the real invariants Supabase enforces
 * (RLS, atomic booking claim) — booking intentionally still requires a
 * configured backend.
 */
export function isDemoMode(): boolean {
  return !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
}

function readList<T>(key: string, seed: T[]): T[] {
  if (typeof window === "undefined") return seed;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as T[];
  } catch {
    return seed;
  }
}

function writeList<T>(key: string, value: T[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function newId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `demo-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

// --- Publications ---------------------------------------------------------

export function getPublications(): PublicationRow[] {
  return readList(PUBLICATIONS_KEY, SEED_PUBLICATIONS).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export function getPublication(id: string): PublicationRow | null {
  return getPublications().find((p) => p.id === id) ?? null;
}

export function createPublication(input: {
  title: string;
  body: string;
  video_url: string | null;
}): PublicationRow {
  const row: PublicationRow = {
    id: newId(),
    title: input.title,
    body: input.body,
    video_url: input.video_url,
    author_id: DEMO_AUTHOR_ID,
    created_at: new Date().toISOString(),
  };
  const all = readList(PUBLICATIONS_KEY, SEED_PUBLICATIONS);
  writeList(PUBLICATIONS_KEY, [row, ...all]);
  return row;
}

export function updatePublication(
  id: string,
  patch: { title: string; body: string; video_url: string | null }
): PublicationRow {
  const all = readList(PUBLICATIONS_KEY, SEED_PUBLICATIONS);
  const updated = all.map((p) => (p.id === id ? { ...p, ...patch } : p));
  writeList(PUBLICATIONS_KEY, updated);
  return updated.find((p) => p.id === id)!;
}

export function deletePublication(id: string): void {
  const all = readList(PUBLICATIONS_KEY, SEED_PUBLICATIONS);
  writeList(
    PUBLICATIONS_KEY,
    all.filter((p) => p.id !== id)
  );
}

// --- Events -----------------------------------------------------------------

export function getEvents(): EventRow[] {
  return readList(EVENTS_KEY, SEED_EVENTS).sort(
    (a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime()
  );
}

export function createEvent(input: {
  title: string;
  description: string | null;
  start_time: string;
  end_time: string;
}): EventRow {
  const row: EventRow = {
    id: newId(),
    title: input.title,
    description: input.description,
    start_time: input.start_time,
    end_time: input.end_time,
    created_by: DEMO_AUTHOR_ID,
    created_at: new Date().toISOString(),
  };
  const all = readList(EVENTS_KEY, SEED_EVENTS);
  writeList(EVENTS_KEY, [...all, row]);
  return row;
}

export function updateEvent(
  id: string,
  patch: { title: string; description: string | null; start_time: string; end_time: string }
): EventRow {
  const all = readList(EVENTS_KEY, SEED_EVENTS);
  const updated = all.map((e) => (e.id === id ? { ...e, ...patch } : e));
  writeList(EVENTS_KEY, updated);
  return updated.find((e) => e.id === id)!;
}

export function deleteEvent(id: string): void {
  const all = readList(EVENTS_KEY, SEED_EVENTS);
  writeList(
    EVENTS_KEY,
    all.filter((e) => e.id !== id)
  );
}

// --- Likes -------------------------------------------------------------------
// Keyed per publication with a per-browser "liked" flag plus a base seed
// count so the numbers don't all start at zero.

const SEED_LIKE_COUNTS: Record<string, number> = {
  "seed-pub-1": 14,
  "seed-pub-2": 9,
  "seed-pub-3": 21,
  "seed-pub-4": 6,
};

type LikeState = Record<string, boolean>;

function readLikes(): LikeState {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(LIKES_KEY);
    return raw ? (JSON.parse(raw) as LikeState) : {};
  } catch {
    return {};
  }
}

function writeLikes(state: LikeState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(LIKES_KEY, JSON.stringify(state));
}

export function isLiked(publicationId: string): boolean {
  return Boolean(readLikes()[publicationId]);
}

export function getLikeCount(publicationId: string): number {
  const base = SEED_LIKE_COUNTS[publicationId] ?? 0;
  return isLiked(publicationId) ? base + 1 : base;
}

export function toggleLike(publicationId: string): { liked: boolean; count: number } {
  const state = readLikes();
  const liked = !state[publicationId];
  state[publicationId] = liked;
  writeLikes(state);
  return { liked, count: getLikeCount(publicationId) };
}
