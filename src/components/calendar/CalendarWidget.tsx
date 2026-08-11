"use client";

import { useMemo, useState } from "react";
import type { EventRow } from "@/lib/supabase/types";
import { formatTime } from "@/lib/date";

const WEEKDAYS = ["L", "M", "X", "J", "V", "S", "D"];
const MONTH_NAMES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

function startOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function dayKey(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

/**
 * A real month-grid view on top of the flat day-grouped list below it —
 * this is the calendar's own signature interactive moment. Built with
 * plain Date math rather than a calendar library, to keep this in step
 * with the "restraint" principle the rest of the site follows and avoid
 * a new dependency across six branches.
 */
export function CalendarWidget({ events }: { events: EventRow[] }) {
  const [monthCursor, setMonthCursor] = useState(() => startOfMonth(new Date()));
  const [selected, setSelected] = useState<Date | null>(null);

  const eventsByDay = useMemo(() => {
    const map = new Map<string, EventRow[]>();
    for (const e of events) {
      const key = dayKey(new Date(e.start_time));
      const list = map.get(key) ?? [];
      list.push(e);
      map.set(key, list);
    }
    return map;
  }, [events]);

  const grid = useMemo(() => {
    const first = startOfMonth(monthCursor);
    const firstWeekday = (first.getDay() + 6) % 7; // Monday-first
    const daysInMonth = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < firstWeekday; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(first.getFullYear(), first.getMonth(), d));
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [monthCursor]);

  const today = new Date();
  const selectedEvents = selected ? (eventsByDay.get(dayKey(selected)) ?? []) : [];

  function changeMonth(delta: number) {
    setMonthCursor((m) => new Date(m.getFullYear(), m.getMonth() + delta, 1));
    setSelected(null);
  }

  return (
    <div className="glass rounded-3xl p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <button
          onClick={() => changeMonth(-1)}
          aria-label="Mes anterior"
          className="flex h-9 w-9 items-center justify-center rounded-full text-sage-700 transition-colors hover:bg-white/10"
        >
          ‹
        </button>
        <p className="font-display text-lg text-sage-900 capitalize">
          {MONTH_NAMES[monthCursor.getMonth()]} {monthCursor.getFullYear()}
        </p>
        <button
          onClick={() => changeMonth(1)}
          aria-label="Mes siguiente"
          className="flex h-9 w-9 items-center justify-center rounded-full text-sage-700 transition-colors hover:bg-white/10"
        >
          ›
        </button>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-1 text-center text-xs tracking-widest text-sage-600 uppercase">
        {WEEKDAYS.map((w) => (
          <div key={w}>{w}</div>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-7 gap-1">
        {grid.map((d, i) => {
          if (!d) return <div key={i} />;
          const hasEvents = eventsByDay.has(dayKey(d));
          const isToday = isSameDay(d, today);
          const isSelected = Boolean(selected && isSameDay(d, selected));

          return (
            <button
              key={i}
              onClick={() => hasEvents && setSelected(isSelected ? null : d)}
              disabled={!hasEvents}
              className={`relative aspect-square rounded-full text-sm transition-colors ${
                isSelected
                  ? "bg-accent-600 text-mist-50"
                  : isToday
                    ? "border border-accent-500 text-sage-900"
                    : hasEvents
                      ? "text-sage-900 hover:bg-white/10"
                      : "cursor-default text-sage-600"
              }`}
            >
              {d.getDate()}
              {hasEvents && !isSelected && (
                <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent-500" />
              )}
            </button>
          );
        })}
      </div>

      {selected && selectedEvents.length > 0 && (
        <div className="mt-6 space-y-4 border-t border-sage-200/20 pt-5">
          <p className="text-xs tracking-widest text-sage-600 uppercase">
            {selected.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })}
          </p>
          {selectedEvents.map((e) => (
            <div key={e.id}>
              <p className="text-xs text-sage-600">
                {formatTime(e.start_time)} – {formatTime(e.end_time)}
              </p>
              <p className="font-display text-base text-sage-900">{e.title}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
